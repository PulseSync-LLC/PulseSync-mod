'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3357],
    {
        223: (e, t, a) => {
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
            a.d(t, { m: () => i });
            let i = (e) => {
                let { uid: t, kind: a } = e;
                return ''.concat(t, ':').concat(a);
            };
        },
        989: (e, t, a) => {
            a.d(t, { a: () => r });
            let i = new Set(Object.values(a(22983).y)),
                r = (e) => {
                    let t = null == e ? void 0 : e.toLowerCase();
                    return ((e) => 'string' == typeof e && i.has(e))(t) ? t : void 0;
                };
        },
        2215: (e, t, a) => {
            a.d(t, { a: () => i });
            var i = (function (e) {
                return ((e[(e.CREATED = 0)] = 'CREATED'), (e[(e.LIKED = 1)] = 'LIKED'), e);
            })({});
        },
        2258: (e, t, a) => {
            var i;
            (a.d(t, { v: () => i }),
                (function (e) {
                    ((e.ON_START_BAR_BELOW = 'music-web-on-start-bar-bellow'), (e.ON_START_FULLSCREEN = 'music-web-on-start-fullscreen'));
                })(i || (i = {})));
        },
        3409: (e, t, a) => {
            var i;
            (a.d(t, { b: () => i }),
                (function (e) {
                    ((e.ALBUM = 'ALBUM'),
                        (e.ARTIST = 'ARTIST'),
                        (e.PLAYLIST = 'PLAYLIST'),
                        (e.WAVE = 'WAVE'),
                        (e.CLIP = 'CLIP'),
                        (e.GENERATIVE = 'GENERATIVE'),
                        (e.EMPTY = 'EMPTY'),
                        (e.OTHER = 'OTHER'));
                })(i || (i = {})));
        },
        3474: (e, t, a) => {
            a.d(t, { _: () => s });
            var i,
                r = a(40753);
            !(function (e) {
                ((e.PRIMARY = 'primary'), (e.SECONDARY = 'secondary'), (e.PLUS = 'plus'));
            })(i || (i = {}));
            var l = a(7802);
            let n = r.gK.model('CommunicationButtonAction', {
                    id: r.gK.maybeNull(r.gK.string),
                    type: r.gK.maybeNull(r.gK.enumeration(Object.values(l.T))),
                    value: r.gK.maybeNull(r.gK.string),
                    communicationId: r.gK.maybeNull(r.gK.string),
                }),
                s = r.gK.model('CommunicationButton', {
                    text: r.gK.maybeNull(r.gK.string),
                    color: r.gK.maybeNull(r.gK.enumeration(Object.values(i))),
                    action: r.gK.maybeNull(n),
                    textColor: r.gK.maybeNull(r.gK.string),
                });
        },
        3629: (e, t, a) => {
            a.d(t, { W4: () => l, qV: () => i, yc: () => r });
            let i = Symbol(),
                r = Symbol(),
                l = Symbol();
        },
        3927: (e, t, a) => {
            a.d(t, { b: () => g });
            var i,
                r,
                l = a(40753);
            !(function (e) {
                ((e.ENABLED = 'ENABLED'), (e.DISABLED = 'DISABLED'), (e.DRAFT = 'DRAFT'));
            })(i || (i = {}));
            var n = a(41814),
                s = a(9264);
            !(function (e) {
                ((e.ACTIVE = 'ACTIVE'), (e.INACTIVE_EXIT = 'INACTIVE_EXIT'), (e.INACTIVE_SUBSCRIPTION = 'INACTIVE_SUBSCRIPTION'));
            })(r || (r = {}));
            var o = a(63425);
            let d = l.gK.model('VibeRoomMember', { uid: l.gK.maybe(l.gK.number), name: l.gK.string, cover: o.$, status: l.gK.maybe(l.gK.string) }).views((e) => ({
                    get isActive() {
                        return e.status === r.ACTIVE;
                    },
                })),
                g = l.gK
                    .compose('VibeRoom', s.u, l.gK.model({ owner: d, members: l.gK.array(d), wave: l.gK.maybe(n.G), status: l.gK.maybe(l.gK.string) }))
                    .views((e) => ({
                        get isDisabled() {
                            return e.status === i.DISABLED;
                        },
                        get isDraft() {
                            return e.status === i.DRAFT;
                        },
                        get isEnabled() {
                            return e.status === i.ENABLED;
                        },
                    }))
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        5503: (e, t, a) => {
            a.d(t, { w: () => i });
            var i = (function (e) {
                return ((e.DISABLED = 'DISABLED'), (e.ENABLED = 'ENABLED'), e);
            })({});
        },
        6648: (e, t, a) => {
            a.d(t, { q: () => i });
            let i = (e) => Array.from(new Set(e)).sort();
        },
        7227: (e, t, a) => {
            a.d(t, { l: () => n });
            var i = a(40753),
                r = a(989),
                l = a(93512);
            let n = (e, t) => (0, i.wg)({ title: e.name, seeds: e.seeds, description: e.description, type: (0, r.a)(e.type), agent: (0, l.K)(t) });
        },
        7364: (e, t, a) => {
            a.d(t, { w: () => n });
            var i = a(40753),
                r = a(63565),
                l = a(15656);
            let n = i.gK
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
        7802: (e, t, a) => {
            var i;
            (a.d(t, { T: () => i }),
                (function (e) {
                    ((e.CLOSE = 'close'), (e.LINK = 'link'), (e.PAYWALL = 'paywall'));
                })(i || (i = {})));
        },
        9264: (e, t, a) => {
            a.d(t, { u: () => l });
            var i = a(40753),
                r = a(27506);
            let l = i.gK.model('VibeRoomActions', { id: i.gK.string, name: i.gK.maybe(i.gK.string) }).actions((e) => ({
                editRoom: (0, i.L3)(function* (t) {
                    var a;
                    let { roomId: l, name: n } = t,
                        s = n.trim();
                    if ((null == (a = e.name) ? void 0 : a.trim()) === s) return r.F.OK;
                    let { waveResource: o, modelActionsLogger: d } = (0, i._$)(e);
                    try {
                        return (yield o.editRoom({ roomId: l, name: s }), (e.name = s), r.F.OK);
                    } catch (e) {
                        return (d.error(e), r.F.ERROR);
                    }
                }),
                exitRoom: (0, i.L3)(function* (t) {
                    let { roomId: a } = t,
                        { waveResource: l, modelActionsLogger: n } = (0, i._$)(e);
                    try {
                        return (yield l.exitRoom({ roomId: a }), r.F.OK);
                    } catch (e) {
                        return (n.error(e), r.F.ERROR);
                    }
                }),
            }));
        },
        10363: (e, t, a) => {
            a.d(t, { H: () => r });
            var i = a(19207);
            let r = (e) => (0, i.h)(e.data.concert, e.data.minPrice);
        },
        11028: (e, t, a) => {
            a.d(t, { C: () => i });
            var i = (function (e) {
                return (
                    (e.SUBSCRIPTION_IS_NOT_AVAILABLE = 'SUBSCRIPTION_IS_NOT_AVAILABLE'), (e.INVITATION_IS_INVALID = 'INVITATION_IS_INVALID'), (e.UNKNOWN = 'UNKNOWN'), e
                );
            })({});
        },
        11899: (e, t, a) => {
            a.d(t, { DQ: () => l, em: () => i, l8: () => r });
            let i = 'WCvtCKnr84oYEPnRuvUo',
                r = 'PAYMENT_COMPLETED',
                l = 500;
        },
        12622: (e, t, a) => {
            a.d(t, { e: () => n });
            var i = a(40753),
                r = a(989),
                l = a(93512);
            let n = (e) => {
                var t, a, n, s;
                return (0, i.wg)({
                    title: e.title,
                    description: e.header,
                    seeds: e.seeds,
                    animationUrl: e.animationUrl,
                    backgroundImageUrl: e.backgroundImageUrl,
                    imageUrl: e.imageUrl,
                    colors: {
                        average: null != (n = null == (t = e.colors) ? void 0 : t.average) ? n : '',
                        waveText: null != (s = null == (a = e.colors) ? void 0 : a.waveText) ? s : '',
                    },
                    agent: (0, l.K)(e.agent),
                    type: (0, r.a)(e.type),
                });
            };
        },
        12739: (e, t, a) => {
            a.d(t, { Q: () => l });
            var i = a(82212);
            let r = [i.t.ARTIST_POPULAR_TRACKS_AND_RELEASES, i.t.FAMILIAR_YOU_AND_ARTIST_PICK],
                l = (e) => r.includes(e.type);
        },
        12906: (e, t, a) => {
            a.d(t, { m: () => l });
            var i = a(40753),
                r = a(57285);
            let l = (e) => {
                let t = (0, r.n)(e);
                return (0, i.wg)(t);
            };
        },
        12946: (e, t, a) => {
            var i;
            (a.d(t, { l: () => i }),
                (function (e) {
                    ((e.PLAYLIST_LIKED_TAB = 'liked_playlist_tab'), (e.PLAYLIST_CREATED_TAB = 'created_playlist_tab'));
                })(i || (i = {})));
        },
        13607: (e, t, a) => {
            var i;
            (a.d(t, { _: () => i }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(i || (i = {})));
        },
        14283: (e, t, a) => {
            a.d(t, { a: () => s });
            var i = a(40753),
                r = a(51724),
                l = a(12906),
                n = a(53399);
            let s = (e) => {
                var t, a;
                let { artist: s, trailer: o, isComposer: d, likesCount: g } = e,
                    u = (0, n.m)(s.decomposed),
                    { available: c, disclaimers: m } = (0, r.f)(s);
                return (0, i.wg)({
                    id: String(s.id),
                    name: s.name,
                    coverUri: null == (t = s.cover) ? void 0 : t.uri,
                    various: s.various,
                    decomposed: u,
                    isAvailable: c,
                    disclaimers: m,
                    isComposer: d,
                    averageColor: null == (a = s.cover) ? void 0 : a.color,
                    trailer: (0, l.m)(o),
                    likesCount: g,
                });
            };
        },
        14374: (e, t, a) => {
            a.d(t, { d: () => i });
            let i = (e, t) => {
                let a = t.find((t) => t.includes(e));
                return a ? a.indexOf(e) + 1 : void 0;
            };
        },
        14661: (e, t, a) => {
            var i;
            (a.d(t, { n: () => i }),
                (function (e) {
                    ((e.ALL = 'all'),
                        (e.TRACK = 'track'),
                        (e.ALBUM = 'album'),
                        (e.ARTIST = 'artist'),
                        (e.PLAYLIST = 'playlist'),
                        (e.WAVE = 'wave'),
                        (e.GENRE = 'genre'),
                        (e.USER = 'user'),
                        (e.UGC_TRACK = 'ugc_track'),
                        (e.PODCAST = 'podcast'),
                        (e.PODCAST_EPISODE = 'podcast_episode'),
                        (e.VIDEO = 'video'),
                        (e.LYRICS = 'lyrics'),
                        (e.CLIP = 'clip'),
                        (e.BOOK = 'book'),
                        (e.CONCERT = 'concert'));
                })(i || (i = {})));
        },
        14841: (e, t, a) => {
            a.d(t, { q: () => i });
            let i = (e) => ''.concat(e.wheelId, '-').concat(e.eventType, '-').concat(e.item.id);
        },
        15253: (e, t, a) => {
            a.d(t, { c: () => r });
            var i = a(42824),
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
                        (e[(e.SavedUserLanguage = i.s)] = 'SavedUserLanguage'),
                        (e.ExEx = 'ExEx'),
                        (e.EqualizerConfig = 'EqualizerConfig'),
                        (e.EnableMetricsPluginDebugMode = 'EnableMetricsPluginDebugMode'),
                        (e.TechMetricsExportIntervalSeconds = 'PlayerMetricsExportIntervalSeconds'),
                        (e.EnableYnisonMetricsDebugMode = 'EnableYnisonMetricsDebugMode'),
                        (e.OverwrittenExperiments = 'overwrittenExperiments'),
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
                        e
                    );
                })({});
        },
        15656: (e, t, a) => {
            var i;
            (a.d(t, { x: () => i }),
                (function (e) {
                    ((e.ASC = 'asc'), (e.DESC = 'desc'));
                })(i || (i = {})));
        },
        17342: (e, t, a) => {
            a.d(t, { v: () => i });
            let i = (e) => !!(e && 'object' == typeof e && 'source' in e);
        },
        18143: (e, t, a) => {
            var i;
            (a.d(t, { T: () => i }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(i || (i = {})));
        },
        18243: (e, t, a) => {
            a.d(t, { f: () => r });
            var i = a(42078);
            let r = (e) => {
                let { uid: t, kind: a } = e;
                return ''.concat(i._.PLAYLIST_ITEM).concat(t, '_').concat(a);
            };
        },
        18344: (e, t, a) => {
            var i;
            (a.d(t, { R: () => i }),
                (function (e) {
                    ((e.RADIAL = 'RADIAL'), (e.STACK = 'STACK'));
                })(i || (i = {})));
        },
        19207: (e, t, a) => {
            a.d(t, { h: () => s });
            var i = a(40753),
                r = a(19815),
                l = a(58400),
                n = a(47255);
            let s = (e, t) => {
                var a, s, o, d;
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
                    cashbackValuePercent: null == (s = e.cashback) ? void 0 : s.valuePercent,
                    price: (0, n.J)(t),
                    eventKind: null != (d = null == (o = e.eventInfo) ? void 0 : o.type) ? d : r.Z.UNSPECIFIED,
                });
            };
        },
        19815: (e, t, a) => {
            var i;
            (a.d(t, { Z: () => i }),
                (function (e) {
                    ((e.CONCERT = 'concert'), (e.FESTIVAL = 'festival'), (e.TRIBUTE = 'tribute'), (e.MUSICAL = 'musical'), (e.UNSPECIFIED = 'unspecified'));
                })(i || (i = {})));
        },
        20012: (e, t, a) => {
            a.d(t, { r: () => i });
            var i = (function (e) {
                return ((e.TRACK = 'track'), (e.TEXT = 'text'), e);
            })({});
        },
        21127: (e, t, a) => {
            a.d(t, { f: () => l });
            var i = a(40753),
                r = a(18344);
            let l = i.gK.model('MixItem', {
                id: i.gK.string,
                title: i.gK.string,
                weblink: i.gK.string,
                covers: i.gK.maybe(i.gK.array(i.gK.string)),
                imagesLayoutType: i.gK.enumeration(Object.values(r.R)),
            });
        },
        21737: (e, t, a) => {
            a.d(t, { Q: () => s });
            var i = a(40753),
                r = a(7227),
                l = a(51231);
            let n = (e) => (0, i.wg)({ uid: e.uid, name: e.name, cover: (0, l.p)(e.cover), status: e.status }),
                s = (e) =>
                    (0, i.wg)({
                        id: e.id,
                        name: e.name,
                        owner: n(e.owner),
                        members: e.members.filter((t) => t.uid !== e.owner.uid).map(n),
                        wave: e.wave ? (0, r.l)(e.wave) : void 0,
                        status: e.status,
                    });
        },
        21944: (e, t, a) => {
            a.d(t, { IR: () => r, JQ: () => i, bL: () => n, ew: () => l });
            let i = 220,
                r = 88,
                l = 'px',
                n = '{lang}';
        },
        22786: (e, t, a) => {
            var i;
            (a.d(t, { y: () => i }),
                (function (e) {
                    ((e.DEFAULT = 'DEFAULT'), (e.CONTROL = 'CONTROL'), (e.CONTROL_ACCENT = 'CONTROL_ACCENT'), (e.MULTIVIBE = 'MULTIVIBE'), (e.PROMO = 'PROMO'));
                })(i || (i = {})));
        },
        22983: (e, t, a) => {
            var i;
            (a.d(t, { y: () => i }),
                (function (e) {
                    ((e.DEFAULT = 'default'), (e.MIX = 'mix'), (e.Q2V = 'q2v'), (e.MULTIVIBE = 'multivibe'));
                })(i || (i = {})));
        },
        23341: (e, t, a) => {
            a.d(t, { j: () => r });
            var i = a(40753);
            let r = i.gK.model('Pager', { page: i.gK.number, perPage: i.gK.number, total: i.gK.number, lastPage: i.gK.maybe(i.gK.boolean) });
        },
        26e3: (e, t, a) => {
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
            a.d(t, { Rk: () => s, VN: () => l, nd: () => n, vY: () => r });
            var i = a(70025);
            let r = 10,
                l = 1,
                n = [i.O.ABOUT, i.O.TRACKS],
                s = 5;
        },
        27506: (e, t, a) => {
            a.d(t, { F: () => i });
            var i = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), e);
            })({});
        },
        27984: (e, t, a) => {
            a.d(t, { H: () => i });
            var i = (function (e) {
                return ((e.ALBUM = 'album'), (e.ARTIST = 'artist'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), e);
            })({});
        },
        28870: (e, t, a) => {
            a.d(t, { K: () => r });
            var i = a(40753);
            let r = i.gK.model('CustomPlayerThumb', { href: i.gK.string, width: i.gK.number, height: i.gK.number });
        },
        30064: (e, t, a) => {
            a.d(t, { a: () => o });
            var i = a(40753),
                r = a(50633),
                l = a(97956),
                n = a(63425);
            let s = i.gK.model('Price', { value: i.gK.number, currency: i.gK.string }),
                o = i.gK
                    .model('Concert', {
                        id: i.gK.string,
                        dataSessionId: i.gK.maybe(i.gK.string),
                        datetime: i.gK.maybe(i.gK.string),
                        city: i.gK.maybe(i.gK.string),
                        place: i.gK.maybe(i.gK.string),
                        contentRating: i.gK.maybe(i.gK.string),
                        price: i.gK.maybe(s),
                        cashbackTitle: i.gK.maybe(i.gK.string),
                        cashbackValuePercent: i.gK.maybe(i.gK.number),
                        title: i.gK.maybe(i.gK.string),
                        cover: i.gK.maybe(n.$),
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
            a.d(t, { G: () => i });
            let i = (e) => 'object' == typeof e && null !== e && !Array.isArray(e);
        },
        30283: (e, t, a) => {
            a.d(t, { t: () => o });
            var i = a(40753),
                r = a(2258),
                l = a(3474);
            let n = i.gK.model('BarBelowContent', {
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
                s = i.gK.model('BarBelow', {
                    anchorId: i.gK.enumeration(Object.values(r.v)),
                    screenId: i.gK.string,
                    content: n,
                    feedbackToken: i.gK.maybeNull(i.gK.string),
                }),
                o = i.gK
                    .model('BarBelowMain', {
                        anchorId: i.gK.maybe(i.gK.string),
                        isVisible: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenShown: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenHidden: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenStarted: i.gK.maybe(i.gK.boolean),
                        list: i.gK.array(s),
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
            a.d(t, { N: () => i });
            var i = (function (e) {
                return ((e.IntroPlan = 'IntroPlan'), (e.IntroUntilPlan = 'IntroUntilPlan'), (e.TrialPlan = 'TrialPlan'), (e.TrialUntilPlan = 'TrialUntilPlan'), e);
            })({});
        },
        31510: (e, t, a) => {
            a.d(t, { e: () => i });
            let i = (e) => ({ uri: e.uri, color: e.color });
        },
        31661: (e, t, a) => {
            a.d(t, { W: () => r });
            var i = a(63565);
            let r = (e) => !!e && (e === i.g.RATING || e === i.g.YEAR);
        },
        31893: (e, t, a) => {
            var i;
            (a.d(t, { z: () => i }),
                (function (e) {
                    ((e.NONE = 'none'), (e.DEFAULT = 'default'), (e.CUSTOM = 'custom'));
                })(i || (i = {})));
        },
        31946: (e, t, a) => {
            a.d(t, { r: () => r });
            var i = a(67174);
            let r = (e) => (0, i.u)('/label/:labelId', { params: { labelId: e } });
        },
        32298: (e, t, a) => {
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
            a.d(t, { P: () => i, u: () => r });
            var i = (function (e) {
                    return ((e[(e.Mobile = 768)] = 'Mobile'), (e[(e.Desktop = 1440)] = 'Desktop'), e);
                })({}),
                r = (function (e) {
                    return ((e.Mobile = 'Mobile'), (e.Desktop = 'Desktop'), e);
                })({});
        },
        32932: (e, t, a) => {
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
            a.d(t, { k: () => i });
            let i = 100;
        },
        35367: (e, t, a) => {
            var i;
            (a.d(t, { A: () => i }),
                (function (e) {
                    ((e.ALL = 'ALL_WAVES_TAB'), (e.LIKED = 'LIKED_WAVES_TAB'), (e.ROOMS = 'WAVE_ROOMS_TAB'));
                })(i || (i = {})));
        },
        35994: (e, t, a) => {
            a.d(t, { R: () => r });
            var i = a(67174);
            let r = (e) => (0, i.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37862: (e, t, a) => {
            a.d(t, { Q: () => i });
            var i = (function (e) {
                return ((e.ALL = 'all'), e);
            })({});
        },
        38147: (e, t, a) => {
            a.d(t, { h: () => i });
            var i = (function (e) {
                return ((e.EMPTY = 'empty'), (e.DIRECT = 'direct'), (e.CREATIVE = 'creative'), (e.BRANDING = 'branding'), e);
            })({});
        },
        38514: (e, t, a) => {
            a.d(t, { L: () => r });
            var i = a(67174);
            let r = (e) => (0, i.u)('/album/:albumId', { params: { albumId: e } });
        },
        39339: (e, t, a) => {
            a.d(t, { $: () => v });
            var i = a(40753),
                r = a(89916),
                l = a(60385),
                n = a(79390),
                s = a(50633),
                o = a(27506),
                d = a(67174),
                g = a(23744),
                u = a(97335),
                c = a(67318),
                m = a(34407),
                p = a(554),
                y = a(18243),
                b = a(99007);
            let v = i.gK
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
                        return e.kind === b.j.LIKE || e.kind === b.j.CHART || e.generatedPlaylistType;
                    },
                    get isFavouritePlaylist() {
                        return e.kind === b.j.LIKE;
                    },
                    get isPublic() {
                        return e.visibility === l.L.PUBLIC;
                    },
                    get isLiked() {
                        if (!(0, i._n)(e)) return !1;
                        let { library: t } = (0, s.M)(e);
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
                        let { pinsCollection: t } = (0, s.M)(e);
                        return t.isPinned(this.pinId);
                    },
                    get isOwnPlaylist() {
                        let { user: t } = (0, s.M)(e);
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
                        let { library: t, user: a } = (0, s.M)(e);
                        if (a.isAuthorized) {
                            let r = yield t.togglePlaylistLike({ userId: a.account.data.uid, entityId: e.id, ownerId: e.uid, kindId: e.kind });
                            return ((0, i._n)(e) && r === n.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), r);
                        }
                    }),
                    togglePin: (0, i.L3)(function* () {
                        if (!(0, i._n)(e)) return;
                        let { pinsCollection: t, user: a } = (0, s.M)(e);
                        if (a.isAuthorized) return yield t.togglePlaylistPin({ uid: e.uid, kind: e.kind }, e.pinId);
                    }),
                    changePlaylist: (0, i.L3)(function* (t) {
                        if (!(0, i._n)(e)) return c.Y.ERROR;
                        let { usersResource: a, modelActionsLogger: l } = (0, i._$)(e);
                        try {
                            var n, s;
                            let i = yield a.changePlaylistRelative({ userId: e.uid, diff: t, revision: null != (n = e.revision) ? n : 0, playlistKind: e.kind });
                            return ((e.revision = i.revision), (e.isAvailable = null == (s = i.available) || s), c.Y.OK);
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
                        let { pinsCollection: t } = (0, s.M)(e),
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
                            { user: n } = (0, s.M)(e),
                            d = e.visibility,
                            g = e.isPublic ? l.L.PRIVATE : l.L.PUBLIC;
                        t && (g = t);
                        try {
                            return (
                                (e.visibility = g),
                                e.isOwnFavouritePlaylist
                                    ? yield n.setSettings({ userMusicVisibility: g })
                                    : yield a.togglePlaylistVisibility({ visibility: g, userId: e.uid, playlistKind: e.kind }),
                                o.F.OK
                            );
                        } catch (e) {
                            r.error(e);
                        }
                        return ((e.visibility = d), o.F.ERROR);
                    }),
                    getKey: (t) => ''.concat(t, '_').concat(e.id),
                }));
        },
        40512: (e, t, a) => {
            a.d(t, { $: () => r });
            var i = a(7123);
            let r = (e) => ({ type: i.z4.Unloaded, meta: { id: e.entityId } });
        },
        41427: (e, t, a) => {
            var i;
            (a.d(t, { $: () => i }),
                (function (e) {
                    ((e.TOP = 'top'),
                        (e.TRACK = 'track'),
                        (e.CLIP = 'clip'),
                        (e.ALBUM = 'album'),
                        (e.ARTIST = 'artist'),
                        (e.PLAYLIST = 'playlist'),
                        (e.KIDS_MUSIC = 'kids-music'),
                        (e.KIDS_PLAYLIST = 'kids-playlist'),
                        (e.SPOKEN_PLAYLIST = 'spoken-playlist'),
                        (e.PODCAST = 'podcast'),
                        (e.BOOK = 'book'),
                        (e.KIDS_PODCAST = 'kids-podcast'),
                        (e.KIDS_BOOK = 'kids-book'),
                        (e.WAVES = 'waves'),
                        (e.CONCERT = 'concert'));
                })(i || (i = {})));
        },
        41814: (e, t, a) => {
            a.d(t, { G: () => u });
            var i = a(40753),
                r = a(80989),
                l = a(22983),
                n = a(50633),
                s = a(97956),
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
                                let { pinsCollection: t } = (0, n.M)(e);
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
                                let { library: t } = (0, n.M)(e);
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
                                let { experiments: t } = (0, n.M)(e);
                                return t.checkExperiment(s.z.WebNextWaveAgentExperiment, 'on');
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
                            let { pinsCollection: t, user: a } = (0, n.M)(e);
                            if (a.isAuthorized) return yield t.toggleVibePin({ seeds: e.seeds }, e.pinId);
                        }),
                        toggleLike: (0, i.L3)(function* () {
                            if (!(0, i._n)(e) || !e.isLikeEnabled) return;
                            let { library: t, user: a } = (0, n.M)(e);
                            if (a.isAuthorized) return yield t.toggleVibeLike({ seeds: [...e.seeds] });
                        }),
                        getDescription() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                            if (!(0, i._n)(e)) return t;
                            let { experiments: a } = (0, n.M)(e);
                            return a.checkExperiment(s.z.WebNextVibeDescription, 'on') && void 0 !== (null == e ? void 0 : e.description) ? e.description : t;
                        },
                    }));
        },
        42078: (e, t, a) => {
            var i;
            (a.d(t, { _: () => i }),
                (function (e) {
                    ((e.ALBUM_ITEM = 'album_item'),
                        (e.ARTIST_ITEM = 'artist_item'),
                        (e.PLAYLIST_ITEM = 'playlist_item'),
                        (e.TRACK_ITEM = 'track_item'),
                        (e.LIKED_PLAYLIST_ITEM = 'liked_playlist_item'),
                        (e.PERSONAL_PLAYLIST_ITEM = 'personal_playlist_item'),
                        (e.WAVE_ITEM = 'wave_item'),
                        (e.WAVE_AGENT_ITEM = 'wave_agent_item'),
                        (e.MIX = 'mix'),
                        (e.MIX_CARD_ITEM = 'mix_card_item'),
                        (e.LIKED_ALBUM_ITEM = 'liked_album_item'),
                        (e.PRESAVED_ALBUM_ITEM = 'presaved_album_item'),
                        (e.CHART_ALBUM_ITEM = 'chart_album_item'),
                        (e.NON_MUSIC_ALBUM_ITEM = 'non_music_album_item'),
                        (e.MENU_ITEM = 'menu_item'),
                        (e.DONATION_ITEM = 'donation_item'),
                        (e.CLIP = 'clip'),
                        (e.CLIP_ITEM = 'clip_item'),
                        (e.CONCERT_ITEM = 'concert_item'),
                        (e.QUERY_TO_VIBE_ITEM = 'q2v_item'));
                })(i || (i = {})));
        },
        42205: (e, t, a) => {
            a.d(t, { z: () => i });
            let i = (e, t) => {
                let a = Number(t);
                return !Number.isNaN(a) && a > 0 && a < e.length ? a : 0;
            };
        },
        45923: (e, t, a) => {
            var i;
            (a.d(t, { r: () => i }),
                (function (e) {
                    ((e.TRACK = 'best_result_track'),
                        (e.ARTIST = 'best_result_artist'),
                        (e.CONCERT = 'best_result_concert'),
                        (e.RECENT_RELEASE = 'best_result_recent_release'),
                        (e.ALBUM = 'best_result_album'),
                        (e.WAVE = 'best_result_wave'),
                        (e.ARTISTS_RELATED = 'best_result_artists_related'),
                        (e.OVERVIEW = 'best_result_overview'),
                        (e.PODCAST = 'best_result_podcast'),
                        (e.PODCAST_EPISODE = 'best_result_podcast_episode'),
                        (e.NON_MUSIC = 'best_result_non_music'),
                        (e.CLIP = 'best_result_clip'),
                        (e.UPCOMING = 'best_result_upcoming'),
                        (e.PLAYLIST = 'best_result_playlist'),
                        (e.BOOK_CHAPTER = 'best_result_book_chapter'));
                })(i || (i = {})));
        },
        47255: (e, t, a) => {
            a.d(t, { J: () => i });
            let i = (e) => {
                if (e) return { value: e.value, currency: e.currency };
            };
        },
        47580: (e, t, a) => {
            a.d(t, { j: () => i });
            let i = (e) => e.map((e) => e.name).join(', ');
        },
        48404: (e, t, a) => {
            var i;
            (a.d(t, { a: () => i }),
                (function (e) {
                    ((e.LIKE = 'like'), (e.DISLIKE = 'dislike'), (e.NEUTRAL = 'neutral'));
                })(i || (i = {})));
        },
        50672: (e, t, a) => {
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
        51231: (e, t, a) => {
            a.d(t, { p: () => l });
            var i = a(40753),
                r = a(31510);
            let l = (e) => {
                let t = (0, r.e)(e);
                return (0, i.wg)(t);
            };
        },
        51611: (e, t, a) => {
            a.d(t, { h: () => n });
            var i = a(53548),
                r = a(4086),
                l = a(41928);
            let n = () => {
                let e = (0, l.N)().get(r.Xc),
                    t = e.getLanguage(),
                    a = e.getDefaultLanguage(),
                    n = e.getDictionary(),
                    s = e.getAvailableLanguages(),
                    o = (0, i.useCallback)(
                        (t) => {
                            e.setLanguage(t);
                        },
                        [t],
                    );
                return (0, i.useMemo)(() => ({ dictionary: n, language: t, defaultLanguage: a, availableLanguages: s, setLanguage: o }), [t, o]);
            };
        },
        51724: (e, t, a) => {
            a.d(t, { f: () => i });
            let i = (e) => {
                var t, a, i, r, l, n;
                let s = null == (t = e.available) || t,
                    o = null != (a = e.disclaimers) ? a : [];
                return (
                    e.contentRestrictions &&
                        ((s = null == (l = null == (i = e.contentRestrictions) ? void 0 : i.available) || l),
                        (o = null != (n = null == (r = e.contentRestrictions) ? void 0 : r.disclaimers) ? n : [])),
                    { available: s, disclaimers: o }
                );
            };
        },
        52440: (e, t, a) => {
            a.d(t, { I: () => d });
            var i = a(40753),
                r = a(27506),
                l = a(74773),
                n = a(66911),
                s = a(67311),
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
                        s.p,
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
                                var n;
                                return !!a && !(null == (n = e.pager) ? void 0 : n.lastPage);
                            },
                            get rejectedPagesCount() {
                                var s;
                                if (t.isInitialRequestRejected || !(null == (s = e.pageStates) ? void 0 : s.length)) return 0;
                                return e.pageStates.filter((e) => e === l.G.REJECT).length;
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            setPageState: (i, r) => {
                                let n;
                                if (([l.G.IDLE, l.G.PENDING].includes(e.initialRequestLoadingState) && (e.initialRequestLoadingState = r), a)) n = i + 1;
                                else {
                                    var s, o, d, g;
                                    n = Math.ceil(
                                        (null != (d = null == (s = e.pager) ? void 0 : s.total) ? d : 0) /
                                            (null != (g = null == (o = e.pager) ? void 0 : o.perPage) ? g : 1),
                                    );
                                }
                                let u = Math.max(i + 1, n);
                                (t.ensurePageStatesInitialized(u), e.pageStates && (e.pageStates[i] = r), r === l.G.REJECT && t.addLastRejectedPageToList(i));
                            },
                            setItems: (s, o) => {
                                var d;
                                let { page: g, pager: u, responseStatus: c } = o;
                                if (((e.requestsCount = (null != (d = e.requestsCount) ? d : 0) + 1), c === r.F.ERROR || !s || !u))
                                    return void t.setPageState(g, l.G.REJECT);
                                (e.pager
                                    ? a && ((e.pager.lastPage = u.lastPage), (e.pager.perPage = u.perPage))
                                    : (e.pager = { page: u.page, perPage: u.perPage, total: u.total, lastPage: u.lastPage }),
                                    t.setPageState(g, l.G.RESOLVE),
                                    (e.pager.page = g),
                                    a
                                        ? (e.items || (e.items = (0, i.wg)([])), e.items && e.items.push(...s))
                                        : (e.items || (e.items = (0, i.wg)(Array.from({ length: e.pager.total }, () => null))),
                                          e.items && (0, n.I)({ items: e.items, mappedRawItems: s, page: g, pageSize: e.pager.perPage })));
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
            a.d(t, { s: () => s });
            var i = a(40753),
                r = a(14283),
                l = a(51724),
                n = a(12906);
            let s = (e) => {
                var t, a;
                let { album: s, artists: o, bookmateOptionRequired: d, chart: g, likesCount: u, trailer: c, releaseYear: m, releaseDate: p } = e,
                    { available: y, disclaimers: b } = (0, l.f)(s);
                return (0, i.wg)({
                    id: s.id,
                    title: s.title,
                    coverUri: null == (t = s.cover) ? void 0 : t.uri,
                    type: s.albumType,
                    disclaimers: b,
                    artists: null == o ? void 0 : o.map((e) => (0, r.a)({ artist: e })),
                    averageColor: null == (a = s.cover) ? void 0 : a.color,
                    isAvailable: y,
                    likesCount: u,
                    bookmateOptionRequired: d,
                    chart: g,
                    trailer: (0, n.m)(c),
                    year: m ? Number(m) : void 0,
                    releaseDate: p,
                });
            };
        },
        54667: (e, t, a) => {
            var i;
            (a.d(t, { S: () => i }),
                (function (e) {
                    ((e.TRACK = 'track'),
                        (e.MUSIC = 'music'),
                        (e.NOISE = 'noise'),
                        (e.PODCAST = 'podcast-episode'),
                        (e.COMMENT = 'comment'),
                        (e.ARTICLE = 'article'),
                        (e.ASMR = 'asmr'),
                        (e.RADIO = 'radio'),
                        (e.SHOW = 'show'),
                        (e.LECTURE = 'lecture'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.POETRY = 'poetry'));
                })(i || (i = {})));
        },
        55025: (e, t, a) => {
            a.d(t, { b: () => d });
            var i = a(40753),
                r = a(44349),
                l = a(76626),
                n = a(96826),
                s = a(74773),
                o = a(59497);
            let d = i.gK
                .compose(i.gK.model('DownloadedTracks', { items: i.gK.maybeNull(i.gK.array(n.v)), tracks: i.gK.maybeNull(i.gK.frozen()) }), o.X)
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
                        if (e.loadingState !== s.G.PENDING)
                            try {
                                e.loadingState = s.G.PENDING;
                                let r = yield t.getTracks(a);
                                ((e.tracks = r), (e.items = (0, i.wg)(r.map((e) => (0, l.v)(e)))), e.loadingState !== s.G.IDLE && (e.loadingState = s.G.RESOLVE));
                            } catch (t) {
                                (r.error(t), e.loadingState !== s.G.IDLE && (e.loadingState = s.G.REJECT));
                            }
                    }),
                    reset() {
                        ((e.items = null), (e.tracks = null), (e.loadingState = s.G.IDLE));
                    },
                }));
        },
        56146: (e, t, a) => {
            a.d(t, { w: () => r });
            var i = a(40753);
            let r = (e) => (0, i.wg)({ position: e.position, progress: e.progress });
        },
        56846: (e, t, a) => {
            var i;
            (a.d(t, { E: () => i }),
                (function (e) {
                    ((e.SHOW_AND_LOAD = 'SHOW_AND_LOAD'), (e.LOAD_AND_SHOW = 'LOAD_AND_SHOW'));
                })(i || (i = {})));
        },
        58400: (e, t, a) => {
            a.d(t, { A: () => r });
            let i = /[+-]\d{2}:?\d{2}/,
                r = (e) => (null == e ? void 0 : e.replace(i, ''));
        },
        58870: (e, t, a) => {
            a.d(t, { b: () => n });
            var i = a(40753),
                r = a(56146),
                l = a(76626);
            let n = (e, t) => (0, i.wg)({ ...(0, l.v)(e), chart: t && (0, r.w)(t) });
        },
        60385: (e, t, a) => {
            var i;
            (a.d(t, { L: () => i }),
                (function (e) {
                    ((e.PUBLIC = 'public'), (e.PRIVATE = 'private'));
                })(i || (i = {})));
        },
        61691: (e, t, a) => {
            var i;
            (a.d(t, { _: () => i }),
                (function (e) {
                    ((e.UNKNOWN = 'unknown'),
                        (e.ALBUM = 'album'),
                        (e.SINGLE = 'single'),
                        (e.COMPILATION = 'compilation'),
                        (e.PODCAST = 'podcast'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.VIDEO_SINGLE = 'video-single'),
                        (e.VIDEO_ALBUM = 'video-album'),
                        (e.RADIO = 'radio'),
                        (e.ASMR = 'asmr'),
                        (e.NOISE = 'noise'));
                })(i || (i = {})));
        },
        62115: (e, t, a) => {
            a.d(t, { i: () => i });
            let i = 1e3;
        },
        63500: (e, t, a) => {
            var i;
            (a.d(t, { n: () => i }),
                (function (e) {
                    ((e.ALBUM = 'album_tab'), (e.PRESAVED_ALBUM = 'presaved_album_tab'));
                })(i || (i = {})));
        },
        63565: (e, t, a) => {
            var i;
            (a.d(t, { g: () => i }),
                (function (e) {
                    ((e.RATING = 'rating'), (e.YEAR = 'year'));
                })(i || (i = {})));
        },
        63698: (e, t, a) => {
            a.d(t, { l: () => r });
            var i = a(67174);
            let r = (e, t, a) =>
                (0, i.u)(t ? '/album/:albumId/track/:trackId' : '/track/:trackId', { params: t ? { albumId: t, trackId: e } : { trackId: e }, query: a });
        },
        64184: (e, t, a) => {
            a.d(t, { _: () => i });
            var i = (function (e) {
                return ((e.INFO = 'INFO'), (e.SUCCESS = 'SUCCESS'), e);
            })({});
        },
        65208: (e, t, a) => {
            a.d(t, { Y: () => g });
            var i = a(40753),
                r = a(89916),
                l = a(82212),
                n = a(21127),
                s = a(74773),
                o = a(59497),
                d = a(99159);
            let g = i.gK
                .compose(i.gK.model('Mixes', { items: i.gK.array(n.f), errorStatusCode: i.gK.maybeNull(i.gK.number) }), o.X)
                .views((e) => ({
                    get isLoading() {
                        return e.isNeededToLoad || e.loadingState === s.G.PENDING;
                    },
                    get isNotFound() {
                        let t = e.isResolved && 0 === e.items.length;
                        return e.errorStatusCode === r.X1.NOT_FOUND || t;
                    },
                }))
                .actions((e) => ({
                    getMixes: (0, i.L3)(function* (t) {
                        let { landingResource: a, modelActionsLogger: n } = (0, i._$)(e);
                        if (e.loadingState !== s.G.PENDING)
                            try {
                                e.loadingState = s.G.PENDING;
                                let r = yield a.getBlock({ source: { uri: '/landing/block/mixes', fullList: t }, type: l.t.MIXES });
                                ((e.items = { items: (0, i.wg)(r.items.map((e) => (0, d.J)(e.data))) }.items), (e.loadingState = s.G.RESOLVE));
                            } catch (t) {
                                (n.error(t),
                                    t instanceof r.GX && (t.statusCode === r.X1.NOT_FOUND || t.statusCode === r.X1.BAD_REQUEST) && (e.errorStatusCode = r.X1.NOT_FOUND),
                                    e.loadingState !== s.G.IDLE && (e.loadingState = s.G.REJECT));
                            }
                    }),
                }));
        },
        66564: (e, t, a) => {
            a.d(t, { k: () => i });
            let i = 36;
        },
        66911: (e, t, a) => {
            a.d(t, { I: () => i });
            function i(e) {
                let { items: t, mappedRawItems: a, page: i, pageSize: r } = e,
                    l = i * r,
                    n = 0;
                for (let e = l; e < l + r; e++) (a[n] && (t[e] = a[n]), n++);
            }
        },
        67311: (e, t, a) => {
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
            a.d(t, { Y: () => i });
            var i = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), (e.RELOAD = 'reload'), e);
            })({});
        },
        67780: (e, t, a) => {
            var i;
            (a.d(t, { H: () => i }),
                (function (e) {
                    ((e.LIKED_WAVE = 'liked_wave_item'), (e.WAVE_ROOM = 'wave_room_item'));
                })(i || (i = {})));
        },
        67879: (e, t, a) => {
            var i;
            (a.d(t, { z: () => i }),
                (function (e) {
                    ((e.NOT_FOUND = 'NOT_FOUND'),
                        (e.INVALID_SEEDS = 'INVALID_SEEDS'),
                        (e.ROOM_DUPLICATION = 'ROOM_DUPLICATION'),
                        (e.ROOM_NOT_FOUND = 'ROOM_NOT_FOUND'),
                        (e.ROOM_LIMIT_EXCEEDED = 'ROOM_LIMIT_EXCEEDED'));
                })(i || (i = {})));
        },
        70025: (e, t, a) => {
            a.d(t, { O: () => i });
            let i = { ABOUT: 'about', TRACKS: 'track-list' };
        },
        70030: (e, t, a) => {
            a.d(t, { u2: () => d, rl: () => i, mz: () => o, yq: () => u, zE: () => r });
            var i,
                r,
                l = a(9519),
                n = a(39499);
            (!(function (e) {
                ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'));
            })(i || (i = {})),
                (function (e) {
                    ((e.HIDDEN = 'HIDDEN'), (e.VISIBLE = 'VISIBLE'));
                })(r || (r = {})));
            class s {
                attachSkeleton(e) {
                    (this.disconnect(), (this.skeleton = e));
                }
                observe(e) {
                    let { element: t, id: a } = e;
                    t && this.detector && (this.targetsToIdMap.set(t, a), this.detector.observe(t));
                }
                unobserve(e) {
                    let { element: t } = e;
                    t && this.detector && (this.targetsToIdMap.delete(t), this.detector.unobserve(t));
                }
                observeList(e) {
                    return this.virtualizedMetadataLoader
                        ? (this.stopObservingList(),
                          (this.listItems = e.items),
                          (this.potentialBlocksIndexes = this.calculatePotentialBlocksIndexes()),
                          this.virtualizedMetadataLoader.observeList({ ...e, items: this.getPotentialItems(), onVisibilityChange: this.onListVisibilityChange }),
                          this.subscribeToBlocksLoadingStatus(),
                          () => this.stopObservingList())
                        : () => void 0;
                }
                disconnect() {
                    var e;
                    (this.stopObservingList(), null == (e = this.detector) || e.disconnect(), this.targetsToIdMap.clear(), (this.skeleton = void 0));
                }
                calculatePotentialBlocksIndexes() {
                    let e = [];
                    return (
                        this.listItems.forEach((t, a) => {
                            var r;
                            let l = null == (r = this.skeleton) ? void 0 : r.getNodeById(t.id);
                            l && l.state.loadingStatus.value !== i.REJECT && e.push(a);
                        }),
                        e
                    );
                }
                getPotentialItems() {
                    let e = [];
                    return (
                        this.potentialBlocksIndexes.forEach((t) => {
                            let a = this.listItems[t];
                            a && e.push(a);
                        }),
                        e
                    );
                }
                subscribeToBlocksLoadingStatus() {
                    this.listItems.forEach((e) => {
                        var t;
                        let a = null == (t = this.skeleton) ? void 0 : t.getNodeById(e.id);
                        if (!a) return;
                        let r = a.state.loadingStatus.value === i.REJECT,
                            l = a.state.loadingStatus.onChange(() => {
                                let e = a.state.loadingStatus.value === i.REJECT;
                                e !== r && ((r = e), this.updatePotentialBlocksIndexes());
                            });
                        this.blocksLoadingStatusUnsubs.push(l);
                    });
                }
                stopObservingList() {
                    var e;
                    (this.blocksLoadingStatusUnsubs.forEach((e) => e()),
                        (this.blocksLoadingStatusUnsubs = []),
                        null == (e = this.virtualizedMetadataLoader) || e.unobserveList(),
                        (this.listItems = []),
                        (this.potentialBlocksIndexes = []));
                }
                constructor({ visibilityConfig: e }) {
                    if (
                        ((0, l._)(this, 'detector', void 0),
                        (0, l._)(this, 'virtualizedMetadataLoader', void 0),
                        (0, l._)(this, 'skeleton', void 0),
                        (0, l._)(this, 'targetsToIdMap', new Map()),
                        (0, l._)(this, 'listItems', []),
                        (0, l._)(this, 'potentialBlocksIndexes', []),
                        (0, l._)(this, 'blocksLoadingStatusUnsubs', []),
                        (0, l._)(this, 'updatePotentialBlocksIndexes', () => {
                            var e;
                            let t = this.potentialBlocksIndexes,
                                a = this.calculatePotentialBlocksIndexes();
                            ((this.potentialBlocksIndexes = a),
                                (t.length === a.length && t.every((e, t) => e === a[t])) ||
                                    null == (e = this.virtualizedMetadataLoader) ||
                                    e.updateItems(this.getPotentialItems()));
                        }),
                        (0, l._)(this, 'setNodeVisibility', (e, t) => {
                            var a;
                            let i = null == (a = this.skeleton) ? void 0 : a.getNodeById(e);
                            if (!i) return;
                            let l = t ? r.VISIBLE : r.HIDDEN;
                            i.state.visibilityStatus.value !== l && (i.state.visibilityStatus.value = l);
                        }),
                        (0, l._)(this, 'onListVisibilityChange', (e) => {
                            e.forEach((e) => {
                                this.setNodeVisibility(e.id, e.isVisible);
                            });
                        }),
                        (0, l._)(this, 'onElementsVisibilityChange', (e) => {
                            for (let t of e) {
                                let e = this.targetsToIdMap.get(t.target);
                                e && this.setNodeVisibility(e, t.isIntersecting);
                            }
                        }),
                        'listVisibility' === e.type)
                    ) {
                        this.virtualizedMetadataLoader = e.virtualizedMetadataLoader;
                        return;
                    }
                    this.detector = e.detectorFactory.create({ onVisibilityChange: this.onElementsVisibilityChange });
                }
            }
            class o {
                async loadAndCreateSkeleton(e) {
                    let { data: t, preloadedBlocksMeta: a } = e,
                        i = this.skeletonFactory.create({ data: t });
                    (this.visibilityController && this.visibilityController.attachSkeleton(i),
                        await i.loadSkeletonMeta(),
                        i.createSkeletonTree(a),
                        i.onNodesVisibilityChange(),
                        (this.skeleton = i));
                }
                createSkeleton(e) {
                    let { data: t, preloadedBlocksMeta: a } = e,
                        i = this.skeletonFactory.create({ data: t });
                    (this.visibilityController && this.visibilityController.attachSkeleton(i), i.createSkeletonTree(a), i.onNodesVisibilityChange(), (this.skeleton = i));
                }
                async loadNodes(e) {
                    if (!this.skeleton) return;
                    let t = [];
                    for (let a of e) {
                        let e = this.skeleton.getNodeById(a);
                        e && t.push(e.load());
                    }
                    await Promise.allSettled(t);
                }
                createVisibilityController(e) {
                    this.hasVisibilityController ||
                        ((this.visibilityController = new s(e)),
                        this.skeleton && this.visibilityController.attachSkeleton(this.skeleton),
                        (this.hasVisibilityController = !0));
                }
                observe(e) {
                    let { target: t, loadIfNoElement: a = !1 } = e,
                        { element: i, id: r } = t;
                    if (!i && a) {
                        var l;
                        let e = null == (l = this.skeleton) ? void 0 : l.getNodeById(r);
                        null == e || e.load();
                        return;
                    }
                    if (!this.visibilityController) throw new n.t('VisibilityController has not been created');
                    this.visibilityController.observe(t);
                }
                unobserve(e) {
                    if (!this.visibilityController) throw new n.t('VisibilityController has not been created');
                    this.visibilityController.unobserve(e);
                }
                observeList(e) {
                    if (!this.visibilityController) throw new n.t('VisibilityController has not been created');
                    return this.visibilityController.observeList(e);
                }
                destroy() {
                    var e, t;
                    (null == (e = this.visibilityController) || e.disconnect(), null == (t = this.skeleton) || t.destroy(), (this.skeleton = void 0));
                }
                constructor({ skeletonFactory: e }) {
                    ((0, l._)(this, 'skeletonFactory', void 0),
                        (0, l._)(this, 'visibilityController', void 0),
                        (0, l._)(this, 'hasVisibilityController', !1),
                        (0, l._)(this, 'skeleton', void 0),
                        (this.skeletonFactory = e));
                }
            }
            class d {
                observe(e, t) {
                    let a = new ResizeObserver(() => t());
                    return (a.observe(e, { box: 'border-box' }), () => a.disconnect());
                }
            }
            let g = (e) => 'window' in e && e.window === e;
            class u {
                observeList(e) {
                    let { container: t, scrollElement: a, items: i, gap: r, overscan: l = 2, onVisibilityChange: n } = e;
                    if (
                        (this.unobserveList(),
                        (this.container = t),
                        (this.scrollElement = a),
                        (this.items = i),
                        (this.gap = r),
                        (this.overscan = Number.isFinite(l) ? Math.max(0, l) : 2),
                        (this.onVisibilityChange = n),
                        (this.abortController = new AbortController()),
                        this.rebuildLayout(),
                        this.scrollElement.addEventListener('scroll', this.scheduleRefresh, { passive: !0, signal: this.abortController.signal }),
                        !g(a))
                    ) {
                        var s;
                        this.stopObservingResize = null == (s = this.resizeObserverAdapter) ? void 0 : s.observe(a, this.scheduleRefresh);
                    }
                    this.refresh();
                }
                updateItems(e) {
                    ((this.items = e), this.rebuildLayout(), this.refresh());
                }
                refresh() {
                    if ((this.cancelScheduledRefresh(), !this.container || !this.scrollElement || !this.onVisibilityChange)) return;
                    if (!this.container.isConnected || 0 === this.layout.totalSize) return void this.updateVisibility([]);
                    let e = this.container.getBoundingClientRect(),
                        t = g(this.scrollElement) ? { top: 0, bottom: this.scrollElement.innerHeight } : this.scrollElement.getBoundingClientRect(),
                        a = Math.max(0, t.top - e.top),
                        i = Math.min(this.layout.totalSize, t.bottom - e.top);
                    if (i <= a) return void this.updateVisibility([]);
                    let r = ((e) => {
                        let { items: t, viewportStart: a, viewportEnd: i, overscan: r } = e;
                        if (0 === t.length) return [];
                        let l = ((e, t) => {
                                let a = 0,
                                    i = e.length - 1,
                                    r = -1;
                                for (; a <= i;) {
                                    let l = Math.floor((a + i) / 2),
                                        n = e[l];
                                    if (!n) break;
                                    n.end >= t ? ((r = l), (i = l - 1)) : (a = l + 1);
                                }
                                return r;
                            })(t, a),
                            n = ((e, t) => {
                                let a = 0,
                                    i = e.length - 1,
                                    r = -1;
                                for (; a <= i;) {
                                    let l = Math.floor((a + i) / 2),
                                        n = e[l];
                                    if (!n) break;
                                    n.start <= t ? ((r = l), (a = l + 1)) : (i = l - 1);
                                }
                                return r;
                            })(t, i);
                        if (-1 === l || -1 === n || l > n) return [];
                        let s = Math.max(0, l - r),
                            o = Math.min(t.length - 1, n + r);
                        return t.slice(s, o + 1);
                    })({ items: this.layout.items, viewportStart: a, viewportEnd: i, overscan: this.overscan });
                    this.updateVisibility(r);
                }
                unobserveList() {
                    var e, t;
                    (null == (e = this.stopObservingResize) || e.call(this),
                        (this.stopObservingResize = void 0),
                        null == (t = this.abortController) || t.abort(),
                        (this.abortController = void 0),
                        this.cancelScheduledRefresh(),
                        this.updateVisibility([]),
                        (this.animationFrameId = void 0),
                        (this.container = void 0),
                        (this.scrollElement = void 0),
                        (this.items = []),
                        (this.layout = { items: [], totalSize: 0 }),
                        (this.gap = 0),
                        (this.overscan = 2),
                        (this.onVisibilityChange = void 0));
                }
                updateVisibility(e) {
                    let t = new Set(e.map((e) => e.id)),
                        a = [];
                    if (
                        (t.forEach((e) => {
                            this.visibleItemIds.has(e) || a.push({ id: e, isVisible: !0 });
                        }),
                        this.visibleItemIds.forEach((e) => {
                            t.has(e) || a.push({ id: e, isVisible: !1 });
                        }),
                        (this.visibleItemIds = t),
                        a.length > 0)
                    ) {
                        var i;
                        null == (i = this.onVisibilityChange) || i.call(this, a);
                    }
                }
                constructor({ resizeObserverAdapter: e } = {}) {
                    ((0, l._)(this, 'resizeObserverAdapter', void 0),
                        (0, l._)(this, 'container', void 0),
                        (0, l._)(this, 'scrollElement', void 0),
                        (0, l._)(this, 'gap', 0),
                        (0, l._)(this, 'overscan', 2),
                        (0, l._)(this, 'onVisibilityChange', void 0),
                        (0, l._)(this, 'abortController', void 0),
                        (0, l._)(this, 'items', []),
                        (0, l._)(this, 'layout', { items: [], totalSize: 0 }),
                        (0, l._)(this, 'visibleItemIds', new Set()),
                        (0, l._)(this, 'animationFrameId', void 0),
                        (0, l._)(this, 'stopObservingResize', void 0),
                        (0, l._)(this, 'rebuildLayout', () => {
                            this.layout = ((e) => {
                                let { items: t, gap: a } = e,
                                    i = [],
                                    r = 0,
                                    l = !1;
                                return (
                                    t.forEach((e, t) => {
                                        if (e.estimatedSize <= 0) return;
                                        let n = e.estimatedSize + a;
                                        (i.push({ id: e.id, index: t, start: r, end: r + n, size: n }), (r += n), (l = !0));
                                    }),
                                    { items: i, totalSize: l ? Math.max(0, r - a) : 0 }
                                );
                            })({ items: this.items, gap: this.gap });
                        }),
                        (0, l._)(this, 'cancelScheduledRefresh', () => {
                            var e;
                            if (void 0 === this.animationFrameId) return;
                            let t = null == (e = this.container) ? void 0 : e.ownerDocument.defaultView;
                            (null == t || t.cancelAnimationFrame(this.animationFrameId), (this.animationFrameId = void 0));
                        }),
                        (0, l._)(this, 'scheduleRefresh', () => {
                            if (!this.container || void 0 !== this.animationFrameId) return;
                            let e = this.container.ownerDocument.defaultView;
                            if (!e) return void this.refresh();
                            this.animationFrameId = e.requestAnimationFrame(() => {
                                ((this.animationFrameId = void 0), this.refresh());
                            });
                        }),
                        (this.resizeObserverAdapter = e));
                }
            }
        },
        70047: (e, t, a) => {
            a.d(t, { ContainerProvider: () => m });
            var i = a(88800),
                r = a(53548),
                l = a(30282),
                n = a(4086),
                s = a(41928);
            let o = (0, r.cache)(async (e, t, i, r, n, s, o, d, g, u, c, m, p, y, b, v) => {
                    let E = (0, l.IU)(t);
                    {
                        let [{ env: t, publicConfig: i }, { createDesktopContainer: r }] = await Promise.all([
                            E,
                            Promise.all([a.e(8283), a.e(3979), a.e(1625), a.e(5416), a.e(4874), a.e(8145)]).then(a.bind(a, 8145)),
                        ]);
                        return r({ tld: e, env: t, publicConfig: i, customApiPrefixUrl: y });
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
                                            icookie: n,
                                            serverDetectedLocale: s,
                                            changeLanguageToken: o,
                                            userAgent: d,
                                            incomingRequestId: g,
                                            browserInfo: u,
                                            customApiPrefixUrl: c,
                                            customApiToken: m,
                                            requestUrl: p,
                                        } = e,
                                        { rawCookieString: y } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                    return [t, a, i, r, l, n, s, o, d, g, y, u.name, u.version, c, m, p];
                                })(a),
                            )),
                        d);
                    return (await i.get(n.Xc).loadDictionary(), await (null == (t = await i.get(n.RG)) ? void 0 : t()), i);
                },
                c = (e) => {
                    let { children: t, containerLoader: a } = e,
                        l = (0, r.use)(a);
                    return (0, i.jsxs)(s.B.Provider, { value: l, children: [!1, t] });
                },
                m = (e) => {
                    let { children: t, baseSetup: a } = e,
                        l = u({ baseSetup: a });
                    return (0, i.jsx)(r.Suspense, { fallback: (0, i.jsx)(g.AppSuspenseLoader, {}), children: (0, i.jsx)(c, { containerLoader: l, children: t }) });
                };
        },
        70565: (e, t, a) => {
            a.d(t, { I: () => r });
            var i = a(76794);
            let r = (e) => {
                let t = e === i.J.UGC,
                    a = e === i.J.OWN,
                    r = e === i.J.OWN_REPLACED_TO_UGC;
                return { isUGC: t, isOwn: a, isOwnReplacedToUGC: r, isNonUserGenerated: !t && !r };
            };
        },
        70726: (e, t, a) => {
            a.d(t, { I: () => i });
            var i = (function (e) {
                return ((e.VIDEO = 'video'), (e.AUDIO = 'audio'), e);
            })({});
        },
        71104: (e, t, a) => {
            a.d(t, { c: () => i });
            let i = 20;
        },
        71594: (e, t, a) => {
            a.d(t, { s: () => i });
            let i = RegExp('(px|%)$');
        },
        71774: (e, t, a) => {
            a.d(t, { T: () => i });
            var i = (function (e) {
                return ((e.BRANDED = 'branded'), (e.DEFAULT = 'default'), (e.DUCK = 'duck'), (e.CAR = 'car'), e);
            })({});
        },
        73245: (e, t, a) => {
            a.d(t, { b: () => l });
            var i = a(40753),
                r = a(12906);
            let l = (e) => {
                var t, a;
                let { playlist: l, generatedPlaylistType: n, likesCount: s, trailer: o, tracksCount: d } = e;
                return (0, i.wg)({
                    isAvailable: null == (a = l.available) || a,
                    uuid: l.playlistUuid,
                    title: l.title,
                    uid: l.uid,
                    kind: l.kind,
                    coverUri: null == (t = l.cover) ? void 0 : t.uri,
                    generatedPlaylistType: n,
                    likesCount: s,
                    tracksCount: d,
                    trailer: (0, r.m)(o),
                });
            };
        },
        73596: (e, t, a) => {
            a.d(t, { AppSuspenseLoader: () => s });
            var i = a(88800),
                r = a(53548),
                l = a(87396);
            let n = (0, r.createContext)(null),
                s = () => {
                    let e = (0, r.useContext)(n);
                    return ((0, r.useLayoutEffect)(() => (null == e ? void 0 : e()), [e]), e ? null : (0, i.jsx)(l.MainSuspenseLoader, {}));
                };
        },
        74591: (e, t, a) => {
            a.d(t, { c: () => i });
            var i = (function (e) {
                return ((e.IDLE = 'idle'), (e.SUCCESS = 'success'), (e.ERROR = 'error'), e);
            })({});
        },
        75177: (e, t, a) => {
            var i;
            (a.d(t, { D: () => i }),
                (function (e) {
                    ((e.ALBUM = 'ALBUM'), (e.WAVE = 'WAVE'), (e.PROMO_LINK = 'PROMO_LINK'), (e.SETTING = 'SETTING'), (e.NON_MUSIC = 'NON_MUSIC'));
                })(i || (i = {})));
        },
        76638: (e, t, a) => {
            a.d(t, { StoreProvider: () => cq });
            var i,
                r,
                l,
                n,
                s,
                o,
                d,
                g,
                u,
                c,
                m,
                p,
                y,
                b,
                v,
                E,
                S = a(88800),
                K = a(84961),
                I = a(58390),
                L = a(30282),
                T = a(35412),
                h = a(4086),
                N = a(41928),
                A = a(223),
                f = a(89108),
                C = a(70003),
                R = a(72288),
                k = a(16818),
                D = a(40753),
                P = a(50633),
                _ = a(97956),
                O = a(67311);
            let w = D.gK.model('Cpa', { clid: D.gK.string, artistId: D.gK.number }),
                G = D.gK
                    .compose(D.gK.model('AlbumCpa', { albumId: D.gK.maybeNull(D.gK.number), cpa: D.gK.maybeNull(w) }), O.p)
                    .views((e) => ({
                        isPlusCPAEnabled(t) {
                            let { pageAlbumId: a, albumId: i, isNonMusic: r } = t,
                                {
                                    experiments: l,
                                    user: { isAuthorized: n },
                                } = (0, P.M)(e);
                            return !1;
                        },
                        isPlusCPAPlayerBarEnabled(t, a) {
                            let {
                                    experiments: i,
                                    user: { hasPlus: r },
                                } = (0, P.M)(e),
                                l = i.checkExperiment(_.z.WebNextPlusCPA, 'on');
                            return ((e) => {
                                let {
                                    isCpaFeatureEnabled: t,
                                    isDesktop: a,
                                    hasPlus: i,
                                    albumId: r,
                                    isNonMusic: l,
                                    cpaAlbumId: n,
                                    hasCpa: s,
                                    isPlusCPAExperimentEnabled: o,
                                } = e;
                                return !!t && !a && !i && !!r && !l && (!!o || (r === n && s));
                            })({
                                isCpaFeatureEnabled: !1,
                                isDesktop: L.NN,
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
                                    experiments: n,
                                    settings: s,
                                    user: { hasPlus: o },
                                } = (0, P.M)(e);
                            return (null == (a = s.browserInfo) || a.isTouch, !1);
                        },
                        isHidePlusModalEnabled(t, a) {
                            var i;
                            let {
                                settings: r,
                                user: { hasPlus: l },
                            } = (0, P.M)(e);
                            return (null == (i = r.browserInfo) || i.isTouch, !1);
                        },
                    }))
                    .actions((e) => ({
                        getCpa: (0, D.L3)(function* (t) {
                            let { albumId: a, preloadedCpa: i } = t,
                                { experiments: r, user: l } = (0, P.M)(e);
                        }),
                        reset() {
                            ((e.albumId = null), e.destroyItems([e.cpa]));
                        },
                    }));
            var M = a(89916),
                U = a(18143);
            (((i || (i = {})).RECENT_ALBUMS = 'recent-albums'),
                (function (e) {
                    ((e[(e.DAY = 1)] = 'DAY'), (e[(e.WEEK = 7)] = 'WEEK'), (e[(e.MONTH = 30)] = 'MONTH'));
                })(r || (r = {})));
            var B = a(96820),
                V = a(74773);
            let x = (e, t, a) => {
                let i = e.get(t);
                if (i) return void i.push(a);
                e.set(t, [a]);
            };
            var F = a(27395),
                j = a(20012);
            let W = (e) => ({ type: j.r.TEXT, data: null != e ? e : null, loadingState: V.G.RESOLVE });
            var X = a(54667);
            let $ = (e) => {
                    var t;
                    let { data: a, ...i } = e;
                    return { type: null != (t = null == a ? void 0 : a.type) ? t : X.S.TRACK, data: null != a ? a : null, ...i };
                },
                Y = (e) => ''.concat(e, '-text'),
                J = (e) => String(e),
                q = (e) => e.filter((e) => e.type !== j.r.TEXT),
                H = (e, t) => e.map((e) => ''.concat(e, ':').concat(t));
            var z = a(50914);
            let Q = (e) => !!(e && 'positionInContext' in e);
            var Z = a(51888);
            !(function (e) {
                ((e.TEXT = 'TEXT'), (e.SYNC = 'SYNC'), (e.NONE = 'NONE'));
            })(l || (l = {}));
            var ee = a(61691);
            let et = (e) => {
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
                ea = (e) => {
                    var t, a, i, r;
                    let n = { available: !!(null == e ? void 0 : e.hasTrailer) };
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
                        hasLyrics: (null == e ? void 0 : e.lyricsAvailability) && e.lyricsAvailability !== l.NONE,
                        hasSyncLyrics: (null == e ? void 0 : e.lyricsAvailability) === l.SYNC,
                        shouldRememberPosition: null == e ? void 0 : e.rememberPosition,
                        trailer: n,
                        realId: null == e ? void 0 : e.realId,
                        cutoutCover: null == e ? void 0 : e.artistCutoutCover,
                        artists: null == e ? void 0 : e.artists.map(et),
                        albums: (null == e ? void 0 : e.album)
                            ? [
                                  ((e) => {
                                      var t, a, i, r, l, n;
                                      return {
                                          id: e.id,
                                          title: e.title,
                                          coverUri: null == (t = e.cover) ? void 0 : t.uri,
                                          type: void 0 === e.albumType ? void 0 : null != (n = Object.values(ee._).find((t) => t === e.albumType)) ? n : ee._.UNKNOWN,
                                          averageColor: null == (a = e.cover) ? void 0 : a.color,
                                          isAvailable: !!(null == (i = e.contentRestrictions) ? void 0 : i.available),
                                          disclaimers: null == (l = e.contentRestrictions) || null == (r = l.disclaimers) ? void 0 : r.slice(),
                                      };
                                  })(e.album),
                              ]
                            : [],
                    };
                },
                ei = (e) => {
                    let { items: t, indexItems: a, trackIds: i, loadingState: r } = e;
                    for (let e of i) {
                        let i = a.get(String(e));
                        if (i)
                            for (let a of i) {
                                let i = t[a];
                                Q(i) && ((i.id = e), (i.type = X.S.TRACK), (i.data = null), (i.position = void 0), (i.isBest = void 0), (i.loadingState = r));
                            }
                    }
                };
            var er = a(96826),
                el = a(59497);
            let en = D.gK
                    .compose(
                        D.gK.model('VolumeItemTrack', {
                            type: D.gK.maybe(D.gK.enumeration(Object.values(X.S))),
                            id: D.gK.union(D.gK.string, D.gK.number),
                            data: D.gK.maybeNull(er.v),
                            position: D.gK.maybe(D.gK.number),
                            positionInContext: D.gK.number,
                            isBest: D.gK.maybe(D.gK.boolean),
                            hasEverFinished: D.gK.maybe(D.gK.boolean),
                        }),
                        el.X,
                    )
                    .actions((e) => ({
                        updateEverFinished: (t) => {
                            e.hasEverFinished = t;
                        },
                    }))
                    .named('VolumeItemTrack'),
                es = D.gK.compose(D.gK.model('VolumeItemText', { type: D.gK.literal(j.r.TEXT), data: D.gK.maybeNull(D.gK.number) }), el.X),
                eo = D.gK.union(es, en),
                ed = (e, t) => {
                    var a, i;
                    if (!e.checkExperiment(t, 'on')) return;
                    let r = null == (i = e.getExperiment(t)) || null == (a = i.value) ? void 0 : a.imp_id;
                    if ('string' != typeof r || !r.trim()) return;
                    let l = Number(r);
                    if (Number.isFinite(l)) return l;
                };
            var eg = a(42078),
                eu = a(52643);
            let ec = (e, t, a, i) => ({ type: eg._.ALBUM_ITEM, data: (0, eu.s)({ album: e, artists: t, trailer: a, releaseDate: i }) });
            var em = a(14283);
            let ep = (e, t) => ({ type: eg._.ARTIST_ITEM, data: (0, em.a)({ artist: e, trailer: t }) });
            var ey = a(73245);
            let eb = (e) => {
                    let { playlist: t, likesCount: a, trailer: i, tracksCount: r } = e;
                    return { type: eg._.LIKED_PLAYLIST_ITEM, data: (0, ey.b)({ playlist: t, likesCount: a, trailer: i, tracksCount: r }) };
                },
                ev = (e, t) => ({ type: eg._.PLAYLIST_ITEM, data: (0, ey.b)({ playlist: e, trailer: t }) });
            var eE = a(7227);
            let eS = (e) => (0, D.wg)({ type: eg._.WAVE_AGENT_ITEM, data: (0, eE.l)(e.data.wave, e.data.agent) }),
                eK = (e) => {
                    var t;
                    let a =
                        null == (t = (e || {}).items)
                            ? void 0
                            : t.map((e) => {
                                  switch (e.type) {
                                      case eg._.LIKED_PLAYLIST_ITEM:
                                          return eb({ playlist: e.data.playlist, likesCount: e.data.likesCount, trailer: e.data.trailer });
                                      case eg._.ALBUM_ITEM:
                                          return ec(e.data.album, e.data.artists, e.data.trailer, e.data.releaseDate);
                                      case eg._.ARTIST_ITEM:
                                          return ep(e.data.artist, e.data.trailer);
                                      case eg._.WAVE_AGENT_ITEM:
                                          return eS(e);
                                      case eg._.PLAYLIST_ITEM:
                                          return ev(e.data.playlist, e.data.trailer);
                                  }
                              });
                    return (0, D.wg)({ items: a });
                };
            var eI = (function (e) {
                    return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), (e.OUTDATED = 'OUTDATED'), e);
                })({}),
                eL = a(82212),
                eT = a(56846);
            function eh(e) {
                return {
                    id: e,
                    type: eL.t.ARTIST_RECOMMENDATIONS_PROMO,
                    loadingState: eI.IDLE,
                    isNotFound: !1,
                    hasSentAnalyticsOnLoaded: !1,
                    meta: { showPolicy: eT.E.LOAD_AND_SHOW },
                };
            }
            let eN = (e) =>
                    (0, D.wg)({
                        album: (0, eu.s)({ album: e.album, artists: e.artists }),
                        artists: e.artists.map((e) => (0, em.a)({ artist: e })),
                        cover: e.cover,
                        coverContentMode: e.coverContentMode,
                        clickUrl: e.reporting.clickUrl,
                        yclid: e.playbackParams.yclid,
                        utm: e.playbackParams.utm,
                    }),
                eA = (e) => ({ url: e.url, timeMs: e.timeMs }),
                ef = (e) => {
                    if (e) return { adImpressions: eA(e.adImpressions), blockImpression: eA(e.blockImpression), blockRender: eA(e.blockRender) };
                },
                eC = (e) => {
                    let t = ef(e.reporting),
                        a = e.albumBanners.map((e) => ({ ...eN(e), adImpressions: e.adImpressions }));
                    return (0, D.wg)({ reporting: t, items: a });
                },
                eR = (e) => {
                    let { showPolicy: t, isNeededToLoad: a, isLoading: i, isLoaded: r, isRejected: l, isNotEmpty: n, isOutdated: s, isNeededToHide: o } = e;
                    if (o) return !1;
                    switch (t) {
                        case eT.E.SHOW_AND_LOAD:
                            if (i || l || a) return !0;
                            return n;
                        case eT.E.LOAD_AND_SHOW:
                            return (r && n) || !!s;
                        default:
                            return !0;
                    }
                },
                ek = D.gK
                    .model('LandingBaseBlock', {
                        loadingState: D.gK.enumeration(Object.values(eI)),
                        id: D.gK.string,
                        isNotFound: D.gK.boolean,
                        hasSentAnalyticsOnLoaded: D.gK.boolean,
                        meta: D.gK.maybe(D.gK.frozen()),
                    })
                    .views((e) => ({
                        get isNeededToLoad() {
                            return e.loadingState === eI.IDLE;
                        },
                        get isLoading() {
                            return e.loadingState === eI.PENDING;
                        },
                        get isLoaded() {
                            return e.loadingState === eI.RESOLVE;
                        },
                        get isRejected() {
                            return e.loadingState === eI.REJECT;
                        },
                        get isOutdated() {
                            return e.loadingState === eI.OUTDATED;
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
                            e.loadingState = eI.OUTDATED;
                        },
                        setIsNeededToLoad() {
                            e.loadingState = eI.IDLE;
                        },
                    })),
                eD = D.gK.model('LandingBlockFetchableMetaSource', { uri: D.gK.string, countWeb: D.gK.maybe(D.gK.number), count: D.gK.maybe(D.gK.number) }),
                eP = D.gK.model('LandingBlockFetchableMeta', {
                    title: D.gK.maybe(D.gK.string),
                    description: D.gK.maybe(D.gK.string),
                    viewAllActionLink: D.gK.maybeNull(D.gK.string),
                    source: D.gK.maybe(eD),
                    showPolicy: D.gK.maybe(D.gK.string),
                    coverStyle: D.gK.maybe(D.gK.string),
                });
            var e_ = a(7947),
                eO = a(90544),
                ew = a(67174),
                eG = a(63425);
            let eM = D.gK
                    .model('PromoDataItem', {
                        album: e_.J,
                        artists: D.gK.array(eO.P),
                        cover: eG.$,
                        coverContentMode: D.gK.maybe(D.gK.string),
                        clickUrl: D.gK.string,
                        yclid: D.gK.string,
                        utm: D.gK.frozen(),
                        hasClicked: D.gK.optional(D.gK.boolean, !1),
                    })
                    .views((e) => {
                        let t = {
                            get reportingProperties() {
                                return { ...e.utm, yclid: e.yclid };
                            },
                            get albumUrl() {
                                let { href: a } = (0, ew.u)(e.album.url, { query: t.reportingProperties });
                                return a;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        setClicked: (0, D.L3)(function* () {
                            if (!(0, D._n)(e) || e.hasClicked) return;
                            let { prefixlessResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            try {
                                ((e.hasClicked = !0), yield t.reportForPromo(e.clickUrl));
                            } catch (e) {
                                a.error(e);
                            }
                        }),
                    })),
                eU = D.gK.model('PromoDataReportingOptions', { url: D.gK.string, timeMs: D.gK.number }),
                eB = D.gK.model('PromoDataReporting', { blockRender: eU, blockImpression: eU, adImpressions: eU }),
                eV = D.gK.model('Promo', { reporting: D.gK.maybe(eB), items: D.gK.array(eM) }).actions((e) => ({
                    report: (0, D.L3)(function* (t) {
                        if (!(0, D._n)(e)) return;
                        let { prefixlessResource: a, modelActionsLogger: i } = (0, D._$)(e);
                        try {
                            yield a.reportForPromo(t);
                        } catch (e) {
                            i.error(e);
                        }
                    }),
                })),
                ex = eM
                    .props({ adImpressions: eU })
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
                        reportImpression: (0, D.L3)(function* () {
                            if (!(0, D._n)(e)) return;
                            let { prefixlessResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            try {
                                yield t.reportForPromo(e.adImpressions.url);
                            } catch (e) {
                                a.error(e);
                            }
                        }),
                    })),
                eF = eV.props({ items: D.gK.array(ex) }).named('ArtistRecommendationsPromoData'),
                ej = ek
                    .props({
                        type: D.gK.union(D.gK.literal(eL.t.ARTIST_RECOMMENDATIONS_PROMO), D.gK.literal(eL.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO)),
                        data: D.gK.maybe(eF),
                        meta: eP,
                    })
                    .named('ArtistRecommendationsPromo')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                eW = D.gK.compose(D.gK.model('ArtistRecommendationsPromoPage', { artistRecommendationsPromo: D.gK.maybe(ej) }), O.p).actions((e) => ({
                    getArtistRecommendationsPromo: (0, D.L3)(function* (t) {
                        let { promoResource: a, modelActionsLogger: i } = (0, D._$)(e),
                            r = e.artistRecommendationsPromo;
                        if (r && !r.isLoading)
                            try {
                                r.loadingState = eI.PENDING;
                                let e = yield a.getBlockBanners(t);
                                if (!(0, D._n)(r)) return;
                                ((r.data = eC(e)), (r.loadingState = eI.RESOLVE));
                            } catch (e) {
                                if ((i.error(e), !(0, D._n)(r))) return;
                                r.loadingState = eI.REJECT;
                            }
                    }),
                    resetArtistRecommendationsPromo() {
                        let t = e.artistRecommendationsPromo;
                        if (!t) return;
                        let { id: a } = t;
                        (e.destroyItems([t]), (e.artistRecommendationsPromo = (0, D.wg)(eh(a))));
                    },
                })),
                eX = D.gK.model('LandingAlbumItem', { type: D.gK.literal(eg._.ALBUM_ITEM), data: e_.J }),
                e$ = D.gK.model('LandingArtistItem', { type: D.gK.literal(eg._.ARTIST_ITEM), data: eO.P });
            var eY = a(78460);
            let eJ = D.gK.model('LandingLikedPlaylistItem', { type: D.gK.literal(eg._.LIKED_PLAYLIST_ITEM), data: eY.I }),
                eq = D.gK.model('LandingPlaylistItem', { type: D.gK.literal(eg._.PLAYLIST_ITEM), data: eY.I });
            var eH = a(41814);
            let ez = D.gK.model('LandingVibeAgentItem', { type: D.gK.union(D.gK.literal(eg._.WAVE_AGENT_ITEM), D.gK.literal(eg._.QUERY_TO_VIBE_ITEM)), data: eH.G }),
                eQ = D.gK.union(eJ, eX, e$, ez, eq),
                eZ = D.gK.model('EntitiesCarouselData', { items: D.gK.array(eQ) }),
                e0 = ek
                    .props({
                        type: D.gK.union(
                            D.gK.literal(eL.t.NEW_PLAYLISTS),
                            D.gK.literal(eL.t.EDITORIAL_COMPILATION),
                            D.gK.literal(eL.t.RECOMMENDED_PLAYLISTS),
                            D.gK.literal(eL.t.META_TAG_POPULAR_PLAYLISTS),
                            D.gK.literal(eL.t.META_TAG_NEW_ALBUMS),
                            D.gK.literal(eL.t.META_TAG_PLAYLISTS),
                            D.gK.literal(eL.t.MICRO_GENRE_ALBUMS),
                            D.gK.literal(eL.t.META_TAG_ALBUMS),
                            D.gK.literal(eL.t.ARTIST_PLAYLISTS),
                            D.gK.literal(eL.t.ARTIST_ALBUMS),
                            D.gK.literal(eL.t.ARTIST_COMPILATIONS),
                            D.gK.literal(eL.t.ARTIST_STUDIO_ALBUMS),
                            D.gK.literal(eL.t.ARTIST_SIMILAR_ENTITIES),
                            D.gK.literal(eL.t.COLLECTION_SIMILAR_ENTITIES),
                        ),
                        data: D.gK.maybe(eZ),
                        meta: eP,
                    })
                    .named('EntitiesCarousel')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                e1 = (e) => {
                    let { url: t, artist: a, goal: i } = e;
                    return (0, D.wg)({ url: t, goal: i, artist: (0, em.a)({ artist: a }) });
                };
            var e3 = a(82457),
                e2 = a(83890),
                e4 = a(31946),
                e5 = a(77560),
                e7 = a(62697);
            let e6 = (e) => (0, D.wg)({ id: e.id, type: e.type, title: e.title, albums: e.albums.map(e2.p) }),
                e8 = D.gK.model('Donation', { url: D.gK.string, artist: eO.P, goal: D.gK.maybe(D.gK.string) }),
                e9 = D.gK.compose(D.gK.model('AlbumDonations', { items: D.gK.maybeNull(D.gK.array(e8)) }), O.p, el.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = V.G.IDLE), e.destroyItems([e.items]));
                    },
                })),
                te = D.gK.model('LabelItem', { id: D.gK.number, name: D.gK.string }),
                tt = D.gK.compose(D.gK.model('RelatedAlbumsPage', { items: D.gK.array(e_.J) }), O.p, el.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = V.G.IDLE), e.destroyItems([e.items]));
                    },
                })),
                ta = D.gK.model('RelatedContentItem', { id: D.gK.string, type: D.gK.string, title: D.gK.string, albums: D.gK.array(e_.J) }),
                ti = D.gK.compose(D.gK.model('RelatedContent', { items: D.gK.maybeNull(D.gK.array(ta)) }), O.p, el.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = V.G.IDLE), e.destroyItems([e.items]));
                    },
                })),
                tr = D.gK
                    .compose(
                        D.gK.model('AlbumPage', {
                            id: D.gK.maybeNull(D.gK.number),
                            meta: D.gK.maybeNull(e_.J),
                            items: D.gK.array(eo),
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            deprecationTargetAlbumId: D.gK.maybeNull(D.gK.number),
                            latestGenreAlbums: D.gK.maybe(tt),
                            otherArtistAlbums: D.gK.maybe(tt),
                            otherAlbumVersions: D.gK.maybe(D.gK.array(e_.J)),
                            labels: D.gK.maybeNull(D.gK.array(te)),
                            description: D.gK.maybe(D.gK.string),
                            donations: D.gK.maybe(e9),
                            relatedContent: D.gK.maybe(ti),
                            allTracksUnfinished: D.gK.boolean,
                            similarEntities: e0,
                        }),
                        eW,
                        e7.E,
                        el.X,
                    )
                    .volatile(() => ({ indexItems: new Map() }))
                    .views((e) => {
                        let t = {
                            get isOtherArtistAlbumsAvailable() {
                                var a, i, r, l, n;
                                return !!(
                                    !(null == (a = e.meta) ? void 0 : a.isNonMusic) &&
                                    (null == (r = e.meta) || null == (i = r.artists) ? void 0 : i.length) === 1 &&
                                    !(null == (n = e.meta) || null == (l = n.artists[0]) ? void 0 : l.various)
                                );
                            },
                            get isLatestGenreAlbumsAvailable() {
                                var s, o;
                                let { experiments: t } = (0, P.M)(e);
                                return !!(
                                    !t.checkExperiment(_.z.WebNextLatestGenreAlbumsDegradation, 'on') &&
                                    !(null == (s = e.meta) ? void 0 : s.isNonMusic) &&
                                    (null == (o = e.meta) ? void 0 : o.genre)
                                );
                            },
                            get isNotFound() {
                                return e.isRejected && (e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST);
                            },
                            get artistRecommendationsPromoImpId() {
                                let { experiments: t } = (0, P.M)(e);
                                return ed(t, _.z.WebNextAlbumImpulseBanner);
                            },
                            get isSimilarEntitiesEnabled() {
                                let { experiments: t } = (0, P.M)(e);
                                return t.checkExperiment(_.z.WebNextWaveAgentExperiment, 'on');
                            },
                            get isCacheNotFound() {
                                return e.isRejected && e.errorStatusCode === B.FX;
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
                                return !!(e.isNeededToLoad || e.loadingState === V.G.PENDING || (e.otherAlbumVersions && e.otherAlbumVersions.length > 0));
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
                                return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                            },
                            get isLatestGenreAlbumsLoading() {
                                var y, b;
                                return !!((null == (y = e.latestGenreAlbums) ? void 0 : y.isNeededToLoad) || (null == (b = e.latestGenreAlbums) ? void 0 : b.isLoading));
                            },
                            get isOtherArtistAlbumsLoading() {
                                var v, E;
                                return !!((null == (v = e.otherArtistAlbums) ? void 0 : v.isNeededToLoad) || (null == (E = e.otherArtistAlbums) ? void 0 : E.isLoading));
                            },
                            get isRelatedContentLoading() {
                                var S, K;
                                return !!((null == (S = e.relatedContent) ? void 0 : S.isNeededToLoad) || (null == (K = e.relatedContent) ? void 0 : K.isLoading));
                            },
                            get contextMeta() {
                                var I, L, T, h, N, A, f, C, R;
                                return {
                                    id: e.meta.id,
                                    title: null == (I = e.meta) ? void 0 : I.title,
                                    coverUri: null == (L = e.meta) ? void 0 : L.coverUri,
                                    type: null == (T = e.meta) ? void 0 : T.type,
                                    year: null == (h = e.meta) ? void 0 : h.year,
                                    version: null == (N = e.meta) ? void 0 : N.version,
                                    genre: null == (A = e.meta) ? void 0 : A.genre,
                                    likesCount: null == (f = e.meta) ? void 0 : f.likesCount,
                                    averageColor: null == (C = e.meta) ? void 0 : C.averageColor,
                                    available: null == (R = e.meta) ? void 0 : R.isAvailable,
                                };
                            },
                            get tracks() {
                                return q(e.items);
                            },
                            get lastEpisodes() {
                                return q(e.items).slice(0, F.Rk);
                            },
                            get lastEpisodesTrackIds() {
                                return t.lastEpisodes.map((e) => e.id);
                            },
                            get hasLabel() {
                                var k;
                                let { hasLabels: t } = (0, e5.p)({ labels: e.labels, type: null == (k = e.meta) ? void 0 : k.type });
                                return t;
                            },
                            labelUrl(e) {
                                let { href: t } = (0, e4.r)(e);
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
                                                if (Q(i)) {
                                                    x(t, J(i.id), a);
                                                    continue;
                                                }
                                                if (i.type === j.r.TEXT)
                                                    for (let i = a + 1; i < e.length; i++) {
                                                        let r = e[i];
                                                        if (r) {
                                                            if (Q(r)) {
                                                                x(t, Y(r.id), a);
                                                                break;
                                                            }
                                                            if (r.type === j.r.TEXT) break;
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
                                            n = [],
                                            s = 0;
                                        for (let e of t)
                                            for (let t of (a > F.VN && e[0] && (i.push(W()), r.set(Y(e[0].id), [i.length - 1])), e))
                                                (n.push(t.id),
                                                    i.push($({ id: t.id, loadingState: V.G.IDLE, positionInContext: s })),
                                                    i.length <= F.vY && l.push(String(t.id)),
                                                    x(r, J(t.id), i.length - 1),
                                                    s++);
                                        return { items: i, indexItems: r, initialTrackIds: l, trackIds: n };
                                    })({ volumes: t.volumes });
                                    return ((e.items = (0, D.wg)(a.items)), (e.indexItems = a.indexItems), a);
                                },
                                updateVolumeItemsState: (a, i) => {
                                    (t(), ei({ items: e.items, indexItems: e.indexItems, trackIds: a, loadingState: i }));
                                },
                                insertDataToVolumeItems: (a) => {
                                    var i;
                                    return (
                                        t(),
                                        ((e) => {
                                            let { items: t, indexItems: a, data: i, bestAlbumTracks: r } = e,
                                                l = t[0],
                                                n = Q(l) ? l.id : null,
                                                s = r ? new Set(r.map(Number)) : void 0,
                                                o = [];
                                            for (let e = 0; e < i.length; e++) {
                                                var d, g, u, c, m, p, y, b;
                                                let r = i[e];
                                                if (!r) continue;
                                                let l = a.get(J(r.id)),
                                                    v = !1;
                                                if (l)
                                                    for (let a of l) {
                                                        let i = t[a],
                                                            l = t[a - 1];
                                                        if (!Q(i)) continue;
                                                        let m =
                                                                n === i.id
                                                                    ? 1
                                                                    : null == (u = r.albums) || null == (g = u[0]) || null == (d = g.trackPosition)
                                                                      ? void 0
                                                                      : d.index,
                                                            p = null == i ? void 0 : i.positionInContext,
                                                            y = Q(l) && (null == l ? void 0 : l.position) ? l.position + 1 : m,
                                                            b = (0, z.K)(r, { hasEverFinished: null == i ? void 0 : i.hasEverFinished });
                                                        if (b.isRemoved) {
                                                            ((i.id = r.id),
                                                                (i.type = X.S.TRACK),
                                                                (i.data = null),
                                                                (i.isBest = void 0),
                                                                (i.hasEverFinished = void 0),
                                                                (i.loadingState = V.G.REJECT),
                                                                (i.positionInContext = p),
                                                                (i.position = Q(l) ? l.position : e));
                                                            continue;
                                                        }
                                                        ((i.id = r.id),
                                                            (i.type = null != (c = b.type) ? c : X.S.TRACK),
                                                            (i.data = b),
                                                            (i.position = (null == l ? void 0 : l.type) === j.r.TEXT ? 1 : y),
                                                            (i.positionInContext = p),
                                                            (i.isBest = null == s ? void 0 : s.has(Number(r.id))),
                                                            (i.loadingState = V.G.RESOLVE),
                                                            v || (o.push(a), (v = !0)));
                                                    }
                                                let E = a.get(Y(r.id));
                                                if (E)
                                                    for (let e of E) {
                                                        let a = t[e];
                                                        (null == a ? void 0 : a.type) === j.r.TEXT &&
                                                            (a.data =
                                                                null !=
                                                                (b = null == (y = r.albums) || null == (p = y[0]) || null == (m = p.trackPosition) ? void 0 : m.volume)
                                                                    ? b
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
                                            ei({
                                                items: t,
                                                indexItems: a,
                                                trackIds: r.map((e) => {
                                                    var t;
                                                    let { id: a } = e;
                                                    return null != (t = (0, Z.d)(a)[0]) ? t : a;
                                                }),
                                                loadingState: V.G.REJECT,
                                            });
                                        let n = new Set(null == l ? void 0 : l.map(String)),
                                            s = [],
                                            o = new Set(),
                                            d = [],
                                            g = 0,
                                            u = 0;
                                        for (let e of (t.forEach((e, t) => {
                                            if (!Q(e)) {
                                                (g++, (u = 0), (e.data = g));
                                                return;
                                            }
                                            (u++, (d[t] = u));
                                        }),
                                        i)) {
                                            let i = (0, Z.d)(e.id)[0];
                                            if (!i || o.has(i)) continue;
                                            o.add(i);
                                            let r = a.get(J(i));
                                            if (r)
                                                for (let a of r) {
                                                    var c, m;
                                                    let i = t[a];
                                                    if (!Q(i)) continue;
                                                    let r = ea({ ...e, id: String(i.id), realId: null != (c = (0, Z.d)(e.realId)[0]) ? c : e.realId });
                                                    ((i.type = null != (m = r.type) ? m : X.S.TRACK),
                                                        (i.data = r),
                                                        (i.position = d[a]),
                                                        (i.isBest = n.has(String(i.id))),
                                                        (i.loadingState = V.G.RESOLVE),
                                                        s.push(a));
                                                }
                                        }
                                        return s;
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
                                            return a && t !== j.r.TEXT;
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
                                        if (e.type === j.r.TEXT) return;
                                        let { data: t } = e;
                                        if (!(t && a.includes(t.id)))
                                            if (t) {
                                                var i;
                                                null == (i = t.streamProgress) || i.updateEverFinished(!0);
                                            } else e.updateEverFinished(!0);
                                    });
                                },
                                markFinished: (0, D.L3)(function* (t) {
                                    let { streamsResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                    try {
                                        return yield a.markAlbumFinished(t);
                                    } catch (e) {
                                        return (i.error(e), U.T.ERROR);
                                    }
                                }),
                                markUnfinished: (0, D.L3)(function* (t) {
                                    let { streamsResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                    try {
                                        return yield a.markAlbumUnfinished(t);
                                    } catch (e) {
                                        return (i.error(e), U.T.ERROR);
                                    }
                                }),
                                setListeningFinishedStatus: (0, D.L3)(function* () {
                                    var t;
                                    return (null == (t = e.meta) ? void 0 : t.listeningFinished)
                                        ? (a.setAllTracksUnfinished(!0), yield a.markUnfinished({ albumId: Number(e.id) }))
                                        : yield a.markFinished({ albumId: Number(e.id) });
                                }),
                                getLatestGenreAlbums: (0, D.L3)(function* (t) {
                                    let { topResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                    if (e.latestGenreAlbums && !e.latestGenreAlbums.isLoading)
                                        try {
                                            e.latestGenreAlbums.loadingState = V.G.PENDING;
                                            let i = yield a.getTopByGenre(t);
                                            ((e.latestGenreAlbums.items = (0, D.wg)(i.albums.map(e2.p))), (e.latestGenreAlbums.loadingState = V.G.RESOLVE));
                                        } catch (t) {
                                            (i.error(t), (e.latestGenreAlbums.loadingState = V.G.REJECT));
                                        }
                                }),
                                getSimilarEntities: (0, D.L3)(function* (t) {
                                    let { albumResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                    if (!e.similarEntities.isLoading)
                                        try {
                                            e.similarEntities.loadingState = eI.PENDING;
                                            let i = yield a.getSimilarEntities(t);
                                            ((e.similarEntities.data = eK(i)), (e.similarEntities.loadingState = eI.RESOLVE));
                                        } catch (t) {
                                            (i.error(t), (e.similarEntities.loadingState = eI.REJECT));
                                        }
                                }),
                                getOtherArtistAlbums: (0, D.L3)(function* (t, a) {
                                    let { artistsResource: i, modelActionsLogger: r } = (0, D._$)(e);
                                    if (e.otherArtistAlbums && !e.otherArtistAlbums.isLoading)
                                        try {
                                            if (!t.artistId) {
                                                e.otherArtistAlbums.loadingState = V.G.REJECT;
                                                return;
                                            }
                                            e.otherArtistAlbums.loadingState = V.G.PENDING;
                                            let r = yield i.getSafeDirectAlbums({ ...t, artistId: t.artistId });
                                            ((e.otherArtistAlbums.items = (0, D.wg)(r.albums.filter((e) => String(e.id) !== String(a)).map(e2.p))),
                                                (e.otherArtistAlbums.loadingState = V.G.RESOLVE));
                                        } catch (t) {
                                            (r.error(t), (e.otherArtistAlbums.loadingState = V.G.REJECT));
                                        }
                                }),
                                getTracks: (0, D.L3)(function* (t) {
                                    let { trackIds: i } = t,
                                        { tracksResource: r, modelActionsLogger: l } = (0, D._$)(e),
                                        { experiments: n } = (0, P.M)(e);
                                    try {
                                        var s, o;
                                        if (!(null == (s = e.meta) ? void 0 : s.id)) return;
                                        a.updateVolumeItemsState(i, V.G.PENDING);
                                        let t = !e.meta.isNonMusic && n.checkExperiment(_.z.WebNextNewTrackModelOnAlbumPage, 'on'),
                                            l = yield t
                                                ? r.getTracksBatch({ trackIds: H(i, e.meta.id) })
                                                : ((e) => {
                                                      let { albumId: t, trackIds: a, getTracksMeta: i } = e;
                                                      return i({ trackIds: H(a, t), withProgress: !0 });
                                                  })({ albumId: e.meta.id, trackIds: i, getTracksMeta: (e) => r.getTracksMeta(e) });
                                        for (let t of Array.isArray(l) ? a.insertDataToVolumeItems(l) : a.insertTracksToVolumeItems(l)) {
                                            let a = e.items[t];
                                            Q(a) && (null == (o = a.data) ? void 0 : o.resolveAllDisclaimers) && a.data.resolveAllDisclaimers();
                                        }
                                    } catch (e) {
                                        (l.error(e), a.updateVolumeItemsState(i, V.G.REJECT));
                                    }
                                }),
                                getDonations: (0, D.L3)(function* (t) {
                                    let { albumId: a } = t,
                                        { experiments: i } = (0, P.M)(e),
                                        { donationResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                    if (i.checkExperiment(_.z.WebNextAlbumDonationButton, 'on') && e.donations && !e.donations.isLoading)
                                        try {
                                            e.donations.loadingState = V.G.PENDING;
                                            let { donations: t } = yield r.getAlbumDonations({ albumId: a });
                                            (t &&
                                                (e.donations.items = (0, D.wg)(
                                                    t.map((e) => {
                                                        var t;
                                                        let { data: a } = e;
                                                        return e1({ url: a.tipUrl, goal: null == (t = a.goal) ? void 0 : t.title, artist: a.artist });
                                                    }),
                                                )),
                                                (e.donations.loadingState = V.G.RESOLVE));
                                        } catch (t) {
                                            (l.error(t), (e.donations.loadingState = V.G.REJECT));
                                        }
                                }),
                                getData: (0, D.L3)(function* (t) {
                                    let {
                                            albumId: l,
                                            resumeStream: n,
                                            preloadedAlbum: s,
                                            withLatestGenreAlbumsRequest: o = !0,
                                            withOtherArtistAlbumsRequest: d = !0,
                                            sonataState: g,
                                        } = t,
                                        { albumResource: u, modelActionsLogger: c } = (0, D._$)(e);
                                    if (((e.id = l), e.loadingState !== V.G.PENDING))
                                        try {
                                            var m, p, y, b, v, E;
                                            let t, c;
                                            e.loadingState = V.G.PENDING;
                                            let S = s;
                                            S || (S = yield u.getAlbumWithTracksIds({ albumId: l, resumeStream: n }));
                                            let K =
                                                ((v = S),
                                                'not-found' === v.error
                                                    ? { status: 'not-found' }
                                                    : (null == (E = v.deprecation) ? void 0 : E.targetAlbumId)
                                                      ? { status: 'deprecated', targetAlbumId: v.deprecation.targetAlbumId }
                                                      : { status: 'loaded' });
                                            if ('not-found' === K.status) {
                                                ((e.errorStatusCode = M.X1.NOT_FOUND),
                                                    (e.loadingState = V.G.REJECT),
                                                    e.otherArtistAlbums && (e.otherArtistAlbums.loadingState = V.G.REJECT),
                                                    e.latestGenreAlbums && (e.latestGenreAlbums.loadingState = V.G.REJECT));
                                                return;
                                            }
                                            if ('deprecated' === K.status) {
                                                ((e.deprecationTargetAlbumId = K.targetAlbumId), (e.loadingState = V.G.RESOLVE));
                                                return;
                                            }
                                            ((e.meta = (0, e2.p)(S)),
                                                (e.labels = (0, D.wg)(S.labels)),
                                                (e.contentWarning = (0, D.wg)(S.contentWarning)),
                                                (e.description = (0, D.wg)(S.description)),
                                                S.duplicates &&
                                                    S.duplicates.length > 0 &&
                                                    (e.otherAlbumVersions = (0, D.wg)(null == (y = S.duplicates) ? void 0 : y.map(e2.p))));
                                            let { initialTrackIds: I, trackIds: L } = a.makeFlatVolumeItems(S),
                                                T = L.map((e) => (0, e3.l)(e));
                                            g.setUnloadedEntitiesData(T);
                                            let h = null == (p = e.meta) || null == (m = p.resolveAllDisclaimers) ? void 0 : m.call(p),
                                                N = a.getTracks({ trackIds: I });
                                            (e.isLatestGenreAlbumsAvailable &&
                                                o &&
                                                (t = a.getLatestGenreAlbums({ category: i.RECENT_ALBUMS, period: r.WEEK, pageSize: 8, genre: S.genre })),
                                                e.isOtherArtistAlbumsAvailable &&
                                                    d &&
                                                    (c = a.getOtherArtistAlbums({ artistId: String(null == (b = S.artists[0]) ? void 0 : b.id), limit: 8 }, l)),
                                                yield Promise.allSettled([h, N, t, c]),
                                                e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                        } catch (t) {
                                            (c.error(t),
                                                t instanceof M.GX && (e.errorStatusCode = t.statusCode),
                                                e.loadingState !== V.G.IDLE &&
                                                    ((e.loadingState = V.G.REJECT),
                                                    e.otherArtistAlbums && (e.otherArtistAlbums.loadingState = V.G.REJECT),
                                                    e.latestGenreAlbums && (e.latestGenreAlbums.loadingState = V.G.REJECT)));
                                        }
                                }),
                                loadLastEpisodes() {
                                    a.getTracks({ trackIds: e.lastEpisodesTrackIds });
                                },
                                getRelatedContent: (0, D.L3)(function* () {
                                    let { albumResource: t, modelActionsLogger: a } = (0, D._$)(e);
                                    if (e.relatedContent && !e.relatedContent.isLoading)
                                        try {
                                            var i, r;
                                            if (!(null == (i = e.meta) ? void 0 : i.id)) return;
                                            e.relatedContent.loadingState = V.G.PENDING;
                                            let a = yield t.getRelatedContent({ albumId: e.meta.id });
                                            ((e.relatedContent.items = (0, D.wg)(null == (r = a.blocks) ? void 0 : r.map(e6))),
                                                (e.relatedContent.loadingState = V.G.RESOLVE));
                                        } catch (t) {
                                            (a.error(t), (e.relatedContent.loadingState = V.G.REJECT));
                                        }
                                }),
                                reset(t) {
                                    var a, i, r, l;
                                    let { albumCPA: n } = (0, P.M)(e);
                                    (n.reset(),
                                        t.resetUnloadedEntitiesData(),
                                        (e.id = null),
                                        (e.errorStatusCode = null),
                                        (e.deprecationTargetAlbumId = null),
                                        e.indexItems.clear(),
                                        (e.loadingState = V.G.IDLE),
                                        (e.description = ''),
                                        (e.allTracksUnfinished = !1),
                                        null == (a = e.latestGenreAlbums) || a.reset(),
                                        null == (i = e.otherArtistAlbums) || i.reset(),
                                        null == (r = e.relatedContent) || r.reset(),
                                        null == (l = e.donations) || l.reset(),
                                        (e.similarEntities.data = void 0),
                                        (e.similarEntities.loadingState = eI.IDLE),
                                        e.resetArtistRecommendationsPromo(),
                                        e.destroyItems([e.meta, e.items, e.otherAlbumVersions, e.labels]));
                                },
                            };
                        return a;
                    }),
                tl = [eL.t.COLLECTION_FAVOURITE_PLAYLIST],
                tn = (e) => tl.includes(e);
            var ts = a(12739);
            let to = [eL.t.COLLECTION_DOWNLOADED_TRACKS];
            var td = a(19207),
                tg = a(76626),
                tu = a(51724),
                tc = a(58870);
            let tm = (e) => {
                    var t, a;
                    let i =
                        null == (a = (e || {}).chart) || null == (t = a.tracks)
                            ? void 0
                            : t.map((e) => {
                                  let { track: t, chart: a } = e;
                                  return { type: eg._.TRACK_ITEM, data: (0, tc.b)(t, a) };
                              });
                    return (0, D.wg)({ items: i, playlist: (0, ey.b)({ playlist: null == e ? void 0 : e.chart }) });
                },
                tp = (e) => {
                    var t, a;
                    let { clip: i, artists: r } = e,
                        { available: l, disclaimers: n } = (0, tu.f)(i);
                    return (0, D.wg)({
                        clipId: i.id,
                        title: i.title,
                        thumbnail: null == (t = i.cover) ? void 0 : t.uri,
                        previewUrl: null == (a = i.cover) ? void 0 : a.videoUrl,
                        duration: i.duration,
                        artists: null == r ? void 0 : r.map((e) => (0, em.a)({ artist: e })),
                        isAvailable: l,
                        disclaimers: n,
                    });
                },
                ty = (e) => ({ type: e.type, data: tp({ clip: e.data.clip, artists: e.data.artists }) }),
                tb = (e) => {
                    var t;
                    let a = null == (t = e.artists) ? void 0 : t.map((e) => (0, em.a)({ artist: e }));
                    return (0, D.wg)({
                        ...((e) => {
                            let t = !1;
                            e.presaveDate ? (t = !0) : e.presaved && (t = e.presaved);
                            let { disclaimers: a } = (0, tu.f)(e);
                            return (0, D.wg)({ id: e.id, disclaimers: a, isPresave: t, title: e.title, type: e.type, coverUri: e.coverUri, releaseDate: e.releaseDate });
                        })(e),
                        artists: a,
                    });
                },
                tv = (e) => {
                    switch (e.type) {
                        case eg._.ALBUM_ITEM:
                            return ec(e.data.album, e.data.artists, e.data.trailer);
                        case eg._.PRESAVED_ALBUM_ITEM:
                            return ((e) => {
                                var t;
                                let { album: a, artists: i, releaseDate: r, millisecondsUntilRelease: l, presaveDate: n } = e.data || {};
                                return {
                                    type: eg._.PRESAVED_ALBUM_ITEM,
                                    data: tb({
                                        ...a,
                                        artists: i,
                                        releaseDate: r,
                                        millisecondsUntilRelease: l,
                                        presaveDate: n,
                                        coverUri: null == (t = a.cover) ? void 0 : t.uri,
                                    }),
                                };
                            })(e);
                    }
                };
            var tE = a(51231);
            let tS = (e) =>
                    (0, D.wg)({
                        type: eg._.MENU_ITEM,
                        data: { title: e.data.title, viewAllActionLink: e.data.viewAllAction.weblink, cover: e.data.cover ? (0, tE.p)(e.data.cover) : void 0 },
                    }),
                tK = (e) => {
                    let { album: t, artists: a, likesCount: i, bookmateOptionRequired: r } = e;
                    return { type: eg._.NON_MUSIC_ALBUM_ITEM, data: (0, eu.s)({ album: t, likesCount: i, bookmateOptionRequired: r, artists: a }) };
                },
                tI = (e) => ({ type: eg._.TRACK_ITEM, data: (0, tg.v)(e.data.track) });
            var tL = a(99211);
            let tT = (e) => {
                var t, a, i;
                let r = e || {};
                return (0, D.wg)({
                    items: null != (i = null == (t = r.tracks) ? void 0 : t.map((e) => (0, tg.v)(e))) ? i : [],
                    playlist: (0, tL.j)(r.playlist),
                    totalItemsCount: null == (a = r.summary) ? void 0 : a.count,
                    canShowEmptyBlock: !0,
                });
            };
            var th = a(56146),
                tN = a(67780),
                tA = a(21737);
            let tf = (e) => 'object' == typeof e && null !== e && 'type' in e && e.type === eL.t.TABS,
                tC = (e) => Object.values(eL.t).includes(e),
                tR = D.gK.model('ArtistPopularTracksData', { items: D.gK.array(er.v) }),
                tk = ek
                    .props({ type: D.gK.literal(eL.t.ARTIST_POPULAR_TRACKS), data: D.gK.maybe(tR), meta: eP })
                    .named('ArtistPopularTracks')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                tD = D.gK.model('ArtistReleaseData', { album: e_.J, releaseDate: D.gK.maybe(D.gK.string) }),
                tP = ek
                    .props({ type: D.gK.literal(eL.t.ARTIST_RELEASE), data: D.gK.maybe(tD), meta: eP })
                    .named('ArtistRelease')
                    .views((e) => ({
                        get isVisible() {
                            return eR({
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
            var t_ = a(97804);
            let tO = D.gK
                    .compose(
                        D.gK.model('BaseUpcomingAlbum', {
                            id: D.gK.number,
                            isPresave: D.gK.boolean,
                            title: D.gK.maybe(D.gK.string),
                            type: D.gK.maybe(D.gK.enumeration(Object.values(ee._))),
                            coverUri: D.gK.maybe(D.gK.string),
                            releaseDate: D.gK.maybe(D.gK.string),
                        }),
                        e7.E,
                    )
                    .actions((e) => {
                        let t = {
                            presaveAlbum: (0, D.L3)(function* (t) {
                                let { usersResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                try {
                                    e.isPresave = !0;
                                    let i = yield a.presaveAlbum(t);
                                    return (i === t_.J.ERROR && (e.isPresave = !1), i);
                                } catch (t) {
                                    return ((e.isPresave = !1), i.error(t), t_.J.ERROR);
                                }
                            }),
                            removePresaveAlbum: (0, D.L3)(function* (t) {
                                let { usersResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                try {
                                    e.isPresave = !1;
                                    let i = yield a.removePresaveAlbum(t);
                                    return (i === t_.J.ERROR && (e.isPresave = !0), i);
                                } catch (t) {
                                    return ((e.isPresave = !0), i.error(t), t_.J.ERROR);
                                }
                            }),
                            toggleLike: (0, D.L3)(function* () {
                                let a;
                                if (!(0, D._n)(e)) return;
                                let { user: i } = (0, P.M)(e);
                                if (i.account.data.uid)
                                    return (
                                        (a = e.isPresave
                                            ? yield t.removePresaveAlbum({ albumId: e.id, userId: i.account.data.uid })
                                            : yield t.presaveAlbum({ albumId: e.id, userId: i.account.data.uid, likeAfterRelease: !0 })),
                                        !(0, D._n)(e),
                                        a
                                    );
                            }),
                            getKey: (t) => ''.concat(t, '_').concat(e.id),
                        };
                        return t;
                    })
                    .props({ artists: D.gK.maybe(D.gK.array(eO.P)) })
                    .views((e) => ({
                        get artistNames() {
                            var t;
                            return null == (t = e.artists) ? void 0 : t.map((e) => e.name).join(', ');
                        },
                    })),
                tw = D.gK.model('ArtistUpcomingReleaseData', { album: tO }),
                tG = ek
                    .props({ type: D.gK.literal(eL.t.ARTIST_UPCOMING_RELEASE), data: D.gK.maybe(tw), meta: eP })
                    .named('ArtistUpcomingRelease')
                    .views((e) => ({
                        get isVisible() {
                            return eR({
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
            var tM = a(17342);
            let tU = (e) => (0, D.wg)(e),
                tB = (e) => ({
                    loadingState: eI.IDLE,
                    id: e.id,
                    type: e.type,
                    meta: ((e) =>
                        (0, tM.v)(e)
                            ? ((e) => {
                                  var t;
                                  return (0, D.wg)({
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
                                    return (0, D.wg)({ ...e, coverUri: null == (t = e.cover) ? void 0 : t.uri });
                                })(e)
                              : ((e) => !!(e && 'object' == typeof e && ('message' in e || 'title' in e || 'expandable' in e || 'visibleLines' in e)))(e)
                                ? ((e) => {
                                      var t;
                                      return (0, D.wg)({ ...tU(e), showPolicy: e.showPolicy, viewAllActionLink: null == (t = e.viewAllAction) ? void 0 : t.weblink });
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
            var tV = a(39339);
            let tx = D.gK.model('ArtistPickData', { playlist: tV.$, artists: D.gK.array(eO.P) }),
                tF = ek
                    .props({ type: D.gK.literal(eL.t.ARTIST_PICK), data: D.gK.maybe(tx), meta: eP })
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
            var tj = a(78180);
            let tW = D.gK
                    .model('FamiliarYouData', {
                        vibeTrackCount: D.gK.optional(D.gK.number, 0),
                        collectionTrackCount: D.gK.optional(D.gK.number, 0),
                        collectionAlbumCount: D.gK.optional(D.gK.number, 0),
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
                                    let { href: t } = (0, ew.u)('/artist/:artistId/familiar', { params: { artistId: e }, query: { tab: tj.J.COLLECTION } });
                                    return t;
                                }
                                if (t.hasVibeEntities) {
                                    let { href: t } = (0, ew.u)('/artist/:artistId/familiar', { params: { artistId: e }, query: { tab: tj.J.VIBE } });
                                    return t;
                                }
                                let { href: a } = (0, ew.u)('/artist/:artistId/familiar', { params: { artistId: e } });
                                return a;
                            },
                        };
                        return t;
                    }),
                tX = ek
                    .props({ type: D.gK.literal(eL.t.FAMILIAR_YOU), data: D.gK.maybe(tW), meta: eP })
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
                t$ = (e) => {
                    let t = tB(e);
                    if ((0, ts.Q)(t) && ((e) => !!(e && 'object' == typeof e && 'blocks' in e))(e.data))
                        switch (t.type) {
                            case eL.t.ARTIST_POPULAR_TRACKS_AND_RELEASES:
                                t.data = ((e) => {
                                    var t;
                                    let a =
                                        null == (t = e.blocks)
                                            ? void 0
                                            : t.reduce((e, t) => {
                                                  let a = tB(t);
                                                  return ((tk.is(a) || tP.is(a) || tG.is(a)) && e.push(a), e);
                                              }, []);
                                    return (0, D.wg)({ blocks: a });
                                })(e.data);
                                break;
                            case eL.t.FAMILIAR_YOU_AND_ARTIST_PICK:
                                t.data = ((e) => {
                                    var t;
                                    let a =
                                        null == (t = e.blocks)
                                            ? void 0
                                            : t.reduce((e, t) => {
                                                  let a = tB(t);
                                                  return ((tX.is(a) || tF.is(a)) && e.push(a), e);
                                              }, []);
                                    return (0, D.wg)({ blocks: a });
                                })(e.data);
                        }
                    return t;
                },
                tY = (e) => (0, D.wg)({ meta: { id: e.id, title: e.title }, shouldReloadNotification: !1, blocks: e.blocks.filter((e) => tC(e.type)).map(t$) }),
                tJ = (e) => {
                    let t = [],
                        a = null;
                    for (let i of e) tf(i) ? (a = i) : t.push(i);
                    return ((e) => {
                        let { tabData: t, upperBlocks: a } = e,
                            i = { loadingState: V.G.IDLE, isLoading: !0 };
                        return (
                            t && ((i.meta = { selectedTabIndex: t.selectedTabIndex, source: t.source }), (i.tabs = { loadingState: V.G.IDLE, data: t.tabs.map(tY) })),
                            a && (i.upperBlocks = a.filter((e) => tC(e.type)).map(t$)),
                            (0, D.wg)(i)
                        );
                    })({ tabData: null == a ? void 0 : a.data, upperBlocks: t });
                },
                tq = (e) => ({ title: e.title, lineColor: e['line-color'] }),
                tH = (e) => {
                    var t;
                    let a = null == (t = (e || {}).concerts) ? void 0 : t.map((e) => (0, td.h)(e));
                    return (0, D.wg)({ items: a });
                },
                tz = (e) => ({ uri: e.uri, color: e.color }),
                tQ = (e) => {
                    var t;
                    let { data: a } = e;
                    return (0, D.wg)({ type: eg._.DONATION_ITEM, data: e1({ url: a.tipUrl, artist: a.artist, goal: null == (t = a.goal) ? void 0 : t.title }) });
                },
                tZ = (e) => {
                    var t;
                    let a = null == (t = (e || {}).donations) ? void 0 : t.map(tQ);
                    return (0, D.wg)({ items: a });
                },
                t0 = (e) => {
                    var t;
                    let a = null == (t = (e || {}).items) ? void 0 : t.map((e) => (0, em.a)({ artist: e.data.artist, trailer: e.data.trailer }));
                    return (0, D.wg)({ items: a });
                },
                t1 = (e) => {
                    var t;
                    let a = null == (t = (e || {}).items) ? void 0 : t.map((e) => (0, eE.l)(e.wave, e.agent));
                    return (0, D.wg)({ items: a });
                };
            var t3 = a(12622);
            let t2 = (e) => {
                    var t;
                    let a = null == (t = (e || {}).items) ? void 0 : t.map(t3.e);
                    return (0, D.wg)({ items: a });
                },
                t4 = (e) => {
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
                                                    return (0, eu.s)({ album: t, artists: a, trailer: i });
                                                }),
                                      r = ((null == e || null == (a = e.cover) ? void 0 : a.uri) && [null == e ? void 0 : e.cover.uri]) || [];
                                  return { tab: { id: t, title: e.title, covers: (0, D.wg)(r) }, data: (0, D.wg)(i) };
                              });
                    return (0, D.wg)({ items: a });
                },
                t5 = (e) => {
                    var t;
                    let a = null == (t = (e || {}).items) ? void 0 : t.map(tS);
                    return (0, D.wg)({ items: a });
                },
                t7 = (e) => {
                    let { favorites: t, history: a } = e,
                        i = (0, tE.p)(t.cover),
                        r = t.trackCovers.map(tE.p),
                        l = (0, D.wg)({ title: t.title, cover: i, playlistUuid: t.playlistUuid || void 0, count: t.count, trackCovers: r }),
                        n = a.trackCovers.map(tE.p),
                        s = (0, D.wg)({ title: a.title, trackCovers: n, artists: a.subtitleElements });
                    return (0, D.wg)({ favorites: l, history: s });
                },
                t6 = (e) => (0, D.wg)({ id: e.id, title: e.title, weblink: e.action.weblink, covers: e.covers.map(tE.p) }),
                t8 = (e) => ({ items: (0, D.wg)(e.items.map((e) => t6(e.data))) });
            var t9 = a(99159);
            let ae = (e) =>
                    (0, D.wg)({
                        items: e.items.map((e) =>
                            ((e) => {
                                var t, a;
                                return (0, D.wg)({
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
                at = (e) => {
                    var t;
                    let a =
                        null == (t = (e || {}).newReleases)
                            ? void 0
                            : t.map((e) => {
                                  let { album: t, artists: a, releaseDate: i, cover: r, trailer: l } = e;
                                  return {
                                      album: (0, eu.s)({ album: t, artists: a, trailer: l }),
                                      releaseDate: i,
                                      coverUri: null == r ? void 0 : r.uri,
                                      coverColor: null == r ? void 0 : r.color,
                                  };
                              });
                    return (0, D.wg)({ items: a });
                },
                aa = (e) => {
                    let t = e.items.map((e) =>
                        e.type === eg._.NON_MUSIC_ALBUM_ITEM
                            ? tK({ album: e.data.album, artists: e.data.artists, likesCount: e.data.likesCount, bookmateOptionRequired: e.data.bookmateOptionRequired })
                            : eb({ playlist: e.data.playlist, likesCount: e.data.likesCount, trailer: e.data.trailer }),
                    );
                    return (0, D.wg)({ items: t });
                },
                ai = (e, t) => {
                    var a;
                    return (0, D.wg)({
                        items: e.tracks.map((e) => (0, tg.v)(e)),
                        playlist: (0, tL.j)(e.playlist),
                        coverUri: null == (a = e.cover) ? void 0 : a.uri,
                        withRewindTrailerButton: 'rewind2024' === t,
                    });
                },
                ar = (e) => ({
                    type: eg._.PERSONAL_PLAYLIST_ITEM,
                    data: {
                        playlist: (0, ey.b)({ playlist: e.data.playlist, trailer: e.data.trailer }),
                        playlistType: e.data.playlistType,
                        description: e.data.description,
                    },
                }),
                al = (e) => {
                    if (!e || !Array.isArray(e.items)) return (0, D.wg)({});
                    let t = e.items.map(ar);
                    return (0, D.wg)({ items: t });
                },
                an = (e) => (0, D.wg)({ reporting: ef(e.reporting), items: e.albumBanners.map((e) => eN(e)) }),
                as = (e) => {
                    if (!Array.isArray(null == e ? void 0 : e.promotions)) return (0, D.wg)({});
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
                    return (0, D.wg)({ items: t });
                },
                ao = (e) => (0, D.wg)({ suggestionsRequestId: e.suggestionsRequestId, items: e.items.map((e) => ({ query: e.query })) }),
                ad = (e) =>
                    (0, D.wg)({
                        buttonColor: null == e ? void 0 : e.buttonColor,
                        textColor: null == e ? void 0 : e.textColor,
                        bgImageUrl: null == e ? void 0 : e.bgImageUrl,
                        imageUrl: null == e ? void 0 : e.imageUrl,
                        buttonTextColor: null == e ? void 0 : e.buttonTextColor,
                    }),
                ag = (e) => {
                    var t, a;
                    return (0, D.wg)({
                        title: null == e ? void 0 : e.title,
                        subtitle: null == e ? void 0 : e.subtitle,
                        buttonTitle: null == e ? void 0 : e.buttonTitle,
                        imageUrl: null == e ? void 0 : e.imageUrl,
                        align: null == e ? void 0 : e.align,
                        weblink: null == e || null == (t = e.action) ? void 0 : t.weblink,
                        lightTheme: ad(null == e ? void 0 : e.lightTheme),
                        darkTheme: ad(null == e ? void 0 : e.darkTheme),
                        advDisclaimer: null != (a = null == e ? void 0 : e.advDisclaimer) ? a : null,
                    });
                },
                au = (e) => {
                    var t;
                    return null == (t = (e || {}).tabs) ? void 0 : t.map((e) => (0, D.wg)({ id: e.id, title: e.title, subtitle: e.subtitle, covers: e.covers }));
                },
                ac = (e) => {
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
                                                    return (0, eE.l)(t, a);
                                                })) || [],
                                  };
                              });
                    return (0, D.wg)({ items: a });
                },
                am = (e) => {
                    var t;
                    let a =
                        null == (t = (e || {}).waves)
                            ? void 0
                            : t.map((e, t) => ({ tab: { id: t, title: null == e ? void 0 : e.title }, data: null == e ? void 0 : e.items.map(t3.e) }));
                    return (0, D.wg)({ items: a });
                },
                ap = (e) => {
                    var t;
                    let a = null == (t = (null == e ? void 0 : e.artists) || []) ? void 0 : t.map((e) => (0, em.a)({ artist: e }));
                    return (0, D.wg)({ title: e.title, description: e.description, artists: a });
                },
                ay = new Set([eL.t.CONCERTS_PERSONAL, eL.t.ARTIST_CONCERTS, eL.t.VIEWED_CONCERTS]);
            var ab = a(35367),
                av = a(30210);
            let aE = eV.named('AlbumPromoData'),
                aS = ek
                    .props({ type: D.gK.union(D.gK.literal(eL.t.ALBUM_PROMO), D.gK.literal(eL.t.SIMPLE_ALBUM_PROMO)), data: D.gK.maybe(aE), meta: eP })
                    .named('AlbumPromo')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
            var aK = a(30064);
            let aI = D.gK.model('ArtistConcertsData', { items: D.gK.array(aK.a) }),
                aL = ek
                    .props({ type: D.gK.union(D.gK.literal(eL.t.ARTIST_CONCERTS)), data: D.gK.maybe(aI), meta: eP })
                    .named('ArtistConcerts')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                aT = D.gK.model('ArtistPopularTracksAndReleasesData', { blocks: D.gK.array(D.gK.union(tk, tP, tG)) }).views((e) => ({
                    get popularTracks() {
                        return e.blocks.find((e) => tk.is(e));
                    },
                    get upcomingRelese() {
                        return e.blocks.find((e) => tG.is(e));
                    },
                    get release() {
                        return e.blocks.find((e) => tP.is(e));
                    },
                })),
                ah = ek
                    .props({ type: D.gK.literal(eL.t.ARTIST_POPULAR_TRACKS_AND_RELEASES), data: D.gK.maybe(aT) })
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
                aN = D.gK.model('ChartTracksItem', { type: D.gK.literal(eg._.TRACK_ITEM), data: er.v }),
                aA = D.gK.model('ChartTracksData', { items: D.gK.array(aN), playlist: tV.$ }),
                af = ek
                    .props({ type: D.gK.literal(eL.t.CHART_TRACKS), data: D.gK.maybe(aA), meta: eP })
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
            var aC = a(4370),
                aR = a(85587);
            let ak = D.gK
                    .compose(
                        D.gK.model('BaseClip', {
                            clipId: D.gK.number,
                            title: D.gK.maybe(D.gK.string),
                            thumbnail: D.gK.maybe(D.gK.string),
                            previewUrl: D.gK.maybe(D.gK.string),
                            duration: D.gK.maybe(D.gK.number),
                            isAvailable: D.gK.boolean,
                            version: D.gK.maybe(D.gK.string),
                        }),
                        e7.E,
                    )
                    .views((e) => ({
                        get url() {
                            let { href: t } = (0, ew.u)(aC.Z.video.href, { query: { ids: String(e.clipId) } });
                            return t;
                        },
                        get isLiked() {
                            if (!(0, D._n)(e)) return !1;
                            let { library: t } = (0, P.M)(e);
                            return t.isClipLiked(e.clipId);
                        },
                        get isLegalRejected() {
                            return e.getIsLegalRejected(e.isAvailable);
                        },
                        get isUnsafeLegal() {
                            return e.getIsUnsafeLegal(e.isAvailable);
                        },
                        getDisclaimerEntityRef: (t) => ({ entityType: null != t ? t : aR.n.CLIP, entityId: e.clipId }),
                    }))
                    .actions((e) => ({
                        getKey: (t) => ''.concat(t, '_').concat(e.clipId),
                        toggleLike() {
                            if (!(0, D._n)(e)) return;
                            let { library: t, user: a } = (0, P.M)(e);
                            if (a.isAuthorized) return t.toggleClipLike({ entityId: e.clipId, userId: a.account.data.uid });
                        },
                    })),
                aD = ak.props({ artists: D.gK.array(eO.P) }).views((e) => ({
                    get hasArtists() {
                        return e.artists.length > 0;
                    },
                })),
                aP = D.gK.model('LandingClipItem', { type: D.gK.union(D.gK.literal(eg._.CLIP), D.gK.literal(eg._.CLIP_ITEM)), data: aD }),
                a_ = D.gK.model('ClipsData', { items: D.gK.array(aP), canShowEmptyBlock: D.gK.optional(D.gK.boolean, !1) }).views((e) => ({
                    get isEmptyBlock() {
                        return e.canShowEmptyBlock && 0 === e.items.length;
                    },
                })),
                aO = ek
                    .props({
                        type: D.gK.union(D.gK.literal(eL.t.CLIPS), D.gK.literal(eL.t.ARTIST_CLIPS), D.gK.literal(eL.t.COLLECTION_CLIPS)),
                        data: D.gK.maybe(a_),
                        meta: eP,
                    })
                    .named('Clips')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            let { settings: i } = (0, P.M)(e);
                            if (null == (t = e.data) ? void 0 : t.canShowEmptyBlock) return !0;
                            return eR({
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
                aw = D.gK.model('CollectionAlbumsData', { items: D.gK.array(e_.J), canShowEmptyBlock: D.gK.optional(D.gK.boolean, !1) }).views((e) => ({
                    get isEmptyBlock() {
                        return e.canShowEmptyBlock && 0 === e.items.length;
                    },
                })),
                aG = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_ALBUMS), data: D.gK.maybe(aw), meta: eP })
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
            var aM = a(63500);
            let aU = D.gK.model('LandingUpcomingAlbumItem', { type: D.gK.literal(eg._.PRESAVED_ALBUM_ITEM), data: tO }),
                aB = D.gK.union(eX, aU),
                aV = D.gK
                    .model('CollectionAlbumsPresavesTab', {
                        id: D.gK.string,
                        title: D.gK.string,
                        type: D.gK.enumeration(Object.values(aM.n)),
                        items: D.gK.array(aB),
                        canShowEmptyBlock: D.gK.optional(D.gK.boolean, !1),
                    })
                    .views((e) => ({
                        get isEmptyTab() {
                            return !!(e.canShowEmptyBlock && 0 === e.items.length);
                        },
                    })),
                ax = D.gK.model('CollectionAlbumsPresavesTabs', { tabs: D.gK.array(aV) }).views((e) => ({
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
                aF = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_ALBUMS_PRESAVES), data: D.gK.maybe(ax), meta: eP })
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
                aj = D.gK
                    .model('LandingMenuItem', {
                        type: D.gK.literal(eg._.MENU_ITEM),
                        data: D.gK.model({ title: D.gK.string, viewAllActionLink: D.gK.maybe(D.gK.maybeNull(D.gK.string)), cover: D.gK.maybe(eG.$) }),
                    })
                    .views((e) => ({
                        get key() {
                            return ''.concat(e.data.title, '_').concat(e.data.viewAllActionLink);
                        },
                    })),
                aW = D.gK.union(aj, ez),
                aX = D.gK.model('CollectionArtistsAndTopWithItemsArtist', { artist: eO.P, items: D.gK.array(aW) }),
                a$ = D.gK.model('CollectionArtistsAndTopWithItemsData', { artists: D.gK.array(aX) }),
                aY = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_ARTISTS_AND_TOP_WITH_ITEMS), data: D.gK.maybe(a$), meta: eP })
                    .named('CollectionArtistsAndTopWithItems')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                aJ = D.gK.model('CollectionArtistData', { items: D.gK.array(eO.P), canShowEmptyBlock: D.gK.optional(D.gK.boolean, !1) }).views((e) => ({
                    get isEmptyBlock() {
                        return e.canShowEmptyBlock && 0 === e.items.length;
                    },
                })),
                aq = ek
                    .props({
                        type: D.gK.union(
                            D.gK.literal(eL.t.COLLECTION_ARTISTS),
                            D.gK.literal(eL.t.COLLECTION_ARTISTS_AND_TOP),
                            D.gK.literal(eL.t.PERSONAL_ARTISTS),
                            D.gK.literal(eL.t.NEW_STARS_ARTISTS),
                            D.gK.literal(eL.t.EDITORIAL_ARTISTS),
                            D.gK.literal(eL.t.META_TAG_POPULAR_ARTISTS),
                            D.gK.literal(eL.t.MICRO_GENRE_TOP_ARTISTS),
                            D.gK.literal(eL.t.MICRO_GENRE_ARTISTS),
                            D.gK.literal(eL.t.META_TAG_ARTISTS),
                            D.gK.literal(eL.t.SIMILAR_ARTISTS),
                        ),
                        data: D.gK.maybe(aJ),
                        meta: eP,
                    })
                    .named('CollectionArtist')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (null == (t = e.data) ? void 0 : t.canShowEmptyBlock) return !0;
                            return eR({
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
                aH = D.gK.model('CollectionPlaylistsData', { items: D.gK.array(eY.I) }),
                az = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_PLAYLISTS_CREATED), data: D.gK.maybe(aH), meta: eP })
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
            var aQ = a(44349);
            let aZ = D.gK.model('CollectionDownloadedTracksData', { items: D.gK.array(er.v), rawTracks: D.gK.frozen() }).views((e) => ({
                    get entitiesData() {
                        return e.rawTracks.map((e) => ({ type: aQ.R.DownloadedMusic, meta: e }));
                    },
                })),
                a0 = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_DOWNLOADED_TRACKS), data: D.gK.maybe(aZ), meta: eP })
                    .named('CollectionDownloadedTracks')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                a1 = D.gK.model('LandingNonMusicAlbumItem', { type: D.gK.literal(eg._.NON_MUSIC_ALBUM_ITEM), data: e_.J }),
                a3 = D.gK.model('LandingTrackItem', { type: D.gK.literal(eg._.TRACK_ITEM), data: er.v }),
                a2 = D.gK.union(eJ, a1, a3),
                a4 = D.gK.model('CollectionKidsData', { items: D.gK.array(a2) }),
                a5 = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_KIDS), data: D.gK.maybe(a4), meta: eP })
                    .named('CollectionKids')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                a7 = D.gK.model('CollectionLikedPlaylistsData', { items: D.gK.array(eY.I) }),
                a6 = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_PLAYLISTS_LIKED), data: D.gK.maybe(a7), meta: eP })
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
            var a8 = a(12946);
            let a9 = D.gK
                    .model('CollectionPlaylistsTab', {
                        id: D.gK.string,
                        title: D.gK.string,
                        type: D.gK.enumeration(Object.values(a8.l)),
                        items: D.gK.array(eY.I),
                        canShowEmptyBlock: D.gK.optional(D.gK.boolean, !1),
                    })
                    .views((e) => ({
                        get isEmptyTab() {
                            return !!(e.canShowEmptyBlock && 0 === e.items.length);
                        },
                    })),
                ie = D.gK.model('CollectionPlaylistsTabs', { tabs: D.gK.array(a9) }).views((e) => ({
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
                it = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_PLAYLISTS_LIKED_AND_CREATED), data: D.gK.maybe(ie), meta: eP })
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
            var ia = a(62390);
            let ii = D.gK
                    .model('ArtistTop', { artist: eO.P, listenTimeSeconds: D.gK.number, top: D.gK.maybe(ia.I) })
                    .views((e) => ({
                        get isAvailableForPlaying() {
                            if (void 0 === e.artist.counts) return !0;
                            return e.artist.counts.tracks > 0;
                        },
                    }))
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.artist.id) })),
                ir = D.gK.model('CollectionTopArtistsData', { items: D.gK.array(ii) }),
                il = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_TOP_ARTISTS), data: D.gK.maybe(ir), meta: eP })
                    .named('CollectionTopArtists')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                is = D.gK.model('CollectionVibeAgentDataModel', { vibe: eH.G }),
                io = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_WAVE_AGENT), data: D.gK.maybe(is), meta: eP })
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
            var id = a(3927);
            let ig = D.gK.model('CollectionVibeRoomsData', { items: D.gK.array(id.b) }),
                iu = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_WAVE_ROOMS), data: D.gK.maybe(ig), meta: eP })
                    .named('CollectionVibeRooms')
                    .views((e) => ({
                        get isVisible() {
                            let {
                                collection: { vibeRooms: t },
                            } = (0, P.M)(e);
                            if (!t.isEnabled) return !1;
                            return !0;
                        },
                        get objectsCount() {
                            var t, a;
                            return null != (a = null == (t = e.data) ? void 0 : t.items.length) ? a : 0;
                        },
                    })),
                ic = D.gK.union(
                    D.gK.model('CollectionVibesLikedItem', { type: D.gK.literal(tN.H.LIKED_WAVE), vibe: eH.G }),
                    D.gK.model('CollectionVibesRoomItem', { type: D.gK.literal(tN.H.WAVE_ROOM), roomId: D.gK.string }),
                ),
                im = D.gK.model('CollectionVibesTab', { id: D.gK.string, title: D.gK.string, type: D.gK.enumeration(Object.values(ab.A)), items: D.gK.array(ic) }),
                ip = D.gK
                    .model('CollectionVibesData', { tabs: D.gK.array(im), rooms: D.gK.map(id.b), exitedRoomIds: D.gK.array(D.gK.string) })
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
                                                  if (t.type === tN.H.WAVE_ROOM) {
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
                iy = ek
                    .props({ type: D.gK.literal(eL.t.COLLECTION_WAVES), data: D.gK.maybe(ip), meta: eP })
                    .named('CollectionVibes')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                ib = D.gK.model('MapUrl', { imageUrl: D.gK.string, url: D.gK.string }),
                iv = D.gK.model('MetroStation', { title: D.gK.string, lineColor: D.gK.string }),
                iE = D.gK
                    .model('BaseMap', {
                        place: D.gK.string,
                        city: D.gK.string,
                        address: D.gK.string,
                        metroStations: D.gK.maybeNull(D.gK.array(iv)),
                        map: D.gK.maybeNull(ib),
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
                iS = ek
                    .props({ type: D.gK.literal(eL.t.CONCERT_PLACE), data: D.gK.maybe(iE), meta: eP })
                    .named('ConcertPlace')
                    .views((e) => ({
                        get isVisible() {
                            return eR({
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
                iK = D.gK.model('ConcertsData', { items: D.gK.array(aK.a) }),
                iI = ek
                    .props({
                        type: D.gK.union(
                            D.gK.literal(eL.t.CONCERTS_TOP),
                            D.gK.literal(eL.t.CONCERTS_PERSONAL),
                            D.gK.literal(eL.t.EDITORIAL_CONCERTS),
                            D.gK.literal(eL.t.VIEWED_CONCERTS),
                        ),
                        data: D.gK.maybe(iK),
                        meta: eP,
                    })
                    .named('Concerts')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                iL = D.gK
                    .model('ContinueListenTrackData', {
                        album: D.gK.maybe(e_.J),
                        playlist: D.gK.maybe(tV.$),
                        track: er.v,
                        trackLoadingState: D.gK.optional(D.gK.enumeration(Object.values(V.G)), V.G.IDLE),
                        playlistLoadingState: D.gK.optional(D.gK.enumeration(Object.values(V.G)), V.G.IDLE),
                        albumDuration: D.gK.maybe(D.gK.number),
                        albumDurationLeft: D.gK.maybe(D.gK.number),
                    })
                    .views((e) => ({
                        get isNeededToLoad() {
                            return e.trackLoadingState === V.G.IDLE;
                        },
                        get isLoading() {
                            return e.trackLoadingState === V.G.PENDING || e.playlistLoadingState === V.G.PENDING;
                        },
                        get isRejected() {
                            return e.trackLoadingState === V.G.REJECT || e.playlistLoadingState === V.G.REJECT;
                        },
                    }))
                    .actions((e) => ({
                        getTrackMeta: (0, D.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, D._$)(e),
                                { continueListen: i } = (0, P.M)(e);
                            if (i.track && 'number' == typeof i.track.durationMs) {
                                e.trackLoadingState = V.G.RESOLVE;
                                return;
                            }
                            e.trackLoadingState = V.G.PENDING;
                            try {
                                var r;
                                let a = (0, Z.V)(e.track.id, null == (r = e.album) ? void 0 : r.id),
                                    [i] = yield t.getTracksMeta({ trackIds: [a], withProgress: !0 });
                                if (((e.trackLoadingState = V.G.RESOLVE), i)) return (0, tg.v)(i);
                            } catch (t) {
                                (a.error(t), (e.trackLoadingState = V.G.REJECT));
                            }
                        }),
                        getPlaylistMeta: (0, D.L3)(function* () {
                            let { usersResource: t, modelActionsLogger: a } = (0, D._$)(e),
                                { continueListen: i } = (0, P.M)(e);
                            if ((i.track && 'number' == typeof i.trackIndex) || !e.playlist) {
                                e.playlistLoadingState = V.G.RESOLVE;
                                return;
                            }
                            e.playlistLoadingState = V.G.PENDING;
                            try {
                                let { tracks: a } = yield t.getPlaylistWithTracksIds({ userId: String(e.playlist.uid), playlistKind: e.playlist.kind, resumeStream: !1 }),
                                    i = a.findIndex((t) => String(t.id) === e.track.id);
                                if (((e.playlistLoadingState = V.G.RESOLVE), e.track.durationMs && -1 !== i)) return i;
                            } catch (t) {
                                (a.error(t), (e.playlistLoadingState = V.G.REJECT));
                            }
                        }),
                    })),
                iT = D.gK.model('ContinueListenTrack', { type: D.gK.string, data: iL }),
                ih = D.gK.model('ContinueListenBaseItem', { uri: D.gK.string, color: D.gK.maybe(D.gK.string) }),
                iN = D.gK.model('ContinueListenBaseItem', {
                    title: D.gK.string,
                    covers: D.gK.array(ih),
                    bookCount: D.gK.maybe(D.gK.number),
                    podcastCount: D.gK.maybe(D.gK.number),
                    trackCount: D.gK.maybe(D.gK.number),
                }),
                iA = D.gK.model('ContinueListenData', { lastPlayed: D.gK.maybe(iT), bookshelf: iN, newEpisodes: iN }),
                iC = ek
                    .props({ type: D.gK.literal(eL.t.CONTINUE_LISTEN), data: D.gK.maybe(iA), meta: eP })
                    .named('ContinueListen')
                    .views((e) => ({
                        get isVisible() {
                            return eR({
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
                iR = D.gK.model('BaseOverview', {
                    title: D.gK.maybe(D.gK.string),
                    message: D.gK.maybe(D.gK.string),
                    isExpandable: D.gK.optional(D.gK.boolean, !0),
                    visibleLinesCount: D.gK.optional(D.gK.number, 3),
                }),
                ik = iR.named('LandingBlockOverviewMeta').props({ showPolicy: D.gK.maybe(D.gK.string), viewAllActionLink: D.gK.maybeNull(D.gK.string) }),
                iD = ek
                    .props({ type: D.gK.literal(eL.t.DISLIKES), data: D.gK.undefined, meta: ik })
                    .named('Dislikes')
                    .views(() => ({
                        get isVisible() {
                            return !0;
                        },
                        get objectsCount() {
                            return 0;
                        },
                    })),
                iP = D.gK.model('LandingDonationItem', { type: D.gK.literal(eg._.DONATION_ITEM), data: e8 }),
                i_ = D.gK.model('DonationsData', { items: D.gK.array(iP) }),
                iO = ek
                    .props({ type: D.gK.literal(eL.t.DONATIONS), data: D.gK.maybe(i_), meta: eP })
                    .named('Donations')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                iw = D.gK.model('EditorialVibesDataModel', { items: D.gK.array(eH.G) }),
                iG = ek
                    .props({
                        type: D.gK.union(
                            D.gK.literal(eL.t.EDITORIAL_WAVES),
                            D.gK.literal(eL.t.META_TAG_WAVE),
                            D.gK.literal(eL.t.MICRO_GENRE_WAVE),
                            D.gK.literal(eL.t.MICRO_GENRE_SIMILAR_WAVE),
                            D.gK.literal(eL.t.META_TAG_SIMILAR_WAVE),
                            D.gK.literal(eL.t.EDITORIAL_WAVES_AGENT),
                            D.gK.literal(eL.t.META_TAG_WAVE_AGENT),
                            D.gK.literal(eL.t.MICRO_GENRE_WAVE_AGENT),
                            D.gK.literal(eL.t.MICRO_GENRE_SIMILAR_WAVE_AGENT),
                            D.gK.literal(eL.t.META_TAG_SIMILAR_WAVE_AGENT),
                        ),
                        data: D.gK.maybe(iw),
                        meta: eP,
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
                iM = D.gK.model('FamiliarYouAndArtistPickData', { blocks: D.gK.array(D.gK.union(tX, tF)) }).views((e) => ({
                    get familiarYou() {
                        return e.blocks.find((e) => tX.is(e));
                    },
                    get artistPick() {
                        return e.blocks.find((e) => tF.is(e));
                    },
                })),
                iU = ek
                    .props({ type: D.gK.literal(eL.t.FAMILIAR_YOU_AND_ARTIST_PICK), data: D.gK.maybe(iM) })
                    .named('FamiliarYouAndArtistPick')
                    .views((e) => ({
                        get isVisible() {
                            var t, a, i, r, l, n;
                            if ((null == (t = e.data) ? void 0 : t.familiarYou) || (null == (a = e.data) ? void 0 : a.artistPick))
                                return !!(
                                    (null == (r = e.data) || null == (i = r.familiarYou) ? void 0 : i.isVisible) ||
                                    (null == (n = e.data) || null == (l = n.artistPick) ? void 0 : l.isVisible)
                                );
                            return !1;
                        },
                        get objectsCount() {
                            var s, o;
                            return null != (o = null == (s = e.data) ? void 0 : s.blocks.length) ? o : 0;
                        },
                    })),
                iB = D.gK.model('InStyleDataItemTab', { id: D.gK.number, title: D.gK.string, covers: D.gK.array(D.gK.string) }),
                iV = D.gK.model('InStyleDataItem', { tab: iB, data: D.gK.array(e_.J) }),
                ix = D.gK.model('InStyleData', { items: D.gK.array(iV) }),
                iF = ek
                    .props({ type: D.gK.literal(eL.t.IN_STYLE), data: D.gK.maybe(ix), meta: eP })
                    .named('InStyle')
                    .views((e) => ({
                        get isVisible() {
                            var t, a, i;
                            let r = (null == (t = e.data) ? void 0 : t.items.length) === 0,
                                l = null == (i = e.data) || null == (a = i.items) ? void 0 : a.every((e) => !(null == e ? void 0 : e.data));
                            return eR({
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
                ij = D.gK.model('ItemListData', { items: D.gK.array(aj) }),
                iW = ek
                    .props({ type: D.gK.literal(eL.t.ITEM_LIST), data: D.gK.maybe(ij), meta: eP })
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
                iX = D.gK
                    .model('LikesData', { title: D.gK.string, cover: eG.$, playlistUuid: D.gK.maybe(D.gK.string), trackCovers: D.gK.array(eG.$), count: D.gK.number })
                    .views((e) => ({
                        get id() {
                            return e.playlistUuid;
                        },
                        get url() {
                            let { href: t } = (0, ew.u)('/playlists/:playlistUuid', { params: { playlistUuid: e.playlistUuid } });
                            return t;
                        },
                    })),
                i$ = D.gK.model('HistoryData', { title: D.gK.string, trackCovers: D.gK.array(eG.$), artists: D.gK.array(D.gK.string) }).views(() => ({
                    get id() {
                        return 'music-history';
                    },
                    get url() {
                        let { href: e } = (0, ew.u)('/music-history');
                        return e;
                    },
                })),
                iY = D.gK.model('LikesAndHistoryData', { favorites: iX, history: i$ }),
                iJ = ek
                    .props({ type: D.gK.literal(eL.t.LIKES_AND_HISTORY), data: D.gK.maybe(iY), meta: eP })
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
                iq = D.gK.model('MixesGridMixCardItem', {
                    id: D.gK.string,
                    title: D.gK.string,
                    weblink: D.gK.maybeNull(D.gK.string),
                    covers: D.gK.maybeNull(D.gK.array(eG.$)),
                }),
                iH = D.gK.model('MixesGridData', { items: D.gK.array(iq) }),
                iz = ek
                    .props({ type: D.gK.union(D.gK.literal(eL.t.MIXES_GRID), D.gK.literal(eL.t.MIXES_MUSIC)), data: D.gK.maybe(iH), meta: eP })
                    .named('MixesGrid')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            return eR({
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
            var iQ = a(21127);
            let iZ = D.gK.model('MixesData', { items: D.gK.array(iQ.f) }),
                i0 = ek
                    .props({ type: D.gK.literal(eL.t.MIXES), data: D.gK.maybe(iZ), meta: eP })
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
                i1 = D.gK.model('NeuromusicItem', {
                    title: D.gK.string,
                    stationId: D.gK.string,
                    imageUrl: D.gK.maybe(D.gK.string),
                    style: D.gK.maybe(D.gK.model({ backgroundColor: D.gK.maybe(D.gK.string), titleColor: D.gK.maybe(D.gK.string) })),
                }),
                i3 = D.gK.model('NeuromusicData', { items: D.gK.array(i1) }),
                i2 = ek
                    .props({ type: D.gK.literal(eL.t.NEUROMUSIC), data: D.gK.maybe(i3), meta: eP })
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
            var i4 = a(8655);
            let i5 = [
                    'avatars.mds.yandex.net/get-music-misc/30221/img.68678806f4c3467d82bab43b/%%',
                    'avatars.mds.yandex.net/get-music-misc/34161/img.68678811e40cd01bff989e50/%%',
                    'avatars.mds.yandex.net/get-music-misc/30221/img.6867881aea3b324d5df9692f/%%',
                ],
                i7 = [
                    'avatars.mds.yandex.net/get-music-misc/2419084/img.686688add03ee35062c02822/%%',
                    'avatars.mds.yandex.net/get-music-misc/28592/img.6867878964ece217d515ffda/%%',
                    'avatars.mds.yandex.net/get-music-misc/30221/img.686787926dccf85a8a06c771/%%',
                ],
                i6 = D.gK
                    .model('NewReleasesDataItem', {
                        album: e_.J,
                        releaseDate: D.gK.maybe(D.gK.string),
                        coverUri: D.gK.maybe(D.gK.string),
                        coverColor: D.gK.maybe(D.gK.string),
                    })
                    .views((e) => ({
                        coverUriWithPlaceholder: (t) =>
                            (function (e) {
                                let { coverUri: t, artistId: a, theme: i } = e;
                                if (!(null == t ? void 0 : t.includes('2419084/img.6568f242071da73cabc5846c'))) return t;
                                let r = (Number(a) || 0) % 3;
                                return i === i4.S.Light ? i5[r] : i7[r];
                            })({ coverUri: e.coverUri, artistId: e.album.artistId, theme: t }),
                    })),
                i8 = D.gK.model('NewReleasesData', { items: D.gK.array(i6) }),
                i9 = ek
                    .props({ type: D.gK.union(D.gK.literal(eL.t.NEW_RELEASES), D.gK.literal(eL.t.EDITORIAL_NEW_RELEASES)), data: D.gK.maybe(i8), meta: eP })
                    .named('NewReleases')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return eR({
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
                re = D.gK.model('NonMusicChartAlbumData', { items: D.gK.array(e_.J) }),
                rt = ek
                    .props({ type: D.gK.union(D.gK.literal(eL.t.CHART_ALBUMS), D.gK.literal(eL.t.PODCASTS_CHART_ALBUMS)), data: D.gK.maybe(re), meta: eP })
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
                ra = D.gK.model('NonMusicEditorialCompilationData', { items: D.gK.array(D.gK.union(a1, eJ)) }),
                ri = ek
                    .props({
                        type: D.gK.union(D.gK.literal(eL.t.NON_MUSIC_EDITORIAL_COMPILATION), D.gK.literal(eL.t.NON_MUSIC_CATEGORY)),
                        data: D.gK.maybe(ra),
                        meta: eP,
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
                rr = ek
                    .props({ type: D.gK.literal(eL.t.OVERVIEW), data: D.gK.undefined, meta: ik })
                    .named('Overview')
                    .views((e) => ({
                        get isVisible() {
                            return !!e.meta.message;
                        },
                        get objectsCount() {
                            return 1;
                        },
                    })),
                rl = D.gK.model('LandingPersonalPlaylistItem', { playlist: eY.I, playlistType: D.gK.string, description: D.gK.maybe(D.gK.string) }),
                rn = D.gK.model('LandingPersonalPlaylistItem', { type: D.gK.literal(eg._.PERSONAL_PLAYLIST_ITEM), data: rl }),
                rs = D.gK.model('PersonalPlaylistsData', { items: D.gK.array(rn) }),
                ro = ek
                    .props({ type: D.gK.union(D.gK.literal(eL.t.PERSONAL_PLAYLISTS), D.gK.literal(eL.t.REWIND_PLAYLISTS)), data: D.gK.maybe(rs), meta: eP })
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
            var rd = a(37862),
                rg = a(99007);
            let ru = (e) => {
                    var t;
                    let a = (null == (t = e.tracks) ? void 0 : t.length) ? e.tracks.map((e) => ({ id: e })) : [];
                    return { id: e.id, name: e.name, tracks: (0, D.wg)(a) };
                },
                rc = D.gK.model('PlaylistFiltersTrack', { id: D.gK.union(D.gK.string, D.gK.number) }),
                rm = D.gK.model('PlaylistFiltersItem', { id: D.gK.string, name: D.gK.string, tracks: D.gK.array(rc) }),
                rp = D.gK.model('LandingBlockClientMeta', {
                    title: D.gK.maybe(D.gK.string),
                    description: D.gK.maybe(D.gK.string),
                    viewAllActionLink: D.gK.maybeNull(D.gK.string),
                    showPolicy: D.gK.maybe(D.gK.string),
                    coverUri: D.gK.maybe(D.gK.string),
                });
            var ry = a(31893);
            let rb = D.gK
                    .model('PlaylistWithTracksDataBase', {
                        totalItemsCount: D.gK.maybe(D.gK.number),
                        items: D.gK.array(er.v),
                        playlist: tV.$,
                        coverUri: D.gK.maybe(D.gK.string),
                        canShowEmptyBlock: D.gK.maybe(D.gK.boolean),
                        withRewindTrailerButton: D.gK.maybe(D.gK.boolean),
                    })
                    .views((e) => ({
                        getCoverUri(t) {
                            switch (t) {
                                case ry.z.DEFAULT:
                                    return e.playlist.coverUri;
                                case ry.z.CUSTOM:
                                    return e.coverUri;
                                default:
                                    var a;
                                    return null != (a = e.coverUri) ? a : e.playlist.coverUri;
                            }
                        },
                    })),
                rv = D.gK
                    .compose(
                        D.gK.model('PlaylistWithTracksAndFiltersFilters', { items: D.gK.maybeNull(D.gK.array(rm)), activeFilter: D.gK.maybe(D.gK.string) }),
                        el.X,
                        O.p,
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
                            t !== rd.Q.ALL ? (e.activeFilter = t) : (e.activeFilter = void 0);
                        },
                    })),
                rE = D.gK
                    .compose(
                        rb.props({
                            likedTrackIds: D.gK.optional(D.gK.array(D.gK.string), () => []),
                            trackDetailsMap: D.gK.optional(D.gK.map(er.v), {}),
                            tracksLoading: D.gK.optional(el.X, () => ({ loadingState: V.G.IDLE })),
                            playlistLoading: D.gK.optional(el.X, () => ({ loadingState: V.G.IDLE })),
                            filters: D.gK.optional(rv, () => ({ loadingState: V.G.IDLE })),
                        }),
                        O.p,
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
                            getPlaylist: (0, D.L3)(function* () {
                                let { modelActionsLogger: a, usersResource: i, playlistResource: r } = (0, D._$)(e),
                                    { user: l } = (0, P.M)(e),
                                    n = l.account.data.uid;
                                if ((0, D._n)(e) && n) {
                                    e.playlistLoading.loadingState = V.G.PENDING;
                                    try {
                                        let a = yield i.getPlaylistWithTracksIds({
                                                userId: String(n),
                                                playlistKind: rg.j.LIKE,
                                                resumeStream: !1,
                                                trackMetaType: 'music',
                                            }),
                                            l = yield r.getPlaylist({ playlistUuid: a.playlistUuid, resumeStream: !1, richTracks: !1 });
                                        ((e.likedTrackIds = (0, D.wg)(l.tracks.map((e) => String(e.id)))),
                                            (e.totalItemsCount = e.likedTrackIds.length),
                                            0 === e.totalItemsCount && (e.canShowEmptyBlock = !0),
                                            (e.playlist = (0, tL.j)(l)),
                                            (e.playlistLoading.loadingState = V.G.RESOLVE),
                                            yield Promise.allSettled([t.getTracksMeta(), t.getFilters()]));
                                    } catch (t) {
                                        (a.error(t), (e.playlistLoading.loadingState = V.G.REJECT));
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
                            getTracksMeta: (0, D.L3)(function* () {
                                if (!(0, D._n)(e)) return;
                                let { tracksResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                e.tracksLoading.loadingState = V.G.PENDING;
                                let r = e.visibleTrackIds.filter((t) => !e.trackDetailsMap.has(t));
                                if (!r.length) {
                                    (t.updateItemsFromCache(), (e.tracksLoading.loadingState = V.G.RESOLVE));
                                    return;
                                }
                                try {
                                    ((yield a.getTracksMeta({ trackIds: r })).forEach((t) => {
                                        let a = (0, tg.v)(t);
                                        e.trackDetailsMap.set(String(t.id), a);
                                    }),
                                        t.updateItemsFromCache(),
                                        (e.tracksLoading.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), (e.tracksLoading.loadingState = V.G.REJECT));
                                }
                            }),
                            getFilters: (0, D.L3)(function* () {
                                if (!(0, D._n)(e)) return;
                                let { filtersResource: t, modelActionsLogger: a } = (0, D._$)(e);
                                try {
                                    e.filters.loadingState = V.G.PENDING;
                                    let a = yield t.getTracksFilters({ trackIds: e.likedTrackIds }),
                                        i = ((e) => {
                                            let t = e.filters.map(ru);
                                            if (t.length < 3) return [];
                                            let a = t.find((e) => e.id === rd.Q.ALL);
                                            if (!a) return [];
                                            let i = t.filter((e) => e.tracks.length >= 8);
                                            return i.length < 2 ? [] : [a, ...i.slice(0, 7)];
                                        })(a);
                                    ((e.filters.items = (0, D.wg)(i)), (e.filters.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.filters.loadingState = V.G.REJECT));
                                }
                            }),
                            setItems(t) {
                                e.items.forEach((e) => {
                                    (0, D.Yo)(e);
                                });
                                let a = t.map((e) => (0, D.dV)(e));
                                e.items.replace(a);
                            },
                            handleFilterClick: (0, D.L3)(function* (a) {
                                (e.filters.setActiveFilter(a.id), yield t.getTracksMeta());
                            }),
                        };
                        return t;
                    }),
                rS = ek
                    .props({
                        type: D.gK.literal(eL.t.COLLECTION_FAVOURITE_PLAYLIST),
                        data: D.gK.optional(rE, () => ({
                            items: [],
                            playlist: { uuid: '', isAvailable: !0, uid: 0, kind: rg.j.LIKE, likesCount: 0, pendingLikesCount: 0 },
                        })),
                        meta: rp,
                    })
                    .named('PlaylistWithTracksAndFilters')
                    .views((e) => ({
                        get isVisible() {
                            var t, a, i, r, l, n, s, o, d, g, u;
                            if ((e.isLoaded && 0 === e.data.items.length) || (null == (t = e.data) ? void 0 : t.canShowEmptyBlock)) return !0;
                            return eR({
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
                                    (null == (n = e.data) ? void 0 : n.playlistLoading.isResolved) &&
                                    (null == (s = e.data) ? void 0 : s.tracksLoading.isResolved)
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
                rK = rb.named('PlaylistWithTracksData'),
                rI = ek
                    .props({
                        type: D.gK.union(
                            D.gK.literal(eL.t.OPEN_PLAYLIST),
                            D.gK.literal(eL.t.SMART_OPEN_PLAYLIST),
                            D.gK.literal(eL.t.NON_MUSIC_OPEN_PLAYLIST),
                            D.gK.literal(eL.t.COLLECTION_PLAYLIST_WITH_LIKES),
                        ),
                        data: D.gK.maybe(rK),
                        meta: eP,
                    })
                    .named('PlaylistWithTracks')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (null == (t = e.data) ? void 0 : t.canShowEmptyBlock) return !0;
                            return eR({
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
                rL = D.gK.model('PromotionsDataItem', {
                    featureId: D.gK.string,
                    title: D.gK.string,
                    subtitle: D.gK.string,
                    weblink: D.gK.string,
                    imageUrl: D.gK.string,
                    advDisclaimer: D.gK.maybeNull(D.gK.string),
                }),
                rT = D.gK.model('PromotionsData', { items: D.gK.array(rL) }),
                rh = ek
                    .props({
                        type: D.gK.union(D.gK.literal(eL.t.PROMOTIONS), D.gK.literal(eL.t.EDITORIAL_PROMOTIONS), D.gK.literal(eL.t.NON_MUSIC_PROMOTIONS)),
                        data: D.gK.maybe(rT),
                        meta: eP,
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
                rN = D.gK.model('Q2vSuggestion', { query: D.gK.string }),
                rA = D.gK.model('Q2vSuggestionsData', { suggestionsRequestId: D.gK.string, items: D.gK.array(rN) }),
                rf = ek
                    .props({ type: D.gK.literal(eL.t.Q2V_SUGGESTIONS), data: D.gK.maybe(rA), meta: eP })
                    .named('Q2vSuggestions')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            let {
                                    experiments: a,
                                    user: { hasPlus: i, isLumenAvailable: r },
                                } = (0, P.M)(e),
                                l = !!(null == (t = e.data) ? void 0 : t.items.length),
                                n = a.checkExperiment(_.z.WebNextQueryToVibeLumenOptionCheck, 'on');
                            if (!i || !a.checkExperiment(_.z.WebNextQueryToVibe, 'on') || (n && !r)) return !1;
                            if (l && (e.isNeededToLoad || e.isLoading)) return !0;
                            return eR({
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
                rC = D.gK.union(eX, eq, e$),
                rR = D.gK.model('RecentlyPlayedData', { items: D.gK.array(rC) }),
                rk = ek
                    .props({ type: D.gK.literal(eL.t.RECENTLY_PLAYED), data: D.gK.maybe(rR), meta: eP })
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
                rD = D.gK.model('LandingVibeItemData', { vibe: eH.G, cover: D.gK.maybeNull(eG.$) }),
                rP = D.gK.model('LandingVibeItem', { type: D.gK.literal(eg._.WAVE_ITEM), data: rD }),
                r_ = D.gK.union(e$, eJ, eX, a1, a3, rP, ez, aP),
                rO = D.gK.model('SearchHistoryData', { items: D.gK.array(r_) }),
                rw = ek
                    .props({ type: D.gK.union(D.gK.literal(eL.t.HISTORY), D.gK.literal(eL.t.SEARCH_HISTORY)), data: D.gK.maybe(rO), meta: eP })
                    .named('SearchHistory')
                    .views((e) => ({
                        get isVisible() {
                            return eR({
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
                rG = D.gK.model('SpecialThemeSettings', {
                    buttonColor: D.gK.maybeNull(D.gK.string),
                    textColor: D.gK.maybeNull(D.gK.string),
                    bgImageUrl: D.gK.maybeNull(D.gK.string),
                    imageUrl: D.gK.maybeNull(D.gK.string),
                    buttonTextColor: D.gK.maybeNull(D.gK.string),
                }),
                rM = D.gK.model('SpecialData', {
                    title: D.gK.maybe(D.gK.string),
                    subtitle: D.gK.maybe(D.gK.string),
                    buttonTitle: D.gK.maybe(D.gK.string),
                    imageUrl: D.gK.maybe(D.gK.string),
                    align: D.gK.maybeNull(D.gK.string),
                    weblink: D.gK.maybeNull(D.gK.string),
                    lightTheme: D.gK.maybeNull(rG),
                    darkTheme: D.gK.maybeNull(rG),
                    advDisclaimer: D.gK.maybeNull(D.gK.string),
                }),
                rU = ek
                    .props({ type: D.gK.literal(eL.t.SPECIAL), data: D.gK.maybe(rM), meta: eP })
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
                rB = D.gK.model('VibesDataItemTab', { id: D.gK.number, title: D.gK.string }),
                rV = D.gK.model('VibesDataItem', { tab: rB, data: D.gK.array(eH.G) }),
                rx = D.gK.model('VibesData', { items: D.gK.array(rV) }),
                rF = ek
                    .props({
                        type: D.gK.union(
                            D.gK.literal(eL.t.WAVES),
                            D.gK.literal(eL.t.SETS_BY_WAVES),
                            D.gK.literal(eL.t.WAVES_AGENT),
                            D.gK.literal(eL.t.SETS_BY_WAVES_AGENT),
                        ),
                        data: D.gK.maybe(rx),
                        meta: eP,
                    })
                    .named('Vibes')
                    .views((e) => ({
                        get isVisible() {
                            var t, a, i;
                            let r = (null == (t = e.data) ? void 0 : t.items.length) === 0,
                                l = null == (i = e.data) || null == (a = i.items) ? void 0 : a.every((e) => !(null == e ? void 0 : e.data));
                            return eR({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !r || !l,
                            });
                        },
                        get objectsCount() {
                            var r, l, n;
                            return null != (n = null == (l = e.data) || null == (r = l.items[0]) ? void 0 : r.data.length) ? n : 0;
                        },
                    })),
                rj = D.gK.model('WizardData', { title: D.gK.string, description: D.gK.maybe(D.gK.string), artists: D.gK.array(eO.P) }),
                rW = ek
                    .props({ type: D.gK.literal(eL.t.WIZARD), data: D.gK.maybe(rj), meta: eP })
                    .named('Wizard')
                    .views(() => ({
                        get isVisible() {
                            return !0;
                        },
                        get objectsCount() {
                            return 0;
                        },
                    })),
                rX = D.gK.union(
                    af,
                    aG,
                    aq,
                    il,
                    a6,
                    az,
                    rI,
                    rS,
                    i9,
                    e0,
                    rh,
                    rf,
                    rk,
                    iF,
                    ro,
                    rU,
                    rW,
                    rF,
                    i0,
                    i2,
                    iJ,
                    ri,
                    rt,
                    aF,
                    iI,
                    it,
                    iG,
                    iW,
                    rr,
                    a0,
                    iO,
                    aO,
                    aS,
                    ej,
                    iC,
                    iD,
                    rw,
                    iz,
                    a5,
                    iu,
                    iy,
                    aL,
                    tk,
                    tP,
                    tX,
                    tF,
                    tG,
                    ah,
                    iU,
                    iS,
                    io,
                    aY,
                ),
                r$ = D.gK.model('TabData', { id: D.gK.string, title: D.gK.string, subtitle: D.gK.maybe(D.gK.string), covers: D.gK.maybe(D.gK.array(D.gK.string)) }),
                rY = D.gK
                    .model('Tab', {
                        meta: D.gK.model({ id: D.gK.string, title: D.gK.string }),
                        data: D.gK.maybe(r$),
                        blocks: D.gK.array(rX),
                        shouldReloadNotification: D.gK.boolean,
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
                rJ = D.gK.compose(D.gK.model('TabsData', { data: D.gK.maybeNull(D.gK.array(rY)) }), O.p, el.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = V.G.IDLE), e.destroyItems([e.data]));
                    },
                })),
                rq = D.gK
                    .compose(
                        D.gK.model('Tabs', {
                            meta: D.gK.maybeNull(D.gK.model({ selectedTabIndex: D.gK.number, source: D.gK.maybe(eD) })),
                            upperBlocks: D.gK.maybeNull(D.gK.array(rX)),
                            tabs: rJ,
                        }),
                        el.X,
                    )
                    .views((e) => {
                        let t = {
                            get isEmpty() {
                                var a, i;
                                return !(null == (a = e.tabs.data) ? void 0 : a.length) && !(null == (i = e.upperBlocks) ? void 0 : i.length);
                            },
                            get isLoadedAndEmpty() {
                                return [V.G.RESOLVE, V.G.REJECT].includes(e.loadingState) && t.isEmpty;
                            },
                            get hasUpperBlocks() {
                                var r;
                                return !!(null == (r = e.upperBlocks) ? void 0 : r.some((e) => e.isVisible));
                            },
                        };
                        return t;
                    }),
                rH = rq
                    .props({ id: D.gK.optional(D.gK.string, ''), title: D.gK.optional(D.gK.string, '') })
                    .views((e) => ({
                        get isLoaded() {
                            return e.loadingState === V.G.RESOLVE || e.loadingState === V.G.REJECT;
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            getBlock: (0, D.L3)(function* (a) {
                                var i, r, l, n, s, o, d;
                                let g;
                                if (!a || (!('source' in a.meta) && ((g = a.type), !to.includes(g)) && !tn(a.type))) return;
                                if ((0, ts.Q)(a)) {
                                    null == (i = a.data) || i.blocks.forEach(t.getBlock);
                                    return;
                                }
                                let { landingResource: u, modelActionsLogger: c } = (0, D._$)(e);
                                try {
                                    if (((a.loadingState = eI.PENDING), tn(a.type))) {
                                        a.loadingState = eI.RESOLVE;
                                        return;
                                    }
                                    let { concerts: t } = (0, P.M)(e),
                                        i = yield u.getBlock({
                                            source:
                                                ((r = 'source' in a.meta ? a.meta.source : void 0),
                                                (l = a.type),
                                                (n = t.concertsLocationForRequest),
                                                r && ay.has(l) && (null == n ? void 0 : n.length) ? { ...r, locations: n } : r),
                                            type: a.type,
                                        });
                                    if (!(0, D._n)(a)) return;
                                    switch (((a.loadingState = eI.REJECT), a.type)) {
                                        case eL.t.CLIPS:
                                        case eL.t.ARTIST_CLIPS:
                                        case eL.t.COLLECTION_CLIPS:
                                            let g, c;
                                            'object' == typeof i &&
                                                null !== i &&
                                                'items' in i &&
                                                Array.isArray(i.items) &&
                                                (!i.items.length ||
                                                    ((g = i.items[0]),
                                                    'object' == typeof g && null !== g && 'type' in g && (g.type === eg._.CLIP || g.type === eg._.CLIP_ITEM))) &&
                                                ((c = a.type), (a.data = (0, D.wg)({ items: i.items.map(ty), canShowEmptyBlock: c === eL.t.COLLECTION_CLIPS })));
                                            break;
                                        case eL.t.WIZARD:
                                            'object' == typeof i && null !== i && 'title' in i && (a.data = ap(i));
                                            break;
                                        case eL.t.CHART_TRACKS:
                                            'chart' in i && (a.data = tm(i));
                                            break;
                                        case eL.t.NON_MUSIC_EDITORIAL_COMPILATION:
                                        case eL.t.NON_MUSIC_CATEGORY:
                                            'object' == typeof i && null !== i && 'items' in i && (a.data = aa(i));
                                            break;
                                        case eL.t.CHART_ALBUMS:
                                        case eL.t.PODCASTS_CHART_ALBUMS:
                                            ((e) => {
                                                let t,
                                                    a = e.items;
                                                return !a.length || !!((t = a[0]) && 'object' == typeof t && 'type' in t && t.type === eg._.CHART_ALBUM_ITEM);
                                            })(i) &&
                                                (a.data = ((e) => {
                                                    let t = e.items.map((e) =>
                                                        ((e) => {
                                                            let { album: t, artists: a, likesCount: i, chart: r } = e;
                                                            return (0, D.wg)({ ...(0, eu.s)({ album: t, artists: a, likesCount: i }), chart: r && (0, th.w)(r) });
                                                        })({ album: e.data.album, likesCount: e.data.likesCount, chart: e.data.chart }),
                                                    );
                                                    return (0, D.wg)({ items: t });
                                                })(i));
                                            break;
                                        case eL.t.COLLECTION_ALBUMS:
                                            'likedAlbums' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).likedAlbums)
                                                            ? void 0
                                                            : t.map((e) => (0, eu.s)({ album: e.data.album, artists: e.data.artists, trailer: e.data.trailer }));
                                                    return (0, D.wg)({ items: a, canShowEmptyBlock: !0 });
                                                })(i));
                                            break;
                                        case eL.t.COLLECTION_ARTISTS:
                                            'likedArtists' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).likedArtists)
                                                            ? void 0
                                                            : t.map((e) => (0, em.a)({ artist: e.data.artist, trailer: e.data.trailer }));
                                                    return (0, D.wg)({ items: a, canShowEmptyBlock: !0 });
                                                })(i));
                                            break;
                                        case eL.t.COLLECTION_ARTISTS_AND_TOP:
                                            i &&
                                                'object' == typeof i &&
                                                'items' in i &&
                                                (a.data = ((e) => {
                                                    let t = e.items.map((e) => (0, em.a)({ artist: e.data.artist, trailer: e.data.trailer }));
                                                    return (0, D.wg)({ items: t, canShowEmptyBlock: !0 });
                                                })(i));
                                            break;
                                        case eL.t.COLLECTION_TOP_ARTISTS:
                                            i &&
                                                'object' == typeof i &&
                                                'artists' in i &&
                                                Array.isArray(i.artists) &&
                                                (a.data = (0, D.wg)(
                                                    ((e) => {
                                                        let t = ((null == e ? void 0 : e.artists) || []).map((e) => ({
                                                            artist: (0, em.a)({ artist: e.artist }),
                                                            listenTimeSeconds: e.listenTimeSeconds,
                                                            top: (0, th.w)({ position: e.top.position, progress: e.top.progress }),
                                                        }));
                                                        return (0, D.wg)({ items: t });
                                                    })(i),
                                                ));
                                            break;
                                        case eL.t.PERSONAL_ARTISTS:
                                        case eL.t.NEW_STARS_ARTISTS:
                                        case eL.t.EDITORIAL_ARTISTS:
                                        case eL.t.META_TAG_POPULAR_ARTISTS:
                                        case eL.t.MICRO_GENRE_ARTISTS:
                                        case eL.t.MICRO_GENRE_TOP_ARTISTS:
                                        case eL.t.META_TAG_ARTISTS:
                                        case eL.t.SIMILAR_ARTISTS:
                                            'items' in i && (a.data = t0(i));
                                            break;
                                        case eL.t.COLLECTION_PLAYLISTS_CREATED:
                                            'createdPlaylists' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).createdPlaylists)
                                                            ? void 0
                                                            : t.map((e) =>
                                                                  (0, ey.b)({ playlist: e.data.playlist, likesCount: e.data.likesCount, trailer: e.data.trailer }),
                                                              );
                                                    return (0, D.wg)({ items: a });
                                                })(i));
                                            break;
                                        case eL.t.COLLECTION_PLAYLISTS_LIKED:
                                            'likedPlaylists' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).likedPlaylists)
                                                            ? void 0
                                                            : t.map((e) =>
                                                                  (0, ey.b)({
                                                                      playlist: e.data.playlist,
                                                                      generatedPlaylistType: e.data.generatedPlaylistType,
                                                                      likesCount: e.data.likesCount,
                                                                      trailer: e.data.trailer,
                                                                  }),
                                                              );
                                                    return (0, D.wg)({ items: a });
                                                })(i));
                                            break;
                                        case eL.t.OPEN_PLAYLIST:
                                        case eL.t.SMART_OPEN_PLAYLIST:
                                        case eL.t.NON_MUSIC_OPEN_PLAYLIST:
                                            'playlist' in i && (a.data = ai(i, a.id));
                                            break;
                                        case eL.t.COLLECTION_PLAYLIST_WITH_LIKES:
                                            'playlist' in i && (a.data = tT(i));
                                            break;
                                        case eL.t.NEW_RELEASES:
                                        case eL.t.EDITORIAL_NEW_RELEASES:
                                            'newReleases' in i && (a.data = at(i));
                                            break;
                                        case eL.t.NEW_PLAYLISTS:
                                        case eL.t.EDITORIAL_COMPILATION:
                                        case eL.t.RECOMMENDED_PLAYLISTS:
                                        case eL.t.META_TAG_POPULAR_PLAYLISTS:
                                        case eL.t.META_TAG_NEW_ALBUMS:
                                        case eL.t.META_TAG_PLAYLISTS:
                                        case eL.t.MICRO_GENRE_ALBUMS:
                                        case eL.t.META_TAG_ALBUMS:
                                        case eL.t.ARTIST_PLAYLISTS:
                                        case eL.t.ARTIST_COMPILATIONS:
                                        case eL.t.ARTIST_ALBUMS:
                                        case eL.t.ARTIST_STUDIO_ALBUMS:
                                        case eL.t.ARTIST_SIMILAR_ENTITIES:
                                        case eL.t.COLLECTION_SIMILAR_ENTITIES:
                                            'items' in i && (a.data = eK(i));
                                            break;
                                        case eL.t.RECENTLY_PLAYED:
                                            'items' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).items)
                                                            ? void 0
                                                            : t.map((e) => {
                                                                  switch (e.type) {
                                                                      case eg._.PLAYLIST_ITEM:
                                                                          return ev(e.data.playlist, e.data.trailer);
                                                                      case eg._.ALBUM_ITEM:
                                                                          return ec(e.data.album, e.data.artists, e.data.trailer);
                                                                      case eg._.ARTIST_ITEM:
                                                                          return ep(e.data.artist, e.data.trailer);
                                                                  }
                                                              });
                                                    return (0, D.wg)({ items: a });
                                                })(i));
                                            break;
                                        case eL.t.IN_STYLE:
                                            'inStyleTabs' in i && (a.data = t4(i));
                                            break;
                                        case eL.t.PROMOTIONS:
                                        case eL.t.EDITORIAL_PROMOTIONS:
                                        case eL.t.NON_MUSIC_PROMOTIONS:
                                            'promotions' in i && (a.data = as(i));
                                            break;
                                        case eL.t.REWIND_PLAYLISTS:
                                        case eL.t.PERSONAL_PLAYLISTS:
                                            'items' in i && (a.data = al(i));
                                            break;
                                        case eL.t.SPECIAL:
                                            'title' in i && (a.data = ag(i));
                                            break;
                                        case eL.t.COLLECTION_ALBUMS_PRESAVES:
                                            void 0 !== i.tabs &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).tabs)
                                                            ? void 0
                                                            : t.map((e) => {
                                                                  let t = null == e ? void 0 : e.items.map(tv);
                                                                  return (0, D.wg)({ id: e.id, title: e.title, type: e.type, items: t, canShowEmptyBlock: !0 });
                                                              });
                                                    return (0, D.wg)({ tabs: a });
                                                })(i));
                                            break;
                                        case eL.t.WAVES:
                                        case eL.t.SETS_BY_WAVES:
                                            'waves' in i && (a.data = am(i));
                                            break;
                                        case eL.t.WAVES_AGENT:
                                        case eL.t.SETS_BY_WAVES_AGENT:
                                            i && 'object' == typeof i && 'waves' in i && (a.data = ac(i));
                                            break;
                                        case eL.t.MIXES_GRID:
                                        case eL.t.MIXES_MUSIC:
                                            'object' == typeof i && null !== i && 'items' in i && (a.data = t8(i));
                                            break;
                                        case eL.t.MIXES:
                                            'items' in i && (a.data = { items: (0, D.wg)(i.items.map((e) => (0, t9.J)(e.data))) });
                                            break;
                                        case eL.t.NEUROMUSIC:
                                            'items' in i && (a.data = ae(i));
                                            break;
                                        case eL.t.LIKES_AND_HISTORY:
                                            'favorites' in i && (a.data = t7(i));
                                            break;
                                        case eL.t.CONCERTS_TOP:
                                        case eL.t.CONCERTS_PERSONAL:
                                        case eL.t.EDITORIAL_CONCERTS:
                                        case eL.t.VIEWED_CONCERTS:
                                            void 0 !== i.concerts && (a.data = tH(i));
                                            break;
                                        case eL.t.COLLECTION_PLAYLISTS_LIKED_AND_CREATED:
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
                                                                                (0, ey.b)({
                                                                                    playlist: e.data.playlist,
                                                                                    generatedPlaylistType: e.data.generatedPlaylistType,
                                                                                    likesCount: e.data.likesCount,
                                                                                    trailer: e.data.trailer,
                                                                                }),
                                                                            );
                                                                  return (0, D.wg)({ id: e.id, title: e.title, type: e.type, items: t, canShowEmptyBlock: !0 });
                                                              });
                                                    return (0, D.wg)({ tabs: a });
                                                })(i));
                                            break;
                                        case eL.t.EDITORIAL_WAVES:
                                        case eL.t.META_TAG_WAVE:
                                        case eL.t.MICRO_GENRE_WAVE:
                                        case eL.t.MICRO_GENRE_SIMILAR_WAVE:
                                        case eL.t.META_TAG_SIMILAR_WAVE:
                                            'items' in i && (a.data = t2(i));
                                            break;
                                        case eL.t.EDITORIAL_WAVES_AGENT:
                                        case eL.t.META_TAG_WAVE_AGENT:
                                        case eL.t.MICRO_GENRE_WAVE_AGENT:
                                        case eL.t.MICRO_GENRE_SIMILAR_WAVE_AGENT:
                                        case eL.t.META_TAG_SIMILAR_WAVE_AGENT:
                                            i && 'object' == typeof i && 'items' in i && (a.data = t1(i));
                                            break;
                                        case eL.t.ITEM_LIST:
                                            'items' in i && (a.data = t5(i));
                                            break;
                                        case eL.t.DONATIONS:
                                            void 0 !== i.donations && (a.data = tZ(i));
                                            break;
                                        case eL.t.CONTINUE_LISTEN:
                                            'object' == typeof i &&
                                                null !== i &&
                                                'bookshelf' in i &&
                                                (a.data = ((e) => {
                                                    let { bookshelf: t, newEpisodes: a, lastPlayed: i } = e;
                                                    return (0, D.wg)({
                                                        bookshelf: {
                                                            title: t.title,
                                                            covers: (t.covers || []).map(tz),
                                                            bookCount: t.bookCount,
                                                            podcastCount: t.podcastCount,
                                                        },
                                                        newEpisodes: { title: a.title, covers: (a.covers || []).map(tz), trackCount: a.trackCount },
                                                        lastPlayed:
                                                            i &&
                                                            ((e) => {
                                                                let {
                                                                    type: t,
                                                                    data: { track: a, album: i, playlist: r, durationTotal: l, durationLeft: n },
                                                                } = e;
                                                                return (0, D.wg)({
                                                                    type: t,
                                                                    data: {
                                                                        album: t === ee._.ALBUM && i ? (0, eu.s)({ album: i }) : void 0,
                                                                        playlist: t !== ee._.ALBUM && r ? (0, ey.b)({ playlist: r }) : void 0,
                                                                        track: (0, tg.v)(a),
                                                                        albumDuration: l,
                                                                        albumDurationLeft: n,
                                                                    },
                                                                });
                                                            })(i),
                                                    });
                                                })(i));
                                            break;
                                        case eL.t.SIMPLE_ALBUM_PROMO:
                                        case eL.t.ALBUM_PROMO:
                                            i && 'object' == typeof i && 'albumBanners' in i && (a.data = an(i));
                                            break;
                                        case eL.t.ARTIST_RECOMMENDATIONS_PROMO:
                                        case eL.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO:
                                            i && 'object' == typeof i && 'albumBanners' in i && (a.data = eC(i));
                                            break;
                                        case eL.t.COLLECTION_DOWNLOADED_TRACKS:
                                            i &&
                                                'object' == typeof i &&
                                                'tracks' in i &&
                                                (a.data = ((e) => {
                                                    let t = (null == e ? void 0 : e.tracks) || [],
                                                        a = t.slice(0, 8).map((e) => (0, tg.v)(e));
                                                    return (0, D.wg)({ items: a, rawTracks: t });
                                                })(i));
                                            break;
                                        case eL.t.HISTORY:
                                        case eL.t.SEARCH_HISTORY:
                                            i &&
                                                'object' == typeof i &&
                                                'items' in i &&
                                                Array.isArray(i.items) &&
                                                (a.data = ((e) => {
                                                    let t = e.items
                                                        .map((e) => {
                                                            switch (e.type) {
                                                                case eg._.ALBUM_ITEM:
                                                                    return ec(e.data.album, e.data.artists, e.data.trailer);
                                                                case eg._.ARTIST_ITEM:
                                                                    return ep(e.data.artist, e.data.trailer);
                                                                case eg._.TRACK_ITEM:
                                                                    return tI(e);
                                                                case eg._.LIKED_PLAYLIST_ITEM:
                                                                    return eb({
                                                                        playlist: e.data.playlist,
                                                                        likesCount: e.data.likesCount,
                                                                        trailer: e.data.trailer,
                                                                        tracksCount: e.data.trackCount,
                                                                    });
                                                                case eg._.WAVE_ITEM:
                                                                    let t;
                                                                    return (
                                                                        (t = e),
                                                                        (0, D.wg)({
                                                                            type: eg._.WAVE_ITEM,
                                                                            data: {
                                                                                cover: t.data.cover ? (0, tE.p)(t.data.cover) : void 0,
                                                                                vibe: (0, t3.e)(t.data.wave),
                                                                            },
                                                                        })
                                                                    );
                                                                case eg._.WAVE_AGENT_ITEM:
                                                                    return eS(e);
                                                                case eg._.NON_MUSIC_ALBUM_ITEM:
                                                                    return tK({
                                                                        album: e.data.album,
                                                                        likesCount: e.data.likesCount,
                                                                        bookmateOptionRequired: e.data.bookmateOptionRequired,
                                                                    });
                                                                case eg._.CLIP_ITEM:
                                                                case eg._.CLIP:
                                                                    return { type: e.type, data: tp({ clip: e.data.clip, artists: e.data.artists }) };
                                                                case eg._.QUERY_TO_VIBE_ITEM:
                                                                    let a;
                                                                    return (
                                                                        (a = e), (0, D.wg)({ type: eg._.QUERY_TO_VIBE_ITEM, data: (0, eE.l)(a.data.wave, a.data.agent) })
                                                                    );
                                                                default:
                                                                    return;
                                                            }
                                                        })
                                                        .filter((e) => e);
                                                    return (0, D.wg)({ items: t });
                                                })(i));
                                            break;
                                        case eL.t.Q2V_SUGGESTIONS:
                                            i &&
                                                'object' == typeof i &&
                                                'suggestionsRequestId' in i &&
                                                'string' == typeof i.suggestionsRequestId &&
                                                'items' in i &&
                                                Array.isArray(i.items) &&
                                                i.items.every((e) => !!(e && 'object' == typeof e && 'query' in e && 'string' == typeof e.query)) &&
                                                (a.data = ao(i));
                                            break;
                                        case eL.t.COLLECTION_KIDS:
                                            i &&
                                                'object' == typeof i &&
                                                'items' in i &&
                                                Array.isArray(i.items) &&
                                                (a.data = ((e) => {
                                                    let t = e.items.map((e) => {
                                                        switch (e.type) {
                                                            case eg._.TRACK_ITEM:
                                                                return tI(e);
                                                            case eg._.LIKED_PLAYLIST_ITEM:
                                                                return eb({
                                                                    playlist: e.data.playlist,
                                                                    likesCount: e.data.likesCount,
                                                                    trailer: e.data.trailer,
                                                                    tracksCount: e.data.trackCount,
                                                                });
                                                            case eg._.NON_MUSIC_ALBUM_ITEM:
                                                                return tK({
                                                                    album: e.data.album,
                                                                    likesCount: e.data.likesCount,
                                                                    bookmateOptionRequired: e.data.bookmateOptionRequired,
                                                                });
                                                        }
                                                    });
                                                    return (0, D.wg)({ items: t });
                                                })(i));
                                            break;
                                        case eL.t.ARTIST_CONCERTS:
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
                                                                  return { ...(0, td.h)(t, a) };
                                                              });
                                                    return (0, D.wg)({ items: a });
                                                })(i));
                                            break;
                                        case eL.t.ARTIST_POPULAR_TRACKS:
                                            i && 'object' == typeof i && 'tracks' in i && i.tracks && (a.data = (0, D.wg)({ items: i.tracks.map((e) => (0, tg.v)(e)) }));
                                            break;
                                        case eL.t.ARTIST_RELEASE:
                                            i &&
                                                'object' == typeof i &&
                                                'release' in i &&
                                                i.release &&
                                                (a.data = ((e) => {
                                                    let { album: t, artists: a, releaseDate: i, trailer: r } = e.release;
                                                    return { album: (0, eu.s)({ album: t, artists: a, trailer: r, releaseDate: i }), releaseDate: i };
                                                })(i));
                                            break;
                                        case eL.t.FAMILIAR_YOU:
                                            i &&
                                                'object' == typeof i &&
                                                (a.data = (0, D.wg)({
                                                    vibeTrackCount: null == (s = i.wave) ? void 0 : s.trackCount,
                                                    collectionTrackCount: null == (o = i.collection) ? void 0 : o.trackCount,
                                                    collectionAlbumCount: null == (d = i.collection) ? void 0 : d.albumCount,
                                                }));
                                            break;
                                        case eL.t.ARTIST_PICK:
                                            i &&
                                                'object' == typeof i &&
                                                'artists' in i &&
                                                i.artists &&
                                                'playlist' in i &&
                                                i.playlist &&
                                                (a.data = ((e) => {
                                                    let t = e.artists.map((e) => (0, em.a)({ artist: e }));
                                                    return (0, D.wg)({ playlist: (0, ey.b)({ playlist: e.playlist }), artists: t });
                                                })(i));
                                            break;
                                        case eL.t.ARTIST_UPCOMING_RELEASE:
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
                                                                { disclaimers: n } = (0, tu.f)(a);
                                                            return (0, D.wg)({
                                                                id: a.id,
                                                                title: a.title,
                                                                type: a.albumType,
                                                                coverUri: null == (t = a.cover) ? void 0 : t.uri,
                                                                isPresave: l,
                                                                releaseDate: r,
                                                                disclaimers: n,
                                                                artists: null == i ? void 0 : i.map((e) => (0, em.a)({ artist: e })),
                                                            });
                                                        })({ album: t, artists: a, releaseDate: i, isPresave: e.presaved }),
                                                    };
                                                })(i));
                                            break;
                                        case eL.t.CONCERT_PLACE:
                                            'object' == typeof i &&
                                                null !== i &&
                                                'map' in i &&
                                                (a.data = ((e) => {
                                                    let t = e.metroStations ? e.metroStations.map(tq) : null;
                                                    return (0, D.wg)({ place: e.place, city: e.city, address: e.address, metroStations: t, map: e.map });
                                                })(i));
                                            break;
                                        case eL.t.COLLECTION_WAVE_AGENT:
                                            i && 'object' == typeof i && 'wave' in i && 'agent' in i && (a.data = (0, D.wg)({ vibe: (0, eE.l)(i.wave, i.agent) }));
                                            break;
                                        case eL.t.COLLECTION_WAVE_ROOMS:
                                            i && Array.isArray(i) && (a.data = (0, D.wg)({ items: i.map(tA.Q) }));
                                            break;
                                        case eL.t.COLLECTION_WAVES:
                                            (0, av.G)(i) &&
                                                Array.isArray(i.tabs) &&
                                                i.tabs.every(
                                                    (e) =>
                                                        !!(0, av.G)(e) &&
                                                        'string' == typeof e.id &&
                                                        'string' == typeof e.title &&
                                                        (e.type === ab.A.ALL || e.type === ab.A.LIKED || e.type === ab.A.ROOMS) &&
                                                        Array.isArray(e.items),
                                                ) &&
                                                (a.data = ((e) => {
                                                    let t = {},
                                                        a = (e) => {
                                                            if (e.type === tN.H.WAVE_ROOM) {
                                                                let a = e.data.room;
                                                                return (t[a.id] || (t[a.id] = (0, tA.Q)(a)), { type: e.type, roomId: a.id });
                                                            }
                                                            return { type: e.type, vibe: (0, eE.l)(e.data.wave, e.data.agent) };
                                                        },
                                                        i = e.tabs.map((e) => ({ id: e.id, title: e.title, type: e.type, items: e.items.map(a) }));
                                                    return (0, D.wg)({ tabs: i, rooms: t });
                                                })(i));
                                            break;
                                        case eL.t.COLLECTION_ARTISTS_AND_TOP_WITH_ITEMS:
                                            i &&
                                                'object' == typeof i &&
                                                'artists' in i &&
                                                (a.data = ((e) => {
                                                    let t = e.artists.map((e) => {
                                                        let t = e.items
                                                            .map((e) => {
                                                                switch (e.type) {
                                                                    case eg._.MENU_ITEM:
                                                                        return tS(e);
                                                                    case eg._.WAVE_AGENT_ITEM:
                                                                        return eS(e);
                                                                    default:
                                                                        return;
                                                                }
                                                            })
                                                            .filter((e) => void 0 !== e);
                                                        return { artist: (0, em.a)({ artist: e.artist }), items: t };
                                                    });
                                                    return (0, D.wg)({ artists: t });
                                                })(i));
                                    }
                                    a.loadingState = eI.RESOLVE;
                                } catch (e) {
                                    (c.error(e),
                                        (0, D._n)(a) &&
                                            ((a.loadingState = eI.REJECT),
                                            e instanceof M.GX && (e.statusCode === M.X1.NOT_FOUND || e.statusCode === M.X1.BAD_REQUEST) && (a.isNotFound = !0)));
                                }
                            }),
                            getTabData: (0, D.L3)(function* (t) {
                                let { landingResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                try {
                                    var r;
                                    e.tabs.loadingState = V.G.PENDING;
                                    let i = yield a.getBlock({ source: t }),
                                        l = au(i) || [];
                                    (null == (r = e.tabs.data) ||
                                        r.forEach((e, t) => {
                                            let a = l.find((t) => t.title === e.meta.title);
                                            e.data = a || l[t];
                                        }),
                                        (e.tabs.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), (e.loadingState = V.G.REJECT));
                                }
                            }),
                            async prefetchBlocks(a) {
                                var i, r, l;
                                let n = null != a ? a : 0,
                                    s = [];
                                ((null == (i = e.meta) ? void 0 : i.source) && s.push(t.getTabData(e.meta.source)),
                                    null == (r = e.upperBlocks) ||
                                        r.forEach((e) => {
                                            n > 0 && ((0, tM.v)(e.meta) || tn(e.type)) && (n--, s.push(t.getBlock(e)));
                                        }),
                                    null == (l = e.tabs.data) ||
                                        l.forEach((e) => {
                                            e.blocks.slice(0, n).forEach((e) => {
                                                ((0, tM.v)(e.meta) || tn(e.type)) && s.push(t.getBlock(e));
                                            });
                                        }),
                                    s.length > 0 && (await Promise.allSettled(s)));
                            },
                            getSkeleton: (0, D.L3)(function* (a, i) {
                                let { landingResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let l = yield r.getSkeleton(a),
                                            n = tJ(null == l ? void 0 : l.blocks);
                                        (n &&
                                            ((e.id = l.id),
                                            (e.title = l.title),
                                            (e.meta = (0, D.wg)(n.meta)),
                                            (e.upperBlocks = (0, D.wg)(n.upperBlocks)),
                                            (e.tabs.data = (0, D.wg)(n.tabs.data)),
                                            yield t.prefetchBlocks(null == i ? void 0 : i.preloadBlocksCount)),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (l.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            getArtistSkeleton: (0, D.L3)(function* (a, i) {
                                let { artistsResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let l = yield r.getSkeleton(a),
                                            n = tJ(null == l ? void 0 : l.blocks);
                                        (n &&
                                            ((e.id = l.id),
                                            (e.title = l.title),
                                            (e.meta = (0, D.wg)(n.meta)),
                                            (e.upperBlocks = (0, D.wg)(n.upperBlocks)),
                                            void 0 !== n.tabs && (e.tabs.data = (0, D.wg)(n.tabs.data)),
                                            yield t.prefetchBlocks(null == i ? void 0 : i.preloadBlocksCount)),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (l.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            getConcertSkeleton: (0, D.L3)(function* (a, i) {
                                let { concertsResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let l = yield r.getSkeleton(a),
                                            n = tJ(null == l ? void 0 : l.blocks);
                                        (n &&
                                            ((e.id = l.id),
                                            (e.title = l.title),
                                            (e.meta = (0, D.wg)(n.meta)),
                                            (e.upperBlocks = (0, D.wg)(n.upperBlocks)),
                                            void 0 !== n.tabs && (e.tabs.data = (0, D.wg)(n.tabs.data)),
                                            yield t.prefetchBlocks(null == i ? void 0 : i.preloadBlocksCount)),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (l.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            reset() {
                                ((e.loadingState = V.G.IDLE), (e.meta = null), e.tabs.reset(), (e.upperBlocks = null));
                            },
                        };
                        return t;
                    }),
                rz = D.gK.model('ArtistBrandedButton', { title: D.gK.maybeNull(D.gK.string), url: D.gK.maybeNull(D.gK.string) }),
                rQ = D.gK
                    .model('ArtistMeta', {
                        artist: eO.P,
                        donationUrl: D.gK.maybe(D.gK.string),
                        lastMonthListeners: D.gK.maybe(D.gK.number),
                        brandedButton: D.gK.maybe(rz),
                        covers: D.gK.maybeNull(D.gK.array(D.gK.string)),
                    })
                    .views((e) => ({
                        get hasCovers() {
                            var t;
                            return !!(null == (t = e.covers) ? void 0 : t.length);
                        },
                    }));
            var rZ = a(84403);
            let r0 = /^https:\/\/tips\.yandex\.ru\//,
                r1 = (e) => r0.test(null != e ? e : '');
            var r3 = a(27506),
                r2 = a(52440),
                r4 = a(87128);
            let r5 = D.gK
                    .compose(
                        D.gK.model('ArtistAlbumsPage', {
                            pagesLoader: (0, r2.I)(e_.J),
                            variant: D.gK.maybeNull(D.gK.enumeration(Object.values(r4.h))),
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                        }),
                        O.p,
                    )
                    .views((e) => ({
                        get isNotFound() {
                            var t, a;
                            let i = e.pagesLoader.isSomePageResolved && (null != (a = null == (t = e.pagesLoader.items) ? void 0 : t.length) ? a : 0) === 0,
                                r = e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST;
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
                        getData: (0, D.L3)(function* (t) {
                            let { artistId: a, page: i = 0, pageSize: r = 20, sort: l, preloadedAlbums: n } = t,
                                { artistsResource: s, modelActionsLogger: o } = (0, D._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, V.G.PENDING);
                                    let t = { artistId: a, page: i, pageSize: r, sort: { sortBy: null == l ? void 0 : l.sortBy } },
                                        o = n;
                                    if (!o)
                                        switch (e.variant) {
                                            case r4.h.COMPILATIONS:
                                                o = yield s.getAlsoAlbums(t);
                                                break;
                                            case r4.h.DISCOGRAPHY:
                                                o = yield s.getDiscographyAlbums(t);
                                                break;
                                            default:
                                                o = yield s.getDirectAlbums(t);
                                        }
                                    let d = o.albums.map(e2.p);
                                    e.pagesLoader.setItems(d, { page: i, pager: { page: i, perPage: r, total: o.pager.total } });
                                } catch (t) {
                                    (o.error(t),
                                        t instanceof M.GX &&
                                            (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = M.X1.NOT_FOUND),
                                        e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            ((e.variant = null), (e.errorStatusCode = null), e.pagesLoader.reset());
                        },
                    })),
                r7 = D.gK
                    .model('ArtistClipsPage', { pagesLoader: (0, r2.I)(aD), errorStatusCode: D.gK.maybeNull(D.gK.number) })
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
                            return this.isRejected && e.errorStatusCode === M.X1.NOT_FOUND;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* (t) {
                            let { artistId: a, page: i = 0, pageSize: r = 20, preloadedClips: l } = t,
                                { artistsResource: n, modelActionsLogger: s } = (0, D._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, V.G.PENDING);
                                    let t = l;
                                    t || (t = yield n.getClips({ artistId: a, page: i, pageSize: r }));
                                    let s = t.items.map((e) => tp({ clip: e.data.clip, artists: e.data.artists }));
                                    e.pagesLoader.setItems(s, { page: i, pager: t.pager });
                                } catch (t) {
                                    (s.error(t),
                                        e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: i }),
                                        t instanceof M.GX &&
                                            (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = M.X1.NOT_FOUND));
                                }
                        }),
                        reset() {
                            (e.pagesLoader.reset(), (e.errorStatusCode = null));
                        },
                    }));
            var r6 = a(19815),
                r8 = a(58400),
                r9 = a(47255);
            let le = (e) => {
                    var t, a, i, r, l;
                    return (0, D.wg)({
                        id: e.id,
                        dataSessionId: null != (r = e['data-session-id']) ? r : '',
                        datetime: e.datetime && (0, r8.A)(e.datetime),
                        city: e.city,
                        place: e.place,
                        contentRating: e.contentRating,
                        price: (0, r9.J)(e.minPrice),
                        cashbackTitle: null == (t = e.cashback) ? void 0 : t.title,
                        cashbackValuePercent: null == (a = e.cashback) ? void 0 : a.valuePercent,
                        title: e.concertTitle,
                        eventKind: null != (l = null == (i = e.eventInfo) ? void 0 : i.type) ? l : r6.Z.UNSPECIFIED,
                    });
                },
                lt = D.gK
                    .compose(
                        D.gK.model('ArtistConcertsPage', {
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            concerts: D.gK.maybeNull(D.gK.array(aK.a)),
                            artistTitle: D.gK.maybeNull(D.gK.string),
                        }),
                        O.p,
                        el.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                        },
                        get isNotFound() {
                            var t;
                            let a = e.isResolved && (null == (t = e.concerts) ? void 0 : t.length) === 0,
                                i = e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST;
                            return (e.isRejected && i) || a;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* (t) {
                            let { artistId: a, preloadedConcerts: i } = t,
                                { artistsResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let t = null == i ? void 0 : i.concerts,
                                        l = null == i ? void 0 : i.artistTitle;
                                    if (!t) {
                                        let i = (0, P.M)(e).concerts.concertsLocationForRequest,
                                            n = yield r.getConcerts({ artistId: a, locations: i });
                                        ((t = n.concerts), (l = n.artistTitle));
                                    }
                                    ((e.concerts = (0, D.wg)(t.map(le))), (e.artistTitle = null != l ? l : null), (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (l.error(t),
                                        t instanceof M.GX &&
                                            (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = M.X1.NOT_FOUND),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE), (e.errorStatusCode = null), (e.artistTitle = null), e.destroyItems([e.concerts]));
                        },
                    }));
            var la = a(40512);
            let li = (e) => (0, D.wg)({ ...(0, eu.s)({ album: e, artists: e.artists }), version: e.version }),
                lr = D.gK
                    .compose(
                        D.gK.model('ArtistFamiliarPage', {
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            vibeTracks: D.gK.maybeNull(D.gK.array(er.v)),
                            collectionTracks: D.gK.maybeNull(D.gK.array(er.v)),
                            collectionAlbums: D.gK.maybeNull(D.gK.array(e_.J)),
                        }),
                        O.p,
                        el.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST;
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
                                var n;
                                return Number(null == (n = e.vibeTracks) ? void 0 : n.length) > 0;
                            },
                            get collectionEntitiesData() {
                                var s, o;
                                return null != (o = null == (s = e.collectionTracks) ? void 0 : s.map(la.$)) ? o : [];
                            },
                            get vibeEntitiesData() {
                                var d, g;
                                return null != (g = null == (d = e.vibeTracks) ? void 0 : d.map(la.$)) ? g : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, D.L3)(function* (t) {
                            let { artistId: a, preloadedFamiliar: i } = t,
                                { artistsResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    var n, s, o, d, g, u;
                                    e.loadingState = V.G.PENDING;
                                    let t = i;
                                    (t || (t = yield r.getFamiliarYou({ artistId: a, waveTracksLimit: 100, collectionTracksLimit: 100, collectionAlbumsLimit: 20 })),
                                        (e.vibeTracks = (0, D.wg)(null == (s = t.wave) || null == (n = s.tracks) ? void 0 : n.map((e) => (0, tg.v)(e)))),
                                        (e.collectionTracks = (0, D.wg)(null == (d = t.collection) || null == (o = d.tracks) ? void 0 : o.map((e) => (0, tg.v)(e)))),
                                        (e.collectionAlbums = (0, D.wg)(null == (u = t.collection) || null == (g = u.albums) ? void 0 : g.map(li))),
                                        (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (l.error(t),
                                        t instanceof M.GX &&
                                            (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = M.X1.NOT_FOUND),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE), (e.errorStatusCode = null), e.destroyItems([e.vibeTracks, e.collectionTracks]));
                        },
                    }));
            var ll = a(98138);
            let ln = D.gK
                    .compose(
                        D.gK.model('ArtistSimilarArtistsPage', { errorStatusCode: D.gK.maybeNull(D.gK.number), similarArtists: D.gK.maybeNull(D.gK.array(eO.P)) }),
                        O.p,
                        el.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                        },
                        get isNotFound() {
                            var t;
                            let a = e.isResolved && (null == (t = e.similarArtists) ? void 0 : t.length) === 0,
                                i = e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST;
                            return (e.isRejected && i) || a;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* (t) {
                            let { artistId: a, preloadedSimilarArtists: i } = t,
                                { artistsResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            try {
                                e.loadingState = V.G.PENDING;
                                let t = i;
                                (t || (t = yield r.getSimilarArtists({ artistId: a })),
                                    (e.similarArtists = (0, D.wg)(t.similarArtists.map(ll.d))),
                                    e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                            } catch (t) {
                                (l.error(t),
                                    t instanceof M.GX && (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) && (e.errorStatusCode = M.X1.NOT_FOUND),
                                    e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                            }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE), (e.errorStatusCode = null), e.destroyItems([e.similarArtists]));
                        },
                    })),
                ls = D.gK.model('CommonSubPage', { artistName: D.gK.maybeNull(D.gK.string) }),
                lo = D.gK
                    .compose(
                        D.gK.model('FullTracksList', {
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            ids: D.gK.maybeNull(D.gK.array(D.gK.string)),
                            tracks: D.gK.optional(D.gK.map(er.v), {}),
                        }),
                        O.p,
                        el.X,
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
                                i = e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST;
                            return (e.isRejected && i) || a;
                        },
                    }))
                    .actions((e) => ({
                        getTracksIds: (0, D.L3)(function* (t) {
                            let { artistId: a } = t,
                                { artistsResource: i, modelActionsLogger: r } = (0, D._$)(e);
                            try {
                                e.loadingState = V.G.PENDING;
                                let t = yield i.getArtistTrackIds({ artistId: a }),
                                    { sonataState: r } = (0, P.M)(e);
                                (r.setUnloadedEntitiesData(t.map((e) => (0, e3.l)(e))),
                                    (e.ids = (0, D.wg)(t)),
                                    e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                            } catch (t) {
                                (r.error(t),
                                    t instanceof M.GX && (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) && (e.errorStatusCode = M.X1.NOT_FOUND),
                                    e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                            }
                        }),
                        getTracks: (0, D.L3)(function* (t) {
                            let { trackIds: a } = t,
                                { tracksResource: i, modelActionsLogger: r } = (0, D._$)(e);
                            try {
                                let t = yield i.getTracksMeta({ trackIds: a, withProgress: !0 });
                                e.tracks.merge(t.reduce((e, t) => ((e[t.id] = (0, tg.v)(t)), e), {}));
                            } catch (e) {
                                r.error(e);
                            }
                        }),
                        reset() {
                            let { sonataState: t } = (0, P.M)(e);
                            (t.resetUnloadedEntitiesData(), (e.loadingState = V.G.IDLE), e.destroyItems([e.tracks, e.ids]));
                        },
                    }));
            var ld = a(55025);
            let lg = D.gK.compose(D.gK.model('OfflineArtistTrackIds', { ids: D.gK.maybeNull(D.gK.array(D.gK.string)) }), el.X, O.p).actions((e) => ({
                    getIds: (0, D.L3)(function* (t, a) {
                        let { modelActionsLogger: i } = (0, D._$)(e);
                        if (e.loadingState !== V.G.PENDING)
                            try {
                                e.loadingState = V.G.PENDING;
                                let i = yield a.getArtistTrackIdsByUser(t);
                                ((e.ids = (0, D.wg)(i)), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                            } catch (t) {
                                (i.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                            }
                    }),
                    reset() {
                        ((e.loadingState = V.G.IDLE), e.destroyItems([e.ids]));
                    },
                })),
                lu = D.gK
                    .compose(D.gK.model('OfflineArtist', { id: D.gK.maybeNull(D.gK.string), meta: D.gK.maybeNull(rQ), trackIds: lg, downloadedTracks: ld.b }), el.X, O.p)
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
                        getArtist: (0, D.L3)(function* (t, a) {
                            let { modelActionsLogger: i } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING) {
                                e.id = t;
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let i = yield a.getArtist(t);
                                    (i && (e.meta = (0, D.wg)({ artist: (0, ll.d)(i) })), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                            }
                        }),
                        reset() {
                            ((e.id = null), (e.loadingState = V.G.IDLE), e.trackIds.reset(), e.downloadedTracks.reset(), e.destroyItems([e.meta]));
                        },
                    })),
                lc = D.gK
                    .compose(
                        D.gK.model('ArtistPage', {
                            id: D.gK.maybeNull(D.gK.string),
                            meta: D.gK.maybeNull(rQ),
                            landing: rH,
                            deprecationTargetArtistId: D.gK.maybeNull(D.gK.number),
                            albumsSubpage: r5,
                            fullTracksListSubpage: lo,
                            concertsSubpage: lt,
                            similarArtistsSubPage: ln,
                            clipsSubpage: r7,
                            familiarSubpage: lr,
                            commonSubPage: ls,
                            offlineArtist: lu,
                            infoLoadingState: el.X,
                            infoErrorStatusCode: D.gK.maybeNull(D.gK.number),
                        }),
                        O.p,
                    )
                    .views((e) => {
                        let t = {
                            get isInfoNotFound() {
                                return e.infoLoadingState.isRejected && (e.infoErrorStatusCode === M.X1.NOT_FOUND || e.infoErrorStatusCode === M.X1.BAD_REQUEST);
                            },
                            get isInfoSomethingWentWrong() {
                                return e.infoLoadingState.isRejected && !t.isInfoNotFound;
                            },
                            get selfLink() {
                                if (!e.id) return '';
                                let { href: t } = (0, ew.u)('/artist/:artistId', { params: { artistId: e.id } });
                                return t;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getInfo: (0, D.L3)(function* (t) {
                            let { artistId: a, preloadedArtist: i } = t,
                                { artistsResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            if (((e.id = a), e.infoLoadingState.loadingState !== V.G.PENDING))
                                try {
                                    var n, s, o, d, g, u, c;
                                    let t;
                                    e.infoLoadingState.loadingState = V.G.PENDING;
                                    let l = i;
                                    l || (l = yield r.getInfo({ artistId: a }));
                                    let { artist: m, deprecation: p } = l;
                                    if (null == p ? void 0 : p.targetArtistId) {
                                        e.deprecationTargetArtistId = p.targetArtistId;
                                        return;
                                    }
                                    ((e.commonSubPage.artistName = m.name),
                                        (e.meta = (0, D.wg)(
                                            ((o = l),
                                            (0, D.wg)({
                                                artist: (0, em.a)({ artist: o.artist, trailer: o.trailer, isComposer: o.artistType === rZ.o.COMPOSER }),
                                                donationUrl: r1(null == (d = o.donation) ? void 0 : d.tipUrl) ? (null == (g = o.donation) ? void 0 : g.tipUrl) : void 0,
                                                lastMonthListeners: null == (u = o.stats) ? void 0 : u.lastMonthListeners,
                                                brandedButton: o.brandedButton ? ((t = o.brandedButton), (0, D.wg)({ title: t.title, url: t.action.weblink })) : void 0,
                                                covers:
                                                    null == (c = o.covers)
                                                        ? void 0
                                                        : c.map((e) => {
                                                              var t;
                                                              return null != (t = e.uri) ? t : '';
                                                          }),
                                            })),
                                        )),
                                        (null == (s = e.meta) || null == (n = s.artist) ? void 0 : n.resolveAllDisclaimers) &&
                                            (yield e.meta.artist.resolveAllDisclaimers()),
                                        e.infoLoadingState.loadingState !== V.G.IDLE && (e.infoLoadingState.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (l.error(t),
                                        t instanceof M.GX && (e.infoErrorStatusCode = t.statusCode),
                                        e.infoLoadingState.loadingState !== V.G.IDLE && (e.infoLoadingState.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.infoLoadingState.loadingState = V.G.IDLE),
                                e.landing.reset(),
                                (e.id = null),
                                (e.deprecationTargetArtistId = null),
                                e.destroyItems([e.meta]));
                        },
                    }));
            var lm = a(31661),
                lp = a(15656);
            let ly = (e) => !!e && (e === lp.x.ASC || e === lp.x.DESC);
            var lb = a(7364);
            let lv = D.gK.compose(D.gK.model('UpcomingAlbums', { items: D.gK.maybeNull(D.gK.array(tO)) }), O.p, el.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = V.G.IDLE), e.destroyItems([e.items]));
                    },
                })),
                lE = D.gK
                    .compose(D.gK.model('CollectionAlbumsPage', { sort: D.gK.maybeNull(lb.w), pagesLoader: (0, r2.I)(e_.J), upcomingAlbums: lv }), O.p)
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
                        getData: (0, D.L3)(function* (t) {
                            let { userId: a, page: i = 0, pageSize: r = 20, sortBy: l, sortOrder: n, metaType: s } = t,
                                { usersResource: o, modelActionsLogger: d } = (0, D._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i)) {
                                ((e.sort = null), (0, lm.W)(l) && ly(n) && (e.sort = (0, D.wg)({ sortBy: l, sortOrder: n })));
                                try {
                                    var g, u;
                                    e.pagesLoader.setPageState(i, V.G.PENDING);
                                    let t = yield o.getLikedAlbums({ userId: a, page: i, pageSize: r, sortBy: l, sortOrder: n, metaType: s }),
                                        d =
                                            null !=
                                            (u =
                                                null == (g = t.albums)
                                                    ? void 0
                                                    : g.map((e) => {
                                                          let { album: t } = e;
                                                          return (0, e2.p)(t);
                                                      }))
                                                ? u
                                                : [];
                                    e.pagesLoader.setItems(d, { page: i, pager: { page: i, perPage: r, total: t.pager.total } });
                                } catch (t) {
                                    (d.error(t), e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: i }));
                                }
                            }
                        }),
                        getPresaves: (0, D.L3)(function* (t) {
                            let { userId: a } = t,
                                { usersResource: i, modelActionsLogger: r } = (0, D._$)(e);
                            if (!e.upcomingAlbums.isLoading)
                                try {
                                    var l;
                                    e.upcomingAlbums.loadingState = V.G.PENDING;
                                    let t = yield i.getPresaves({ userId: a, includeReleased: !1, includeUpcoming: !0 });
                                    ((e.upcomingAlbums.items = (0, D.wg)(null == (l = t.upcomingAlbums) ? void 0 : l.map(tb))),
                                        e.upcomingAlbumsLoadingState !== V.G.IDLE && (e.upcomingAlbums.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t), e.upcomingAlbums.isNeededToLoad || (e.upcomingAlbums.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            (e.pagesLoader.reset(), e.upcomingAlbums.reset(), e.destroyItems([e.sort]));
                        },
                    })),
                lS = D.gK.compose(D.gK.model('TopArtists', { items: D.gK.array(ii) }), O.p, el.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = V.G.IDLE), e.destroyItems([e.items]));
                    },
                })),
                lK = D.gK
                    .compose(D.gK.model('CollectionArtistsPage', { sort: D.gK.maybeNull(lb.w), pagesLoader: (0, r2.I)(eO.P), topArtists: lS }), O.p)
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
                        getDataTopArtists: (0, D.L3)(function* () {
                            let { personalResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            try {
                                var i, r;
                                e.topArtists.loadingState = V.G.PENDING;
                                let a = yield t.getTopArtists();
                                ((e.topArtists.items = (0, D.wg)(
                                    null !=
                                        (r =
                                            null == (i = a.artists)
                                                ? void 0
                                                : i.map((e) =>
                                                      ((e) => {
                                                          let t = (0, em.a)({ artist: e.artist }),
                                                              a = (0, th.w)(e.top);
                                                          return (0, D.wg)({ artist: t, listenTimeSeconds: e.listenTimeSeconds, top: a });
                                                      })(e),
                                                  ))
                                        ? r
                                        : [],
                                )),
                                    (e.topArtists.loadingState = V.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.topArtists.loadingState = V.G.REJECT));
                            }
                        }),
                        getData: (0, D.L3)(function* (t) {
                            let { userId: a, page: i = 0, pageSize: r = 20, sortBy: l, sortOrder: n } = t,
                                { usersResource: s, modelActionsLogger: o } = (0, D._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i)) {
                                ((e.sort = null), (0, lm.W)(l) && ly(n) && (e.sort = (0, D.wg)({ sortBy: l, sortOrder: n })));
                                try {
                                    var d, g;
                                    e.pagesLoader.setPageState(i, V.G.PENDING);
                                    let t = yield s.getLikedArtists({ userId: a, page: i, pageSize: r, sortBy: l, sortOrder: n }),
                                        o = null != (g = null == (d = t.artists) ? void 0 : d.map(ll.d)) ? g : [];
                                    e.pagesLoader.setItems(o, { page: i, pager: { page: i, perPage: r, total: t.pager.total } });
                                } catch (t) {
                                    (o.error(t), e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: i }));
                                }
                            }
                        }),
                        reset() {
                            (e.topArtists.reset(), e.pagesLoader.reset(), (e.sort = null));
                        },
                    })),
                lI = (e) => {
                    var t;
                    let a = null == (t = e.artists) ? void 0 : t.map((e) => (0, em.a)({ artist: e }));
                    return (0, D.wg)({
                        ...((e) => {
                            let { available: t, disclaimers: a } = (0, tu.f)(e);
                            return (0, D.wg)({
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
            var lL = a(66911),
                lT = a(23341);
            let lh = D.gK
                    .compose(D.gK.model('CollectionClipsPageWillLike', { clips: D.gK.maybeNull(D.gK.array(aD)) }), el.X, O.p)
                    .views((e) => ({
                        get isShimmerVisible() {
                            return e.isLoading || e.isRejected;
                        },
                        get isEmpty() {
                            var t;
                            return e.isResolved && (!e.clips || (null == (t = e.clips) ? void 0 : t.length) === 0);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* () {
                            let { clipsResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            try {
                                e.loadingState = V.G.PENDING;
                                let a = yield t.getClipsWillLike({ page: 0, pageSize: 50 });
                                (a.clips && (e.clips = (0, D.wg)(a.clips.map(lI))), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                            }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE), e.destroyItems([e.clips]));
                        },
                    })),
                lN = D.gK
                    .compose(
                        D.gK.model('CollectionClipsPage', {
                            items: D.gK.array(D.gK.maybeNull(aD)),
                            pager: D.gK.maybeNull(lT.j),
                            alreadyRequestedPages: D.gK.map(D.gK.number),
                            pendingPages: D.gK.map(D.gK.number),
                            clipsWillLike: lh,
                        }),
                        el.X,
                        O.p,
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
                            e.items = (0, D.wg)(Array.from({ length: 20 }, () => null));
                        },
                        getData: (0, D.L3)(function* (t) {
                            var a;
                            let { userId: i, page: r = 0, pageSize: l = 20 } = t,
                                { usersResource: n, modelActionsLogger: s } = (0, D._$)(e);
                            if (
                                !(
                                    (e.pager && e.items.length >= (null == (a = e.pager) ? void 0 : a.total)) ||
                                    (e.loadingState === V.G.PENDING && e.pendingPages.has(r.toString()))
                                ) &&
                                !e.alreadyRequestedPages.has(r.toString())
                            ) {
                                'number' == typeof r && e.alreadyRequestedPages.set(r.toString(), r);
                                try {
                                    ((e.loadingState = V.G.PENDING), e.pendingPages.set(r.toString(), r));
                                    let t = yield n.getLikedClips({ userId: i, page: r, pageSize: l }),
                                        a = { page: r, perPage: l, total: t.pager.total };
                                    if (t.clips) {
                                        let i = t.clips.map(lI);
                                        ((0, lL.I)({ items: e.items, mappedRawItems: i, page: r, pageSize: l }), (e.items = (0, D.wg)(e.items.slice(0, a.total))));
                                    }
                                    ((e.pager = (0, D.wg)(a)), (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (s.error(t), (e.loadingState = V.G.REJECT));
                                } finally {
                                    e.pendingPages.delete(r.toString());
                                }
                            }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE),
                                (e.pager = null),
                                e.alreadyRequestedPages.clear(),
                                e.pendingPages.clear(),
                                e.destroyItems([e.items]),
                                e.clipsWillLike.reset());
                        },
                    })),
                lA = D.gK
                    .compose(
                        D.gK.model('CollectionNonMusicPage', {
                            items: D.gK.array(D.gK.maybeNull(e_.J)),
                            pager: D.gK.maybeNull(lT.j),
                            alreadyRequestedPages: D.gK.map(D.gK.number),
                            pendingPages: D.gK.map(D.gK.number),
                            requestsCount: D.gK.maybeNull(D.gK.number),
                        }),
                        el.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || (e.loadingState === V.G.PENDING && 0 === e.items.length);
                        },
                        get isEmptyItems() {
                            var t;
                            return !!(!(null == (t = e.items) ? void 0 : t.length) && e.requestsCount);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* (t) {
                            let { userId: a, page: i = 0, pageSize: r = 20, metaType: l } = t,
                                { usersResource: n, modelActionsLogger: s } = (0, D._$)(e);
                            if (!(e.loadingState === V.G.PENDING && e.pendingPages.has(''.concat(i))) && !e.alreadyRequestedPages.has(''.concat(i))) {
                                'number' == typeof i && e.alreadyRequestedPages.set(''.concat(i), i);
                                try {
                                    var o, d, g;
                                    ((e.loadingState = V.G.PENDING), e.pendingPages.set(''.concat(i), i));
                                    let t = yield n.getLikedAlbums({ userId: a, page: i, pageSize: r, metaType: l }),
                                        s = { page: i, perPage: r, total: t.pager.total };
                                    0 === e.items.length && (e.items = (0, D.wg)(Array.from({ length: s.total }, () => null)));
                                    let u =
                                        null !=
                                        (d =
                                            null == (o = t.albums)
                                                ? void 0
                                                : o.map((e) => {
                                                      let { album: t } = e;
                                                      return (0, e2.p)(t);
                                                  }))
                                            ? d
                                            : [];
                                    ((0, lL.I)({ items: e.items, mappedRawItems: u, page: i, pageSize: r }),
                                        (e.pager = (0, D.wg)(s)),
                                        (e.requestsCount = (null != (g = e.requestsCount) ? g : 0) + 1),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (s.error(t), (e.loadingState = V.G.REJECT));
                                } finally {
                                    e.pendingPages.delete(''.concat(i));
                                }
                            }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE),
                                (e.items = (0, D.wg)([])),
                                e.pendingPages.clear(),
                                (e.pager = null),
                                e.alreadyRequestedPages.clear(),
                                (e.requestsCount = 0));
                        },
                    }));
            var lf = a(2215);
            let lC = (e) => ({ id: e.id, albumId: e.albumId, timestamp: e.timestamp }),
                lR = (e) => {
                    var t, a;
                    return (0, D.wg)({ ...(0, tL.j)(e), tracks: null != (a = null == e || null == (t = e.tracks) ? void 0 : t.map(lC)) ? a : [] });
                };
            var lk = a(83176),
                lD = a(81423);
            let lP = (e, t, a, i) => {
                    if (a === i) return;
                    let r = e.findIndex((e) => (null == e ? void 0 : e.key) === a),
                        l = e.findIndex((e) => (null == e ? void 0 : e.key) === i);
                    if (r < 0 || l < 0 || r >= t.length || l >= t.length) return;
                    let n = e[r],
                        s = e[l];
                    if (n && s && !n.isFavouritePlaylist && !s.isFavouritePlaylist && !n.generatedPlaylistType && !s.generatedPlaylistType) return { from: r, to: l };
                },
                l_ = (e, t) => e.length === t.length && e.every((e, a) => e === t[a]),
                lO = D.gK
                    .model('CollectionPlaylistsCreatedPage', {
                        sort: D.gK.maybeNull(lb.w),
                        pagesLoader: (0, r2.I)(lk.Z),
                        kinds: D.gK.array(D.gK.number),
                        isPlaylistMovePending: D.gK.optional(D.gK.boolean, !1),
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
                            let { experiments: t } = (0, P.M)(e);
                            return t.checkExperiment(_.z.WebNextCollectionPlaylistsDnD, 'on');
                        },
                        get items() {
                            var t;
                            return null != (t = e.pagesLoader.items) ? t : [];
                        },
                    }))
                    .actions((e) => {
                        let t = (0, D.L3)(function* (t, a) {
                                let { userId: i, page: r = 0, pageSize: l = lD.d, withLikesCount: n } = t,
                                    { usersResource: s, modelActionsLogger: o } = (0, D._$)(e);
                                try {
                                    if ((e.pagesLoader.setPageState(r, V.G.PENDING), 0 === e.kinds.length)) {
                                        let t = yield* (0, D.HN)(s.getPlaylistsKinds({ userId: i, addPlaylistWithLikes: !0 }));
                                        if (a !== e.loadGeneration) return;
                                        e.kinds = (0, D.wg)(t);
                                    }
                                    let t = r * l,
                                        o = e.kinds.slice(t, t + l),
                                        d = yield* (0, D.HN)(s.getPlaylistsByKinds({ userId: i, kinds: o, withLikesCount: n, withTracks: !0 }));
                                    if (a !== e.loadGeneration) return;
                                    let g = d.map(lR);
                                    e.pagesLoader.setItems(g, { page: r, pager: { page: r, perPage: l, total: e.kinds.length } });
                                } catch (t) {
                                    if (a !== e.loadGeneration) return;
                                    (o.error(t), e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: r }));
                                }
                            }),
                            a = (a) => {
                                let { page: i = 0, pageSize: r = lD.d, ...l } = a,
                                    n = e.pageRequests.get(i);
                                if (n) return n;
                                if (!e.pagesLoader.isPageNeedToLoad(i) || (e.isPlaylistMovePending && 0 === e.kinds.length)) return Promise.resolve();
                                let s = t({ ...l, page: i, pageSize: r }, e.loadGeneration);
                                e.pageRequests.set(i, s);
                                let o = () => {
                                    e.pageRequests.get(i) === s && e.pageRequests.delete(i);
                                };
                                return (s.then(o, o), s);
                            },
                            i = (t, a) => {
                                if (!e.pagesLoader.items) return [];
                                let i = new Set(),
                                    r = Math.min(t, a),
                                    l = Math.max(t, a);
                                for (let t = r; t <= l; t++) e.pagesLoader.items[t] || i.add(Math.floor(t / lD.d));
                                return Array.from(i);
                            },
                            r = (0, D.L3)(function* (t, i, r) {
                                for (let n = 0; n < i.length; n += 2) {
                                    let s = i.slice(n, n + 2);
                                    for (let t of s) {
                                        var l;
                                        (null == (l = e.pagesLoader.pageStates) ? void 0 : l[t]) === V.G.REJECT && e.pagesLoader.setPageState(t, V.G.IDLE);
                                    }
                                    if ((yield Promise.all(s.map((e) => a({ userId: t, page: e, pageSize: lD.d }))), r !== e.loadGeneration || !e.isDragAndDropEnabled))
                                        return;
                                }
                                return !0;
                            }),
                            l = () => {
                                ((e.loadGeneration += 1), e.pageRequests.clear(), (e.sort = null), e.pagesLoader.reset(), (e.kinds = (0, D.wg)([])));
                            },
                            n = (0, D.L3)(function* (t, a, i, r, n, s) {
                                let { usersResource: o, modelActionsLogger: d } = (0, D._$)(e);
                                try {
                                    let d = yield* (0, D.HN)(o.getPlaylistsKinds({ userId: t, addPlaylistWithLikes: !0 }));
                                    if (s !== e.loadGeneration) return;
                                    if (!e.isDragAndDropEnabled) return void l();
                                    let g = ((e) => {
                                        let { currentKinds: t, optimisticKinds: a, originalKinds: i, serverKinds: r } = e,
                                            l = l_(t, a);
                                        return l && l_(r, a) ? 'keep-optimistic' : l && l_(r, i) ? 'rollback' : 'reset';
                                    })({ currentKinds: e.kinds, optimisticKinds: n, originalKinds: r, serverKinds: d });
                                    if ('keep-optimistic' === g) return r3.F.OK;
                                    if (
                                        'rollback' === g &&
                                        ((t, a, i) => {
                                            if (!e.pagesLoader.items) return !1;
                                            let r = e.pagesLoader.items.findIndex((e) => (null == e ? void 0 : e.key) === t),
                                                l = e.pagesLoader.items[r],
                                                n = e.kinds[r];
                                            if (r < 0 || !l || 'number' != typeof n || i[a] !== n) return !1;
                                            let s = (0, D.Yo)(l);
                                            return (
                                                e.pagesLoader.items.splice(a, 0, s),
                                                e.kinds.splice(r, 1),
                                                e.kinds.splice(a, 0, n),
                                                e.kinds.length === i.length && e.kinds.every((e, t) => e === i[t])
                                            );
                                        })(a, i, r)
                                    )
                                        return r3.F.ERROR;
                                } catch (t) {
                                    if (s !== e.loadGeneration) return;
                                    d.error(t);
                                }
                                return (l(), r3.F.ERROR);
                            }),
                            s = (0, D.L3)(function* (t, a) {
                                if (!e.isDragAndDropEnabled || e.isPlaylistMovePending || !e.pagesLoader.items) return;
                                let s = lP(e.pagesLoader.items, e.kinds, t, a);
                                if (!s) return;
                                let o = e.pagesLoader.items[s.from];
                                if (!o) return;
                                e.isPlaylistMovePending = !0;
                                let { usersResource: d, modelActionsLogger: g } = (0, D._$)(e),
                                    u = e.loadGeneration;
                                try {
                                    let c = i(s.from, s.to);
                                    if (c.length > 0) {
                                        let t;
                                        try {
                                            t = yield* (0, D.HN)(r(o.uid, c, u));
                                        } catch (t) {
                                            if (u !== e.loadGeneration) return;
                                            return (g.error(t), r3.F.ERROR);
                                        }
                                        if (void 0 === t) return;
                                    }
                                    if (u !== e.loadGeneration || !e.isDragAndDropEnabled) return;
                                    let m = e.pagesLoader.items.findIndex((e) => (null == e ? void 0 : e.key) === a),
                                        p = e.pagesLoader.items[m],
                                        y = p
                                            ? ((e, t, a, i) => {
                                                  let r = lP(e, t, a, i);
                                                  if (!r) return;
                                                  let { from: l, to: n } = r,
                                                      s = Math.min(l, n),
                                                      o = Math.max(l, n);
                                                  if (e.slice(s, o + 1).every((e) => !!e && !e.isFavouritePlaylist && !e.generatedPlaylistType))
                                                      return { from: l, to: n };
                                              })(e.pagesLoader.items, e.kinds, t, p.key)
                                            : void 0;
                                    if (!y) return i(s.from, s.to).length > 0 ? r3.F.ERROR : void 0;
                                    let { from: b, to: v } = y,
                                        E = e.pagesLoader.items[b],
                                        S = e.kinds[b];
                                    if (!E || 'number' != typeof S) return;
                                    let K = E.uid,
                                        I = e.kinds.slice(),
                                        L = (0, D.Yo)(E);
                                    (e.pagesLoader.items.splice(v, 0, L), e.kinds.splice(b, 1), e.kinds.splice(v, 0, S));
                                    let T = e.kinds.slice();
                                    if (!e.isDragAndDropEnabled) return void l();
                                    try {
                                        let e = yield* (0, D.HN)(d.changePlaylistPosition({ userId: K, playlistKind: S, from: b, to: v }));
                                        if ('ok' !== e) throw Error('Не удалось изменить позицию плейлиста');
                                        return r3.F.OK;
                                    } catch (a) {
                                        if ((g.error(a), u !== e.loadGeneration)) return;
                                        if (!e.isDragAndDropEnabled) return void l();
                                        return yield* (0, D.HN)(n(K, t, b, I, T, u));
                                    }
                                } catch (e) {
                                    return (g.error(e), l(), r3.F.ERROR);
                                } finally {
                                    e.isPlaylistMovePending = !1;
                                }
                            });
                        return { getData: a, movePlaylist: s, reset: l };
                    }),
                lw = D.gK
                    .model('CollectionPlaylistsLikedPage', { sort: D.gK.maybeNull(lb.w), pagesLoader: (0, r2.I)(tV.$) })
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
                        getData: (0, D.L3)(function* (t) {
                            let { userId: a, page: i = 0, pageSize: r = 20, sortBy: l, sortOrder: n, playlistMetaType: s, withTracks: o } = t;
                            if (!e.pagesLoader.isPageNeedToLoad(i)) return;
                            let { usersResource: d, modelActionsLogger: g } = (0, D._$)(e);
                            ((e.sort = null), (0, lm.W)(l) && ly(n) && (e.sort = (0, D.wg)({ sortBy: l, sortOrder: n })));
                            try {
                                e.pagesLoader.setPageState(i, V.G.PENDING);
                                let { likedPlaylists: t, pager: g } = yield d.getLikedPlaylists({
                                        userId: a,
                                        page: i,
                                        pageSize: r,
                                        sortBy: l,
                                        sortOrder: n,
                                        playlistMetaType: s,
                                        withTracks: o,
                                    }),
                                    u = t.map((e) => {
                                        let { playlist: t } = e;
                                        return (0, tL.j)(t);
                                    });
                                e.pagesLoader.setItems(u, { page: i, pager: g });
                            } catch (t) {
                                (g.error(t), e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: i }));
                            }
                        }),
                        reset() {
                            ((e.sort = null), e.pagesLoader.reset());
                        },
                    })),
                lG = D.gK
                    .model('CollectionPlaylists', {
                        playlistsLiked: lw,
                        playlistsCreated: lO,
                        activeTabIndex: D.gK.number,
                        tabs: D.gK.array(D.gK.number),
                        tabIndexElement: D.gK.maybe(D.gK.string),
                    })
                    .views((e) => ({
                        get isLikedTabActive() {
                            return e.activeTabIndex === lf.a.LIKED;
                        },
                        get isCreatedTabActive() {
                            return e.activeTabIndex === lf.a.CREATED;
                        },
                        get activePlaylistsModel() {
                            switch (e.activeTabIndex) {
                                case lf.a.CREATED:
                                    return e.playlistsCreated;
                                case lf.a.LIKED:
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
                            (e.playlistsLiked.reset(), e.playlistsCreated.reset(), (e.activeTabIndex = lf.a.CREATED));
                        },
                    })),
                lM = (e) => (0, D.wg)({ type: e.type, track: (0, tg.v)(e.track), album: e.album && (0, e2.p)(e.album) }),
                lU = D.gK.model('ShelfLikedItem', { type: D.gK.string, track: er.v, album: D.gK.maybe(e_.J) }),
                lB = D.gK
                    .compose(
                        D.gK.model('CollectionShelfLiked', {
                            title: D.gK.maybeNull(D.gK.string),
                            typeForFrom: D.gK.maybeNull(D.gK.string),
                            entities: D.gK.maybeNull(D.gK.array(lU)),
                            pager: D.gK.maybeNull(lT.j),
                        }),
                        el.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                        },
                        get isEmpty() {
                            var t;
                            return e.isResolved && (null == (t = e.entities) ? void 0 : t.length) === 0;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* () {
                            let { nonMusicResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    var i;
                                    e.loadingState = V.G.PENDING;
                                    let a = yield t.getShelfLiked();
                                    ((e.title = a.title),
                                        (e.typeForFrom = null != (i = a.typeForFrom) ? i : null),
                                        (e.pager = (0, D.wg)(a.pager)),
                                        (e.entities = (0, D.wg)(a.entities ? a.entities.map(lM) : [])),
                                        (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.entities = null), (e.title = null), (e.typeForFrom = null), (e.pager = null), (e.loadingState = V.G.IDLE));
                        },
                    }));
            var lV = a(50672),
                lx = a(62115);
            let lF = D.gK.model('CaseForms', {
                    nominative: D.gK.optional(D.gK.string, ''),
                    genitive: D.gK.optional(D.gK.string, ''),
                    dative: D.gK.optional(D.gK.string, ''),
                    accusative: D.gK.optional(D.gK.string, ''),
                    instrumental: D.gK.optional(D.gK.string, ''),
                    prepositional: D.gK.optional(D.gK.string, ''),
                }),
                lj = D.gK.model('PlaylistMadeForUser', { caseForms: D.gK.maybeNull(lF) });
            var lW = a(79993);
            let lX = D.gK.model('PlaylistOwner', {
                    uid: D.gK.number,
                    login: D.gK.string,
                    name: D.gK.string,
                    sex: D.gK.enumeration(Object.values(lW.U)),
                    verified: D.gK.boolean,
                }),
                l$ = D.gK.model('PlaylistTag', { id: D.gK.string, value: D.gK.string }),
                lY = tV.$.props({
                    owner: D.gK.maybe(lX),
                    modified: D.gK.string,
                    description: D.gK.maybe(D.gK.string),
                    tags: D.gK.maybeNull(D.gK.array(l$)),
                    madeForUser: D.gK.maybeNull(lj),
                })
                    .views((e) => ({
                        get seeds() {
                            return ['playlist:'.concat(e.uid, '_').concat(e.kind)];
                        },
                        get tagsString() {
                            let { experiments: t } = (0, P.M)(e);
                            if (!t.checkExperiment(_.z.WebEditorsFeatures, 'on') || !Array.isArray(e.tags) || !e.tags.length) return null;
                            return e.tags.map((e) => e.value).join(', ');
                        },
                    }))
                    .actions((e) => ({
                        changeDescription: (0, D.L3)(function* (t) {
                            if (!(0, D._n)(e)) return r3.F.ERROR;
                            if (e.description === t) return r3.F.OK;
                            if (t.length > lx.i) return r3.F.ERROR;
                            let { usersResource: a, modelActionsLogger: i } = (0, D._$)(e);
                            if (e.canUserChange) {
                                let r = e.description;
                                e.description = t;
                                try {
                                    let i = yield a.changePlaylistDescription({ description: t, userId: e.uid, playlistKind: e.kind });
                                    return ((e.description = i.description), r3.F.OK);
                                } catch (t) {
                                    ((e.description = r), i.error(t));
                                }
                            }
                            return r3.F.ERROR;
                        }),
                        changePlaylistCover: (0, D.L3)(function* (t) {
                            if (!(0, D._n)(e)) return r3.F.ERROR;
                            let { usersResource: a, modelActionsLogger: i } = (0, D._$)(e);
                            try {
                                let i = yield a.uploadPlaylistCover({ userId: e.uid, formData: t, playlistKind: e.kind });
                                return ((e.coverUri = i.cover.uri), r3.F.OK);
                            } catch (e) {
                                i.error(e);
                            }
                            return r3.F.ERROR;
                        }),
                    }))
                    .named('PlaylistMeta'),
                lJ = D.gK
                    .compose(
                        D.gK.model('CollectionShelfNewEpisodes', {
                            title: D.gK.maybeNull(D.gK.string),
                            typeForFrom: D.gK.maybeNull(D.gK.string),
                            playlist: D.gK.maybeNull(lY),
                            tracks: D.gK.maybeNull(D.gK.array(er.v)),
                        }),
                        el.X,
                    )
                    .views((e) => ({
                        get withPlaylist() {
                            return !!(e.playlist && e.playlist.kind && e.playlist.isAvailable && e.playlist.uuid);
                        },
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                        },
                        get isEmpty() {
                            return e.isResolved && (!e.tracks || 0 === e.tracks.length);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* () {
                            let { nonMusicResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    var i;
                                    e.loadingState = V.G.PENDING;
                                    let a = yield t.getNewEpisodes();
                                    e.title = a.title;
                                    let r = a.blocks[0];
                                    ((null == r ? void 0 : r.typeForFrom) && (e.typeForFrom = r.typeForFrom),
                                        (null == r || null == (i = r.entities[0]) ? void 0 : i.playlist) && (e.playlist = (0, lV.Z)(r.entities[0].playlist)),
                                        (null == r ? void 0 : r.entities) && (e.tracks = (0, D.wg)(r.entities.filter((e) => e.track).map((e) => (0, tg.v)(e.track)))),
                                        (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.title = null), (e.playlist = null), (e.typeForFrom = null), (e.tracks = null), (e.loadingState = V.G.IDLE));
                        },
                    })),
                lq = (e) => (0, D.wg)({ type: e.type, album: e.album && (0, e2.p)(e.album), playlist: e.playlist && (0, lV.Z)(e.playlist), track: (0, tg.v)(e.track) }),
                lH = D.gK.model('ShelfRecentlyPlayedItem', { type: D.gK.string, album: D.gK.maybe(e_.J), playlist: D.gK.maybe(eY.I), track: er.v }),
                lz = D.gK
                    .compose(
                        D.gK.model('CollectionShelfRecentlyPlayed', {
                            title: D.gK.maybeNull(D.gK.string),
                            typeForFrom: D.gK.maybeNull(D.gK.string),
                            entities: D.gK.maybeNull(D.gK.array(lH)),
                            pager: D.gK.maybeNull(lT.j),
                        }),
                        el.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                        },
                        get isEmpty() {
                            return !!(e.isResolved && e.entities && 0 === e.entities.length);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* () {
                            let { nonMusicResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    var i;
                                    e.loadingState = V.G.PENDING;
                                    let a = yield t.getShelfRecentlyPlayed();
                                    ((e.title = a.title),
                                        (e.typeForFrom = null != (i = a.typeForFrom) ? i : null),
                                        (e.pager = (0, D.wg)(a.pager)),
                                        (e.entities = (0, D.wg)(a.entities.map(lq))),
                                        (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.entities = null), (e.title = null), (e.typeForFrom = null), (e.pager = null), (e.loadingState = V.G.IDLE));
                        },
                    })),
                lQ = D.gK
                    .model('CollectionShelfPage', { recentlyPlayed: lz, newEpisodes: lJ, liked: lB })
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
                            return e.recentlyPlayed.loadingState === V.G.IDLE && e.liked.loadingState === V.G.IDLE;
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
                lZ = D.gK
                    .compose(D.gK.model('CollectionVibeRoomsPage', { items: D.gK.array(D.gK.maybeNull(id.b)) }), el.X, O.p)
                    .views((e) => ({
                        get isEnabled() {
                            let { experiments: t } = (0, P.M)(e);
                            return t.checkExperiment(_.z.WebNextWaveForTwo, 'on');
                        },
                        get isLoading() {
                            return e.isNeededToLoad || (e.loadingState === V.G.PENDING && 0 === e.items.length);
                        },
                        get isEmptyItems() {
                            var t;
                            return !(null == (t = e.items) ? void 0 : t.length);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* () {
                            let { modelActionsLogger: t, waveResource: a } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let t = yield a.getRooms();
                                    ((e.items = (0, D.wg)(t.map(tA.Q))), (e.loadingState = V.G.RESOLVE));
                                } catch (a) {
                                    (t.error(a), (e.loadingState = V.G.REJECT));
                                }
                        }),
                        deleteRoomFromItems(t) {
                            var a;
                            e.items = (0, D.wg)(null == (a = e.items) ? void 0 : a.filter((e) => (null == e ? void 0 : e.id) !== t));
                        },
                        reset() {
                            ((e.loadingState = V.G.IDLE), e.destroyItems([e.items]));
                        },
                    })),
                l0 = D.gK
                    .compose(D.gK.model('CollectionDislikesPageArtists', { items: D.gK.maybeNull(D.gK.array(eO.P)) }), el.X)
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                            },
                            get isEmpty() {
                                var a;
                                return !t.isLoading && (null == (a = e.items) ? void 0 : a.length) === 0;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, D.L3)(function* () {
                            let { usersResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (!(0, D._n)(e)) return null;
                            let { user: i } = (0, P.M)(e);
                            if (e.loadingState === V.G.PENDING) return null;
                            if (((e.loadingState = V.G.PENDING), i.account.data.uid))
                                try {
                                    let a = yield t.getDislikedArtists({ userId: i.account.data.uid });
                                    return ((e.items = (0, D.wg)((a || []).map(ll.d))), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE), a);
                                } catch (t) {
                                    (a.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                            return ((e.loadingState = V.G.REJECT), null);
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE), (e.items = null));
                        },
                    })),
                l1 = D.gK.model('CollectionDislikesPageTracksItem', { id: D.gK.string, loadingState: D.gK.enumeration(Object.values(V.G)), data: D.gK.maybeNull(er.v) }),
                l3 = D.gK
                    .compose(D.gK.model('CollectionDislikesPageTracks', { items: D.gK.maybeNull(D.gK.array(l1)) }), el.X)
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                            },
                            get isEmpty() {
                                var a;
                                return !t.isLoading && (null == (a = e.items) ? void 0 : a.length) === 0;
                            },
                            get sonataEntitiesData() {
                                var i, r;
                                return null != (r = null == (i = e.items) ? void 0 : i.map((e) => (0, e3.l)(e.id))) ? r : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, D.L3)(function* () {
                            let { usersResource: t, modelActionsLogger: a } = (0, D._$)(e),
                                { user: i } = (0, P.M)(e);
                            if (i.account.data.uid && e.loadingState !== V.G.PENDING) {
                                e.loadingState = V.G.PENDING;
                                try {
                                    let {
                                            library: { tracks: a },
                                        } = yield t.getDislikedTracks({ userId: i.account.data.uid }),
                                        r = a.map((e) => {
                                            let { id: t, albumId: a } = e;
                                            return { id: String((0, Z.V)(t, a)), loadingState: V.G.IDLE };
                                        });
                                    ((e.items = (0, D.wg)(r)), (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                            }
                        }),
                        getTracksByRange: (0, D.L3)(function* (t, a) {
                            var i;
                            let { tracksResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            if (!(null == (i = e.items) ? void 0 : i.length)) return null;
                            ((t = Math.max(0, t)), (a = Math.min(a, e.items.length)));
                            let n = ((e, t, a) => {
                                let i = [];
                                for (let n = t; n <= a; n++) {
                                    var r, l;
                                    ((null == (r = e[n]) ? void 0 : r.loadingState) === V.G.IDLE || (null == (l = e[n]) ? void 0 : l.loadingState) === V.G.REJECT) &&
                                        i.push(n);
                                }
                                return i;
                            })(e.items, t, a);
                            try {
                                let t,
                                    a =
                                        ((t = e.items),
                                        n.map((e) => {
                                            let a = t[e];
                                            return String(null == a ? void 0 : a.id);
                                        }));
                                if (!a.length) return null;
                                n.forEach((t) => {
                                    var a;
                                    let i = null == (a = e.items) ? void 0 : a[t];
                                    i && (i.loadingState = V.G.PENDING);
                                });
                                let i = yield r.getTracksMeta({ trackIds: a, withProgress: !0 });
                                n.forEach((t, a) => {
                                    var r;
                                    let l = null == i ? void 0 : i[a];
                                    (null == (r = e.items) ? void 0 : r[t]) && l && (e.items[t] = { id: String(l.id), data: (0, tg.v)(l), loadingState: V.G.RESOLVE });
                                });
                            } catch (t) {
                                (l.error(t),
                                    n.forEach((t) => {
                                        var a;
                                        let i = null == (a = e.items) ? void 0 : a[t];
                                        i && (i.loadingState = V.G.REJECT);
                                    }));
                            }
                            return null;
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE), (e.items = null));
                        },
                    })),
                l2 = D.gK
                    .model('CollectionDislikesPage', { artists: l0, tracks: l3 })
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
            var l4 = a(71104);
            let l5 = D.gK
                    .model('CollectionKidsAlbumsPage', { pagesLoader: (0, r2.I)(e_.J) })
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
                        getData: (0, D.L3)(function* (t) {
                            let { pageSize: a = l4.c, page: i = 0 } = t,
                                { landingBlocksResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, V.G.PENDING);
                                    let t = yield r.getCollectionKidsAlbumsLiked({ page: i, pageSize: a }),
                                        l = t.items.map((e) => tK(e.data).data);
                                    e.pagesLoader.setItems(l, { page: i, pager: t.pager });
                                } catch (t) {
                                    (l.error(t), e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            e.pagesLoader.reset();
                        },
                    })),
                l7 = D.gK
                    .model('CollectionKidsPlaylistsPage', { pagesLoader: (0, r2.I)(eY.I) })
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
                        getData: (0, D.L3)(function* (t) {
                            let { pageSize: a = l4.c, page: i = 0 } = t,
                                { landingBlocksResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, V.G.PENDING);
                                    let t = yield r.getCollectionKidsPlaylistsLiked({ page: i, pageSize: a }),
                                        l = t.items.map((e) => eb(e.data).data);
                                    e.pagesLoader.setItems(l, { page: i, pager: t.pager });
                                } catch (t) {
                                    (l.error(t), e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            e.pagesLoader.reset();
                        },
                    })),
                l6 = D.gK
                    .model('CollectionKidsTracksPage', { pagesLoader: (0, r2.I)(er.v) })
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
                                return t.loadedItems.map(la.$);
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, D.L3)(function* (t) {
                            let { pageSize: a = l4.c, page: i = 0 } = t,
                                { landingBlocksResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, V.G.PENDING);
                                    let t = yield r.getCollectionKidsTracksLiked({ page: i, pageSize: a }),
                                        l = t.items.map(tI).map((e) => e.data);
                                    e.pagesLoader.setItems(l, { page: i, pager: t.pager });
                                } catch (t) {
                                    (l.error(t), e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            e.pagesLoader.reset();
                        },
                    })),
                l8 = D.gK
                    .model('CollectionKidsPage', { albums: l5, playlists: l7, tracks: l6 })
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
                l9 = D.gK
                    .compose(D.gK.model('CollectionShelfLikedPage', { pagesLoader: (0, r2.I)(lU), typeForFrom: D.gK.maybeNull(D.gK.string) }), O.p)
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
                        getData: (0, D.L3)(function* (t) {
                            let { pageSize: a = l4.c, page: i = 0 } = t,
                                { nonMusicResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    var n, s;
                                    e.pagesLoader.setPageState(i, V.G.PENDING);
                                    let t = yield r.getShelfLiked({ page: i, pageSize: a }),
                                        l = (null == (n = t.entities) ? void 0 : n.map(lM)) || [];
                                    (e.pagesLoader.setItems(l, { page: i, pager: t.pager }), (e.typeForFrom = null != (s = t.typeForFrom) ? s : null));
                                } catch (t) {
                                    (l.error(t), e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            e.pagesLoader.reset();
                        },
                    })),
                ne = D.gK
                    .model('CollectionShelfRecentlyPlayedPage', { pagesLoader: (0, r2.I)(lH), typeForFrom: D.gK.maybeNull(D.gK.string) })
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
                        getData: (0, D.L3)(function* (t) {
                            let { pageSize: a = l4.c, page: i = 0 } = t,
                                { nonMusicResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    var n, s;
                                    e.pagesLoader.setPageState(i, V.G.PENDING);
                                    let t = yield r.getShelfRecentlyPlayed({ page: i, pageSize: a }),
                                        l = (null == (n = t.entities) ? void 0 : n.map(lq)) || [];
                                    (e.pagesLoader.setItems(l, { page: i, pager: t.pager }), (e.typeForFrom = null != (s = t.typeForFrom) ? s : null));
                                } catch (t) {
                                    (l.error(t), e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            (e.pagesLoader.reset(), (e.typeForFrom = null));
                        },
                    })),
                nt = D.gK.model('CollectionPage', {
                    landing: rH,
                    albums: lE,
                    playlists: lG,
                    artists: lK,
                    shelf: lQ,
                    shelfRecentlyPlayed: ne,
                    shelfLiked: l9,
                    nonMusicLiked: lA,
                    dislikes: l2,
                    kids: l8,
                    clips: lN,
                    vibeRooms: lZ,
                }),
                na = D.gK.model('ConcertDescription', { text: D.gK.string, genre: D.gK.maybe(D.gK.string), source: D.gK.maybe(D.gK.string) }),
                ni = D.gK
                    .compose(
                        D.gK.model('ConcertPage', {
                            meta: D.gK.maybeNull(aK.a),
                            covers: D.gK.maybeNull(D.gK.array(eG.$)),
                            description: D.gK.maybeNull(na),
                            leadArtistId: D.gK.maybeNull(D.gK.union(D.gK.string, D.gK.number)),
                            artists: D.gK.maybeNull(D.gK.array(eO.P)),
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            landing: rH,
                        }),
                        el.X,
                        O.p,
                    )
                    .views((e) => ({
                        get isShimmerVisible() {
                            return e.isNeededToLoad || e.isLoading || e.isRejected;
                        },
                        get isShimmerActive() {
                            return e.isLoading;
                        },
                        get isNotFound() {
                            return e.isRejected && (e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST);
                        },
                        get coversUri() {
                            var t, a;
                            return null != (a = null == (t = e.covers) ? void 0 : t.map((e) => e.uri).filter((e) => !!e)) ? a : [];
                        },
                    }))
                    .actions((e) => ({
                        getInfo: (0, D.L3)(function* (t) {
                            let { concertId: a } = t,
                                { concertsResource: i, modelActionsLogger: r } = (0, D._$)(e);
                            if (!e.isLoading)
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let { concert: t, minPrice: r, covers: l, description: n, leadArtistId: s, artists: o } = yield i.getInfo({ concertId: a });
                                    ((e.meta = (0, td.h)(t, r)),
                                        (e.covers = (0, D.wg)(null == l ? void 0 : l.map((e) => (0, tE.p)(e)))),
                                        (e.description = n ? (0, D.wg)(n) : null),
                                        (e.leadArtistId = s ? (0, D.wg)(s) : null),
                                        (e.artists = (0, D.wg)(null == o ? void 0 : o.map((e) => (0, ll.d)(e)))),
                                        (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t),
                                        t instanceof M.GX &&
                                            (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = M.X1.NOT_FOUND),
                                        (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE), e.landing.reset(), (e.leadArtistId = null), e.destroyItems([e.covers, e.description, e.artists]));
                        },
                    }));
            var nr = a(10363),
                nl = a(15253);
            let nn = (e, t, a) => (-1 === a ? e.slice(t) : e.slice(t, t + a)),
                ns = (e) => (0, D.wg)({ id: e.id, name: e.name }),
                no = D.gK.model('ConcertLocation', { id: D.gK.number, name: D.gK.string });
            var nd = a(32298);
            let ng = D.gK
                    .compose(
                        D.gK.model({
                            selectedLocationId: D.gK.maybeNull(D.gK.number),
                            locations: D.gK.maybeNull(D.gK.array(no)),
                            isInitialized: D.gK.optional(D.gK.boolean, !1),
                            modal: nd.q,
                            searchText: D.gK.optional(D.gK.string, ''),
                        }),
                        el.X,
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
                            let { containerStorage: t } = (0, D._$)(e),
                                a = t.get(nl.c.ConcertLocation);
                            ('number' == typeof a && (e.selectedLocationId = a), (e.isInitialized = !0));
                        },
                        getLocations: (0, D.L3)(function* () {
                            let { concertsResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (!e.isLoading)
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let a = yield t.getLocations({});
                                    ((e.locations = (0, D.wg)(a.locations.map(ns))), (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = V.G.REJECT));
                                }
                        }),
                        setSelectedLocation(t) {
                            let { containerStorage: a } = (0, D._$)(e);
                            ((e.selectedLocationId = t),
                                null === t ? a.remove(nl.c.ConcertLocation) : a.set(nl.c.ConcertLocation, t, { expires: 365 }),
                                (0, P.M)(e).concerts.reloadData());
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
                                (e.loadingState = V.G.IDLE),
                                (e.isInitialized = !1),
                                (e.searchText = ''),
                                e.modal.close());
                        },
                    })),
                nu = D.gK
                    .compose(
                        D.gK.model('ConcertsPageConfig', {
                            topOffset: D.gK.optional(D.gK.number, 0),
                            topLimit: D.gK.optional(D.gK.number, 3),
                            feedOffset: D.gK.optional(D.gK.number, 3),
                            feedLimit: D.gK.optional(D.gK.number, -1),
                        }),
                        el.X,
                    )
                    .actions((e) => ({
                        getData: (0, D.L3)(function* () {
                            let { concertsResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (!e.isLoading)
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let {
                                        config: { feed: a, top: i },
                                    } = yield t.getTabConfig({});
                                    ((e.feedLimit = a.limit),
                                        (e.feedOffset = a.offset),
                                        (e.topLimit = i.limit),
                                        (e.topOffset = i.offset),
                                        (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE), (e.feedLimit = -1), (e.feedOffset = 3), (e.topLimit = 3), (e.topOffset = 0));
                        },
                    })),
                nc = D.gK
                    .compose(
                        D.gK.model('ConcertsPage', {
                            config: nu,
                            landing: rH,
                            locationSelection: ng,
                            topConcerts: D.gK.maybeNull(D.gK.array(aK.a)),
                            feedConcerts: D.gK.maybeNull(D.gK.array(aK.a)),
                        }),
                        el.X,
                        O.p,
                    )
                    .views((e) => {
                        let t = () => {
                            var t;
                            let { containerStorage: a } = (0, D._$)(e),
                                i = a.get(nl.c.ConcertLocation);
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
                                let { experiments: t } = (0, P.M)(e);
                                return t.checkExperiment(_.z.WebNextConcertsLocation, 'on');
                            },
                            get concertsLocationForRequest() {
                                let { experiments: a } = (0, P.M)(e),
                                    i = a.checkExperiment(_.z.WebNextConcertsLocationAll, 'on'),
                                    r = t();
                                if (i && null !== r) return [r];
                                return;
                            },
                            get concertsLocationForFeedRequest() {
                                let { experiments: a } = (0, P.M)(e),
                                    i = a.checkExperiment(_.z.WebNextConcertsLocation, 'on'),
                                    r = t();
                                if (i && null !== r) return [r];
                                return;
                            },
                        };
                    })
                    .actions((e) => {
                        let t = (0, D.L3)(function* () {
                                let { concertsResource: t } = (0, D._$)(e),
                                    a = {},
                                    i = e.concertsLocationForFeedRequest;
                                (null == i ? void 0 : i.length) && (a.locations = i);
                                let { items: r } = yield t.getFeed(a),
                                    { feedConcerts: l, topConcerts: n } = ((e, t) => {
                                        let { topLimit: a, topOffset: i, feedLimit: r, feedOffset: l } = e;
                                        return { topConcerts: nn(t, i, a), feedConcerts: nn(t, l, r) };
                                    })(
                                        e.config,
                                        r.map((e) => (0, nr.H)(e)),
                                    );
                                ((e.feedConcerts = (0, D.wg)(l)), (e.topConcerts = (0, D.wg)(n)));
                            }),
                            a = {
                                resetPageData() {
                                    (e.config.reset(), e.landing.reset(), (e.loadingState = V.G.IDLE), e.destroyItems([e.topConcerts, e.feedConcerts]));
                                },
                                getData: (0, D.L3)(function* () {
                                    let { modelActionsLogger: a } = (0, D._$)(e);
                                    if (!e.config.isLoading && !e.isLoading)
                                        try {
                                            ((e.loadingState = V.G.PENDING),
                                                e.isLocationSelectionExperimentEnabled && e.locationSelection.init(),
                                                yield e.config.getData(),
                                                yield t(),
                                                (e.loadingState = V.G.RESOLVE));
                                        } catch (t) {
                                            (a.error(t), (e.loadingState = V.G.REJECT));
                                        }
                                }),
                                reloadData: (0, D.L3)(function* () {
                                    let { modelActionsLogger: a } = (0, D._$)(e);
                                    try {
                                        ((e.loadingState = V.G.PENDING), yield t(), (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (a.error(t), (e.loadingState = V.G.REJECT));
                                    }
                                }),
                                reset() {
                                    (a.resetPageData(), e.locationSelection.reset());
                                },
                            };
                        return a;
                    }),
                nm = D.gK
                    .compose(
                        D.gK.model('KidsEditorialAlbumPage', {
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            title: D.gK.maybeNull(D.gK.string),
                            albumsData: D.gK.array(D.gK.model({ id: D.gK.number })),
                            pagesLoader: (0, r2.I)(e_.J),
                        }),
                        el.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST,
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
                            getAlbums: (0, D.L3)(function* (t) {
                                let { page: a = 0, pageSize: i = 20 } = t,
                                    { albumResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState === V.G.RESOLVE && e.pagesLoader.isPageNeedToLoad(a)) {
                                    e.pagesLoader.setPageState(a, V.G.PENDING);
                                    try {
                                        let t = a * i,
                                            l = e.albumsData.slice(t, t + i).map((e) => e.id),
                                            n = yield r.getAlbums({ albumIds: l }),
                                            s = { page: a, perPage: i, total: e.albumsData.length },
                                            o = n.map(e2.p);
                                        e.pagesLoader.setItems(o, { page: a, pager: s });
                                    } catch (t) {
                                        (l.error(t),
                                            e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: a }),
                                            t instanceof M.GX &&
                                                (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = M.X1.NOT_FOUND),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                                }
                            }),
                            getData: (0, D.L3)(function* (a) {
                                let { id: i, page: r = 0, pageSize: l = 20 } = a,
                                    { childrenLandingResource: n, modelActionsLogger: s } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        var o;
                                        e.loadingState = V.G.PENDING;
                                        let a = yield n.getEditorialAlbum({ id: i });
                                        ((e.title = a.title),
                                            (e.albumsData = (0, D.wg)((null != (o = a.entities) ? o : []).map((e) => ({ id: e })))),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE),
                                            yield t.getAlbums({ page: r, pageSize: l }));
                                    } catch (t) {
                                        (s.error(t),
                                            t instanceof M.GX &&
                                                (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = M.X1.NOT_FOUND),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            reset() {
                                ((e.loadingState = V.G.IDLE), (e.title = null), e.pagesLoader.reset(), (e.albumsData = (0, D.wg)([])), (e.errorStatusCode = null));
                            },
                        };
                        return t;
                    }),
                np = D.gK
                    .compose(
                        D.gK.model('KidsEditorialPlaylistPage', {
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            title: D.gK.maybeNull(D.gK.string),
                            playlistsData: D.gK.array(D.gK.model({ uid: D.gK.number, kind: D.gK.number })),
                            pagesLoader: (0, r2.I)(tV.$),
                        }),
                        el.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST,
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
                            getPlaylists: (0, D.L3)(function* (t) {
                                let { page: a = 0, pageSize: i = 20 } = t,
                                    { playlistsResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState === V.G.RESOLVE && e.pagesLoader.isPageNeedToLoad(a)) {
                                    e.pagesLoader.setPageState(a, V.G.PENDING);
                                    try {
                                        let t = a * i,
                                            l = e.playlistsData.slice(t, t + i),
                                            n = yield r.getPlaylists({ playlistIds: l.map((e) => ''.concat(e.uid, ':').concat(e.kind)), resumeStream: !1 }),
                                            s = { page: a, perPage: i, total: e.playlistsData.length },
                                            o = n.playlists.map(tL.j);
                                        e.pagesLoader.setItems(o, { page: a, pager: s });
                                    } catch (t) {
                                        (l.error(t),
                                            e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: a }),
                                            t instanceof M.GX &&
                                                (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = M.X1.NOT_FOUND),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                                }
                            }),
                            getData: (0, D.L3)(function* (a) {
                                let { id: i, page: r = 0, pageSize: l = 20 } = a,
                                    { childrenLandingResource: n, modelActionsLogger: s } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        var o;
                                        e.loadingState = V.G.PENDING;
                                        let a = yield n.getEditorialPlaylist({ id: i });
                                        ((e.title = a.title),
                                            (e.playlistsData = (0, D.wg)((null != (o = a.entities) ? o : []).map((e) => ({ uid: e.uid, kind: e.kind })))),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE),
                                            yield t.getPlaylists({ page: r, pageSize: l }));
                                    } catch (t) {
                                        (s.error(t),
                                            t instanceof M.GX &&
                                                (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = M.X1.NOT_FOUND),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            reset() {
                                ((e.loadingState = V.G.IDLE), (e.title = null), e.pagesLoader.reset(), (e.playlistsData = (0, D.wg)([])), (e.errorStatusCode = null));
                            },
                        };
                        return t;
                    }),
                ny = D.gK.model('KidsPage', { landing: rH, kidsEditorialPlaylistSubpage: np, kidsEditorialAlbumSubpage: nm }),
                nb = D.gK
                    .model('MainPageEntryPoint', { loadingState: D.gK.enumeration(Object.values(V.G)), content: D.gK.maybeNull(D.gK.frozen()) })
                    .views((e) => ({
                        get isNeededToLoad() {
                            return e.loadingState === V.G.IDLE;
                        },
                        get isEnabled() {
                            let { experiments: t } = (0, P.M)(e);
                            return t.checkExperiment(_.z.WebNextNewWaveEntryPoint, 'on');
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
                                let { sessionStorage: r } = (0, D._$)(e);
                                return null != (i = null == (a = r.get(nl.c.MainPageEntryPointPlayedAnimations)) ? void 0 : a.includes(t)) && i;
                            },
                            markAnimationPlayed(t) {
                                var a;
                                let { sessionStorage: i } = (0, D._$)(e),
                                    r = null != (a = i.get(nl.c.MainPageEntryPointPlayedAnimations)) ? a : [];
                                r.includes(t) || i.set(nl.c.MainPageEntryPointPlayedAnimations, [...r, t]);
                            },
                            getData: (0, D.L3)(function* () {
                                if (e.loadingState === V.G.PENDING) return;
                                let a = ++t,
                                    { dynamicPagesResource: i, modelActionsLogger: r } = (0, D._$)(e);
                                ((e.content = null), (e.loadingState = V.G.PENDING));
                                try {
                                    let r = yield i.getMainPageCommunication();
                                    if (a !== t) return;
                                    ((e.content = r), (e.loadingState = V.G.RESOLVE));
                                } catch (i) {
                                    if (a !== t) return;
                                    (r.error(i), (e.loadingState = V.G.REJECT));
                                }
                            }),
                            reset() {
                                (t++, (e.content = null), (e.loadingState = V.G.IDLE));
                            },
                        };
                    }),
                nv = D.gK.model('SpecialHeaderThemeOptions', { backgroundColor: D.gK.maybe(D.gK.string), textColor: D.gK.maybe(D.gK.string) }),
                nE = D.gK.model('SpecialHeader', { title: D.gK.string, url: D.gK.string, lightTheme: nv, darkTheme: nv }),
                nS = D.gK
                    .model('MainPage', { landing: rH, entryPoint: nb, specialHeaderLoadingState: D.gK.enumeration(Object.values(V.G)), specialHeader: D.gK.maybe(nE) })
                    .views((e) => ({
                        get isNewWaveTabEnabled() {
                            let { experiments: t } = (0, P.M)(e);
                            return t.checkExperiment(_.z.WebNextNewWaveTab, 'on') || t.checkExperiment(_.z.WebNextNewWaveTab, 'on1');
                        },
                        get withEntryPointButton() {
                            let { experiments: t } = (0, P.M)(e);
                            return e.entryPoint.withEntryPointContent || (!e.entryPoint.isEnabled && t.checkExperiment(_.z.WebNextNewWaveTabFeedbackForm, 'on'));
                        },
                    }))
                    .actions((e) => ({
                        getSpecialHeader: (0, D.L3)(function* () {
                            let { landingResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (e.specialHeaderLoadingState !== V.G.PENDING)
                                try {
                                    e.specialHeaderLoadingState = V.G.PENDING;
                                    let a = yield t.getSpecialHeader();
                                    ((e.specialHeader = (0, D.wg)(
                                        ((e) => {
                                            var t, a, i, r, l, n;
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
                                                        textColor: null == (n = e.darkTheme) ? void 0 : n.buttonTitleColor,
                                                    },
                                                };
                                        })(a),
                                    )),
                                        (e.specialHeaderLoadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.specialHeaderLoadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            (e.entryPoint.reset(), (e.specialHeaderLoadingState = V.G.IDLE), (e.specialHeader = void 0));
                        },
                    })),
                nK = D.gK.model('NonMusicAlbumsPageItem', { id: D.gK.number, data: D.gK.maybeNull(e_.J) }),
                nI = D.gK
                    .compose(
                        D.gK.model('NonMusicAlbumsPage', {
                            errorStatusCode: D.gK.maybe(D.gK.number),
                            title: D.gK.maybeNull(D.gK.string),
                            albums: D.gK.maybeNull(D.gK.array(nK)),
                            requestsCount: D.gK.maybe(D.gK.number),
                        }),
                        el.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST;
                                return e.loadingState === V.G.REJECT && t;
                            },
                            get isSomethingWrong() {
                                return e.isRejected && !t.isNotFound;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getEditorialAlbums: (0, D.L3)(function* (t) {
                            let { id: a } = t,
                                { nonMusicResource: i, modelActionsLogger: r } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    var l;
                                    e.loadingState = V.G.PENDING;
                                    let t = yield i.getEditorialAlbums({ id: a });
                                    ((e.title = t.title),
                                        (null == (l = t.entities) ? void 0 : l.length) && (e.albums = (0, D.wg)(t.entities.map((e) => ({ id: e })))),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t),
                                        t instanceof M.GX &&
                                            (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = M.X1.NOT_FOUND),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                        }),
                        getCategoryAlbums: (0, D.L3)(function* (t) {
                            let { id: a } = t,
                                { nonMusicResource: i, modelActionsLogger: r } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    var l;
                                    e.loadingState = V.G.PENDING;
                                    let t = yield i.getCategoryAlbums({ id: a });
                                    ((e.title = t.title),
                                        (null == (l = t.albums) ? void 0 : l.length) && (e.albums = (0, D.wg)(t.albums.map((e) => ({ id: e })))),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t),
                                        t instanceof M.GX &&
                                            (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = M.X1.NOT_FOUND),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                        }),
                        getAlbumsByRange: (0, D.L3)(function* (t, a) {
                            var i, r, l;
                            let { albumResource: n, modelActionsLogger: s } = (0, D._$)(e);
                            if (!(null == (i = e.albums) ? void 0 : i.length)) return null;
                            ((t = Math.max(0, t)), (a = Math.min(a, e.albums.length)));
                            let o = [];
                            for (let i = t; i <= a; i++)
                                (null == (r = e.albums[i]) ? void 0 : r.id) && !(null == (l = e.albums[i]) ? void 0 : l.data) && o.push(e.albums[i].id);
                            if (!o.length) return null;
                            try {
                                let t = yield n.getAlbums({ albumIds: o });
                                (null == t ||
                                    t.forEach((t) => {
                                        var a;
                                        null == (a = e.albums) ||
                                            a.forEach((a, i) => {
                                                var r;
                                                a.id === t.id && (null == (r = e.albums) ? void 0 : r[i]) && (e.albums[i].data = (0, e2.p)(t));
                                            });
                                    }),
                                    e.requestsCount ? (e.requestsCount = e.requestsCount + 1) : (e.requestsCount = 1));
                            } catch (e) {
                                s.error(e);
                            }
                            return null;
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE), (e.title = null), (e.albums = null), (e.requestsCount = 0));
                        },
                    })),
                nL = D.gK
                    .compose(
                        D.gK.model('NonMusicCategoryPlaylistsPage', {
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            title: D.gK.maybeNull(D.gK.string),
                            playlistsData: D.gK.array(D.gK.model({ uid: D.gK.number, kind: D.gK.number })),
                            pagesLoader: (0, r2.I)(tV.$),
                        }),
                        el.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === M.X1.NOT_FOUND || e.errorStatusCode === M.X1.BAD_REQUEST,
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
                            getPlaylists: (0, D.L3)(function* (t) {
                                let { page: a = 0, pageSize: i = 20 } = t,
                                    { playlistsResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState === V.G.RESOLVE && e.pagesLoader.isPageNeedToLoad(a)) {
                                    e.pagesLoader.setPageState(a, V.G.PENDING);
                                    try {
                                        let t = a * i,
                                            l = e.playlistsData.slice(t, t + i),
                                            n = yield r.getPlaylists({ playlistIds: l.map((e) => ''.concat(e.uid, ':').concat(e.kind)), resumeStream: !1 }),
                                            s = { page: a, perPage: i, total: e.playlistsData.length },
                                            o = n.playlists.map(tL.j);
                                        e.pagesLoader.setItems(o, { page: a, pager: s });
                                    } catch (t) {
                                        (l.error(t),
                                            e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: a }),
                                            t instanceof M.GX &&
                                                (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = M.X1.NOT_FOUND),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                                }
                            }),
                            getData: (0, D.L3)(function* (a) {
                                let { categoryId: i, page: r = 0, pageSize: l = 20 } = a,
                                    { nonMusicResource: n, modelActionsLogger: s } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        var o;
                                        e.loadingState = V.G.PENDING;
                                        let a = yield n.getPlaylists({ categoryId: i });
                                        ((e.title = a.title),
                                            (e.playlistsData = (0, D.wg)((null != (o = a.entities) ? o : []).map((e) => ({ uid: e.uid, kind: e.kind })))),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE),
                                            yield t.getPlaylists({ page: r, pageSize: l }));
                                    } catch (t) {
                                        (s.error(t),
                                            t instanceof M.GX &&
                                                (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = M.X1.NOT_FOUND),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            reset() {
                                (e.pagesLoader.reset(), (e.loadingState = V.G.IDLE), (e.title = null), (e.playlistsData = (0, D.wg)([])), (e.errorStatusCode = null));
                            },
                        };
                        return t;
                    }),
                nT = D.gK.model('NonMusicPage', { landing: rH, albums: nI, categoryPlaylistsSubpage: nL });
            var nh = a(96706);
            let nN = (e) => {
                    var t, a;
                    return (0, D.wg)({ ...(0, tL.j)(e), artists: null != (a = null == e || null == (t = e.artists) ? void 0 : t.map(ll.d)) ? a : [] });
                },
                nA = (e) => e.map((e) => (0, e3.l)(e.id, e.albumId || void 0));
            var nf = (function (e) {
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
                nC = (function (e) {
                    return ((e.MAJOR = 'major'), (e.NAME = 'name'), (e.ARTISCS = 'artists'), (e.LINK = 'link'), (e.ALBUM_ID = 'albumId'), (e.TRACK_ID = 'trackId'), e);
                })({});
            let nR = D.gK
                    .model('EditorFeature', {
                        shouldShowMajor: D.gK.boolean,
                        shouldShowGenre: D.gK.boolean,
                        shouldShowDuplicate: D.gK.boolean,
                        colorMajorMap: D.gK.map(D.gK.string),
                        duplicate: D.gK.map(D.gK.number),
                    })
                    .views((e) => {
                        let t = {
                            getNumberGroupTrackDuplicated(t) {
                                let { experiments: a } = (0, P.M)(e);
                                if (t && a.checkExperiment(_.z.WebEditorsFeatures, 'on')) return e.duplicate.get(String(t.id));
                            },
                            shouldHighlightDublicatedTrack: (a) => !!(e.shouldShowDuplicate && t.getNumberGroupTrackDuplicated(a)),
                            get sheetDataPlaylist() {
                                var a, i;
                                let { location: t, playlist: r } = (0, P.M)(e),
                                    l = 'https://'.concat(t.host, '.').concat(t.tld),
                                    n = {
                                        sheet: 'Playlist',
                                        columns: [
                                            { label: nf.MAJOR, value: nC.MAJOR },
                                            { label: nf.NAME, value: nC.NAME },
                                            { label: nf.ARTISCS, value: nC.ARTISCS },
                                            { label: nf.LINK, value: nC.LINK },
                                            { label: nf.ALBUM_ID, value: nC.ALBUM_ID },
                                            { label: nf.TRACK_ID, value: nC.TRACK_ID },
                                        ],
                                        content: r.items
                                            .filter((e) => e.data)
                                            .map((e) => {
                                                var t, a, i, r, n, s, o, d, g, u, c, m, p;
                                                let { href: y } = (0, T.no)(null != (d = null == (t = e.data) ? void 0 : t.url) ? d : '', { options: { host: l } }),
                                                    b = (null == (a = e.data) ? void 0 : a.url) ? y : '';
                                                return {
                                                    major: null != (g = null == (r = e.data) || null == (i = r.major) ? void 0 : i.name) ? g : '',
                                                    name: null != (u = null == (n = e.data) ? void 0 : n.title) ? u : '',
                                                    artists: null != (c = null == (s = e.data) ? void 0 : s.artists.map((e) => e.name).join(', ')) ? c : '',
                                                    link: b,
                                                    albumId: null != (m = e.albumId) ? m : '',
                                                    trackId: null != (p = null == (o = e.data) ? void 0 : o.id) ? p : '',
                                                };
                                            }),
                                    };
                                return {
                                    data: n,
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
                        exportToExcel: (0, D.L3)(function* () {
                            let { modelActionsLogger: t } = (0, D._$)(e);
                            try {
                                let t = yield Promise.all([a.e(714), a.e(8473), a.e(7748)]).then(a.t.bind(a, 37032, 23)),
                                    { data: i, settings: r } = e.sheetDataPlaylist;
                                if (0 === i.content.length) return r3.F.ERROR;
                                return (
                                    yield new Promise((e) => {
                                        t.default([i], r, () => e());
                                    }),
                                    r3.F.OK
                                );
                            } catch (e) {
                                return (t.error(e), r3.F.ERROR);
                            }
                        }),
                        getAllPlaylistItems: (0, D.L3)(function* (t) {
                            let { batchSize: a } = t,
                                { playlist: i } = (0, P.M)(e),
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
                                (e.colorMajorMap = (0, D.wg)({})),
                                (e.duplicate = (0, D.wg)({})));
                        },
                    })),
                nk = D.gK.model('PlaylistItem', {
                    id: D.gK.union(D.gK.string, D.gK.number),
                    albumId: D.gK.maybeNull(D.gK.union(D.gK.string, D.gK.number)),
                    key: D.gK.string,
                    data: D.gK.maybeNull(er.v),
                    loadingState: D.gK.enumeration(Object.values(V.G)),
                }),
                nD = (e) => {
                    var t, a;
                    let i = (null == (t = e.tracks) ? void 0 : t.length)
                        ? null == (a = e.tracks)
                            ? void 0
                            : a.map((e, t) =>
                                  ((e, t) => {
                                      let [a, i] = e.split(':');
                                      return (0, D.wg)({ id: a || '', albumId: i || '', key: ''.concat(a, '-').concat(t), data: null, loadingState: V.G.IDLE });
                                  })(e, t),
                              )
                        : [];
                    return { id: e.id, name: e.name, tracks: (0, D.wg)(i) };
                },
                nP = D.gK.model('PlaylistFiltersItem', { id: D.gK.string, name: D.gK.string, tracks: D.gK.array(nk) }),
                n_ = D.gK
                    .compose(
                        D.gK.model('PlaylistPageFilters', {
                            items: D.gK.maybeNull(D.gK.array(nP)),
                            activeFilter: D.gK.maybe(D.gK.string),
                            activeFilterName: D.gK.maybeNull(D.gK.string),
                        }),
                        el.X,
                        O.p,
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
                            getFilters: (0, D.L3)(function* () {
                                var a, i;
                                let { filtersResource: r, modelActionsLogger: l } = (0, D._$)(e),
                                    { sonataState: n, playlist: s } = (0, P.M)(e);
                                if (e.isLoading || !(null == (a = s.items) ? void 0 : a.length) || !s.isFiltersAvailable) return;
                                let o = s.items.map((e) => String((0, Z.V)(e.id, e.albumId))) || [];
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let a = yield r.getTracksFilters({ trackIds: o });
                                    ((e.items = (0, D.wg)(
                                        ((e) => {
                                            let t = e.filters.map(nD);
                                            if (t.length < 3) return [];
                                            let a = t.find((e) => e.id === rd.Q.ALL);
                                            if (!a) return [];
                                            let i = t.filter((e) => e.tracks.length >= 8);
                                            return i.length < 2 ? [] : [a].concat(i.slice(0, 7));
                                        })(a),
                                    )),
                                        t.setActiveFilter(n.playlistFilter),
                                        t.getFilterName(n.playlistFilter || rd.Q.ALL));
                                    let l = null == (i = e.items) ? void 0 : i.find((t) => t.id === e.activeFilter);
                                    (l && (s.setItems(l.tracks), n.setUnloadedEntitiesData(nA(s.items))), (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (l.error(t), (e.loadingState = V.G.REJECT));
                                }
                            }),
                            getFilterName: (0, D.L3)(function* (t) {
                                let { filtersResource: a, modelActionsLogger: i } = (0, D._$)(e),
                                    { playlist: r } = (0, P.M)(e);
                                if (r.isFiltersAvailable)
                                    try {
                                        e.activeFilterName = (yield a.getFilterName({ filterId: t })).name;
                                    } catch (e) {
                                        i.error(e);
                                    }
                            }),
                            handleFilterClick(a) {
                                if (!(0, D._n)(e)) return;
                                let { sonataState: i, playlist: r } = (0, P.M)(e);
                                (t.setActiveFilter(a.id),
                                    t.getFilterName(a.id),
                                    r.setItems(e.activeFilter ? a.tracks : r.initialItems),
                                    i.setUnloadedEntitiesData(nA(r.items)));
                            },
                            setActiveFilter(t) {
                                t !== rd.Q.ALL ? (e.activeFilter = t) : (e.activeFilter = void 0);
                            },
                            resetFilter() {
                                let { sonataState: a, playlist: i } = (0, P.M)(e);
                                (e.activeFilter && (i.setItems(i.initialItems), a.setUnloadedEntitiesData(nA(i.items))), t.reset());
                            },
                            reset() {
                                (e.destroyItems([e.items]), (e.loadingState = V.G.IDLE), (e.activeFilter = void 0), (e.activeFilterName = null));
                            },
                        };
                        return t;
                    }),
                nO = D.gK
                    .compose(
                        D.gK.model('PlaylistPageSearch', {
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            text: D.gK.string,
                            playlistTrackIds: D.gK.maybeNull(D.gK.array(D.gK.string)),
                            suggestedTrackIds: D.gK.maybeNull(D.gK.array(D.gK.string)),
                            additionTrackInProggress: D.gK.maybeNull(D.gK.string),
                            tracks: D.gK.maybeNull(D.gK.array(er.v)),
                            isFocused: D.gK.optional(D.gK.boolean, !1),
                        }),
                        el.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === V.G.PENDING;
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
                            getTracksMeta: (0, D.L3)(function* () {
                                let { tracksResource: t, modelActionsLogger: a } = (0, D._$)(e),
                                    i = [...(e.playlistTrackIds || [])].concat(e.suggestedTrackIds || []);
                                try {
                                    let a = yield t.getTracksMeta({ trackIds: i, removeDuplicates: !0, withProgress: !0 });
                                    ((e.tracks = (0, D.wg)(null == a ? void 0 : a.map((e) => (0, tg.v)(e)))),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                } catch (e) {
                                    a.error(e);
                                }
                                return null;
                            }),
                            getTracks: (0, D.L3)(function* (a) {
                                let { uid: i, kind: r } = a,
                                    { searchPlaylistResource: l, modelActionsLogger: n } = (0, D._$)(e);
                                if (e.loadingState === V.G.PENDING || !e.hasText || !(0, D._n)(e)) return;
                                let { playlist: s } = (0, P.M)(e);
                                try {
                                    var o, d;
                                    let a;
                                    e.loadingState = V.G.PENDING;
                                    let { playlistTrackIds: n = [], suggestedTrackIds: g = [] } = yield l.getTrackIds({ uid: i, kind: r, part: e.text }),
                                        u =
                                            ((a = s.items),
                                            n.map((e) => {
                                                let t = a.find((t) => String(t.id) === e);
                                                return (null == t ? void 0 : t.albumId) ? ''.concat(e, ':').concat(t.albumId) : e;
                                            }));
                                    ((e.playlistTrackIds = (0, D.wg)(u)),
                                        (e.suggestedTrackIds = (0, D.wg)(g)),
                                        ((null == (o = e.playlistTrackIds) ? void 0 : o.length) || 0) + ((null == (d = e.suggestedTrackIds) ? void 0 : d.length) || 0) > 0
                                            ? t.getTracksMeta()
                                            : (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (n.error(t),
                                        t instanceof M.GX &&
                                            (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = M.X1.NOT_FOUND),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                            }),
                            setText(t) {
                                e.text = t;
                            },
                            setIdleState() {
                                e.loadingState = V.G.IDLE;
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
                                        (e.suggestedTrackIds = (0, D.wg)(null == (a = e.suggestedTrackIds) ? void 0 : a.filter((t) => t !== e.additionTrackInProggress))),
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
                                    (e.loadingState = V.G.IDLE),
                                    (e.isFocused = !1));
                            },
                        };
                        return t;
                    }),
                nw = D.gK
                    .compose(
                        D.gK.model('PlaylistPage', {
                            uuid: D.gK.maybeNull(D.gK.string),
                            meta: D.gK.maybeNull(lY),
                            items: D.gK.array(nk),
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            similarPlaylists: D.gK.array(eY.I),
                            initialItems: D.gK.array(nk),
                            shouldShowTrailerOnboarding: D.gK.maybeNull(D.gK.boolean),
                            editorFeature: nR,
                            search: nO,
                            filters: n_,
                            similarEntities: e0,
                        }),
                        eW,
                        el.X,
                    )
                    .views((e) => {
                        let t = {
                            getUrl(t) {
                                if (!e.uuid) return '';
                                let { href: a } = (0, ew.u)('/playlists/:playlistUuid', { params: { playlistUuid: e.uuid }, query: t });
                                return a;
                            },
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                            },
                            get isDisabled() {
                                var a;
                                return e.isResolved && (0 === e.items.length || !(null == (a = e.meta) ? void 0 : a.isAvailable));
                            },
                            get isNotFound() {
                                return e.isRejected && e.errorStatusCode === M.X1.NOT_FOUND;
                            },
                            get hasSimilarPlaylists() {
                                return t.isLoading || e.similarPlaylists.length > 0;
                            },
                            get isEmptyPlaylist() {
                                return e.isResolved && 0 === e.items.length;
                            },
                            get playbackEntitiesData() {
                                return nA(e.items);
                            },
                            get artistRecommendationsPromoImpId() {
                                let { experiments: t } = (0, P.M)(e);
                                return ed(t, _.z.WebNextPlaylistImpulseBanner);
                            },
                            get isSimilarEntitiesEnabled() {
                                let { experiments: t } = (0, P.M)(e);
                                return t.checkExperiment(_.z.WebNextWaveAgentExperiment, 'on');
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
                                var l, n, s, o, d, g, u, c, m, p;
                                return {
                                    isAvailable: null == (l = e.meta) ? void 0 : l.isAvailable,
                                    id: e.meta.id,
                                    uid: null == (n = e.meta) ? void 0 : n.uid,
                                    uuid: e.meta.uuid,
                                    kind: null == (s = e.meta) ? void 0 : s.kind,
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
                                var y;
                                if (!(0, D._n)(e)) return !1;
                                let { ugcUploadCenter: t } = (0, P.M)(e);
                                return !!(
                                    (null == (y = e.meta) ? void 0 : y.canUserChange) &&
                                    (e.items.length > 1 || t.getUploadingTracksByPlaylistKind(e.meta.kind).length > 0)
                                );
                            },
                            get itemsKeys() {
                                return e.items.map((e) => e.key);
                            },
                            get isFavouritePlaylist() {
                                var b;
                                return (null == (b = e.meta) ? void 0 : b.kind) === rg.j.LIKE;
                            },
                            get enableVariousAutoFlow() {
                                return !!e.filters.activeFilter;
                            },
                            get trackIds() {
                                return e.initialItems.map((e) => String((0, Z.V)(e.id, e.albumId)));
                            },
                            get isRewind2024Playlist() {
                                var v;
                                return (null == (v = e.meta) ? void 0 : v.generatedPlaylistType) === 'rewind2024';
                            },
                            get areAllTracksUploaded() {
                                return e.items.every((e) => e.loadingState === V.G.RESOLVE);
                            },
                            get shouldShowEmptyBlock() {
                                var E, S;
                                if (!(0, D._n)(e)) return !1;
                                let { ugcUploadCenter: a } = (0, P.M)(e),
                                    i = !!(null == (E = e.meta) ? void 0 : E.isOwnPlaylist),
                                    r = !!((null == (S = e.meta) ? void 0 : S.kind) && a.getUploadingTracksByPlaylistKind(e.meta.kind).length),
                                    l = !!e.search.hasText;
                                return t.isEmptyPlaylist && i && !r && !l;
                            },
                            get virtualListItemsCount() {
                                var K, I;
                                if (e.search.hasText) return 0;
                                return null != (I = null == (K = e.items) ? void 0 : K.length) ? I : 0;
                            },
                            get isFiltersAvailable() {
                                var L;
                                let { experiments: a } = (0, P.M)(e);
                                return !!(
                                    t.isFavouritePlaylist &&
                                    (null == (L = e.meta) ? void 0 : L.isOwnPlaylist) &&
                                    !a.checkExperiment(_.z.WebNextPlaylistFiltersDegradation, 'on')
                                );
                            },
                            get itemsForCopy() {
                                var T;
                                return null == (T = e.items) ? void 0 : T.map((e) => ({ id: String(e.id), albumId: e.albumId ? Number(e.albumId) : void 0 }));
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            afterAttach() {
                                (0, D.LF)(
                                    e,
                                    (0, nh.mJ)(
                                        () => e.isFiltersAvailable,
                                        (t) => {
                                            t || e.filters.resetFilter();
                                        },
                                    ),
                                );
                            },
                            getTracksByRange: (0, D.L3)(function* (t) {
                                var a, i;
                                let { startIndex: r, endIndex: l } = t,
                                    { tracksResource: n, modelActionsLogger: s } = (0, D._$)(e);
                                if (!(null == (a = e.meta) ? void 0 : a.uid) || !(null == (i = e.meta) ? void 0 : i.kind)) return null;
                                ((r = Math.max(0, r)), (l = Math.min(l, e.items.length)));
                                let o = ((e, t) => {
                                    let { startIndex: a, endIndex: i } = t,
                                        r = [];
                                    for (let t = a; t <= i; t++) {
                                        var l, n;
                                        ((null == (l = e[t]) ? void 0 : l.loadingState) === V.G.IDLE || (null == (n = e[t]) ? void 0 : n.loadingState) === V.G.REJECT) &&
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
                                        a && (a.loadingState = V.G.PENDING);
                                    });
                                    let i = yield n.getTracksMeta({ trackIds: a, withProgress: !0 });
                                    o.forEach((t, a) => {
                                        let r = null == i ? void 0 : i[a];
                                        if (e.items[t] && r) {
                                            var l, n;
                                            e.items[t] = {
                                                id: r.id,
                                                albumId: (null == (n = r.albums) || null == (l = n[0]) ? void 0 : l.id) || null,
                                                key: ''.concat(r.id, '-').concat(t),
                                                data: (0, tg.v)(r),
                                                loadingState: V.G.RESOLVE,
                                            };
                                        }
                                    });
                                } catch (t) {
                                    (s.error(t),
                                        o.forEach((t) => {
                                            let a = e.items[t];
                                            a && (a.loadingState = V.G.REJECT);
                                        }));
                                }
                                return null;
                            }),
                            updateData: (0, D.L3)(function* (a) {
                                var i, r;
                                if ((null == a ? void 0 : a.error) === 'not-found') return ((e.errorStatusCode = M.X1.NOT_FOUND), (e.loadingState = V.G.REJECT), null);
                                let { sonataState: l, playlist: n, experiments: s, user: o } = (0, P.M)(e);
                                return (
                                    (e.similarPlaylists = (0, D.wg)(null == (i = a.similarPlaylists) ? void 0 : i.map(nN))),
                                    (e.meta = (0, lV.Z)(a)),
                                    (null == (r = e.meta) ? void 0 : r.isOwnFavouritePlaylist) && (e.meta.visibility = o.settings.userMusicVisibility),
                                    (e.items = (0, D.wg)(
                                        a.tracks.map((e, t) => ({
                                            id: String(e.id),
                                            albumId: e.albumId || null,
                                            key: ''.concat(e.id, '-').concat(t),
                                            loadingState: V.G.IDLE,
                                        })),
                                    )),
                                    (e.initialItems = (0, nh.HO)(e.items)),
                                    l.setUnloadedEntitiesData(nA(e.items)),
                                    (null == s ? void 0 : s.checkExperiment(_.z.WebEditorsFeatures, 'on')) && n.editorFeature.getDuplicates(e.items),
                                    yield t.getTracksByRange({ startIndex: 0, endIndex: 10 })
                                );
                            }),
                            getPlaylistByUserIdAndKind: (0, D.L3)(function* (a) {
                                let { userId: i, playlistKind: r, resumeStream: l = !1, trackMetaType: n, preloadedPlaylist: s } = a,
                                    { usersResource: o, modelActionsLogger: d } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let a = s;
                                        if (
                                            (a || (a = yield o.getPlaylistWithTracksIds({ userId: i, playlistKind: r, resumeStream: l, trackMetaType: n })),
                                            (e.uuid = null == a ? void 0 : a.playlistUuid),
                                            'string' != typeof a.playlistUuid)
                                        ) {
                                            ((e.errorStatusCode = M.X1.NOT_FOUND), (e.loadingState = V.G.REJECT));
                                            return;
                                        }
                                        (yield t.updateData(a), (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (d.error(t),
                                            t instanceof M.GX &&
                                                (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = M.X1.NOT_FOUND),
                                            (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            getPlaylistByUuid: (0, D.L3)(function* (a) {
                                let { playlistUuid: i, richTracks: r = !1, resumeStream: l = !1, preloadedPlaylist: n } = a,
                                    { playlistResource: s, modelActionsLogger: o } = (0, D._$)(e);
                                if (((e.uuid = i), e.loadingState !== V.G.PENDING))
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let a = n;
                                        (a || (a = yield s.getPlaylist({ playlistUuid: i, resumeStream: l, richTracks: r })),
                                            yield t.updateData(a),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (o.error(t),
                                            t instanceof M.GX &&
                                                (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = M.X1.NOT_FOUND),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            getSimilarEntities: (0, D.L3)(function* (t) {
                                let { playlistResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                if (!e.similarEntities.isLoading)
                                    try {
                                        e.similarEntities.loadingState = eI.PENDING;
                                        let i = yield a.getSimilarEntities(t);
                                        ((e.similarEntities.data = eK(i)), (e.similarEntities.loadingState = eI.RESOLVE));
                                    } catch (t) {
                                        (i.error(t), (e.similarEntities.loadingState = eI.REJECT));
                                    }
                            }),
                            updatePlaylistTrackByUuid: (0, D.L3)(function* (a) {
                                let { playlistUuid: i, richTracks: r = !1, resumeStream: l = !1 } = a,
                                    { playlistResource: n, modelActionsLogger: s } = (0, D._$)(e);
                                e.uuid = i;
                                try {
                                    let a = yield n.getPlaylist({ playlistUuid: i, resumeStream: l, richTracks: r }),
                                        s = [];
                                    if (
                                        ((e.items = (0, D.wg)(
                                            a.tracks.map((t, a) => {
                                                var i, r;
                                                let l = String(t.id),
                                                    n = t.albumId || null;
                                                return l === (null == (i = e.items[a]) ? void 0 : i.id) && n === (null == (r = e.items[a]) ? void 0 : r.albumId)
                                                    ? e.items[a]
                                                    : (s.push(a),
                                                      { id: String(t.id), albumId: t.albumId || null, key: ''.concat(t.id, '-').concat(a), loadingState: V.G.IDLE });
                                            }),
                                        )),
                                        e.meta && ((e.meta.modified = a.modified), (e.meta.revision = a.revision), s.length))
                                    ) {
                                        let e = Math.min(...s),
                                            a = Math.max(...s);
                                        t.getTracksByRange({ startIndex: e, endIndex: a });
                                    }
                                    if ((e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE), (0, D._n)(e))) {
                                        let { sonataState: t } = (0, P.M)(e);
                                        t.setUnloadedEntitiesData(nA(e.items));
                                    }
                                } catch (t) {
                                    (s.error(t),
                                        t instanceof M.GX &&
                                            (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = M.X1.NOT_FOUND),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                            }),
                            moveTrack(t, a) {
                                let i = (0, nh.HO)(e.items[t]);
                                if (
                                    !(t < 0) &&
                                    !(a < 0) &&
                                    !(t >= e.items.length) &&
                                    !(a >= e.items.length) &&
                                    i &&
                                    (e.items.splice(t, 1), e.items.splice(a, 0, i), (0, D._n)(e))
                                ) {
                                    let { sonataState: t } = (0, P.M)(e);
                                    t.setUnloadedEntitiesData(nA(e.items));
                                }
                            },
                            removeTracksFromItems(t, a) {
                                if ((e.items.splice(t, a), (0, D._n)(e))) {
                                    let { sonataState: t } = (0, P.M)(e);
                                    t.setUnloadedEntitiesData(nA(e.items));
                                }
                            },
                            setItems(t) {
                                e.items = (0, D.wg)((0, nh.HO)(t));
                            },
                            setShouldShowTrailerOnboarding(t) {
                                e.shouldShowTrailerOnboarding = t;
                            },
                            reset() {
                                let { sonataState: t } = (0, P.M)(e);
                                (t.resetUnloadedEntitiesData(),
                                    (e.uuid = null),
                                    (e.loadingState = V.G.IDLE),
                                    (e.errorStatusCode = null),
                                    (e.shouldShowTrailerOnboarding = null),
                                    (e.similarEntities.data = void 0),
                                    (e.similarEntities.loadingState = eI.IDLE),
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
            var nG = a(41427),
                nM = a(65208),
                nU = a(66564);
            let nB = D.gK.model('SearchFilter', { id: D.gK.string, displayName: D.gK.string });
            var nV = a(14661),
                nx = a(45923);
            let nF = D.gK.model('Ugc'),
                nj = D.gK.compose(er.v, nF).named('UgcTrack'),
                nW = D.gK.model('SearchAlbum', { type: D.gK.literal(nV.n.ALBUM), data: e_.J }),
                nX = D.gK.model('SearchPlaylist', { type: D.gK.literal(nV.n.PLAYLIST), data: eY.I }),
                n$ = D.gK.model('SearchArtist', { type: D.gK.literal(nV.n.ARTIST), data: eO.P }),
                nY = D.gK.model('SearchUgcTrack', { type: D.gK.literal(nV.n.UGC_TRACK), data: nj }),
                nJ = D.gK.model('SearchTrack', { type: D.gK.literal(nV.n.TRACK), data: er.v }),
                nq = D.gK.model('SearchVibe', { type: D.gK.literal(nV.n.WAVE), data: eH.G }),
                nH = D.gK.model('SearchPodcast', { type: D.gK.literal(nV.n.PODCAST), data: e_.J }),
                nz = D.gK.model('SearchPodcastEpisode', { type: D.gK.literal(nV.n.PODCAST_EPISODE), data: er.v }),
                nQ = D.gK.model('SearchClip', { type: D.gK.literal(nV.n.CLIP), data: aD }),
                nZ = D.gK.model('SearchConcert', { type: D.gK.literal(nV.n.CONCERT), data: aK.a }),
                n0 = D.gK.union(nW, nX, n$, nJ, nY, nq, nH, nz, nQ, nZ),
                n1 = D.gK.model('SearchBestVibe', { type: D.gK.literal(nx.r.WAVE), data: eH.G }),
                n3 = D.gK.model('SearchBestPlaylist', { type: D.gK.literal(nx.r.PLAYLIST), data: eY.I }),
                n2 = D.gK.model('SearchBestArtist', { type: D.gK.literal(nx.r.ARTIST), data: eO.P }),
                n4 = D.gK.model('SearchBestPresave', { type: D.gK.literal(nx.r.UPCOMING), data: tO }),
                n5 = D.gK.model('SearchBestAlbum', { type: D.gK.literal(nx.r.ALBUM), data: e_.J }),
                n7 = D.gK.model('SearchBestRecentRelease', { type: D.gK.literal(nx.r.RECENT_RELEASE), data: e_.J }),
                n6 = D.gK.model('SearchBestConcert', { type: D.gK.literal(nx.r.CONCERT), data: aK.a }),
                n8 = D.gK.model('SearchBestTrack', { type: D.gK.literal(nx.r.TRACK), data: er.v }),
                n9 = D.gK.model('SearchBestPodcast', { type: D.gK.literal(nx.r.PODCAST), data: e_.J }),
                se = D.gK.model('SearchBestPodcastEpisode', { type: D.gK.literal(nx.r.PODCAST_EPISODE), data: er.v }),
                st = D.gK.model('SearchBestOverview', { type: D.gK.literal(nx.r.OVERVIEW), data: iR }),
                sa = D.gK.model('SearchBestNonMusic', { type: D.gK.literal(nx.r.NON_MUSIC), data: e_.J }),
                si = D.gK.model('SearchBestClip', { type: D.gK.literal(nx.r.CLIP), data: aD }),
                sr = D.gK.model('SearchBestBookChapter', { type: D.gK.literal(nx.r.BOOK_CHAPTER), data: er.v }),
                sl = D.gK.union(n5, n7, n1, n2, n6, n8, n9, se, st, sa, n4, n3, si, sr),
                sn = [nV.n.ARTIST, nV.n.ALBUM, nV.n.TRACK, nV.n.PLAYLIST, nV.n.WAVE, nV.n.PODCAST, nV.n.PODCAST_EPISODE],
                ss = [nV.n.ALBUM, nV.n.ARTIST, nV.n.PLAYLIST, nV.n.TRACK, nV.n.UGC_TRACK, nV.n.WAVE, nV.n.PODCAST, nV.n.PODCAST_EPISODE, nV.n.CLIP, nV.n.CONCERT],
                so = (e) => {
                    var t, a;
                    return (0, D.wg)({ ...(0, tg.v)(e), artists: null != (a = null == e || null == (t = e.artists) ? void 0 : t.map(ll.d)) ? a : [] });
                };
            var sd = a(93512);
            let sg = (e) => {
                    var t;
                    let { wave: a } = e;
                    return (0, D.wg)({
                        title: a.title,
                        description: a.subTitle,
                        seeds: null != (t = a.seeds) ? t : [''.concat(a.id.type, ':').concat(a.id.tag)],
                        backgroundColor: a.color,
                        imageUrl: a.image,
                        agent: (0, sd.K)(a.agent),
                    });
                },
                su = (e) => {
                    let { type: t } = e;
                    switch (t) {
                        case nV.n.UGC_TRACK:
                            return { type: t, data: so(e.track) };
                        case nV.n.TRACK:
                            return { type: t, data: (0, tg.v)(e.track) };
                        case nV.n.ARTIST:
                            return { type: t, data: (0, ll.d)(e.artist) };
                        case nV.n.PLAYLIST:
                            return { type: t, data: nN({ ...e.playlist, artists: [] }) };
                        case nV.n.ALBUM:
                            return { type: t, data: (0, e2.p)(e.album) };
                        case nV.n.WAVE:
                            return { type: t, data: sg(e) };
                        case nV.n.PODCAST:
                            return { type: t, data: (0, e2.p)(e.podcast) };
                        case nV.n.PODCAST_EPISODE:
                            return { type: t, data: (0, tg.v)(e.podcast_episode) };
                        default:
                            return null;
                    }
                };
            (n || (n = {})).QUERY_TO_VIBE = 'q2v_wave';
            let sc = D.gK.compose(D.gK.model('SearchHistoryPage', { items: D.gK.array(n0) }), O.p, el.X).actions((e) => ({
                    reset() {
                        e.destroyItems([e.items]);
                    },
                })),
                sm = D.gK
                    .model('SearchHistory', { loadingState: D.gK.enumeration(Object.values(V.G)), shouldUpdateHistory: D.gK.optional(D.gK.boolean, !1) })
                    .views((e) => ({
                        get hasCleared() {
                            return e.loadingState === V.G.RESOLVE;
                        },
                    }))
                    .actions((e) => ({
                        setShouldUpdateHistory(t) {
                            e.shouldUpdateHistory = t;
                        },
                        clear: (0, D.L3)(function* () {
                            if (!(0, D._n)(e)) return;
                            let { user: t } = (0, P.M)(e),
                                { usersResource: a, modelActionsLogger: i } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING && t.account.data.uid)
                                try {
                                    ((e.loadingState = V.G.PENDING), yield a.clearSearchHistory({ userId: t.account.data.uid }), (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            e.loadingState = V.G.IDLE;
                        },
                    })),
                sp = D.gK
                    .compose(
                        D.gK.model('SearchPage', {
                            searchCorrectedText: D.gK.maybeNull(D.gK.string),
                            searchRequestId: D.gK.optional(D.gK.string, ''),
                            bestResults: D.gK.array(sl),
                            historyPage: sc,
                            mixes: nM.Y,
                            landing: rH,
                            history: sm,
                            filters: D.gK.maybeNull(D.gK.array(nB)),
                            pagesLoader: (0, r2.I)(n0, { useAppendMode: !0 }),
                            q2vResults: D.gK.array(eH.G),
                        }),
                        O.p,
                        el.X,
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
                            getSearchResults: (0, D.L3)(function* (t) {
                                let { text: a, filter: i, page: r = 0 } = t;
                                if (r > 0 && !e.pagesLoader.isPageNeedToLoad(r)) return;
                                let { searchResource: l } = (0, D._$)(e),
                                    {
                                        settings: { isMobile: s },
                                        experiments: o,
                                        concerts: d,
                                    } = (0, P.M)(e),
                                    g = !o.checkExperiment(_.z.WebNextProductWithoutRecommendation, 'on'),
                                    u = o.checkExperiment(_.z.WebNextSearchConcerts, 'on'),
                                    c = i === nG.$.TOP,
                                    m = d.concertsLocationForRequest;
                                try {
                                    var p, y;
                                    ((e.loadingState = V.G.PENDING), e.pagesLoader.setPageState(r, V.G.PENDING));
                                    let t = yield l.getInstantMixedSearch({
                                        text: a,
                                        type: ((e, t) => {
                                            let { withClips: a, withConcerts: i, withWaves: r } = t,
                                                l = [...ss];
                                            return (
                                                e === nG.$.TOP && (l = l.filter((e) => e !== nV.n.UGC_TRACK)),
                                                a || (l = l.filter((e) => e !== nV.n.CLIP)),
                                                i || (l = l.filter((e) => e !== nV.n.CONCERT)),
                                                r || (l = l.filter((e) => e !== nV.n.WAVE)),
                                                l
                                            );
                                        })(i, { withClips: !s, withConcerts: u, withWaves: g }),
                                        filter: c ? void 0 : i,
                                        withLikesCount: !0,
                                        page: r,
                                        pageSize: nU.k,
                                        withBestResults: c,
                                        locations: m,
                                    });
                                    t.misspellResult && (e.searchCorrectedText = t.misspellResult);
                                    let o = [];
                                    (t.results &&
                                        t.results.length > 0 &&
                                        (o = t.results.map((e) => {
                                            switch (e.type) {
                                                case nV.n.ALBUM:
                                                    return { type: nV.n.ALBUM, data: (0, e2.p)(e.album) };
                                                case nV.n.ARTIST:
                                                    return { type: nV.n.ARTIST, data: (0, ll.d)(e.artist) };
                                                case nV.n.PLAYLIST:
                                                    return { type: nV.n.PLAYLIST, data: nN({ ...e.playlist, artists: [] }) };
                                                case nV.n.UGC_TRACK:
                                                    return { type: nV.n.UGC_TRACK, data: so(e.track) };
                                                case nV.n.TRACK:
                                                    return { type: nV.n.TRACK, data: (0, tg.v)(e.track) };
                                                case nV.n.WAVE:
                                                    return { type: nV.n.WAVE, data: sg(e) };
                                                case nV.n.PODCAST:
                                                    return { type: nV.n.PODCAST, data: (0, e2.p)(e.podcast) };
                                                case nV.n.CLIP:
                                                    return { type: nV.n.CLIP, data: lI(e.clip) };
                                                case nV.n.PODCAST_EPISODE:
                                                    return { type: nV.n.PODCAST_EPISODE, data: (0, tg.v)(e.podcast_episode) };
                                                case nV.n.CONCERT:
                                                    return { type: nV.n.CONCERT, data: (0, td.h)(e.concert.concert, e.concert.minPrice) };
                                            }
                                        })),
                                        (e.searchRequestId = t.searchRequestId),
                                        t.bestResults &&
                                            t.bestResults.length > 0 &&
                                            (e.bestResults = (0, D.wg)(
                                                t.bestResults
                                                    .map((e) => {
                                                        switch (e.type) {
                                                            case nx.r.ALBUM:
                                                                return {
                                                                    type: nx.r.ALBUM,
                                                                    data: (0, eu.s)({
                                                                        album: e.best_result_album.album,
                                                                        artists: e.best_result_album.artists,
                                                                        trailer: e.best_result_album.trailer,
                                                                    }),
                                                                };
                                                            case nx.r.PLAYLIST:
                                                                return {
                                                                    type: nx.r.PLAYLIST,
                                                                    data: (0, ey.b)({
                                                                        playlist: e.best_result_playlist.playlist,
                                                                        likesCount: e.best_result_playlist.likesCount,
                                                                        tracksCount: e.best_result_playlist.trackCount,
                                                                        trailer: e.best_result_playlist.trailer,
                                                                    }),
                                                                };
                                                            case nx.r.RECENT_RELEASE:
                                                                return {
                                                                    type: nx.r.RECENT_RELEASE,
                                                                    data: (0, eu.s)({
                                                                        album: e.best_result_recent_release.album,
                                                                        artists: e.best_result_recent_release.artists,
                                                                        trailer: e.best_result_recent_release.trailer,
                                                                    }),
                                                                };
                                                            case nx.r.WAVE:
                                                                return { type: nx.r.WAVE, data: (0, t3.e)(e.best_result_wave) };
                                                            case nx.r.ARTIST:
                                                                return {
                                                                    type: nx.r.ARTIST,
                                                                    data: (0, em.a)({
                                                                        artist: e.best_result_artist.artist,
                                                                        trailer: e.best_result_artist.trailer,
                                                                        likesCount: e.best_result_artist.likesCount,
                                                                    }),
                                                                };
                                                            case nx.r.UPCOMING:
                                                                return { type: nx.r.UPCOMING, data: tb(e.best_result_upcoming) };
                                                            case nx.r.CONCERT:
                                                                return { type: nx.r.CONCERT, data: le(e.best_result_concert) };
                                                            case nx.r.PODCAST:
                                                                return {
                                                                    type: nx.r.PODCAST,
                                                                    data: (0, eu.s)({ album: e.best_result_podcast.album, likesCount: e.best_result_podcast.likesCount }),
                                                                };
                                                            case nx.r.PODCAST_EPISODE:
                                                                return { type: nx.r.PODCAST_EPISODE, data: (0, tg.v)(e.best_result_podcast_episode) };
                                                            case nx.r.OVERVIEW:
                                                                return { type: nx.r.OVERVIEW, data: tU(e.best_result_overview) };
                                                            case nx.r.NON_MUSIC:
                                                                return {
                                                                    type: nx.r.NON_MUSIC,
                                                                    data: (0, eu.s)({
                                                                        album: e.best_result_non_music.album,
                                                                        artists: e.best_result_non_music.artists,
                                                                        releaseYear: e.best_result_non_music.releaseYear,
                                                                    }),
                                                                };
                                                            case nx.r.TRACK:
                                                                return { type: nx.r.TRACK, data: (0, tg.v)(e.best_result_track) };
                                                            case nx.r.CLIP:
                                                                return { type: nx.r.CLIP, data: lI(e.best_result_clip) };
                                                            case nx.r.BOOK_CHAPTER:
                                                                return { type: nx.r.BOOK_CHAPTER, data: (0, tg.v)(e.best_result_book_chapter) };
                                                        }
                                                    })
                                                    .filter((e) => e),
                                            )),
                                        (e.q2vResults = (0, D.wg)(
                                            (null != (p = t.q2vResults) ? p : []).map((e) => {
                                                let { wave: t, agent: a } = e[n.QUERY_TO_VIBE];
                                                return (0, eE.l)(t, a);
                                            }),
                                        )),
                                        t.filters && t.filters.length > 0 && (e.filters = (0, D.wg)(t.filters)),
                                        e.pagesLoader.setItems(o, {
                                            page: r,
                                            pager: { page: r, perPage: null != (y = t.perPage) ? y : nU.k, total: 0, lastPage: !!c || t.lastPage },
                                        }),
                                        (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    ((e.loadingState = V.G.REJECT), e.pagesLoader.setItems(null, { responseStatus: r3.F.ERROR, page: r }));
                                }
                            }),
                            getHistory: (0, D.L3)(function* (t) {
                                let { userId: a } = t;
                                if (e.historyPage.loadingState === V.G.PENDING) return;
                                let { usersResource: i, modelActionsLogger: r } = (0, D._$)(e);
                                try {
                                    e.historyPage.loadingState = V.G.PENDING;
                                    let t = yield i.getSearchHistory({ userId: a, supportedTypes: sn });
                                    ((e.historyPage.items = (0, D.wg)(t.map(su).filter((e) => e))), (e.historyPage.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t), (e.historyPage.loadingState = V.G.REJECT));
                                }
                            }),
                            clearHistory: (0, D.L3)(function* (t) {
                                let { userId: a } = t,
                                    { usersResource: i, modelActionsLogger: r } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        ((e.loadingState = V.G.PENDING), yield i.clearSearchHistory({ userId: a }), (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (r.error(t), (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            resetHistoryItems() {
                                e.historyPage.reset();
                            },
                            resetHistoryStateRequest() {
                                ((e.historyPage.loadingState = V.G.IDLE), e.historyPage.reset());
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
                                    (e.loadingState = V.G.IDLE),
                                    (e.filters = null),
                                    e.destroyItems([e.bestResults, e.q2vResults]),
                                    e.pagesLoader.reset());
                            },
                            sendFeedback: (0, D.L3)(function* (t) {
                                let { searchResource: a, modelActionsLogger: i } = (0, D._$)(e);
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
                            sendQ2vSuggestionFeedbacks: (0, D.L3)(function* () {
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
                                let { searchResource: l, modelActionsLogger: n } = (0, D._$)(e);
                                try {
                                    (yield l.sendQ2vSuggestionsFeedback({
                                        events: r.map((e) => {
                                            let { feedback: t } = e;
                                            return t;
                                        }),
                                    }),
                                        i(r, !0));
                                } catch (e) {
                                    (i(r, !1), n.error('[Search] Q2V suggestions feedback send error', { error: e }));
                                }
                            }),
                        };
                    }),
                sy = D.gK
                    .compose(
                        D.gK.model({
                            meta: D.gK.maybeNull(er.v),
                            similarTracks: D.gK.maybeNull(D.gK.array(er.v)),
                            prevEntityId: D.gK.maybeNull(D.gK.union(D.gK.string, D.gK.number)),
                            trackId: D.gK.maybeNull(D.gK.union(D.gK.string, D.gK.number)),
                            albumId: D.gK.maybeNull(D.gK.number),
                            isTrackPage: D.gK.optional(D.gK.boolean, !1),
                            withAnimation: D.gK.boolean,
                        }),
                        nd.q,
                        el.X,
                    )
                    .volatile(() => ({ lastTrackInfoTrack: void 0, lastTrackInfoSimilarTracks: void 0 }))
                    .views((e) => ({
                        get shouldReloadMeta() {
                            var t;
                            let a = e.trackId && e.albumId && (0, Z.V)(e.trackId, e.albumId);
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
                            (0, D._n)(e) &&
                                ((e.lastTrackInfoTrack === t.track && e.lastTrackInfoSimilarTracks === t.similarTracks && e.isResolved) ||
                                    ((e.meta = (0, tg.v)(t.track)),
                                    (e.similarTracks = (0, D.wg)(null == (a = t.similarTracks) ? void 0 : a.map((e) => (0, tg.v)(e)))),
                                    (e.loadingState = V.G.RESOLVE),
                                    (e.lastTrackInfoTrack = t.track),
                                    (e.lastTrackInfoSimilarTracks = t.similarTracks)));
                        },
                        setIsTrackPage(t) {
                            e.isTrackPage = !!t;
                        },
                        setAnimationState(t) {
                            e.withAnimation = t;
                        },
                        getData: (0, D.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (!e.trackId || e.loadingState === V.G.PENDING || e.shouldReloadMeta) return null;
                            try {
                                var i;
                                ((e.loadingState = V.G.PENDING), (e.meta = null));
                                let a = yield t.getFullInfoTrack({ trackId: e.trackId, albumId: e.albumId });
                                if (!a) return ((e.loadingState = V.G.REJECT), null);
                                ((e.meta = (0, tg.v)(a.track)),
                                    (e.similarTracks = (0, D.wg)(a.similarTracks.map((e) => (0, tg.v)(e)))),
                                    (e.prevEntityId = a.track.id),
                                    (null == (i = e.meta) ? void 0 : i.resolveAllDisclaimers) && (yield e.meta.resolveAllDisclaimers()),
                                    (e.loadingState = V.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.loadingState = V.G.REJECT));
                            }
                            return null;
                        }),
                        open(t) {
                            let { trackId: a, albumId: i } = t;
                            a && i && ((e.trackId === a && e.albumId === i && e.isOpened) || ((e.trackId = a), (e.albumId = i), (e.isOpened = !0)));
                        },
                        reset() {
                            e.loadingState = V.G.IDLE;
                        },
                    }))
                    .named('TrackPage');
            var sb = a(38147),
                sv = a(26208);
            let sE = D.gK
                    .model('BaseAdvertBanner', { type: D.gK.enumeration(Object.values(sb.h)), noAds: D.gK.boolean, hasError: D.gK.boolean, isShowBanner: D.gK.boolean })
                    .views((e) => ({
                        get isBaseVisible() {
                            if (e.noAds || e.hasError || !e.isShowBanner) return !1;
                            let { advertBanners: t } = (0, P.M)(e);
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
                            ((e.type = sb.h.EMPTY), (e.noAds = !1), (e.isShowBanner = !0), (e.hasError = !1));
                        },
                    })),
                sS = sE
                    .extend((e) => ({
                        views: {
                            get isVisible() {
                                let { advert: t, experiments: a } = (0, P.M)(e);
                                if (
                                    !a.checkExperiment(_.z.WebNextBrandedPlaylistsAxe, 'on') ||
                                    L.NN ||
                                    e.noAds ||
                                    e.hasError ||
                                    !e.isShowBanner ||
                                    (e.type !== sb.h.EMPTY && e.type !== sb.h.BRANDING) ||
                                    t.isAdvertDisabled(sv.f.AXE_ENTITY_BRANDING)
                                )
                                    return !1;
                                return !0;
                            },
                        },
                    }))
                    .named('BrandedEntityAxeBanner'),
                sK = sE
                    .extend((e) => ({
                        views: {
                            get isVisible() {
                                let { advert: t, settings: a, user: i } = (0, P.M)(e);
                                if (!e.noAds && !e.hasError && e.type === sb.h.BRANDING) return !a.isMobile;
                                if (e.noAds || e.hasError || e.type !== sb.h.BRANDING || t.isAdvertDisabled(sv.f.PLAYLIST_BRANDING)) return !1;
                                return !i.hasPlus && !a.isMobile;
                            },
                        },
                    }))
                    .named('BrandedPlaylistBanner');
            var sI = a(71774),
                sL = a(28870);
            let sT = D.gK.model('BrandedPlayerDisclaimer', { advertiser: D.gK.string, token: D.gK.string }),
                sh = D.gK.model('BrandedPlayerModal', {
                    imageUri: D.gK.maybeNull(D.gK.string),
                    content: D.gK.string,
                    primaryHref: D.gK.string,
                    shouldShowSecondaryButton: D.gK.boolean,
                    secondaryText: D.gK.maybeNull(D.gK.string),
                }),
                sN = D.gK.model('BrandedPlayerProgressBar', { color: D.gK.maybe(D.gK.string) }),
                sA = D.gK.model('BrandedPlayerData', { thumb: sL.K, progressBar: D.gK.maybeNull(sN), modal: D.gK.maybeNull(sh), disclaimer: D.gK.maybeNull(sT) }),
                sf = D.gK
                    .compose(D.gK.model('BrandedPlayerBanner', { data: D.gK.maybeNull(sA), modal: nd.q }), sE)
                    .views((e) => ({
                        get isVisible() {
                            let { advert: t, settings: a, user: i } = (0, P.M)(e);
                            if (e.noAds || e.hasError || t.isAdvertDisabled(sv.f.PLAYER_BRANDING)) return !1;
                            return !i.hasPlus && !a.isMobile;
                        },
                    }))
                    .actions((e) => ({
                        setData: (t) => {
                            let { settings: a } = (0, P.M)(e);
                            (a.setCustomPlayerThumb(sI.T.BRANDED), (e.data = (0, D.wg)(t)));
                        },
                    })),
                sC = sE
                    .views((e) => ({
                        get isVisible() {
                            if (!e.isBaseVisible) return !1;
                            let {
                                    advert: t,
                                    advertBanners: {
                                        banners: { brandedPlaylistBanner: a, brandedEntityAxeBanner: i },
                                    },
                                } = (0, P.M)(e),
                                r = t.isAdvertDisabled(sv.f.SIDE_BANNER);
                            return !a.isVisible && !i.isVisible && !r;
                        },
                    }))
                    .named('SideAdvertBanner'),
                sR = sE
                    .views((e) => {
                        let t = {
                            get isTouchTopAdvertEnabled() {
                                let { advert: t, settings: a } = (0, P.M)(e),
                                    i = t.isAdvertDisabled(sv.f.TOUCH_BANNER);
                                return a.isMobile && !i;
                            },
                            get isVisible() {
                                var a;
                                if (!e.isBaseVisible) return !1;
                                let {
                                        advert: i,
                                        settings: r,
                                        advertBanners: {
                                            banners: { brandedPlaylistBanner: l, brandedEntityAxeBanner: n },
                                        },
                                    } = (0, P.M)(e),
                                    s = i.isAdvertDisabled(sv.f.TOP_BANNER),
                                    o = l.isVisible || n.isVisible;
                                return !(null == (a = r.browserInfo) ? void 0 : a.isTouch) && !t.isTouchTopAdvertEnabled && !o && !s;
                            },
                        };
                        return t;
                    })
                    .named('TopAdvertBanner'),
                sk = D.gK
                    .model('AdvertBanners', {
                        banners: D.gK.model({
                            topAdvertBanner: sR,
                            sideAdvertBanner: sC,
                            brandedPlaylistBanner: sK,
                            brandedPlayerBanner: sf,
                            brandedEntityAxeBanner: sS,
                        }),
                    })
                    .views((e) => {
                        let t = {
                            get values() {
                                return [e.banners.topAdvertBanner, e.banners.sideAdvertBanner, e.banners.brandedPlaylistBanner, e.banners.brandedEntityAxeBanner];
                            },
                            get hasBranding() {
                                return t.values.some((e) => e.type === sb.h.BRANDING);
                            },
                            isVisible(e) {
                                if (e === sb.h.EMPTY) return !0;
                                let a = t.values.filter((e) => e.type !== sb.h.EMPTY);
                                return e === sb.h.DIRECT ? a.every((e) => e.type === sb.h.DIRECT) : e !== sb.h.CREATIVE || a.every((e) => e.type !== sb.h.BRANDING);
                            },
                        };
                        return t;
                    });
            var sD = a(2258);
            !(function (e) {
                ((e.BAR_BELOW = 'barBellow'), (e.FULLSCREEN = 'fullscreen'));
            })(s || (s = {}));
            let sP = (e) => {
                    let { text: t, textColor: a, color: i, action: r } = e;
                    return (0, D.wg)({
                        text: t || null,
                        textColor: a || null,
                        color: i || null,
                        action:
                            r &&
                            ((e) => {
                                let { id: t, type: a, value: i, communicationId: r } = e;
                                return (0, D.wg)({ id: t || null, type: a || null, value: i || null, communicationId: r || null });
                            })(r),
                    });
                },
                s_ = (e) => {
                    let { bgUrl: t, bgColor: a, title: i, text: r, titleColor: l, textColor: n, imageUrl: s, buttons: o, advDisclaimer: d } = e;
                    return (0, D.wg)({
                        bgUrl: t || null,
                        bgColor: a || null,
                        title: i || null,
                        text: r || null,
                        titleColor: l || null,
                        textColor: n || null,
                        imageUrl: s || null,
                        buttons: o.filter((e) => e.text).map(sP),
                        advDisclaimer: d || null,
                    });
                },
                sO = (e) => {
                    let {
                        isModal: t,
                        withShadow: a,
                        closeActionId: i,
                        bgUrl: r,
                        bgUrlLarge: l,
                        bgColor: n,
                        logoUrl: s,
                        title: o,
                        text: d,
                        titleColor: g,
                        textColor: u,
                        buttons: c,
                        disclaimer: m,
                        disclaimerColor: p,
                        advDisclaimer: y,
                    } = e;
                    return (0, D.wg)({
                        isModal: (0, T.G4)(t),
                        withShadow: (0, T.G4)(a),
                        closeActionId: i || null,
                        bgUrl: r || null,
                        bgUrlLarge: l || null,
                        bgColor: n || null,
                        logoUrl: s || null,
                        title: o || null,
                        text: d || null,
                        titleColor: g || null,
                        textColor: u || null,
                        buttons: c.filter((e) => e.text).map(sP),
                        disclaimer: m || null,
                        disclaimerColor: p || null,
                        advDisclaimer: y || null,
                    });
                };
            var sw = a(30283),
                sG = a(3474);
            let sM = D.gK.model('CommunicationModalContentModel', {
                    isModal: D.gK.boolean,
                    withShadow: D.gK.boolean,
                    closeActionId: D.gK.maybeNull(D.gK.string),
                    bgUrl: D.gK.maybeNull(D.gK.string),
                    bgUrlLarge: D.gK.maybeNull(D.gK.string),
                    bgColor: D.gK.maybeNull(D.gK.string),
                    logoUrl: D.gK.maybeNull(D.gK.string),
                    title: D.gK.maybeNull(D.gK.string),
                    titleColor: D.gK.maybeNull(D.gK.string),
                    text: D.gK.maybeNull(D.gK.string),
                    textColor: D.gK.maybeNull(D.gK.string),
                    buttons: D.gK.array(sG._),
                    disclaimer: D.gK.maybeNull(D.gK.string),
                    disclaimerColor: D.gK.maybeNull(D.gK.string),
                    advDisclaimer: D.gK.maybeNull(D.gK.string),
                }),
                sU = D.gK.model('CommunicationModal', {
                    anchorId: D.gK.enumeration(Object.values(sD.v)),
                    screenId: D.gK.string,
                    content: sM,
                    feedbackToken: D.gK.maybeNull(D.gK.string),
                }),
                sB = nd.q
                    .props({ anchorId: D.gK.maybe(D.gK.enumeration(Object.values(sD.v))), list: D.gK.array(sU) })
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
                sV = D.gK.model('CommunicationList', { barBelow: sw.t, modal: sB }),
                sx = D.gK
                    .model('Communication', { loadingState: D.gK.enumeration(Object.values(V.G)), list: D.gK.maybe(sV), errorStatusCode: D.gK.maybeNull(D.gK.number) })
                    .volatile(() => ({ isRecommendationsNotificationDismissed: !1 }))
                    .views((e) => ({
                        get isReadyToShowModal() {
                            var t;
                            let { paywall: a } = (0, P.M)(e),
                                i = null == (t = e.list) ? void 0 : t.modal;
                            return !!((null == i ? void 0 : i.modalItem) && !i.wasOpened && a.isPassed);
                        },
                        get isReadyToShowBarBelow() {
                            var a;
                            let { paywall: t } = (0, P.M)(e),
                                i = null == (a = e.list) ? void 0 : a.barBelow;
                            return !!((null == i ? void 0 : i.barBelowItem) && !i.wasShown && t.isPassed);
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            dismissRecommendationsNotification() {
                                e.isRecommendationsNotificationDismissed = !0;
                            },
                            getData: (0, D.L3)(function* () {
                                let { dynamicPagesResource: t, modelActionsLogger: a } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING && e.loadingState !== V.G.RESOLVE)
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let a = yield t.getTriggersV2({ anchorIds: Object.values(sD.v) });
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
                                                                case s.BAR_BELOW:
                                                                    return void e.triggers.forEach((e) => {
                                                                        t.push(
                                                                            ((e) => {
                                                                                let t = 'data' in e ? s_(e.data) : s_(e.div),
                                                                                    a = 'feedbackToken' in e ? e.feedbackToken : null,
                                                                                    i = 'anchorId' in e ? e.anchorId : sD.v.ON_START_BAR_BELOW;
                                                                                return (0, D.wg)({ anchorId: i, screenId: e.screenId, content: t, feedbackToken: a });
                                                                            })(e),
                                                                        );
                                                                    });
                                                                case s.FULLSCREEN:
                                                                    return void e.triggers.forEach((e) => {
                                                                        a.push(
                                                                            ((e) => {
                                                                                let t = 'data' in e ? sO(e.data) : sO(e.div),
                                                                                    a = 'feedbackToken' in e ? e.feedbackToken : null,
                                                                                    i = 'anchorId' in e ? e.anchorId : sD.v.ON_START_FULLSCREEN;
                                                                                return (0, D.wg)({ anchorId: i, screenId: e.screenId, content: t, feedbackToken: a });
                                                                            })(e),
                                                                        );
                                                                    });
                                                            }
                                                        }),
                                                        (0, D.wg)({ barBelow: { list: t }, modal: { list: a } })
                                                    );
                                                })(a)),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE),
                                            !e.list)
                                        )
                                            return;
                                        let { barBelow: i, modal: r } = e.list;
                                        (i.setAnchorId(sD.v.ON_START_BAR_BELOW), r.setAnchorId(sD.v.ON_START_FULLSCREEN));
                                    } catch (t) {
                                        (a.error(t),
                                            t instanceof M.GX &&
                                                (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = M.X1.NOT_FOUND),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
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
                            shown: (0, D.L3)(function* (t, a, i) {
                                let { dynamicPagesResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                try {
                                    i && (yield r.shownV2({ anchorIds: [t], feedbackToken: i }));
                                } catch (e) {
                                    l.error(e);
                                }
                            }),
                            action: (0, D.L3)(function* (t, a, i, r) {
                                let { dynamicPagesResource: l, modelActionsLogger: n } = (0, D._$)(e);
                                try {
                                    r && (yield l.actionV2({ anchorIds: [t], actionId: i, feedbackToken: r }));
                                } catch (e) {
                                    n.error(e);
                                }
                            }),
                        };
                        return t;
                    });
            var sF = a(18593),
                sj = a(25918);
            let sW = D.gK
                    .model('ContinueListen', {
                        track: D.gK.maybe(er.v),
                        trackIndex: D.gK.maybe(D.gK.number),
                        contextType: D.gK.maybeNull(D.gK.enumeration(Object.values(sF.K))),
                        contextId: D.gK.maybeNull(D.gK.union(D.gK.string, D.gK.number)),
                        albumDuration: D.gK.maybe(D.gK.number),
                        albumStreamProgress: D.gK.optional(sj.B, { endPositionSec: 0 }),
                        trackTempStreamProgress: D.gK.optional(sj.B, { endPositionSec: 0 }),
                    })
                    .actions((e) => ({
                        saveTrack: (t) => {
                            let { contextType: a, contextId: i, track: r, isDefaultTrack: l } = t;
                            (l && e.track) || ((e.contextType = a), (e.contextId = i), (e.track = (0, D.wg)((0, nh.HO)(r))));
                        },
                        saveTrackIndex: (t) => {
                            e.trackIndex = t;
                        },
                        saveAlbumDuration: (t) => {
                            e.albumDuration = t;
                        },
                    })),
                sX = D.gK
                    .model({ modal: nd.q })
                    .views((e) => ({
                        shouldShow() {
                            var t;
                            let { experiments: a, user: i, settings: r } = (0, P.M)(e),
                                { sessionStorage: l } = (0, D._$)(e);
                            if (!i.hasPlus || !(null == (t = r.browserInfo) ? void 0 : t.isMobile) || !a.checkExperiment(_.z.WebNextDownloadAppFullscreen, 'on'))
                                return !1;
                            let n = l.get(nl.c.DownloadMobileApp);
                            return null == n || !n.shown;
                        },
                    }))
                    .actions((e) => ({
                        openModal() {
                            var t;
                            let { localStorage: a, sessionStorage: i } = (0, D._$)(e);
                            if (!(null == (t = a.get(nl.c.DownloadMobileApp)) ? void 0 : t.shown)) {
                                (e.modal.open(), a.set(nl.c.DownloadMobileApp, { shown: !0 }), i.set(nl.c.DownloadMobileApp, { shown: !0 }));
                                return;
                            }
                            (setTimeout(() => {
                                e.modal.open();
                            }, 5e3),
                                i.set(nl.c.DownloadMobileApp, { shown: !0 }));
                        },
                    }));
            var s$ = a(11028),
                sY = a(64184);
            let sJ = D.gK.model('FamilyInviteInfoModel', { name: D.gK.string, avatarUrl: D.gK.string }),
                sq = D.gK
                    .model('FamilyInviteModel', {
                        info: D.gK.model({ loadingState: D.gK.enumeration(Object.values(V.G)), data: D.gK.maybeNull(sJ) }),
                        acceptanceLoadingState: D.gK.enumeration(Object.values(V.G)),
                        isSuccess: D.gK.maybe(D.gK.boolean),
                        modal: nd.q,
                        step: D.gK.enumeration('Step', Object.values(sY._)),
                        inviteId: D.gK.maybeNull(D.gK.string),
                        error: D.gK.maybeNull(D.gK.enumeration(Object.values(s$.C))),
                    })
                    .views((e) => ({
                        get hasError() {
                            return !!e.error;
                        },
                        get isInfoShimmerVisible() {
                            return e.info.loadingState === V.G.IDLE || e.info.loadingState === V.G.PENDING;
                        },
                        get isInfoShimmerActive() {
                            return e.info.loadingState === V.G.PENDING;
                        },
                        get isAcceptanceActive() {
                            return e.acceptanceLoadingState === V.G.PENDING;
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            start(a) {
                                (t.setInviteId(a), e.modal.open(), t.getInviteInfo());
                            },
                            retry: (0, D.L3)(function* () {
                                (t.setError(null), t.toggleStepInfo(), e.info.loadingState !== V.G.RESOLVE && (yield t.getInviteInfo()));
                            }),
                            getInviteInfo: (0, D.L3)(function* () {
                                let { familyResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                if (e.inviteId && e.info.loadingState !== V.G.PENDING)
                                    try {
                                        e.info.loadingState = V.G.PENDING;
                                        let i = { inviteId: e.inviteId },
                                            r = yield a.getInviteInfo(i);
                                        if (!r.hasPlus) {
                                            (t.setError(s$.C.SUBSCRIPTION_IS_NOT_AVAILABLE), (e.info.loadingState = V.G.RESOLVE));
                                            return;
                                        }
                                        ((e.info.data = ((e) => {
                                            let { name: t, avatarUrl: a } = e;
                                            return (0, D.wg)({ name: t, avatarUrl: a });
                                        })(r)),
                                            (e.info.loadingState = V.G.RESOLVE));
                                    } catch (a) {
                                        if (((e.info.loadingState = V.G.REJECT), i.error(a), a instanceof M.GX && a.statusCode === M.X1.BAD_REQUEST))
                                            return void t.setError(s$.C.INVITATION_IS_INVALID);
                                        t.setError(s$.C.UNKNOWN);
                                    }
                            }),
                            acceptInvite: (0, D.L3)(function* () {
                                let { familyResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                if (e.inviteId && e.acceptanceLoadingState !== V.G.PENDING)
                                    try {
                                        e.acceptanceLoadingState = V.G.PENDING;
                                        let i = { inviteId: e.inviteId };
                                        (yield a.acceptInvite(i), (e.acceptanceLoadingState = V.G.RESOLVE), t.toggleStateSuccessTrue());
                                    } catch (a) {
                                        if (((e.acceptanceLoadingState = V.G.REJECT), i.error(a), a instanceof M.GX && a.statusCode === M.X1.BAD_REQUEST))
                                            return void t.setError(s$.C.INVITATION_IS_INVALID);
                                        t.setError(s$.C.UNKNOWN);
                                    }
                            }),
                            toggleStepInfo() {
                                e.step = sY._.INFO;
                            },
                            toggleStepSuccess() {
                                e.step = sY._.SUCCESS;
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
                                ((e.acceptanceLoadingState = V.G.IDLE),
                                    (e.error = null),
                                    (e.info.loadingState = V.G.IDLE),
                                    (e.info.data = null),
                                    (e.inviteId = null),
                                    (e.step = sY._.INFO),
                                    (e.isSuccess = !1));
                            },
                        };
                        return t;
                    }),
                sH = (e) => {
                    switch (e.type) {
                        case eg._.MIX_CARD_ITEM:
                            return (0, D.wg)({ type: eg._.MIX_CARD_ITEM, data: t6(e.data) });
                        case eg._.NON_MUSIC_ALBUM_ITEM:
                            return tK({ album: e.data.album, likesCount: e.data.likesCount, bookmateOptionRequired: e.data.bookmateOptionRequired });
                        case eg._.ALBUM_ITEM:
                            return ec(e.data.album, e.data.artists, e.data.trailer);
                        case eg._.CHART_ALBUM_ITEM:
                            let t, a, i, r;
                            return (
                                (t = e.data.album),
                                (a = e.data.chart),
                                (i = e.data.likesCount),
                                (r = e.data.trailer),
                                { type: eg._.CHART_ALBUM_ITEM, data: (0, eu.s)({ album: t, chart: a, likesCount: i, trailer: r }) }
                            );
                        case eg._.ARTIST_ITEM:
                            return ep(e.data.artist, e.data.trailer);
                        case eg._.PLAYLIST_ITEM:
                            return ev(e.data.playlist, e.data.trailer);
                        case eg._.PERSONAL_PLAYLIST_ITEM:
                            return ar(e);
                        case eg._.LIKED_PLAYLIST_ITEM:
                            return eb({ playlist: e.data.playlist, likesCount: e.data.likesCount, trailer: e.data.trailer });
                    }
                },
                sz = D.gK.model('LandingChartAlbumItem', { type: D.gK.literal(eg._.CHART_ALBUM_ITEM), data: e_.J }),
                sQ = D.gK.model('LandingMixCardItemModel', { type: D.gK.literal(eg._.MIX_CARD_ITEM), data: iq }),
                sZ = D.gK.union(eX, e$, eq, rn, eJ, sz, a1, sQ),
                s0 = D.gK
                    .compose(D.gK.model('LandingBlockEntities', { title: D.gK.maybeNull(D.gK.string), items: D.gK.array(sZ) }), el.X)
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                        },
                        get isNotFound() {
                            return e.isRejected;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* (t) {
                            let { blockId: a } = t,
                                { landingResource: i, modelActionsLogger: r } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let t = yield i.getBlockEntities({ blockId: a, page: 0, pageSize: 100 });
                                    ((e.title = t.title), (e.items = (0, D.wg)(t.items.map(sH))), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE), (e.items = (0, D.wg)([])), (e.title = null));
                        },
                    }));
            var s1 = a(70030);
            let s3 = rq
                    .props({
                        id: D.gK.optional(D.gK.string, ''),
                        title: D.gK.optional(D.gK.string, ''),
                        skeletonMeta: D.gK.maybe(D.gK.frozen()),
                        preloadedBlocksMeta: D.gK.maybe(D.gK.frozen()),
                    })
                    .views((e) => {
                        let t = {
                            get isLoaded() {
                                return e.loadingState === V.G.RESOLVE || e.loadingState === V.G.REJECT;
                            },
                            get isSkeletonCreated() {
                                let { landingSdk: t } = (0, D._$)(e);
                                return !!t.skeleton;
                            },
                            get isNeededToInit() {
                                let { loadingState: a } = e;
                                return a === V.G.IDLE || (a === V.G.RESOLVE && !!e.skeletonMeta && !t.isSkeletonCreated);
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let { landingSdk: t, modelActionsLogger: a } = (0, D._$)(e),
                            i = {
                                loadAndCreateSkeleton: (0, D.L3)(function* (i) {
                                    let { preloadBlocksCount: r, skeletonData: l } = i;
                                    if (e.loadingState !== V.G.PENDING) {
                                        e.loadingState = V.G.PENDING;
                                        try {
                                            var n;
                                            if ((yield t.loadAndCreateSkeleton({ data: l }), null == (n = t.skeleton) ? void 0 : n.data.meta)) {
                                                let { blocks: a, id: i, title: r } = t.skeleton.data.meta,
                                                    l = tJ(a);
                                                ((e.id = i),
                                                    (e.title = r),
                                                    (e.meta = (0, D.wg)(l.meta)),
                                                    (e.upperBlocks = (0, D.wg)(l.upperBlocks)),
                                                    (e.tabs.data = (0, D.wg)(l.tabs.data)),
                                                    (e.skeletonMeta = t.skeleton.data.meta));
                                            }
                                            (t.skeleton, e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                        } catch (t) {
                                            (a.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                        }
                                    }
                                }),
                                createSkeleton(i) {
                                    let { skeletonData: r } = i;
                                    if (e.loadingState !== V.G.PENDING && e.skeletonMeta) {
                                        e.loadingState = V.G.PENDING;
                                        try {
                                            (t.createSkeleton({ data: { ...r, meta: e.skeletonMeta }, preloadedBlocksMeta: e.preloadedBlocksMeta }),
                                                (e.loadingState = V.G.RESOLVE));
                                        } catch (t) {
                                            (a.error(t), (e.loadingState = V.G.REJECT));
                                        }
                                    }
                                },
                                syncLoadedSdkBlocks() {
                                    var a, r, l, n;
                                    let s = (e) => {
                                        var a, r;
                                        if ((0, ts.Q)(e)) {
                                            null == (r = e.data) || r.blocks.forEach(s);
                                            return;
                                        }
                                        let l = null == (a = t.skeleton) ? void 0 : a.getNodeById(e.id);
                                        l && i.handleSdkBlockUpdate(e, l, l.state.loadingStatus.value);
                                    };
                                    (null == (a = e.upperBlocks) || a.forEach(s), null == (r = e.tabs.data) || r.forEach((e) => e.blocks.forEach(s)));
                                    let o = null == (n = t.skeleton) || null == (l = n.root) ? void 0 : l.getTabsBlock();
                                    o && i.handleSdkTabsBlockUpdate(o, o.state.loadingStatus.value);
                                },
                                handleSdkBlockUpdate(e, t, a) {
                                    switch (a) {
                                        case s1.rl.IDLE:
                                            e.loadingState = eI.IDLE;
                                            break;
                                        case s1.rl.PENDING:
                                            e.loadingState = eI.PENDING;
                                            break;
                                        case s1.rl.REJECT:
                                            e.loadingState = eI.REJECT;
                                            break;
                                        case s1.rl.RESOLVE:
                                            ((e.loadingState = eI.RESOLVE),
                                                (e.data = ((e, t) => {
                                                    if (t.data.meta)
                                                        switch (t.data.type) {
                                                            case eL.t.LIKES_AND_HISTORY:
                                                                return t7(t.data.meta);
                                                            case eL.t.CHART_TRACKS:
                                                                return tm(t.data.meta);
                                                            case eL.t.NEW_RELEASES:
                                                            case eL.t.EDITORIAL_NEW_RELEASES:
                                                                return at(t.data.meta);
                                                            case eL.t.NEW_PLAYLISTS:
                                                            case eL.t.EDITORIAL_COMPILATION:
                                                            case eL.t.RECOMMENDED_PLAYLISTS:
                                                            case eL.t.META_TAG_POPULAR_PLAYLISTS:
                                                            case eL.t.META_TAG_NEW_ALBUMS:
                                                            case eL.t.META_TAG_PLAYLISTS:
                                                            case eL.t.MICRO_GENRE_ALBUMS:
                                                            case eL.t.META_TAG_ALBUMS:
                                                            case eL.t.ARTIST_PLAYLISTS:
                                                            case eL.t.ARTIST_ALBUMS:
                                                            case eL.t.ARTIST_COMPILATIONS:
                                                            case eL.t.ARTIST_STUDIO_ALBUMS:
                                                            case eL.t.ARTIST_SIMILAR_ENTITIES:
                                                            case eL.t.COLLECTION_SIMILAR_ENTITIES:
                                                                return eK(t.data.meta);
                                                            case eL.t.WAVES:
                                                            case eL.t.SETS_BY_WAVES:
                                                                return am(t.data.meta);
                                                            case eL.t.WAVES_AGENT:
                                                            case eL.t.SETS_BY_WAVES_AGENT:
                                                                return ac(t.data.meta);
                                                            case eL.t.EDITORIAL_WAVES:
                                                            case eL.t.META_TAG_WAVE:
                                                            case eL.t.MICRO_GENRE_WAVE:
                                                            case eL.t.MICRO_GENRE_SIMILAR_WAVE:
                                                            case eL.t.META_TAG_SIMILAR_WAVE:
                                                                return t2(t.data.meta);
                                                            case eL.t.EDITORIAL_WAVES_AGENT:
                                                            case eL.t.META_TAG_WAVE_AGENT:
                                                            case eL.t.MICRO_GENRE_WAVE_AGENT:
                                                            case eL.t.MICRO_GENRE_SIMILAR_WAVE_AGENT:
                                                            case eL.t.META_TAG_SIMILAR_WAVE_AGENT:
                                                                return t1(t.data.meta);
                                                            case eL.t.EDITORIAL_PROMOTIONS:
                                                                return as(t.data.meta);
                                                            case eL.t.ITEM_LIST:
                                                                return t5(t.data.meta);
                                                            case eL.t.MIXES_GRID:
                                                            case eL.t.MIXES_MUSIC:
                                                                return t8(t.data.meta);
                                                            case eL.t.NEUROMUSIC:
                                                                return ae(t.data.meta);
                                                            case eL.t.CONCERTS_TOP:
                                                            case eL.t.CONCERTS_PERSONAL:
                                                            case eL.t.EDITORIAL_CONCERTS:
                                                            case eL.t.VIEWED_CONCERTS:
                                                                return tH(t.data.meta);
                                                            case eL.t.OPEN_PLAYLIST:
                                                            case eL.t.SMART_OPEN_PLAYLIST:
                                                            case eL.t.NON_MUSIC_OPEN_PLAYLIST:
                                                                return ai(t.data.meta, e.id);
                                                            case eL.t.COLLECTION_PLAYLIST_WITH_LIKES:
                                                                return tT(t.data.meta);
                                                            case eL.t.DONATIONS:
                                                                return tZ(t.data.meta);
                                                            case eL.t.PERSONAL_PLAYLISTS:
                                                            case eL.t.REWIND_PLAYLISTS:
                                                                return al(t.data.meta);
                                                            case eL.t.Q2V_SUGGESTIONS:
                                                                return ao(t.data.meta);
                                                            case eL.t.PERSONAL_ARTISTS:
                                                            case eL.t.NEW_STARS_ARTISTS:
                                                            case eL.t.EDITORIAL_ARTISTS:
                                                            case eL.t.META_TAG_POPULAR_ARTISTS:
                                                            case eL.t.MICRO_GENRE_ARTISTS:
                                                            case eL.t.MICRO_GENRE_TOP_ARTISTS:
                                                            case eL.t.META_TAG_ARTISTS:
                                                            case eL.t.SIMILAR_ARTISTS:
                                                                return t0(t.data.meta);
                                                            case eL.t.IN_STYLE:
                                                                return t4(t.data.meta);
                                                            case eL.t.WIZARD:
                                                                return ap(t.data.meta);
                                                            case eL.t.NON_MUSIC_EDITORIAL_COMPILATION:
                                                            case eL.t.NON_MUSIC_CATEGORY:
                                                                return aa(t.data.meta);
                                                            case eL.t.SPECIAL:
                                                                return ag(t.data.meta);
                                                            case eL.t.ALBUM_PROMO:
                                                            case eL.t.SIMPLE_ALBUM_PROMO:
                                                                return an(t.data.meta);
                                                            case eL.t.ARTIST_RECOMMENDATIONS_PROMO:
                                                            case eL.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO:
                                                                return eC(t.data.meta);
                                                            default:
                                                                return;
                                                        }
                                                })(e, t)));
                                    }
                                },
                                handleSdkTabsBlockUpdate(t, a) {
                                    switch (a) {
                                        case s1.rl.IDLE:
                                            e.tabs.loadingState = V.G.IDLE;
                                            break;
                                        case s1.rl.PENDING:
                                            e.tabs.loadingState = V.G.PENDING;
                                            break;
                                        case s1.rl.REJECT:
                                            e.tabs.loadingState = V.G.REJECT;
                                            break;
                                        case s1.rl.RESOLVE: {
                                            var i;
                                            if (!t.data.meta) break;
                                            let a = au(t.data.meta) || [];
                                            (null == (i = e.tabs.data) ||
                                                i.forEach((e, t) => {
                                                    let i = a.find((t) => {
                                                        var a;
                                                        return t.id === (null == (a = e.data) ? void 0 : a.id);
                                                    });
                                                    e.data = i || a[t];
                                                }),
                                                (e.tabs.loadingState = V.G.RESOLVE));
                                        }
                                    }
                                },
                                reset() {
                                    ((e.loadingState = V.G.IDLE),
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
                s2 = (e) => ({ imgUrl: e.imgUrl, title: e.title, url: e.url }),
                s4 = D.gK.model('ArtistLink', { imgUrl: D.gK.maybeNull(D.gK.string), title: D.gK.maybeNull(D.gK.string), url: D.gK.maybeNull(D.gK.string) }),
                s5 = D.gK
                    .compose(
                        D.gK.model('ArtistAboutModal', {
                            modal: nd.q,
                            artist: D.gK.maybeNull(eO.P),
                            artistType: D.gK.maybeNull(D.gK.enumeration(Object.values(rZ.o))),
                            description: D.gK.maybeNull(D.gK.string),
                            lastMonthListeners: D.gK.maybeNull(D.gK.number),
                            lastMonthListenersDelta: D.gK.optional(D.gK.number, 0),
                            covers: D.gK.maybeNull(D.gK.array(D.gK.string)),
                            links: D.gK.maybeNull(D.gK.array(s4)),
                        }),
                        el.X,
                        O.p,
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
                            getData: (0, D.L3)(function* (t) {
                                let { artistsResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                if (!e.isLoading)
                                    try {
                                        var r, l, n, s, o;
                                        e.loadingState = V.G.PENDING;
                                        let i = yield a.getAboutArtist({ artistId: t });
                                        ((e.artist = (0, em.a)({ artist: i.artist })),
                                            (e.description = null != (o = i.description) ? o : null),
                                            (e.artistType = i.artistType === rZ.o.COMPOSER ? rZ.o.COMPOSER : rZ.o.ARTIST),
                                            i.stats &&
                                                Number.isFinite(null == (r = i.stats) ? void 0 : r.lastMonthListeners) &&
                                                (e.lastMonthListeners = i.stats.lastMonthListeners),
                                            i.stats &&
                                                Number.isFinite(null == (l = i.stats) ? void 0 : l.lastMonthListenersDelta) &&
                                                (e.lastMonthListenersDelta = i.stats.lastMonthListenersDelta));
                                        let d = null == (n = i.covers) ? void 0 : n.map((e) => e.uri).filter((e) => !!e);
                                        (d && (e.covers = (0, D.wg)(d)),
                                            (e.links = (0, D.wg)(null == (s = i.links) ? void 0 : s.map(s2))),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (i.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            close() {
                                (e.modal.close(), t.reset());
                            },
                            onOpenChange(a) {
                                (e.modal.onOpenChange(a), a || t.reset());
                            },
                            reset() {
                                ((e.loadingState = V.G.IDLE),
                                    (e.description = null),
                                    (e.lastMonthListeners = null),
                                    (e.lastMonthListenersDelta = 0),
                                    (e.artistType = null),
                                    e.destroyItems([e.artist, e.covers, e.links]));
                            },
                        };
                        return t;
                    }),
                s7 = D.gK
                    .model('ImageSliderModal', {
                        modal: nd.q,
                        images: D.gK.maybeNull(D.gK.array(D.gK.string)),
                        initialSlideIndex: D.gK.optional(D.gK.number, 0),
                        loadedImages: D.gK.maybeNull(D.gK.array(D.gK.string)),
                        sizeImage: D.gK.optional(D.gK.number, 1e3),
                        withAspectRatio: D.gK.optional(D.gK.boolean, !0),
                    })
                    .views((e) => ({ isImageLoaded: (t) => !!t && !!e.loadedImages && e.loadedImages.includes(t) }))
                    .actions((e) => ({
                        openImages(t) {
                            let { images: a, initialSlideIndex: i, sizeImage: r, withAspectRatio: l } = t;
                            ((e.images = (0, D.wg)((0, nh.HO)(a))),
                                (e.sizeImage = null != r ? r : 1e3),
                                (e.withAspectRatio = null == l || l),
                                i && (e.initialSlideIndex = i),
                                e.modal.open());
                        },
                        setImageIsLoaded(t) {
                            var a, i;
                            (e.loadedImages || (e.loadedImages = (0, D.wg)([])),
                                !t || (null == (a = e.loadedImages) ? void 0 : a.includes(t)) || null == (i = e.loadedImages) || i.push(t));
                        },
                        close() {
                            ((e.images = null), (e.initialSlideIndex = 0), (e.loadedImages = null), e.modal.close());
                        },
                    })),
                s6 = D.gK
                    .model('UgcTrackEditModal', { modal: nd.q })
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
                s8 = D.gK.model('ModalsModel', {
                    disclaimerModal: nd.q,
                    shortcutsModal: nd.q,
                    aboutAppModal: nd.q,
                    overviewModal: nd.q,
                    ugcTrackEditModal: s6,
                    crackdownModal: nd.q,
                    overwrittenExperimentsModal: nd.q,
                    overwrittenMocksModal: nd.q,
                    techMetricsExportIntervalModal: nd.q,
                    buySubscriptionModal: nd.q,
                    clearMemoryModal: nd.q,
                    imageSliderModal: s7,
                    promoLandingBuySubscriptionModal: nd.q,
                    artistAboutModal: s5,
                    bestRecommedationModal: nd.q,
                }),
                s9 = (e) => 'object' == typeof e && e && 'type' in e,
                oe = (e) => {
                    switch (e.type) {
                        case eg._.WAVE_ITEM:
                            return (0, D.wg)({ type: eg._.WAVE_ITEM, data: (0, t3.e)(e.data) });
                        case eg._.PLAYLIST_ITEM:
                            return (0, D.wg)({ type: eg._.PLAYLIST_ITEM, data: (0, ey.b)({ playlist: e.data }) });
                        case eg._.ARTIST_ITEM:
                            return (0, D.wg)({ type: eg._.ARTIST_ITEM, data: (0, em.a)({ artist: e.data }) });
                        case eg._.ALBUM_ITEM:
                            return (0, D.wg)({ type: eg._.ALBUM_ITEM, data: (0, eu.s)({ album: e.data }) });
                    }
                },
                ot = D.gK.model('PinAlbumItemModel', { type: D.gK.literal(eg._.ALBUM_ITEM), data: e_.J }),
                oa = D.gK.model('PinArtistItemModel', { type: D.gK.literal(eg._.ARTIST_ITEM), data: eO.P }),
                oi = D.gK.model('PinPlaylistItemModel', { type: D.gK.literal(eg._.PLAYLIST_ITEM), data: tV.$ }),
                or = D.gK.model('PinVibeItemModel', { type: D.gK.literal(eg._.WAVE_ITEM), data: eH.G }),
                ol = D.gK.union(ot, oa, oi, or),
                on = D.gK
                    .model('Pins', { loadingState: D.gK.enumeration(Object.values(V.G)), items: D.gK.maybeNull(D.gK.array(ol)), index: D.gK.map(D.gK.boolean) })
                    .views((e) => ({
                        get filteredItems() {
                            let { experiments: t } = (0, P.M)(e),
                                a = t.checkExperiment(_.z.WebNextProductWithoutRecommendation, 'on');
                            if (!e.items) return null;
                            if (a) return e.items.filter((e) => e.type !== eg._.WAVE_ITEM);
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
                                ((e.items = (0, D.wg)(null == (a = e.items) ? void 0 : a.filter((e) => e.data.pinId !== t))), e.index.delete(t));
                            },
                            addPin(t) {
                                var a, i, r, l;
                                if ((null == (a = e.items) ? void 0 : a.length) === 30) {
                                    let t = null == (l = e.items) ? void 0 : l.pop();
                                    void 0 !== t && e.index.delete(t.data.pinId);
                                }
                                null == (i = e.items) || i.unshift(oe(t));
                                let n = null == (r = e.items) ? void 0 : r.at(0);
                                n && e.index.set(n.data.pinId, !0);
                            },
                            getData: (0, D.L3)(function* () {
                                let { pinsResource: t, modelActionsLogger: a } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        var i;
                                        e.loadingState = V.G.PENDING;
                                        let a = yield t.getPins();
                                        ((e.items = (0, D.wg)(a.pins.map(oe))),
                                            null == (i = e.items) ||
                                                i.forEach((t) => {
                                                    e.index.set(t.data.pinId, !0);
                                                }),
                                            (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        ((e.loadingState = V.G.REJECT), a.error(t));
                                    }
                            }),
                            toggleAlbumPin: (0, D.L3)(function* (a, i) {
                                let { pinResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        let l;
                                        if (e.isPinned(i)) return ((l = yield r.unpinAlbum(a)), t.deletePin(i), l);
                                        return ((l = yield r.pinAlbum(a)), s9(l) && t.addPin(l), l);
                                    } catch (e) {
                                        l.error(e);
                                        return;
                                    }
                            }),
                            toggleArtistPin: (0, D.L3)(function* (a, i) {
                                let { pinResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        let l;
                                        if (e.isPinned(i)) return ((l = yield r.unpinArtist(a)), t.deletePin(i), l);
                                        return ((l = yield r.pinArtist(a)), s9(l) && t.addPin(l), l);
                                    } catch (e) {
                                        l.error(e);
                                        return;
                                    }
                            }),
                            togglePlaylistPin: (0, D.L3)(function* (a, i) {
                                let { pinResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        let l;
                                        if (e.isPinned(i)) return ((l = yield r.unpinPlaylist(a)), t.deletePin(i), l);
                                        return ((l = yield r.pinPlaylist(a)), s9(l) && t.addPin(l), l);
                                    } catch (e) {
                                        l.error(e);
                                        return;
                                    }
                            }),
                            toggleVibePin: (0, D.L3)(function* (a, i) {
                                let { pinResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        let l;
                                        if (e.isPinned(i)) return ((l = yield r.unpinWave(a)), t.deletePin(i), l);
                                        return ((l = yield r.pinWave(a)), s9(l) && t.addPin(l), l);
                                    } catch (e) {
                                        l.error(e);
                                        return;
                                    }
                            }),
                        };
                        return t;
                    }),
                os = D.gK
                    .model({ modal: nd.q, freemiumCollectionBarrier: D.gK.optional(D.gK.boolean, !1) })
                    .views((e) => {
                        let t = {
                            get shouldShowMobilePaywall() {
                                var a;
                                let { settings: t, user: i, freeAccess: r } = (0, P.M)(e);
                                return !!((null == (a = t.browserInfo) ? void 0 : a.isTouch) && (!i.isAuthorized || r.isFreeWebUser));
                            },
                            get isPassed() {
                                let { desktopPaywall: a } = (0, P.M)(e);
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
                            let { desktopPaywall: t } = (0, P.M)(e);
                            (t.startCrackdownTimeout(), e.modal.close());
                        },
                        onOpenChange(t) {
                            if (t || !e.freemiumCollectionBarrier) {
                                if (!t) {
                                    let { desktopPaywall: t } = (0, P.M)(e);
                                    t.startCrackdownTimeout();
                                }
                                e.modal.onOpenChange(t);
                            }
                        },
                    })),
                oo = D.gK.model('AdContainer', {
                    adTitle: D.gK.maybe(D.gK.string),
                    iconSrc: D.gK.maybe(D.gK.string),
                    clickThroughUrl: D.gK.maybe(D.gK.string),
                    src: D.gK.maybe(D.gK.string),
                    clientLegalInfo: D.gK.maybe(D.gK.string),
                    advertiserInfoUrl: D.gK.maybe(D.gK.string),
                });
            var od = a(70726);
            let og = D.gK
                .model('Advert', {
                    data: D.gK.maybeNull(oo),
                    isAdvertShown: D.gK.maybe(D.gK.boolean),
                    isAdvertPlaying: D.gK.maybe(D.gK.boolean),
                    isAdvertPlaybackCreated: D.gK.boolean,
                    type: D.gK.maybeNull(D.gK.enumeration(Object.values(od.I))),
                })
                .views((e) => ({
                    get isAudioAdvert() {
                        return e.type === od.I.AUDIO;
                    },
                    get isVideoAdvert() {
                        return e.type === od.I.VIDEO;
                    },
                }))
                .actions((e) => ({
                    setData: (t) => {
                        e.data = (0, D.wg)({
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
                        let { experiments: r } = (0, P.M)(e),
                            l = null == (i = r.getExperiment(_.z.WebNextDisableAds)) || null == (a = i.value) ? void 0 : a.values;
                        return Array.isArray(l) && l.includes(t);
                    },
                    reset: () => {
                        ((e.data = null), (e.isAdvertPlaying = !0), (e.isAdvertShown = !1), (e.type = null));
                    },
                }));
            var ou = a(12670),
                oc = a(37173);
            let om = D.gK
                .model('FreePlayerAccess', { restrictionModal: D.gK.maybe(D.gK.frozen()) })
                .views((e) => ({
                    get shownRestrictionModal() {
                        var t;
                        return null != (t = e.restrictionModal) ? t : null;
                    },
                }))
                .actions((e) => ({
                    showRestrictionModal(t) {
                        let { user: a, freeAccess: i, fullscreenPlayer: r, sonataState: l } = (0, P.M)(e);
                        if (t === oc.W.Playing && l.isGenerativeContext) {
                            e.restrictionModal = void 0;
                            return;
                        }
                        if (!a.isAuthorized) {
                            e.restrictionModal = r.isOpened ? ou.h.FullscreenUnauthorized : ou.h.PlayerAuthorization;
                            return;
                        }
                        if (!(t === oc.W.Playing ? i.isFreeDesktopUser || i.limitedFreePlayback : i.isFreeWebUser)) {
                            e.restrictionModal = void 0;
                            return;
                        }
                        e.restrictionModal = r.isOpened ? ou.h.FullscreenSubscription : ou.h.PlayerSubscription;
                    },
                    hideRestrictionModal() {
                        e.restrictionModal = void 0;
                    },
                }));
            var op = a(85585),
                oy = a(7123),
                ob = a(48109);
            let ov = (e) => {
                    switch (e.data.type) {
                        case aQ.R.Generative: {
                            var t;
                            let a = e.data.meta,
                                i = (0, ob.Q)(null == a ? void 0 : a.derivedColors);
                            return (0, D.wg)({
                                id: String(a.id),
                                coverUri: a.imageUrl,
                                title: null != (t = a.title) ? t : '',
                                isAvailable: !0,
                                isRemoved: !1,
                                averageColor: i,
                            });
                        }
                        case aQ.R.Clip:
                        case oy.z4.Unloaded:
                        case aQ.R.Radio:
                            return null;
                        default: {
                            let t = e.data.meta;
                            return (0, D.wg)({ ...(0, z.K)(t), isHiddenFromSonataQueue: e.hidden });
                        }
                    }
                },
                oE = er.v.props({ isHiddenFromSonataQueue: D.gK.maybe(D.gK.boolean) }).views((e) => ({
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
                        return e.type === X.S.AUDIOBOOK;
                    },
                    get isFairyTale() {
                        return e.type === X.S.FAIRY_TALE;
                    },
                    get isNonMusic() {
                        return this.isPodcast || this.isAudiobook || this.isFairyTale;
                    },
                })),
                oS = D.gK
                    .compose(
                        D.gK.model('PlayQueue', {
                            isVisible: D.gK.optional(D.gK.boolean, !1),
                            beforeTracksIds: D.gK.maybeNull(D.gK.array(D.gK.number)),
                            afterTracksIds: D.gK.optional(D.gK.frozen(), []),
                            hiddenTrackIds: D.gK.array(D.gK.number),
                            currentIndex: D.gK.optional(D.gK.number, 0),
                            trackMap: D.gK.optional(D.gK.map(oE), {}),
                        }),
                        O.p,
                    )
                    .views((e) => ({
                        get isVibeBlockShowed() {
                            let {
                                experiments: t,
                                slam: a,
                                sonataState: { isVibeContext: i, isContextRepeatMode: r },
                            } = (0, P.M)(e);
                            return (
                                !t.checkExperiment(_.z.WebNextProductWithoutRecommendation, 'on') && !a.isOfflineModeEnabled && !i && !r && 0 === e.afterTracksIds.length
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
                            } = (0, P.M)(e);
                            return t.checkExperiment(_.z.WebNextPlayQueueDnD, 'on') && !a;
                        },
                    }))
                    .actions((e) => {
                        let t = (t, a) => {
                                let i = t[a];
                                if (!i || (0, oy.Re)(i)) return null;
                                let { entity: r } = i,
                                    l = ov(r);
                                return !l || l.isHiddenFromSonataQueue ? null : (e.trackMap.has(l.id) || e.trackMap.set(l.id, (0, D.wg)(l)), a);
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
                                    for (let n = e.currentIndex - 1; n > r; n--) {
                                        let e = i[n];
                                        if ('number' != typeof e) break;
                                        let r = t(a, e);
                                        null !== r && l.unshift(r);
                                    }
                                    e.beforeTracksIds = (0, D.wg)(l);
                                },
                                setAfterTracksIds(a, i, r) {
                                    let l = r === sF.K.Vibe ? 1 : 125,
                                        n = [];
                                    for (let r = e.currentIndex + 1; r < i.length && n.length < l; r++) {
                                        let e = i[r];
                                        if ('number' != typeof e) break;
                                        let l = t(a, e);
                                        null !== l && n.push(l);
                                    }
                                    e.afterTracksIds = n;
                                },
                                setHiddenTrackIds(t) {
                                    let a = [];
                                    for (let e = 0; e < t.length; e++) {
                                        let i = t[e];
                                        i && i.entity.hidden && a.push(e);
                                    }
                                    e.hiddenTrackIds = (0, D.wg)(a);
                                },
                                reset() {
                                    (e.destroyItems([e.beforeTracksIds, e.hiddenTrackIds]), (e.afterTracksIds = []), e.trackMap.clear());
                                },
                            };
                        return a;
                    });
            var oK = a(54020);
            !(function (e) {
                ((e.TEXT = 'TEXT'), (e.LRC = 'LRC'), (e.RICH_JSON = 'RICH_JSON'));
            })(o || (o = {}));
            var oI = a(14984),
                oL = a(12149);
            let oT = (e, t, a) => {
                    let i = Math.floor(Date.now() / 1e3),
                        r = ''.concat(t).concat(i);
                    return {
                        sign: (0, oI.createHmac)('sha256', (0, L.Ef)(e, (0, oL.u)()))
                            .update(r)
                            .digest('base64'),
                        timeStamp: i,
                        trackId: t,
                        format: a,
                    };
                },
                oh = (e) => (0, D.wg)({ id: e.id, name: e.name, prettyName: e.prettyName }),
                oN = D.gK.model('MajorModel', { id: D.gK.number, name: D.gK.string, prettyName: D.gK.maybeNull(D.gK.string) }),
                oA = (e) => {
                    if (!e) return;
                    let t = e.split(':'),
                        a = parseInt(t[0] || '0', 10),
                        i = parseFloat(t[1] || '0');
                    return a > 0 ? parseFloat((60 * a + i).toFixed(2)) : i;
                },
                of = D.gK.model('SyncLyricsLine', { text: D.gK.string, fromSec: D.gK.number, toSec: D.gK.maybe(D.gK.number) }).views((e) => ({
                    get key() {
                        return ''.concat(e.fromSec, ':').concat(e.toSec);
                    },
                })),
                oC = D.gK
                    .compose(
                        D.gK.model('SyncLyrics', {
                            isVisible: D.gK.optional(D.gK.boolean, !1),
                            lines: D.gK.maybeNull(D.gK.array(of)),
                            major: D.gK.maybeNull(oN),
                            writers: D.gK.maybeNull(D.gK.array(D.gK.string)),
                            lyricId: D.gK.maybeNull(D.gK.number),
                            externalLyricId: D.gK.maybeNull(D.gK.string),
                            currentTrackId: D.gK.maybeNull(D.gK.union(D.gK.string, D.gK.number)),
                            hasLyricsViewed: D.gK.optional(D.gK.boolean, !1),
                        }),
                        el.X,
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
                            getData: (0, D.L3)(function* (a) {
                                let { config: i, tracksResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (a)
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let { downloadUrl: l, major: n, externalLyricId: s, lyricId: d, writers: g } = yield r.getLyrics(oT(i, a, o.LRC));
                                        ((e.major = oh(n)),
                                            (e.externalLyricId = s),
                                            (e.lyricId = d),
                                            (e.writers = (0, D.wg)(g)),
                                            (e.currentTrackId = a),
                                            (e.hasLyricsViewed = !1),
                                            yield t.downloadSyncLyrics(l),
                                            (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        ((e.loadingState = V.G.REJECT), l.error(t));
                                    }
                            }),
                            downloadSyncLyrics: (0, D.L3)(function* (t) {
                                let { prefixlessResource: a } = (0, D._$)(e),
                                    i = yield a.getLyricsText(t);
                                e.lines = (0, D.wg)(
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
                                                        n = { scripts: [] };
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
                                                    }, n),
                                                        t.splice(0, r.length));
                                                    let s = new RegExp(''.concat(i.source, '|').concat(a.source));
                                                    t = t.filter((e) => e && s.test(e));
                                                    for (let e = 0, r = t.length; e < r; e++) {
                                                        let n = t[e],
                                                            s = e + 1 < r ? t[e + 1] : null;
                                                        if (n) {
                                                            let e = i.exec(n),
                                                                t = s ? a.exec(s) : null;
                                                            if (e) {
                                                                let [, a, i] = e,
                                                                    r = null == t ? void 0 : t[1];
                                                                a && l.push({ start: oA(a), text: i || '', end: oA(r) });
                                                            }
                                                        }
                                                    }
                                                    return ((n.scripts = l), n);
                                                })(e).scripts || []
                                            ).map((e) => {
                                                let { start: t, end: a, text: i } = e;
                                                return (0, D.wg)({ text: i.trim(), fromSec: t, toSec: a });
                                            });
                                        } catch (e) {
                                            return [];
                                        }
                                    })(i),
                                );
                            }),
                            sendViews: (0, D.L3)(function* (t) {
                                let { contextId: a, contextType: i } = t,
                                    { lyricViewsResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState === V.G.RESOLVE)
                                    try {
                                        if (!e.major || !e.lyricId || !e.externalLyricId || !e.currentTrackId) return;
                                        (yield r.sendViews({
                                            lyricViews: [
                                                {
                                                    id: (0, oK.A)(),
                                                    trackId: e.currentTrackId,
                                                    majorId: e.major.id,
                                                    lyricId: e.lyricId,
                                                    externalLyricId: e.externalLyricId,
                                                    lyricFormat: o.LRC,
                                                    albumId: i === sF.K.Album && a ? a : void 0,
                                                    playlistId: i === sF.K.Playlist && a ? a : void 0,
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
                oR = D.gK
                    .compose(D.gK.model('FullscreenPlayer', { mode: D.gK.maybeNull(D.gK.enumeration(Object.values(op.u))), syncLyrics: oC, playQueue: oS }), nd.q)
                    .views((e) => ({
                        get isSplitMode() {
                            return this.isPlayQueueMode || this.isSyncLyricsMode;
                        },
                        get isSyncLyricsMode() {
                            var t;
                            let { sonataState: a } = (0, P.M)(e);
                            return e.mode === op.u.SYNC_LYRICS && !!(null == a || null == (t = a.entityMeta) ? void 0 : t.isSyncLyricsAvailable);
                        },
                        get isPlayQueueMode() {
                            return e.mode === op.u.PLAY_QUEUE;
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
                                ((e.mode = op.u.SYNC_LYRICS), e.syncLyrics.setVisible(), e.isOpened || e.open());
                            },
                            hideSyncLyrics() {
                                ((e.mode = null), e.syncLyrics.setInvisible());
                            },
                            showPlayQueue() {
                                ((e.mode = op.u.PLAY_QUEUE), e.playQueue.setVisible(), e.isOpened || e.open());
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
                ok = D.gK.model('QualitySettings', { modal: nd.q });
            var oD = a(67960);
            let oP = D.gK.model('UtmLink', {
                utmSource: D.gK.maybe(D.gK.string),
                utmCampaign: D.gK.maybe(D.gK.string),
                utmMedium: D.gK.maybe(D.gK.string),
                utmTerm: D.gK.maybe(D.gK.string),
                yclid: D.gK.maybe(D.gK.string),
            });
            var o_ = a(14374);
            let oO = (e, t) => {
                let { album: a, isSmartPreview: i } = null != t ? t : {},
                    r = (0, tg.v)(e, { isSmartPreview: i });
                if (a) {
                    let e = Number(r.id);
                    return { ...r, isBest: a.bests.includes(e), positionInAlbum: (0, o_.d)(e, a.trackIdsByVolume) };
                }
                return (0, D.wg)({ ...r });
            };
            var ow = a(27984);
            let oG = D.gK
                    .model('TrailerMeta', {
                        id: D.gK.string,
                        url: D.gK.string,
                        title: D.gK.maybe(D.gK.string),
                        uuid: D.gK.maybe(D.gK.string),
                        coverUri: D.gK.maybe(D.gK.string),
                        averageColor: D.gK.maybe(D.gK.string),
                        albumArtists: D.gK.maybe(D.gK.array(eO.P)),
                        albumType: D.gK.maybe(D.gK.string),
                    })
                    .views((e) => ({
                        getSharingProps(t) {
                            switch (t) {
                                case ow.H.ALBUM:
                                    return { pattern: '/album/:albumId', params: { albumId: e.id } };
                                case ow.H.ARTIST:
                                    return { pattern: '/artist/:artistId', params: { artistId: e.id } };
                                case ow.H.PLAYLIST:
                                    return { pattern: '/playlists/:playlistUuid', params: { playlistUuid: e.uuid } };
                                case ow.H.TRACK:
                                    return { pattern: '/track/:trackId', params: { trackId: e.id } };
                                default:
                                    return { pattern: '/', params: {} };
                            }
                        },
                    })),
                oM = D.gK
                    .model('TrailerState', {
                        contextType: D.gK.maybeNull(D.gK.enumeration(Object.values(sF.K))),
                        contextId: D.gK.maybeNull(D.gK.string),
                        entityMeta: D.gK.maybeNull(oE),
                        status: D.gK.enumeration(Object.values(oy.MT)),
                    })
                    .actions((e) => ({
                        setContextId: (t) => {
                            e.contextId = String(t);
                        },
                        setContextType: (t) => {
                            e.contextType = t;
                        },
                        setEntityMeta: (t) => {
                            t && t.data.meta && (e.entityMeta = ov(t));
                        },
                        setStatus: (t) => {
                            e.status = t;
                        },
                    })),
                oU = er.v.props({ isBest: D.gK.maybe(D.gK.boolean), positionInAlbum: D.gK.maybe(D.gK.number) }).named('TrailerTrack'),
                oB = D.gK
                    .compose(
                        D.gK.model('Trailer', {
                            id: D.gK.maybeNull(D.gK.string),
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            modal: nd.q,
                            variant: D.gK.maybeNull(D.gK.enumeration(Object.values(ow.H))),
                            tracks: D.gK.maybeNull(D.gK.array(oU)),
                            meta: D.gK.maybeNull(oG),
                            state: oM,
                            withAnimation: D.gK.boolean,
                            shouldAutoStartPlaying: D.gK.boolean,
                            sonataStatusBeforeTrailerStart: D.gK.enumeration(Object.values(oy.MT)),
                            isManuallyPaused: D.gK.boolean,
                            utmLinkModel: D.gK.maybe(oP),
                            title: D.gK.maybeNull(D.gK.string),
                            shareable: D.gK.maybeNull(D.gK.boolean),
                            personalColor: D.gK.maybeNull(D.gK.number),
                        }),
                        el.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                        },
                        get isNotFound() {
                            var t;
                            let a = e.loadingState === V.G.RESOLVE && (null == (t = e.tracks) ? void 0 : t.length) === 0,
                                i = e.errorStatusCode === M.X1.NOT_FOUND;
                            return a || i;
                        },
                        get objectId() {
                            return ''.concat(e.variant, ':').concat(e.id);
                        },
                        get utmLink() {
                            return e.utmLinkModel && (0, nh.HO)(e.utmLinkModel);
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            setUtmLink(t) {
                                t && (e.utmLinkModel = (0, D.wg)(t));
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
                                let { sonataState: i } = (0, P.M)(e);
                                t.isTrailerActive(ow.H.ARTIST, a) ||
                                    (t.reset(),
                                    (e.variant = ow.H.ARTIST),
                                    (e.id = a),
                                    (e.sonataStatusBeforeTrailerStart = i.status),
                                    e.modal.open(),
                                    t.getArtistTrailer(a));
                            },
                            openAlbumTrailer(a) {
                                let { sonataState: i } = (0, P.M)(e);
                                t.isTrailerActive(ow.H.ALBUM, String(a)) ||
                                    (t.reset(),
                                    (e.variant = ow.H.ALBUM),
                                    (e.id = String(a)),
                                    (e.sonataStatusBeforeTrailerStart = i.status),
                                    e.modal.open(),
                                    t.getAlbumTrailer(a));
                            },
                            openPlaylistTrailer(a) {
                                let { sonataState: i } = (0, P.M)(e);
                                t.isTrailerActive(ow.H.PLAYLIST, a) ||
                                    (t.reset(),
                                    (e.variant = ow.H.PLAYLIST),
                                    (e.id = a),
                                    (e.sonataStatusBeforeTrailerStart = i.status),
                                    e.modal.open(),
                                    t.getPlaylistTrailer(a));
                            },
                            openTrackTrailer(a) {
                                let { sonataState: i } = (0, P.M)(e);
                                t.isTrailerActive(ow.H.TRACK, a) ||
                                    (t.reset(),
                                    (e.variant = ow.H.TRACK),
                                    (e.id = a),
                                    (e.sonataStatusBeforeTrailerStart = i.status),
                                    e.modal.open(),
                                    t.getTrackTrailer(a));
                            },
                            getArtistTrailer: (0, D.L3)(function* (a) {
                                let { artistsResource: i } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let { artist: t, trailer: r } = yield i.getTrailer({ artistId: a });
                                        (r.tracks && (e.tracks = (0, D.wg)(r.tracks.map((e) => oO(e, { isSmartPreview: !0 })))),
                                            r.title && (e.title = r.title),
                                            t &&
                                                (e.meta = ((e) => {
                                                    var t, a;
                                                    let { href: i } = (0, ew.u)('/artist/:artistId', { params: { artistId: e.id } });
                                                    return (0, D.wg)({
                                                        id: String(e.id),
                                                        url: i,
                                                        title: e.name,
                                                        coverUri: null == (t = e.cover) ? void 0 : t.uri,
                                                        averageColor: null == (a = e.cover) ? void 0 : a.color,
                                                    });
                                                })(t)),
                                            (e.loadingState = V.G.RESOLVE));
                                    } catch (e) {
                                        t.handleError(e);
                                    }
                            }),
                            getAlbumTrailer: (0, D.L3)(function* (a) {
                                let { albumResource: i } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let { album: t, artists: r, trailer: l, bests: n, trackIdsByVolume: s } = yield i.getTrailer({ albumId: a });
                                        (l.tracks && (e.tracks = (0, D.wg)(l.tracks.map((e) => oO(e, { isSmartPreview: !0, album: { bests: n, trackIdsByVolume: s } })))),
                                            l.title && (e.title = l.title),
                                            t &&
                                                (e.meta = ((e, t) => {
                                                    var a, i;
                                                    let r = null == t ? void 0 : t.map((e) => (0, em.a)({ artist: e })),
                                                        { href: l } = (0, ew.u)('/album/:albumId', { params: { albumId: e.id } });
                                                    return (0, D.wg)({
                                                        id: String(e.id),
                                                        url: l,
                                                        title: e.title,
                                                        coverUri: null == (a = e.cover) ? void 0 : a.uri,
                                                        averageColor: null == (i = e.cover) ? void 0 : i.color,
                                                        albumArtists: r,
                                                        albumType: e.albumType,
                                                    });
                                                })(t, r)),
                                            (e.loadingState = V.G.RESOLVE));
                                    } catch (e) {
                                        t.handleError(e);
                                    }
                            }),
                            getPlaylistTrailer: (0, D.L3)(function* (a) {
                                let { usersResource: i } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let { uid: t, kind: r } = (0, oD.I)(a);
                                        if (!t || !r) {
                                            e.loadingState = V.G.REJECT;
                                            return;
                                        }
                                        let {
                                            playlist: l,
                                            trailer: n,
                                            shareable: s,
                                            personalColor: o,
                                        } = yield i.getPlaylistTrailer({ userId: t, playlistKind: Number(r) });
                                        (n.tracks && (e.tracks = (0, D.wg)(n.tracks.map((e) => oO(e, { isSmartPreview: !0 })))),
                                            n.title && (e.title = n.title),
                                            s && (e.shareable = s),
                                            o && (e.personalColor = o),
                                            l &&
                                                (e.meta = ((e) => {
                                                    var t, a;
                                                    let { href: i } = (0, ew.u)('/playlists/:playlistUuid', { params: { playlistUuid: e.playlistUuid } });
                                                    return (0, D.wg)({
                                                        id: ''.concat(e.uid, ':').concat(e.kind),
                                                        url: i,
                                                        uuid: e.playlistUuid,
                                                        title: e.title,
                                                        coverUri: null == (t = e.cover) ? void 0 : t.uri,
                                                        averageColor: null == (a = e.cover) ? void 0 : a.color,
                                                    });
                                                })(l)),
                                            (e.loadingState = V.G.RESOLVE));
                                    } catch (e) {
                                        t.handleError(e);
                                    }
                            }),
                            getTrackTrailer: (0, D.L3)(function* (a) {
                                let { tracksResource: i } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        e.loadingState = V.G.PENDING;
                                        let { track: t, title: s } = yield i.getTrailer({ trackId: a });
                                        if ((s && (e.title = s), t)) {
                                            var r, l, n;
                                            ((e.tracks = (0, D.wg)([oO(t, { isSmartPreview: !0 })])),
                                                (e.meta = (0, D.wg)({
                                                    id: String(t.id),
                                                    url: ((e, t) => {
                                                        if (!t) {
                                                            let { href: t } = (0, ew.u)('/track/:trackId', { params: { trackId: e } });
                                                            return t;
                                                        }
                                                        let { href: a } = (0, ew.u)('/album/:albumId/track/:trackId', { params: { albumId: t, trackId: e } });
                                                        return a;
                                                    })(t.id, null == (l = t.albums) || null == (r = l[0]) ? void 0 : r.id),
                                                    title: t.title,
                                                    coverUri: t.coverUri,
                                                    averageColor: null == (n = t.derivedColors) ? void 0 : n.average,
                                                })));
                                        }
                                        e.loadingState = V.G.RESOLVE;
                                    } catch (e) {
                                        t.handleError(e);
                                    }
                            }),
                            handleError(t) {
                                let { modelActionsLogger: a } = (0, D._$)(e);
                                (a.error(t),
                                    t instanceof M.GX && (t.statusCode === M.X1.NOT_FOUND || t.statusCode === M.X1.BAD_REQUEST) && (e.errorStatusCode = M.X1.NOT_FOUND),
                                    e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                            },
                            reset() {
                                ((e.loadingState = V.G.IDLE),
                                    (e.errorStatusCode = null),
                                    (e.variant = null),
                                    (e.id = null),
                                    (e.tracks = null),
                                    (e.meta = null),
                                    (e.withAnimation = !0),
                                    (e.shouldAutoStartPlaying = !0),
                                    (e.sonataStatusBeforeTrailerStart = oy.MT.IDLE),
                                    (e.isManuallyPaused = !0),
                                    (e.title = null),
                                    (e.shareable = null),
                                    (e.personalColor = null));
                            },
                        };
                        return t;
                    });
            (d || (d = {})).OK = 'ok';
            var oV = a(90420);
            let ox = D.gK
                .compose(
                    D.gK.model('VibeActions', {
                        meta: D.gK.maybeNull(eH.G),
                        applyingSetting: D.gK.maybeNull(D.gK.string),
                        isApplying: D.gK.boolean,
                        vibeResetLoadingState: D.gK.enumeration(Object.values(V.G)),
                    }),
                    el.X,
                )
                .views((e) => ({
                    get isMyVibe() {
                        return e.meta && 1 === e.meta.seeds.length && e.meta.seeds[0] === oV.M1;
                    },
                    get isShuffleVibe() {
                        var t;
                        return e.meta && 1 === e.meta.seeds.length && (null == (t = e.meta.seeds[0]) ? void 0 : t.includes(oV.yx));
                    },
                }))
                .actions((e) => ({
                    getLastVibe: (0, D.L3)(function* () {
                        let { rotorResource: t, modelActionsLogger: a } = (0, D._$)(e);
                        if (e.loadingState !== V.G.PENDING)
                            try {
                                e.loadingState = V.G.PENDING;
                                let a = yield t.waveLast();
                                ((e.meta = (0, eE.l)(a)), (e.loadingState = V.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.loadingState = V.G.REJECT));
                            }
                    }),
                    vibeReset: (0, D.L3)(function* () {
                        let { rotorResource: t, modelActionsLogger: a } = (0, D._$)(e);
                        if (e.vibeResetLoadingState !== V.G.PENDING)
                            try {
                                ((e.vibeResetLoadingState = V.G.PENDING),
                                    (yield t.waveLastReset()) === d.OK && (e.meta = (0, eE.l)({ name: '', seeds: [oV.M1] })),
                                    (e.vibeResetLoadingState = V.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.vibeResetLoadingState = V.G.REJECT));
                            }
                    }),
                    setApplyingSetting(t) {
                        t ? (e.applyingSetting = (0, D.wg)(t)) : (e.applyingSetting = null);
                    },
                    setIsApplying(t) {
                        e.isApplying = t;
                    },
                    setVibe(t) {
                        e.meta = (0, eE.l)(t);
                    },
                    reset() {
                        ((e.meta = null), (e.vibeResetLoadingState = V.G.IDLE), (e.loadingState = V.G.IDLE));
                    },
                }));
            var oF = a(42205);
            let oj = ak.props({ artists: D.gK.array(eO.P), isHiddenFromSonataQueue: D.gK.maybe(D.gK.boolean) }).views((e) => ({
                    get idWithContext() {
                        return String(e.clipId);
                    },
                })),
                oW = D.gK
                    .model('VideoPlayerState', {
                        contextType: D.gK.maybeNull(D.gK.enumeration(Object.values(sF.K))),
                        contextId: D.gK.maybeNull(D.gK.string),
                        entityMeta: D.gK.maybeNull(oj),
                        status: D.gK.enumeration(Object.values(oy.MT)),
                        canMoveForward: D.gK.boolean,
                        canMoveBackward: D.gK.boolean,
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
                                    if (e.data.type !== aQ.R.Clip) return null;
                                    {
                                        var t;
                                        let a = e.data.meta;
                                        if (!a.clipId) return null;
                                        let i = null == (t = a.artists) ? void 0 : t.map((e) => (0, em.a)({ artist: e })),
                                            { available: r, disclaimers: l } = (0, tu.f)(a);
                                        return (0, D.wg)({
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
                oX = D.gK
                    .compose(
                        D.gK.model('FullscreenVideoPlayer', {
                            modal: nd.q,
                            ids: D.gK.array(D.gK.number),
                            activeIndex: D.gK.maybeNull(D.gK.number),
                            clips: D.gK.array(aD),
                            errorStatusCode: D.gK.maybeNull(D.gK.number),
                            state: oW,
                            sonataStatusBeforeClipStart: D.gK.enumeration(Object.values(oy.MT)),
                            isOpenedFromMain: D.gK.maybeNull(D.gK.boolean),
                            withAnimation: D.gK.boolean,
                        }),
                        el.X,
                        O.p,
                    )
                    .views((e) => {
                        let t = {
                            get clipActiveIndex() {
                                return e.activeIndex || 0;
                            },
                            get clipActive() {
                                return e.clips[t.clipActiveIndex];
                            },
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.isResolved && 0 === e.clips.length;
                                return e.errorStatusCode === M.X1.NOT_FOUND || t;
                            },
                            get isSomethingWrong() {
                                return e.isRejected && !t.isNotFound;
                            },
                            get entitiesData() {
                                return e.ids.map((e) => ({ type: aQ.R.Clip, meta: { id: e }, loadEntityMeta: !0 }));
                            },
                            get isPlayingSonataStatusBeforeClipStart() {
                                return e.sonataStatusBeforeClipStart === oy.MT.PLAYING;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        setIds(t) {
                            e.ids = (0, D.wg)(t);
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
                            let { sonataState: t } = (0, P.M)(e);
                            e.sonataStatusBeforeClipStart = t.status;
                        },
                        getClips: (0, D.L3)(function* () {
                            let { clipsResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let a = yield t.getClip({ clipIds: e.ids });
                                    ((e.ids = (0, D.wg)(a.map((e) => e.clipId))),
                                        (e.clips = (0, D.wg)(a.map(lI))),
                                        (e.activeIndex = (0, oF.z)(e.ids, e.activeIndex)),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), t instanceof M.GX && (e.errorStatusCode = t.statusCode), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE),
                                (e.activeIndex = null),
                                (e.errorStatusCode = null),
                                (e.isOpenedFromMain = null),
                                (e.withAnimation = !0),
                                (e.sonataStatusBeforeClipStart = oy.MT.IDLE),
                                e.destroyItems([e.ids, e.clips]));
                        },
                    }));
            var o$ = a(3409),
                oY = a(75177),
                oJ = a(14841),
                oq = a(22786);
            !(function (e) {
                ((e.CLICK = 'CLICK'), (e.VIEW = 'VIEW'));
            })(g || (g = {}));
            let oH = D.gK
                    .model('BaseWheelItem', {
                        id: D.gK.string,
                        index: D.gK.number,
                        type: D.gK.enumeration(Object.values(oY.D)),
                        style: D.gK.maybe(D.gK.string),
                        description: D.gK.maybe(D.gK.string),
                    })
                    .views((e) => ({
                        get isDisabled() {
                            let { experiments: t } = (0, P.M)(e);
                            return [oY.D.WAVE, oY.D.SETTING].includes(e.type) && t.checkExperiment(_.z.WebNextProductWithoutRecommendation, 'on');
                        },
                        get isPlayable() {
                            if (!(0, D._n)(e)) return !1;
                            switch (e.type) {
                                case oY.D.WAVE:
                                case oY.D.ALBUM:
                                case oY.D.NON_MUSIC:
                                    return !0;
                                case oY.D.PROMO_LINK:
                                case oY.D.SETTING:
                                    return !1;
                            }
                        },
                    }))
                    .actions((e) => ({
                        handleFeedbackView() {
                            if (!(0, D._n)(e)) return;
                            let { wheel: t } = (0, P.M)(e);
                            t && t.addFeedback(g.VIEW, e.type, e.id, e.index);
                        },
                        handleFeedbackClick() {
                            if (!(0, D._n)(e)) return;
                            let { wheel: t } = (0, P.M)(e);
                            if (!t) return;
                            let a = t.addFeedback(g.CLICK, e.type, e.id, e.index);
                            e.isPlayable ||
                                a.then(() => {
                                    (0, D._n)(t) && t.sendFeedbacks();
                                });
                        },
                    })),
                oz = oH.props({ type: D.gK.literal(oY.D.ALBUM), data: e_.J }),
                oQ = D.gK
                    .model('NonMusic', { album: e_.J, resumeFrom: D.gK.model({ trackId: D.gK.string, startPositionSec: D.gK.number }) })
                    .actions((e) => ({ getKey: (t) => e.album.getKey(t) })),
                oZ = oH.props({ type: D.gK.literal(oY.D.NON_MUSIC), data: oQ }),
                o0 = D.gK
                    .model('PromoLink', {
                        id: D.gK.string,
                        title: D.gK.string,
                        description: D.gK.maybe(D.gK.string),
                        url: D.gK.maybeNull(D.gK.string),
                        cover: eG.$,
                        color: D.gK.string,
                    })
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) })),
                o1 = oH.props({ type: D.gK.literal(oY.D.PROMO_LINK), data: o0 }),
                o3 = D.gK.model('Setting', { title: D.gK.string, cover: eG.$ }).actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.title) })),
                o2 = oH.props({ type: D.gK.literal(oY.D.SETTING), data: o3 }),
                o4 = oH.props({ type: D.gK.literal(oY.D.WAVE), data: eH.G }),
                o5 = (e, t) =>
                    e.items
                        .map((e, a) => {
                            try {
                                var i, r, l, n, s;
                                switch (e.type) {
                                    case oY.D.WAVE:
                                        return o4.create({
                                            id: e.id,
                                            index: a,
                                            type: oY.D.WAVE,
                                            style: null != (i = e.style) ? i : oq.y.DEFAULT,
                                            description: e.description,
                                            data: (0, eE.l)(e.data.wave, e.data.agent),
                                        });
                                    case oY.D.ALBUM:
                                        return oz.create({
                                            id: e.id,
                                            index: a,
                                            type: oY.D.ALBUM,
                                            style: null != (r = e.style) ? r : oq.y.DEFAULT,
                                            description: e.description,
                                            data: (0, eu.s)({ album: e.data.album, artists: e.data.artists }),
                                        });
                                    case oY.D.NON_MUSIC:
                                        return oZ.create({
                                            id: e.id,
                                            index: a,
                                            type: oY.D.NON_MUSIC,
                                            style: null != (l = e.style) ? l : oq.y.DEFAULT,
                                            description: e.description,
                                            data: { album: (0, eu.s)({ album: e.data.album }), resumeFrom: e.data.resumeFrom },
                                        });
                                    case oY.D.PROMO_LINK:
                                        return o1.create({
                                            id: e.id,
                                            index: a,
                                            type: oY.D.PROMO_LINK,
                                            style: null != (n = e.style) ? n : oq.y.DEFAULT,
                                            description: e.description,
                                            data: ((e) =>
                                                (0, D.wg)({
                                                    id: e.id,
                                                    title: e.title,
                                                    description: e.description,
                                                    url: e.action.weblink,
                                                    cover: e.cover,
                                                    color: e.color,
                                                }))(e.data),
                                        });
                                    case oY.D.SETTING:
                                        return o2.create({
                                            id: e.id,
                                            index: a,
                                            type: oY.D.SETTING,
                                            style: null != (s = e.style) ? s : oq.y.DEFAULT,
                                            description: e.description,
                                            data: { title: e.data.title, cover: e.data.cover },
                                        });
                                    default:
                                        return null;
                                }
                            } catch (a) {
                                return (null == t || t.error('[Wheel] Item parse error', { error: a, item: e }), null);
                            }
                        })
                        .filter((e) => null !== e),
                o7 = D.gK.union(o4, oz, oZ, o1, o2),
                o6 = D.gK
                    .compose(
                        D.gK.model('Wheel', {
                            wheelId: D.gK.optional(D.gK.string, ''),
                            items: D.gK.array(o7),
                            activeIndex: D.gK.optional(D.gK.number, 1),
                            lastRequestId: D.gK.optional(D.gK.string, ''),
                        }),
                        el.X,
                        O.p,
                    )
                    .volatile(() => ({ feedbacksStore: void 0 }))
                    .views((e) => ({
                        get isShimmerVisible() {
                            return e.isNeededToLoad || e.isLoading;
                        },
                        get isEmpty() {
                            return 0 === e.items.length;
                        },
                        get isPersistentFeedbacksAvailable() {
                            var t;
                            return !!(null == (t = e.feedbacksStore) ? void 0 : t.isAvailable());
                        },
                    }))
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
                            setActiveIndex(t) {
                                e.activeIndex = t;
                            },
                            async addFeedback(i, r, l, n) {
                                let s = { wheelId: e.wheelId, timestamp: Date.now(), eventType: i, item: { type: r, id: l }, position: n };
                                if (e.isPersistentFeedbacksAvailable)
                                    return e.feedbacksStore
                                        ? (a = a
                                              .then(() => {
                                                  let t = e.feedbacksStore;
                                                  return t ? t.addFeedback(s) : Promise.resolve();
                                              })
                                              .catch(() => void 0))
                                        : Promise.resolve();
                                let o = (0, oJ.q)(s);
                                t.has(o) || t.set(o, s);
                            },
                            sendFeedbacks: (0, D.L3)(function* () {
                                let { wheelResource: t, modelActionsLogger: a } = (0, D._$)(e),
                                    i = yield r();
                                if (0 !== i.feedbacks.length)
                                    try {
                                        (yield t.feedbacks({ feedbacks: i.feedbacks }), l(i));
                                    } catch (e) {
                                        a.error('[Wheel] Feedbacks send error', { error: e });
                                    }
                            }),
                            getData: (0, D.L3)(function* (t, a) {
                                let { context: i, forceFetch: n } = t,
                                    s = ((e) => {
                                        switch (e.type) {
                                            case o$.b.ALBUM:
                                            case o$.b.ARTIST:
                                                return ''.concat(e.type, ':').concat(e.data.id);
                                            case o$.b.PLAYLIST:
                                                return ''.concat(e.type, ':').concat(e.data.playlistUuid);
                                            case o$.b.WAVE:
                                                return ''.concat(e.type, ':').concat(e.data.seeds.join(','));
                                            case o$.b.EMPTY:
                                            case o$.b.GENERATIVE:
                                            case o$.b.CLIP:
                                                return e.type;
                                            case o$.b.OTHER:
                                                var t, a;
                                                return ''.concat(e.type, ':').concat(null != (a = null == (t = e.data) ? void 0 : t.id) ? a : '');
                                        }
                                    })(i);
                                if (!n && s === e.lastRequestId) return;
                                let { wheelResource: o, modelActionsLogger: d } = (0, D._$)(e);
                                e.loadingState = V.G.PENDING;
                                let g = yield r();
                                try {
                                    let t = yield o.wheelNew({ context: i, feedbacks: g.feedbacks });
                                    if (
                                        (l(g), (e.wheelId = t.wheelId), (e.items = (0, D.wg)(o5(t, d))), (e.activeIndex = 1), (e.lastRequestId = s), 0 === e.items.length)
                                    )
                                        throw Error('Empty response');
                                    e.loadingState = V.G.RESOLVE;
                                } catch (t) {
                                    if (e.isEmpty && a) {
                                        d.error('[Wheel] Pumpkin', { error: t });
                                        let i = ((e) => {
                                            let t = e({ id: 'vibe-wheel.activity-description' }),
                                                a = e({ id: 'vibe-wheel.mood-description' });
                                            return {
                                                wheelId: 'PUMPKIN',
                                                items: [
                                                    {
                                                        id: 'activity:wake-up',
                                                        type: oY.D.WAVE,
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
                                                        type: oY.D.WAVE,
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
                                                        type: oY.D.WAVE,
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
                                                        type: oY.D.WAVE,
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
                                                        type: oY.D.WAVE,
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
                                                        type: oY.D.WAVE,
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
                                                        type: oY.D.WAVE,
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
                                                        type: oY.D.WAVE,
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
                                        ((e.wheelId = i.wheelId), (e.items = (0, D.wg)(o5(i, d))), (e.activeIndex = 1));
                                    } else d.error('[Wheel] Load error', { error: t });
                                    e.loadingState = V.G.REJECT;
                                }
                            }),
                        };
                    }),
                o8 = (e) => e.map((e) => ({ id: e.id, title: e.title })),
                o9 = D.gK.model('WizardGenre', { id: D.gK.string, title: D.gK.string }),
                de = D.gK
                    .model('Wizard2Session', {
                        loadingState: D.gK.enumeration(Object.values(V.G)),
                        genres: D.gK.array(o9),
                        artistsByGenres: D.gK.maybe(D.gK.frozen()),
                        savedLikedArtists: D.gK.array(D.gK.string),
                        likedArtists: D.gK.array(D.gK.string),
                        unlikedArtists: D.gK.array(D.gK.string),
                        filter: D.gK.maybe(D.gK.string),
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
                                        let n = r.includes(t),
                                            s = i.includes(t);
                                        return (((l.unlikedArtists = i.filter((e) => e !== t)), n && !s) ? l.unlikedArtists.push(t) : (l.likedArtists = [...a, t]), l);
                                    })({ id: t, likedArtists: a, unlikedArtists: i, savedLikedArtists: r });
                                (l.likedArtists && (e.likedArtists = (0, D.wg)(l.likedArtists)), l.unlikedArtists && (e.unlikedArtists = (0, D.wg)(l.unlikedArtists)));
                            },
                            setFilter: (t) => {
                                e.filter = t;
                            },
                            loadGenres: (0, D.L3)(function* () {
                                let { feedResource: t, modelActionsLogger: a } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING && e.loadingState !== V.G.RESOLVE)
                                    try {
                                        var i;
                                        e.loadingState = V.G.PENDING;
                                        let { genres: a } = yield t.getWizardGenres();
                                        if (((e.genres = (0, D.wg)(o8(a))), !a.length)) throw Error("The wizard's genre array is empty");
                                        ((e.filter = null == (i = a[0]) ? void 0 : i.id),
                                            (e.artistsByGenres = (0, D.wg)(
                                                ((e) => {
                                                    let t = new Map();
                                                    return (
                                                        e.map((e) => {
                                                            t.set(e.id, { loadingState: V.G.IDLE, artists: [], showedArtists: [] });
                                                        }),
                                                        nh.sH.map(t)
                                                    );
                                                })(a),
                                            )),
                                            e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (a.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                    }
                            }),
                            loadArtists: (0, D.L3)(function* (t) {
                                let { feedResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                if (e.loadingState !== V.G.RESOLVE || !e.filter) return;
                                let r = e.artistsByGenres.get(e.filter);
                                if (r.loadingState !== V.G.PENDING)
                                    try {
                                        r.loadingState = V.G.PENDING;
                                        let { artists: i = [], likedArtists: l = [] } = yield a.getWizardArtistsByGenre({
                                                genre: e.filter,
                                                showedArtists: r.showedArtists,
                                                likedArtists: e.likedArtists,
                                                unlikedArtists: e.unlikedArtists,
                                                countOfNewArtists: t,
                                            }),
                                            n = i.map((e) => (0, em.a)({ artist: e })),
                                            s = i.map((e) => e.id);
                                        (e.artistsByGenres.set(e.filter, {
                                            artists: [...r.artists, ...n],
                                            showedArtists: [...r.showedArtists, ...s],
                                            loadingState: V.G.RESOLVE,
                                        }),
                                            (e.savedLikedArtists = (0, D.wg)(l.map((e) => String(e)))),
                                            (e.likedArtists = (0, D.wg)([])),
                                            (e.unlikedArtists = (0, D.wg)([])));
                                    } catch (e) {
                                        (i.error(e), (r.loadingState = V.G.REJECT));
                                    }
                            }),
                            finish: (0, D.L3)(function* () {
                                let { feedResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                if (!e.canFinish) return (t.loadArtists(), r3.F.ERROR);
                                if (!e.filter) return r3.F.ERROR;
                                try {
                                    return (yield a.finishWizard({ genre: e.filter, likedArtists: e.likedArtists, unlikedArtists: e.unlikedArtists }), r3.F.OK);
                                } catch (e) {
                                    return (i.error(e), r3.F.ERROR);
                                }
                            }),
                        };
                        return t;
                    });
            !(function (e) {
                ((e.VERTICAL = 'VERTICAL'), (e.BOTH_DIMENSIONS = 'BOTH_DIMENSIONS'));
            })(u || (u = {}));
            let dt = (e) =>
                    e.map((e) => {
                        var t;
                        return { id: e.id, name: e.name, coverUri: null == (t = e.cover) ? void 0 : t.uri, coordinate: e.coordinate };
                    }),
                da = D.gK.model('Wizard3Artist', {
                    id: D.gK.string,
                    name: D.gK.string,
                    coverUri: D.gK.maybe(D.gK.string),
                    coordinate: D.gK.model('Wizard3Coordinate', { x: D.gK.number, y: D.gK.number }),
                }),
                di = D.gK.model('Wizard3GenreArtists', {
                    loadingState: D.gK.optional(D.gK.enumeration(Object.values(V.G)), V.G.IDLE),
                    hasMoreArtists: D.gK.optional(D.gK.boolean, !0),
                    artists: D.gK.array(da),
                });
            !(function (e) {
                ((e.COUNTER = 'COUNTER'), (e.ARTISTS = 'ARTISTS'));
            })(c || (c = {}));
            let dr = D.gK.model('Wizard3Progress', {
                    text: D.gK.string,
                    minArtistsForPassedWizard: D.gK.number,
                    countOfLikedArtists: D.gK.number,
                    upperBoundOfLikes: D.gK.number,
                    passBoundOfLikes: D.gK.number,
                    wizardFinished: D.gK.boolean,
                    type: D.gK.enumeration(Object.values(c)),
                }),
                dl = D.gK
                    .model('Wizard3Session', {
                        loadingState: D.gK.optional(D.gK.enumeration(Object.values(V.G)), V.G.IDLE),
                        genres: D.gK.array(o9),
                        artistsByGenres: D.gK.map(di),
                        likedArtists: D.gK.array(D.gK.string),
                        progress: D.gK.maybe(dr),
                        filter: D.gK.maybe(D.gK.string),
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
                        let t = (0, D.L3)(function* (t) {
                                let { wizard3Resource: a } = (0, D._$)(e),
                                    i = e.likesRevision,
                                    r = !e.isLikeRequestPending;
                                e.artistsByGenres.set(t, { loadingState: V.G.PENDING });
                                let {
                                    artists: l = [],
                                    likedArtists: n = [],
                                    progress: s,
                                } = yield a.getInitialArtists({ genre: t, matrixHeight: 9, matrixWidth: 9, wizardType: u.VERTICAL });
                                (e.artistsByGenres.set(t, { loadingState: V.G.RESOLVE, hasMoreArtists: l.length > 0, artists: dt(l) }),
                                    r && i === e.likesRevision && ((e.likedArtists = (0, D.wg)(n.map(String))), (e.progress = (0, D.wg)(s))));
                            }),
                            a = (0, D.L3)(function* (t, a, i) {
                                let { wizard3Resource: r } = (0, D._$)(e),
                                    l = e.likesRevision,
                                    n = !e.isLikeRequestPending;
                                a.loadingState = V.G.PENDING;
                                let { artists: s = [], likedArtists: o = [] } = yield r.getSimilarArtists({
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
                                    wizardType: u.VERTICAL,
                                });
                                (a.artists.push(...dt(s)),
                                    (a.hasMoreArtists = s.length > 0),
                                    n && l === e.likesRevision && (e.likedArtists = (0, D.wg)(o.map(String))),
                                    (a.loadingState = V.G.RESOLVE));
                            });
                        return {
                            setFilter: (t) => {
                                e.filter = t;
                            },
                            toggleArtistLike: (0, D.L3)(function* (t) {
                                if (e.loadingState !== V.G.RESOLVE) return;
                                let { wizard3Resource: a, modelActionsLogger: i } = (0, D._$)(e),
                                    r = e.isArtistLiked(t),
                                    l = ++e.likesRevision;
                                ((e.isLikeRequestPending = !0), r ? e.likedArtists.remove(t) : e.likedArtists.push(t));
                                try {
                                    let i = { selectedArtist: Number(t) },
                                        { likedArtists: n = [], progress: s } = yield r ? a.unlikeArtist(i) : a.likeArtist(i);
                                    l === e.likesRevision && ((e.likedArtists = (0, D.wg)(n.map(String))), (e.progress = (0, D.wg)(s)));
                                } catch (e) {
                                    i.error(e);
                                } finally {
                                    l === e.likesRevision && (e.isLikeRequestPending = !1);
                                }
                            }),
                            finish: (0, D.L3)(function* () {
                                if (e.isFinishing) return r3.F.ERROR;
                                let { wizard3Resource: t, modelActionsLogger: a } = (0, D._$)(e);
                                e.isFinishing = !0;
                                try {
                                    if (!e.canFinish) return (yield t.close(), r3.F.ERROR);
                                    return (yield t.finish(), r3.F.OK);
                                } catch (e) {
                                    return (a.error(e), r3.F.ERROR);
                                } finally {
                                    e.isFinishing = !1;
                                }
                            }),
                            loadGenres: (0, D.L3)(function* () {
                                if (e.loadingState === V.G.PENDING || e.loadingState === V.G.RESOLVE) return;
                                let { wizard3Resource: t, modelActionsLogger: a } = (0, D._$)(e);
                                try {
                                    var i, r;
                                    e.loadingState = V.G.PENDING;
                                    let {
                                        genres: a = [],
                                        artists: l = [],
                                        likedArtists: n = [],
                                        progress: s,
                                    } = yield t.getInitialArtists({ genre: 'all', matrixHeight: 9, matrixWidth: 9, wizardType: u.VERTICAL });
                                    ((e.genres = (0, D.wg)(o8(a))),
                                        (e.filter = null != (r = null == (i = a[0]) ? void 0 : i.id) ? r : 'all'),
                                        e.artistsByGenres.set('all', { loadingState: V.G.RESOLVE, hasMoreArtists: l.length > 0, artists: dt(l) }),
                                        (e.likedArtists = (0, D.wg)(n.map(String))),
                                        (e.progress = (0, D.wg)(s)),
                                        (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = V.G.REJECT));
                                }
                            }),
                            loadArtists: (0, D.L3)(function* () {
                                let i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
                                    r = e.filter;
                                if (e.loadingState !== V.G.RESOLVE || !r || i <= 0) return;
                                let l = e.artistsByGenres.get(r);
                                if ((null == l ? void 0 : l.loadingState) === V.G.PENDING || (null == l ? void 0 : l.hasMoreArtists) === !1) return;
                                let { modelActionsLogger: n } = (0, D._$)(e);
                                try {
                                    (null == l ? void 0 : l.artists.length) ? yield a(r, l, i) : yield t(r);
                                } catch (t) {
                                    if ((n.error(t), null == l ? void 0 : l.artists.length)) {
                                        l.loadingState = V.G.REJECT;
                                        return;
                                    }
                                    e.artistsByGenres.set(r, { loadingState: V.G.REJECT });
                                }
                            }),
                        };
                    }),
                dn = D.gK
                    .model('Wizard', { modal: nd.q, introModal: nd.q, sessionV2: de, sessionV3: dl })
                    .views((e) => {
                        let t = {
                            get isAvailable() {
                                let { experiments: t } = (0, P.M)(e);
                                return !t.isExperimentActive(_.z.WebNextProductWithoutRecommendation);
                            },
                            get activeSession() {
                                let { experiments: t } = (0, P.M)(e);
                                return t.checkExperiment(_.z.WebNextWizard3, 'on') ? e.sessionV3 : e.sessionV2;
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
                            isArtistLiked: (e) => t.activeSession.isArtistLiked(e),
                        };
                        return t;
                    })
                    .actions((e) => ({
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
                        finish: (0, D.L3)(function* () {
                            let t = yield e.activeSession.finish();
                            if (t !== r3.F.OK) return t;
                            let { experiments: a } = (0, P.M)(e);
                            if (a.isExperimentActive(_.z.WebNextTagSandbox)) {
                                let { tagSandbox: t } = (0, D._$)(e);
                                t.send('preferences_wizard_finished', {});
                            }
                            return t;
                        }),
                    })),
                ds = D.gK.model('Credit', { title: D.gK.string, value: D.gK.string }),
                dd = D.gK
                    .model('CurrentClipInfo', {
                        id: D.gK.maybeNull(D.gK.number),
                        clip: D.gK.maybeNull(aD),
                        clipLoadingState: D.gK.enumeration(Object.values(V.G)),
                        creditsLoadingState: D.gK.enumeration(Object.values(V.G)),
                        credits: D.gK.maybeNull(D.gK.array(ds)),
                        modal: nd.q,
                    })
                    .views((e) => ({
                        get isClipIdle() {
                            return e.clipLoadingState === V.G.IDLE;
                        },
                        get isClipLoading() {
                            return e.clipLoadingState === V.G.PENDING;
                        },
                        get isClipRejected() {
                            return e.clipLoadingState === V.G.REJECT;
                        },
                        get isCreditsIdle() {
                            return e.creditsLoadingState === V.G.IDLE;
                        },
                        get isCreditsLoading() {
                            return e.creditsLoadingState === V.G.PENDING;
                        },
                        get isCreditsRejected() {
                            return e.creditsLoadingState === V.G.REJECT;
                        },
                        get isRejected() {
                            return e.creditsLoadingState === V.G.REJECT && e.clipLoadingState === V.G.REJECT;
                        },
                    }))
                    .actions((e) => ({
                        setClipId(t) {
                            e.id = t;
                        },
                        getClip: (0, D.L3)(function* () {
                            let { clipsResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (e.id && e.clipLoadingState !== V.G.PENDING)
                                try {
                                    e.clipLoadingState = V.G.PENDING;
                                    let [a] = yield t.getClip({ clipIds: [e.id] });
                                    if (!a) return;
                                    ((e.clip = lI(a)), (e.clipLoadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.clipLoadingState = V.G.REJECT));
                                }
                        }),
                        getCreditsInfo: (0, D.L3)(function* () {
                            let { clipsResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (!e.id || e.creditsLoadingState === V.G.PENDING) return null;
                            try {
                                e.creditsLoadingState = V.G.PENDING;
                                let a = yield t.getCredits({ clipId: e.id });
                                ((e.credits = (0, D.wg)(null == a ? void 0 : a.credits)), (e.creditsLoadingState = V.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.creditsLoadingState = V.G.REJECT));
                            }
                            return null;
                        }),
                        reset() {
                            ((e.id = null), (e.clip = null), (e.clipLoadingState = V.G.IDLE), (e.creditsLoadingState = V.G.IDLE), (e.credits = null));
                        },
                    })),
                dg = D.gK.model('TranslationsModel', { data: D.gK.frozen() }),
                du = D.gK
                    .model('ReleaseNotes', { modal: nd.q, translations: D.gK.maybeNull(dg), sortedDescReleaseNotesKeys: D.gK.maybeNull(D.gK.array(D.gK.string)) })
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
                            e.sortedDescReleaseNotesKeys = (0, D.wg)(t);
                        },
                        setTranslationsReleaseNotes: (t) => {
                            t && (e.translations = dg.create({ data: t }));
                        },
                    })),
                dc = D.gK
                    .model('ForcedLogin')
                    .views((e) => ({
                        get isExperimentEnabled() {
                            let { experiments: t } = (0, P.M)(e);
                            return t.loadingState === V.G.RESOLVE && t.checkExperiment(_.z.WebNextForcedLogin, 'on-load');
                        },
                        get isEligible() {
                            return !1;
                        },
                    }))
                    .volatile(() => ({ hasAttempted: !1, isSuppressed: !1 }))
                    .actions((e) => ({
                        tryLogin() {
                            if (e.isSuppressed || e.hasAttempted || !e.isEligible) return;
                            let { authorization: t, containerStorage: a } = (0, D._$)(e);
                            if (null !== a.get(nl.c.ForcedLoginSuppressed, !1)) {
                                ((e.isSuppressed = !0), a.remove(nl.c.ForcedLoginSuppressed));
                                return;
                            }
                            null === a.get(nl.c.ForcedLoginAttempt, !1) &&
                                t.authorizationUrl &&
                                (a.set(nl.c.ForcedLoginAttempt, '1', { expires: 1, path: '/' }),
                                '1' === a.get(nl.c.ForcedLoginAttempt) && ((e.hasAttempted = !0), t.redirectToAuthorizationUrl()));
                        },
                        suppress() {},
                    }));
            var dm = a(80989),
                dp = a(67879),
                dy = a(9264);
            let db = (e) => 'object' == typeof e && null !== e && 'id' in e && 'owner' in e && 'members' in e && 'status' in e;
            var dv = a(66363);
            let dE = (e) => 'object' == typeof e && null !== e && 'errorName' in e,
                dS = async (e) => {
                    if (!(e instanceof M.GX) || e.statusCode !== M.X1.BAD_REQUEST || !(0, dv.Nh)(e.cause) || !e.cause.response) return null;
                    try {
                        let t = await e.cause.response.json();
                        if (!(0, T.u4)(t)) return null;
                        let a = {};
                        'string' == typeof t.name && (a.errorName = t.name);
                        let i = t.details;
                        return ((0, T.u4)(i) && 'string' == typeof i.correctRoomId && (a.correctRoomId = i.correctRoomId), a);
                    } catch (e) {
                        return null;
                    }
                },
                dK = D.gK
                    .compose(
                        D.gK.model('Multivibe', {
                            contextMenuRooms: D.gK.map(dy.u.props({ isRenamed: !1 })),
                            invitationRoom: D.gK.maybeNull(id.b),
                            createdRoomId: D.gK.maybeNull(D.gK.string),
                            duplicateRoomId: D.gK.maybeNull(D.gK.string),
                            promoModal: nd.q,
                            inviteModal: nd.q,
                            disabledRoomInfoModal: nd.q,
                            disabledRoomId: D.gK.maybeNull(D.gK.string),
                            errorName: D.gK.maybeNull(D.gK.string),
                        }),
                        el.X,
                        O.p,
                    )
                    .views((e) => ({
                        get isEnabled() {
                            let { experiments: t } = (0, P.M)(e);
                            return t.checkExperiment(_.z.WebNextWaveForTwo, 'on');
                        },
                        get isOnboardingEnabled() {
                            let { experiments: t } = (0, P.M)(e);
                            return t.checkExperiment(_.z.WebNextWaveForTwoOnboarding, 'on') && t.checkExperiment(_.z.WebNextSlidesPage, 'on');
                        },
                        get isGetRoomByIdLoading() {
                            return e.isNeededToLoad || e.loadingState === V.G.PENDING;
                        },
                        get isGetRoomByIdRejected() {
                            return e.loadingState === V.G.REJECT;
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
                                for (let l of ((null == r ? void 0 : r.length) && t.setContextMenuRoom((0, dm.f)(r), a, i), e.contextMenuRooms.values()))
                                    l.id === a && ((l.name = i), (l.isRenamed = !0));
                            },
                            removeContextMenuRoom(t) {
                                e.contextMenuRooms.delete(t);
                            },
                            getRoomById: (0, D.L3)(function* (t) {
                                let { roomId: a } = t;
                                if (e.loadingState === V.G.PENDING) return;
                                let { waveResource: i, modelActionsLogger: r } = (0, D._$)(e);
                                ((e.invitationRoom = null), (e.errorName = null));
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let t = yield i.getRoomById({ roomId: a });
                                    ((e.invitationRoom = (0, D.wg)((0, tA.Q)(t))), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t),
                                        t instanceof M.GX && t.statusCode === M.X1.NOT_FOUND && (e.errorName = dp.z.ROOM_NOT_FOUND),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                            }),
                            createRoom: (0, D.L3)(function* () {
                                let { waveResource: t, modelActionsLogger: a } = (0, D._$)(e);
                                e.errorName = null;
                                try {
                                    let a = yield t.createRoom();
                                    if (!db(a)) return r3.F.ERROR;
                                    let i = (0, tA.Q)(a);
                                    return ((e.createdRoomId = null == i ? void 0 : i.id), r3.F.OK);
                                } catch (i) {
                                    a.error(i);
                                    let t = yield dS(i);
                                    return (dE(t) && t.errorName === dp.z.ROOM_LIMIT_EXCEEDED && (e.errorName = dp.z.ROOM_LIMIT_EXCEEDED), r3.F.ERROR);
                                }
                            }),
                            enterRoom: (0, D.L3)(function* (t) {
                                let { waveResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                ((e.errorName = null), (e.duplicateRoomId = null));
                                try {
                                    let i = yield a.enterRoom(t);
                                    if (!db(i)) return r3.F.ERROR;
                                    return ((e.invitationRoom = (0, D.wg)((0, tA.Q)(i))), r3.F.OK);
                                } catch (a) {
                                    i.error(a);
                                    let t = yield dS(a);
                                    return (
                                        dE(t) &&
                                            t.errorName === dp.z.ROOM_DUPLICATION &&
                                            t.correctRoomId &&
                                            ((e.errorName = dp.z.ROOM_DUPLICATION), (e.duplicateRoomId = t.correctRoomId)),
                                        r3.F.ERROR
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
                                ((e.loadingState = V.G.IDLE),
                                    (e.duplicateRoomId = null),
                                    (e.disabledRoomId = null),
                                    (e.errorName = null),
                                    e.destroyItems([e.invitationRoom]));
                            },
                        };
                        return t;
                    }),
                dI = D.gK
                    .model('ContextMenuAddTracksToPlaylist', { playlistsWithoutTracks: D.gK.array(tV.$), playlistsLoadingState: el.X, tracksLoadingState: el.X })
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
                        loadPlaylistsWithoutTracks: (0, D.L3)(function* () {
                            let { modelActionsLogger: t, usersResource: a } = (0, D._$)(e),
                                { user: i } = (0, P.M)(e),
                                r = i.account.data.uid;
                            if (r && !e.playlistsLoadingState.isLoading)
                                try {
                                    ((e.playlistsWithoutTracks = (0, D.wg)([])), (e.playlistsLoadingState.loadingState = V.G.PENDING));
                                    let t = yield a.getCreatedPlaylists({ userId: r, page: 0, pageSize: 1500 });
                                    ((e.playlistsWithoutTracks = (0, D.wg)(t.map(tL.j))), (e.playlistsLoadingState.loadingState = V.G.RESOLVE));
                                } catch (a) {
                                    ((e.playlistsLoadingState.loadingState = V.G.REJECT), t.error(a));
                                }
                        }),
                        fetchPlaylistTrackIds: (0, D.L3)(function* (t) {
                            let { user: a } = (0, P.M)(e),
                                i = a.account.data.uid;
                            if (!i || e.tracksLoadingState.isLoading) return null;
                            let { usersResource: r, modelActionsLogger: l } = (0, D._$)(e);
                            try {
                                e.tracksLoadingState.loadingState = V.G.PENDING;
                                let [a] = yield r.getPlaylistsByKinds({ userId: i, kinds: [t], withTracks: !0 });
                                if (((e.tracksLoadingState.loadingState = V.G.RESOLVE), !a)) return [];
                                return a.tracks.map((e) => {
                                    let { id: t } = e;
                                    return String(t);
                                });
                            } catch (t) {
                                return ((e.tracksLoadingState.loadingState = V.G.REJECT), l.error(t), null);
                            }
                        }),
                    }));
            var dL = a(39499),
                dT = a(98953);
            let dh = { width: '614', height: '556' },
                dN = { width: '100%', height: '240' },
                dA = (e) => ({ width: e ? dN.width : dh.width, height: e ? dN.height : dh.height }),
                df = { width: '614', height: '244' },
                dC = { width: '100%', height: '240' };
            var dR = a(10285),
                dk = a(42668),
                dD = a(21944),
                dP = a(71594);
            let d_ = (e) => e.replace(dD.ew, ''),
                dO = (e) => (dP.s.test(e) ? e : ''.concat(e).concat(dD.ew)),
                dw = (e) => {
                    let { width: t, height: a, iframeUri: i, listenMessage: r } = e,
                        l = d_(t),
                        n = d_(a),
                        s = dO(t),
                        o = dO(a);
                    return '<iframe frameborder="0" allow="clipboard-write" style="border:none;width:'
                        .concat(s, ';height:')
                        .concat(o, ';" width="')
                        .concat(l, '" height="')
                        .concat(n, '" src="')
                        .concat(i, '">')
                        .concat(r, '</iframe>');
                },
                dG = D.gK.model({ width: D.gK.string, height: D.gK.string }),
                dM = dG
                    .props({
                        id: D.gK.number,
                        type: D.gK.literal(dT.Y.ALBUM),
                        title: D.gK.string,
                        path: D.gK.string,
                        artistName: D.gK.maybeNull(D.gK.string),
                        artistId: D.gK.maybeNull(D.gK.string),
                        listenMessage: D.gK.maybeNull(D.gK.string),
                    })
                    .views((e) => {
                        let t = {
                            get iframeUri() {
                                let { location: t } = (0, P.M)(e);
                                return ((e) => {
                                    let { tld: t, id: a } = e;
                                    return 'https://music.yandex.'.concat(t, '/iframe/album/').concat(a);
                                })({ tld: t.tld, id: e.id });
                            },
                            get entityUri() {
                                let { location: t } = (0, P.M)(e),
                                    { config: a } = (0, D._$)(e);
                                return ''.concat((0, dR.r)(a.iframe.entityBaseUrl, t.tld, dk.B)).concat(e.path);
                            },
                            get artistUri() {
                                if (null === e.artistId) return null;
                                let { location: t } = (0, P.M)(e),
                                    { config: a } = (0, D._$)(e);
                                return ''.concat((0, dR.r)(a.iframe.entityBaseUrl, t.tld, dk.B), '/artist/').concat(e.artistId);
                            },
                            get iframeCode() {
                                var a;
                                return dw({ width: e.width, height: e.height, iframeUri: t.iframeUri, listenMessage: null != (a = e.listenMessage) ? a : '' });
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
            var dU = a(89122);
            let dB = dG
                    .props({
                        id: D.gK.string,
                        type: D.gK.literal(dT.Y.PLAYLIST),
                        title: D.gK.maybeNull(D.gK.string),
                        path: D.gK.string,
                        ownerUid: D.gK.number,
                        ownerName: D.gK.maybeNull(D.gK.string),
                        listenMessage: D.gK.maybeNull(D.gK.string),
                    })
                    .views((e) => {
                        let t = {
                            get iframeUri() {
                                let { location: t } = (0, P.M)(e);
                                return ((e) => {
                                    let { tld: t, ownerUid: a, id: i } = e;
                                    return 'https://music.yandex.'.concat(t, '/iframe/playlist/').concat(a, '/').concat(i);
                                })({ tld: t.tld, ownerUid: e.ownerUid, id: e.id });
                            },
                            get entityUri() {
                                let { location: t } = (0, P.M)(e),
                                    { config: a } = (0, D._$)(e);
                                return ''.concat((0, dR.r)(a.iframe.entityBaseUrl, t.tld, dk.B)).concat(e.path);
                            },
                            get iframeCode() {
                                var a;
                                return dw({ width: e.width, height: e.height, iframeUri: t.iframeUri, listenMessage: null != (a = e.listenMessage) ? a : '' });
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
                                    .concat((0, dU.A)(r))),
                            );
                        },
                    })),
                dV = dG
                    .props({
                        id: D.gK.string,
                        albumId: D.gK.maybeNull(D.gK.number),
                        type: D.gK.literal(dT.Y.TRACK),
                        title: D.gK.string,
                        path: D.gK.string,
                        artistName: D.gK.maybeNull(D.gK.string),
                        artistId: D.gK.maybeNull(D.gK.string),
                        listenMessage: D.gK.maybeNull(D.gK.string),
                    })
                    .views((e) => {
                        let t = {
                            get iframeUri() {
                                var a;
                                let { location: t } = (0, P.M)(e);
                                return ((e) => {
                                    let { tld: t, id: a, albumId: i } = e;
                                    return void 0 !== i
                                        ? 'https://music.yandex.'.concat(t, '/iframe/album/').concat(i, '/track/').concat(a)
                                        : 'https://music.yandex.'.concat(t, '/iframe/track/').concat(a);
                                })({ tld: t.tld, id: e.id, albumId: null != (a = e.albumId) ? a : void 0 });
                            },
                            get entityUri() {
                                let { location: t } = (0, P.M)(e),
                                    { config: a } = (0, D._$)(e);
                                return ''.concat((0, dR.r)(a.iframe.entityBaseUrl, t.tld, dk.B)).concat(e.path);
                            },
                            get artistUri() {
                                if (null === e.artistId) return null;
                                let { location: t } = (0, P.M)(e),
                                    { config: a } = (0, D._$)(e);
                                return ''.concat((0, dR.r)(a.iframe.entityBaseUrl, t.tld, dk.B), '/artist/').concat(e.artistId);
                            },
                            get iframeCode() {
                                var i;
                                return dw({ width: e.width, height: e.height, iframeUri: t.iframeUri, listenMessage: null != (i = e.listenMessage) ? i : '' });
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
                dx = D.gK.union(dV, dM, dB),
                dF = D.gK.model({ entity: D.gK.maybeNull(dx), modal: nd.q }).actions((e) => ({
                    openModal(t) {
                        let { settings: a } = (0, P.M)(e);
                        ((e.entity = ((e, t) => {
                            if (e.variant === dT.Y.TRACK)
                                return ((e) => {
                                    let t,
                                        { variant: a, id: i, title: r, path: l, trackArtistName: n, trackArtistId: s, trackAlbumId: o, isMobile: d } = e;
                                    return (0, D.wg)({
                                        id: i,
                                        type: a,
                                        albumId: o,
                                        title: r,
                                        path: l,
                                        artistName: null != n ? n : null,
                                        artistId: null != s ? s : null,
                                        ...{ width: (t = d) ? dC.width : df.width, height: t ? dC.height : df.height },
                                    });
                                })({ ...e, isMobile: t });
                            if (e.variant === dT.Y.ALBUM) {
                                let a = e.id;
                                if (void 0 === a) throw new dL.t('Missing album ID');
                                return ((e) => {
                                    let { variant: t, id: a, title: i, path: r, albumArtistName: l, albumArtistId: n, isMobile: s } = e;
                                    return (0, D.wg)({ id: a, type: t, title: i, path: r, artistName: null != l ? l : null, artistId: null != n ? n : null, ...dA(s) });
                                })({ ...e, id: a, isMobile: t });
                            }
                            if (e.variant === dT.Y.PLAYLIST)
                                return ((e) => {
                                    let { variant: t, id: a, title: i, path: r, playlistOwnerName: l, playlistOwnerUid: n, isMobile: s } = e;
                                    return (0, D.wg)({
                                        id: String(a),
                                        type: t,
                                        title: null != i ? i : null,
                                        path: null != r ? r : null,
                                        ownerName: l,
                                        ownerUid: n,
                                        ...dA(s),
                                    });
                                })({ ...e, isMobile: t });
                            throw new dL.t('Unknown variant');
                        })({ ...t, title: (0, T.ky)(t.title || '', { whiteList: {} }) }, a.isMobile)),
                            e.modal.open());
                    },
                    closeModal() {
                        (e.modal.close(), (e.entity = null));
                    },
                })),
                dj = D.gK
                    .compose(
                        D.gK.model('SharedVibe', {
                            shareId: D.gK.maybe(D.gK.string),
                            vibe: D.gK.maybeNull(eH.G),
                            modal: D.gK.optional(nd.q, {}),
                            unavailableModal: D.gK.optional(nd.q, {}),
                        }),
                        el.X,
                        O.p,
                    )
                    .volatile(() => ({ viewKey: 0 }))
                    .views((e) => ({
                        get isNdaLabelEnabled() {
                            let { experiments: t } = (0, P.M)(e);
                            return t.checkExperiment(_.z.WebNextWaveLikesAndSharesNdaLabel, 'on');
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            getData: (0, D.L3)(function* (a, i) {
                                if (e.isLoading) return;
                                let { waveResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                (t.reset(), (e.shareId = a));
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let t = i;
                                    if ((t || (t = (yield r.getShare({ shareId: a })).data), e.shareId !== a || e.isNeededToLoad || e.isResolved)) return;
                                    ((e.vibe = (0, D.wg)((0, eE.l)(t.wave, t.agent))), (e.viewKey += 1), (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (l.error(t), e.shareId === a && e.isLoading && (e.loadingState = V.G.REJECT));
                                }
                            }),
                            reset() {
                                ((e.loadingState = V.G.IDLE), (e.shareId = void 0), e.modal.close(), e.unavailableModal.close(), e.destroyItems([e.vibe]));
                            },
                        };
                        return t;
                    }),
                dW = D.gK.model('Network', { isOffline: D.gK.optional(D.gK.boolean, !1) }),
                dX = D.gK.model('Entity', { progress: D.gK.maybe(D.gK.number), loadingState: D.gK.enumeration(Object.values(B.DT)) }),
                d$ = D.gK
                    .model('Slam', { networkStatus: dW, offlineMode: D.gK.maybe(D.gK.boolean), tracks: D.gK.map(dX) })
                    .views((e) => {
                        let t = {
                            get hasDownloadedTracks() {
                                for (let a of e.tracks.keys()) if (t.isTrackDownloaded(a)) return !0;
                                return !1;
                            },
                            isTrackDownloaded: (t) => {
                                var a;
                                return (null == (a = e.tracks.get(t)) ? void 0 : a.loadingState) === B.DT.DOWNLOADED;
                            },
                            isTrackDownloading: (t) => {
                                var a;
                                return (null == (a = e.tracks.get(t)) ? void 0 : a.loadingState) === B.DT.DOWNLOADING;
                            },
                            getTrackDownloadingProgress: (t) => {
                                var a, i;
                                return null != (i = null == (a = e.tracks.get(t)) ? void 0 : a.progress) ? i : 0;
                            },
                            isPlaylistDownloaded: (e) =>
                                e.every((e) => {
                                    let [a] = (0, Z.d)(e);
                                    return !!a && t.isTrackDownloaded(a);
                                }),
                            isPlaylistDownloading: (e) =>
                                e.some((e) => {
                                    let [a] = (0, Z.d)(e);
                                    return !!a && t.isTrackDownloading(a);
                                }),
                            getPlaylistDownloadingProgress: (e) =>
                                Math.floor(
                                    (e.reduce((e, a) => {
                                        let [i] = (0, Z.d)(a);
                                        return i && t.isTrackDownloaded(i) ? e + 1 : e;
                                    }, 0) /
                                        e.length) *
                                        100,
                                ),
                            get isOfflineModeEnabled() {
                                if (!(0, D._n)(e)) return !1;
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
                            e.tracks = (0, D.wg)(t);
                        },
                        setOfflineMode: function (t) {
                            let a = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                                { localStorage: i } = (0, D._$)(e);
                            ((e.offlineMode = t), a && i.set(nl.c.OfflineMode, t));
                        },
                    }));
            var dY = a(33396),
                dJ = a(16473),
                dq = a(28692);
            let dH = [oy.MT.PLAYING, oy.MT.LOADING_MEDIA_SOURCE, oy.MT.BUFFERING],
                dz = D.gK.model('UnloadedEntityMeta', { id: D.gK.union(D.gK.number, D.gK.string), albumId: D.gK.maybe(D.gK.union(D.gK.number, D.gK.string)) }),
                dQ = D.gK.model('UnloadedEntityData', { meta: dz, type: D.gK.literal(oy.z4.Unloaded) }),
                dZ = D.gK
                    .model('BaseSonataState', {
                        contextType: D.gK.maybeNull(D.gK.enumeration(Object.values(sF.K))),
                        contextId: D.gK.maybeNull(D.gK.string),
                        entityMeta: D.gK.maybeNull(oE),
                        status: D.gK.enumeration(Object.values(oy.MT)),
                        canMoveForward: D.gK.boolean,
                        canMoveBackward: D.gK.boolean,
                        canSpeed: D.gK.boolean,
                        repeatMode: D.gK.enumeration(Object.values(dq.pM)),
                        canChangeRepeatMode: D.gK.boolean,
                        volume: D.gK.maybe(D.gK.number),
                        speed: D.gK.maybe(D.gK.number),
                        position: D.gK.maybeNull(D.gK.number),
                        duration: D.gK.maybeNull(D.gK.number),
                        canShuffle: D.gK.boolean,
                        shuffle: D.gK.boolean,
                        quality: D.gK.enumeration(Object.values(dJ.e)),
                        unloadedEntitiesData: D.gK.maybe(D.gK.array(dQ)),
                    })
                    .volatile(() => ({ volatileUnloadedEntitiesData: void 0 }))
                    .views((e) => ({
                        get unloadedEntitiesDataFromModels() {
                            var t;
                            return null != (t = e.volatileUnloadedEntitiesData) ? t : (0, nh.HO)(e.unloadedEntitiesData);
                        },
                        get isVibeContext() {
                            return e.contextType === sF.K.Vibe;
                        },
                        get isGenerativeContext() {
                            return e.contextType === sF.K.Generative;
                        },
                        get isPaused() {
                            return e.status === oy.MT.PAUSED;
                        },
                        get isPlaying() {
                            return dH.includes(e.status);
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
                        setEntityMeta: (t) => {
                            t && t.data.meta && (e.entityMeta && (0, D.Yo)(e.entityMeta), (e.entityMeta = ov(t)));
                        },
                        setUnloadedEntitiesData: (t) => {
                            t && ((e.volatileUnloadedEntitiesData = (0, dY.A)(t)), (e.unloadedEntitiesData = (0, D.wg)(t)));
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
                        playlistFilter: D.gK.maybe(D.gK.string),
                        areCoresRegistered: D.gK.boolean,
                        isVHCoreRegistered: D.gK.boolean,
                        shouldApplyYnisonState: D.gK.optional(D.gK.boolean, !0),
                        isCrossFadeEnabled: D.gK.boolean,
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
                            let { containerStorage: a } = (0, D._$)(e);
                            (a.set(nl.c.CrossFadeMode, t, { expires: 365 }), (e.isCrossFadeEnabled = t));
                        },
                    }))
                    .named('SonataState'),
                d0 = lk.Z.props({ tracksLoadingState: D.gK.optional(el.X, { loadingState: V.G.IDLE }) }),
                d1 = D.gK
                    .model('ContextMenuTrackPlaylists', { playlists: D.gK.array(d0), playlistsLoadingState: D.gK.optional(el.X, { loadingState: V.G.IDLE }) })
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
                        loadPlaylistsWithoutTracks: (0, D.L3)(function* () {
                            let t = (0, P.M)(e).user.account.data.uid;
                            if (!t || e.playlistsLoadingState.isLoading) return;
                            let { usersResource: a, modelActionsLogger: i } = (0, D._$)(e);
                            ((0, D.Yo)(e.playlists), (e.playlistsLoadingState.loadingState = V.G.PENDING));
                            try {
                                let i = yield a.getCreatedPlaylists({ userId: t });
                                ((e.playlists = (0, D.wg)(i.map(tL.j))), (e.playlistsLoadingState.loadingState = V.G.RESOLVE));
                            } catch (t) {
                                ((e.playlistsLoadingState.loadingState = V.G.REJECT), i.error(t));
                            }
                        }),
                        fetchPlaylistTracks: (0, D.L3)(function* (t, a) {
                            let i = e
                                    .getFilteredPlaylists(a)
                                    .slice(t, t + 20)
                                    .filter((e) => e.tracksLoadingState.isNeededToLoad),
                                r = (0, P.M)(e).user.account.data.uid;
                            if (!r || !i.length) return r3.F.OK;
                            let { usersResource: l, modelActionsLogger: n } = (0, D._$)(e),
                                s = (t) => e.playlists.includes(t);
                            i.forEach((e) => {
                                e.tracksLoadingState.loadingState = V.G.PENDING;
                            });
                            try {
                                let e = yield l.getPlaylistsByKinds({ userId: r, kinds: i.map((e) => e.kind), withTracks: !0 });
                                for (let t of i.filter(s)) {
                                    let a = e.find((e) => e.kind === t.kind);
                                    (a ? ((t.tracks = (0, D.wg)(a.tracks.map(lC))), (t.revision = a.revision)) : (t.isAvailable = !1),
                                        (t.tracksLoadingState.loadingState = V.G.RESOLVE));
                                }
                                return r3.F.OK;
                            } catch (e) {
                                return (
                                    i.filter(s).forEach((e) => {
                                        e.tracksLoadingState.loadingState = V.G.REJECT;
                                    }),
                                    n.error(e),
                                    r3.F.ERROR
                                );
                            }
                        }),
                    })),
                d3 = D.gK.model('Credit', { title: D.gK.string, value: D.gK.string }),
                d2 = D.gK
                    .model('CurrentTrackInfo', {
                        id: D.gK.maybeNull(D.gK.union(D.gK.string, D.gK.number)),
                        albumId: D.gK.maybeNull(D.gK.number),
                        isUGC: D.gK.maybeNull(D.gK.boolean),
                        trackLoadingState: D.gK.enumeration(Object.values(V.G)),
                        fullTrack: D.gK.maybeNull(er.v),
                        creditsLoadingState: D.gK.enumeration(Object.values(V.G)),
                        credits: D.gK.maybeNull(D.gK.array(d3)),
                        modal: nd.q,
                        fullDescription: D.gK.maybeNull(D.gK.string),
                        descriptionLoadingState: D.gK.enumeration(Object.values(V.G)),
                    })
                    .views((e) => ({
                        get isTrackIdle() {
                            return e.trackLoadingState === V.G.IDLE;
                        },
                        get isCreditsIdle() {
                            return e.creditsLoadingState === V.G.IDLE;
                        },
                        get isTrackLoading() {
                            return e.trackLoadingState === V.G.PENDING || e.trackLoadingState === V.G.IDLE;
                        },
                        get isTrackRejected() {
                            return e.trackLoadingState === V.G.REJECT;
                        },
                        get isCreditsLoading() {
                            return e.creditsLoadingState === V.G.PENDING || e.creditsLoadingState === V.G.IDLE;
                        },
                        get isCreditsRejected() {
                            return e.creditsLoadingState === V.G.REJECT;
                        },
                        get isRejected() {
                            return e.creditsLoadingState === V.G.REJECT && e.trackLoadingState === V.G.REJECT;
                        },
                    }))
                    .actions((e) => ({
                        setTrack(t) {
                            let { id: a, albumId: i, isUGC: r } = t;
                            ((e.id = a), (e.albumId = i), (e.isUGC = r));
                        },
                        getFullTrack: (0, D.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (!e.id || e.trackLoadingState === V.G.PENDING) return null;
                            try {
                                e.trackLoadingState = V.G.PENDING;
                                let a = yield t.getFullInfoTrack({ trackId: e.id, albumId: e.albumId });
                                if (!a) return null;
                                ((e.fullTrack = (0, D.wg)((0, tg.v)(a.track))), (e.trackLoadingState = V.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.trackLoadingState = V.G.REJECT));
                            }
                            return null;
                        }),
                        getFullDescription: (0, D.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (!e.id || e.descriptionLoadingState === V.G.PENDING) return null;
                            try {
                                e.descriptionLoadingState = V.G.PENDING;
                                let a = yield t.getFullDescriptionTrack({ trackId: e.id });
                                if (!a) return null;
                                ((e.fullDescription = a.description), (e.descriptionLoadingState = V.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.descriptionLoadingState = V.G.REJECT));
                            }
                            return null;
                        }),
                        getTrackMeta: (0, D.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (!e.id || e.trackLoadingState === V.G.PENDING) return null;
                            try {
                                e.trackLoadingState = V.G.PENDING;
                                let a = yield t.getTracksMeta({ trackIds: [e.id], removeDuplicates: !0 });
                                if (!a || !a.length) return null;
                                a[0] && ((e.fullTrack = (0, D.wg)((0, tg.v)(a[0]))), (e.trackLoadingState = V.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.trackLoadingState = V.G.REJECT));
                            }
                            return null;
                        }),
                        getCreditsInfo: (0, D.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (!e.id || e.creditsLoadingState === V.G.PENDING) return null;
                            try {
                                e.creditsLoadingState = V.G.PENDING;
                                let a = yield t.getCredits({ trackId: e.id });
                                ((e.credits = (0, D.wg)(null == a ? void 0 : a.credits)), (e.creditsLoadingState = V.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.creditsLoadingState = V.G.REJECT));
                            }
                            return null;
                        }),
                        reset() {
                            ((e.id = null),
                                (e.albumId = null),
                                (e.isUGC = null),
                                (e.trackLoadingState = V.G.IDLE),
                                (e.descriptionLoadingState = V.G.IDLE),
                                (e.creditsLoadingState = V.G.IDLE),
                                (e.fullTrack = null),
                                (e.credits = null));
                        },
                    })),
                d4 = D.gK.model('TrackComplaint', { trackId: D.gK.maybeNull(D.gK.string), modal: nd.q }).actions((e) => ({
                    setTrackId(t) {
                        e.trackId = t;
                    },
                    reset() {
                        e.trackId = null;
                    },
                })),
                d5 = D.gK
                    .compose(
                        D.gK.model('TrackLyrics', {
                            lyrics: D.gK.maybeNull(D.gK.string),
                            major: D.gK.maybeNull(oN),
                            lyricId: D.gK.maybeNull(D.gK.number),
                            writers: D.gK.array(D.gK.string),
                            externalLyricId: D.gK.maybeNull(D.gK.string),
                            modal: nd.q,
                            track: D.gK.maybeNull(er.v),
                            trackId: D.gK.maybeNull(D.gK.union(D.gK.string, D.gK.number)),
                            currentTrackId: D.gK.maybeNull(D.gK.union(D.gK.string, D.gK.number)),
                            hasError: D.gK.optional(D.gK.boolean, !1),
                        }),
                        el.X,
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
                                e.track = (0, D.wg)({ ...(0, nh.HO)(t) });
                            },
                            resetShouldShowError() {
                                e.hasError = !1;
                            },
                            getLyrics: (0, D.L3)(function* (a) {
                                let { config: i, tracksResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING && e.currentTrackId !== a)
                                    try {
                                        ((e.loadingState = V.G.PENDING), (e.currentTrackId = a));
                                        let { downloadUrl: l, major: n, externalLyricId: s, lyricId: d, writers: g } = yield r.getLyrics(oT(i, a, o.TEXT));
                                        ((e.major = oh(n)),
                                            (e.externalLyricId = s),
                                            (e.lyricId = d),
                                            (e.writers = (0, D.wg)(g || [])),
                                            yield t.downloadLyrics(l),
                                            (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        ((e.loadingState = V.G.REJECT), (e.currentTrackId = null), (e.hasError = !0), e.modal.isOpened && e.modal.close(), l.error(t));
                                    }
                            }),
                            downloadLyrics: (0, D.L3)(function* (t) {
                                let { prefixlessResource: a } = (0, D._$)(e);
                                e.lyrics = yield a.getLyricsText(t);
                            }),
                            sendViews: (0, D.L3)(function* (t) {
                                let { trackId: a, albumId: i } = t,
                                    { lyricViewsResource: r, modelActionsLogger: l } = (0, D._$)(e);
                                if (e.loadingState === V.G.RESOLVE)
                                    try {
                                        if (!e.major || !e.lyricId || !e.externalLyricId || !e.currentTrackId) return;
                                        yield r.sendViews({
                                            lyricViews: [
                                                {
                                                    id: (0, oK.A)(),
                                                    trackId: a,
                                                    majorId: e.major.id,
                                                    lyricId: e.lyricId,
                                                    externalLyricId: e.externalLyricId,
                                                    lyricFormat: o.TEXT,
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
            var d7 = a(68376),
                d6 = a(51235);
            !(function (e) {
                ((e.PROCESSING = 'processing'), (e.PLAYABLE = 'playable'));
            })(m || (m = {}));
            var d8 = (function (e) {
                    return ((e.TOO_MANY_FILES = 'TOO_MANY_FILES'), (e.UNKNOWN_ERROR = 'UNKNOWN_ERROR'), e);
                })({}),
                d9 = a(32932);
            (p || (p = {})).TOO_MANY_FILES = 'TOO_MANY_FILES';
            let ge = D.gK
                .model('TrackUgcUploadModel', {
                    loadingState: D.gK.enumeration(Object.values(d9.p)),
                    errorReason: D.gK.maybeNull(D.gK.enumeration(Object.values(d8))),
                    playlistKind: D.gK.number,
                    trackId: D.gK.maybeNull(D.gK.string),
                    uploadUrl: D.gK.maybeNull(D.gK.string),
                })
                .volatile(() => ({ file: null, abortController: null }))
                .actions((e) => {
                    let t = {
                        setFile(t) {
                            e.file = t;
                        },
                        getUploadUrl: (0, D.L3)(function* () {
                            if (!(0, D._n)(e)) return;
                            let { loaderResource: t, modelActionsLogger: a } = (0, D._$)(e),
                                { user: i } = (0, P.M)(e);
                            if (![d9.p.IDLE, d9.p.REJECT].includes(e.loadingState)) return;
                            e.loadingState = d9.p.PREPARE;
                            let r = i.account.data.uid;
                            if (r)
                                try {
                                    var l;
                                    let a = null == (l = e.file) ? void 0 : l.name,
                                        i = yield t.getUploadUrl({ playlistId: ''.concat(r, ':').concat(e.playlistKind), uid: r, path: a });
                                    if (i && 'result' in i && i.result === p.TOO_MANY_FILES) {
                                        ((e.loadingState = d9.p.REJECT), (e.errorReason = d8.TOO_MANY_FILES));
                                        return;
                                    }
                                    if (i && 'post-target' in i && 'ugc-track-id' in i) {
                                        ((e.uploadUrl = i['post-target']), (e.trackId = i['ugc-track-id']));
                                        return;
                                    }
                                    ((e.errorReason = d8.UNKNOWN_ERROR), (e.loadingState = d9.p.REJECT));
                                    return;
                                } catch (t) {
                                    ((e.loadingState = d9.p.REJECT), a.error(t));
                                    return;
                                }
                        }),
                        uploadFile: (0, D.L3)(function* () {
                            if (!(0, D._n)(e)) return;
                            let { prefixlessResource: t, modelActionsLogger: a } = (0, D._$)(e);
                            if (e.loadingState === d9.p.PREPARE && e.uploadUrl && e.file) {
                                e.loadingState = d9.p.UPLOADING;
                                try {
                                    let a = new FormData();
                                    a.append('file', e.file);
                                    let i = new AbortController(),
                                        r = i.signal;
                                    ((e.abortController = i), yield t.uploadFile({ url: e.uploadUrl, formData: a }, { signal: r }), (e.loadingState = d9.p.PROCESSING));
                                    return;
                                } catch (t) {
                                    ((e.loadingState = d9.p.REJECT), a.error(t));
                                    return;
                                }
                            }
                        }),
                        runUpload: (0, D.L3)(function* () {
                            (0, D._n)(e) && (yield t.getUploadUrl(), e.loadingState !== d9.p.REJECT && (yield t.uploadFile()));
                        }),
                        retryUpload() {
                            if ((this.reset(), !(0, D._n)(e))) return;
                            let { ugcUploadCenter: t } = (0, P.M)(e);
                            t.runUploadTracksQueue();
                        },
                        abortUpload() {
                            var t;
                            if (((e.loadingState = d9.p.CANCELLED), null == (t = e.abortController) || t.abort(), !(0, D._n)(e))) return;
                            let { ugcUploadCenter: a } = (0, P.M)(e);
                            a.clearCancelledUploads();
                        },
                        reset() {
                            ((e.loadingState = d9.p.IDLE), (e.trackId = null), (e.uploadUrl = null), (e.abortController = null));
                        },
                    };
                    return t;
                });
            var gt = a(84985);
            let ga = D.gK.model('UgcUploadCenterNotificationsPairModel', { playlist: tV.$, type: D.gK.enumeration(Object.values(gt.u)) }),
                gi = D.gK
                    .model('UgcUploadCenterNotificationsModel', { pairs: D.gK.array(ga) })
                    .views((e) => ({ isNotificationExists: (t, a) => e.pairs.some((e) => e.playlist.kind === t && e.type === a) }))
                    .actions((e) => {
                        let t = {
                            addNotification(t, a) {
                                e.pairs.push({ playlist: (0, nh.HO)(t), type: a });
                            },
                            addNonexistentNotification(a, i) {
                                e.isNotificationExists(a.kind, i) || t.addNotification(a, i);
                            },
                            showAllNotifications() {
                                let t = (0, nh.HO)(e.pairs);
                                return ((e.pairs = (0, D.wg)([])), t);
                            },
                        };
                        return t;
                    }),
                gr = D.gK.model('UgcUploadCenterTrackPlaylistPair', { playlist: tV.$, file: ge }),
                gl = D.gK
                    .model('UgcUploadCenterModel', { tracks: D.gK.array(gr), notifications: gi, checkProcessingTracksAttempts: D.gK.number })
                    .views((e) => ({
                        get isAvailable() {
                            let { experiments: t } = (0, P.M)(e);
                            return !t.checkExperiment(_.z.WebNextUgcUploadDegradation, 'on');
                        },
                        getUploadingTracksByPlaylistKind: (t) => (t ? e.tracks.filter((e) => e.playlist.kind === t).map((e) => e.file) : []),
                        getTracksByLoadingState: (t) => e.tracks.filter((e) => e.file.loadingState === t).map((e) => e.file),
                        get idleTracks() {
                            return this.getTracksByLoadingState(d9.p.IDLE);
                        },
                        get preparingTracks() {
                            return this.getTracksByLoadingState(d9.p.PREPARE);
                        },
                        get uploadingTracks() {
                            return this.getTracksByLoadingState(d9.p.UPLOADING);
                        },
                        get processingTracks() {
                            return this.getTracksByLoadingState(d9.p.PROCESSING);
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
                                        if (t.size > 0x19000000) return void e.notifications.addNonexistentNotification(a, gt.u.FILE_TOO_LARGE);
                                        let i = ge.create({ loadingState: d9.p.IDLE, playlistKind: a.kind });
                                        i.setFile(t);
                                        let r = gr.create({ file: i, playlist: (0, nh.HO)(a) });
                                        e.tracks.unshift(r);
                                    }),
                                    !(0, D._n)(e))
                                )
                                    return;
                                let { playlist: i } = (0, P.M)(e);
                                (i.search.setText(''), i.search.reset(), this.runUploadTracksQueue());
                            },
                            async runUploadTracksQueue() {
                                let a = e.idleTracks;
                                if (a.length && !e.hasTracksInUploadingState) {
                                    let i = a[a.length - 1];
                                    (i &&
                                        (await i.runUpload(),
                                        i.loadingState === d9.p.REJECT &&
                                            i.errorReason === d8.TOO_MANY_FILES &&
                                            ((e.tracks = (0, D.wg)([])), t.addNotificationForPlaylistKind(i.playlistKind, gt.u.TOO_MANY_FILES)),
                                        t.checkNotifications()),
                                        t.setCheckProcessingTracksAttempts(0),
                                        t.runUploadTracksQueue());
                                }
                            },
                            checkProcessingTracks: (0, D.L3)(function* () {
                                let { tracksResource: a, modelActionsLogger: i } = (0, D._$)(e),
                                    r = [];
                                if (e.checkProcessingTracksAttempts >= 25) return null;
                                t.setCheckProcessingTracksAttempts(e.checkProcessingTracksAttempts + 1);
                                try {
                                    let t = e.processingTracks.map((e) => e.trackId).filter((e) => !!e);
                                    if (!t.length) return null;
                                    let i = yield a.getTracksMeta({ trackIds: t, withProgress: !0 });
                                    null == i ||
                                        i.forEach((t) => {
                                            let a = e.tracks.find((e) => e.file.trackId === t.id && t.state === m.PLAYABLE);
                                            a && ((a.file.loadingState = d9.p.RESOLVE), a.file.trackId && r.push(a.file.trackId));
                                        });
                                } catch (e) {
                                    i.error(e);
                                }
                                return (t.checkNotifications(r), t.moveTracksFromUploadCenterToPlaylist(), null);
                            }),
                            moveTracksFromUploadCenterToPlaylist() {
                                var t;
                                if (!(0, D._n)(e)) return;
                                let { playlist: a } = (0, P.M)(e);
                                ((null == (t = a.meta) ? void 0 : t.kind) &&
                                    e.tracks.find((e) => {
                                        var t;
                                        return e.file.loadingState === d9.p.RESOLVE && e.playlist.kind === (null == (t = a.meta) ? void 0 : t.kind);
                                    }) &&
                                    a.refreshTracks(),
                                    (e.tracks = (0, D.wg)(e.tracks.filter((e) => e.file.loadingState !== d9.p.RESOLVE))));
                            },
                            setCheckProcessingTracksAttempts(t) {
                                e.checkProcessingTracksAttempts = t;
                            },
                            clearCancelledUploads() {
                                e.tracks = (0, D.wg)(e.tracks.filter((e) => e.file.loadingState !== d9.p.CANCELLED));
                            },
                            checkNotifications(a) {
                                let i = new Set();
                                (e.tracks.forEach((e) => i.add(e.playlist.kind)),
                                    i.forEach((i) => {
                                        let r = e.getUploadingTracksByPlaylistKind(i);
                                        if (!(!r.length || r.some((e) => e.loadingState !== d9.p.RESOLVE && e.loadingState !== d9.p.REJECT)))
                                            if (r.some((e) => e.loadingState === d9.p.REJECT)) {
                                                let l = !0;
                                                if (a && a.length) {
                                                    let t = r.map((e) => e.trackId).filter((e) => e),
                                                        i = (0, d7.A)(t, a, d6.A);
                                                    i.length &&
                                                        (l = i
                                                            .map((t) => e.tracks.find((e) => e.file.trackId === t))
                                                            .some((e) => (null == e ? void 0 : e.file.loadingState) === d9.p.REJECT));
                                                }
                                                l && t.addNotificationForPlaylistKind(i, gt.u.UNKNOWN_ERROR);
                                            } else t.addNotificationForPlaylistKind(i, gt.u.SUCCESS);
                                    }));
                            },
                            addNotificationForPlaylistKind(t, a) {
                                let i = e.getPlaylistByKind(t);
                                i && e.notifications.addNonexistentNotification(i, a);
                            },
                        };
                        return t;
                    }),
                gn = (e) => {
                    let { type: t, tag: a } = e.id;
                    return { title: e.name, seed: ''.concat(t, ':').concat(a), specialContext: e.specialContext, specialContextImage: e.specialContextImage };
                },
                gs = (e, t) => {
                    let a = [];
                    return (
                        t.possibleValues.forEach((e) => {
                            e.unspecified || a.push(((e) => ({ value: e.value, title: e.name, seed: e.serializedSeed, imageUrl: e.imageUrl }))(e));
                        }),
                        { type: e, title: t.name, values: (0, D.wg)(a) }
                    );
                };
            var go = a(80693);
            let gd = D.gK.model('ContextItem', {
                    title: D.gK.string,
                    seed: D.gK.string,
                    specialContext: D.gK.boolean,
                    specialContextImage: D.gK.optional(D.gK.string, ''),
                }),
                gg = D.gK.model('RestrictonValue', { value: D.gK.string, title: D.gK.string, seed: D.gK.string, imageUrl: D.gK.maybe(D.gK.string) }),
                gu = D.gK.model('Restricton', { type: D.gK.enumeration(Object.values(go.s)), title: D.gK.string, values: D.gK.array(gg) }),
                gc = D.gK
                    .compose(
                        D.gK.model('VibeSettings', {
                            contextItems: D.gK.array(gd),
                            diversity: D.gK.maybeNull(gu),
                            moodEnergy: D.gK.maybeNull(gu),
                            language: D.gK.maybeNull(gu),
                            modal: nd.q,
                        }),
                        el.X,
                    )
                    .actions((e) => ({
                        getData: (0, D.L3)(function* (t) {
                            let { rotorResource: a, modelActionsLogger: i } = (0, D._$)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    var r, l, n, s;
                                    e.loadingState = V.G.PENDING;
                                    let i = yield a.waveSettings(t);
                                    ((null == i || null == (r = i.settingRestrictions) ? void 0 : r.diversity) &&
                                        (e.diversity = gs(go.s.DIVERSITY, i.settingRestrictions.diversity)),
                                        (null == i || null == (l = i.settingRestrictions) ? void 0 : l.moodEnergy) &&
                                            (e.moodEnergy = gs(go.s.MOOD_ENERGY, i.settingRestrictions.moodEnergy)),
                                        (null == i || null == (n = i.settingRestrictions) ? void 0 : n.language) &&
                                            (e.language = gs(go.s.LANGUAGE, i.settingRestrictions.language)));
                                    let o =
                                        Array.isArray(null == i ? void 0 : i.blocks) &&
                                        (null == i || null == (s = i.blocks) ? void 0 : s.find((e) => (null == e ? void 0 : e.type) === 'contexts'));
                                    (o && Array.isArray(o.items) && (e.contextItems = (0, D.wg)(o.items.map(gn))),
                                        e.loadingState !== V.G.IDLE && (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), e.loadingState !== V.G.IDLE && (e.loadingState = V.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = V.G.IDLE),
                                (e.contextItems = (0, D.wg)([])),
                                (e.diversity = null),
                                (e.moodEnergy = null),
                                (e.language = null),
                                e.modal.close());
                        },
                    }));
            (!(function (e) {
                ((e.ALICE = 'alice'), (e.LUMEN = 'lumen'));
            })(y || (y = {})),
                (function (e) {
                    ((e.DONATION = 'DONATION'), (e.CONCERT = 'CONCERT'), (e.FACT = 'FACT'), (e.LUMEN = 'LUMEN'), (e.PERSONAL = 'PERSONAL'));
                })(b || (b = {})));
            let gm = (e) => {
                var t;
                return { title: e.title, url: e.url, faviconUrl: null != (t = e.faviconUrl) ? t : null };
            };
            var gp = a(7356),
                gy = a(48404);
            let gb = D.gK
                    .model('WordsBigCardPanel', {
                        isOpened: D.gK.optional(D.gK.boolean, !1),
                        trackId: D.gK.maybe(D.gK.string),
                        cardId: D.gK.maybe(D.gK.string),
                        submittedFeedback: D.gK.maybeNull(D.gK.enumeration(Object.values(gy.a))),
                        isFeedbackMessageVisible: D.gK.optional(D.gK.boolean, !1),
                    })
                    .views((e) => {
                        let t = {
                            get card() {
                                return (0, P.M)(e).words.getCardForTrack(e.trackId);
                            },
                            get bigCard() {
                                var a;
                                let { activeBigCard: i } = (0, P.M)(e).words;
                                return (null == i ? void 0 : i.id) === (null == (a = t.card) ? void 0 : a.bigCardId) ? i : void 0;
                            },
                            get text() {
                                var i, r, l;
                                return null != (l = null == (i = t.bigCard) ? void 0 : i.text) ? l : null == (r = t.card) ? void 0 : r.text;
                            },
                            get mainObjectType() {
                                var n;
                                return (null == (n = t.card) ? void 0 : n.isPersonal) ? gp.DomainObjectType.PersonalFact : gp.DomainObjectType.Fact;
                            },
                            get objectType() {
                                var s, o, d;
                                if (t.bigCard) return (null == (o = t.card) ? void 0 : o.isPersonal) ? gp.DomainObjectType.PersonalBigFact : gp.DomainObjectType.BigFact;
                                return null != (d = null == (s = t.card) ? void 0 : s.domainObjectType) ? d : t.mainObjectType;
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
                                let { words: a } = (0, P.M)(e),
                                    i = t.card;
                                return void 0 !== i && (!i.hasBigCard || void 0 !== t.bigCard || a.bigCardLoadingState.isRejected);
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        open(t) {
                            let { words: a } = (0, P.M)(e),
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
                gv = new Set(Object.values(gp.DomainObjectType)),
                gE = D.gK.model('WordsCardAction', { title: D.gK.string, url: D.gK.string }),
                gS = D.gK.model('WordsCardSource', { title: D.gK.string, url: D.gK.string, faviconUrl: D.gK.maybeNull(D.gK.string) }),
                gK = D.gK
                    .model('WordsCard', {
                        id: D.gK.string,
                        text: D.gK.string,
                        tags: D.gK.maybe(D.gK.array(D.gK.string)),
                        action: D.gK.maybe(gE),
                        actions: D.gK.maybe(D.gK.array(gS)),
                        bigCardIds: D.gK.maybe(D.gK.array(D.gK.string)),
                        feedbackState: D.gK.maybe(D.gK.string),
                        feedbackLoadingState: D.gK.enumeration(Object.values(V.G)),
                        analyticObjectType: D.gK.maybe(D.gK.string),
                        analyticObjectId: D.gK.maybe(D.gK.string),
                    })
                    .views((e) => {
                        let t = {
                            get isFact() {
                                var a;
                                if (!(0, D._n)(e)) return !1;
                                return null == (a = e.tags) ? void 0 : a.includes(b.FACT);
                            },
                            get isLumen() {
                                var i;
                                if (!(0, D._n)(e)) return !1;
                                return !!(t.isFact || (null == (i = e.tags) ? void 0 : i.includes(b.LUMEN)));
                            },
                            get isPersonal() {
                                var r;
                                if (!(0, D._n)(e)) return !1;
                                return t.withBigCardPanel && (null == (r = e.tags) ? void 0 : r.includes(b.PERSONAL));
                            },
                            get isInformer() {
                                var l, n;
                                if (!(0, D._n)(e)) return !1;
                                return !(null == (l = e.tags) ? void 0 : l.includes(b.FACT)) && !!(null == (n = e.action) ? void 0 : n.url);
                            },
                            get bigCardId() {
                                var s;
                                return null == (s = e.bigCardIds) ? void 0 : s[0];
                            },
                            get hasBigCard() {
                                var o;
                                return !!(null == (o = e.bigCardIds) ? void 0 : o[0]);
                            },
                            get isLiked() {
                                return e.feedbackState === gy.a.LIKE;
                            },
                            get isDisliked() {
                                return e.feedbackState === gy.a.DISLIKE;
                            },
                            get isFeedbackPending() {
                                return e.feedbackLoadingState === V.G.PENDING;
                            },
                            get withDirectLinkNavigation() {
                                if (!(0, D._n)(e)) return !1;
                                let { experiments: a } = (0, P.M)(e);
                                return a.checkExperiment(_.z.WebNextWaveScreenWordsInWaveDirectLinks, 'on') && !!t.isInformer;
                            },
                            get withBigCardPanel() {
                                if (!(0, D._n)(e)) return !1;
                                let { words: t } = (0, P.M)(e);
                                return t.isBigCardPanelEnabled;
                            },
                            get isBigCardFullscreenEnabled() {
                                if (!(0, D._n)(e)) return !1;
                                let { experiments: a } = (0, P.M)(e);
                                return !t.withBigCardPanel && t.hasBigCard && a.checkExperiment(_.z.WebNextWaveScreenWordsInWaveBigReplica, 'on');
                            },
                            get domainObjectType() {
                                return ((e) => 'string' == typeof e && gv.has(e))(e.analyticObjectType) ? e.analyticObjectType : void 0;
                            },
                            get isLumenFaceAvatarEnabled() {
                                return !!(t.withBigCardPanel && t.isLumen && e.text);
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        sendFeedback: (0, D.L3)(function* (t) {
                            let a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                            if (!(0, D._n)(e) || e.isFeedbackPending) return;
                            let { wordsResource: i } = (0, D._$)(e),
                                r = e.feedbackState;
                            ((e.feedbackLoadingState = V.G.PENDING), a && (e.feedbackState = t));
                            try {
                                (yield i.cardsFeedback({ feedback: [{ id: e.id, feedbackState: t }] }),
                                    (0, D._n)(e) && ((e.feedbackState = t), (e.feedbackLoadingState = V.G.RESOLVE)));
                            } catch (t) {
                                throw ((0, D._n)(e) && (a && (e.feedbackState = r), (e.feedbackLoadingState = V.G.REJECT)), t);
                            }
                        }),
                    })),
                gI = D.gK
                    .model('Words', {
                        cards: D.gK.map(gK),
                        activeBigCard: D.gK.maybe(D.gK.frozen()),
                        loadingState: D.gK.enumeration(Object.values(V.G)),
                        bigCardLoadingState: el.X,
                        loadingTrackIds: D.gK.map(D.gK.boolean),
                        bigCardFullscreen: nd.q,
                        bigCardPanel: D.gK.optional(gb, {}),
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
                            let { experiments: t } = (0, P.M)(e);
                            return t.checkExperiment(_.z.WebNextWaveScreenWordsInWave, 'on');
                        },
                        get isBigCardPanelEnabled() {
                            let { experiments: t, lumen: a, user: i } = (0, P.M)(e),
                                r = t.checkExperiment(_.z.WebNextReplicsLumenOption, 'on');
                            return i.hasPlus && a.isEnabled && t.checkExperiment(_.z.WebNextReplicsLumenUI, 'on') && (!r || !!i.isLumenAvailable);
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
                        loadCards: (0, D.L3)(function* (t) {
                            let { wordsResource: a, modelActionsLogger: i } = (0, D._$)(e),
                                r = t.filter((t) => !e.requestedTrackIds.has(t));
                            if (0 !== r.length) {
                                r.forEach((t) => {
                                    (e.requestedTrackIds.add(t), e.loadingTrackIds.set(t, !0));
                                });
                                try {
                                    var l, n, s, o, d, g, u, c;
                                    e.loadingState = V.G.PENDING;
                                    let t = yield null != (o = null == (l = e.viewedStore) ? void 0 : l.getViewedIds()) ? o : Promise.resolve([]),
                                        i = Array.from(new Set([...e.viewedCardIds, ...t])),
                                        m = yield null != (d = null == (n = e.viewedStore) ? void 0 : n.getViewedBigCards()) ? d : Promise.resolve([]),
                                        p = new Map();
                                    (m.forEach((e) => {
                                        p.set(e.cardId, new Set(e.bigCardIds));
                                    }),
                                        e.viewedBigCardIdsByCardId.forEach((e, t) => {
                                            var a;
                                            let i = null != (a = p.get(t)) ? a : new Set();
                                            (e.forEach((e) => i.add(e)), p.set(t, i));
                                        }));
                                    let v = Array.from(p.entries()).map((e) => {
                                            let [t, a] = e;
                                            return { cardId: t, bigCardIds: Array.from(a) };
                                        }),
                                        { concerts: E, sonataState: S, vibe: K } = (0, P.M)(e),
                                        I = E.concertsLocationForRequest,
                                        L = null != (g = null == (s = K.meta) ? void 0 : s.seeds.slice()) ? g : [],
                                        T = S.isVibeContext && L.length > 0 ? { seeds: L } : void 0,
                                        h = yield a.cards({
                                            trackIds: r,
                                            viewedCards: i,
                                            viewedBigCards: v,
                                            locations: I,
                                            waveContext: T,
                                            actionProvider: e.isBigCardPanelEnabled ? y.LUMEN : y.ALICE,
                                        });
                                    (e.viewedCardIds.clear(),
                                        e.viewedBigCardIdsByCardId.clear(),
                                        i.length > 0 && (null == (u = e.viewedStore) || u.clearSentIds(i)),
                                        v.length > 0 && (null == (c = e.viewedStore) || c.clearSentBigCards(v)),
                                        h.forEach((t) => {
                                            let a = t.cards[0];
                                            a &&
                                                e.cards.set(
                                                    t.id,
                                                    ((e) => {
                                                        var t, a, i, r, l, n;
                                                        let { card: s, feedbackState: o } = e,
                                                            d = s.action
                                                                ? ((r = s.action),
                                                                  (null == (t = s.tags) ? void 0 : t.includes(b.DONATION))
                                                                      ? r1(r.link)
                                                                          ? { title: r.title, url: r.link }
                                                                          : void 0
                                                                      : { title: r.title, url: null != (n = null != (l = r.weblink) ? l : r.link) ? n : '' })
                                                                : void 0,
                                                            g = Array.isArray(s.tags) ? s.tags.filter((e) => 'string' == typeof e) : void 0,
                                                            u = Array.isArray(s.actions) ? s.actions.map(gm) : void 0,
                                                            c = Array.isArray(s.bigCardIds) ? s.bigCardIds.filter((e) => 'string' == typeof e) : void 0,
                                                            m = null == (a = s.analyticPayload) ? void 0 : a.objectType,
                                                            p = null == (i = s.analyticPayload) ? void 0 : i.objectId;
                                                        return (0, D.wg)({
                                                            id: s.id,
                                                            text: s.text,
                                                            tags: g,
                                                            action: d,
                                                            actions: u,
                                                            bigCardIds: c,
                                                            feedbackState: o,
                                                            feedbackLoadingState: V.G.IDLE,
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
                                        (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    ((e.loadingState = V.G.REJECT),
                                        r.forEach((t) => {
                                            (e.requestedTrackIds.delete(t), e.loadingTrackIds.delete(t), e.resolvedEmptyTrackIds.delete(t));
                                        }),
                                        i.error(t));
                                }
                            }
                        }),
                        loadBigCard: (0, D.L3)(function* (t, a, i) {
                            var r;
                            let { wordsResource: l, modelActionsLogger: n } = (0, D._$)(e),
                                s = e.activeBigCardId === t;
                            if (((e.activeBigCardId = t), (null == (r = e.activeBigCard) ? void 0 : r.id) === t)) {
                                e.bigCardLoadingState.loadingState = V.G.RESOLVE;
                                return;
                            }
                            if (!s || !e.bigCardLoadingState.isLoading) {
                                ((e.activeBigCard = void 0), (e.bigCardLoadingState.loadingState = V.G.PENDING));
                                try {
                                    let r = yield l.bigCards({
                                        bigCardIds: [t],
                                        bigCardContexts: [{ bigCardId: t, trackId: a, cardId: i }],
                                        actionProvider: e.isBigCardPanelEnabled ? y.LUMEN : y.ALICE,
                                    });
                                    if (e.activeBigCardId !== t) return;
                                    let n = r.find((e) => e.id === t);
                                    if (n) {
                                        ((e.activeBigCard = n), (e.bigCardLoadingState.loadingState = V.G.RESOLVE));
                                        return;
                                    }
                                    e.bigCardLoadingState.loadingState = V.G.REJECT;
                                } catch (a) {
                                    (e.activeBigCardId === t && ((e.activeBigCard = void 0), (e.bigCardLoadingState.loadingState = V.G.REJECT)), n.error(a));
                                }
                            }
                        }),
                    })),
                gL = D.gK.model('FreeAccess').views((e) => {
                    let t = {
                        get isFreeDesktopUser() {
                            let { user: t } = (0, P.M)(e);
                            return !t.hasPlus && L.NN;
                        },
                        get isFreeWebUser() {
                            let { user: t } = (0, P.M)(e);
                            return !t.hasPlus && L.$3;
                        },
                        get isFreeUser() {
                            return t.isFreeDesktopUser || t.isFreeWebUser;
                        },
                        get isFreePlaybackDisabled() {
                            var a, i, r;
                            let { user: t, settings: l, experiments: n } = (0, P.M)(e);
                            return (
                                !t.hasPlus &&
                                (null == (i = n.getExperiment(_.z.WebNextDesktopWebFreemium)) || null == (a = i.value) ? void 0 : a.closeListening) === 'on' &&
                                !(null == (r = l.browserInfo) ? void 0 : r.isTouch) &&
                                t.isAuthorized
                            );
                        },
                        get limitedFreePlayback() {
                            var l, n, s;
                            let { user: t, settings: a, experiments: i } = (0, P.M)(e);
                            return (
                                !t.hasPlus &&
                                (null == (n = i.getExperiment(_.z.WebNextDesktopWebFreemium)) || null == (l = n.value) ? void 0 : l.limitListening) === 'on' &&
                                !(null == (s = a.browserInfo) ? void 0 : s.isTouch) &&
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
            !(function (e) {
                ((e.AWAKENED = 'awakened'), (e.UNAWAKENED = 'unawakened'));
            })(v || (v = {}));
            let gT = [
                    {
                        [i4.S.Dark]: 'avatars.mds.yandex.net/get-music-misc/28592/img.69dcb1ef3dacc851cba63a44/%%',
                        [i4.S.Light]: 'avatars.mds.yandex.net/get-music-misc/34161/img.69daa855b357516550b967b1/%%',
                    },
                    {
                        [i4.S.Dark]: 'avatars.mds.yandex.net/get-music-misc/34161/img.69dcb1f03dacc851cba63a45/%%',
                        [i4.S.Light]: 'avatars.mds.yandex.net/get-music-misc/34161/img.69daa856b357516550b967b2/%%',
                    },
                    {
                        [i4.S.Dark]: 'avatars.mds.yandex.net/get-music-misc/28592/img.69dcb1ee3dacc851cba63a43/%%',
                        [i4.S.Light]: 'avatars.mds.yandex.net/get-music-misc/34161/img.69daa854b357516550b967b0/%%',
                    },
                ],
                gh = (e) => {
                    let t = 0;
                    for (let a = 0; a < e.length; a++) t = (Math.imul(t, 31) + e.charCodeAt(a)) >>> 0;
                    return t;
                },
                gN = (e) =>
                    (0, D.wg)({
                        cover: (0, tE.p)(e.cover),
                        fullCover: e.fullCover ? (0, tE.p)(e.fullCover) : void 0,
                        faceCover: e.faceCover ? (0, tE.p)(e.faceCover) : void 0,
                        solidColor: e.solidColor,
                    }),
                gA = D.gK.model('LumenTheme', { cover: eG.$, fullCover: D.gK.maybe(eG.$), faceCover: D.gK.maybe(eG.$), solidColor: D.gK.maybe(D.gK.string) }),
                gf = D.gK.model('LumenThemes', { light: gA, dark: gA }),
                gC = D.gK
                    .compose(D.gK.model('Lumen', { status: D.gK.maybeNull(D.gK.enumeration(Object.values(v))), themes: D.gK.maybeNull(gf) }), el.X)
                    .views((e) => ({
                        get isAwakened() {
                            return e.status === v.AWAKENED;
                        },
                        get isEnabled() {
                            let { experiments: t } = (0, P.M)(e);
                            return t.checkExperiment(_.z.WebNextQueryToVibeXLumen, 'on');
                        },
                        get isTriedToLoadData() {
                            return !e.isNeededToLoad && !e.isLoading;
                        },
                        get playButtonShowDelay() {
                            var t;
                            let { experiments: a } = (0, P.M)(e),
                                i = null == (t = a.getExperiment(_.z.WebNextQueryToVibeXLumen)) ? void 0 : t.value.playButtonShowDelay;
                            return 'number' != typeof i || Number.isNaN(i) ? 0 : Number(i);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, D.L3)(function* (t) {
                            let { lumenResource: a, modelActionsLogger: i } = (0, D._$)(e),
                                { user: r } = (0, P.M)(e);
                            if (e.loadingState !== V.G.PENDING)
                                try {
                                    e.loadingState = V.G.PENDING;
                                    let i = gh(String(r.puid)),
                                        { status: l, themes: n } = yield a.getLumen({ hash: i }, { cacheControl: t ? 'no-cache' : void 0 });
                                    ((e.status = l), (e.themes = { light: gN(n.light), dark: gN(n.dark) }), (e.loadingState = V.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), (e.loadingState = V.G.REJECT));
                                }
                        }),
                        getFallbackImage: function () {
                            var e;
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                            return null != (e = gT[gh(t) % gT.length]) ? e : gT[0];
                        },
                    }));
            var gR = a(11899),
                gk = a(74591);
            let gD = D.gK
                    .model({
                        modal: nd.q,
                        target: D.gK.string,
                        isSilent: D.gK.boolean,
                        tariffOfferName: D.gK.string,
                        offersBatchId: D.gK.string,
                        offersPositionIds: D.gK.string,
                        serviceSessionId: D.gK.string,
                        status: D.gK.enumeration(Object.values(gk.c)),
                    })
                    .views((e) => ({
                        get isSuccess() {
                            return e.status === gk.c.SUCCESS;
                        },
                        get isError() {
                            return e.status === gk.c.ERROR;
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
                            if (((e.status = t), t !== gk.c.SUCCESS)) return;
                            let { experiments: a } = (0, P.M)(e);
                            if (a.isExperimentActive(_.z.WebNextTagSandbox)) {
                                let { tagSandbox: t } = (0, D._$)(e);
                                t.send('plus_subscription_purchased', {});
                            }
                        },
                        reset() {
                            ((e.target = ''),
                                (e.tariffOfferName = ''),
                                (e.offersBatchId = ''),
                                (e.offersPositionIds = ''),
                                (e.serviceSessionId = ''),
                                (e.status = gk.c.IDLE));
                        },
                        onModalOpenChange(t) {
                            (e.modal.onOpenChange(t),
                                !t &&
                                    e.isSuccess &&
                                    window.setTimeout(() => {
                                        window.location.reload();
                                    }, gR.DQ));
                        },
                    })),
                gP = D.gK
                    .model('DesktopPaywallModel')
                    .volatile(() => ({ crackdownTimeoutId: null }))
                    .views((e) => {
                        let t = {
                            get shouldUserHavePaywall() {
                                let { freeAccess: t, settings: a, user: i } = (0, P.M)(e);
                                return !a.isMobile && L.$3 && 0;
                            },
                            get isPaywallOpen() {
                                let { paywall: t } = (0, P.M)(e);
                                return t.modal.isOpened;
                            },
                            get isPassed() {
                                let { paywall: a, user: i } = (0, P.M)(e);
                                if (!i.account.isResolved || a.modal.isOpened) return !1;
                                return !t.shouldUserHavePaywall || !t.shouldShowOnEnter || a.modal.wasClosed;
                            },
                            get intervalMsOnEnter() {
                                var a;
                                let { experiments: t } = (0, P.M)(e),
                                    i = null == (a = t.getExperiment(_.z.WebNextDesktopPaywallInterval)) ? void 0 : a.value.interval;
                                if ('number' != typeof i || Number.isNaN(i)) return 2592e5;
                                return i;
                            },
                            get intervalMsCrackdown() {
                                var i;
                                let { experiments: t } = (0, P.M)(e),
                                    a = null == (i = t.getExperiment(_.z.WebNextPaywallCrackdownInterval)) ? void 0 : i.value.interval;
                                if ('number' != typeof a || Number.isNaN(a)) return 9e5;
                                return a;
                            },
                            get shouldShowOnEnter() {
                                var r, l;
                                let { settings: a } = (0, P.M)(e);
                                if (null == (r = a.browserInfo) ? void 0 : r.isMobile) return !1;
                                let { localStorage: i } = (0, D._$)(e),
                                    n = null == (l = i.get(nl.c.DesktopPaywall)) ? void 0 : l.lastOnLoadShowDate;
                                if (void 0 === n) return !0;
                                return new Date(n).getTime() < Date.now() - t.intervalMsOnEnter;
                            },
                            get isReadyToShowCrackdown() {
                                if (this.isPaywallOpen) return !1;
                                let {
                                    paymentWidgetModal: t,
                                    modals: { crackdownModal: a },
                                } = (0, P.M)(e);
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
                                let { paywall: t } = (0, P.M)(e),
                                    { localStorage: a } = (0, D._$)(e);
                                (t.openModal(), a.set(nl.c.DesktopPaywall, { lastOnLoadShowDate: new Date() }));
                            },
                            clearCrackdownTimeout() {
                                null !== e.crackdownTimeoutId && (clearTimeout(e.crackdownTimeoutId), (e.crackdownTimeoutId = null));
                            },
                            startCrackdownTimeout() {
                                let { paywall: a, settings: i, experiments: r } = (0, P.M)(e);
                                i.isMobile ||
                                    L.NN ||
                                    r.checkExperiment(_.z.WebNextPaywallCrackdownInterval, 'default') ||
                                    (null !== e.crackdownTimeoutId && t.clearCrackdownTimeout(),
                                    (e.crackdownTimeoutId = setTimeout(() => {
                                        if (!e.isReadyToShowCrackdown) return void t.startCrackdownTimeout();
                                        a.openModal();
                                    }, e.intervalMsCrackdown)));
                            },
                        };
                        return t;
                    }),
                g_ = D.gK.model('CreatePlaylist', { meta: D.gK.maybeNull(tV.$) }).actions((e) => ({
                    create: (0, D.L3)(function* (t) {
                        if (!(0, D._n)(e)) return null;
                        let { usersResource: a, modelActionsLogger: i } = (0, D._$)(e),
                            { user: r } = (0, P.M)(e);
                        if (!r.isAuthorized) return null;
                        let l = r.account.data.uid;
                        try {
                            let i = yield a.createPlaylist({ userId: String(l), ...t });
                            return ((e.meta = (0, tL.j)(i)), e.meta.uuid);
                        } catch (e) {
                            return (i.error(e), null);
                        }
                    }),
                    reset() {
                        e.meta = null;
                    },
                }));
            var gO = a(32353);
            let gw = D.gK.model({ text: D.gK.string, buttonText: D.gK.string, href: D.gK.string }),
                gG = D.gK
                    .compose(D.gK.model('RedAlert', { data: D.gK.maybeNull(gw) }), el.X)
                    .views((e) => ({
                        get isVisible() {
                            let { settings: t } = (0, P.M)(e);
                            return t.layout !== gO.u.Mobile && !!e.data;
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
                        getData: (0, D.L3)(function* () {
                            if (e.loadingState === V.G.PENDING) return;
                            let { user: t } = (0, P.M)(e),
                                { redAlertResource: a, modelActionsLogger: i } = (0, D._$)(e);
                            if (!t.isAuthorized) {
                                e.loadingState = V.G.IDLE;
                                return;
                            }
                            e.loadingState = V.G.PENDING;
                            try {
                                let t = yield a.getRedAlerts({ service: 'music', client: 'music-web', platform: 'web' });
                                ((e.data = ((e) => {
                                    let t = e.alerts.find((e) => {
                                        let { id: t } = e;
                                        return 'music-grace' === t;
                                    });
                                    return void 0 === t ? null : (0, D.wg)({ text: t.texts['bar-text'], buttonText: t.texts['bar-button-text'], href: t.clickUrl });
                                })(t)),
                                    (e.loadingState = V.G.RESOLVE));
                            } catch (t) {
                                (i.error(t), (e.loadingState = V.G.REJECT));
                            }
                        }),
                    }));
            var gM = a(64150),
                gU = a(75914),
                gB = a(89988);
            let gV = (e) => (0, D.wg)({ uri: null == e ? void 0 : e.uri, color: null == e ? void 0 : e.color, videoUrl: null == e ? void 0 : e.videoUrl }),
                gx = (e) => (0, D.wg)({ value: e.value, title: e.title, titleType: e.titleType, subtitle: e.subtitle, cover: e.cover, coverType: e.coverType });
            var gF = a(86165);
            let gj = (e) => {
                    let t = ((e) =>
                        (0, D.wg)({
                            contentBackground: e.contentBackground ? gV(e.contentBackground) : void 0,
                            shareBackground: e.shareBackground ? gV(e.shareBackground) : void 0,
                            slideBackground: e.slideBackground ? gV(e.slideBackground) : void 0,
                            contentLogo: e.contentLogo ? gV(e.contentLogo) : void 0,
                            metaLabel: e.metaLabel,
                            metaLabelTextColor: e.metaLabelTextColor,
                            artists: e.artists,
                            artistTextColor: e.artistTextColor,
                            contentDescription: e.contentDescription,
                        }))(e.data);
                    switch (e.type) {
                        case gF.y.LINEUP:
                            return (0, D.wg)({
                                type: e.type,
                                data: { ...t, eventTagLabel: e.data.eventTagLabel, eventTagLabelTextColor: e.data.eventTagLabelTextColor },
                            });
                        case gF.y.LINEUP_WITH_FESTIVAL:
                            return (0, D.wg)({ type: e.type, data: { ...t, contentImage: gV(e.data.contentImage) } });
                        case gF.y.LINEUP_WITH_FESTIVAL_IMAGE:
                            return (0, D.wg)({
                                type: e.type,
                                data: { ...t, contentImage: gV(e.data.contentImage), festivalTitle: e.data.festivalTitle, festivalTextColor: e.data.festivalTextColor },
                            });
                    }
                },
                gW = (e) => (0, D.wg)({ value: e.value, valueDescription: e.valueDescription, valueSuffix: e.valueSuffix, footer: e.footer, align: e.align }),
                gX = (e) => {
                    var t, a, i, r, l, n, s;
                    return {
                        label: null != (i = e.label) ? i : null,
                        description: null != (r = e.description) ? r : null,
                        track: {
                            title: null != (l = e.track.title) ? l : null,
                            coverUri: null != (n = null == (t = e.track.cover) ? void 0 : t.uri) ? n : null,
                            artistsName: null != (s = null == (a = e.track.artists) ? void 0 : a.map((e) => e.name).join(', ')) ? s : null,
                        },
                    };
                },
                g$ = (e, t) => {
                    var a, i, r, l, n, s, o, d, g, u, c, m, p, y, b, v;
                    let E, S, K;
                    if (null == (a = e.button) ? void 0 : a.type)
                        switch (e.button.type) {
                            case gU.m.ACTION:
                                E = ((e) => {
                                    var t;
                                    return (0, D.wg)({
                                        type: gU.m.ACTION,
                                        data: { title: e.data.title, imageUrl: e.data.imageUrl, url: null == (t = e.data.action) ? void 0 : t.weblink },
                                    });
                                })(e.button);
                                break;
                            case gU.m.SIMPLE:
                                E = ((e) =>
                                    (0, D.wg)({
                                        type: gU.m.SIMPLE,
                                        data: { title: e.data.title, buttonColor: e.data.buttonColor, textColor: e.data.textColor, url: e.data.action.weblink },
                                    }))(e.button);
                                break;
                            case gU.m.SHARE:
                                E = ((e) => {
                                    let { data: t } = e;
                                    return (0, D.wg)({ type: gU.m.SHARE, data: { title: t.title, buttonColor: t.bgColor, textColor: t.titleColor } });
                                })(e.button);
                                break;
                            case gU.m.LIKE:
                                E = ((e) => {
                                    var t, a, i, r;
                                    let { data: l } = e;
                                    return (0, D.wg)({
                                        type: gU.m.LIKE,
                                        data: {
                                            entityId: l.entityId,
                                            entityType: l.entityType,
                                            unliked: {
                                                title: l.unliked.title,
                                                buttonColor: null != (t = l.unliked.buttonColor) ? t : null,
                                                textColor: null != (a = l.unliked.textColor) ? a : null,
                                                enabled: l.unliked.enabled,
                                            },
                                            liked: {
                                                title: l.liked.title,
                                                buttonColor: null != (i = l.liked.buttonColor) ? i : null,
                                                textColor: null != (r = l.liked.textColor) ? r : null,
                                                enabled: l.liked.enabled,
                                            },
                                        },
                                    });
                                })(e.button);
                        }
                    let I = null != (s = e.background.videoUrl) ? s : '';
                    if (null == (i = e.content) ? void 0 : i.type)
                        switch (null == (o = e.content) ? void 0 : o.type) {
                            case gM.x.CHART:
                                S = ((e) =>
                                    (0, D.wg)({
                                        type: e.type,
                                        data: { description: e.data.description, isOrderVisible: !!e.data.isOrderVisible, items: e.data.items.map(gx) },
                                    }))(e.content);
                                break;
                            case gM.x.CHART_FAVORITES:
                                S = ((e) =>
                                    (0, D.wg)({
                                        type: e.type,
                                        data: {
                                            value: e.data.value,
                                            valueDescription: e.data.valueDescription,
                                            valueSuffix: e.data.valueSuffix,
                                            footer: e.data.footer,
                                            description: e.data.description,
                                            isOrderVisible: !!e.data.isOrderVisible,
                                            items: e.data.items.map(gx),
                                        },
                                    }))(e.content);
                                break;
                            case gM.x.SINGLE_ENTITY:
                                S = ((e) =>
                                    (0, D.wg)({
                                        type: e.type,
                                        data: {
                                            title: e.data.title,
                                            subtitle: e.data.subtitle,
                                            description: e.data.description,
                                            entityType: e.data.entityType,
                                            cover: gV(e.data.cover),
                                            align: e.data.align,
                                            smallRoundCover: e.data.smallRoundCover ? gV(e.data.smallRoundCover) : void 0,
                                            ...((e) => {
                                                let { coverMask: t, coverBackground: a } = e;
                                                return ((t && a) || ((t = gB.g2), (a = gB.wO)), { coverMask: t, coverBackground: a });
                                            })(e.data),
                                        },
                                    }))(e.content);
                                break;
                            case gM.x.STATS:
                                S = ((e) => {
                                    var t;
                                    return (0, D.wg)({
                                        type: e.type,
                                        data: {
                                            header: e.data.header,
                                            footer: null != (t = e.data.footer) ? t : void 0,
                                            align: e.data.align,
                                            stats: e.data.stats.map(gW),
                                        },
                                    });
                                })(e.content);
                                break;
                            case gM.x.TEXT:
                                S = ((e) =>
                                    (0, D.wg)({
                                        type: e.type,
                                        data: { title: e.data.title, subtitle: e.data.subtitle, align: e.data.align, titleSize: e.data.titleSize },
                                        disclaimer: null == e ? void 0 : e.disclaimer,
                                    }))(e.content);
                                break;
                            case gM.x.TEXT_FACT:
                                S = ((e) => {
                                    var t, a, i;
                                    return (0, D.wg)({
                                        type: e.type,
                                        data: {
                                            ...gW(e.data),
                                            coverType: null != (t = e.data.coverType) ? t : null,
                                            coverTitle: null != (a = e.data.coverTitle) ? a : null,
                                            smallCover: null != (i = e.data.smallCover) ? i : null,
                                        },
                                    });
                                })(e.content);
                                break;
                            case gM.x.CHART_ARTIST:
                                S = ((e) => {
                                    let t = e.data.cover ? gV(e.data.cover) : null;
                                    return (0, D.wg)({ type: e.type, data: { title: e.data.title, cover: t, items: e.data.items.map(gx) } });
                                })(e.content);
                                break;
                            case gM.x.ARTISTS:
                                S = ((e) => {
                                    let t = e.data.covers ? e.data.covers.slice(0, 3).map(gV) : [];
                                    return (0, D.wg)({
                                        type: e.type,
                                        data: {
                                            value: e.data.value,
                                            valueDescription: e.data.valueDescription,
                                            valueSuffix: e.data.valueSuffix,
                                            footer: e.data.footer,
                                            covers: t,
                                        },
                                    });
                                })(e.content);
                                break;
                            case gM.x.TEXT_EXTENDED:
                                S = ((e) => {
                                    var t, a, i;
                                    return {
                                        type: e.type,
                                        data: {
                                            title: null != (t = e.data.title) ? t : null,
                                            subtitle: null != (a = e.data.subtitle) ? a : null,
                                            description: null != (i = e.data.description) ? i : null,
                                        },
                                    };
                                })(e.content);
                                break;
                            case gM.x.THEN_NOW_COMPARISON:
                                S = ((e) => {
                                    var t, a;
                                    return {
                                        type: e.type,
                                        data: {
                                            title: null != (t = e.data.title) ? t : null,
                                            subtitle: null != (a = e.data.subtitle) ? a : null,
                                            firstItem: e.data.firstItem ? gX(e.data.firstItem) : null,
                                            secondItem: e.data.secondItem ? gX(e.data.secondItem) : null,
                                        },
                                    };
                                })(e.content);
                                break;
                            case gM.x.PAY_CARD:
                                S = ((e) => {
                                    var t, a, i;
                                    return {
                                        type: e.type,
                                        data: {
                                            title: null != (t = e.data.title) ? t : null,
                                            description: null != (a = e.data.description) ? a : null,
                                            artwork: null != (i = e.data.artwork) ? i : null,
                                        },
                                    };
                                })(e.content);
                                break;
                            case gM.x.CAROUSEL:
                                ((S = ((e) => {
                                    let t = e.data.items.map((e) => ({
                                        data: {
                                            title: e.data.title,
                                            subtitle: e.data.subtitle,
                                            description: e.data.description,
                                            cover: gV(e.data.cover),
                                            coverPlaceholder: e.data.coverPlaceholder,
                                            coverMask: e.data.coverMask,
                                            coverBackground: e.data.coverBackground,
                                        },
                                    }));
                                    return (0, D.wg)({ type: e.type, data: { savedChoiceKey: e.data.savedChoiceKey, items: t } });
                                })(e.content)),
                                    (K = null == (g = e.content) || null == (d = g.data) ? void 0 : d.savedChoiceKey));
                                break;
                            case gM.x.COLLAGE:
                                ((S = ((e) => {
                                    let {
                                            data: { items: t },
                                            type: a,
                                        } = e,
                                        i = t.map((e) => ({
                                            contentBackground: { uri: e.contentBackground.uri },
                                            bottomBlock: {
                                                type: e.bottomBlock.type,
                                                data: {
                                                    items: e.bottomBlock.data.items.map((e) => {
                                                        let { type: t, data: a } = e;
                                                        return { type: t, data: { key: a.key, title: a.title, subtitle: a.subtitle } };
                                                    }),
                                                },
                                            },
                                            topBlock: {
                                                type: e.topBlock.type,
                                                data: {
                                                    background: { uri: e.topBlock.data.background.uri },
                                                    items: e.topBlock.data.items.map((e) => {
                                                        let { type: t, data: a } = e;
                                                        return {
                                                            type: t,
                                                            data: {
                                                                key: a.key,
                                                                uri: a.uri,
                                                                rectangle: {
                                                                    x: a.rectangle.x,
                                                                    y: a.rectangle.y,
                                                                    z: a.rectangle.z,
                                                                    width: a.rectangle.width,
                                                                    height: a.rectangle.height,
                                                                },
                                                            },
                                                        };
                                                    }),
                                                },
                                            },
                                        }));
                                    return (0, D.wg)({ type: a, data: { items: i } });
                                })(e.content)),
                                    (I = ''));
                                break;
                            case gM.x.LINEUP:
                                ((S = ((e) => {
                                    let t = e.data.items.map(gj);
                                    return (0, D.wg)({ type: e.type, data: { items: t } });
                                })(e.content)),
                                    (I = ''));
                                break;
                            case gM.x.LUMEN:
                                S = ((e) => {
                                    var t, a, i, r;
                                    return (0, D.wg)({
                                        type: e.type,
                                        data: {
                                            query: e.data.query
                                                ? {
                                                      image: e.data.query.image ? gV(e.data.query.image) : null,
                                                      text: null != (t = e.data.query.text) ? t : null,
                                                      textColor: null != (a = e.data.query.textColor) ? a : null,
                                                  }
                                                : null,
                                            unawakenedLumenImage: e.data.unawakenedLumenImage ? gV(e.data.unawakenedLumenImage) : null,
                                            title: null != (i = e.data.title) ? i : null,
                                            subtitle: null != (r = e.data.subtitle) ? r : null,
                                        },
                                    });
                                })(e.content);
                        }
                    let L = null != (u = null == (r = e.trailer) ? void 0 : r.tracks) ? u : [],
                        T = null != (c = null == (l = e.meta) ? void 0 : l.animationDelay) ? c : gB.fZ;
                    return (0, D.wg)({
                        id: e.id,
                        background: {
                            animationDelay: T,
                            bgImageUrl: null != (m = e.background.bgImageUrl) ? m : '',
                            videoUrl: I,
                            withSound: !!e.background.withSound,
                            firstFrameVideoUrl: null != (p = e.background.firstFrameVideoUrl) ? p : '',
                            lastFrameVideoUrl: null != (y = e.background.lastFrameVideoUrl) ? y : '',
                            withPersonalColor: !!e.background.withPersonalColor,
                            videoLoopEnabled: !!e.background.videoLoopEnabled,
                        },
                        slideColor: null == (n = e.meta) ? void 0 : n.color,
                        button: E,
                        content: S,
                        trailerRawTracks: L,
                        logo: null != (b = null == t ? void 0 : t.logo) ? b : null,
                        promoLogo: null != (v = e.promoLogo) ? v : null,
                        savedChoiceKey: K,
                    });
                },
                gY = D.gK.model('SlideButtonActionData', { title: D.gK.maybeNull(D.gK.string), imageUrl: D.gK.maybeNull(D.gK.string), url: D.gK.maybeNull(D.gK.string) }),
                gJ = D.gK.model('SlideButtonAction', { type: D.gK.literal(gU.m.ACTION), data: gY }),
                gq = D.gK.model('SlideButtonLikeState', {
                    title: D.gK.string,
                    buttonColor: D.gK.maybeNull(D.gK.string),
                    textColor: D.gK.maybeNull(D.gK.string),
                    enabled: D.gK.boolean,
                }),
                gH = D.gK.model('SlideButtonLikeData', { entityId: D.gK.string, entityType: D.gK.string, unliked: gq, liked: gq }),
                gz = D.gK.model('SlideButtonLike', { type: D.gK.literal(gU.m.LIKE), data: gH }),
                gQ = D.gK.model('SlideButtonSimpleData', {
                    title: D.gK.maybeNull(D.gK.string),
                    buttonColor: D.gK.maybeNull(D.gK.string),
                    textColor: D.gK.maybeNull(D.gK.string),
                }),
                gZ = D.gK.model('SlideButtonShare', { type: D.gK.literal(gU.m.SHARE), data: gQ }),
                g0 = D.gK.model('SlideButtonSimpleData', {
                    title: D.gK.maybeNull(D.gK.string),
                    buttonColor: D.gK.maybeNull(D.gK.string),
                    textColor: D.gK.maybeNull(D.gK.string),
                    url: D.gK.maybeNull(D.gK.string),
                }),
                g1 = D.gK.model('SlideButtonSimple', { type: D.gK.literal(gU.m.SIMPLE), data: g0 }),
                g3 = D.gK.model('SlideContentCover', { uri: D.gK.maybeNull(D.gK.string), color: D.gK.maybeNull(D.gK.string), videoUrl: D.gK.maybeNull(D.gK.string) }),
                g2 = D.gK.model('SlideContentStat', {
                    value: D.gK.maybeNull(D.gK.number),
                    valueDescription: D.gK.maybeNull(D.gK.string),
                    valueSuffix: D.gK.maybeNull(D.gK.string),
                    footer: D.gK.maybeNull(D.gK.string),
                    align: D.gK.maybeNull(D.gK.string),
                }),
                g4 = D.gK.compose(D.gK.model('SlideContentArtistsModelData', { covers: D.gK.array(g3) }), g2),
                g5 = D.gK.model('SlideContentArtistsModel', { type: D.gK.literal(gM.x.ARTISTS), data: D.gK.maybe(g4) }),
                g7 = D.gK.model('SlideContentCarouselItemData', {
                    title: D.gK.maybe(D.gK.string),
                    subtitle: D.gK.maybe(D.gK.string),
                    description: D.gK.maybe(D.gK.string),
                    cover: g3,
                    coverMask: D.gK.maybe(D.gK.string),
                    coverBackground: D.gK.maybe(D.gK.string),
                    coverPlaceholder: D.gK.maybe(D.gK.string),
                }),
                g6 = D.gK.model('SlideContentCarouselItem', { data: g7 }),
                g8 = D.gK.model('SlideContentCarouselData', { savedChoiceKey: D.gK.maybe(D.gK.string), items: D.gK.array(g6) }),
                g9 = D.gK.model('SlideContentCarousel', { type: D.gK.literal(gM.x.CAROUSEL), data: D.gK.maybe(g8) }),
                ue = D.gK.model('SlideContentItem', {
                    value: D.gK.maybeNull(D.gK.number),
                    title: D.gK.maybeNull(D.gK.string),
                    titleType: D.gK.maybeNull(D.gK.string),
                    subtitle: D.gK.maybeNull(D.gK.string),
                    cover: D.gK.maybeNull(g3),
                    coverType: D.gK.maybeNull(D.gK.string),
                }),
                ut = D.gK.model('SlideContentChartArtistData', { title: D.gK.maybeNull(D.gK.string), cover: D.gK.maybeNull(g3), items: D.gK.array(ue) }),
                ua = D.gK.model('SlideContentChartArtist', { type: D.gK.literal(gM.x.CHART_ARTIST), data: D.gK.maybe(ut) }),
                ui = D.gK.compose(
                    D.gK.model('SlideContentChartFavoritesData', { description: D.gK.maybeNull(D.gK.string), isOrderVisible: D.gK.boolean, items: D.gK.array(ue) }),
                    g2,
                ),
                ur = D.gK.model('SlideContentChartFavorites', { type: D.gK.literal(gM.x.CHART_FAVORITES), data: D.gK.maybe(ui) }),
                ul = D.gK.model('SlideContentChartData', { description: D.gK.maybeNull(D.gK.string), isOrderVisible: D.gK.boolean, items: D.gK.array(ue) }),
                un = D.gK.model('SlideContentChart', { type: D.gK.literal(gM.x.CHART), data: D.gK.maybe(ul) }),
                us = D.gK.model('SlideContentCollageRectangle', { x: D.gK.number, y: D.gK.number, z: D.gK.number, width: D.gK.number, height: D.gK.number }),
                uo = D.gK.model('SlideContentCollageBottomBlockItemData', {
                    key: D.gK.maybe(D.gK.string),
                    title: D.gK.maybe(D.gK.string),
                    subtitle: D.gK.maybe(D.gK.string),
                }),
                ud = D.gK.model('SlideContentCollageBottomBlockItem', { type: D.gK.string, data: uo }),
                ug = D.gK.model('SlideContentCollageBottomBlockData', { items: D.gK.array(ud) }),
                uu = D.gK.model('SlideContentCollageTopBlockItemData', { key: D.gK.maybe(D.gK.string), uri: D.gK.maybe(D.gK.string), rectangle: us }),
                uc = D.gK.model('SlideContentCollageTopBlockItem', { type: D.gK.string, data: uu }),
                um = D.gK.model('SlideContentCollageTopBlockData', {
                    background: D.gK.model('SlideContentCollageTopBlockBackground', { uri: D.gK.maybe(D.gK.string) }),
                    items: D.gK.array(uc),
                }),
                up = D.gK.model('SlideContentCollageItem', {
                    contentBackground: D.gK.model('SlideContentCollageContentBackground', { uri: D.gK.maybe(D.gK.string) }),
                    bottomBlock: D.gK.model('SlideContentCollageBottomBlock', { type: D.gK.string, data: ug }),
                    topBlock: D.gK.model('SlideContentCollageTopBlock', { type: D.gK.string, data: um }),
                }),
                uy = D.gK.model('SlideContentCollageData', { items: D.gK.array(up) }),
                ub = D.gK.model('SlideContentCollage', { type: D.gK.literal(gM.x.COLLAGE), data: uy }),
                uv = D.gK.model('SlideContentLineupItemData', {
                    contentBackground: D.gK.maybe(g3),
                    shareBackground: D.gK.maybe(g3),
                    slideBackground: D.gK.maybe(g3),
                    contentLogo: D.gK.maybe(g3),
                    metaLabel: D.gK.maybe(D.gK.string),
                    metaLabelTextColor: D.gK.maybe(D.gK.string),
                    artists: D.gK.array(D.gK.string),
                    artistTextColor: D.gK.maybe(D.gK.string),
                    contentDescription: D.gK.maybe(D.gK.string),
                    eventTagLabel: D.gK.maybe(D.gK.string),
                    eventTagLabelTextColor: D.gK.maybe(D.gK.string),
                    contentImage: D.gK.maybe(g3),
                    festivalTitle: D.gK.maybe(D.gK.string),
                    festivalTextColor: D.gK.maybe(D.gK.string),
                }),
                uE = D.gK.model('SlideContentLineupItem', { type: D.gK.string, data: uv }),
                uS = D.gK.model('SlideContentLineupData', { items: D.gK.array(uE) }),
                uK = D.gK.model('SlideContentLineup', { type: D.gK.literal(gM.x.LINEUP), data: uS }),
                uI = D.gK.model('SlideContentLumenQuery', { image: D.gK.maybeNull(g3), text: D.gK.maybeNull(D.gK.string), textColor: D.gK.maybeNull(D.gK.string) }),
                uL = D.gK.model('SlideContentLumenData', {
                    query: D.gK.maybeNull(uI),
                    unawakenedLumenImage: D.gK.maybeNull(g3),
                    title: D.gK.maybeNull(D.gK.string),
                    subtitle: D.gK.maybeNull(D.gK.string),
                }),
                uT = D.gK.model('SlideContentLumen', { type: D.gK.literal(gM.x.LUMEN), data: uL }),
                uh = D.gK.model('SlideContentPayCardData', {
                    title: D.gK.maybeNull(D.gK.string),
                    description: D.gK.maybeNull(D.gK.string),
                    artwork: D.gK.maybeNull(D.gK.string),
                }),
                uN = D.gK.model('SlideContentPayCard', { type: D.gK.literal(gM.x.PAY_CARD), data: D.gK.maybe(uh) }),
                uA = D.gK.model('SlideContentSingleEntityData', {
                    title: D.gK.maybeNull(D.gK.string),
                    subtitle: D.gK.maybeNull(D.gK.string),
                    description: D.gK.maybeNull(D.gK.string),
                    entityType: D.gK.maybeNull(D.gK.string),
                    cover: g3,
                    coverMask: D.gK.string,
                    coverBackground: D.gK.string,
                    align: D.gK.maybe(D.gK.string),
                    smallRoundCover: D.gK.maybeNull(g3),
                }),
                uf = D.gK.model('SlideContentSingleEntity', { type: D.gK.literal(gM.x.SINGLE_ENTITY), data: D.gK.maybe(uA) }),
                uC = D.gK.model('SlideContentStatsData', {
                    header: D.gK.maybeNull(D.gK.string),
                    footer: D.gK.maybeNull(D.gK.string),
                    align: D.gK.maybeNull(D.gK.string),
                    stats: D.gK.array(g2),
                }),
                uR = D.gK.model('SlideContentStats', { type: D.gK.literal(gM.x.STATS), data: D.gK.maybe(uC) }),
                uk = D.gK.model('SlideContentTextExtendedData', {
                    title: D.gK.maybeNull(D.gK.string),
                    subtitle: D.gK.maybeNull(D.gK.string),
                    description: D.gK.maybeNull(D.gK.string),
                }),
                uD = D.gK.model('SlideContentTextExtended', { type: D.gK.literal(gM.x.TEXT_EXTENDED), data: D.gK.maybe(uk) }),
                uP = D.gK.compose(
                    D.gK.model('SlideContentTextFactDataModel', {
                        coverType: D.gK.maybeNull(D.gK.string),
                        coverTitle: D.gK.maybeNull(D.gK.string),
                        smallCover: D.gK.maybeNull(D.gK.string),
                    }),
                    g2,
                ),
                u_ = D.gK.model('SlideContentTextFact', { type: D.gK.literal(gM.x.TEXT_FACT), data: D.gK.maybe(uP) }),
                uO = D.gK.model('SlideContentTextData', {
                    title: D.gK.maybeNull(D.gK.string),
                    subtitle: D.gK.maybeNull(D.gK.string),
                    align: D.gK.maybeNull(D.gK.string),
                    titleSize: D.gK.maybeNull(D.gK.string),
                }),
                uw = D.gK.model('SlideContentTextDisclaimer', { text: D.gK.maybeNull(D.gK.string), textColor: D.gK.maybeNull(D.gK.string) }),
                uG = D.gK.model('SlideContentText', { type: D.gK.literal(gM.x.TEXT), data: D.gK.maybe(uO), disclaimer: D.gK.maybe(uw) }),
                uM = D.gK.model('SlideContentThenNowComparisonItemTrack', {
                    title: D.gK.maybeNull(D.gK.string),
                    coverUri: D.gK.maybeNull(D.gK.string),
                    artistsName: D.gK.maybeNull(D.gK.string),
                }),
                uU = D.gK.model('SlideContentThenNowComparisonItem', {
                    label: D.gK.maybeNull(D.gK.string),
                    description: D.gK.maybeNull(D.gK.string),
                    track: D.gK.maybeNull(uM),
                }),
                uB = D.gK.model('SlideContentThenNowComparisonData', {
                    title: D.gK.maybeNull(D.gK.string),
                    subtitle: D.gK.maybeNull(D.gK.string),
                    firstItem: D.gK.maybeNull(uU),
                    secondItem: D.gK.maybeNull(uU),
                }),
                uV = D.gK.model('SlideContentThenNowComparison', { type: D.gK.literal(gM.x.THEN_NOW_COMPARISON), data: D.gK.maybe(uB) }),
                ux = D.gK.model('SlideBackground', {
                    animationDelay: D.gK.number,
                    bgImageUrl: D.gK.string,
                    videoUrl: D.gK.string,
                    withSound: D.gK.boolean,
                    firstFrameVideoUrl: D.gK.string,
                    lastFrameVideoUrl: D.gK.string,
                    withPersonalColor: D.gK.boolean,
                    videoLoopEnabled: D.gK.boolean,
                }),
                uF = D.gK
                    .model('Slide', {
                        id: D.gK.string,
                        background: ux,
                        button: D.gK.maybe(D.gK.union(gJ, gZ, g1, gz)),
                        slideColor: D.gK.maybeNull(D.gK.string),
                        content: D.gK.maybe(D.gK.union(un, ur, uf, uG, uR, u_, ua, g5, uD, uV, uN, g9, ub, uK, uT)),
                        trailerRawTracks: D.gK.maybeNull(D.gK.frozen()),
                        logo: D.gK.maybeNull(D.gK.string),
                        promoLogo: D.gK.maybeNull(D.gK.string),
                        savedChoiceKey: D.gK.maybe(D.gK.string),
                        carouselIndex: D.gK.maybe(D.gK.number),
                    })
                    .views((e) => ({
                        get hasTrailer() {
                            var t;
                            return !!(null == (t = e.trailerRawTracks) ? void 0 : t.length);
                        },
                        get entitiesData() {
                            if (!e.trailerRawTracks) return [];
                            return e.trailerRawTracks.map((e) => ({ type: aQ.R.SmartPreview, meta: e }));
                        },
                    }))
                    .actions((e) => ({
                        setCarouselIndex(t) {
                            e.carouselIndex = t;
                        },
                    }));
            var uj = a(50355);
            let uW = D.gK.model('SavedChoiceData', {
                    text: D.gK.maybe(D.gK.string),
                    uri: D.gK.maybe(D.gK.string),
                    coverMask: D.gK.maybe(D.gK.string),
                    coverBackground: D.gK.maybe(D.gK.string),
                }),
                uX = D.gK.model('SavedChoice', { index: D.gK.number, isSaved: D.gK.boolean, data: uW }),
                u$ = D.gK
                    .model('Slides', {
                        userSlidesLoadingState: D.gK.enumeration(Object.values(V.G)),
                        artistSlidesLoadingState: D.gK.enumeration(Object.values(V.G)),
                        podcastSlidesLoadingState: D.gK.enumeration(Object.values(V.G)),
                        specialSlidesLoadingState: D.gK.enumeration(Object.values(V.G)),
                        kidsSlidesLoadingState: D.gK.enumeration(Object.values(V.G)),
                        consumer: D.gK.maybe(D.gK.enumeration(Object.values(uj.z))),
                        artistId: D.gK.maybe(D.gK.string),
                        podcastId: D.gK.maybe(D.gK.number),
                        campaignId: D.gK.maybe(D.gK.string),
                        activeSlide: D.gK.optional(D.gK.number, 0),
                        userItems: D.gK.array(uF),
                        artistItems: D.gK.array(uF),
                        podcastItems: D.gK.array(uF),
                        specialItems: D.gK.array(uF),
                        kidsItems: D.gK.array(uF),
                        isMuted: D.gK.boolean,
                        savedChoices: D.gK.map(uX),
                        mainObjectId: D.gK.optional(D.gK.string, ''),
                    })
                    .views((e) => ({
                        get isLoaded() {
                            return (
                                e.userSlidesLoadingState === V.G.RESOLVE ||
                                e.artistSlidesLoadingState === V.G.RESOLVE ||
                                e.podcastSlidesLoadingState === V.G.RESOLVE ||
                                e.specialSlidesLoadingState === V.G.RESOLVE ||
                                e.kidsSlidesLoadingState === V.G.RESOLVE
                            );
                        },
                        get savedChoice() {
                            var t, a;
                            if (e.consumer !== uj.z.USER) return;
                            return e.savedChoices.get(null != (a = null == (t = e.userItems[e.activeSlide]) ? void 0 : t.savedChoiceKey) ? a : '');
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            setIsMuted: (t) => {
                                e.isMuted = t;
                            },
                            toggleMute: () => {
                                e.isMuted = !e.isMuted;
                            },
                            getUserSlides: (0, D.L3)(function* () {
                                let { slidesResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                if (e.userSlidesLoadingState !== V.G.PENDING)
                                    try {
                                        e.userSlidesLoadingState = V.G.PENDING;
                                        let i = yield a.getUserSlides();
                                        (e.userSlidesLoadingState !== V.G.IDLE && (e.userSlidesLoadingState = V.G.RESOLVE),
                                            i.slides && ((e.consumer = uj.z.USER), (e.mainObjectId = e.consumer), (e.userItems = (0, D.wg)(t.processSlidesResponse(i)))),
                                            (e.userSlidesLoadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (i.error(t), e.userSlidesLoadingState !== V.G.IDLE && ((e.userSlidesLoadingState = V.G.REJECT), (e.userItems = (0, D.wg)([]))));
                                    }
                            }),
                            getArtistSlides: (0, D.L3)(function* (a) {
                                let { slidesResource: i, modelActionsLogger: r } = (0, D._$)(e);
                                if (e.artistSlidesLoadingState !== V.G.PENDING) {
                                    e.artistId = a.artistId;
                                    try {
                                        e.artistSlidesLoadingState = V.G.PENDING;
                                        let r = yield i.getArtistSlides(a);
                                        (e.artistSlidesLoadingState !== V.G.IDLE && (e.artistSlidesLoadingState = V.G.RESOLVE),
                                            r.slides &&
                                                ((e.consumer = uj.z.ARTIST),
                                                (e.mainObjectId = ''.concat(e.consumer, ':').concat(e.artistId)),
                                                (e.artistItems = (0, D.wg)(t.processSlidesResponse(r)))),
                                            (e.artistSlidesLoadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (r.error(t),
                                            e.artistSlidesLoadingState !== V.G.IDLE && ((e.artistSlidesLoadingState = V.G.REJECT), (e.artistItems = (0, D.wg)([]))));
                                    }
                                }
                            }),
                            getPodcastSlides: (0, D.L3)(function* (a) {
                                let { slidesResource: i, modelActionsLogger: r } = (0, D._$)(e);
                                if (e.podcastSlidesLoadingState !== V.G.PENDING) {
                                    e.podcastId = a.podcastId;
                                    try {
                                        e.podcastSlidesLoadingState = V.G.PENDING;
                                        let r = yield i.getPodcastSlides(a);
                                        (e.podcastSlidesLoadingState !== V.G.IDLE && (e.podcastSlidesLoadingState = V.G.RESOLVE),
                                            r.slides &&
                                                ((e.consumer = uj.z.PODCAST),
                                                (e.mainObjectId = ''.concat(e.consumer, ':').concat(e.podcastId)),
                                                (e.podcastItems = (0, D.wg)(t.processSlidesResponse(r)))),
                                            (e.podcastSlidesLoadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (r.error(t),
                                            e.podcastSlidesLoadingState !== V.G.IDLE && ((e.podcastSlidesLoadingState = V.G.REJECT), (e.podcastItems = (0, D.wg)([]))));
                                    }
                                }
                            }),
                            getSpecialSlides: (0, D.L3)(function* (a) {
                                let { slidesResource: i, modelActionsLogger: r } = (0, D._$)(e);
                                if (e.specialSlidesLoadingState !== V.G.PENDING) {
                                    e.campaignId = a.campaignId;
                                    try {
                                        e.specialSlidesLoadingState = V.G.PENDING;
                                        let r = yield i.getSpecialSlides(a);
                                        (e.specialSlidesLoadingState !== V.G.IDLE && (e.specialSlidesLoadingState = V.G.RESOLVE),
                                            r.slides &&
                                                ((e.consumer = uj.z.SPECIAL),
                                                (e.mainObjectId = ''.concat(e.consumer, ':').concat(e.campaignId)),
                                                (e.specialItems = (0, D.wg)(t.processSlidesResponse(r)))),
                                            (e.specialSlidesLoadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (r.error(t),
                                            e.specialSlidesLoadingState !== V.G.IDLE && ((e.specialSlidesLoadingState = V.G.REJECT), (e.specialItems = (0, D.wg)([]))));
                                    }
                                }
                            }),
                            getKidsSlides: (0, D.L3)(function* () {
                                let { slidesResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                if (e.kidsSlidesLoadingState !== V.G.PENDING)
                                    try {
                                        e.kidsSlidesLoadingState = V.G.PENDING;
                                        let i = yield a.getKidsSlides();
                                        (e.kidsSlidesLoadingState !== V.G.IDLE && (e.kidsSlidesLoadingState = V.G.RESOLVE),
                                            i.slides && ((e.consumer = uj.z.KIDS), (e.mainObjectId = e.consumer), (e.kidsItems = (0, D.wg)(t.processSlidesResponse(i)))),
                                            (e.kidsSlidesLoadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (i.error(t), e.kidsSlidesLoadingState !== V.G.IDLE && ((e.kidsSlidesLoadingState = V.G.REJECT), (e.kidsItems = (0, D.wg)([]))));
                                    }
                            }),
                            setActiveSlide(t) {
                                e.activeSlide = t;
                            },
                            resetUser() {
                                ((e.userSlidesLoadingState = V.G.IDLE), (e.userItems = (0, D.wg)([])));
                            },
                            resetArtist() {
                                ((e.artistSlidesLoadingState = V.G.IDLE), (e.artistItems = (0, D.wg)([])));
                            },
                            resetPodcast() {
                                ((e.podcastSlidesLoadingState = V.G.IDLE), (e.podcastItems = (0, D.wg)([])));
                            },
                            resetKids() {
                                ((e.kidsSlidesLoadingState = V.G.IDLE), (e.kidsItems = (0, D.wg)([])));
                            },
                            resetSpecial() {
                                ((e.specialSlidesLoadingState = V.G.IDLE), (e.specialItems = (0, D.wg)([])));
                            },
                            saveChoice(t, a) {
                                e.savedChoices.set(t, a);
                            },
                            processSlidesResponse(e) {
                                let a = [];
                                for (let d of e.slides) {
                                    var i, r, l, n, s, o;
                                    let g = g$(d, { logo: e.logo });
                                    if ((a.push(g), g.savedChoiceKey && (null == (i = g.content) ? void 0 : i.type) === gM.x.CAROUSEL)) {
                                        let e = null == (n = g.content) || null == (l = n.data) || null == (r = l.items[0]) ? void 0 : r.data;
                                        if (!e) continue;
                                        t.saveChoice(g.savedChoiceKey, {
                                            index: 0,
                                            isSaved: !1,
                                            data: {
                                                coverBackground: e.coverBackground,
                                                coverMask: e.coverMask,
                                                text: e.title,
                                                uri: null != (o = null == (s = e.cover) ? void 0 : s.uri) ? o : void 0,
                                            },
                                        });
                                    }
                                }
                                return a;
                            },
                        };
                        return t;
                    });
            !(function (e) {
                ((e.ALICE_PRO = 'alice-pro'), (e.KIDS = 'kids'), (e.BOOKMATE = 'bookmate'), (e.LUMEN = 'lumen'));
            })(E || (E = {}));
            var uY = (function (e) {
                    return ((e[(e.PLUS = 1)] = 'PLUS'), (e[(e.NON_PLUS = 0)] = 'NON_PLUS'), (e[(e.UNAUTHORIZED = 2)] = 'UNAUTHORIZED'), e);
                })({}),
                uJ = a(99890),
                uq = a(60385);
            let uH = D.gK.model({
                    uid: D.gK.maybe(D.gK.number),
                    hasPlus: D.gK.maybe(D.gK.boolean),
                    login: D.gK.maybe(D.gK.string),
                    avatarId: D.gK.maybe(D.gK.string),
                    isChild: D.gK.maybe(D.gK.boolean),
                    publicId: D.gK.maybe(D.gK.string),
                    publicName: D.gK.maybe(D.gK.string),
                    userSessionRegionIso: D.gK.maybe(D.gK.string),
                    geoRegionIso: D.gK.maybe(D.gK.string),
                    serviceAvailable: D.gK.maybe(D.gK.boolean),
                    options: D.gK.maybe(D.gK.array(D.gK.string)),
                }),
                uz = D.gK.compose(D.gK.model('Account', { data: uH }), el.X),
                uQ = D.gK.compose(
                    D.gK.model('Settings', {
                        showWizard: D.gK.optional(D.gK.boolean, !0),
                        userCollectionHue: D.gK.maybe(D.gK.number),
                        isChildModeEnabled: D.gK.optional(D.gK.boolean, !1),
                        userMusicVisibility: D.gK.optional(D.gK.string, uq.L.PUBLIC),
                        aiContentReductionEnabled: D.gK.optional(D.gK.boolean, !1),
                    }),
                    el.X,
                ),
                uZ = D.gK
                    .model('User', { account: uz, settings: uQ, userCollectionHue: D.gK.maybe(D.gK.number) })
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
                            return null == (a = e.account.data.options) ? void 0 : a.includes(E.ALICE_PRO);
                        },
                        get isLumenAvailable() {
                            var i;
                            return null == (i = e.account.data.options) ? void 0 : i.includes(E.LUMEN);
                        },
                        get advertRole() {
                            if (!this.isAuthorized) return uY.UNAUTHORIZED;
                            if (this.hasPlus) return uY.PLUS;
                            return uY.NON_PLUS;
                        },
                    }))
                    .actions((e) => {
                        let t = (t) => {
                            let { wizard: a } = (0, P.M)(e);
                            ((e.settings = ((e) => {
                                var t, a;
                                return (0, D.wg)({
                                    loadingState: V.G.RESOLVE,
                                    showWizard: !e.wizardIsPassed,
                                    userCollectionHue: e.userCollectionHue,
                                    isChildModeEnabled: !!e.childModEnabled,
                                    userMusicVisibility: null != (a = null == (t = e.userMusicVisibility) ? void 0 : t.toLowerCase()) ? a : uq.L.PUBLIC,
                                    aiContentReductionEnabled: !!e.aiContentReductionEnabled,
                                });
                            })(t)),
                                a.isAvailable || (e.settings.showWizard = !1));
                        };
                        return {
                            getAbout: (0, D.L3)(function* (t) {
                                let { accountResource: a, modelActionsLogger: i, containerStorage: r } = (0, D._$)(e);
                                if (!e.account.isLoading)
                                    try {
                                        e.account.loadingState = V.G.PENDING;
                                        let i = t;
                                        (i || (i = yield a.about()),
                                            r.set(nl.c.YmUid, i.uid),
                                            (e.account.data = ((e) => {
                                                let t = e.options ? e.options.filter((e) => 'string' == typeof e) : void 0;
                                                return (0, D.wg)({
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
                                            (e.account.loadingState = V.G.RESOLVE),
                                            (0, uJ.uV)({ stage: 'account-about', result: (0, uJ.UC)(i) }));
                                    } catch (t) {
                                        ((0, uJ.uV)({ stage: 'account-about', result: (0, uJ.dM)(t) }), i.error(t), (e.account.loadingState = V.G.REJECT));
                                    }
                            }),
                            getSettings: (0, D.L3)(function* () {
                                let { accountResource: a, modelActionsLogger: i } = (0, D._$)(e);
                                if (e.settings.loadingState !== V.G.PENDING)
                                    try {
                                        e.settings.loadingState = V.G.PENDING;
                                        let i = yield a.settings();
                                        t(i);
                                    } catch (t) {
                                        (i.error(t), (e.settings.showWizard = !1), (e.settings.loadingState = V.G.REJECT));
                                    }
                            }),
                            setSettings: (0, D.L3)(function* (a) {
                                let { isChildModeEnabled: i, userMusicVisibility: r, aiContentReductionEnabled: l } = a,
                                    { accountResource: n, modelActionsLogger: s } = (0, D._$)(e),
                                    o = e.settings.aiContentReductionEnabled;
                                try {
                                    let a = {};
                                    ('boolean' == typeof i && ((a.childModEnabled = i), (e.settings.isChildModeEnabled = i)),
                                        r && ((a.userMusicVisibility = r), (e.settings.userMusicVisibility = r)),
                                        'boolean' == typeof l && ((a.aiContentReductionEnabled = l), (e.settings.aiContentReductionEnabled = l)));
                                    let s = yield n.settings(a);
                                    if ((t(s), ('boolean' == typeof i && s.childModEnabled !== i) || ('boolean' == typeof l && s.aiContentReductionEnabled !== l)))
                                        return r3.F.ERROR;
                                    return r3.F.OK;
                                } catch (t) {
                                    return ('boolean' == typeof l && (e.settings.aiContentReductionEnabled = o), s.error(t), r3.F.ERROR);
                                }
                            }),
                            setUnauthorized: () => {
                                e.account.loadingState = V.G.RESOLVE;
                            },
                            setAboutRejected: () => {
                                e.account.loadingState = V.G.REJECT;
                            },
                            setUserCollectionHue: (t) => {
                                e.userCollectionHue = t;
                            },
                        };
                    }),
                u0 = D.gK.model('EntityRef', { entityType: D.gK.enumeration(Object.values(aR.n)), entityId: D.gK.union(D.gK.string, D.gK.number) }),
                u1 = D.gK
                    .compose(
                        D.gK.model('DisclaimerModalState', {
                            currentEntityRef: D.gK.maybeNull(u0),
                            type: D.gK.maybeNull(D.gK.enumeration(Object.values(aR.Z))),
                            id: D.gK.maybeNull(D.gK.string),
                            isUnsafeDisclaimerConfirmed: D.gK.optional(D.gK.boolean, !1),
                            shouldHistoryBack: D.gK.optional(D.gK.boolean, !1),
                            shouldCloseModalOnOutsidePress: D.gK.optional(D.gK.boolean, !0),
                            shouldCloseModalOnEscape: D.gK.optional(D.gK.boolean, !0),
                            entityKey: D.gK.maybeNull(D.gK.string),
                            modalData: D.gK.maybeNull(D.gK.frozen()),
                        }),
                        el.X,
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
                            return e.loadingState === V.G.IDLE;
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
                            e.type = t;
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
                                (e.isUnsafeDisclaimerConfirmed = !1),
                                (e.shouldHistoryBack = !1),
                                (e.shouldCloseModalOnOutsidePress = !0),
                                (e.shouldCloseModalOnEscape = !0),
                                (e.loadingState = V.G.IDLE),
                                (e.entityKey = null),
                                (e.modalData = null),
                                (e.onDisclaimerConfirmHandler = null),
                                (e.onDisclaimerRejectHandler = null));
                        },
                    })),
                u3 = el.X.named('DisclaimersDictionary').actions((e) => {
                    let t,
                        a,
                        i,
                        { disclaimerDictionary: r, modelActionsLogger: l } = (0, D._$)(e),
                        n = {
                            syncLoadingState() {
                                if (r.isLoading.value) {
                                    e.loadingState = V.G.PENDING;
                                    return;
                                }
                                if (r.error.value) {
                                    e.loadingState = V.G.REJECT;
                                    return;
                                }
                                if (r.items.value) {
                                    e.loadingState = V.G.RESOLVE;
                                    return;
                                }
                                e.loadingState = V.G.IDLE;
                            },
                            afterCreate() {
                                ((t = r.items.onChange(() => {
                                    n.syncLoadingState();
                                })),
                                    (a = r.isLoading.onChange(() => {
                                        n.syncLoadingState();
                                    })),
                                    (i = r.error.onChange(() => {
                                        n.syncLoadingState();
                                    })));
                            },
                            beforeDestroy() {
                                (null == t || t(), null == a || a(), null == i || i());
                            },
                            getDisclaimers: (0, D.L3)(function* () {
                                try {
                                    yield r.load();
                                } catch (e) {
                                    l.error(e);
                                }
                            }),
                            getDisclaimerById: (0, D.L3)(function* (e) {
                                try {
                                    return yield r.getById(e);
                                } catch (e) {
                                    l.error(e);
                                    return;
                                }
                            }),
                        };
                    return n;
                });
            var u2 = a(36219),
                u4 = a(3629);
            let u5 = (e, t) => (t ? e.get(nl.c.OverwrittenExperiments) : null),
                u7 = new Set(Object.values(_.z)),
                u6 = D.gK
                    .model('Experiments', {
                        loadingState: D.gK.enumeration(Object.values(V.G)),
                        experiments: D.gK.optional(D.gK.frozen(), {}),
                        overwrittenExperiments: D.gK.optional(D.gK.frozen(), {}),
                    })
                    .views((e) => {
                        let t = {
                            getOverwrittenExperiments() {
                                let { containerStorage: t, clientSafeConfig: a } = (0, D._$)(e);
                                return u5(t, a.get(u4.yc));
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
                                return (0, u2.A)(null == a ? void 0 : a.value.enabled)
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
                                    { containerStorage: r, clientSafeConfig: l } = (0, D._$)(e);
                                return ((e, t) => {
                                    let { containerStorage: a, experiments: i } = e;
                                    return (e, r) => {
                                        var l;
                                        let n = null == i ? void 0 : i[e],
                                            s = u5(a, t);
                                        if (!s) return (null == n ? void 0 : n.group) === r;
                                        let o = null == (l = s[e]) ? void 0 : l.group;
                                        return o ? o === r : (null == n ? void 0 : n.group) === r;
                                    };
                                })({ containerStorage: r, experiments: i }, l.get(u4.yc))(t, a);
                            },
                            isRejected: () => e.loadingState === V.G.REJECT,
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
                            getData: (0, D.L3)(function* (a) {
                                let { accountResource: i, modelActionsLogger: r } = (0, D._$)(e);
                                if (e.loadingState !== V.G.PENDING)
                                    try {
                                        let t;
                                        e.loadingState = V.G.PENDING;
                                        let r = a;
                                        (r || (r = yield i.experimentsDetails()),
                                            (t = r),
                                            (e.experiments = Object.fromEntries(
                                                Object.entries(t).filter((e) => {
                                                    let [t] = e;
                                                    return u7.has(t);
                                                }),
                                            )),
                                            (e.loadingState = V.G.RESOLVE));
                                    } catch (t) {
                                        (r.error(t), (e.loadingState = V.G.REJECT));
                                    } finally {
                                        t();
                                    }
                            }),
                            setRejected() {
                                ((e.loadingState = V.G.REJECT), t());
                            },
                            updateOverwrittenExperiments(t, a) {
                                let { clientSafeConfig: i } = (0, D._$)(e);
                                i.get(u4.yc) && (e.overwrittenExperiments = { ...e.overwrittenExperiments, [t]: a });
                            },
                            deleteOverwrittenExperiments(t) {
                                let { clientSafeConfig: a } = (0, D._$)(e);
                                if (!a.get(u4.yc)) return;
                                let { [t]: i, ...r } = e.overwrittenExperiments;
                                e.overwrittenExperiments = r;
                            },
                        };
                    });
            var u8 = a(79390);
            let u9 = (e) => (e ? { revision: e } : { allValuesRequired: !0 });
            var ce = (function (e) {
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
                ct = a(4765),
                ca = a(6648);
            let ci = [ce.LIKED_ALBUMS, ce.LIKED_ARTISTS, ce.LIKED_PLAYLISTS, ce.LIKED_TRACKS, ce.LIKED_CLIPS, ce.LIKED_VIBES],
                cr = D.gK.optional(D.gK.map(D.gK.enumeration(Object.values(ct.O))), {}),
                cl = D.gK.model('LibraryRecord', { revision: D.gK.maybeNull(D.gK.number), items: cr }),
                cn = D.gK.model('LibraryVibe', { seeds: D.gK.array(D.gK.string), timestamp: D.gK.string }),
                cs = D.gK.model('LibraryVibesRecord', { revision: D.gK.maybeNull(D.gK.number), items: D.gK.optional(D.gK.map(cn), {}) }),
                co = D.gK
                    .compose(D.gK.model('Library', { tracks: cl, albums: cl, artists: cl, playlists: cl, clips: cl, vibes: D.gK.optional(cs, {}) }), el.X)
                    .views((e) => ({
                        isTrackLiked: (t) => e.tracks.items.get(String(t)) === ct.O.LIKED,
                        isTrackDisliked: (t) => e.tracks.items.get(String(t)) === ct.O.DISLIKED,
                        isArtistLiked: (t) => e.artists.items.get(String(t)) === ct.O.LIKED,
                        isArtistDisliked: (t) => e.artists.items.get(String(t)) === ct.O.DISLIKED,
                        isAlbumLiked: (t) => e.albums.items.get(String(t)) === ct.O.LIKED,
                        isPlaylistLiked: (t) => e.playlists.items.get(String(t)) === ct.O.LIKED,
                        isClipLiked: (t) => e.clips.items.get(String(t)) === ct.O.LIKED,
                        isVibeLiked: (t) => e.vibes.items.has((0, ca.q)(t).join()),
                        get likedVibes() {
                            return Array.from(e.vibes.items.values()).sort((e, t) => Date.parse(t.timestamp) - Date.parse(e.timestamp));
                        },
                    }))
                    .actions((e) => {
                        let t = !1,
                            a = {
                                getData: (0, D.L3)(function* () {
                                    let i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ci,
                                        { modelActionsLogger: r, collectionResource: l } = (0, D._$)(e);
                                    if (e.loadingState !== V.G.PENDING)
                                        try {
                                            e.loadingState = V.G.PENDING;
                                            let t = {};
                                            (i.includes(ce.LIKED_ALBUMS) && (t.likedAlbums = u9(e.albums.revision)),
                                                i.includes(ce.LIKED_ARTISTS) && (t.likedArtists = u9(e.artists.revision)),
                                                i.includes(ce.LIKED_TRACKS) && (t.likedTracks = u9(e.tracks.revision)),
                                                i.includes(ce.LIKED_CLIPS) && (t.likedClips = u9(e.clips.revision)),
                                                i.includes(ce.LIKED_VIBES) && (t.likedWaves = u9(e.vibes.revision)),
                                                i.includes(ce.LIKED_PLAYLISTS) && (t.likedPlaylists = {}));
                                            let r = yield l.sync(t);
                                            (a.setAlbums(r.values.likedAlbums),
                                                a.setArtists(r.values.likedArtists),
                                                a.setPlaylists(r.values.likedPlaylists),
                                                a.setTracks(r.values.likedTracks),
                                                a.setClips(r.values.likedClips),
                                                a.setVibes(r.values.likedWaves),
                                                (e.loadingState = V.G.RESOLVE));
                                        } catch (t) {
                                            (r.error(t), (e.loadingState = V.G.REJECT));
                                        } finally {
                                            if (t) {
                                                let r = e.loadingState === V.G.REJECT && i.some((e) => e !== ce.LIKED_VIBES);
                                                ((t = !1), yield a.getData([ce.LIKED_VIBES]), r && (e.loadingState = V.G.REJECT));
                                            }
                                        }
                                }),
                                setArtists: (t) => {
                                    (null == t ? void 0 : t.values) &&
                                        e.artists.revision !== t.info.revision &&
                                        (a.clearArtists(),
                                        (e.artists.revision = t.info.revision),
                                        t.values.liked.map((t) => {
                                            e.artists.items.set(t.artistId.toString(), ct.O.LIKED);
                                        }),
                                        t.values.disliked.map((t) => {
                                            e.artists.items.set(t.artistId.toString(), ct.O.DISLIKED);
                                        }));
                                },
                                setAlbums: (t) => {
                                    (null == t ? void 0 : t.values) &&
                                        e.albums.revision !== t.info.revision &&
                                        (a.clearAlbums(),
                                        (e.albums.revision = t.info.revision),
                                        t.values.liked.map((t) => {
                                            e.albums.items.set(t.albumId.toString(), ct.O.LIKED);
                                        }));
                                },
                                setPlaylists: (t) => {
                                    (null == t ? void 0 : t.values) &&
                                        (a.clearPlaylists(),
                                        t.values.liked.map((t) => {
                                            e.playlists.items.set(''.concat(t.compositeData.uid, ':').concat(t.compositeData.kind), ct.O.LIKED);
                                        }));
                                },
                                setTracks: (t) => {
                                    (null == t ? void 0 : t.values) &&
                                        e.tracks.revision !== t.info.revision &&
                                        (a.clearTracks(),
                                        (e.tracks.revision = t.info.revision),
                                        t.values.liked.map((t) => {
                                            e.tracks.items.set(t.trackId, ct.O.LIKED);
                                        }),
                                        t.values.disliked.map((t) => {
                                            e.tracks.items.set(t.trackId, ct.O.DISLIKED);
                                        }));
                                },
                                setClips: (t) => {
                                    (null == t ? void 0 : t.values) &&
                                        e.clips.revision !== t.info.revision &&
                                        (a.clearClips(),
                                        (e.clips.revision = t.info.revision),
                                        t.values.liked.map((t) => {
                                            e.clips.items.set(t.clipId.toString(), ct.O.LIKED);
                                        }));
                                },
                                setVibes: (t) => {
                                    var i;
                                    (null == t || null == (i = t.values) ? void 0 : i.liked) &&
                                        e.vibes.revision !== t.info.revision &&
                                        (a.clearVibes(),
                                        (e.vibes.revision = t.info.revision),
                                        t.values.liked.forEach((t) => {
                                            let a = (0, ca.q)(t.seeds);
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
                                toggleTrackLike: (0, D.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, D._$)(e),
                                        l = String(t.entityId),
                                        n = e.tracks.items.get(l);
                                    try {
                                        let r,
                                            n = { entityId: t.albumId ? ''.concat(t.entityId, ':').concat(t.albumId) : t.entityId, userId: t.userId };
                                        return (
                                            e.tracks.items.get(l) === ct.O.LIKED
                                                ? (e.tracks.items.delete(l), (r = yield i.unlikeTrack(n)))
                                                : (e.tracks.items.set(l, ct.O.LIKED), (r = yield i.likeTrack(n))),
                                            a.getData([ce.LIKED_TRACKS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (n ? e.tracks.items.set(l, n) : e.tracks.items.delete(l), r.error(t), u8.f.ERROR);
                                    }
                                }),
                                toggleTrackDislike: (0, D.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, D._$)(e),
                                        l = String(t.entityId),
                                        n = e.tracks.items.get(l);
                                    try {
                                        let r,
                                            n = { entityId: t.albumId ? ''.concat(t.entityId, ':').concat(t.albumId) : t.entityId, userId: t.userId };
                                        return (
                                            e.tracks.items.get(l) === ct.O.DISLIKED
                                                ? (e.tracks.items.delete(l), (r = yield i.undislikeTrack(n)))
                                                : (e.tracks.items.set(l, ct.O.DISLIKED), (r = yield i.dislikeTrack(n))),
                                            a.getData([ce.LIKED_TRACKS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (n ? e.tracks.items.set(l, n) : e.tracks.items.delete(l), r.error(t), u8.f.ERROR);
                                    }
                                }),
                                toggleArtistLike: (0, D.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, D._$)(e),
                                        l = String(t.entityId),
                                        n = e.artists.items.get(l);
                                    try {
                                        let r;
                                        return (
                                            e.artists.items.get(l) === ct.O.LIKED
                                                ? (e.artists.items.delete(l), (r = yield i.unlikeArtist(t)))
                                                : (e.artists.items.set(l, ct.O.LIKED), (r = yield i.likeArtist(t))),
                                            a.getData([ce.LIKED_ARTISTS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (n ? e.artists.items.set(l, n) : e.artists.items.delete(l), r.error(t), u8.f.ERROR);
                                    }
                                }),
                                toggleArtistDislike: (0, D.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, D._$)(e),
                                        l = String(t.entityId),
                                        n = e.artists.items.get(l);
                                    try {
                                        let r;
                                        return (
                                            e.artists.items.get(l) === ct.O.DISLIKED
                                                ? (e.artists.items.delete(l), (r = yield i.undislikeArtist(t)))
                                                : (e.artists.items.set(l, ct.O.DISLIKED), (r = yield i.dislikeArtist(t))),
                                            a.getData([ce.LIKED_ARTISTS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (n ? e.artists.items.set(l, n) : e.artists.items.delete(l), r.error(t), u8.f.ERROR);
                                    }
                                }),
                                toggleAlbumLike: (0, D.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, D._$)(e),
                                        l = String(t.entityId),
                                        n = e.albums.items.get(l);
                                    try {
                                        let r;
                                        return (
                                            e.albums.items.get(l) === ct.O.LIKED
                                                ? (e.albums.items.delete(l), (r = yield i.unlikeAlbum(t)))
                                                : (e.albums.items.set(l, ct.O.LIKED), (r = yield i.likeAlbum(t))),
                                            a.getData([ce.LIKED_ALBUMS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (n ? e.albums.items.set(l, n) : e.albums.items.delete(l), r.error(t), u8.f.ERROR);
                                    }
                                }),
                                togglePlaylistLike: (0, D.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, D._$)(e),
                                        l = String(t.entityId),
                                        n = e.playlists.items.get(l);
                                    try {
                                        let r;
                                        return (
                                            e.playlists.items.get(l) === ct.O.LIKED
                                                ? (e.playlists.items.delete(l), (r = yield i.unlikePlaylist(t)))
                                                : (e.playlists.items.set(l, ct.O.LIKED), (r = yield i.likePlaylist(t))),
                                            a.getData([ce.LIKED_PLAYLISTS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (n ? e.playlists.items.set(l, n) : e.playlists.items.delete(l), r.error(t), u8.f.ERROR);
                                    }
                                }),
                                toggleClipLike: (0, D.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, D._$)(e),
                                        l = String(t.entityId),
                                        n = e.clips.items.get(l);
                                    try {
                                        return (
                                            e.clips.items.get(l) === ct.O.LIKED
                                                ? (e.clips.items.delete(l), yield i.unlikeClip(t))
                                                : (e.clips.items.set(l, ct.O.LIKED), yield i.likeClip(t)),
                                            a.getData([ce.LIKED_CLIPS]),
                                            u8.f.OK
                                        );
                                    } catch (t) {
                                        return (n ? e.clips.items.set(l, n) : e.clips.items.delete(l), r.error(t), u8.f.ERROR);
                                    }
                                }),
                                toggleVibeLike: (0, D.L3)(function* (i) {
                                    let { collectionResource: r, modelActionsLogger: l } = (0, D._$)(e),
                                        n = (0, ca.q)(i.seeds),
                                        s = n.join(),
                                        o = e.vibes.items.get(s),
                                        d = o ? (0, D.dV)(o) : void 0,
                                        g = { waves: [{ seeds: n }] };
                                    try {
                                        return (
                                            d
                                                ? (e.vibes.items.delete(s), yield r.unlikeWaves(g))
                                                : (e.vibes.items.set(s, { seeds: n, timestamp: new Date().toISOString() }), yield r.likeWaves(g)),
                                            e.loadingState === V.G.PENDING ? (t = !0) : a.getData([ce.LIKED_VIBES]),
                                            u8.f.OK
                                        );
                                    } catch (t) {
                                        return (d ? e.vibes.items.set(s, d) : e.vibes.items.delete(s), l.error(t), u8.f.ERROR);
                                    }
                                }),
                            };
                        return a;
                    }),
                cd = D.gK
                    .model('Location', {
                        pathname: D.gK.optional(D.gK.string, ''),
                        searchParams: D.gK.optional(D.gK.string, ''),
                        host: D.gK.optional(D.gK.string, ''),
                        tld: D.gK.optional(D.gK.string, ''),
                        origin: D.gK.optional(D.gK.string, ''),
                        href: D.gK.optional(D.gK.string, ''),
                        isNotFound: D.gK.optional(D.gK.boolean, !1),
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
            var cg = a(26e3),
                cu = a(31320);
            let cc = { INTRO_PLAN: cu.N.IntroPlan, INTRO_UNTIL_PLAN: cu.N.IntroUntilPlan, TRIAL_PLAN: cu.N.TrialPlan, TRIAL_UNTIL_PLAN: cu.N.TrialUntilPlan },
                cm = (e) => {
                    let { repetitionCount: t, typename: a, ...i } = e;
                    return { ...(Number.isFinite(t) ? { repeatCount: t } : {}), ...i, typename: cc[a] || a };
                };
            var cp = a(82057);
            let cy = (e) => (0, D.wg)(e),
                cb = (e) => {
                    let { plans: t, ...a } = e;
                    return (0, D.wg)({ ...a, plans: t.map(cy) });
                },
                cv = (e) => {
                    let { option: t, ...a } = e;
                    return (0, D.wg)({ ...cb(a), option: t });
                },
                cE = (e) =>
                    (0, D.wg)({
                        acqOffer: ((e) => {
                            let {
                                analyticData: t,
                                catalogCompositeOffer: a,
                                offerTexts: i,
                                target: r,
                                requestedFeatures: l,
                                position: n,
                                oneClickAvailable: s,
                                place: o,
                                purchaseToken: d,
                            } = e;
                            return (0, D.wg)({
                                analyticData: t,
                                catalogCompositeOffer: ((e) => {
                                    let { positionId: t, silentInvoiceAvailable: a, structureType: i, tariffOffer: r, optionOffers: l } = e;
                                    return (0, D.wg)({
                                        positionId: t,
                                        silentInvoiceAvailable: a,
                                        structureType: i,
                                        tariffOffer: ((e) => {
                                            if (!e) return null;
                                            let { tariff: t, ...a } = e;
                                            return (0, D.wg)({ ...cb(a), tariff: t });
                                        })(r),
                                        optionsOffers: l.map(cv),
                                    });
                                })(
                                    ((e) => {
                                        var t;
                                        let { tariffOffer: a, optionOffers: i } = e;
                                        return {
                                            ...e,
                                            silentInvoiceAvailable: !!e.silentInvoiceAvailable,
                                            structureType: e.structureType,
                                            tariffOffer: a ? { ...a, offerVendorType: a.offerVendorType, plans: null == (t = a.plans) ? void 0 : t.map(cm) } : void 0,
                                            optionOffers: null == i ? void 0 : i.map((e) => ({ ...e, plans: (e.plans || []).map(cm) })),
                                        };
                                    })(a),
                                ),
                                offerTexts: ((e) => {
                                    let { customTexts: t = {}, ...a } = e;
                                    return {
                                        ...a,
                                        customTexts: Object.entries(t).reduce((e, t) => {
                                            let [a, i] = t;
                                            return ((e[(0, cp.A)(a)] = i), e);
                                        }, {}),
                                    };
                                })(i),
                                target: r,
                                requestedFeatures: l,
                                position: n,
                                oneClickAvailable: s,
                                place: o,
                                purchaseToken: d,
                            });
                        })(e),
                    }),
                cS = D.gK.model({ batchId: D.gK.string, positionId: D.gK.string, placeId: D.gK.maybe(D.gK.string) }),
                cK = D.gK.model({
                    buttonText: D.gK.maybe(D.gK.string),
                    buttonAdditionalText: D.gK.maybe(D.gK.string),
                    buttonTextA11y: D.gK.maybe(D.gK.string),
                    disclaimerText: D.gK.maybe(D.gK.string),
                    disclaimerTextA11y: D.gK.maybe(D.gK.string),
                    oneClickDisclaimerText: D.gK.maybe(D.gK.string),
                    oneClickDisclaimerTextA11y: D.gK.maybe(D.gK.string),
                }),
                cI = D.gK.model({
                    subscriptionName: D.gK.string,
                    buttonText: D.gK.string,
                    buttonTextWithDetails: D.gK.string,
                    combinedIntroductoryText: D.gK.string,
                    combinedPriceText: D.gK.string,
                    combinedFullOfferText: D.gK.string,
                    priceInMonth: D.gK.string,
                    customTexts: cK,
                });
            var cL = (function (e) {
                return ((e.COMPOSITE = 'COMPOSITE'), (e.OPTION = 'OPTION'), (e.TARIFF = 'TARIFF'), e);
            })({});
            let cT = D.gK.model({ amount: D.gK.number, currency: D.gK.string }),
                ch = D.gK.model({ typename: D.gK.literal(cu.N.IntroPlan), period: D.gK.string, price: cT, repeatCount: D.gK.maybe(D.gK.number) }),
                cN = D.gK.model({ typename: D.gK.literal(cu.N.IntroUntilPlan), price: cT, until: D.gK.string }),
                cA = D.gK.model({ typename: D.gK.literal(cu.N.TrialPlan), period: D.gK.string }),
                cf = D.gK.model({ typename: D.gK.literal(cu.N.TrialUntilPlan), until: D.gK.string }),
                cC = D.gK.union(ch, cN, cA, cf),
                cR = D.gK.model({ name: D.gK.string }),
                ck = D.gK.model({
                    additionText: D.gK.string,
                    description: D.gK.string,
                    name: D.gK.string,
                    text: D.gK.string,
                    title: D.gK.string,
                    plans: D.gK.array(cC),
                    commonPeriod: D.gK.string,
                    commonPrice: cT,
                }),
                cD = ck.props({ option: cR }),
                cP = ck.props({ tariff: cR }),
                c_ = D.gK.model({
                    positionId: D.gK.string,
                    silentInvoiceAvailable: D.gK.boolean,
                    structureType: D.gK.enumeration(Object.values(cL)),
                    tariffOffer: D.gK.maybeNull(cP),
                    optionsOffers: D.gK.array(cD),
                }),
                cO = D.gK.model({
                    analyticData: cS,
                    catalogCompositeOffer: c_,
                    offerTexts: cI,
                    target: D.gK.string,
                    requestedFeatures: D.gK.maybe(D.gK.array(D.gK.string)),
                    position: D.gK.number,
                    oneClickAvailable: D.gK.maybe(D.gK.boolean),
                    place: D.gK.maybe(D.gK.string),
                    purchaseToken: D.gK.maybe(D.gK.string),
                }),
                cw = D.gK.model({ offer: D.gK.maybeNull(c_), acqOffer: D.gK.maybeNull(cO) }).views((e) => {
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
                            var n;
                            return (null == (n = e.acqOffer) ? void 0 : n.catalogCompositeOffer) || e.offer;
                        },
                        get offersPositionId() {
                            var s, o;
                            return (
                                (null == (s = e.acqOffer) ? void 0 : s.analyticData.positionId) || (null == (o = t.catalogCompositeOffer) ? void 0 : o.positionId) || ''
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
                            let { experiments: a } = (0, P.M)(e);
                            return a.checkExperiment(_.z.WebNextPaywallDisclaimer, 'regular') ? (null == (b = t.customTexts) ? void 0 : b.disclaimerText) : void 0;
                        },
                        get disclaimerTextA11y() {
                            var v;
                            if (t.oneClickAvailable) return t.oneClickDisclaimerTextA11y;
                            let { experiments: a } = (0, P.M)(e);
                            return a.checkExperiment(_.z.WebNextPaywallDisclaimer, 'regular') ? (null == (v = t.customTexts) ? void 0 : v.disclaimerTextA11y) : void 0;
                        },
                        get mainText() {
                            var E, S;
                            return (null == (E = t.customTexts) ? void 0 : E.buttonText) || (null == (S = t.tariffOffer) ? void 0 : S.text);
                        },
                        get mainTextA11y() {
                            var K;
                            return null == (K = t.customTexts) ? void 0 : K.buttonTextA11y;
                        },
                        get additionText() {
                            var I, L;
                            return (null == (I = t.customTexts) ? void 0 : I.buttonAdditionalText) || (null == (L = t.tariffOffer) ? void 0 : L.additionText);
                        },
                        get offersBatchId() {
                            var T, h;
                            return (null == (T = e.acqOffer) ? void 0 : T.analyticData.batchId) || (null == (h = e.offer) ? void 0 : h.positionId) || '';
                        },
                        get buttonText() {
                            var N, A;
                            return null == (A = e.acqOffer) || null == (N = A.offerTexts) ? void 0 : N.buttonText;
                        },
                    };
                    return t;
                }),
                cG = D.gK.model({
                    sessionId: D.gK.maybeNull(D.gK.string),
                    page: D.gK.maybeNull(D.gK.string),
                    offers: D.gK.array(cw),
                    mlRequestId: D.gK.maybeNull(D.gK.string),
                    offerConfigId: D.gK.maybeNull(D.gK.number),
                    language: D.gK.maybeNull(D.gK.string),
                }),
                cM = D.gK.compose(cG, el.X, D.gK.model({ isLoadOffersResultSent: D.gK.boolean })),
                cU = D.gK
                    .compose(D.gK.model({ isLoadOffersResultSent: D.gK.maybe(D.gK.boolean), acqData: D.gK.map(cM) }), el.X)
                    .volatile(() => ({ sessionId: (0, oK.A)(), isFrontSessionStartSent: !1 }))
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
                                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cg.l.NO_VALUE;
                                t.setAcqData(e, { isLoadOffersResultSent: !0 });
                            },
                            setLoadingState(a) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cg.l.NO_VALUE;
                                t.setAcqData(i, { ...e.acqData.get(i), loadingState: a });
                            },
                            setAcqData(t, a) {
                                var i;
                                e.acqData.set(t, { loadingState: V.G.IDLE, isLoadOffersResultSent: !1, ...(null != (i = e.acqData.get(t)) ? i : {}), ...a });
                            },
                            getData: (0, D.L3)(function* (a) {
                                let { page: i, places: r, communicationId: l, campaignId: n, widgetServiceName: s } = a,
                                    { acqOffers: o, modelActionsLogger: d } = (0, D._$)(e),
                                    { experiments: g } = (0, P.M)(e),
                                    u = g.getEnabledFlags(),
                                    c = i || cg.l.NO_VALUE;
                                if (e.getLoadingState(i) !== V.G.PENDING) {
                                    e.isLoadOffersResultSent = !1;
                                    try {
                                        t.setLoadingState(V.G.PENDING, c);
                                        let a = {};
                                        (l && (a.communication_id = l), n && (a.campaign_id = n));
                                        let i = yield o.getOffers(c, r, { expFlags: u, eventSessionId: e.sessionId, customProperties: a, widgetServiceName: s });
                                        (t.setAcqData(c, {
                                            ...((e) => {
                                                let { sessionId: t, result: a, offerConfigId: i, mlRequestId: r, page: l, language: n } = e;
                                                return (0, D.wg)({ sessionId: t, page: l, offers: a.map(cE), mlRequestId: r, offerConfigId: i, language: n });
                                            })(i),
                                            loadingState: V.G.RESOLVE,
                                            isLoadOffersResultSent: !1,
                                        }),
                                            t.setLoadingState(V.G.RESOLVE, c));
                                    } catch (e) {
                                        (t.setLoadingState(V.G.REJECT, c), d.error(e));
                                    }
                                }
                            }),
                        };
                        return t;
                    })
                    .named('MusicOffers'),
                cB = D.gK.model('Offers', { music: cU });
            var cV = a(5503),
                cx = a(93887);
            let cF = D.gK
                    .model('BrowserInfo', {
                        hasHuaweiAppGallery: D.gK.boolean,
                        inAppBrowser: D.gK.boolean,
                        isBrowser: D.gK.boolean,
                        isCrawler: D.gK.maybeNull(D.gK.boolean),
                        isMobile: D.gK.boolean,
                        isTablet: D.gK.boolean,
                        isTouch: D.gK.boolean,
                        name: D.gK.maybe(D.gK.string),
                        version: D.gK.maybe(D.gK.string),
                        OSFamily: D.gK.maybe(D.gK.string),
                    })
                    .views((e) => ({
                        get isSafari() {
                            var t;
                            return null == (t = e.name) ? void 0 : t.toLowerCase().includes('safari');
                        },
                    })),
                cj = D.gK
                    .model('Settings', {
                        layout: D.gK.maybeNull(D.gK.enumeration(Object.keys(gO.u))),
                        isLandscape: D.gK.boolean,
                        isMobileLandscapeHeight: D.gK.boolean,
                        platform: D.gK.maybe(D.gK.enumeration(Object.values(cx.O))),
                        browserInfo: cF,
                        liteVersionMode: D.gK.maybe(D.gK.enumeration(Object.values(cV.w))),
                        selectedThumbId: D.gK.enumeration(Object.values(sI.T)),
                    })
                    .views((e) => {
                        let t = {
                            get isMobile() {
                                return e.layout === gO.u.Mobile;
                            },
                            get isWindowsApplication() {
                                return e.platform === cx.O.WINDOWS;
                            },
                            get isMacOSApplication() {
                                return e.platform === cx.O.MACOS;
                            },
                            get isLinuxApplication() {
                                return e.platform === cx.O.LINUX;
                            },
                            get isLiteVersionModeEnabled() {
                                return e.liteVersionMode === cV.w.ENABLED;
                            },
                            get isLiteVersionModeDisabled() {
                                return e.liteVersionMode === cV.w.DISABLED;
                            },
                            get isLiteVersionModeAvailableForToggle() {
                                return t.isLiteVersionModeDisabled || t.isLiteVersionModeEnabled;
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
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
                                e.browserInfo = (0, D.wg)({ ...t, version: a });
                            },
                            initializeLiteVersionMode() {
                                if (!(0, D._n)(e)) return;
                                let { containerStorage: a } = (0, D._$)(e),
                                    i = a.get(nl.c.LiteVersionMode);
                                if (i) {
                                    if ('2' !== i.version) return void a.remove(nl.c.LiteVersionMode);
                                    t.setLiteVersionMode(i.mode, !1);
                                }
                            },
                            setLiteVersionMode(t, a) {
                                let { containerStorage: i } = (0, D._$)(e);
                                ((e.liteVersionMode = t), a && i.set(nl.c.LiteVersionMode, { version: '2', mode: t }));
                            },
                            setCustomPlayerThumb(t) {
                                let { localStorage: a } = (0, D._$)(e),
                                    i = t;
                                (Object.values(sI.T).includes(t) || (i = sI.T.DEFAULT), (e.selectedThumbId = i));
                                let r = a.get(nl.c.CustomPlayerThumbConfig);
                                a.set(nl.c.CustomPlayerThumbConfig, { ...r, selectedThumbId: i, version: '1' });
                            },
                            initializeCustomPlayerThumb() {
                                if (!(0, D._n)(e)) return;
                                let { user: a } = (0, P.M)(e),
                                    { localStorage: i } = (0, D._$)(e),
                                    r = i.get(nl.c.CustomPlayerThumbConfig);
                                if (r) {
                                    if ('1' !== r.version || !a.hasPlus) {
                                        ((e.selectedThumbId = sI.T.DEFAULT), i.remove(nl.c.CustomPlayerThumbConfig));
                                        return;
                                    }
                                    if (r.selectedThumbId === sI.T.BRANDED && a.hasPlus) return void t.setCustomPlayerThumb(sI.T.DEFAULT);
                                    t.setCustomPlayerThumb(r.selectedThumbId);
                                }
                            },
                        };
                        return t;
                    }),
                cW = D.gK.model('Root', {
                    isRootModel: D.gK.optional(D.gK.literal(!0), !0),
                    experiments: u6,
                    user: uZ,
                    forcedLogin: dc,
                    freeAccess: gL,
                    wizard: dn,
                    collection: nt,
                    disclaimersDictionary: u3,
                    main: nS,
                    settings: cj,
                    currentClipInfo: dd,
                    currentTrackInfo: d2,
                    album: tr,
                    artist: lc,
                    library: co,
                    sonataState: dZ,
                    playlist: nw,
                    albumCPA: G,
                    slides: u$,
                    vibe: ox,
                    multivibe: dK,
                    sharedVibe: dj,
                    search: sp,
                    vibeSettings: gc,
                    pinsCollection: on,
                    landingBlockEntities: s0,
                    contextMenuTrackPlaylists: d1,
                    contextMenuAddTracksToPlaylist: dI,
                    createPlaylist: g_,
                    location: cd,
                    nonMusic: nT,
                    disclaimerModalState: u1,
                    communication: sx,
                    trailer: oB,
                    modals: s8,
                    landing: rH,
                    landingSdkModel: s3,
                    fullscreenPlayer: oR,
                    freePlayerAccess: om,
                    fullscreenVideoPlayer: oX,
                    releaseNotes: du,
                    trackComplaint: d4,
                    trackLyrics: d5,
                    ugcUploadCenter: gl,
                    paymentWidgetModal: gD,
                    offers: cB,
                    quality: ok,
                    kids: ny,
                    slam: d$,
                    advert: og,
                    track: sy,
                    continueListen: sW,
                    familyInvite: sq,
                    redAlert: gG,
                    shareIframe: dF,
                    paywall: os,
                    downloadMobileApp: sX,
                    advertBanners: sk,
                    desktopPaywall: gP,
                    concerts: nc,
                    concert: ni,
                    wheel: o6,
                    words: gI,
                    lumen: gC,
                }),
                cX = {
                    experiments: { loadingState: V.G.IDLE, experiments: {}, overwrittenExperiments: {} },
                    disclaimersDictionary: { loadingState: V.G.IDLE },
                    user: { account: { loadingState: V.G.IDLE, data: {} }, settings: { loadingState: V.G.IDLE } },
                    freeAccess: {},
                    forcedLogin: {},
                    wizard: {
                        modal: {},
                        introModal: {},
                        sessionV2: { loadingState: V.G.IDLE, savedLikedArtists: [], likedArtists: [], unlikedArtists: [] },
                        sessionV3: { loadingState: V.G.IDLE },
                    },
                    collection: {
                        albums: { pagesLoader: {}, upcomingAlbums: { loadingState: V.G.IDLE } },
                        playlists: {
                            playlistsLiked: { pagesLoader: {} },
                            playlistsCreated: { pagesLoader: {} },
                            activeTabIndex: lf.a.CREATED,
                            tabs: [lf.a.CREATED, lf.a.LIKED],
                        },
                        artists: { pagesLoader: {}, topArtists: { loadingState: V.G.IDLE, items: [] } },
                        landing: { loadingState: V.G.IDLE, tabs: { loadingState: V.G.IDLE } },
                        shelf: { recentlyPlayed: { loadingState: V.G.IDLE }, newEpisodes: { loadingState: V.G.IDLE }, liked: { loadingState: V.G.IDLE } },
                        nonMusicLiked: { loadingState: V.G.IDLE, items: [] },
                        dislikes: { artists: { loadingState: V.G.IDLE }, tracks: { loadingState: V.G.IDLE } },
                        kids: { albums: { pagesLoader: {} }, playlists: { pagesLoader: {} }, tracks: { pagesLoader: {} } },
                        shelfRecentlyPlayed: { pagesLoader: {} },
                        shelfLiked: { pagesLoader: {} },
                        clips: { loadingState: V.G.IDLE, clipsWillLike: { loadingState: V.G.IDLE } },
                        vibeRooms: { loadingState: V.G.IDLE },
                    },
                    main: {
                        entryPoint: { loadingState: V.G.IDLE },
                        specialHeaderLoadingState: V.G.IDLE,
                        landing: { loadingState: V.G.IDLE, tabs: { loadingState: V.G.IDLE } },
                    },
                    nonMusic: {
                        landing: { loadingState: V.G.IDLE, tabs: { loadingState: V.G.IDLE } },
                        albums: { loadingState: V.G.IDLE },
                        categoryPlaylistsSubpage: { loadingState: V.G.IDLE, pagesLoader: {} },
                    },
                    kids: {
                        landing: { loadingState: V.G.IDLE, tabs: { loadingState: V.G.IDLE } },
                        kidsEditorialPlaylistSubpage: { loadingState: V.G.IDLE, pagesLoader: {} },
                        kidsEditorialAlbumSubpage: { loadingState: V.G.IDLE, pagesLoader: {} },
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
                        selectedThumbId: sI.T.DEFAULT,
                    },
                    currentClipInfo: { clipLoadingState: V.G.IDLE, creditsLoadingState: V.G.IDLE, id: null, clip: null, credits: null, modal: {} },
                    currentTrackInfo: {
                        trackLoadingState: V.G.IDLE,
                        creditsLoadingState: V.G.IDLE,
                        descriptionLoadingState: V.G.IDLE,
                        id: null,
                        albumId: null,
                        isUGC: null,
                        fullTrack: null,
                        credits: null,
                        modal: {},
                    },
                    trackComplaint: { trackId: null, modal: {} },
                    trackLyrics: { loadingState: V.G.IDLE, lyrics: null, lyricId: null, externalLyricId: null, track: null, modal: {} },
                    album: {
                        loadingState: V.G.IDLE,
                        items: [],
                        meta: null,
                        otherAlbumVersions: [],
                        allTracksUnfinished: !1,
                        donations: { loadingState: V.G.IDLE, items: [] },
                        latestGenreAlbums: { loadingState: V.G.IDLE, items: [] },
                        otherArtistAlbums: { loadingState: V.G.IDLE, items: [] },
                        relatedContent: { loadingState: V.G.IDLE, items: [] },
                        similarEntities: {
                            id: 'similar-entities',
                            type: eL.t.COLLECTION_SIMILAR_ENTITIES,
                            loadingState: eI.IDLE,
                            isNotFound: !1,
                            hasSentAnalyticsOnLoaded: !1,
                            meta: {},
                        },
                        artistRecommendationsPromo: eh('artist_recommendations_promo'),
                    },
                    albumCPA: {},
                    artist: {
                        meta: null,
                        landing: { loadingState: V.G.IDLE, tabs: { loadingState: V.G.IDLE } },
                        fullTracksListSubpage: { loadingState: V.G.IDLE },
                        albumsSubpage: { pagesLoader: {} },
                        concertsSubpage: { loadingState: V.G.IDLE },
                        similarArtistsSubPage: { loadingState: V.G.IDLE },
                        familiarSubpage: { loadingState: V.G.IDLE },
                        clipsSubpage: { pagesLoader: {} },
                        commonSubPage: {},
                        offlineArtist: { loadingState: V.G.IDLE, trackIds: { loadingState: V.G.IDLE }, downloadedTracks: { loadingState: V.G.IDLE } },
                        infoLoadingState: { loadingState: V.G.IDLE },
                    },
                    library: { loadingState: V.G.IDLE, tracks: {}, artists: {}, playlists: {}, albums: {}, clips: {}, vibes: {} },
                    sonataState: {
                        contextId: null,
                        contextType: null,
                        entityMeta: null,
                        status: oy.MT.IDLE,
                        canMoveBackward: !1,
                        canMoveForward: !1,
                        canSpeed: !1,
                        canChangeRepeatMode: !0,
                        repeatMode: dq.pM.NONE,
                        quality: dJ.e.BALANCED,
                        canShuffle: !0,
                        shuffle: !1,
                        areCoresRegistered: !1,
                        isVHCoreRegistered: !1,
                        isCrossFadeEnabled: !0,
                    },
                    playlist: {
                        loadingState: V.G.IDLE,
                        meta: null,
                        items: [],
                        initialItems: [],
                        similarPlaylists: [],
                        filters: { loadingState: V.G.IDLE },
                        editorFeature: { shouldShowDuplicate: !1, shouldShowGenre: !1, shouldShowMajor: !1, colorMajorMap: {}, duplicate: {} },
                        search: { loadingState: V.G.IDLE, text: '' },
                        similarEntities: {
                            id: 'similar-entities',
                            type: eL.t.COLLECTION_SIMILAR_ENTITIES,
                            loadingState: eI.IDLE,
                            isNotFound: !1,
                            hasSentAnalyticsOnLoaded: !1,
                            meta: {},
                        },
                        artistRecommendationsPromo: eh('artist_recommendations_promo'),
                    },
                    slides: {
                        userSlidesLoadingState: V.G.IDLE,
                        artistSlidesLoadingState: V.G.IDLE,
                        podcastSlidesLoadingState: V.G.IDLE,
                        specialSlidesLoadingState: V.G.IDLE,
                        kidsSlidesLoadingState: V.G.IDLE,
                        userItems: [],
                        artistItems: [],
                        podcastItems: [],
                        specialItems: [],
                        kidsItems: [],
                        isMuted: !1,
                    },
                    vibe: { loadingState: V.G.IDLE, vibeResetLoadingState: V.G.IDLE, isApplying: !1 },
                    multivibe: {
                        invitationRoom: null,
                        duplicateRoomId: null,
                        createdRoomId: null,
                        errorName: null,
                        promoModal: {},
                        inviteModal: {},
                        disabledRoomInfoModal: {},
                        disabledRoomId: null,
                        loadingState: V.G.IDLE,
                    },
                    sharedVibe: { loadingState: V.G.IDLE },
                    search: {
                        searchCorrectedText: null,
                        loadingState: V.G.IDLE,
                        historyPage: { loadingState: V.G.IDLE, items: [] },
                        mixes: { loadingState: V.G.IDLE, items: [] },
                        landing: { loadingState: V.G.IDLE, tabs: { loadingState: V.G.IDLE } },
                        history: { loadingState: V.G.IDLE },
                        pagesLoader: {},
                    },
                    vibeSettings: { loadingState: V.G.IDLE, modal: {} },
                    pinsCollection: { loadingState: V.G.IDLE, index: {} },
                    landingBlockEntities: { loadingState: V.G.IDLE },
                    contextMenuTrackPlaylists: {},
                    contextMenuAddTracksToPlaylist: { playlistsLoadingState: { loadingState: V.G.IDLE }, tracksLoadingState: { loadingState: V.G.IDLE } },
                    createPlaylist: {},
                    location: {},
                    disclaimerModalState: { loadingState: V.G.IDLE },
                    trailer: {
                        loadingState: V.G.IDLE,
                        withAnimation: !0,
                        shouldAutoStartPlaying: !0,
                        modal: {},
                        sonataStatusBeforeTrailerStart: oy.MT.IDLE,
                        isManuallyPaused: !0,
                        state: { contextId: null, contextType: null, entityMeta: null, status: oy.MT.IDLE },
                    },
                    communication: { loadingState: V.G.IDLE },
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
                        artistAboutModal: { loadingState: V.G.IDLE, modal: {} },
                        bestRecommedationModal: {},
                    },
                    landing: { loadingState: V.G.IDLE, tabs: { loadingState: V.G.IDLE } },
                    landingSdkModel: { loadingState: V.G.IDLE, tabs: { loadingState: V.G.IDLE } },
                    fullscreenPlayer: { syncLyrics: { loadingState: V.G.IDLE }, playQueue: {} },
                    freePlayerAccess: {},
                    fullscreenVideoPlayer: {
                        modal: {},
                        ids: [],
                        loadingState: V.G.IDLE,
                        sonataStatusBeforeClipStart: oy.MT.IDLE,
                        withAnimation: !0,
                        state: { contextId: null, contextType: null, entityMeta: null, status: oy.MT.IDLE, canMoveBackward: !1, canMoveForward: !1 },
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
                        status: gk.c.IDLE,
                    },
                    offers: { music: { loadingState: V.G.IDLE } },
                    quality: { modal: {} },
                    releaseNotes: { modal: {} },
                    slam: { networkStatus: {} },
                    track: { loadingState: V.G.IDLE, withAnimation: !0 },
                    familyInvite: { info: { loadingState: V.G.IDLE }, acceptanceLoadingState: V.G.IDLE, modal: {}, step: sY._.INFO },
                    continueListen: {},
                    redAlert: { loadingState: V.G.IDLE },
                    shareIframe: { modal: {} },
                    paywall: { modal: {}, freemiumCollectionBarrier: !1 },
                    downloadMobileApp: { modal: {} },
                    advertBanners: {
                        banners: {
                            topAdvertBanner: { type: sb.h.EMPTY, noAds: !1, hasError: !1, isShowBanner: !0 },
                            sideAdvertBanner: { type: sb.h.EMPTY, noAds: !1, hasError: !1, isShowBanner: !0 },
                            brandedPlaylistBanner: { type: sb.h.EMPTY, noAds: !1, hasError: !1, isShowBanner: !0 },
                            brandedPlayerBanner: { type: sb.h.EMPTY, noAds: !1, hasError: !1, isShowBanner: !0, modal: {} },
                            brandedEntityAxeBanner: { type: sb.h.EMPTY, noAds: !1, hasError: !1, isShowBanner: !0 },
                        },
                    },
                    desktopPaywall: {},
                    concerts: {
                        loadingState: V.G.IDLE,
                        config: { loadingState: V.G.IDLE },
                        landing: { loadingState: V.G.IDLE, tabs: { loadingState: V.G.IDLE } },
                        locationSelection: { loadingState: V.G.IDLE, modal: {} },
                    },
                    concert: { loadingState: V.G.IDLE, landing: { loadingState: V.G.IDLE, tabs: { loadingState: V.G.IDLE } } },
                    wheel: { loadingState: V.G.IDLE, items: [] },
                    words: { loadingState: V.G.IDLE, bigCardLoadingState: { loadingState: V.G.IDLE }, bigCardFullscreen: {} },
                    lumen: { loadingState: V.G.IDLE, status: null, themes: null },
                },
                c$ = new Set([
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
            (0, K.eO)(!1);
            let cY = (e) => {
                    let { nonce: t, patchesRef: a } = e;
                    return (
                        (0, I.useServerInsertedHTML)(() => {
                            if (!(null == a ? void 0 : a.current)) return null;
                            let e = a.current.filter(
                                (e) =>
                                    !((e) => {
                                        if (!e.startsWith('/')) return !1;
                                        let t = e.indexOf('/', 1),
                                            a = e.slice(1, -1 === t ? void 0 : t);
                                        return c$.has(a);
                                    })(e.path),
                            );
                            return ((a.current = []), 0 === e.length)
                                ? null
                                : (0, S.jsx)('script', {
                                      dangerouslySetInnerHTML: {
                                          __html: '(window.__STATE_PATCHES__ = window.__STATE_PATCHES__ || []).push('
                                              .concat((0, T.Gr)(e), "); window.dispatchEvent(new Event('")
                                              .concat(f.s, "'));"),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                cJ = () => {
                    var e;
                    let t = null != (e = window.__STATE_PATCHES__) ? e : [];
                    return (delete window.__STATE_PATCHES__, t);
                },
                cq = (e) => {
                    let { children: t, nonce: a } = e,
                        i = (0, k.Y)(),
                        r = (0, N.N)(),
                        { store: l, patchesRef: n } = (0, C.m)({ createStore: () => cW.create(cX, i), getPendingPatchBatches: cJ, patchesUpdatedEventName: f.s });
                    return (
                        (0, A.d)(r.get(h.y$), () => l.slam.offlineMode),
                        (0, S.jsxs)(S.Fragment, { children: [(0, S.jsx)(cY, { nonce: a, patchesRef: n }), (0, S.jsx)(R.P.Provider, { value: l, children: t })] })
                    );
                };
        },
        76794: (e, t, a) => {
            var i;
            (a.d(t, { J: () => i }),
                (function (e) {
                    ((e.OWN = 'OWN'), (e.UGC = 'UGC'), (e.OWN_REPLACED_TO_UGC = 'OWN_REPLACED_TO_UGC'), (e.EXTERNAL = 'EXTERNAL'));
                })(i || (i = {})));
        },
        77560: (e, t, a) => {
            a.d(t, { p: () => l });
            var i = a(61691),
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
            a.d(t, { J: () => i });
            var i = (function (e) {
                return ((e.COLLECTION = 'collection'), (e.VIBE = 'vibe'), e);
            })({});
        },
        78460: (e, t, a) => {
            a.d(t, { I: () => l });
            var i = a(40753),
                r = a(90544);
            let l = a(83176).Z.props({ artists: i.gK.maybe(i.gK.array(r.P)) });
        },
        78686: (e, t, a) => {
            a.d(t, { t: () => r });
            var i = a(70565);
            let r = (e, t) => {
                let { isMobile: a, isOfflineModeEnabled: r } = t,
                    { isNonUserGenerated: l } = (0, i.I)(e.trackSource);
                return e.isAvailable && l && !a && !r;
            };
        },
        79993: (e, t, a) => {
            var i;
            (a.d(t, { U: () => i }),
                (function (e) {
                    ((e.UNKNOWN = 'unknown'), (e.MALE = 'male'), (e.FEMALE = 'female'));
                })(i || (i = {})));
        },
        80989: (e, t, a) => {
            a.d(t, { f: () => i });
            let i = (e) => String([...e].sort());
        },
        81423: (e, t, a) => {
            a.d(t, { B: () => r, d: () => i });
            let i = 20,
                r = 1;
        },
        82457: (e, t, a) => {
            a.d(t, { l: () => r });
            var i = a(7123);
            let r = (e, t) => ({ type: i.z4.Unloaded, meta: { id: e, albumId: t } });
        },
        83176: (e, t, a) => {
            a.d(t, { Z: () => l });
            var i = a(40753);
            let r = i.gK.model('TrackIdModel', { id: i.gK.union(i.gK.string, i.gK.number), albumId: i.gK.maybe(i.gK.number), timestamp: i.gK.maybe(i.gK.string) }),
                l = a(39339)
                    .$.props({ tracks: i.gK.maybe(i.gK.array(r)) })
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        83890: (e, t, a) => {
            a.d(t, { p: () => l });
            var i = a(40753),
                r = a(8203);
            let l = (e) => {
                let t = (0, r.m)(e);
                return (0, i.wg)(t);
            };
        },
        84403: (e, t, a) => {
            var i;
            (a.d(t, { o: () => i }),
                (function (e) {
                    ((e.ARTIST = 'artist'), (e.COMPOSER = 'composer'));
                })(i || (i = {})));
        },
        84985: (e, t, a) => {
            a.d(t, { u: () => i });
            var i = (function (e) {
                return ((e.FILE_TOO_LARGE = 'FILE_TOO_LARGE'), (e.TOO_MANY_FILES = 'TOO_MANY_FILES'), (e.UNKNOWN_ERROR = 'UNKNOWN_ERROR'), (e.SUCCESS = 'SUCCESS'), e);
            })({});
        },
        85585: (e, t, a) => {
            a.d(t, { u: () => i });
            var i = (function (e) {
                return ((e.SYNC_LYRICS = 'syncLyrics'), (e.PLAY_QUEUE = 'playQueue'), e);
            })({});
        },
        85587: (e, t, a) => {
            a.d(t, { Z: () => i, n: () => r });
            var i = (function (e) {
                    return ((e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                r = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        87128: (e, t, a) => {
            a.d(t, { h: () => i });
            var i = (function (e) {
                return ((e.DISCOGRAPHY = 'discography'), (e.ALBUMS = 'albums'), (e.COMPILATIONS = 'compilations'), e);
            })({});
        },
        90420: (e, t, a) => {
            a.d(t, { M1: () => i, N7: () => s, UM: () => r, q7: () => n, yx: () => l });
            let i = 'user:onyourwave',
                r = ['activity'],
                l = 'diversity:reshuffle',
                n = 'multivibe',
                s = 'user';
        },
        93512: (e, t, a) => {
            a.d(t, { K: () => r });
            var i = a(51231);
            let r = (e) => {
                var t;
                if (e) return { animationUri: e.animationUri, cover: (0, i.p)(e.cover), entityType: null == (t = e.entity) ? void 0 : t.type };
            };
        },
        97804: (e, t, a) => {
            var i;
            (a.d(t, { J: () => i }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(i || (i = {})));
        },
        98138: (e, t, a) => {
            a.d(t, { d: () => l });
            var i = a(40753),
                r = a(89625);
            let l = (e) => {
                let t = (0, r.G)(e);
                return (0, i.wg)(t);
            };
        },
        98953: (e, t, a) => {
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
            a.d(t, { j: () => i });
            var i = (function (e) {
                return ((e[(e.LIKE = 3)] = 'LIKE'), (e[(e.CHART = 1076)] = 'CHART'), e);
            })({});
        },
        99159: (e, t, a) => {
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
            a.d(t, { j: () => n });
            var i = a(40753),
                r = a(48109),
                l = a(12906);
            let n = (e) => {
                var t, a, n, s, o;
                e = e || {};
                let d = (0, l.m)(e.trailer);
                return (0, i.wg)({
                    isAvailable: null == (s = e.available) || s,
                    uid: e.uid,
                    uuid: null != (o = e.playlistUuid) ? o : '',
                    kind: e.kind,
                    title: e.title,
                    coverUri: (null == e || null == (t = e.cover) ? void 0 : t.uri) || (null == e || null == (n = e.cover) || null == (a = n.itemsUri) ? void 0 : a[0]),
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
    },
]);

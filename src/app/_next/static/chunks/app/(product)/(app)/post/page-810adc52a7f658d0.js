(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3069, 3341, 5722, 7933],
    {
        554: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => r });
            let r = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(t, ':').concat(i);
            };
        },
        3099: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'Chart_root__ODed_',
                position: 'Chart_position__7UNY9',
                position_disliked: 'Chart_position_disliked__HzjC7',
                position_disabled: 'Chart_position_disabled__poZzD',
                progress: 'Chart_progress__sGj4s',
                progress_up: 'Chart_progress_up__y083c',
                progress_same: 'Chart_progress_same__Cnbdb',
                progress_down: 'Chart_progress_down__lv_ae',
                progress_crown: 'Chart_progress_crown__o__Zm',
                progress_new: 'Chart_progress_new__7DobI',
                progress_disliked: 'Chart_progress_disliked__maVAk',
                progress_disabled: 'Chart_progress_disabled__JoFqG',
                positionShimmer: 'Chart_positionShimmer__6Abak',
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
            var r = i(42078);
            let n = (e) => ''.concat(r._.ARTIST_ITEM).concat(e);
        },
        6322: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => a });
            var r = i(88800),
                n = i(15077),
                s = i(33719);
            let a = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(s.k, {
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
        7947: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => b });
            var r,
                n = i(40753),
                s = i(7356),
                a = i(61691);
            !(function (e) {
                ((e.KIDS = 'kids'), (e.BOOKMATE = 'bookmate'));
            })(r || (r = {}));
            var l = i(79390),
                o = i(90544),
                c = i(62390),
                u = i(50633),
                d = i(85587),
                g = i(62697),
                m = i(23744),
                p = i(97335),
                _ = i(38514),
                v = i(88943),
                h = i(8413);
            let y = n.gK.model('AlbumActionButton', { text: n.gK.string, url: n.gK.string, color: n.gK.string }),
                b = n.gK
                    .compose(
                        n.gK.model({
                            id: n.gK.number,
                            title: n.gK.string,
                            artists: n.gK.maybe(n.gK.array(o.P)),
                            chart: n.gK.maybe(c.I),
                            type: n.gK.maybe(n.gK.enumeration(Object.values(a._))),
                            coverUri: n.gK.maybe(n.gK.string),
                            averageColor: n.gK.maybe(n.gK.string),
                            year: n.gK.maybe(n.gK.number),
                            version: n.gK.maybe(n.gK.string),
                            isAvailable: n.gK.optional(n.gK.boolean, !0),
                            availableForOptions: n.gK.maybe(n.gK.frozen()),
                            availableForPremiumUsers: n.gK.maybe(n.gK.boolean),
                            bookmateOptionRequired: n.gK.maybe(n.gK.boolean),
                            genre: n.gK.maybe(n.gK.string),
                            trackPosition: n.gK.maybe(n.gK.frozen()),
                            trackCount: n.gK.maybe(n.gK.number),
                            bestAlbumTracks: n.gK.maybe(n.gK.frozen()),
                            trailer: n.gK.maybe(m.a),
                            durationSec: n.gK.maybe(n.gK.number),
                            listeningFinished: n.gK.maybe(n.gK.boolean),
                            releaseDate: n.gK.maybe(n.gK.string),
                            actionButton: n.gK.maybe(y),
                        }),
                        p.t,
                        g.E,
                    )
                    .views((e) => {
                        let t = {
                            get artistNames() {
                                var i;
                                return null == (i = e.artists) ? void 0 : i.map((e) => e.name).join(', ');
                            },
                            get artistName() {
                                var l, o, c, g;
                                if (null == (o = e.artists) || null == (l = o[0]) ? void 0 : l.various) return;
                                return null == (g = e.artists) || null == (c = g[0]) ? void 0 : c.name;
                            },
                            get artistIds() {
                                var m;
                                return null == (m = e.artists) ? void 0 : m.map((e) => e.id);
                            },
                            get artistId() {
                                var p, y;
                                return null == (y = e.artists) || null == (p = y[0]) ? void 0 : p.id;
                            },
                            get url() {
                                let { href: t } = (0, _.L)(e.id);
                                return t;
                            },
                            get isLiked() {
                                if (!(0, n._n)(e)) return !1;
                                let { library: t } = (0, u.M)(e);
                                return null == t ? void 0 : t.isAlbumLiked(e.id);
                            },
                            get pinId() {
                                return (0, v.i)(e.id);
                            },
                            get seeds() {
                                return ['album:'.concat(e.id)];
                            },
                            get isAlbum() {
                                return e.type === a._.ALBUM || e.type === a._.SINGLE;
                            },
                            get isPodcast() {
                                return e.type === a._.PODCAST;
                            },
                            get isAudiobook() {
                                return e.type === a._.AUDIOBOOK;
                            },
                            get isFairyTale() {
                                return e.type === a._.FAIRY_TALE;
                            },
                            get isNonMusic() {
                                if (!(0, n._n)(e)) return !1;
                                return (0, h.a)(e.type);
                            },
                            get mainObjectType() {
                                if (t.isPodcast) return s.DomainObjectType.Podcast;
                                if (t.isAudiobook || t.isFairyTale) return s.DomainObjectType.Audiobook;
                                return s.DomainObjectType.Album;
                            },
                            get isPinned() {
                                if (!(0, n._n)(e)) return !1;
                                let { pinsCollection: t } = (0, u.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isLegalRejected() {
                                if (!(0, n._n)(e)) return !1;
                                return e.getIsLegalRejected(e.isAvailable);
                            },
                            get isUnsafeLegal() {
                                if (!(0, n._n)(e)) return !1;
                                return e.getIsUnsafeLegal(e.isAvailable);
                            },
                            get isAvailableOnlyForPlus() {
                                var b;
                                return !e.isAvailable && (e.availableForPremiumUsers || !!(null == (b = e.availableForOptions) ? void 0 : b.includes(r.BOOKMATE)));
                            },
                            get shouldShowBooksBadge() {
                                var A;
                                return !!(
                                    e.bookmateOptionRequired ||
                                    (!e.availableForPremiumUsers && (null == (A = e.availableForOptions) ? void 0 : A.includes(r.BOOKMATE)))
                                );
                            },
                            getDisclaimerEntityRef: (i) => ({ entityType: null != i ? i : t.isPodcast ? d.n.PODCAST : d.n.ALBUM, entityId: e.id }),
                        };
                        return t;
                    })
                    .actions((e) => ({
                        toggleLike: (0, n.L3)(function* () {
                            if (!(0, n._n)(e)) return;
                            let { library: t, user: i } = (0, u.M)(e);
                            if (i.isAuthorized) {
                                let r = yield t.toggleAlbumLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, n._n)(e) && r === l.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), r);
                            }
                        }),
                        togglePin: (0, n.L3)(function* () {
                            if (!(0, n._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, u.M)(e);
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
        8203: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => a });
            var r = i(89625),
                n = i(48109),
                s = i(57285);
            let a = function (e) {
                var t, i, a;
                let { mapArtists: l = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return {
                    // for PulseSync: BEGIN album id metadata fallback
                    id: Number(e.id),
                    // for PulseSync: END album id metadata fallback
                    title: e.title,
                    artists: l ? (null == (t = e.artists) ? void 0 : t.map(r.G)) : void 0,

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
                    actionButton: e.actionButton ? { text: (i = e.actionButton).text, url: null != (a = i.webUrl) ? a : '', color: i.color } : void 0,
                    trailer: (0, s.n)(e.trailer),
                    listeningFinished: !!e.listeningFinished,
                };
            };
        },
        8413: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => n });
            var r = i(61691);
            let n = (e) => e === r._.PODCAST || e === r._.AUDIOBOOK || e === r._.FAIRY_TALE;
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
        10079: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => Q });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                l = i(50987),
                o = i(7356),
                c = i(45149),
                u = i(67618),
                d = i(4638),
                g = i(17392),
                m = i(18593),
                p = i(61691),
                _ = i(29993),
                v = i(79070),
                h = i(29832),
                y = i(52300),
                b = i(7555),
                A = i(29504),
                T = i(60757),
                k = i(29008),
                C = i(92966),
                f = i(56651),
                x = i(13946),
                I = i(43443),
                E = i(5407),
                L = i(57934),
                O = i(84384),
                P = i(4795),
                N = i(87762),
                S = i(32414),
                j = i(78940),
                R = i(55693),
                K = i(39079),
                w = i(72288),
                D = i(52726),
                M = i(86298),
                U = i(81877),
                B = i(90224),
                F = i(49738),
                z = i(91292),
                W = i(56862),
                G = i(16704),
                H = i(56446),
                V = i(36207),
                Y = i(41918);
            let $ = { mainAxis: -26, alignmentAxis: -16 },
                q = { isEnabled: !0, width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' };
            var X = i(95756),
                Z = i(28304),
                J = i.n(Z);
            let Q = (0, s.PA)((e) => {
                let {
                        className: t,
                        children: i,
                        album: s,
                        contentLinesCount: Z,
                        withLikesCount: Q,
                        withChart: ee,
                        withAddition: et = !0,
                        withArtistName: ei = !0,
                        releaseDateFormatter: er = S.s,
                    } = e,
                    en = (0, c.D)(),
                    {
                        user: es,
                        trailer: ea,
                        settings: { isMobile: el },
                        albumCPA: { isPlusCPAEnabled: eo },
                        paywall: { modal: ec },
                    } = (0, w.g)(),
                    { from: eu, utmLink: ed } = (0, O.f)({ contextId: s.id, contextType: m.K.Album, utmForPageIds: s.artistIds }),
                    { formatMessage: eg, formatDate: em } = (0, l.A)(),
                    { sendLikeSearchFeedback: ep, sendNavigateSearchFeedback: e_, sendPlaySearchFeedback: ev } = (0, R.z)(),
                    [eh, ey] = (0, a.useState)(!1),
                    [eb, eA] = (0, a.useState)(!1),
                    [eT, ek] = (0, a.useState)(!1),
                    eC = (0, u.S)(),
                    ef = (0, d.g)(),
                    ex = (0, C.K)(s),
                    eI = (0, f.A)(s),
                    eE = (0, j.Z)(s.url),
                    [eL, eO] = (0, a.useState)(!1),
                    eP = (0, L.F)(),
                    [eN, eS] = (0, a.useState)(!1),
                    ej = (0, E.P)(),
                    { pageAlbumId: eR } = (0, N.T)(),
                    eK = eo({ pageAlbumId: eR, albumId: s.id, isNonMusic: s.isNonMusic }),
                    ew = (0, P.N)(),
                    eD = s.isAvailableOnlyForPlus && !s.isUnsafeLegal && !s.isLegalRejected,
                    eM = eD && !el,
                    eU = s.isAvailable || eM || s.isAudiobook,
                    eB = (0, _.c)((e) => {
                        if ((e.stopPropagation(), ej())) return void e.preventDefault();
                        (ea.openAlbumTrailer(s.id), eP(o.DomainObjectType.Album, String(s.id)));
                    }),
                    eF = s.type === p._.SINGLE ? eg({ id: 'entity-names.single' }) : void 0,
                    ez = s.releaseDate ? em(s.releaseDate, er()) : void 0,
                    eW = ((e) => {
                        let t = e.filter((e) => !!e).join(' \xb7 ');
                        return 0 === t.length ? null : t;
                    })([null != ez ? ez : s.year, eF]),
                    eG = (0, k.r)(s.type),
                    eH = (0, a.useMemo)(() => {
                        var e;
                        let t = s.isLiked ? eg({ id: 'entity-names.has-your-like' }) : '';
                        return ''
                            .concat(eG, ' ')
                            .concat(s.title, ' ')
                            .concat(null != (e = s.version) ? e : '', ' ')
                            .concat(t);
                    }, [eG, eg, s.title, s.isLiked, s.version]),
                    { isPlaying: eV, togglePlay: eY } = (0, K.D)({
                        playContextParams: { contextData: { type: m.K.Album, meta: { id: s.id }, from: eu, utmLink: ed }, loadContextMeta: !0 },
                    }),
                    e$ = (0, T.c)({ album: s, callback: eE }),
                    eq = (0, T.c)({ album: s, callback: eY }),
                    eX = (0, _.c)((e) => {
                        (eC({ to: o.AppScreen.AlbumScreen }), null == e_ || e_(), e$(e));
                    }),
                    eZ = (0, _.c)(() => {
                        if (!ej()) {
                            if (ew) return void ec.open();
                            (eb || eV || (eA(!0), null == ev || ev()), eq(), eV || ef());
                        }
                    }),
                    eJ = (0, _.c)(() => {
                        (eh || s.isLiked || (ey(!0), null == ep || ep()), ex());
                    }),
                    eQ = (0, _.c)((e) => {
                        (ek(e), eO(e));
                    }),
                    e0 = (0, a.useMemo)(() => {
                        var e;
                        return (0, r.jsxs)(A.HL, {
                            className: (0, n.$)(J().title, { [J().title_withVersion]: s.version, [J().title_withChart]: ee }),
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 2,
                            'aria-hidden': !0,
                            'data-test-id': g.Kq.album.ALBUM_TITLE,
                            children: [
                                (0, r.jsx)(z.N, {
                                    'aria-label': ''.concat(s.title, ' ').concat(null != (e = s.version) ? e : ''),
                                    className: J().titleLink,
                                    href: s.url,
                                    tabIndex: -1,
                                    onClick: eX,
                                    'data-test-id': g.Kq.album.ALBUM_TITLE_LINK,
                                    children: s.title,
                                }),
                                s.version &&
                                    (0, r.jsx)(A.HL, {
                                        className: J().version,
                                        variant: 'span',
                                        'data-test-id': g.Kq.album.ALBUM_VERSION,
                                        children: ' '.concat(s.version),
                                    }),
                            ],
                        });
                    }, [s.title, s.url, s.version, eX, ee]),
                    e9 = (0, a.useMemo)(() => {
                        var e;
                        return (0, r.jsx)(z.N, {
                            className: J().srTitleLink,
                            href: s.url,
                            onClick: eX,
                            children: ''.concat(s.title, ' ').concat(null != (e = s.version) ? e : ''),
                        });
                    }, [s.title, s.url, s.version, eX]),
                    e8 = (0, a.useMemo)(() => {
                        var e;
                        if (null == s || null == (e = s.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                V.n,
                                {
                                    children: (0, r.jsx)(
                                        H.k,
                                        { className: (0, n.$)(J().trailerButton, J().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eB },
                                        s.getKey('TrailerButton'),
                                    ),
                                },
                                s.getKey('AlbumCardTrailerTooltip'),
                            );
                    }, [s, eB]),
                    e4 = (0, a.useMemo)(
                        () =>
                            (0, r.jsx)(
                                X.x,
                                {
                                    album: s,
                                    onOpenChange: eQ,
                                    open: eT,
                                    className: (0, n.$)(J().menuButton, J().control),
                                    icon: (0, r.jsx)(y.I, { size: 'xxs', variant: 'more' }),
                                    size: 's',
                                    variant: Y.z.CARD,
                                    'data-test-id': g.Kq.album.ALBUM_CONTEXT_MENU_BUTTON,
                                },
                                s.getKey('AlbumContextMenu'),
                            ),
                        [s, eQ, eT],
                    ),
                    e1 = (0, a.useCallback)(
                        () =>
                            (0, r.jsx)(
                                G.D,
                                {
                                    className: (0, n.$)(J().playButton, J().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                    onClick: eZ,
                                    isPlaying: eV,
                                    disabled: eM,
                                },
                                s.getKey('PlayButton'),
                            ),
                        [eM, s, eV, eZ],
                    ),
                    e7 = (0, a.useMemo)(
                        () =>
                            eM
                                ? (0, r.jsx)(D.S, {
                                      className: J().buyPlusPopover,
                                      buttonText: eg({ id: 'interface-actions.more-details' }),
                                      isNested: !0,
                                      placement: 'top-start',
                                      isOpened: eN,
                                      onOpenChange: eS,
                                      textVariant: 'album',
                                      albumTextVariant: s.type,
                                      arrowProps: q,
                                      offsetOptions: $,
                                      renderChildren: e1,
                                  })
                                : e1(),
                        [eM, eN, eS, eg, e1, s.type],
                    ),
                    e5 = (0, v.L)(() => {
                        if (eM) return;
                        let e = !eK && !es.isAuthorized;
                        return (0, r.jsx)(
                            F.c,
                            {
                                className: (0, n.$)(J().likeButton, J().control),
                                isLiked: s.isLiked,
                                onClick: eJ,
                                variant: 'default',
                                size: 's',
                                iconSize: 'xxs',
                                disabled: e,
                            },
                            s.getKey('LikeButton'),
                        );
                    }),
                    e3 = (0, a.useMemo)(() => {
                        if (!eM)
                            return (0, r.jsx)(
                                W.O,
                                { onClick: eI, isPinned: s.isPinned, className: (0, n.$)(J().pinButton, J().control), withRipple: !1, isDisabled: eM },
                                s.getKey('PinButton'),
                            );
                    }, [s, eM, eI]),
                    e6 = (0, a.useMemo)(() => {
                        if (s.isAvailable || eM)
                            return (0, r.jsx)(h.hg, {
                                isVisible: eT || eL || eN,
                                className: J().controls,
                                playControl: e7,
                                likeControl: e5,
                                menuControl: e4,
                                pinControl: e3,
                                trailerControl: e8,
                            });
                    }, [s, eT, eL, e4, e8, eN, e7, e5, e3, eM]),
                    e2 = (0, a.useMemo)(
                        () =>
                            (0, r.jsx)(b.t, {
                                className: J().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': g.Kq.album.ALBUM_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: J().coverBlock,
                                    onClick: eX,
                                    children: [
                                        (0, r.jsx)(U.B, {
                                            className: J().image,
                                            src: s.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eH,
                                            withAvatarReplace: !0,
                                            isAvailable: eU,
                                            'aria-hidden': !0,
                                        }),
                                        eD && (0, r.jsx)(y.I, { variant: 'plusBadge', className: J().plusBadge }),
                                        e6,
                                    ],
                                }),
                            }),
                        [eX, s.coverUri, eU, eH, e6, eD],
                    );
                return (0, r.jsxs)(h.MN, {
                    ref: en,
                    className: (0, n.$)(J().root, { [J().root_withChart]: ee }, t),
                    'aria-label': eH,
                    explicitMarkComponent:
                        s.explicitDisclaimer &&
                        (0, r.jsx)(
                            B.N,
                            { className: J().explicitMark, getDescriptionTexts: s.getDescriptionTexts, variant: s.explicitDisclaimer },
                            s.getKey('AlbumCardExplicitMarkIcon'),
                        ),
                    title: e0,
                    srTitle: e9,
                    contentLinesCount: Z,
                    view: e2,
                    description:
                        ei &&
                        (0, r.jsx)(
                            x.i,
                            { className: J().artists, artists: s.artists, lineClamp: 1, linkClassName: J().artistLink, captionSize: 's' },
                            s.getKey('description'),
                        ),
                    chart:
                        ee &&
                        s.chart &&
                        (0, r.jsx)(I.t, { withIcon: !0, className: J().chart, position: s.chart.position, progress: s.chart.progress }, s.getKey('chart')),
                    'data-test-id': g.Kq.album.ALBUM_ITEM,
                    children: [
                        et &&
                            eW &&
                            (0, r.jsx)(A.HL, { className: J().addition, variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 1, children: eW }),
                        Q &&
                            !!s.actualLikesCount &&
                            (0, r.jsx)(M.x, {
                                className: J().likeTextButton,
                                ariaLabel: eg({ id: 'entity-names.likes-counter' }, { counter: s.actualLikesCount }),
                                likesCount: s.actualLikesCount,
                                isLiked: s.isLiked,
                                handleLikeClick: ex,
                            }),
                        i,
                    ],
                });
            });
        },
        12906: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => s });
            var r = i(40753),
                n = i(57285);
            let s = (e) => {
                let t = (0, n.n)(e);
                return (0, r.wg)(t);
            };
        },
        13607: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { _: () => r }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(r || (r = {})));
        },
        14567: (e, t) => {
            (e.exports = function (e, t, r, n) {
                return JSON.stringify(e, i(t, n), r);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    r = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + r.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (n, s) {
                        if (i.length > 0) {
                            var a = i.indexOf(this);
                            (~a ? i.splice(a + 1) : i.push(this), ~a ? r.splice(a, 1 / 0, n) : r.push(n), ~i.indexOf(s) && (s = t.call(this, n, s)));
                        } else i.push(s);
                        return null == e ? s : e.call(this, n, s);
                    }
                );
            }
        },
        15816: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => g });
            var r = i(53548),
                n = i(32384),
                s = i(92009),
                a = i(90796),
                l = i(6890),
                o = i(62939),
                c = i(19025),
                u = i(58096),
                d = i(84429);
            let g = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(a.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: s } = (0, u.j)(),
                    g = (0, r.useContext)(o.k)?.session,
                    { current: m } = (0, r.useRef)(Symbol()),
                    p = !!i,
                    _ = (r) => {
                        if (!e || !g || !i?.pageId || void 0 === t || !p) return !1;
                        let a = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(s ?? l.Ve),
                        };
                        return (r ? g.open(m, () => (0, n.Fn)(e, a)) : g.close(m, () => (0, n.PO)(e, a)), !0);
                    },
                    [v, h] = (0, r.useState)(() => ({ session: g, send: _, opened: !1 })),
                    y = v;
                (v.session !== g && h((y = { session: g, send: _, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        p && void 0 !== t && (y.send = _);
                    }, [y, t, p, _]));
                let b = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        b(y, !0),
                        () => {
                            (y.opened && b(y, !1), y.session?.release(m));
                        }
                    ),
                    [m, y, b],
                ),
                    (0, r.useEffect)(() => {
                        b(y, !0);
                    }, [y, t, p, b]));
            });
        },
        16818: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => o });
            var r = i(53647),
                n = i(4086),
                s = i(41928),
                a = i(65523),
                l = i(57448);
            let o = () => {
                let e = (0, s.N)(),
                    t = e.get(n.oo),
                    i = e.get(n.QG),
                    o = e.get(n.uM),
                    c = e.get(n.ff),
                    u = e.get(n.V4),
                    d = e.get(n.P0),
                    g = (0, l.f)(),
                    m = (0, a.U)(),
                    p = (0, s.N)().get(n.TK),
                    _ = e.get(n.ni),
                    v = e.get(n.RD),
                    h = new r.si(),
                    y = new r.fW();
                return {
                    ...g,
                    acqOffers: o,
                    disclaimerDictionary: c,
                    logger: m,
                    modelActionsLogger: p,
                    localStorage: h,
                    sessionStorage: y,
                    containerStorage: t,
                    authorization: i,
                    config: u,
                    clientSafeConfig: d,
                    landingSdk: _,
                    tagSandbox: v,
                };
            };
        },
        17017: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Z: () => r }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(r || (r = {})));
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
            var r = i(42078);
            let n = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(r._.PLAYLIST_ITEM).concat(t, '_').concat(i);
            };
        },
        19840: (e, t, i) => {
            'use strict';
            (i.d(t, { G: () => n }), i(46606));
            var r = i(91136);
            class n extends r.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, n.prototype));
                }
            }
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
                s = i(84961),
                a = i(53548),
                l = i(50987),
                o = i(7356),
                c = i(45149),
                u = i(67618),
                d = i(4638),
                g = i(17392),
                m = i(18593),
                p = i(29993),
                _ = i(79070),
                v = i(29832),
                h = i(52300),
                y = i(7555),
                b = i(29504),
                A = i(91959),
                T = i(64207),
                k = i(77455),
                C = i(5407),
                f = i(57934),
                x = i(84384),
                I = i(4795),
                E = i(78940),
                L = i(55693),
                O = i(39079),
                P = i(72288),
                N = i(81877),
                S = i(49738),
                j = i(91292),
                R = i(56862),
                K = i(16704),
                w = i(56446),
                D = i(36207),
                M = i(43161),
                U = i(93434),
                B = i.n(U);
            let F = (0, s.PA)((e) => {
                let { artist: t, className: i, children: s, contentLinesCount: U, topTitleElement: F, bottomTitleElement: z } = e,
                    W = (0, c.D)(),
                    {
                        trailer: G,
                        user: H,
                        paywall: { modal: V },
                    } = (0, P.g)(),
                    { from: Y, utmLink: $ } = (0, x.f)({ contextId: t.id, contextType: m.K.Artist }),
                    { formatMessage: q } = (0, l.A)(),
                    [X, Z] = (0, a.useState)(!1),
                    [J, Q] = (0, a.useState)(!1),
                    [ee, et] = (0, a.useState)(!1),
                    { sendLikeSearchFeedback: ei, sendNavigateSearchFeedback: er, sendPlaySearchFeedback: en } = (0, L.z)(),
                    es = (0, u.S)(),
                    ea = (0, d.g)(),
                    el = (0, T.K)(t),
                    eo = (0, k.A)(t),
                    { id: ec, name: eu, coverUri: ed, isLiked: eg } = t,
                    em = (0, E.Z)(t.url),
                    [ep, e_] = (0, a.useState)(!1),
                    ev = (0, f.F)(),
                    eh = (0, C.P)(),
                    ey = (0, p.c)((e) => {
                        if ((e.stopPropagation(), eh())) return void e.preventDefault();
                        (G.openArtistTrailer(t.id), ev(o.DomainObjectType.Artist, t.id));
                    }),
                    eb = (0, a.useMemo)(() => {
                        let e = q({ id: 'entity-names.artist-name' }, { artistName: eu }),
                            t = eg ? q({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [eu, eg, q]),
                    { isPlaying: eA, togglePlay: eT } = (0, O.D)({
                        playContextParams: { contextData: { type: m.K.Artist, meta: { id: Number(ec) }, from: Y, utmLink: $ }, loadContextMeta: !0 },
                    }),
                    ek = (0, A.S)({ artist: t, callback: em }),
                    eC = (0, A.S)({ artist: t, callback: eT }),
                    ef = (0, p.c)((e) => {
                        (null == er || er(), es({ to: o.AppScreen.ArtistScreen }), ek(e));
                    }),
                    ex = (0, I.N)(),
                    eI = (0, p.c)(() => {
                        if (!eh()) {
                            if (ex) return void V.open();
                            (X || eA || (Z(!0), null == en || en()), eC(), eA || ea());
                        }
                    }),
                    eE = (0, p.c)(() => {
                        (J || eg || (Q(!0), null == ei || ei()), el());
                    }),
                    eL = (0, p.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eO = (0, p.c)((e) => {
                        (et(e), e_(e));
                    }),
                    eP = (0, a.useMemo)(
                        () =>
                            (0, r.jsx)(
                                M.g,
                                {
                                    artist: t,
                                    onOpenChange: eO,
                                    open: ee,
                                    onClick: eL,
                                    className: (0, n.$)(B().menuButton, B().control),
                                    size: 's',
                                    icon: (0, r.jsx)(h.I, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': g.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                t.getKey('ArtistContextMenu'),
                            ),
                        [t, eL, eO, ee],
                    ),
                    eN = (0, a.useMemo)(() => {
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
                                        onClick: ey,
                                    }),
                                },
                                t.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [t, ey]),
                    eS = (0, a.useMemo)(
                        () =>
                            (0, r.jsx)(
                                R.O,
                                { onClick: eo, isPinned: t.isPinned, className: (0, n.$)(B().pinButton, B().control), withRipple: !1 },
                                t.getKey('PinButton'),
                            ),
                        [t, eo],
                    ),
                    ej = (0, _.L)(() => {
                        if (t.isAvailable)
                            return (0, r.jsx)(
                                v.hg,
                                {
                                    isVisible: ee || ep,
                                    className: B().controls,
                                    radius: 'round',
                                    playControl: (0, r.jsx)(
                                        K.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, n.$)(B().playButton, B().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: eI,
                                            isPlaying: eA,
                                            disabled: !t.isAvailableForPlaying,
                                        },
                                        t.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, r.jsx)(
                                        S.c,
                                        {
                                            className: (0, n.$)(B().likeButton, B().control),
                                            isLiked: eg,
                                            onClick: eE,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !H.isAuthorized,
                                        },
                                        t.getKey('LikeButton'),
                                    ),
                                    menuControl: eP,
                                    pinControl: eS,
                                    trailerControl: eN,
                                },
                                t.getKey('ArtistCardControls'),
                            );
                    }),
                    eR = (0, a.useMemo)(
                        () =>
                            (0, r.jsx)(y.t, {
                                className: B().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': g.Kq.artist.ARTIST_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: B().coverBlock,
                                    onClick: ef,
                                    children: [
                                        (0, r.jsx)(N.B, {
                                            className: B().image,
                                            src: ed,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eb,
                                            withAvatarReplace: !0,
                                            isAvailable: t.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        ej,
                                    ],
                                }),
                            }),
                        [ef, ed, eb, t.isAvailable, ej],
                    );
                return (0, r.jsx)(v.MN, {
                    ref: W,
                    className: (0, n.$)(B().root, i),
                    textPosition: 'center',
                    'aria-label': eb,
                    title: (0, r.jsxs)(r.Fragment, {
                        children: [
                            F,
                            (0, r.jsx)(b.HL, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, r.jsx)(j.N, {
                                    className: B().titleLink,
                                    href: t.url,
                                    tabIndex: -1,
                                    'aria-label': eb,
                                    onClick: ef,
                                    'data-test-id': g.Kq.artist.ARTIST_TITLE,
                                    children: eu,
                                }),
                            }),
                            z,
                        ],
                    }),
                    srTitle: (0, r.jsx)(j.N, { className: B().srTitleLink, href: t.url, onClick: ef, children: eb }),
                    contentLinesCount: U,
                    view: eR,
                    'data-test-id': g.Kq.artist.ARTIST_ITEM,
                    children: s,
                });
            });
        },
        23744: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => l });
            var r = i(40753),
                n = i(50633);
            let s = ['Safari', 'MobileSafari'],
                a = ['iOS', 'MacOS'],
                l = r.gK.model('DomainTrailerEntity', { available: r.gK.boolean }).views((e) => ({
                    get isAvailable() {
                        if (!(0, r._n)(e)) return !1;
                        let { settings: t } = (0, n.M)(e);
                        if (
                            !(null == t ? void 0 : t.browserInfo) ||
                            ((e) => {
                                let t = e.version ? Number(e.version.split('.')[0]) : void 0;
                                return !!(e.name && s.includes(e.name) && e.OSFamily && a.includes(e.OSFamily) && t && t < 18);
                            })(t.browserInfo)
                        )
                            return !1;
                        return e.available;
                    },
                }));
        },
        23877: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Q: () => n, c: () => r }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(r || (r = {})));
            let n = { [r.ERROR]: 'error', [r.WARNING]: 'warn', [r.INFO]: 'info', [r.DEBUG]: 'debug', [r.TRACE]: 'trace' };
        },
        24460: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => g });
            var r = i(88800),
                n = i(96706),
                s = i(53548),
                a = i(50987),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                u = i(66943),
                d = i(6322);
            let g = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: g } = (0, a.A)(),
                    [m, p] = (0, s.useState)(!1);
                return (0, s.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (m) return;
                    let s = { ...(0, n.HO)(e), url: e.url, isPinned: !e.isPinned };
                    p(!0);
                    let a = await e.togglePin();
                    (p(!1),
                        a
                            ? i((0, r.jsx)(d.l, { playlist: s }), { containerId: l.u.INFO })
                            : i((0, r.jsx)(u.h, { error: g({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [t.isAuthorized, m, e, i, g]);
            };
        },
        25190: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 47433));
        },
        25883: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => l });
            var r = i(88800),
                n = i(84961),
                s = i(33719),
                a = i(5048);
            let l = (0, n.PA)((e) => {
                let { album: t, closeToast: i } = e,
                    n = (0, a.b)(t.type);
                return (0, r.jsx)(s.k, {
                    closeToast: i,
                    entityVariant: n,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            });
        },
        27169: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Q: () => r }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(r || (r = {})));
        },
        28304: (e) => {
            e.exports = {
                controls: 'AlbumCard_controls__yuO40',
                cover: 'AlbumCard_cover__zXmdl',
                root: 'AlbumCard_root__vP6k4',
                srTitleLink: 'AlbumCard_srTitleLink__TxBNz',
                root_withChart: 'AlbumCard_root_withChart__J2SZv',
                artists: 'AlbumCard_artists__phKco',
                likeTextButton: 'AlbumCard_likeTextButton__2AQd9',
                coverBlock: 'AlbumCard_coverBlock__94ZzY',
                image: 'AlbumCard_image__Mm55s',
                titleLink: 'AlbumCard_titleLink__u_WLG',
                title: 'AlbumCard_title__8YvhT',
                title_withVersion: 'AlbumCard_title_withVersion__NClAp',
                title_withChart: 'AlbumCard_title_withChart__PVOiJ',
                chart: 'AlbumCard_chart__gASdj',
                version: 'AlbumCard_version__h2aJz',
                artistLink: 'AlbumCard_artistLink__uPR_2',
                playButton: 'AlbumCard_playButton__mYK9R',
                likeButton: 'AlbumCard_likeButton__9B9C0',
                menuButton: 'AlbumCard_menuButton__pxkA6',
                pinButton: 'AlbumCard_pinButton__Mdi_E',
                trailerButton: 'AlbumCard_trailerButton__typHh',
                control: 'AlbumCard_control__qx7Xh',
                plusBadge: 'AlbumCard_plusBadge__i0FkP',
                buyPlusPopover: 'AlbumCard_buyPlusPopover__Kb79C',
            };
        },
        29008: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => a, r: () => l });
            var r = i(53548),
                n = i(50987),
                s = i(61691),
                a = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let l = (e, t) => {
                let { formatMessage: i } = (0, n.A)();
                return (0, r.useMemo)(() => {
                    switch (e) {
                        case s._.SINGLE:
                            return i({ id: 'entity-names.single' });
                        case s._.PODCAST:
                            return i({ id: 'entity-names.podcast' });
                        case s._.AUDIOBOOK:
                            if ('pin' === t) return i({ id: 'entity-names.book' });
                            return i({ id: 'entity-names.audio' });
                        case s._.FAIRY_TALE:
                            return i({ id: 'entity-names.fairy-tale' });
                        default:
                            return i({ id: 'entity-names.album' });
                    }
                }, [e, i, t]);
            };
        },
        30832: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => a });
            var r = i(88800),
                n = i(15077),
                s = i(42729);
            let a = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(s.O, {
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
        32414: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => r });
            let r = () => ({ year: 'numeric', month: 'long', day: 'numeric' });
        },
        34407: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => r });
            let r = 100;
        },
        34961: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => v, s: () => h });
            var r = i(88800),
                n = i(84961),
                s = i(58390),
                a = i(53548),
                l = i(35412),
                o = i(39499),
                c = i(89108),
                u = i(70003),
                d = i(72288),
                g = i(16818);
            (0, n.eO)(!1);
            let m = (0, a.createContext)(null),
                p = (e) => {
                    let { children: t, store: i, storeKey: n } = e,
                        s = (0, a.useMemo)(() => ({ store: i, storeKey: n }), [i, n]);
                    return (0, r.jsx)(m.Provider, { value: s, children: t });
                },
                _ = (e) => {
                    let { nonce: t, patchKey: i, patchesRef: n } = e;
                    return (
                        (0, s.useServerInsertedHTML)(() => {
                            let e = n.current;
                            return ((n.current = []), 0 === e.length)
                                ? null
                                : (0, r.jsx)('script', {
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, l.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(c.O, "'));\n    "))(i, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                v = (e) => {
                    let { createStore: t, patchKey: i } = e,
                        n = () => {
                            var e, t;
                            let r = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[i]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[i], r);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: s, nonce: a } = e,
                                l = (0, g.Y)(),
                                o = (0, d.g)(),
                                { store: m, patchesRef: v } = (0, u.m)({
                                    createStore: () => t({ ...l, rootStore: o }),
                                    getPendingPatchBatches: n,
                                    patchesUpdatedEventName: c.O,
                                });
                            return (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)(_, { nonce: a, patchKey: i, patchesRef: v }), (0, r.jsx)(p, { store: m, storeKey: i, children: s })],
                            });
                        },
                    };
                };
            function h(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    i = (0, a.useContext)(m);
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
            i.d(t, { $: () => h });
            var r = i(40753),
                n = i(89916),
                s = i(60385),
                a = i(79390),
                l = i(50633),
                o = i(27506),
                c = i(67174),
                u = i(23744),
                d = i(97335),
                g = i(67318),
                m = i(34407),
                p = i(554),
                _ = i(18243),
                v = i(99007);
            let h = r.gK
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
                        return e.kind === v.j.LIKE || e.kind === v.j.CHART || e.generatedPlaylistType;
                    },
                    get isFavouritePlaylist() {
                        return e.kind === v.j.LIKE;
                    },
                    get isPublic() {
                        return e.visibility === s.L.PUBLIC;
                    },
                    get isLiked() {
                        if (!(0, r._n)(e)) return !1;
                        let { library: t } = (0, l.M)(e);
                        return t.isPlaylistLiked((0, p.m)(e));
                    },
                    get pinId() {
                        return (0, _.f)(e);
                    },
                    get id() {
                        return (0, p.m)(e);
                    },
                    get isPinned() {
                        if (!(0, r._n)(e)) return !1;
                        let { pinsCollection: t } = (0, l.M)(e);
                        return t.isPinned(this.pinId);
                    },
                    get isOwnPlaylist() {
                        let { user: t } = (0, l.M)(e);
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
                        let { library: t, user: i } = (0, l.M)(e);
                        if (i.isAuthorized) {
                            let n = yield t.togglePlaylistLike({ userId: i.account.data.uid, entityId: e.id, ownerId: e.uid, kindId: e.kind });
                            return ((0, r._n)(e) && n === a.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), n);
                        }
                    }),
                    togglePin: (0, r.L3)(function* () {
                        if (!(0, r._n)(e)) return;
                        let { pinsCollection: t, user: i } = (0, l.M)(e);
                        if (i.isAuthorized) return yield t.togglePlaylistPin({ uid: e.uid, kind: e.kind }, e.pinId);
                    }),
                    changePlaylist: (0, r.L3)(function* (t) {
                        if (!(0, r._n)(e)) return g.Y.ERROR;
                        let { usersResource: i, modelActionsLogger: s } = (0, r._$)(e);
                        try {
                            var a, l;
                            let // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            n = yield i.changePlaylistRelative({ userId: e.uid, diff: t, revision: null != (a = e.revision) ? a : 0, playlistKind: e.kind })
                            // for PulseSync: END preserve playlist revision and availability after edits
                            ;
                            // for PulseSync: BEGIN keep playlist track counts for append-to-end insertion
                            Number.isSafeInteger(n.trackCount) && n.trackCount >= 0 && (e.tracksCount = n.trackCount);
                            // for PulseSync: END keep playlist track counts for append-to-end insertion
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            return ((e.revision = n.revision), (e.isAvailable = null == (l = n.available) || l), g.Y.OK);
                            // for PulseSync: END preserve playlist revision and availability after edits

                        } catch (e) {
                            if ((s.error(e), e && 'object' == typeof e && 'statusCode' in e && e.statusCode === n.X1.PRECONDITION_FAILED)) return g.Y.RELOAD;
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
                        let { pinsCollection: t } = (0, l.M)(e),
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
                            { user: a } = (0, l.M)(e),
                            c = e.visibility,
                            u = e.isPublic ? s.L.PRIVATE : s.L.PUBLIC;
                        t && (u = t);
                        try {
                            return (
                                (e.visibility = u),
                                e.isOwnFavouritePlaylist
                                    ? yield a.setSettings({ userMusicVisibility: u })
                                    : yield i.togglePlaylistVisibility({ visibility: u, userId: e.uid, playlistKind: e.kind }),
                                o.F.OK
                            );
                        } catch (e) {
                            n.error(e);
                        }
                        return ((e.visibility = c), o.F.ERROR);
                    }),
                    getKey: (t) => ''.concat(t, '_').concat(e.id),

                    // for PulseSync: BEGIN playlist model download-to-file action
                    downloadToFile: (0, r.L3)(function* () {
                        if (!(0, r._n)(e)) return;
                        let { usersResource: resource, modelActionsLogger: logger } = (0, r._$)(e);
                        try {
                            let { tracks = [] } = yield resource.getPlaylistWithTracksIds({
                                    userId: String(e.uid),
                                    playlistKind: e.kind,
                                    resumeStream: !1,
                                }),
                                trackIds = tracks
                                    .map((track) => (null == track?.id ? null : track.albumId ? ''.concat(track.id, ':').concat(track.albumId) : String(track.id)))
                                    .filter(Boolean);
                            trackIds.length && window.musicDesktop?.pulsesync.downloads.tracks?.(trackIds, 'playlist', e.title || '');
                        } catch (error) {
                            logger.error(error);
                        }
                    }),
                    // for PulseSync: END playlist model download-to-file action
                }));
        },
        41911: (e, t, i) => {
            'use strict';
            // for PulseSync: BEGIN import the download icon for playlist menu actions

            var pulseSyncPlaylistDownloadIcons = i(52300);
            // for PulseSync: END import the download icon for playlist menu actions
            i.d(t, { B: () => Q });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = i(88800),
                pulseSyncMenuItems = i(19934),
                pulseSyncMenuIcons = i(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                l = i(50987),
                o = i(7356),
                c = i(45149),
                u = i(67618),
                d = i(4638),
                g = i(17392),
                m = i(18593),
                p = i(29993),
                _ = i(79070),
                v = i(29832),
                h = i(52300),
                y = i(7555),
                b = i(29504),
                A = i(13946),
                T = i(85902),
                k = i(24460),
                C = i(5407),
                f = i(57934),
                x = i(84384),
                I = i(4795),
                E = i(78940),
                L = i(55693),
                O = i(39079),
                P = i(72288),
                N = i(86298),
                S = i(81877),
                j = i(49738),
                R = i(91292),
                K = i(56862),
                w = i(16704),
                D = i(56446),
                M = i(36207),
                U = i(47513),
                B = i(19934),
                F = i(48749),
                z = i(22505),
                W = i(9618),
                G = i(95210),
                H = i(46936),
                V = i(97956),
                Y = i(93091),
                $ = i(27817),
                q = i(15425);
            let X = (0, s.PA)((e) => {
                var t;
                let { playlist: i, onOpenChange: n, open: s, ...a } = e,
                    { shouldShowBuySubscriptionModal: c, showBuySubscriptionModal: u } = (0, W.q)(),
                    {
                        experiments: d,
                        settings: { isMobile: m },
                        trailer: _,
                        user: v,
                    } = (0, P.g)(),
                    h = (0, T.K)(i),
                    y = (0, k.A)(i),
                    b = (0, f.F)(),
                    { formatMessage: A } = (0, l.A)(),
                    x = (0, C.P)(),
                    I = d.checkExperiment(V.z.WebEditorsFeatures, 'on'),
                    E = (0, F.A)({ entityVariant: H.D.PLAYLIST, urlParams: { id: i.uid, kind: i.kind } });
                (0, G.N)(s);
                let L = (0, p.c)(() => {
                    if (c) return void u();
                    x() || (_.openPlaylistTrailer(i.id), b(o.DomainObjectType.Playlist, i.id));
                });
                // for PulseSync WebHost: BEGIN playlist context and native addon menu item rendering
                let pulseSyncInjectPlaylistMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('playlistContextMenu', items, {
                        eventDetail: {
                            id: String(i.kind ?? i.id),
                            uuid: String(i.uuid ?? ''),
                            url: String(i.url ?? ''),
                            ...(i.title
                                ? {
                                      title: String(i.title),
                                  }
                                : {}),
                        },
                        renderItem: ({ key, payload, activate }) => {
                            const label = String(payload?.label ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim();
                            if (!label || !icon) return null;
                            return (0, pulseSyncMenuJsx.jsx)(
                                pulseSyncMenuItems.Dr,
                                {
                                    icon: (0, pulseSyncMenuJsx.jsx)(pulseSyncMenuIcons.I, {
                                        variant: icon,
                                        size: 'xxs',
                                    }),
                                    onClick: () => {
                                        (activate(), n?.(!1));
                                    },
                                    children: label,
                                    'data-pulsesync-addon-menu-item': '',
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync WebHost: END playlist context and native addon menu item rendering
                return (0, r.jsxs)(B.W1, {
                    title: i.title,
                    onOpenChange: n,
                    open: s,
                    offsetOptions: 10,
                    isMobile: m,
                    ariaLabel: A({ id: 'interface-actions.context-menu' }),
                    containerDataTestId: g.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                    ...a,
                    // for PulseSync WebHost: BEGIN inject native addon items into the playlist context menu
                    children: pulseSyncInjectPlaylistMenuItems([
                        I && (0, r.jsx)(z.d, { entityVariant: H.D.PLAYLIST, adminUrl: i.isFavouritePlaylist ? void 0 : E }),
                        !m && (0, r.jsx)($.L, { onClick: y, isPinned: i.isPinned }),
                        !i.isFavouritePlaylist && (0, r.jsx)(Y.T, { onClick: h, isLiked: i.isLiked, disabled: !v.isAuthorized }),
                        // for PulseSync: BEGIN download-to-file action in the playlist context menu
                        (i.tracksCount ?? 1) > 0 &&
                            (0, r.jsx)(B.Dr, {
                                onClick: i.downloadToFile,
                                icon: (0, r.jsx)(pulseSyncPlaylistDownloadIcons.I, { variant: 'download', size: 'xxs' }),
                                children: 'Скачать в файл',
                            }),
                        // for PulseSync: END download-to-file action in the playlist context menu
                        (null == (t = i.trailer) ? void 0 : t.isAvailable) && (0, r.jsx)(q.N, { onClick: L, disabled: !i.isAvailable }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the playlist context menu
                });
            });
            var Z = i(17657),
                J = i.n(Z);
            let Q = (0, s.PA)((e) => {
                let { className: t, playlist: i, children: s, contentLinesCount: B, customDescription: F, onCoverMouseDown: z } = e,
                    W = (0, c.D)(),
                    {
                        trailer: G,
                        user: H,
                        paywall: { modal: V },
                    } = (0, P.g)(),
                    { from: Y, utmLink: $ } = (0, x.f)({ contextId: i.uuid, contextType: m.K.Playlist }),
                    { formatMessage: q } = (0, l.A)(),
                    { sendLikeSearchFeedback: Z, sendNavigateSearchFeedback: Q, sendPlaySearchFeedback: ee } = (0, L.z)(),
                    [et, ei] = (0, a.useState)(!1),
                    [er, en] = (0, a.useState)(!1),
                    [es, ea] = (0, a.useState)(!1),
                    el = (0, U.r)(i),
                    eo = (0, T.K)(i),
                    ec = (0, k.A)(i),
                    eu = (0, u.S)(),
                    ed = (0, d.g)(),
                    eg = (0, E.Z)(i.url),
                    em = (0, f.F)(),
                    ep = (0, C.P)(),
                    e_ = (0, p.c)((e) => {
                        if ((e.stopPropagation(), ep())) return void e.preventDefault();
                        (G.setUtmLink($), G.openPlaylistTrailer(i.id), em(o.DomainObjectType.Playlist, i.id));
                    }),
                    [ev, eh] = (0, a.useState)(!1),
                    { isPlaying: ey, togglePlay: eb } = (0, O.D)({
                        playContextParams: { contextData: { type: m.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: Y, utmLink: $ }, loadContextMeta: !0 },
                    }),
                    eA = (0, p.c)(() => {
                        (eu({ to: o.AppScreen.PlaylistScreen }), null == Q || Q());
                    }),
                    eT = (0, p.c)((e) => {
                        (eA(), eg(e));
                    }),
                    ek = (0, I.N)(),
                    eC = (0, p.c)(() => {
                        if (!ep()) {
                            if (ek) return void V.open();
                            (et || ey || (ei(!0), null == ee || ee()), eb(), ey || ed());
                        }
                    }),
                    ef = (0, p.c)(() => {
                        (er || i.isLiked || (en(!0), null == Z || Z()), eo());
                    }),
                    ex = (0, p.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eI = (0, p.c)((e) => {
                        (ea(e), eh(e));
                    }),
                    eE = (0, a.useMemo)(() => {
                        var e;
                        return F
                            ? (0, r.jsx)(b.HL, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: F }, i.getKey('description'))
                            : (null == (e = i.artists) ? void 0 : e.length)
                              ? (0, r.jsx)(
                                    A.i,
                                    { className: J().artists, artists: i.artists, lineClamp: 1, linkClassName: J().artistLink, captionSize: 's' },
                                    i.getKey('description'),
                                )
                              : void 0;
                    }, [F, i]),
                    eL = (0, _.L)(() => {
                        if (!i.isFavouritePlaylist)
                            return (0, r.jsx)(
                                j.c,
                                {
                                    className: (0, n.$)(J().likeButton, J().control),
                                    isLiked: i.isLiked,
                                    onClick: ef,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !H.isAuthorized,
                                },
                                i.getKey('LikeButton'),
                            );
                    }),
                    eO = (0, a.useMemo)(() => {
                        var e;
                        if (null == i || null == (e = i.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                M.n,
                                {
                                    children: (0, r.jsx)(
                                        D.k,
                                        { className: (0, n.$)(J().trailerButton, J().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: e_ },
                                        i.getKey('TrailerButton'),
                                    ),
                                },
                                i.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [e_, i]),
                    eP = (0, a.useMemo)(
                        () => (0, r.jsx)(K.O, { onClick: ec, isPinned: i.isPinned, className: (0, n.$)(J().pinButton, J().control), withRipple: !1 }, i.getKey('PinButton')),
                        [ec, i],
                    ),
                    eN = (0, a.useMemo)(
                        () =>
                            (0, r.jsx)(y.t, {
                                className: J().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': g.Kq.playlist.PLAYLIST_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: J().coverBlock,
                                    onClick: eT,
                                    onMouseDown: z,
                                    children: [
                                        (0, r.jsx)(S.B, {
                                            className: J().image,
                                            src: i.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: el,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, r.jsx)(v.hg, {
                                            isVisible: es || ev,
                                            className: J().controls,
                                            playControl: (0, r.jsx)(
                                                w.D,
                                                {
                                                    className: (0, n.$)(J().playButton, J().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: eC,
                                                    isPlaying: ey,
                                                    disabled: !i.isAvailable,
                                                },
                                                i.getKey('PlayButton'),
                                            ),
                                            likeControl: eL,
                                            menuControl: (0, r.jsx)(
                                                X,
                                                {
                                                    playlist: i,
                                                    onOpenChange: eI,
                                                    open: es,
                                                    onClick: ex,
                                                    className: (0, n.$)(J().menuButton, J().control),
                                                    icon: (0, r.jsx)(h.I, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': g.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                i.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eP,
                                            trailerControl: eO,
                                        }),
                                    ],
                                }),
                            }),
                        [eT, z, i, el, es, ev, eC, ey, eL, eI, ex, eP, eO],
                    ),
                    eS = !!i.actualLikesCount && !i.isLikesCountHidden;
                return (0, r.jsxs)(v.MN, {
                    ref: W,
                    'aria-label': el,
                    className: (0, n.$)(J().root, t),
                    title: (0, r.jsx)(b.HL, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': g.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, r.jsx)(R.N, { className: J().titleLink, href: i.url, tabIndex: -1, onClick: eA, children: i.title }),
                    }),
                    srTitle: (0, r.jsx)(R.N, { className: J().srTitleLink, href: i.url, onClick: eA, children: i.title }),
                    contentLinesCount: B,
                    view: eN,
                    description: eE,
                    'data-test-id': g.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        eS &&
                            (0, r.jsx)(N.x, {
                                ariaLabel: q({ id: 'entity-names.likes-counter' }, { counter: i.actualLikesCount }),
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                handleLikeClick: eo,
                            }),
                        s,
                    ],
                });
            });
        },
        41918: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => r });
            var r = (function (e) {
                return ((e.PAGE = 'PAGE'), (e.CARD = 'CARD'), e);
            })({});
        },
        42078: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { _: () => r }),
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
                })(r || (r = {})));
        },
        43161: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => Z });
            var r = i(88800),
                n = i(84961),
                s = i(50987),
                a = i(7356),
                l = i(17392),
                o = i(18593),
                c = i(29993),
                u = i(52300),
                d = i(19934),
                g = i(96706),
                m = i(53548),
                p = i(79390),
                _ = i(29595),
                v = i(74965),
                h = i(72288),
                y = i(66943),
                b = i(7555),
                A = i(73170),
                T = i(29504),
                k = i(59304),
                C = i(81877),
                f = i(85074),
                x = i.n(f);
            let I = (e) => {
                let { coverUri: t, title: i, isDisliked: n, closeToast: a } = e,
                    { formatMessage: l } = (0, s.A)(),
                    o = l(n ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, r.jsx)(k.$, {
                    closeToast: a,
                    message: (0, r.jsxs)('div', {
                        className: x().message,
                        children: [
                            (0, r.jsx)(A.q, { children: (0, r.jsx)('p', { role: 'alert', 'aria-label': o }) }),
                            (0, r.jsx)(b.t, {
                                className: x().cover,
                                radius: 'round',
                                children: (0, r.jsx)(C.B, { className: x().image, src: t, alt: i, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, r.jsx)(T.HL, { className: x().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: o }),
                        ],
                    }),
                });
            };
            var E = i(64207),
                L = i(77455),
                O = i(48749),
                P = i(22505),
                N = i(5407),
                S = i(64284),
                j = i(98427),
                R = i(57934),
                K = i(84384),
                w = i(9618),
                D = i(95210),
                M = i(47964),
                U = i(46936),
                B = i(97956),
                F = i(98953),
                z = i(32721),
                W = i(18130),
                G = i(56117),
                H = i(93091),
                V = i(27817),
                Y = i(74064),
                $ = i(15425),
                q = i(81066),
                X = i(64546);
            let Z = (0, n.PA)((e) => {
                var t, i, n;
                let { artist: b, onOpenChange: A, open: T, ...k } = e,
                    { shouldShowBuySubscriptionModal: C, showBuySubscriptionModal: f } = (0, w.q)(),
                    {
                        settings: { isMobile: x },
                        modals: { artistAboutModal: Z },
                        trailer: J,
                        user: Q,
                        experiments: ee,
                    } = (0, h.g)(),
                    et = (0, L.A)(b),
                    ei = (0, E.K)(b),
                    er = ((e) => {
                        let { user: t } = (0, h.g)(),
                            { notify: i } = (0, v.l)(),
                            [n, a] = (0, m.useState)(!1),
                            { formatMessage: l } = (0, s.A)();
                        return (0, c.c)(async () => {
                            if (!e) return;
                            if (!t.isAuthorized)
                                return void i((0, r.jsx)(y.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: _.u.ERROR });
                            if (n) return;
                            let s = { ...(0, g.HO)(e), isDisliked: !e.isDisliked };
                            a(!0);
                            let o = await e.toggleDislike();
                            (a(!1),
                                o === p.f.OK
                                    ? i((0, r.jsx)(I, { coverUri: s.coverUri, title: s.name, isDisliked: s.isDisliked }), { containerId: _.u.INFO })
                                    : i((0, r.jsx)(y.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: _.u.ERROR }));
                        });
                    })(b),
                    en = (0, R.F)(),
                    es = ''.concat(S.U.ARTIST, '-').concat(null == b ? void 0 : b.id),
                    { formatMessage: ea } = (0, s.A)(),
                    { utmLink: el } = (0, K.f)({ blockId: S.U.ARTIST, contextType: o.K.Artist, contextId: null == b ? void 0 : b.id }),
                    { shareLink: eo, pathname: ec } = (0, W.b)('/artist/:artistId', { params: { artistId: null != (i = null == b ? void 0 : b.id) ? i : '' } }),
                    eu = (0, O.A)({ entityVariant: U.D.ARTIST, urlParams: { id: null == b ? void 0 : b.id } }),
                    { isPlaying: ed, togglePlay: eg } = (0, M.B)({
                        seeds: null != (n = null == b ? void 0 : b.seeds) ? n : [],
                        pageIdForFrom: j.b.RADIO,
                        blockIdForFrom: es,
                        parentContextId: null == b ? void 0 : b.id,
                    }),
                    em = (0, N.P)(),
                    ep = ea((null == b ? void 0 : b.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                    e_ = (0, c.c)(() => {
                        if (C && Q.isAuthorized) return void f();
                        ed || eg();
                    }),
                    ev = (0, c.c)(() => {
                        if (!em()) {
                            if (C) return void f();
                            (null == b ? void 0 : b.id) && (J.setUtmLink(el), J.openArtistTrailer(b.id), en(a.DomainObjectType.Artist, b.id));
                        }
                    }),
                    eh = (0, c.c)(() => {
                        Z.open(null == b ? void 0 : b.id);
                    });
                (0, D.N)(T);
                let ey = { variant: F.Y.ARTIST, id: null == b ? void 0 : b.id, title: null == b ? void 0 : b.name, path: ec },
                    eb = ee.checkExperiment(B.z.WebEditorsFeatures, 'on'),
                    eA = null == b || null == (t = b.trailer) ? void 0 : t.isAvailable,
                    eT = ee.checkExperiment(B.z.WebNextArtistInfo, 'on'),
                    ek = !ee.checkExperiment(B.z.WebNextProductWithoutRecommendation, 'on');
                return (0, r.jsxs)(d.W1, {
                    isMobile: x,
                    offsetOptions: 10,
                    open: T,
                    onOpenChange: A,
                    ariaLabel: ea({ id: 'interface-actions.context-menu' }),
                    containerDataTestId: l.Kq.artist.ARTIST_CONTEXT_MENU,
                    ...k,
                    children: [
                        eb && (0, r.jsx)(X.WithOffline, { fallback: (0, r.jsx)(P.d, { entityVariant: U.D.ARTIST, adminUrl: eu }) }),
                        !x && (0, r.jsx)(X.WithOffline, { fallback: (0, r.jsx)(V.L, { onClick: et, isPinned: null == b ? void 0 : b.isPinned }) }),
                        (0, r.jsx)(X.WithOffline, {
                            fallback: (0, r.jsx)(H.T, {
                                onClick: ei,
                                isLiked: null == b ? void 0 : b.isLiked,
                                disabled: !Q.isAuthorized || !(null == b ? void 0 : b.isAvailable),
                            }),
                        }),
                        eA && (0, r.jsx)(X.WithOffline, { fallback: (0, r.jsx)($.N, { onClick: ev }) }),
                        ek &&
                            (0, r.jsx)(X.WithOffline, {
                                fallback: (0, r.jsx)(q.C, { onClick: e_, disabled: !(null == b ? void 0 : b.isAvailable), variant: z.I.ARTIST, onOpenMenuChange: A }),
                            }),
                        (0, r.jsx)(Y.H, { disabled: !b, shareLink: eo, entityMeta: ey }),
                        eT &&
                            (0, r.jsx)(X.WithOffline, {
                                fallback: (0, r.jsx)(d.Dr, {
                                    onClick: eh,
                                    icon: (0, r.jsx)(u.I, { variant: 'info', size: 'xxs' }),
                                    'data-test-id': l.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                    children: ep,
                                }),
                            }),
                        (0, r.jsx)(X.WithOffline, {
                            fallback: (0, r.jsx)(G.D, { onClick: er, isDisliked: null == b ? void 0 : b.isDisliked, disabled: !(null == b ? void 0 : b.isAvailable) }),
                        }),
                    ],
                });
            });
        },
        43443: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => p });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(13607),
                u = i(52300),
                d = i(29504),
                g = i(3099),
                m = i.n(g);
            let p = (0, s.PA)((e) => {
                let {
                        progress: t,
                        withIcon: i,
                        withCrownIcon: s,
                        position: g,
                        weight: p = 'normal',
                        isDisliked: _,
                        isDisabled: v,
                        className: h,
                        positionClassName: y,
                    } = e,
                    { formatMessage: b } = (0, l.A)(),
                    A = t || i,
                    T = (0, a.useMemo)(() => {
                        if (s) return 'crown';
                        switch (t) {
                            case c._.UP:
                                return 'chartUp';
                            case c._.DOWN:
                                return 'chartDown';
                            case c._.NEW:
                                return 'chartNew';
                            default:
                                return 'chartSame';
                        }
                    }, [t, s]),
                    k = (0, a.useMemo)(() => {
                        switch (t) {
                            case c._.UP:
                                return b({ id: 'entity-names.chart-up' });
                            case c._.DOWN:
                                return b({ id: 'entity-names.chart-down' });
                            case c._.NEW:
                                return b({ id: 'entity-names.chart-new' });
                            default:
                                return b({ id: 'entity-names.chart-same' });
                        }
                    }, [b, t]),
                    C = s ? 'crown' : t;
                return (0, r.jsxs)('div', {
                    className: (0, n.$)(m().root, h),
                    'data-test-id': o.OA.chart.CHART_PROGRESS,
                    children: [
                        (0, r.jsx)(d.HL, {
                            variant: 'div',
                            weight: p,
                            type: 'entity',
                            size: 'm',
                            className: (0, n.$)(m().position, y, { [m().position_disliked]: _, [m().position_disabled]: v }),
                            'data-test-id': o.OA.chart.CHART_PROGRESS_POSITION,
                            children: g,
                        }),
                        A &&
                            (0, r.jsx)(u.I, {
                                variant: T,
                                size: 'xxs',
                                'aria-label': k,
                                className: (0, n.$)(m().progress, m()['progress_'.concat(C)], { [m().progress_disliked]: _, [m().progress_disabled]: v }),
                                'data-test-id': o.OA.chart.CHART_PROGRESS_ICON,
                            }),
                    ],
                });
            });
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => s });
            var r = i(23877),
                n = i(74021);
            class s extends n.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= r.c.INFO && this.logToConsole(r.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= r.c.DEBUG && this.logToConsole(r.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= r.c.TRACE && this.logToConsole(r.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= r.c.WARNING && this.logToConsole(r.c.WARNING, e, t), this.sendToErrorBooster(r.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= r.c.ERROR && this.logToConsole(r.c.ERROR, e, t), this.sendToErrorBooster(r.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(r.c.INFO, e, t);
                }
                logToConsole(e, t, i) {
                    if (this.disableLogToConsole) return;
                    let n = r.Q[e];
                    console[n](...this.formatMessage(e, t, i));
                }
                sendToErrorBooster(e, t, i) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: i ? this.obfuscateData({ ...this.additionalData, ...i }) : {} } });
                }
            }
        },
        46606: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { X: () => r }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(r || (r = {})));
        },
        46886: (e) => {
            e.exports = { root: 'PostPlaylists_root__3tea0', content: 'PostPlaylists_content__2fXI5' };
        },
        47433: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => ei }));
            var r,
                n = i(88800),
                s = i(53548),
                a = i(58390),
                l = i(34961),
                o = i(53892),
                c = i(40753),
                u = i(89916);
            !(function (e) {
                ((e.ALBUMS = 'albums'), (e.ARTISTS = 'artists'), (e.PLAYLISTS = 'playlists'));
            })(r || (r = {}));
            var d = i(78460),
                g = i(83890),
                m = i(7947),
                p = i(98138),
                _ = i(90544),
                v = i(99211),
                h = i(74773),
                y = i(59497);
            let b = c.gK
                    .compose(
                        c.gK.model('PostPage', {
                            errorStatusCode: c.gK.maybe(c.gK.number),
                            title: c.gK.maybeNull(c.gK.string),
                            promotionType: c.gK.maybeNull(c.gK.enumeration(Object.values(r))),
                            artists: c.gK.maybe(c.gK.array(_.P)),
                            albums: c.gK.maybe(c.gK.array(m.J)),
                            playlists: c.gK.maybe(c.gK.array(d.I)),
                        }),
                        y.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === h.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === u.X1.NOT_FOUND || e.errorStatusCode === u.X1.BAD_REQUEST;
                                return e.isRejected && t;
                            },
                            get isSomethingWrong() {
                                return e.isRejected && !t.isNotFound;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, c.L3)(function* (t) {
                            let { promoId: i } = t,
                                { feedResource: r, modelActionsLogger: n } = (0, c._$)(e);
                            if (e.loadingState !== h.G.PENDING)
                                try {
                                    e.loadingState = h.G.PENDING;
                                    let t = yield r.getPromotionsById({ promoId: i });
                                    ((e.title = t.title),
                                        (e.promotionType = t.promotionType),
                                        t.artists && t.artists.length > 0 && (e.artists = (0, c.wg)(t.artists.map(p.d))),
                                        t.albums && t.albums.length > 0 && (e.albums = (0, c.wg)(t.albums.map(g.p))),
                                        t.playlists &&
                                            t.playlists.length > 0 &&
                                            (e.playlists = (0, c.wg)(
                                                t.playlists.map((e) => {
                                                    let { playlist: t } = e;
                                                    return (0, v.j)(t);
                                                }),
                                            )),
                                        e.loadingState !== h.G.IDLE && (e.loadingState = h.G.RESOLVE));
                                } catch (t) {
                                    (n.error(t),
                                        t instanceof u.GX &&
                                            (t.statusCode === u.X1.NOT_FOUND || t.statusCode === u.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = u.X1.NOT_FOUND),
                                        e.loadingState !== h.G.IDLE && (e.loadingState = h.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = h.G.IDLE), (e.title = null), (e.artists = (0, c.wg)([])), (e.albums = (0, c.wg)([])));
                        },
                    })),
                A = { loadingState: h.G.IDLE },
                { pageStoreProvider: T } = (0, l.W)({ createStore: (e) => b.create(A, e), patchKey: o.n.POST });
            var k = i(65724),
                C = i(84961),
                f = i(7356),
                x = i(65338),
                I = i(66719),
                E = i(19994),
                L = i(29504),
                O = i(99279),
                P = i(69630),
                N = i(98427),
                S = i(46422),
                j = i(44230),
                R = i(37670),
                K = i(93317),
                w = i(37770),
                D = i(57344),
                M = i.n(D);
            let U = () => {
                let e = Array.from({ length: 20 }, (e, t) => {
                    let i = void 0 === e ? t : ''.concat(t, '-').concat(String(e));
                    return (0, n.jsx)(w.V, { isActive: !0 }, i);
                });
                return (0, n.jsx)('div', { className: M().root, children: e });
            };
            var B = i(58040),
                F = i.n(B),
                z = i(10079),
                W = i(69631),
                G = i.n(W);
            let H = (0, C.PA)((e) => {
                let { albums: t = [] } = e;
                return (0, n.jsx)('div', {
                    className: G().root,
                    children: (0, n.jsx)('div', {
                        className: G().content,
                        'aria-labelledby': 'post-page-header',
                        tabIndex: 0,
                        children: t.map((e) => (0, n.jsx)(z.a, { className: G().item, album: e, contentLinesCount: 3 }, e.id)),
                    }),
                });
            });
            var V = i(21256),
                Y = i(92925),
                $ = i.n(Y);
            let q = (0, C.PA)((e) => {
                let { artists: t = [] } = e;
                return (0, n.jsx)('div', {
                    className: $().root,
                    children: (0, n.jsx)('div', {
                        className: $().content,
                        'aria-labelledby': 'post-page-header',
                        tabIndex: 0,
                        children: t.map((e) => (0, n.jsx)(V.a, { className: $().item, artist: e, contentLinesCount: 3 }, e.id)),
                    }),
                });
            });
            var X = i(41911),
                Z = i(46886),
                J = i.n(Z);
            let Q = (0, C.PA)((e) => {
                    let { playlists: t = [] } = e;
                    return (0, n.jsx)('div', {
                        className: J().root,
                        children: (0, n.jsx)('div', {
                            className: J().content,
                            'aria-labelledby': 'post-page-header',
                            tabIndex: 0,
                            children: t.map((e) => (0, n.jsx)(X.B, { className: J().item, playlist: e, contentLinesCount: 3 }, e.id)),
                        }),
                    });
                }),
                ee = (0, C.PA)((e) => {
                    let { promoId: t } = e,
                        i = (0, l.s)(o.n.POST),
                        c = (0, S.W)(),
                        { contentScrollRef: u, setContentScrollRef: d } = (0, j.g)();
                    (i.isNotFound && (0, a.notFound)(), (0, R.J)(i.isResolved));
                    let g = (0, s.useMemo)(() => {
                        if (i.isLoading) return (0, n.jsx)(U, {});
                        switch (i.promotionType) {
                            case r.ARTISTS:
                                return (0, n.jsx)(q, { artists: i.artists });
                            case r.ALBUMS:
                                return (0, n.jsx)(H, { albums: i.albums });
                            case r.PLAYLISTS:
                                return (0, n.jsx)(Q, { playlists: i.playlists });
                            default:
                                (0, a.notFound)();
                        }
                    }, [i.albums, i.artists, i.isLoading, i.playlists, i.promotionType]);
                    return (t && i.isNeededToLoad && (0, s.use)(i.getData({ promoId: t })), i.isSomethingWrong)
                        ? (0, n.jsx)(O.SomethingWentWrong, {})
                        : (0, n.jsx)(x.a, {
                              shouldTrackIncomingDeeplink: !0,
                              pageId: f.AppScreen.Post,
                              pageIdForFrom: N.b.POST,
                              children: (0, n.jsx)(P.h, {
                                  scrollElement: u,
                                  outerTitle: i.title || void 0,
                                  children: (0, n.jsxs)('div', {
                                      className: F().root,
                                      children: [
                                          (0, n.jsx)(K.Y, {
                                              variant: K.V.TEXT,
                                              withForwardControl: !1,
                                              withBackwardControl: c.canBack,
                                              children: i.title
                                                  ? (0, n.jsx)(L.DZ, { id: 'post-header', variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: i.title })
                                                  : (0, n.jsx)(E.W, { className: F().shimmerTitle, radius: 'l' }),
                                          }),
                                          (0, n.jsx)(I.N, {
                                              containerClassName: (0, k.$)(F().scrollContainer, F().important),
                                              className: F().scrollableContainer,
                                              ref: d,
                                              children: (0, n.jsx)('div', { className: F().container, children: g }),
                                          }),
                                      ],
                                  }),
                              }),
                          });
                }),
                et = () => {
                    let e = (0, S.W)();
                    return (0, n.jsx)(P.h, {
                        scrollElement: null,
                        children: (0, n.jsxs)('div', {
                            className: F().root,
                            children: [
                                (0, n.jsx)(K.Y, {
                                    variant: K.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: e.canBack,
                                    children: (0, n.jsx)(E.W, { className: F().shimmerTitle, radius: 'l' }),
                                }),
                                (0, n.jsx)(I.N, {
                                    containerClassName: (0, k.$)(F().scrollContainer, F().important),
                                    className: F().scrollableContainer,
                                    children: (0, n.jsx)('div', { className: F().container, children: (0, n.jsx)(U, {}) }),
                                }),
                            ],
                        }),
                    });
                },
                ei = () => {
                    let e = (0, a.useSearchParams)().get('promoId');
                    return (
                        e || (0, a.notFound)(),
                        (0, n.jsx)(T, { children: (0, n.jsx)(s.Suspense, { fallback: (0, n.jsx)(et, {}), children: (0, n.jsx)(ee, { promoId: e }) }) })
                    );
                };
        },
        47513: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => s });
            var r = i(53548),
                n = i(50987);
            let s = (e) => {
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
                        let s = e[n + 1];
                        'string' == typeof i && 'object' == typeof s && t.push({ ...(0, r.v)(s), separator: i });
                    }),
                    t.length > 0 ? t : void 0
                );
            };
        },
        53647: (e, t, i) => {
            'use strict';
            i.d(t, { V8: () => s, si: () => l, fW: () => g, MJ: () => d, jU: () => p, Bx: () => m });
            var r = i(77451);
            function n(e) {
                if (!e) return null;
                try {
                    return JSON.parse(e);
                } catch (e) {
                    return (console.error(e), null);
                }
            }
            class s {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    try {
                        let a = (0, r.Jt)(e);
                        if (t) {
                            var i, s;
                            return null != (s = null == (i = n(a)) ? void 0 : i.value) ? s : null;
                        }
                        return null != a ? a : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, i) {
                    let n = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
                    try {
                        let s = n ? JSON.stringify({ value: t }) : t;
                        (0, r.hZ)(e, s, i);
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
            function a(e) {
                try {
                    var t;
                    return null != (t = window[e]) ? t : null;
                } catch (e) {
                    return null;
                }
            }
            class l {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        i = a('localStorage');
                    if (!i) return null;
                    try {
                        var r;
                        let s = i.getItem(e) || void 0;
                        if (!t) return s;
                        let a = n(s);
                        if (!a) return null;
                        let l = null != (r = null == a ? void 0 : a.value) ? r : null;
                        if ((null == a ? void 0 : a.expires) && Date.now() > new Date(a.expires).getTime()) return (this.remove(e), null);
                        return l;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, i) {
                    if ('number' == typeof (null == i ? void 0 : i.expires)) {
                        let e = new Date();
                        (e.setMilliseconds(e.getMilliseconds() + 864e5 * i.expires), (i.expires = e));
                    }
                    let r = a('localStorage');
                    if (r)
                        try {
                            r.setItem(e, JSON.stringify({ value: t, ...i }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = a('localStorage');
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
                    let t = a('sessionStorage');
                    if (!t) return null;
                    try {
                        var i, r, s;
                        let a = null != (r = t.getItem(e)) ? r : void 0;
                        return null != (s = null == (i = n(a)) ? void 0 : i.value) ? s : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t) {
                    let i = a('sessionStorage');
                    if (i)
                        try {
                            i.setItem(e, JSON.stringify({ value: t }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = a('sessionStorage');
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
            function p(e) {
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
            i.d(t, { T: () => l });
            var r = i(88800),
                n = i(4370),
                s = i(15077),
                a = i(42729);
            let l = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, r.jsx)(a.O, {
                    closeToast: i,
                    entityVariant: s.c.ARTIST,
                    entityUrl: t.url,
                    collectionUrl: n.Z.collectionArtists.href,
                    coverUri: t.coverUri,
                    entityTitle: t.name,
                    isLiked: t.isLiked,
                });
            };
        },
        54667: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { S: () => r }),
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
                })(r || (r = {})));
        },
        56117: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => u });
            var r = i(88800),
                n = i(84961),
                s = i(74648),
                a = i(17392),
                l = i(52300),
                o = i(19934),
                c = i(72288);
            let u = (0, n.PA)((e) => {
                let { isDisliked: t, onClick: i, disabled: n, className: u } = e,
                    { user: d } = (0, c.g)();
                return (0, r.jsx)(o.Dr, {
                    onClick: i,
                    className: u,
                    icon: (0, r.jsx)(l.I, { variant: t ? 'disliked' : 'dislike', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': t,
                    disabled: n || !d.isAuthorized,
                    'data-test-id': a.S7.CONTEXT_MENU_DISLIKE_BUTTON,
                    children: (0, r.jsx)(s.A, { id: 'interface-actions.do-not-like' }),
                });
            });
        },
        56651: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => g });
            var r = i(88800),
                n = i(96706),
                s = i(53548),
                a = i(50987),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                u = i(66943),
                d = i(25883);
            let g = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: g } = (0, a.A)(),
                    [m, p] = (0, s.useState)(!1);
                return (0, s.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (m) return;
                    let s = { ...(0, n.HO)(e), url: e.url, isPinned: !e.isPinned };
                    p(!0);
                    let a = await e.togglePin();
                    (p(!1),
                        a
                            ? i((0, r.jsx)(d.l, { album: s }), { containerId: l.u.INFO })
                            : i((0, r.jsx)(u.h, { error: g({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, g, i, m, t.isAuthorized]);
            };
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
            i.d(t, { f: () => s });
            var r = i(4086),
                n = i(41928);
            let s = () => {
                let e = (0, n.N)(),
                    t = e.get(r.$I),
                    i = e.get(r.EN),
                    s = e.get(r.N1),
                    a = e.get(r._1),
                    l = e.get(r.V3),
                    o = e.get(r.Lb),
                    c = e.get(r.wK),
                    u = e.get(r.tz),
                    d = e.get(r.$8),
                    g = e.get(r.Oo),
                    m = e.get(r.X4),
                    p = e.get(r.O9),
                    _ = e.get(r.E),
                    v = e.get(r.wH),
                    h = e.get(r.ok),
                    y = e.get(r.X8),
                    b = e.get(r.yq),
                    A = e.get(r.NN),
                    T = e.get(r.qN),
                    k = e.get(r.ro),
                    C = e.get(r.nM),
                    f = e.get(r.Ut),
                    x = e.get(r.K1),
                    I = e.get(r.eu),
                    E = e.get(r.SD),
                    L = e.get(r.aE),
                    O = e.get(r.ki),
                    P = e.get(r.c9),
                    N = e.get(r.en),
                    S = e.get(r.jQ),
                    j = e.get(r.cZ),
                    R = e.get(r.Zl),
                    K = e.get(r.CN),
                    w = e.get(r.P1),
                    D = e.get(r.zj),
                    M = e.get(r.re),
                    U = e.get(r.JM),
                    B = e.get(r.Lk),
                    F = e.get(r.$$),
                    z = e.get(r.sv),
                    W = e.get(r.gd),
                    G = e.get(r.Ez),
                    H = e.get(r.u2),
                    V = e.get(r.TD),
                    Y = e.get(r.dh),
                    $ = e.get(r.LC),
                    q = e.get(r.PL),
                    X = e.get(r.DT);
                return {
                    accountResource: t,
                    afterTrackResource: i,
                    disclaimersResource: s,
                    usersResource: a,
                    landingResource: l,
                    landing3Resource: o,
                    landingBlocksResource: c,
                    albumResource: u,
                    libraryResource: d,
                    tracksResource: g,
                    topResource: m,
                    artistsResource: p,
                    slidesResource: _,
                    redAlertResource: v,
                    rotorResource: h,
                    waveResource: y,
                    searchResource: b,
                    searchPlaylistResource: A,
                    playlistResource: T,
                    playlistsResource: k,
                    pinResource: C,
                    metatagsResource: f,
                    tagResource: x,
                    feedResource: I,
                    wizard3Resource: E,
                    pinsResource: L,
                    musicHistoryResource: O,
                    dynamicPagesResource: P,
                    chartResource: N,
                    clipsResource: S,
                    lyricViewsResource: j,
                    nonMusicResource: R,
                    donationResource: K,
                    loaderResource: w,
                    lumenResource: D,
                    prefixlessResource: M,
                    streamsResource: U,
                    filtersResource: B,
                    ugcResource: F,
                    collectionResource: z,
                    adsResource: W,
                    personalResource: G,
                    familyResource: H,
                    childrenLandingResource: V,
                    promoResource: Y,
                    telemetryResource: $,
                    labelsResource: q,
                    concertsResource: X,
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
            i.d(t, { X: () => s });
            var r = i(40753),
                n = i(74773);
            let s = r.gK.model('LoadingState', { loadingState: r.gK.enumeration(Object.values(n.G)) }).views((e) => ({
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
        60385: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { L: () => r }),
                (function (e) {
                    ((e.PUBLIC = 'public'), (e.PRIVATE = 'private'));
                })(r || (r = {})));
        },
        60757: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => n });
            var r = i(58217);
            let n = (e) => {
                let { album: t, callback: i, shouldHistoryBack: n } = e;
                return (0, r.l)({ entity: t, callback: i, modalBehavior: void 0 === n ? void 0 : { shouldHistoryBack: n }, preventDefaultWhenSafe: !0 });
            };
        },
        61499: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { K: () => r }),
                (function (e) {
                    ((e.EXPLICIT = 'explicit'), (e.CLEAN = 'clean'));
                })(r || (r = {})));
        },
        62390: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => s });
            var r = i(40753),
                n = i(13607);
            let s = r.gK.model('Chart', { position: r.gK.maybe(r.gK.number), progress: r.gK.maybe(r.gK.enumeration(Object.values(n._))) });
        },
        62697: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => c });
            var r = i(40753),
                n = i(62837),
                s = i(61499),
                a = i(54667),
                l = i(20775),
                o = i(81828);
            let c = r.gK
                .model('ExplicitModel', {
                    contentWarning: r.gK.maybe(r.gK.enumeration(Object.values(s.K))),
                    trackType: r.gK.maybe(r.gK.enumeration(Object.values(a.S))),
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
                    getIsLegalRejected: (t) => !!(0, r._n)(e) && (0, l.x)(t, e.disclaimers),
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
                        s = (0, r.L3)(function* (n) {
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
                            return yield s(e);
                        }),
                        getModalDisclaimerData: (0, r.L3)(function* () {
                            var e;
                            let t = yield s(n.Yw.MODAL);
                            return t && null != (e = t[0]) ? e : null;
                        }),
                        getForeignAgentDisclaimerData: (0, r.L3)(function* () {
                            var e;
                            let t = yield s(n.Yw.FOREIGN_AGENT);
                            return t && null != (e = t[0]) ? e : null;
                        }),
                        getDescriptionTexts: (0, r.L3)(function* () {
                            if (e.resolvedDescriptionTexts) return e.resolvedDescriptionTexts;
                            let t = yield s(n.Yw.DESCRIPTION_TEXT);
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
                s = i(53548),
                a = i(50987),
                l = i(79390),
                o = i(29595),
                c = i(74965),
                u = i(72288),
                d = i(66943),
                g = i(54243);
            let m = (e) => {
                let { user: t } = (0, u.g)(),
                    { notify: i } = (0, c.l)(),
                    [m, p] = (0, s.useState)(!1),
                    { formatMessage: _ } = (0, a.A)();
                return (0, s.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, r.jsx)(d.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (m) return;
                    let s = { ...(0, n.HO)(e), isLiked: !e.isLiked };
                    p(!0);
                    let a = await e.toggleLike();
                    (p(!1),
                        a === l.f.OK
                            ? i((0, r.jsx)(g.T, { artist: s }), { containerId: o.u.INFO })
                            : i((0, r.jsx)(d.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, t.isAuthorized, m, _, i]);
            };
        },
        64247: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => a });
            var r = i(88800),
                n = i(15077),
                s = i(33719);
            let a = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, r.jsx)(s.k, {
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
        65338: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => m });
            var r = i(88800),
                n = i(53548),
                s = i(62939),
                a = i(92009),
                l = i(67890),
                o = i(7356),
                c = i(32384),
                u = i(19025);
            let d = new WeakMap();
            class g {
                screenViewUuid;
                queue;
                consumers = new Set();
                loadedTabs = new Set();
                opened = !1;
                pendingOpen = !1;
                closed = !1;
                pendingClose = null;
                constructor(e, t) {
                    this.screenViewUuid = e;
                    let i =
                        d.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                i = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                r = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                i();
                                            } finally {
                                                ((t = !1), e.length > 0 && r());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (i(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), r());
                                },
                            };
                        })();
                    (d.set(t, i), (this.queue = i));
                }
                open(e, t) {
                    ((this.pendingClose = null),
                        this.opened ||
                            this.pendingOpen ||
                            ((this.pendingOpen = !0),
                            this.queue.open(() => {
                                try {
                                    (t(), (this.opened = !0));
                                } finally {
                                    this.pendingOpen = !1;
                                }
                            })),
                        this.consumers.add(e));
                }
                close(e, t) {
                    (this.consumers.delete(e), this.closed || this.pendingClose?.scheduled || ((this.pendingClose = { send: t, scheduled: !1 }), this.scheduleClose()));
                }
                release(e) {
                    (this.consumers.delete(e), this.scheduleClose());
                }
                loadTab(e, t) {
                    this.loadedTabs.has(e) || (t(), this.loadedTabs.add(e));
                }
                scheduleClose() {
                    let e = this.pendingClose;
                    !e ||
                        e.scheduled ||
                        this.consumers.size > 0 ||
                        ((e.scheduled = !0),
                        this.queue.defer(() => {
                            this.pendingClose !== e || this.consumers.size > 0 || ((this.pendingClose = null), e.send(), (this.closed = !0));
                        }));
                }
            }
            let m = (0, a.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...i }) => {
                    let a = (0, l.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === o.DomainObjectType.NonApplicable))))(
                            i,
                        ),
                        [m, p] = (0, n.useState)(() => {
                            let e = new g(a.createScreenSession().screenViewUuid, a);
                            return { client: a, input: i, isReady: d, scope: d ? a.createScreenScope(i, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: i, to: r }) => {
                            let { hash: s } = (0, u.g)(),
                                a = (0, n.useRef)(void 0);
                            (0, n.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === a.current) {
                                    let { href: e, search: t } = window.location;
                                    a.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let n = a.current;
                                n &&
                                    i &&
                                    s &&
                                    ((a.current = null),
                                    (0, c.ID)(e, {
                                        pageId: o.AppScreen.Link,
                                        from: o.AppScreen.Link,
                                        to: r,
                                        hash: s,
                                        deepLink: n,
                                        entityType: o.EntityTypes.Deeplink,
                                        entityId: o.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, i, r]);
                        })({ client: a, enabled: t, isScreenReady: d, to: i.pageId }),
                        m.client !== a || m.input.pageId !== i.pageId || m.input.skeletonId !== i.skeletonId)
                    ) {
                        let t = new g(a.createScreenSession().screenViewUuid, a),
                            n = { client: a, input: i, isReady: d, scope: d ? a.createScreenScope(i, t) : null, session: t };
                        return (p(n), (0, r.jsx)(s.k, { value: n, children: e }));
                    }
                    if (
                        m.isReady !== d ||
                        m.input.mainObjectType !== i.mainObjectType ||
                        m.input.mainObjectId !== i.mainObjectId ||
                        m.input.displayReasonId !== i.displayReasonId ||
                        m.input.pageIdForFrom !== i.pageIdForFrom ||
                        m.input.pagePlacement !== i.pagePlacement ||
                        m.input.pageStyle !== i.pageStyle
                    ) {
                        let t = { ...m, input: i, isReady: d, scope: d ? a.createScreenScope(i, m.session) : null };
                        return (p(t), (0, r.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(s.k, { value: m, children: e });
                },
            );
        },
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => l });
            var r = i(4086),
                n = i(41928),
                s = i(44084);
            let a = new WeakMap(),
                l = () =>
                    ((e) => {
                        if (e instanceof s.r) return e;
                        let t = a.get(e);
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
                        return (a.set(e, i), i);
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
            i.d(t, { m: () => s });
            var r = i(40753),
                n = i(53548);
            let s = (e) => {
                let { createStore: t, getPendingPatchBatches: i, patchesUpdatedEventName: s } = e,
                    a = (0, n.useRef)([]),
                    [l] = (0, n.useState)(() => {
                        let e = t();
                        for (let t of i()) (0, r.X6)(e, t);
                        return e;
                    });
                return (
                    (0, n.useLayoutEffect)(() => {
                        let e = () => {
                            for (let e of i()) (0, r.X6)(l, e);
                        };
                        return (e(), window.addEventListener(s, e), () => window.removeEventListener(s, e));
                    }, [i, s, l]),
                    { store: l, patchesRef: a }
                );
            };
        },
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => o });
            var r = i(14567),
                n = i(243),
                s = i(62151),
                a = i(33396);
            let l = () => 'SECRET';
            class o {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, n) {
                    let s,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        o = (0, a.A)({ ...this.additionalData, ...i });
                    return (Object.keys(o).length && (s = this.obfuscateData(o)), n) ? `${l} ${r(s)}` : [l, s];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, n.A)(e, t) && (0, s.A)(e, t, l());
                    return e;
                }
            }
        },
        77451: (e, t, i) => {
            'use strict';
            i.d(t, { Jt: () => s, TF: () => l, hZ: () => a });
            var r = function () {
                return (r =
                    Object.assign ||
                    function (e) {
                        for (var t, i = 1, r = arguments.length; i < r; i++)
                            for (var n in (t = arguments[i])) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
                        return e;
                    }).apply(this, arguments);
            };
            function n(e, t) {
                if (!t) return '';
                var i = '; ' + e;
                return !0 === t ? i : i + '=' + t;
            }
            function s(e) {
                return (function (e) {
                    for (var t = {}, i = e ? e.split('; ') : [], r = 0; r < i.length; r++) {
                        var n = i[r].split('='),
                            s = n.slice(1).join('=');
                        '"' === s[0] && (s = s.slice(1, -1));
                        try {
                            t[decodeURIComponent(n[0])] = s.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function a(e, t, i) {
                var s;
                document.cookie =
                    ((s = r({ path: '/' }, i)),
                    encodeURIComponent(e)
                        .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
                        .replace(/\(/g, '%28')
                        .replace(/\)/g, '%29') +
                        '=' +
                        encodeURIComponent(t).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent) +
                        (function (e) {
                            if ('number' == typeof e.expires) {
                                var t = new Date();
                                (t.setMilliseconds(t.getMilliseconds() + 864e5 * e.expires), (e.expires = t));
                            }
                            return (
                                n('Expires', e.expires ? e.expires.toUTCString() : '') +
                                n('Domain', e.domain) +
                                n('Path', e.path) +
                                n('Secure', e.secure) +
                                n('SameSite', e.sameSite)
                            );
                        })(s));
            }
            function l(e, t) {
                a(e, '', r(r({}, t), { expires: -1 }));
            }
        },
        77455: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => g });
            var r = i(88800),
                n = i(96706),
                s = i(53548),
                a = i(50987),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                u = i(66943),
                d = i(64247);
            let g = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: g } = (0, a.A)(),
                    [m, p] = (0, s.useState)(!1);
                return (0, s.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (m) return;
                    let s = { ...(0, n.HO)(e), isPinned: !e.isPinned };
                    p(!0);
                    let a = await e.togglePin();
                    (p(!1),
                        a
                            ? i((0, r.jsx)(d.l, { artist: s }), { containerId: l.u.INFO })
                            : i((0, r.jsx)(u.h, { error: g({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, t.isAuthorized, m, g, i]);
            };
        },
        78460: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => s });
            var r = i(40753),
                n = i(90544);
            let s = i(83176).Z.props({ artists: r.gK.maybe(r.gK.array(n.P)) });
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
                    coverUri: (null == (t = e.cover) ? void 0 : t.uri) ?? e.coverUri ?? e.ogImage
                    // for PulseSync: END retain artist cover fallbacks for addon metadata
                    ,
                };
            };
        },
        81828: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => n });
            var r = i(61499);
            let n = (e) => e === r.K.EXPLICIT;
        },
        83176: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => s });
            var r = i(40753);
            let n = r.gK.model('TrackIdModel', { id: r.gK.union(r.gK.string, r.gK.number), albumId: r.gK.maybe(r.gK.number), timestamp: r.gK.maybe(r.gK.string) }),
                s = i(39339)
                    .$.props({ tracks: r.gK.maybe(r.gK.array(n)) })
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        83890: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => s });
            var r = i(40753),
                n = i(8203);
            let s = (e) => {
                let t = (0, n.m)(e);
                return (0, r.wg)(t);
            };
        },
        84218: (e) => {
            e.exports = { icon: 'CardLikes_icon__l95lW', root: 'CardLikes_root__g8ala' };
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
                s = i(53548),
                a = i(50987),
                l = i(79390),
                o = i(29595),
                c = i(74965),
                u = i(72288),
                d = i(66943),
                g = i(30832);
            let m = (e) => {
                let { user: t } = (0, u.g)(),
                    { notify: i } = (0, c.l)(),
                    [m, p] = (0, s.useState)(!1),
                    { formatMessage: _ } = (0, a.A)();
                return (0, s.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(d.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (m) return;
                    let s = { ...(0, n.HO)(e), url: e.url, isLiked: !e.isLiked };
                    p(!0);
                    let a = await e.toggleLike();
                    (p(!1),
                        a === l.f.OK
                            ? i((0, r.jsx)(g.T, { playlist: s }), { containerId: o.u.INFO })
                            : i((0, r.jsx)(d.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t.isAuthorized, m, e, _, i]);
            };
        },
        86298: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => g });
            var r = i(88800),
                n = i(65724),
                s = i(50987),
                a = i(17392),
                l = i(96817),
                o = i(52300),
                c = i(29504),
                u = i(84218),
                d = i.n(u);
            let g = (e) => {
                let { className: t, isLiked: i, likesCount: u, handleLikeClick: g, ariaLabel: m } = e,
                    { formatNumber: p } = (0, s.A)();
                return (0, r.jsx)(l.$, {
                    className: (0, n.$)(d().root, t),
                    onClick: g,
                    variant: 'text',
                    withRipple: !1,
                    icon: (0, r.jsx)(o.I, { variant: i ? 'likedVariant' : 'likeVariant', size: 'xxs', className: d().icon }),
                    'aria-label': m,
                    'data-test-id': a.S7.CARD_LIKES,
                    children: (0, r.jsx)(c.HL, { variant: 'div', size: 's', type: 'entity', weight: 'medium', children: p(u) }),
                });
            };
        },
        88943: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => n });
            var r = i(42078);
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
                s = i(57285),
                a = i(81592),
                l = i(53399);
            let o = (e) => {
                var t;
                return {
                    ...(0, a.v)(e),
                    decomposed: (0, l.m)(e.decomposed),
                    coverType: null == (t = e.cover) ? void 0 : t.type,
                    averageColor: (0, r.Q)(e.derivedColors),
                    counts: e.counts ? ((e) => ({ albums: e.directAlbums, compilations: e.alsoAlbums, tracks: e.tracks }))(e.counts) : void 0,
                    trailer: (0, s.n)(e.trailer),
                    cutoutCover: e.cutoutCover ? (0, n.e)(e.cutoutCover) : void 0,
                };
            };
        },
        89916: (e, t, i) => {
            'use strict';
            i.d(t, { GX: () => s.G, X1: () => r.X, m5: () => n.m });
            var r = i(46606),
                n = i(91136),
                s = i(19840);
            i(17017);
        },
        90544: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => h });
            var r = i(40753),
                n = i(27169),
                s = i(79390),
                a = i(50633),
                l = i(85587),
                o = i(63425),
                c = i(62697),
                u = i(23744),
                d = i(97335),
                g = i(35994),
                m = i(6215);
            let p = r.gK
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
                            let { library: t } = (0, a.M)(e);
                            return t.isArtistLiked(e.id);
                        },
                        get isDisliked() {
                            if (!(0, r._n)(e)) return !1;
                            let { library: t } = (0, a.M)(e);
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
                            let { pinsCollection: t } = (0, a.M)(e);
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
                        getDisclaimerEntityRef: (t) => ({ entityType: null != t ? t : l.n.ARTIST, entityId: e.id }),
                    }))
                    .actions((e) => ({
                        toggleLike: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, a.M)(e);
                            if (i.isAuthorized) {
                                let n = yield t.toggleArtistLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, r._n)(e) && n === s.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), n);
                            }
                        }),
                        toggleDislike() {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, a.M)(e);
                            return t.toggleArtistDislike({ entityId: e.id, userId: i.account.data.uid });
                        },
                        togglePin: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, a.M)(e);
                            if (i.isAuthorized) return yield t.toggleArtistPin({ id: e.id }, e.pinId);
                        }),
                        getKey: (t) => ''.concat(t, '_').concat(e.id),
                    }))
                    // for PulseSync: BEGIN attach addon artist metadata actions
                    .actions(i(999994).metadataModelActions('artist'))
                    // for PulseSync: END attach addon artist metadata actions
                    ,
                _ = r.gK.model('Counts', { albums: r.gK.number, compilations: r.gK.number, tracks: r.gK.number }),
                v = p.props({ separator: r.gK.maybe(r.gK.string) }),
                h = p.props({ decomposed: r.gK.maybe(r.gK.array(v)), averageColor: r.gK.maybe(r.gK.string), counts: r.gK.maybe(_) }).views((e) => ({
                    get isAvailableForPlaying() {
                        if (void 0 === e.counts) return !0;
                        return e.counts.tracks > 0;
                    },
                }));
        },
        91136: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => n });
            class r extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: i = 'E_INTERNAL', data: n = {}, ...s } = t,
                        a = e || 'Internal error';
                    (super(a, s), (this.message = a), (this.code = i), (this.data = n), (this.stack = Error(a).stack), Object.setPrototypeOf(this, r.prototype));
                }
            }
            class n extends r {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...i } = {}) {
                    (super(e, { code: t, ...i }), Object.setPrototypeOf(this, n.prototype));
                }
            }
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
        94159: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => d });
            var r = i(53548),
                n = i(32384),
                s = i(92009),
                a = i(90796),
                l = i(6890),
                o = i(19025),
                c = i(58096),
                u = i(84429);
            let d = (0, s.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(a.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: s } = (0, c.j)();
                return (0, u.c)((r) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, n.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(s ?? l.Ve),
                        });
                });
            });
        },
        95756: (e, t, i) => {
            'use strict';

            i.d(t, { x: () => V });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = i(88800),
                pulseSyncMenuItems = i(19934),
                pulseSyncMenuIcons = i(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var r = i(88800),
                n = i(84961),
                s = i(53548),
                a = i(50987),
                l = i(7356),
                o = i(17392),
                c = i(18593),
                u = i(29993),
                d = i(19934),
                g = i(18143),
                m = i(29595),
                p = i(74965),
                _ = i(72288),
                v = i(66943),
                h = i(92966),
                y = i(56651),
                b = i(48749),
                A = i(22505),
                T = i(5407),
                k = i(64284),
                C = i(98427),
                f = i(57934),
                x = i(84384),
                I = i(9618),
                E = i(87762),
                L = i(95210),
                O = i(47964),
                P = i(46936),
                N = i(97956),
                S = i(98953),
                j = i(32721),
                R = i(18130),
                K = i(74648),
                w = i(52300);
            let D = (0, n.PA)((e) => {
                let { isFinished: t, onClick: i, className: n } = e,
                    { user: a } = (0, _.g)(),
                    l = (0, s.useMemo)(
                        () => (t ? (0, r.jsx)(K.A, { id: 'interface-actions.mark-all-non-listened' }) : (0, r.jsx)(K.A, { id: 'interface-actions.mark-all-listened' })),
                        [t],
                    );
                return (0, r.jsx)(d.Dr, {
                    className: n,
                    onClick: i,
                    icon: (0, r.jsx)(w.I, { variant: 'check', size: 'xxs' }),
                    disabled: !a.isAuthorized,
                    'data-test-id': o.S7.CONTEXT_MENU_MARK_ALL_LISTENED_BUTTON,
                    children: l,
                });
            });
            var M = i(93091),
                U = i(27817),
                B = i(74064),
                F = i(44988),
                z = i(15425),
                W = i(81066),
                G = i(18278),
                H = i(41918);
            // for PulseSync: BEGIN download-to-file action in the album context menu
            var pulseSyncMst = i(40753);
            let pulseSyncDownloadAlbumToFile = (0, n.PA)((e) => {
                let { album: t } = e,
                    i = (0, s.useCallback)(async () => {
                        try {
                            let { albumResource: e, modelActionsLogger: i } = (0, pulseSyncMst._$)(t),
                                r = await e.getAlbumWithTracksIds({
                                    albumId: t.id,
                                    resumeStream: !1,
                                }),
                                s = (r?.volumes || [])
                                    .flat()
                                    .map((e) => (e?.id ? ''.concat(e.id, ':').concat(t.id) : null))
                                    .filter(Boolean),
                                a = Array.isArray(t.artists)
                                    ? t.artists
                                          .map((e) => e.name)
                                          .filter(Boolean)
                                          .join(', ')
                                    : t.artistName,
                                n = [t.title];
                            (['album', 'single'].includes(t.type ?? 'album') && a && n.unshift(a),
                                s.length && window.musicDesktop?.pulsesync.downloads.tracks?.(s, t.type ?? 'album', n.join(' — ')));
                        } catch (e) {
                            try {
                                (0, pulseSyncMst._$)(t).modelActionsLogger.error(e);
                            } catch {}
                        }
                    }, [t]);
                return (0, r.jsx)(d.Dr, {
                    onClick: i,
                    disabled: !t?.id,
                    icon: (0, r.jsx)(w.I, {
                        variant: 'download',
                        size: 'xxs',
                    }),
                    children: 'Скачать в файл',
                });
            });
            // for PulseSync: END download-to-file action in the album context menu
            let V = (0, n.PA)((e) => {
                // for PulseSync WebHost: BEGIN refresh the album menu when native addon slots change
                let [, pulseSyncSetAlbumMenuRevision] = (0, s.useState)(0);
                (0, s.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'albumContextMenu') pulseSyncSetAlbumMenuRevision((revision) => revision + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    pulseSyncSetAlbumMenuRevision((revision) => revision + 1);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                // for PulseSync WebHost: END refresh the album menu when native addon slots change
                var t, i;
                let { album: n, children: K, onOpenChange: w, open: V, wrapperClassName: Y, variant: $, ...q } = e,
                    { shouldShowBuySubscriptionModal: X, showBuySubscriptionModal: Z } = (0, I.q)(),
                    {
                        settings: { isMobile: J },
                        trailer: Q,
                        user: ee,
                        experiments: et,
                        albumCPA: { isPlusCPAEnabled: ei, isPlusCPAPlayerBarEnabled: er },
                    } = (0, _.g)(),
                    en = (0, h.K)(n),
                    es = (0, y.A)(n),
                    ea = (0, f.F)(),
                    el = ''.concat(k.U.ALBUM, '-').concat(n.id),
                    eo = n.isNonMusic && $ === H.z.PAGE,
                    ec = et.checkExperiment(N.z.WebEditorsFeatures, 'on'),
                    eu = !n.isNonMusic && !et.checkExperiment(N.z.WebNextProductWithoutRecommendation, 'on'),
                    { formatMessage: ed } = (0, a.A)(),
                    eg = (0, T.P)(),
                    { pageAlbumId: em } = (0, E.T)(),
                    ep = ei({ pageAlbumId: em, albumId: n.id, isNonMusic: n.isNonMusic }),
                    e_ = er(n.id, n.isNonMusic),
                    ev = (() => {
                        let { user: e, album: t, fullscreenPlayer: i } = (0, _.g)(),
                            { notify: n } = (0, p.l)(),
                            { formatMessage: l } = (0, a.A)();
                        return (0, s.useCallback)(async () => {
                            var s, a;
                            if (!t) return;
                            let o = i.isOpened ? m.u.FULLSCREEN_ERROR : m.u.ERROR;
                            return e.isAuthorized
                                ? (await t.setListeningFinishedStatus()) !== g.T.OK
                                    ? void n((0, r.jsx)(v.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: o })
                                    : void (null == (a = t.meta) || a.updateFinished(!(null == (s = t.meta) ? void 0 : s.listeningFinished)))
                                : void n((0, r.jsx)(v.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o });
                        }, [l, n, t, e.isAuthorized, i.isOpened]);
                    })(),
                    { shareLink: eh, pathname: ey } = (0, R.b)('/album/:albumId', { params: { albumId: n.id } }),
                    eb = (0, b.A)({ entityVariant: P.D.ALBUM, urlParams: { id: n.id } }),
                    { isPlaying: eA, togglePlay: eT } = (0, O.B)({
                        seeds: null != (i = null == n ? void 0 : n.seeds) ? i : [],
                        pageIdForFrom: C.b.RADIO,
                        blockIdForFrom: el,
                        parentContextId: n.id,
                    }),
                    { utmLink: ek } = (0, x.f)({ blockId: k.U.ALBUM, contextType: c.K.Album, contextId: null == n ? void 0 : n.id }),
                    eC = (0, u.c)(() => {
                        if (X && ee.isAuthorized) return void Z();
                        !eg() && (eA || eT());
                    }),
                    ef = (0, u.c)(() => {
                        if (X && !e_) return void Z();
                        eg() || (Q.setUtmLink(ek), Q.openAlbumTrailer(n.id), ea(l.DomainObjectType.Album, String(n.id)));
                    });
                (0, L.N)(V);
                let ex = (0, s.useMemo)(() => {
                        if (!J) return (0, r.jsx)(U.L, { onClick: es, isPinned: n.isPinned });
                    }, [n.isPinned, es, J]),
                    eI = (0, s.useMemo)(() => {
                        let e = !ep && !ee.isAuthorized;
                        return n.isNonMusic
                            ? (0, r.jsx)(F.U, { onClick: en, isLiked: n.isLiked, albumType: n.type })
                            : (0, r.jsx)(M.T, { onClick: en, isLiked: n.isLiked, disabled: e });
                    }, [n.isLiked, n.type, en, n.isNonMusic, ee.isAuthorized, ep]),
                    eE = (0, s.useMemo)(() => {
                        var e;
                        if (!n.isNonMusic && (null == (e = n.trailer) ? void 0 : e.isAvailable)) return (0, r.jsx)(z.N, { onClick: ef, disabled: !n.isAvailable });
                    }, [n.isAvailable, null == (t = n.trailer) ? void 0 : t.isAvailable, n.isNonMusic, ef]),
                    eL = (0, s.useMemo)(() => {
                        if (eu) return (0, r.jsx)(W.C, { onClick: eC, disabled: !n.isAvailable || (e_ && J), variant: j.I.ALBUM, onOpenMenuChange: w });
                    }, [n.isAvailable, eC, eu, w, e_, J]),
                    eO = { variant: S.Y.ALBUM, id: n.id, title: n.title, path: ey, albumArtistName: n.artistName, albumArtistId: n.artistId };
                // for PulseSync WebHost: BEGIN album context and native addon menu item rendering
                let pulseSyncInjectAlbumMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('albumContextMenu', items, {
                        eventDetail: {
                            id: String(n.id),
                            url: ey,
                            ...(n.title
                                ? {
                                      title: String(n.title),
                                  }
                                : {}),
                        },
                        renderItem: ({ key, payload, activate }) => {
                            const label = String(payload?.label ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim();
                            if (!label || !icon) return null;
                            return (0, pulseSyncMenuJsx.jsx)(
                                pulseSyncMenuItems.Dr,
                                {
                                    icon: (0, pulseSyncMenuJsx.jsx)(pulseSyncMenuIcons.I, {
                                        variant: icon,
                                        size: 'xxs',
                                    }),
                                    onClick: () => {
                                        (activate(), w(!1));
                                    },
                                    children: label,
                                    'data-pulsesync-addon-menu-item': '',
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync WebHost: END album context and native addon menu item rendering
                return (0, r.jsxs)(d.W1, {
                    isMobile: J,
                    offsetOptions: 10,
                    open: V,
                    onOpenChange: w,
                    ariaLabel: ed({ id: 'interface-actions.context-menu' }),
                    wrapperClassName: Y,
                    containerDataTestId: o.Kq.album.ALBUM_CONTEXT_MENU,
                    ...q,
                    // for PulseSync WebHost: BEGIN inject native addon items into the album context menu
                    children: pulseSyncInjectAlbumMenuItems([
                        J && (0, r.jsx)(G.C, { getDescriptionTexts: n.getDescriptionTexts, entityId: n.id }),
                        ec && (0, r.jsx)(A.d, { entityVariant: P.D.ARTIST, adminUrl: eb }),
                        ex,
                        eI,
                        eE,
                        eL,
                        // for PulseSync: BEGIN insert the album download-to-file menu action
                        (0, r.jsx)(pulseSyncDownloadAlbumToFile, { album: n }),
                        // for PulseSync: END insert the album download-to-file menu action
                        K,
                        eo && (0, r.jsx)(D, { onClick: ev, isFinished: n.listeningFinished }),
                        (0, r.jsx)(B.H, { shareLink: eh, entityMeta: eO }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the album context menu
                });
            });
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
            i.d(t, { d: () => s });
            var r = i(40753),
                n = i(89625);
            let s = (e) => {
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
            i.d(t, { j: () => a });
            var r = i(40753),
                n = i(48109),
                s = i(12906);
            let a = (e) => {
                var t, i, a, l, o;
                e = e || {};
                let c = (0, s.m)(e.trailer);
                return (0, r.wg)({
                    isAvailable: null == (l = e.available) || l,
                    uid: e.uid,
                    uuid: null != (o = e.playlistUuid) ? o : '',
                    kind: e.kind,
                    title: e.title,
                    coverUri: (null == e || null == (t = e.cover) ? void 0 : t.uri) || (null == e || null == (a = e.cover) || null == (i = a.itemsUri) ? void 0 : i[0]),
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
        99279: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => O });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                l = i(74648);
            i(30282);
            var o = i(7356),
                c = i(15816),
                u = i(94159),
                d = i(65338),
                g = i(96817),
                m = i(52300),
                p = i(29504),
                _ = i(44230),
                v = i(4370),
                h = i(72288),
                y = i(97956),
                b = i(56248),
                A = i(90688),
                T = i(78940);
            let k = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var C = i(96856),
                f = i.n(C);
            let x = (0, s.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: s } = e,
                    { slam: a } = (0, h.g)(),
                    { contentRef: o } = (0, _.g)(),
                    c = (0, T.Z)(v.Z.mymusicDownloadsTracks.href);
                return (0, r.jsxs)('div', {
                    className: (0, n.$)(f().root, t),
                    children: [
                        i &&
                            (0, r.jsx)(b.L, {
                                withBackwardFallback: '/',
                                className: (0, n.$)(f().navigation, { [f().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: s,
                            }),
                        (0, r.jsxs)('div', {
                            className: (0, n.$)(f().content, { [f().content_shrink]: !i }),
                            children: [
                                (0, r.jsx)(A._V, { className: f().image, src: k.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, r.jsxs)('div', {
                                    className: f().message,
                                    children: [
                                        (0, r.jsx)(p.DZ, {
                                            className: f().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, r.jsx)(l.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, r.jsx)(p.HL, {
                                            className: f().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, r.jsx)(l.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                a.hasDownloadedTracks &&
                                    (0, r.jsx)(g.$, {
                                        className: f().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, r.jsx)(p.HL, {
                                            className: f().buttonText,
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
            var I = i(9184),
                E = i.n(I);
            let L = (0, s.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: s } = e,
                        d = (0, a.useContext)(h.P),
                        { contentRef: A } = (0, _.g)(),
                        T = null == d ? void 0 : d.experiments.checkExperiment(y.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let k = (0, u.I)(),
                        C = (0, a.useCallback)(() => {
                            (k({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = v.Z.main.href));
                        }, [k]);
                    return T
                        ? (0, r.jsx)(x, { className: t, withBackwardControl: i, onBack: s })
                        : (0, r.jsxs)('div', {
                              className: (0, n.$)(E().root, t),
                              children: [
                                  i &&
                                      (0, r.jsx)(b.L, {
                                          withBackwardFallback: '/',
                                          className: (0, n.$)(E().navigation, { [E().navigation_desktop]: !A }),
                                          withForwardControl: !1,
                                          onBackwardClick: s,
                                      }),
                                  (0, r.jsxs)('div', {
                                      className: (0, n.$)(E().content, { [E().content_shrink]: !i }),
                                      children: [
                                          (0, r.jsx)(m.I, { className: E().icon, variant: 'attention', size: 'xxl' }),
                                          (0, r.jsx)(p.DZ, {
                                              className: (0, n.$)(E().title, E().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, r.jsx)(l.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, r.jsxs)(p.HL, {
                                              className: (0, n.$)(E().text, E().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, r.jsx)(l.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, r.jsx)(g.$, {
                                              onClick: C,
                                              className: E().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, r.jsxs)(p.HL, {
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
                O = (e) =>
                    (0, r.jsx)(d.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, r.jsx)(L, { ...e }),
                    });
            O.displayName = 'SomethingWentWrong';
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 2828, 9801, 8809, 1713, 4988, 4829, 1191, 6676, 1480, 6706, 4771, 4487, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 2837, 4732, 9087,
                1598, 6719, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 2088, 8979, 763, 2670, 7358,
            ],
            () => e((e.s = 25190)),
        ),
            (_N_E = e.O()));
    },
]);

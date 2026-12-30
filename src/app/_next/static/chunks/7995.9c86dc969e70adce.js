(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7995],
    {
        6648: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => n });
            let n = (e) => Array.from(new Set(e)).sort();
        },
        7887: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { E: () => n }),
                (function (e) {
                    ((e.KIDS = 'kids'), (e.BOOKMATE = 'bookmate'));
                })(n || (n = {})));
        },
        9213: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => u });
            var n = i(40753),
                r = i(60338),
                a = i(86250),
                l = i(87895),
                s = i(80124),
                o = i(97565),
                d = i(41978);
            let u = n.gK.union(d.r, r.d, l._, s.r, o.i, a.D);
        },
        17908: (e) => {
            e.exports = {
                root: 'WheelMobileBlades_root__OW0_F',
                wide: 'WheelMobileBlades_wide__C4KRy',
                fallback: 'WheelMobileBlades_fallback__Kp4pu',
                shader: 'WheelMobileBlades_shader__Sgaj0',
                body: 'WheelMobileBlades_body__gq8CQ',
                deck: 'WheelMobileBlades_deck__c8gIV',
                deckFading: 'WheelMobileBlades_deckFading__c3_ii',
                carousel: 'WheelMobileBlades_carousel__nAeV_',
                'wheel-cards-in': 'WheelMobileBlades_wheel-cards-in__ZK1yU',
                slide: 'WheelMobileBlades_slide__QftBY',
                slide_disabled: 'WheelMobileBlades_slide_disabled__vvLOl',
                content: 'WheelMobileBlades_content__6HcYC',
                shimmers: 'WheelMobileBlades_shimmers__nVST5',
                shimmer: 'WheelMobileBlades_shimmer__sEdCI',
                baseContent: 'WheelMobileBlades_baseContent__VAZJv',
                shimmersVisible: 'WheelMobileBlades_shimmersVisible__yPDat',
                shimmerOutside: 'WheelMobileBlades_shimmerOutside__ssj7Y',
                shimmerCenter: 'WheelMobileBlades_shimmerCenter__AxIYG',
                shimmerCover: 'WheelMobileBlades_shimmerCover__DSvJf',
                shimmerTitle: 'WheelMobileBlades_shimmerTitle__vONdP',
            };
        },
        20775: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => r });
            var n = i(62837);
            let r = (e, t) => !e && !!(t && (0, n.Ve)(t, n.Yw.MODAL));
        },
        23744: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => s });
            var n = i(40753),
                r = i(50633);
            let a = ['Safari', 'MobileSafari'],
                l = ['iOS', 'MacOS'],
                s = n.gK.model('DomainTrailerEntity', { available: n.gK.boolean }).views((e) => ({
                    get isAvailable() {
                        if (!(0, n._n)(e)) return !1;
                        let { settings: t } = (0, r.M)(e);
                        if (
                            !(null == t ? void 0 : t.browserInfo) ||
                            ((e) => {
                                let t = e.version ? Number(e.version.split('.')[0]) : void 0;
                                return !!(e.name && a.includes(e.name) && e.OSFamily && l.includes(e.OSFamily) && t && t < 18);
                            })(t.browserInfo)
                        )
                            return !1;
                        return e.available;
                    },
                }));
        },
        24739: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => K });
            var n = i(40753),
                r = i(80822),
                a = i(64485),
                l = i(7887),
                s = i(19388),
                o = i(90544),
                d = i(62390),
                u = i(88797),
                c = i(50633),
                g = i(85587),
                h = i(62697),
                m = i(23744),
                v = i(97335),
                b = i(38514),
                f = i(88943),
                y = i(8413);
            let p = n.gK.model('AlbumActionButton', { text: n.gK.string, url: n.gK.string, color: n.gK.string }),
                K = n.gK
                    .compose(
                        n.gK.model({
                            id: n.gK.number,
                            title: n.gK.string,
                            artists: n.gK.maybe(n.gK.array(o.P)),
                            chart: n.gK.maybe(d.I),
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
                            actionButton: n.gK.maybe(p),
                        }),
                        v.t,
                        h.E,
                    )
                    .views((e) => {
                        let t = {
                            get artistNames() {
                                var i;
                                return null == (i = e.artists) ? void 0 : i.map((e) => e.name).join(', ');
                            },
                            get artistName() {
                                var s, o, d, h;
                                if (null == (o = e.artists) || null == (s = o[0]) ? void 0 : s.various) return;
                                return null == (h = e.artists) || null == (d = h[0]) ? void 0 : d.name;
                            },
                            get artistIds() {
                                var m;
                                return null == (m = e.artists) ? void 0 : m.map((e) => e.id);
                            },
                            get artistId() {
                                var v, p;
                                return null == (p = e.artists) || null == (v = p[0]) ? void 0 : v.id;
                            },
                            get url() {
                                let { href: t } = (0, b.L)(e.id);
                                return t;
                            },
                            get isLiked() {
                                if (!(0, n._n)(e)) return !1;
                                let { library: t } = (0, c.M)(e);
                                return null == t ? void 0 : t.isAlbumLiked(e.id);
                            },
                            get pinId() {
                                return (0, f.i)(e.id);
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
                                return (0, y.a)(e.type);
                            },
                            get mainObjectType() {
                                if (t.isPodcast) return r.DomainObjectType.Podcast;
                                if (t.isAudiobook || t.isFairyTale) return r.DomainObjectType.Audiobook;
                                return r.DomainObjectType.Album;
                            },
                            get isPinned() {
                                if (!(0, n._n)(e)) return !1;
                                let { pinsCollection: t } = (0, c.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isCoverRestrictedByContentSettings() {
                                if (!(0, n._n)(e) || t.isFairyTale || !(0, u.y)(e.disclaimers)) return !1;
                                return (0, c.M)(e).settings.isContentRestrictionActive;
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
                                var K;
                                return !e.isAvailable && (e.availableForPremiumUsers || !!(null == (K = e.availableForOptions) ? void 0 : K.includes(l.E.BOOKMATE)));
                            },
                            get shouldShowBooksBadge() {
                                var _;
                                return !!(
                                    e.bookmateOptionRequired ||
                                    (!e.availableForPremiumUsers && (null == (_ = e.availableForOptions) ? void 0 : _.includes(l.E.BOOKMATE)))
                                );
                            },
                            getDisclaimerEntityRef: (i) => ({ entityType: null != i ? i : t.isPodcast ? g.n.PODCAST : g.n.ALBUM, entityId: e.id }),
                        };
                        return t;
                    })
                    .actions((e) => ({
                        toggleLike: (0, n.L3)(function* () {
                            if (!(0, n._n)(e)) return;
                            let { library: t, user: i } = (0, c.M)(e);
                            if (i.isAuthorized) {
                                let r = yield t.toggleAlbumLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, n._n)(e) && r === s.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), r);
                            }
                        }),
                        togglePin: (0, n.L3)(function* () {
                            if (!(0, n._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, c.M)(e);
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
        34407: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => n });
            let n = 100;
        },
        36600: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => o });
            var n = i(40753),
                r = i(11719),
                a = i(64165),
                l = i(50633),
                s = i(97956);
            let o = n.gK
                .model('BaseWheelItem', {
                    id: n.gK.string,
                    index: n.gK.number,
                    type: n.gK.enumeration(Object.values(r.D)),
                    style: n.gK.maybe(n.gK.string),
                    description: n.gK.maybe(n.gK.string),
                })
                .views((e) => ({
                    getKey: (t) => ''.concat(t, '_').concat(e.id),
                    get isDisabled() {
                        let { experiments: t } = (0, l.M)(e);
                        return [r.D.WAVE, r.D.SETTING].includes(e.type) && t.checkExperiment(s.z.WebNextProductWithoutRecommendation, 'on');
                    },
                    get isPlayable() {
                        if (!(0, n._n)(e)) return !1;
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
                        if (!(0, n._n)(e)) return;
                        let { wheel: t } = (0, l.M)(e);
                        t && (0, n.p7)(e) && (0, n.PA)(e) === t.items && t.addFeedback(a.z.VIEW, e.type, e.id, e.index);
                    },
                    handleFeedbackClick() {
                        if (!(0, n._n)(e)) return;
                        let { wheel: t } = (0, l.M)(e);
                        if (!t || !(0, n.p7)(e) || (0, n.PA)(e) !== t.items) return;
                        let i = t.addFeedback(a.z.CLICK, e.type, e.id, e.index);
                        e.isPlayable ||
                            i.then(() => {
                                (0, n._n)(t) && t.sendFeedbacks();
                            });
                    },
                }));
        },
        39339: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => f });
            var n = i(40753),
                r = i(89916),
                a = i(91927),
                l = i(19388),
                s = i(50633),
                o = i(27506),
                d = i(67174),
                u = i(23744),
                c = i(97335),
                g = i(67318),
                h = i(34407),
                m = i(554),
                v = i(18243),
                b = i(99007);
            let f = n.gK
                .compose(
                    n.gK.model({
                        uuid: n.gK.string,
                        isAvailable: n.gK.boolean,
                        revision: n.gK.maybe(n.gK.number),
                        uid: n.gK.number,
                        kind: n.gK.number,
                        title: n.gK.maybe(n.gK.string),
                        coverUri: n.gK.maybe(n.gK.string),
                        tracksCount: n.gK.maybe(n.gK.number),
                        averageColor: n.gK.maybe(n.gK.string),
                        generatedPlaylistType: n.gK.maybe(n.gK.string),
                        personalColor: n.gK.maybeNull(n.gK.number),
                        visibility: n.gK.maybe(n.gK.string),
                        trailer: n.gK.maybe(u.a),
                    }),
                    c.t,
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
                        return e.visibility === a.L.PUBLIC;
                    },
                    get isLiked() {
                        if (!(0, n._n)(e)) return !1;
                        let { library: t } = (0, s.M)(e);
                        return t.isPlaylistLiked((0, m.m)(e));
                    },
                    get pinId() {
                        return (0, v.f)(e);
                    },
                    get id() {
                        return (0, m.m)(e);
                    },
                    get isPinned() {
                        if (!(0, n._n)(e)) return !1;
                        let { pinsCollection: t } = (0, s.M)(e);
                        return t.isPinned(this.pinId);
                    },
                    get isOwnPlaylist() {
                        let { user: t } = (0, s.M)(e);
                        return !!(t.isAuthorized && e.uid && t.account.data.uid && e.uid === t.account.data.uid);
                    },
                    get canUserChange() {
                        if (!(0, n._n)(e)) return !1;
                        return this.isOwnPlaylist && !this.isFavouritePlaylist;
                    },
                    get isOwnFavouritePlaylist() {
                        if (!(0, n._n)(e)) return !1;
                        return this.isFavouritePlaylist && this.isOwnPlaylist;
                    },
                }))
                .actions((e) => ({
                    toggleLike: (0, n.L3)(function* () {
                        if (!(0, n._n)(e)) return;
                        let { library: t, user: i } = (0, s.M)(e);
                        if (i.isAuthorized) {
                            let r = yield t.togglePlaylistLike({ userId: i.account.data.uid, entityId: e.id, ownerId: e.uid, kindId: e.kind });
                            return ((0, n._n)(e) && r === l.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), r);
                        }
                    }),
                    togglePin: (0, n.L3)(function* () {
                        if (!(0, n._n)(e)) return;
                        let { pinsCollection: t, user: i } = (0, s.M)(e);
                        if (i.isAuthorized) return yield t.togglePlaylistPin({ uid: e.uid, kind: e.kind }, e.pinId);
                    }),
                    changePlaylist: (0, n.L3)(function* (t) {
                        if (!(0, n._n)(e)) return g.Y.ERROR;
                        let { usersResource: i, modelActionsLogger: a } = (0, n._$)(e);
                        try {
                            var l, s;
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            let result = yield i.changePlaylistRelative({ userId: e.uid, diff: t, revision: null != (l = e.revision) ? l : 0, playlistKind: e.kind });
                            if (!(0, n._n)(e)) return g.Y.ERROR;
                            // for PulseSync: END preserve playlist revision and availability after edits
                            // for PulseSync: BEGIN keep playlist track counts for append-to-end insertion
                            Number.isSafeInteger(result.trackCount) && result.trackCount >= 0 && (e.tracksCount = result.trackCount);
                            // for PulseSync: END keep playlist track counts for append-to-end insertion
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            return ((e.revision = result.revision), (e.isAvailable = null == (s = result.available) || s), g.Y.OK);
                            // for PulseSync: END preserve playlist revision and availability after edits
                        } catch (e) {
                            if ((a.error(e), e && 'object' == typeof e && 'statusCode' in e && e.statusCode === r.X1.PRECONDITION_FAILED)) return g.Y.RELOAD;
                            return g.Y.ERROR;
                        }
                    }),
                    changeTitle: (0, n.L3)(function* (t) {
                        if (!(0, n._n)(e)) return o.F.ERROR;
                        if (e.title === t) return o.F.OK;
                        let { usersResource: i, modelActionsLogger: r } = (0, n._$)(e);
                        if (e.canUserChange) {
                            if (t.length < 1 || t.length > h.k) return o.F.ERROR;
                            let n = e.title;
                            e.title = t;
                            try {
                                let r = yield i.changePlaylistTitle({ title: t, userId: e.uid, playlistKind: e.kind });
                                if (!(null == r ? void 0 : r.title)) return ((e.title = n), o.F.ERROR);
                                return ((e.title = r.title), o.F.OK);
                            } catch (t) {
                                ((e.title = n), r.error(t));
                            }
                        }
                        return o.F.ERROR;
                    }),
                    deletePlaylist: (0, n.L3)(function* () {
                        if (!(0, n._n)(e) || !e.canUserChange) return o.F.ERROR;
                        let { pinsCollection: t } = (0, s.M)(e),
                            { usersResource: i, modelActionsLogger: r } = (0, n._$)(e);
                        try {
                            return (yield i.deletePlaylist({ userId: e.uid, playlistKind: e.kind }), t.isPinned(e.pinId) && t.deletePin(e.pinId), o.F.OK);
                        } catch (e) {
                            r.error(e);
                        }
                        return o.F.ERROR;
                    }),
                    toggleVisibility: (0, n.L3)(function* (t) {
                        if (!(0, n._n)(e) || (!e.canUserChange && !e.isOwnFavouritePlaylist)) return o.F.ERROR;
                        let { usersResource: i, modelActionsLogger: r } = (0, n._$)(e),
                            { user: l } = (0, s.M)(e),
                            d = e.visibility,
                            u = e.isPublic ? a.L.PRIVATE : a.L.PUBLIC;
                        t && (u = t);
                        try {
                            return (
                                (e.visibility = u),
                                e.isOwnFavouritePlaylist
                                    ? yield l.setSettings({ userMusicVisibility: u })
                                    : yield i.togglePlaylistVisibility({ visibility: u, userId: e.uid, playlistKind: e.kind }),
                                o.F.OK
                            );
                        } catch (e) {
                            r.error(e);
                        }
                        return ((e.visibility = d), o.F.ERROR);
                    }),
                    // for PulseSync: BEGIN playlist model download-to-file action
                    downloadToFile: (0, n.L3)(function* () {
                        if (!(0, n._n)(e)) return;
                        let { usersResource: resource, modelActionsLogger: logger } = (0, n._$)(e);
                        try {
                            let { tracks = [] } = yield resource.getPlaylistWithTracksIds({
                                userId: String(e.uid),
                                playlistKind: e.kind,
                                resumeStream: !1,
                            });
                            if (!(0, n._n)(e)) return;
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
        41039: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { Q: () => n }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(n || (n = {})));
        },
        41814: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => c });
            var n = i(40753),
                r = i(80989),
                a = i(27673),
                l = i(50633),
                s = i(97956),
                o = i(90420),
                d = i(63425);
            let u = n.gK.model('VibeAgent', { animationUri: n.gK.string, cover: d.$, entityType: n.gK.maybe(n.gK.string) }),
                c = n.gK
                    .model('Vibe', {
                        title: n.gK.optional(n.gK.string, ''),
                        description: n.gK.maybe(n.gK.string),
                        seeds: n.gK.array(n.gK.string),
                        imageUrl: n.gK.maybe(n.gK.string),
                        animationUrl: n.gK.maybe(n.gK.string),
                        backgroundImageUrl: n.gK.maybe(n.gK.string),
                        backgroundColor: n.gK.maybe(n.gK.string),
                        type: n.gK.maybe(n.gK.string),
                        colors: n.gK.maybe(n.gK.model({ average: n.gK.maybe(n.gK.string), waveText: n.gK.maybe(n.gK.string) })),
                        agent: n.gK.maybe(u),
                    })
                    .views((e) => {
                        let t = {
                            get stationId() {
                                var i;
                                return null != (i = e.seeds[0]) ? i : '';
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
                                if (!(0, n._n)(e)) return !1;
                                let { pinsCollection: t } = (0, l.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isLikeEnabled() {
                                return e.seeds.length > 0 && e.seeds.every((e) => e !== o.M1 && e !== o.yx && !e.startsWith('playlist:'));
                            },
                            get isShareEnabled() {
                                return t.isLikeEnabled && t.stationType !== o.q7 && t.stationType !== o.N7;
                            },
                            get isLiked() {
                                if (!(0, n._n)(e)) return !1;
                                let { library: t } = (0, l.M)(e);
                                return t.isVibeLiked(e.seeds);
                            },
                            get stationType() {
                                var d, u;
                                return null != (u = null == (d = t.stationId) ? void 0 : d.split(':')[0]) ? u : '';
                            },
                            get isMix() {
                                return e.type === a.y.MIX;
                            },
                            get isQ2V() {
                                return e.type === a.y.Q2V;
                            },
                            get shouldShowAgent() {
                                if (!(0, n._n)(e)) return !1;
                                let { experiments: t } = (0, l.M)(e);
                                return t.checkExperiment(s.z.WebNextWaveAgentExperiment, 'on');
                            },
                            get cover() {
                                return (0, n.wg)({ uri: e.imageUrl, color: e.backgroundColor });
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getKey: (t) => ''.concat(t, '_').concat(e.seeds[0]),
                        togglePin: (0, n.L3)(function* () {
                            if (!(0, n._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, l.M)(e);
                            if (i.isAuthorized) return yield t.toggleVibePin({ seeds: e.seeds }, e.pinId);
                        }),
                        toggleLike: (0, n.L3)(function* () {
                            if (!(0, n._n)(e) || !e.isLikeEnabled) return;
                            let { library: t, user: i } = (0, l.M)(e);
                            if (i.isAuthorized) return yield t.toggleVibeLike({ seeds: [...e.seeds] });
                        }),
                        getDescription() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                            if (!(0, n._n)(e)) return t;
                            let { experiments: i } = (0, l.M)(e);
                            return i.checkExperiment(s.z.WebNextVibeDescription, 'on') && void 0 !== (null == e ? void 0 : e.description) ? e.description : t;
                        },
                    }));
        },
        41978: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => l });
            var n = i(40753),
                r = i(11719),
                a = i(41814);
            let l = i(36600)
                .B.props({ type: n.gK.literal(r.D.WAVE), data: a.G })
                .views((e) => ({ getKey: (t) => e.data.getKey(t) }));
        },
        50633: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => r });
            var n = i(40753);
            let r = (e) => {
                let t = (0, n.Zn)(e);
                if (((e) => 'object' == typeof e && null !== e && 'isRootModel' in e && !0 === e.isRootModel)(t)) return t;
                let { rootStore: i } = (0, n._$)(e);
                return i || t;
            };
        },
        57995: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { WheelWithBlades: () => eh }));
            var n = i(88800),
                r = i(43272),
                a = i(65724),
                l = i(96706),
                s = i(84961),
                o = i(53548),
                d = i(50987),
                u = i(61758),
                c = i(44361),
                g = i(48686),
                h = i(17392),
                m = i(11719),
                v = i(18755),
                b = i(10997),
                f = i(90860),
                y = i(44230),
                p = i(35948),
                K = i(98154),
                _ = i(8962),
                I = i(9630),
                w = i(72288),
                A = i(66563),
                P = i(11438),
                L = i(40753),
                k = i(50633),
                x = i(74773),
                T = i(59497),
                S = i(9213);
            let C = L.gK
                .compose(
                    'WheelMobileBladesModel',
                    L.gK.model({ fadingOutWheelId: L.gK.maybe(L.gK.string), fadingOutItems: L.gK.array(S.i), fadingOutActiveIndex: L.gK.optional(L.gK.number, 0) }),
                    T.X,
                )
                .views((e) => ({
                    getDeck: (t, i, n, r) =>
                        e.isLoading
                            ? !r && void 0 !== e.fadingOutWheelId && e.fadingOutItems.length
                                ? { wheelId: e.fadingOutWheelId, items: e.fadingOutItems, activeIndex: e.fadingOutActiveIndex }
                                : void 0
                            : i.length
                              ? { wheelId: t, items: i, activeIndex: n }
                              : void 0,
                }))
                .actions((e) => ({
                    startLoading: (t, i, n, r) => {
                        ((e.loadingState = x.G.PENDING),
                            (e.fadingOutWheelId = i || !n.length ? void 0 : t),
                            (e.fadingOutItems = (0, L.wg)(i ? [] : n)),
                            (e.fadingOutActiveIndex = r));
                    },
                    hideCards: () => {
                        e.fadingOutWheelId = void 0;
                    },
                    clearFadingOutItems: () => {
                        e.fadingOutItems.clear();
                    },
                    finishLoading: () => {
                        ((e.loadingState = x.G.IDLE), (e.fadingOutWheelId = void 0));
                    },
                }));
            var O = i(33580),
                M = i(9519);
            let E = '\n    #ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    #else\n    precision mediump float;\n    #endif\n',
                R = '\n    '.concat(
                    E,
                    '\n    uniform float uHeightScale;\n    attribute vec2 aPosition;\n    varying vec2 vUv;\n\n    void main() {\n        vUv = aPosition * vec2(0.5, -0.5) + 0.5;\n        // Keep the blade geometry in the unstretched content coordinates.\n        vUv.y *= uHeightScale;\n        gl_Position = vec4(aPosition, 0.0, 1.0);\n    }\n',
                ),
                D = '\n    '.concat(
                    E,
                    '\n    varying vec2 vUv;\n\n    uniform vec3 uPrimary;\n    uniform vec3 uSecondary;\n    uniform vec3 uShadow;\n    uniform vec2 uPixelSize;\n    uniform float uWidth;\n    uniform float uHeightScale;\n    uniform float uSlideWidth;\n    uniform float uPhase;\n    uniform float uSelectedPosition;\n    uniform float uHighlight;\n    uniform float uActiveContextHighlight;\n    uniform float uSingle;\n    uniform float uLikeProgress;\n\n    float selectedBlade(float blade) {\n        return (1.0 - step(0.5, abs(blade + uPhase - uSelectedPosition))) * uHighlight;\n    }\n\n    vec4 shadeBlade(float blade, float localX, float side, float light, float fade) {\n        float facing = clamp(blade + uPhase, -1.0, 1.0);\n        float wall = 1.0 - smoothstep(0.0, 0.32, 0.5 - abs(localX));\n        wall *= 1.0 - 0.65 * max(-side * facing, 0.0);\n        float selected = selectedBlade(blade);\n        float wallLight = wall * (0.48 + 0.20 * selected);\n        float tint = (0.24 + wallLight + 0.06 * selected) * light;\n        float opacity = 0.50 + 0.33 * wall + 0.08 * selected;\n\n        // Fill the active context across the blade, including the recess between its lit walls.\n        float activeContext = selected * uActiveContextHighlight;\n        tint = mix(tint, (0.82 + 0.13 * wall) * light, activeContext);\n        float alpha = fade * mix(opacity, 0.84 + 0.13 * wall, activeContext);\n        alpha *= 1.0 - uSingle * step(0.5, abs(blade));\n\n        // Light the walls of the blade while leaving its recessed center in shadow.\n        vec3 recess = uShadow;\n        vec3 illuminatedWall = mix(uPrimary, uSecondary, 0.06);\n        return vec4(mix(recess, illuminatedWall, tint) * alpha, alpha);\n    }\n\n    void main() {\n        // The upper edges lean towards the hub and round into parallel walls.\n        const float shoulderLength = 0.32;\n        const float hubWidth = 0.64;\n        float shoulderProgress = clamp((vUv.y - 0.04) / shoulderLength, 0.0, 1.0);\n        float shoulder = mix(hubWidth, 1.0, smoothstep(0.0, 1.0, shoulderProgress));\n        float pitch = uSlideWidth * shoulder;\n        float position = (vUv.x - 0.5) / pitch - uPhase;\n        float blade = floor(position + 0.5);\n        float localX = position - blade;\n        float side = localX < 0.0 ? -1.0 : 1.0;\n        float adjacent = blade + side;\n        float edgeDistance = max(0.0, 0.5 - abs(localX)) * pitch * uWidth;\n\n        // Measure how far the slanted boundary travels across one screen pixel.\n        float shoulderSlope = 6.0 * (1.0 - hubWidth) / shoulderLength * shoulderProgress * (1.0 - shoulderProgress);\n        float edgeSlope = (blade + uPhase + 0.5 * side) * uSlideWidth * shoulderSlope;\n        float pixelRadius = 0.5 * (uPixelSize.x + abs(edgeSlope) * uPixelSize.y * uHeightScale) * uWidth;\n\n        float fadeStart = uHeightScale > 1.0 ? 0.925714286 : 0.80;\n        float lightStart = uHeightScale > 1.0 ? 0.72 : 0.64;\n        float fade = smoothstep(0.07, 0.40, vUv.y) * (1.0 - smoothstep(fadeStart, uHeightScale, vUv.y));\n        float light = smoothstep(0.14, 0.32, vUv.y) * (1.0 - smoothstep(lightStart, uHeightScale, vUv.y));\n        vec4 surface = shadeBlade(blade, localX, side, light, fade);\n\n        if (edgeDistance < pixelRadius) {\n            // Neighbouring faces have different lighting. Filter their join as well as the bright rim.\n            float coverage = 0.5 + 0.5 * edgeDistance / pixelRadius;\n            vec4 other = shadeBlade(adjacent, -0.5 * side, -side, light, fade);\n            surface = mix(other, surface, coverage);\n        }\n\n        const float rimRadius = 0.5;\n        if (edgeDistance < pixelRadius + rimRadius) {\n            float rimCoverage =\n                max(0.0, min(edgeDistance + pixelRadius, rimRadius) - max(edgeDistance - pixelRadius, -rimRadius)) /\n                (2.0 * pixelRadius);\n            float selectedEdge = max(selectedBlade(blade), selectedBlade(adjacent));\n            float rim = rimCoverage * smoothstep(0.11, 0.35, vUv.y) * (1.0 - smoothstep(0.42, 0.81, vUv.y));\n            rim *= mix(0.44 + 0.17 * selectedEdge, 0.64, selectedEdge * uActiveContextHighlight);\n            rim *= 1.0 - uSingle * step(0.5, min(abs(blade), abs(adjacent)));\n            vec3 rimColor = mix(uSecondary, vec3(0.90), 0.22);\n            surface = vec4(rimColor * rim, rim) + surface * (1.0 - rim);\n        }\n\n        if (uLikeProgress >= 0.0) {\n            float waveY = mix(-0.3, uHeightScale + 0.3, uLikeProgress);\n            float wave = 1.0 - smoothstep(0.0, 0.3, abs(vUv.y - waveY));\n            wave *= smoothstep(0.0, 0.12, uLikeProgress) * (1.0 - smoothstep(0.7, 1.0, uLikeProgress));\n            float edgeGlow = 1.0 - smoothstep(0.0, 8.0, edgeDistance);\n            float reaction = 0.72 * wave * edgeGlow * fade;\n            reaction *= 1.0 - uSingle * step(0.5, min(abs(blade), abs(adjacent)));\n            vec3 reactionColor = mix(uSecondary, vec3(1.0), 0.65);\n            surface = vec4(reactionColor * reaction, reaction) + surface * (1.0 - reaction);\n        }\n\n        float ambient = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.16, 0.92, vUv.y));\n        ambient *= 1.0 - smoothstep(0.05, 0.70, abs(vUv.x - 0.5));\n        float ambientAlpha = 0.22 * ambient;\n        vec3 ambientColor = mix(uShadow * 0.70, uPrimary, 0.06);\n        gl_FragColor = surface + vec4(ambientColor * ambientAlpha, ambientAlpha) * (1.0 - surface.a);\n    }\n',
                ),
                j = (e, t, i) => {
                    let n = e.createShader(t);
                    return n ? (e.shaderSource(n, i), e.compileShader(n), e.getShaderParameter(n, e.COMPILE_STATUS) ? n : (e.deleteShader(n), null)) : null;
                },
                W = (e, t) => {
                    let i;
                    return (n) => {
                        n !== i && (e.uniform1f(t, n), (i = n));
                    };
                },
                B = (e, t) => {
                    let i, n, r;
                    return (a) => {
                        let { r: l, g: s, b: o } = a;
                        (l === i && s === n && o === r) || (e.uniform3f(t, l / 255, s / 255, o / 255), (i = l), (n = s), (r = o));
                    };
                },
                F = (e) => {
                    let t = e.getContext('webgl', { alpha: !0, antialias: !1, depth: !1, premultipliedAlpha: !0 });
                    if (!t) return null;
                    let i = ((e) => {
                            let t = j(e, e.VERTEX_SHADER, R),
                                i = j(e, e.FRAGMENT_SHADER, D),
                                n = e.createProgram();
                            return (
                                n && t && i && (e.attachShader(n, t), e.attachShader(n, i), e.linkProgram(n)),
                                e.deleteShader(t),
                                e.deleteShader(i),
                                n && e.getProgramParameter(n, e.LINK_STATUS) ? n : (e.deleteProgram(n), null)
                            );
                        })(t),
                        n = t.createBuffer();
                    if (!i || !n) return (t.deleteProgram(i), t.deleteBuffer(n), null);
                    let r = t.getAttribLocation(i, 'aPosition'),
                        a = t.getUniformLocation(i, 'uWidth'),
                        l = t.getUniformLocation(i, 'uPixelSize'),
                        s = {
                            primary: B(t, t.getUniformLocation(i, 'uPrimary')),
                            secondary: B(t, t.getUniformLocation(i, 'uSecondary')),
                            shadow: B(t, t.getUniformLocation(i, 'uShadow')),
                            slideWidth: W(t, t.getUniformLocation(i, 'uSlideWidth')),
                            heightScale: W(t, t.getUniformLocation(i, 'uHeightScale')),
                            phase: W(t, t.getUniformLocation(i, 'uPhase')),
                            selectedPosition: W(t, t.getUniformLocation(i, 'uSelectedPosition')),
                            highlight: W(t, t.getUniformLocation(i, 'uHighlight')),
                            activeContextHighlight: W(t, t.getUniformLocation(i, 'uActiveContextHighlight')),
                            single: W(t, t.getUniformLocation(i, 'uSingle')),
                            likeProgress: W(t, t.getUniformLocation(i, 'uLikeProgress')),
                        };
                    return (
                        t.useProgram(i),
                        t.bindBuffer(t.ARRAY_BUFFER, n),
                        t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), t.STATIC_DRAW),
                        t.enableVertexAttribArray(r),
                        t.vertexAttribPointer(r, 2, t.FLOAT, !1, 0, 0),
                        {
                            resize: (i, n) => {
                                let r = Math.min(window.devicePixelRatio, 3, Math.sqrt(52e4 / (i * n))),
                                    s = Math.max(1, Math.round(i * r)),
                                    o = Math.max(1, Math.round(n * r));
                                ((e.width === s && e.height === o) || ((e.width = s), (e.height = o)),
                                    t.viewport(0, 0, s, o),
                                    t.uniform1f(a, i),
                                    t.uniform2f(l, 1 / s, 1 / o));
                            },
                            draw: (e, i) => {
                                let {
                                    phase: n,
                                    slideWidth: r,
                                    heightScale: a,
                                    selectedPosition: l,
                                    highlightActiveContext: o,
                                    primary: d,
                                    secondary: u,
                                    shadow: c,
                                    dimmed: g,
                                    single: h,
                                } = e;
                                (s.primary(d),
                                    s.secondary(u),
                                    s.shadow(c),
                                    s.slideWidth(r),
                                    s.heightScale(null != a ? a : 1),
                                    s.phase(h ? 0 : n - Math.round(n)),
                                    s.selectedPosition(null != l ? l : 0),
                                    s.highlight(g || void 0 === l ? 0 : 1),
                                    s.activeContextHighlight(o && !g ? 1 : 0),
                                    s.single(+!!h),
                                    s.likeProgress(i),
                                    t.drawArrays(t.TRIANGLE_STRIP, 0, 4));
                            },
                            destroy: () => {
                                (t.deleteBuffer(n), t.deleteProgram(i));
                            },
                        }
                    );
                },
                N = (e, t) => e.r === t.r && e.g === t.g && e.b === t.b,
                U = (e, t, i) => ({ r: e.r + (t.r - e.r) * i, g: e.g + (t.g - e.g) * i, b: e.b + (t.b - e.b) * i }),
                V = (e, t) => {
                    let { from: i, target: n, startedAt: r } = e,
                        a = Math.min(1, (t - r) / 420),
                        l = a * a * (3 - 2 * a);
                    return { primary: U(i.primary, n.primary, l), secondary: U(i.secondary, n.secondary, l), shadow: U(i.shadow, n.shadow, l) };
                };
            class z {
                cancel() {
                    null !== this.frameId && (window.cancelAnimationFrame(this.frameId), (this.frameId = null));
                }
                constructor(e, t, i) {
                    ((0, M._)(this, 'canvas', void 0),
                        (0, M._)(this, 'readFrame', void 0),
                        (0, M._)(this, 'canDraw', void 0),
                        (0, M._)(this, 'surface', void 0),
                        (0, M._)(this, 'observer', void 0),
                        (0, M._)(this, 'frameId', null),
                        (0, M._)(this, 'width', 0),
                        (0, M._)(this, 'height', 0),
                        (0, M._)(this, 'needsResize', !1),
                        (0, M._)(this, 'palette', void 0),
                        (0, M._)(this, 'paletteTransition', void 0),
                        (0, M._)(this, 'likeStartedAt', void 0),
                        (0, M._)(this, 'render', (e) => {
                            var t, i, n;
                            this.frameId = null;
                            let { canDraw: r, readFrame: a } = this;
                            if (!(this.surface && this.width && this.height && r())) return void (this.likeStartedAt = void 0);
                            let l = a();
                            if (!this.palette || l.reducedMotion) ((this.palette = l), (this.paletteTransition = void 0));
                            else if (
                                !(
                                    N((n = null != (i = null == (t = this.paletteTransition) ? void 0 : t.target) ? i : this.palette).primary, l.primary) &&
                                    N(n.secondary, l.secondary) &&
                                    N(n.shadow, l.shadow)
                                )
                            ) {
                                let t = this.paletteTransition ? V(this.paletteTransition, e) : this.palette;
                                this.paletteTransition = { from: t, target: l, startedAt: e };
                            }
                            this.paletteTransition &&
                                (e - this.paletteTransition.startedAt >= 420
                                    ? ((this.palette = this.paletteTransition.target), (this.paletteTransition = void 0))
                                    : (this.palette = V(this.paletteTransition, e)));
                            let { primary: s, secondary: o, shadow: d } = this.palette;
                            (this.needsResize && (this.surface.resize(this.width, this.height), (this.needsResize = !1)),
                                (l.reducedMotion || l.dimmed || (void 0 !== this.likeStartedAt && e - this.likeStartedAt >= 600)) && (this.likeStartedAt = void 0));
                            let u = void 0 === this.likeStartedAt ? -1 : (e - this.likeStartedAt) / 600;
                            (this.surface.draw({ ...l, primary: s, secondary: o, shadow: d }, u),
                                'true' !== this.canvas.dataset.ready && (this.canvas.dataset.ready = 'true'),
                                (l.animating || this.paletteTransition || void 0 !== this.likeStartedAt) && (this.frameId = window.requestAnimationFrame(this.render)));
                        }),
                        (0, M._)(this, 'requestDraw', () => {
                            let { canDraw: e } = this;
                            null === this.frameId && this.surface && this.width && this.height && e() && (this.frameId = window.requestAnimationFrame(this.render));
                        }),
                        (0, M._)(this, 'likeAnimation', () => {
                            let { canDraw: e, readFrame: t } = this;
                            if (!this.surface || !e()) return;
                            let i = t();
                            i.reducedMotion || i.dimmed || ((this.likeStartedAt = performance.now()), this.requestDraw());
                        }),
                        (0, M._)(this, 'resize', (e) => {
                            let t = e[0];
                            t &&
                                ((this.width = t.contentRect.width),
                                (this.height = t.contentRect.height),
                                this.width && this.height && ((this.needsResize = !0), this.requestDraw()));
                        }),
                        (0, M._)(this, 'handleLoss', (e) => {
                            (e.preventDefault(), this.cancel(), (this.likeStartedAt = void 0), (this.surface = null), delete this.canvas.dataset.ready);
                        }),
                        (0, M._)(this, 'handleRestore', () => {
                            ((this.surface = F(this.canvas)), this.width && this.height && ((this.needsResize = !0), this.requestDraw()));
                        }),
                        (0, M._)(this, 'destroy', () => {
                            var e;
                            (this.cancel(),
                                this.observer.disconnect(),
                                this.canvas.removeEventListener('webglcontextlost', this.handleLoss),
                                this.canvas.removeEventListener('webglcontextrestored', this.handleRestore),
                                delete this.canvas.dataset.ready,
                                null == (e = this.surface) || e.destroy(),
                                (this.surface = null));
                        }),
                        (this.canvas = e),
                        (this.readFrame = t),
                        (this.canDraw = i),
                        (this.surface = F(e)),
                        (this.observer = new ResizeObserver(this.resize)),
                        this.observer.observe(e),
                        e.addEventListener('webglcontextlost', this.handleLoss),
                        e.addEventListener('webglcontextrestored', this.handleRestore));
                }
            }
            let Y = 125 / 402,
                G = (e) => {
                    let {
                            className: t,
                            ref: i,
                            primaryColor: r,
                            secondaryColor: a,
                            shadowColor: l,
                            readMotion: s,
                            heightScale: d,
                            highlightActiveContext: u,
                            paused: c,
                            dimmed: g,
                            single: h,
                            reducedMotion: m,
                        } = e,
                        b = (0, o.useRef)(null),
                        f = (0, o.useRef)(null),
                        y = (0, O.E2)(r),
                        p = (0, O.E2)(a),
                        K = (0, O.E2)(l),
                        _ = (0, v.c)(() => {
                            var e;
                            return null == (e = f.current) ? void 0 : e.requestDraw();
                        }),
                        I = (0, v.c)(() => {
                            var e;
                            return null == (e = f.current) ? void 0 : e.likeAnimation();
                        }),
                        w = (0, v.c)(() => !c),
                        A = (0, v.c)(() => {
                            var e;
                            let t = s();
                            return {
                                phase: null != (e = null == t ? void 0 : t.phase) ? e : 0,
                                slideWidth: (null == t ? void 0 : t.slideWidth) || Y,
                                animating: !!(null == t ? void 0 : t.animating),
                                selectedPosition: null == t ? void 0 : t.selectedPosition,
                                heightScale: d,
                                highlightActiveContext: u,
                                primary: y,
                                secondary: p,
                                shadow: K,
                                dimmed: g,
                                single: h,
                                reducedMotion: m,
                            };
                        });
                    return (
                        (0, o.useImperativeHandle)(i, () => ({ requestDraw: _, likeAnimation: I }), [_, I]),
                        (0, o.useEffect)(() => {
                            let e = b.current;
                            if (!e) return;
                            let t = new z(e, A, w);
                            return (
                                (f.current = t),
                                () => {
                                    (t.destroy(), (f.current = null));
                                }
                            );
                        }, [w, A]),
                        (0, o.useEffect)(() => {
                            _();
                        }, [g, d, u, c, r, m, _, a, l, h]),
                        (0, n.jsx)('canvas', { ref: b, className: t, 'aria-hidden': !0 })
                    );
                };
            var H = i(17908),
                X = i.n(H),
                $ = i(80822),
                q = i(94394),
                J = i(51096),
                Q = i(38490),
                Z = i(76821),
                ee = i(93061),
                et = i(58098),
                ei = i(50601),
                en = i(19199),
                er = i(6647);
            let ea = (0, s.PA)((e) => {
                    let { item: t, originalIndex: i, onContextPlayback: r } = e,
                        a = i + 1;
                    switch (t.type) {
                        case m.D.BACK_TO_MY_WAVE:
                            return (0, n.jsx)(q.B, {
                                objectId: t.id,
                                objectType: $.DomainObjectType.Wave,
                                objectPosX: t.index + 1,
                                objectPosY: 1,
                                children: (0, n.jsx)(Z.B, { item: t, variant: 'touch', onContextPlayback: r }),
                            });
                        case m.D.WAVE:
                            if (t.style === J.y.CONTROL_ACCENT)
                                return (0, n.jsx)(q.B, {
                                    objectId: t.id,
                                    objectType: $.DomainObjectType.Wave,
                                    objectPosX: a,
                                    objectPosY: 1,
                                    children: (0, n.jsx)(ei.L, { item: t, onContextPlayback: r }),
                                });
                            return (0, n.jsx)(q.B, {
                                objectId: t.id,
                                objectType: $.DomainObjectType.Wave,
                                objectPosX: a,
                                objectPosY: 1,
                                children: (0, n.jsx)(er.p, { item: t, description: '', onContextPlayback: r }),
                            });
                        case m.D.ALBUM:
                            return (0, n.jsx)(q.B, {
                                objectId: t.id,
                                objectType: $.DomainObjectType.Album,
                                objectPosX: a,
                                objectPosY: 1,
                                children: (0, n.jsx)(Q.o, { item: t, onContextPlayback: r }),
                            });
                        case m.D.NON_MUSIC:
                            return (0, n.jsx)(q.B, {
                                objectId: t.id,
                                objectType: t.data.album.mainObjectType,
                                objectPosX: a,
                                objectPosY: 1,
                                children: (0, n.jsx)(ee.n, { item: t }),
                            });
                        case m.D.PROMO_LINK:
                            return (0, n.jsx)(q.B, {
                                objectId: t.id,
                                objectType: $.DomainObjectType.Link,
                                objectPosX: a,
                                objectPosY: 1,
                                children: (0, n.jsx)(et.G, { item: t }),
                            });
                        case m.D.SETTING:
                            return (0, n.jsx)(q.B, {
                                objectId: t.id,
                                objectType: $.DomainObjectType.Link,
                                objectPosX: a,
                                objectPosY: 1,
                                children: (0, n.jsx)(en.T, { item: t }),
                            });
                    }
                }),
                el = '(min-width: '.concat(600, 'px)'),
                es = { 600: { slidesPerView: 5.2 } },
                eo = [-1, 0, 1],
                ed = [-2, -1, 0, 1, 2],
                eu = [0, -1, 1, -2, 2, -3, 3],
                ec = (e, t, i) => {
                    let n = e.params.slidesPerView,
                        r = 'number' == typeof n ? 1 / n : i,
                        a = e.width * r;
                    return { relativeSlideWidth: r, logicalPhase: (t + (a - e.width) / 2) / a };
                },
                eg = (0, s.PA)((e) => {
                    var t, i, r, s, T;
                    let { className: S, inert: O, items: M, isShimmerVisible: E } = e,
                        { sonataState: R, vibe: D, wheel: j } = (0, w.g)(),
                        { compositePlayerBarRef: W } = (0, y.g)(),
                        { formatMessage: B } = (0, d.A)(),
                        F = (0, I.e)(),
                        N = (0, K.U)(p.x),
                        U = (0, K.U)(el),
                        { model: V, onContextPlayback: z } = ((e, t) => {
                            let i = (0, o.useRef)(null);
                            null === i.current && (i.current = C.create({ loadingState: x.G.IDLE }, { ...(0, L._$)(e), rootStore: (0, k.M)(e) }));
                            let n = i.current,
                                r = (0, o.useRef)(void 0),
                                a = (0, v.c)(() => {
                                    let i = r.current;
                                    if (i) return (window.clearTimeout(i.hideTimer), (i.hideTimer = void 0), i);
                                    let a = { deadline: performance.now() + 230 * !t };
                                    return ((r.current = a), n.startLoading(e.wheelId, t, t ? [] : (0, L.dV)(e.items), e.activeIndex), a);
                                }),
                                s = (0, v.c)(() => {
                                    let e = r.current;
                                    if (!e) return void n.finishLoading();
                                    if (void 0 !== e.hideTimer) return;
                                    let t = () => {
                                            ((r.current = void 0), n.finishLoading());
                                        },
                                        i = e.deadline - performance.now();
                                    i > 0 ? (e.hideTimer = window.setTimeout(t, i)) : t();
                                });
                            return (
                                (0, b.o)(() => {
                                    let t = (0, l.mJ)(
                                        () => e.isLoading,
                                        (t) => {
                                            t && (r.current || !e.isEmpty) ? a() : s();
                                        },
                                        { fireImmediately: !0 },
                                    );
                                    return () => {
                                        var e;
                                        (t(), window.clearTimeout(null == (e = r.current) ? void 0 : e.hideTimer), (r.current = void 0));
                                    };
                                }, [e, a, s]),
                                (0, o.useEffect)(() => {
                                    void 0 === n.fadingOutWheelId && n.clearFadingOutItems();
                                }, [n, n.fadingOutWheelId]),
                                (0, o.useEffect)(
                                    () => () => {
                                        (n.hideCards(), n.clearFadingOutItems());
                                    },
                                    [n],
                                ),
                                {
                                    model: n,
                                    onContextPlayback: (0, v.c)((t) => {
                                        let i = a();
                                        i.playback = t;
                                        let n = () => {
                                            r.current !== i || i.playback !== t || e.isLoading || s();
                                        };
                                        t.then(n, n);
                                    }),
                                }
                            );
                        })(j, N),
                        [Y, H] = (0, o.useState)(0),
                        $ = (0, o.useRef)(null),
                        q = (0, o.useRef)(null),
                        J = (0, o.useRef)(void 0),
                        Q = (0, o.useRef)(void 0),
                        Z = (0, o.useRef)(0),
                        ee = V.getDeck(
                            j.wheelId,
                            M,
                            (0, l.O8)(() => j.activeIndex),
                            N,
                        ),
                        et = null != (i = null == ee ? void 0 : ee.items) ? i : M,
                        ei = et.length,
                        en = null != (r = null == ee ? void 0 : ee.wheelId) ? r : j.wheelId,
                        er = E && 0 === ei,
                        eg = er || V.isLoading,
                        eh = void 0 !== ee,
                        em = U ? 5.2 : 3.2,
                        ev = U ? 1 : 1.2,
                        eb = U ? ed : eo,
                        ef = ei > 1,
                        ey = ef ? Math.ceil(17 / ei) : 1,
                        { primary: ep, primaryStops: eK, secondary: e_ } = (0, P.w)(),
                        eI = null != (s = eK[7]) ? s : ep,
                        ew = et.findIndex((e) => e.type === m.D.BACK_TO_MY_WAVE),
                        eA = ew >= 0,
                        eP = null == (t = D.meta) ? void 0 : t.seeds,
                        eL = !eA && R.isVibeContext && (null == eP ? void 0 : eP.length) ? et.findIndex((e) => e.type === m.D.WAVE && (0, _._)(eP, e.data.seeds)) : -1,
                        ek = eA ? ew : eL;
                    ((0, g.W)({ enabled: !E }),
                        (0, b.o)(() => {
                            if (!W) return void H(0);
                            let e = () => {
                                    H(W.getBoundingClientRect().height);
                                },
                                t = new ResizeObserver(e);
                            return (t.observe(W, { box: 'border-box' }), e(), () => t.disconnect());
                        }, [W]));
                    let ex = (0, v.c)(() => {
                            var e;
                            null == (e = q.current) || e.requestDraw();
                        }),
                        eT = (0, v.c)(() => {
                            var e;
                            null == (e = q.current) || e.likeAnimation();
                        });
                    (0, f.e)({ handleLike: eT, shouldCheckVibeContext: !1 });
                    let eS = (0, v.c)(() => {
                        let e = $.current,
                            t = 1 / em;
                        if (!e || e.destroyed || !e.width) {
                            var i;
                            return eg || (null == (i = Q.current) ? void 0 : i.slideWidth) !== t ? { phase: 0, slideWidth: t, animating: !1 } : Q.current;
                        }
                        let n = !!e.animating && performance.now() < Z.current,
                            r = e.rtlTranslate ? -1 : 1,
                            a = n ? e.getTranslate() : e.translate * r,
                            { relativeSlideWidth: l, logicalPhase: s } = ec(e, a, t),
                            o = Math.round(-s),
                            d =
                                ek < 0
                                    ? void 0
                                    : eu.find((t) => {
                                          var i;
                                          let n = o + t,
                                              r = e.slides[n];
                                          return r && Number(null != (i = r.dataset.swiperSlideIndex) ? i : n) % ei === ek;
                                      });
                        return ((Q.current = { phase: (s * r) % 1, slideWidth: l, animating: n, selectedPosition: void 0 === d ? void 0 : (o + d + s) * r }), Q.current);
                    });
                    (0, o.useEffect)(() => {
                        ex();
                    }, [ex, ek, em]);
                    let eC = (0, v.c)((e) => {
                            if (!e.destroyed && e.width) {
                                var t, i, n;
                                let r = e.rtlTranslate ? -e.translate : e.translate,
                                    { relativeSlideWidth: a, logicalPhase: l } = ec(e, r, 1 / em),
                                    s = Math.round(-l),
                                    o = 0.1923076923076923 === a ? 2 : 1,
                                    d = null != (t = J.current) ? t : (J.current = new WeakMap());
                                for (let t of eu) {
                                    let n = s + t,
                                        r = e.slides[n],
                                        a = Math.min(Math.abs(n + l), o);
                                    r && (null != (i = d.get(r)) ? i : 1) !== a && (d.set(r, a), r.style.setProperty('--wheel-slide-distance', String(a)));
                                }
                                let u = e.slides[s];
                                if (u && ei && en === j.wheelId) {
                                    let e = Number(null != (n = u.dataset.swiperSlideIndex) ? n : s) % ei;
                                    j.activeIndex !== e && j.setActiveIndex(e);
                                }
                            }
                            ex();
                        }),
                        eO = (0, v.c)((e) => {
                            (($.current = e), eC(e));
                        }),
                        eM = (0, v.c)((e) => {
                            if ($.current === e) {
                                var t;
                                (($.current = null), (null == (t = Q.current) ? void 0 : t.animating) && (Q.current.animating = !1));
                            }
                            ex();
                        }),
                        eE = (0, v.c)((e, t) => {
                            ((Z.current = performance.now() + t), e.el.style.setProperty('--wheel-slide-duration', ''.concat(t, 'ms')), ex());
                        }),
                        eR = (0, v.c)((e) => {
                            let t = e.realIndex % ei;
                            ei && en === j.wheelId && j.activeIndex !== t && j.setActiveIndex(t);
                        }),
                        eD = (0, v.c)((e) => {
                            e.target === e.currentTarget && 'opacity' === e.propertyName && V.hideCards();
                        }),
                        ej = eL >= 0 ? eL : (null != (T = null == ee ? void 0 : ee.activeIndex) ? T : 0) % Math.max(1, ei),
                        eW = {
                            minBlockSize: 'calc(var(--wheel-content-min-block-size, '.concat(108, 'px) + ').concat(Y, 'px)'),
                            '--wheel-cell-width': ''.concat(100 / em, '%'),
                            '--wheel-shader-height-scale': ev,
                            '--wheel-primary': ep,
                            '--wheel-shadow': eI,
                        };
                    return (0, n.jsx)('section', {
                        inert: O,
                        className: (0, a.$)(X().root, { [X().wide]: U }, S),
                        'aria-label': B({ id: 'a11y-regions.wheel' }),
                        'aria-busy': E || eg,
                        'data-test-id': h.e8.wheel.WHEEL_MOBILE,
                        style: eW,
                        children: (0, n.jsxs)('div', {
                            className: X().body,
                            style: { insetBlockEnd: Y },
                            children: [
                                (er || ei > 0) &&
                                    (0, n.jsxs)(n.Fragment, {
                                        children: [
                                            (0, n.jsx)(G, {
                                                ref: q,
                                                className: X().shader,
                                                primaryColor: ep,
                                                secondaryColor: e_,
                                                shadowColor: eI,
                                                readMotion: eS,
                                                heightScale: ev,
                                                highlightActiveContext: eA,
                                                paused: O,
                                                dimmed: eg,
                                                single: 1 === ei,
                                                reducedMotion: N,
                                            }),
                                            (0, n.jsx)('div', { className: X().fallback, 'aria-hidden': !0 }),
                                        ],
                                    }),
                                (0, n.jsx)('div', {
                                    className: (0, a.$)(X().shimmers, { [X().shimmersVisible]: eg, [X().baseContent]: !U }),
                                    'aria-hidden': !0,
                                    children: eb.map((e) =>
                                        (0, n.jsxs)(
                                            'div',
                                            {
                                                className: (0, a.$)(X().shimmer, { [X().shimmerCenter]: 0 === e, [X().shimmerOutside]: 2 === Math.abs(e) }),
                                                children: [(0, n.jsx)('div', { className: X().shimmerCover }), (0, n.jsx)('div', { className: X().shimmerTitle })],
                                            },
                                            e,
                                        ),
                                    ),
                                }),
                                eh &&
                                    (0, n.jsx)(
                                        'div',
                                        {
                                            className: (0, a.$)(X().deck, { [X().deckFading]: eg }),
                                            onTransitionEnd: eD,
                                            children: (0, n.jsx)(c.RC, {
                                                className: X().carousel,
                                                inert: E || eg,
                                                centeredSlides: !0,
                                                slideToClickedSlide: !0,
                                                slidesPerView: 3.2,
                                                breakpoints: es,
                                                initialSlide: ej,
                                                loop: ef,
                                                loopAdditionalSlides: 6,
                                                allowTouchMove: ef,
                                                speed: N ? 0 : void 0,
                                                modules: [u.Jq],
                                                a11y: A.Ng,
                                                onSwiper: eO,
                                                onBeforeDestroy: eM,
                                                onRealIndexChange: eR,
                                                onSetTranslate: eC,
                                                onSetTransition: eE,
                                                onTransitionStart: ex,
                                                onTransitionEnd: ex,
                                                onResize: eC,
                                                children: Array.from({ length: ei * ey }, (e, t) => {
                                                    let i = t % ei,
                                                        r = et[i];
                                                    return (0, n.jsx)(
                                                        c.qr,
                                                        {
                                                            className: (0, a.$)(X().slide, { [X().slide_disabled]: r.isDisabled }),
                                                            inert: r.isDisabled,
                                                            children: (0, n.jsx)('div', {
                                                                className: (0, a.$)(X().content, { [X().baseContent]: !U }),
                                                                children: (0, n.jsx)(ea, { item: r, originalIndex: i, onContextPlayback: F ? z : void 0 }),
                                                            }),
                                                        },
                                                        r.getKey(t),
                                                    );
                                                }),
                                            }),
                                        },
                                        en,
                                    ),
                            ],
                        }),
                    });
                }),
                eh = (e) => (0, n.jsx)(r.Wheel, { ...e, mobileWheel: eg });
        },
        59497: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => a });
            var n = i(40753),
                r = i(74773);
            let a = n.gK.model('LoadingState', { loadingState: n.gK.enumeration(Object.values(r.G)) }).views((e) => ({
                get isNeededToLoad() {
                    return e.loadingState === r.G.IDLE;
                },
                get isLoading() {
                    return e.loadingState === r.G.PENDING;
                },
                get isResolved() {
                    return e.loadingState === r.G.RESOLVE;
                },
                get isRejected() {
                    return e.loadingState === r.G.REJECT;
                },
            }));
        },
        60338: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => l });
            var n = i(40753),
                r = i(11719),
                a = i(24739);
            let l = i(36600)
                .B.props({ type: n.gK.literal(r.D.ALBUM), data: a.J })
                .views((e) => ({ getKey: (t) => e.data.getKey(t) }));
        },
        62390: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => a });
            var n = i(40753),
                r = i(88333);
            let a = n.gK.model('Chart', { position: n.gK.maybe(n.gK.number), progress: n.gK.maybe(n.gK.enumeration(Object.values(r._))) });
        },
        62697: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => d });
            var n = i(40753),
                r = i(62837),
                a = i(91121),
                l = i(80629),
                s = i(20775),
                o = i(81828);
            let d = n.gK
                .model('ExplicitModel', {
                    contentWarning: n.gK.maybe(n.gK.enumeration(Object.values(a.K))),
                    trackType: n.gK.maybe(n.gK.enumeration(Object.values(l.S))),
                    disclaimers: n.gK.maybe(n.gK.frozen()),
                    resolvedDisclaimers: n.gK.maybe(n.gK.frozen()),
                })
                .views((e) => ({
                    get isExplicit() {
                        return (0, o.A)(e.contentWarning);
                    },
                    get explicitDisclaimer() {
                        if (!(0, n._n)(e) || !e.disclaimers) return null;
                        return (0, r.DQ)(e.disclaimers);
                    },
                    get hasModalDisclaimer() {
                        if (!e.disclaimers) return !1;
                        return (0, r.Ve)(e.disclaimers, r.Yw.MODAL);
                    },
                    getIsLegalRejected: (t) => !!(0, n._n)(e) && (0, s.x)(t, e.disclaimers),
                    getIsUnsafeLegal(t) {
                        return !!(0, n._n)(e) && !!e.disclaimers && t && this.hasModalDisclaimer;
                    },
                    get isForeignAgent() {
                        if (!(0, n._n)(e) || !e.disclaimers) return !1;
                        return (0, r.Ve)(e.disclaimers, r.Yw.FOREIGN_AGENT);
                    },
                    get resolvedForeignAgentData() {
                        var t;
                        if (!e.resolvedDisclaimers) return null;
                        let i = e.resolvedDisclaimers[r.Yw.FOREIGN_AGENT];
                        return null != (t = null == i ? void 0 : i[0]) ? t : null;
                    },
                    get resolvedDescriptionTexts() {
                        if (!e.resolvedDisclaimers) return null;
                        let t = e.resolvedDisclaimers[r.Yw.DESCRIPTION_TEXT];
                        if (!t || 0 === t.length) return null;
                        let i = [];
                        for (let e of t) e.title && i.push(e.title);
                        return i.length > 0 ? i : null;
                    },
                    get resolvedModalData() {
                        var i;
                        if (!e.resolvedDisclaimers) return null;
                        let t = e.resolvedDisclaimers[r.Yw.MODAL];
                        return null != (i = null == t ? void 0 : t[0]) ? i : null;
                    },
                }))
                .actions((e) => {
                    let { disclaimerDictionary: t, modelActionsLogger: i } = (0, n._$)(e),
                        a = (0, n.L3)(function* (r) {
                            try {
                                if (!(0, n._n)(e) || !e.disclaimers) return null;
                                let i = yield t.resolveByType(e.disclaimers, r);
                                if (0 === i.length) return null;
                                return i;
                            } catch (e) {
                                return (i.error(e), null);
                            }
                        });
                    return {
                        getDisclaimerData: (0, n.L3)(function* (e) {
                            return yield a(e);
                        }),
                        getModalDisclaimerData: (0, n.L3)(function* () {
                            var e;
                            let t = yield a(r.Yw.MODAL);
                            return t && null != (e = t[0]) ? e : null;
                        }),
                        getForeignAgentDisclaimerData: (0, n.L3)(function* () {
                            var e;
                            let t = yield a(r.Yw.FOREIGN_AGENT);
                            return t && null != (e = t[0]) ? e : null;
                        }),
                        getDescriptionTexts: (0, n.L3)(function* () {
                            if (e.resolvedDescriptionTexts) return e.resolvedDescriptionTexts;
                            let t = yield a(r.Yw.DESCRIPTION_TEXT);
                            if (!t) return null;
                            let i = [];
                            for (let e of t) e.title && i.push(e.title);
                            return i.length > 0 ? i : null;
                        }),
                        resolveAllDisclaimers: (0, n.L3)(function* () {
                            if ((0, n._n)(e) && e.disclaimers && 0 !== e.disclaimers.length)
                                try {
                                    let i = yield t.resolveAll(e.disclaimers);
                                    e.resolvedDisclaimers = (0, n.wg)(i);
                                } catch (e) {
                                    i.error(e);
                                }
                        }),
                    };
                });
        },
        63425: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => r });
            var n = i(40753);
            let r = n.gK.model('Cover', { uri: n.gK.maybe(n.gK.string), color: n.gK.maybe(n.gK.string), videoUrl: n.gK.maybe(n.gK.string) });
        },
        64165: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { z: () => n }),
                (function (e) {
                    ((e.CLICK = 'CLICK'), (e.VIEW = 'VIEW'));
                })(n || (n = {})));
        },
        78460: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => a });
            var n = i(40753),
                r = i(90544);
            let a = i(83176).Z.props({ artists: n.gK.maybe(n.gK.array(r.P)) });
        },
        80124: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => o });
            var n = i(40753),
                r = i(11719),
                a = i(36600),
                l = i(63425);
            let s = n.gK
                    .model('PromoLink', {
                        id: n.gK.string,
                        title: n.gK.string,
                        description: n.gK.maybe(n.gK.string),
                        url: n.gK.maybeNull(n.gK.string),
                        cover: l.$,
                        color: n.gK.string,
                    })
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) })),
                o = a.B.props({ type: n.gK.literal(r.D.PROMO_LINK), data: s }).views((e) => ({ getKey: (t) => e.data.getKey(t) }));
        },
        81828: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => r });
            var n = i(91121);
            let r = (e) => e === n.K.EXPLICIT;
        },
        83176: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => a });
            var n = i(40753);
            let r = n.gK.model('TrackIdModel', { id: n.gK.union(n.gK.string, n.gK.number), albumId: n.gK.maybe(n.gK.number), timestamp: n.gK.maybe(n.gK.string) }),
                a = i(39339)
                    .$.props({ tracks: n.gK.maybe(n.gK.array(r)) })
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        86250: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => g });
            var n = i(40753),
                r = i(61655),
                a = i(11719),
                l = i(78460),
                s = i(24739),
                o = i(90544),
                d = i(41814),
                u = i(36600);
            let c = n.gK.union(
                    s.J.props({ contextType: n.gK.literal(r.b.ALBUM) }),
                    d.G.props({ contextType: n.gK.literal(r.b.WAVE) }),
                    o.P.props({ contextType: n.gK.literal(r.b.ARTIST) }),
                    l.I.props({ contextType: n.gK.literal(r.b.PLAYLIST) }),
                ),
                g = u.B.props({ type: n.gK.literal(a.D.BACK_TO_MY_WAVE), data: n.gK.maybe(c) });
        },
        87895: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => o });
            var n = i(40753),
                r = i(11719),
                a = i(36600),
                l = i(24739);
            let s = n.gK
                    .model('NonMusic', { album: l.J, resumeFrom: n.gK.model({ trackId: n.gK.string, startPositionSec: n.gK.number }) })
                    .actions((e) => ({ getKey: (t) => e.album.getKey(t) })),
                o = a.B.props({ type: n.gK.literal(r.D.NON_MUSIC), data: s }).views((e) => ({ getKey: (t) => e.data.getKey(t) }));
        },
        88797: (e, t, i) => {
            'use strict';
            i.d(t, { y: () => a });
            var n = i(62837);
            let r = [
                    [n.Yw.EXPLICIT_ICON, n.JU.E],
                    [n.Yw.AGE_18_ICON, n.JU.AGE_18],
                    [n.Yw.EXCLAMATION_ICON, n.JU.EXCLAMATION],
                ],
                a = (e) => {
                    let t = (0, n.X1)([...(null != e ? e : [])]);
                    for (let [e, i] of r) if (t.some((t) => t.type === e)) return i;
                    return null;
                };
        },
        90544: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => f });
            var n = i(40753),
                r = i(41039),
                a = i(19388),
                l = i(50633),
                s = i(85587),
                o = i(63425),
                d = i(62697),
                u = i(23744),
                c = i(97335),
                g = i(35994),
                h = i(6215);
            let m = n.gK
                    .compose(
                        n.gK.model('BaseArtist', {
                            id: n.gK.string,
                            name: n.gK.string,
                            various: n.gK.maybe(n.gK.boolean),
                            isComposer: n.gK.maybe(n.gK.boolean),
                            isAvailable: n.gK.boolean,
                            trailer: n.gK.maybe(u.a),
                            coverUri: n.gK.maybe(n.gK.string),
                            coverType: n.gK.maybe(n.gK.string),
                            cutoutCover: n.gK.maybe(o.$),
                        }),
                        c.t,
                        d.E,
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
                            if (!(0, n._n)(e)) return !1;
                            let { library: t } = (0, l.M)(e);
                            return t.isArtistLiked(e.id);
                        },
                        get isDisliked() {
                            if (!(0, n._n)(e)) return !1;
                            let { library: t } = (0, l.M)(e);
                            return t.isArtistDisliked(e.id);
                        },
                        get pinId() {
                            return (0, h.E)(e.id);
                        },
                        get seeds() {
                            return ['artist:'.concat(e.id)];
                        },
                        get isPinned() {
                            if (!(0, n._n)(e)) return !1;
                            let { pinsCollection: t } = (0, l.M)(e);
                            return t.isPinned(this.pinId);
                        },
                        // for PulseSync: BEGIN guard artist legal views after node destruction
                        get isLegalRejected() {
                            if (!(0, n._n)(e)) return !1;
                            return e.getIsLegalRejected(e.isAvailable);
                        },
                        get isUnsafeLegal() {
                            if (!(0, n._n)(e)) return !1;
                            return e.getIsUnsafeLegal(e.isAvailable);
                        },
                        // for PulseSync: END guard artist legal views after node destruction
                        get isCoverFromAlbum() {
                            if (!(0, n._n)(e)) return !1;
                            return e.coverType === r.Q.FROM_ALBUM_COVER;
                        },
                        getDisclaimerEntityRef: (t) => ({ entityType: null != t ? t : s.n.ARTIST, entityId: e.id }),
                    }))
                    .actions((e) => ({
                        toggleLike: (0, n.L3)(function* () {
                            if (!(0, n._n)(e)) return;
                            let { library: t, user: i } = (0, l.M)(e);
                            if (i.isAuthorized) {
                                let r = yield t.toggleArtistLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, n._n)(e) && r === a.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), r);
                            }
                        }),
                        toggleDislike() {
                            if (!(0, n._n)(e)) return;
                            let { library: t, user: i } = (0, l.M)(e);
                            return t.toggleArtistDislike({ entityId: e.id, userId: i.account.data.uid });
                        },
                        togglePin: (0, n.L3)(function* () {
                            if (!(0, n._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, l.M)(e);
                            if (i.isAuthorized) return yield t.toggleArtistPin({ id: e.id }, e.pinId);
                        }),
                        getKey: (t) => ''.concat(t, '_').concat(e.id),
                    }))
                    // for PulseSync: BEGIN attach addon artist metadata actions
                    .actions(i(999994).metadataModelActions('artist')),
                    // for PulseSync: END attach addon artist metadata actions
                v = n.gK.model('Counts', { albums: n.gK.number, compilations: n.gK.number, tracks: n.gK.number }),
                b = m.props({ separator: n.gK.maybe(n.gK.string) }),
                f = m.props({ decomposed: n.gK.maybe(n.gK.array(b)), averageColor: n.gK.maybe(n.gK.string), counts: n.gK.maybe(v) }).views((e) => ({
                    get isAvailableForPlaying() {
                        if (void 0 === e.counts) return !0;
                        return e.counts.tracks > 0;
                    },
                }));
        },
        90860: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => u });
            var n = i(53548),
                r = i(18593),
                a = i(58495),
                l = i(9630),
                s = i(72288),
                o = i(6648),
                d = i(554);
            let u = (e) => {
                var t, i, u;
                let { handleLike: c, shouldCheckVibeContext: g } = e,
                    { sonataState: h, vibe: m } = (0, s.g)(),
                    v = (0, l.e)(),
                    b = (() => {
                        var e, t, i, n, a;
                        let { sonataState: o, library: u, vibe: c } = (0, s.g)(),
                            g = (0, l.e)(),
                            h = o.contextType && o.contextId ? (null == g || null == (e = g.state.currentContext.value) ? void 0 : e.data) : void 0;
                        switch (null == h ? void 0 : h.type) {
                            case r.K.Album:
                                return u.isAlbumLiked(h.meta.id);
                            case r.K.Artist:
                                return u.isArtistLiked(h.meta.id);
                            case r.K.Various:
                                return u.isTrackLiked(null != (t = String(h.meta.id).split(':')[0]) ? t : '');
                            case r.K.Playlist: {
                                let [e, t] = String(h.meta.id).split(':'),
                                    r = null != (i = h.meta.uid) ? i : Number(e),
                                    a = null != (n = h.meta.kind) ? n : Number(t);
                                if (!Number.isFinite(r) || !Number.isFinite(a)) return;
                                return u.isPlaylistLiked((0, d.m)({ uid: r, kind: a }));
                            }
                            case r.K.Vibe:
                                if (!(null == (a = c.meta) ? void 0 : a.isLikeEnabled)) return;
                                return c.meta.isLiked;
                            default:
                                return;
                        }
                    })(),
                    f = null == (t = h.entityMeta) ? void 0 : t.id,
                    y = null == (i = h.entityMeta) ? void 0 : i.isLiked,
                    p = !g || h.isVibeContext,
                    K = h.contextType && h.contextId ? (null == v || null == (u = v.state.currentContext.value) ? void 0 : u.data) : void 0,
                    _ = (null == K ? void 0 : K.type) === r.K.Vibe ? m.meta && (0, o.q)(m.meta.seeds).join() : null == K ? void 0 : K.meta.id,
                    I = K && _ ? (0, a.D)(K.type, _) : void 0,
                    w = (null == K ? void 0 : K.type) === r.K.Various && String(K.meta.id).split(':')[0] === f,
                    A = (0, n.useRef)({ trackId: f, isTrackLiked: y, contextKey: I, isContextLiked: b });
                (0, n.useEffect)(() => {
                    let e = A.current;
                    A.current = { trackId: f, isTrackLiked: y, contextKey: I, isContextLiked: b };
                    let t = e.trackId === f && y && !e.isTrackLiked;
                    if (p && t) return void c();
                    if ((p && w) || void 0 === I || void 0 === e.isContextLiked) return;
                    let i = e.contextKey === I,
                        n = b && !e.isContextLiked;
                    i && n && c();
                }, [c, f, y, I, b, p, w]);
            };
        },
        91121: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { K: () => n }),
                (function (e) {
                    ((e.EXPLICIT = 'explicit'), (e.CLEAN = 'clean'));
                })(n || (n = {})));
        },
        97335: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => r });
            var n = i(40753);
            let r = n.gK
                .model('LikesCount', { likesCount: n.gK.maybe(n.gK.number), pendingLikesCount: n.gK.optional(n.gK.number, 0) })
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
        97565: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => o });
            var n = i(40753),
                r = i(11719),
                a = i(36600),
                l = i(63425);
            let s = n.gK.model('Setting', { title: n.gK.string, cover: l.$ }).actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.title) })),
                o = a.B.props({ type: n.gK.literal(r.D.SETTING), data: s }).views((e) => ({ getKey: (t) => e.data.getKey(t) }));
        },
    },
]);

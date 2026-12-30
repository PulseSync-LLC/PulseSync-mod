'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [219],
    {
        5706: (e, t, i) => {
            i.d(t, { f: () => n });
            var r = i(80629);
            let n = (e) => e === r.S.TRACK || e === r.S.MUSIC;
        },
        6215: (e, t, i) => {
            i.d(t, { E: () => n });
            var r = i(88572);
            let n = (e) => ''.concat(r._.ARTIST_ITEM).concat(e);
        },
        8203: (e, t, i) => {
            i.d(t, { m: () => a });
            var r = i(89625),
                n = i(48109),
                l = i(57285);
            let a = function (e) {
                var t, i, a;
                let { mapArtists: s = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return {
                    // for PulseSync: BEGIN album id metadata fallback
                    id: Number(e.id),
                    // for PulseSync: END album id metadata fallback
                    title: e.title,
                    artists: s ? (null == (t = e.artists) ? void 0 : t.map(r.G)) : void 0,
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
                    trailer: (0, l.n)(e.trailer),
                    listeningFinished: !!e.listeningFinished,
                };
            };
        },
        8413: (e, t, i) => {
            i.d(t, { a: () => n });
            var r = i(64485);
            let n = (e) => e === r._.PODCAST || e === r._.AUDIOBOOK || e === r._.FAIRY_TALE;
        },
        16501: (e, t, i) => {
            i.d(t, { m: () => r });
            let r = (e) => {
                var t, i;
                return (null == e || null == (t = e[0]) ? void 0 : t.various) ? null : null != (i = null == e ? void 0 : e[0]) ? i : null;
            };
        },
        20775: (e, t, i) => {
            i.d(t, { x: () => n });
            var r = i(62837);
            let n = (e, t) => !e && !!(t && (0, r.Ve)(t, r.Yw.MODAL));
        },
        23744: (e, t, i) => {
            i.d(t, { a: () => s });
            var r = i(40753),
                n = i(50633);
            let l = ['Safari', 'MobileSafari'],
                a = ['iOS', 'MacOS'],
                s = r.gK.model('DomainTrailerEntity', { available: r.gK.boolean }).views((e) => ({
                    get isAvailable() {
                        if (!(0, r._n)(e)) return !1;
                        let { settings: t } = (0, n.M)(e);
                        if (
                            !(null == t ? void 0 : t.browserInfo) ||
                            ((e) => {
                                let t = e.version ? Number(e.version.split('.')[0]) : void 0;
                                return !!(e.name && l.includes(e.name) && e.OSFamily && a.includes(e.OSFamily) && t && t < 18);
                            })(t.browserInfo)
                        )
                            return !1;
                        return e.available;
                    },
                }));
        },
        24739: (e, t, i) => {
            i.d(t, { J: () => A });
            var r = i(40753),
                n = i(80822),
                l = i(64485),
                a = i(7887),
                s = i(19388),
                o = i(90544),
                u = i(62390),
                d = i(88797),
                g = i(50633),
                c = i(85587),
                m = i(62697),
                v = i(23744),
                b = i(97335),
                y = i(38514),
                K = i(88943),
                f = i(8413);
            let p = r.gK.model('AlbumActionButton', { text: r.gK.string, url: r.gK.string, color: r.gK.string }),
                A = r.gK
                    .compose(
                        r.gK.model({
                            id: r.gK.number,
                            title: r.gK.string,
                            artists: r.gK.maybe(r.gK.array(o.P)),
                            chart: r.gK.maybe(u.I),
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
                            actionButton: r.gK.maybe(p),
                        }),
                        b.t,
                        m.E,
                    )
                    .views((e) => {
                        let t = {
                            get artistNames() {
                                var i;
                                return null == (i = e.artists) ? void 0 : i.map((e) => e.name).join(', ');
                            },
                            get artistName() {
                                var s, o, u, m;
                                if (null == (o = e.artists) || null == (s = o[0]) ? void 0 : s.various) return;
                                return null == (m = e.artists) || null == (u = m[0]) ? void 0 : u.name;
                            },
                            get artistIds() {
                                var v;
                                return null == (v = e.artists) ? void 0 : v.map((e) => e.id);
                            },
                            get artistId() {
                                var b, p;
                                return null == (p = e.artists) || null == (b = p[0]) ? void 0 : b.id;
                            },
                            get url() {
                                let { href: t } = (0, y.L)(e.id);
                                return t;
                            },
                            get isLiked() {
                                if (!(0, r._n)(e)) return !1;
                                let { library: t } = (0, g.M)(e);
                                return null == t ? void 0 : t.isAlbumLiked(e.id);
                            },
                            get pinId() {
                                return (0, K.i)(e.id);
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
                                return (0, f.a)(e.type);
                            },
                            get mainObjectType() {
                                if (t.isPodcast) return n.DomainObjectType.Podcast;
                                if (t.isAudiobook || t.isFairyTale) return n.DomainObjectType.Audiobook;
                                return n.DomainObjectType.Album;
                            },
                            get isPinned() {
                                if (!(0, r._n)(e)) return !1;
                                let { pinsCollection: t } = (0, g.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isCoverRestrictedByContentSettings() {
                                if (!(0, r._n)(e) || t.isFairyTale || !(0, d.y)(e.disclaimers)) return !1;
                                return (0, g.M)(e).settings.isContentRestrictionActive;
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
                                var A;
                                return !e.isAvailable && (e.availableForPremiumUsers || !!(null == (A = e.availableForOptions) ? void 0 : A.includes(a.E.BOOKMATE)));
                            },
                            get shouldShowBooksBadge() {
                                var k;
                                return !!(
                                    e.bookmateOptionRequired ||
                                    (!e.availableForPremiumUsers && (null == (k = e.availableForOptions) ? void 0 : k.includes(a.E.BOOKMATE)))
                                );
                            },
                            getDisclaimerEntityRef: (i) => ({ entityType: null != i ? i : t.isPodcast ? c.n.PODCAST : c.n.ALBUM, entityId: e.id }),
                        };
                        return t;
                    })
                    .actions((e) => ({
                        toggleLike: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, g.M)(e);
                            if (i.isAuthorized) {
                                let n = yield t.toggleAlbumLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, r._n)(e) && n === s.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), n);
                            }
                        }),
                        togglePin: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, g.M)(e);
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
        25918: (e, t, i) => {
            i.d(t, { B: () => l });
            var r = i(40753),
                n = i(67317);
            let l = r.gK.model('StreamProgress', { endPositionSec: r.gK.maybe(r.gK.number), hasEverFinished: r.gK.maybe(r.gK.boolean) }).actions((e) => ({
                updateEndPositionSec: (t) => {
                    e.endPositionSec = t;
                },
                updateEverFinished: (t) => {
                    e.hasEverFinished = t;
                },
                markListened: (0, r.L3)(function* (t) {
                    let { streamsResource: i, modelActionsLogger: l } = (0, r._$)(e);
                    try {
                        return yield i.markFinished(t);
                    } catch (e) {
                        return (l.error(e), n.T.ERROR);
                    }
                }),
                markUnlistened: (0, r.L3)(function* (t) {
                    let { streamsResource: i, modelActionsLogger: l } = (0, r._$)(e);
                    try {
                        return yield i.markUnfinished(t);
                    } catch (e) {
                        return (l.error(e), n.T.ERROR);
                    }
                }),
            }));
        },
        48109: (e, t, i) => {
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
        54912: (e, t, i) => {
            i.d(t, { K: () => s });
            var r = i(45361),
                n = i(8203),
                l = i(89625),
                a = i(48109);
            let s = (e, t) => {
                var i, s, o, u, d, g, c, m, v, b, y, K;
                let { isSmartPreview: f, hasEverFinished: p } = t || {},
                    // for PulseSync: BEGIN use substituted track colors
                    A = (0, a.Q)(e?.substituted?.derivedColors ?? e?.derivedColors),
                    // for PulseSync: END use substituted track colors
                    k = f ? (null == e || null == (i = e.smartPreviewParams) ? void 0 : i.durationMs) : null == e ? void 0 : e.durationMs,
                    I = { available: !!(null == e || null == (s = e.specialAudioResources) ? void 0 : s.includes(r.w.SMART_PREVIEW)) };
                return {
                    id: ((null == e ? void 0 : e.id) || 0).toString(),
                    isAvailable: !!(null == e ? void 0 : e.available),
                    isRemoved: (null == e ? void 0 : e.error) === 'not-found',
                    // for PulseSync: BEGIN substituted track title
                    title: e?.substituted?.title ?? e?.title ?? '',
                    // for PulseSync: END substituted track title
                    // for PulseSync: BEGIN substituted track version
                    version: e?.substituted?.version ?? e?.version,
                    isSubstituted: !!(e?.isSubstituted || e?.substituted),
                    // for PulseSync: END substituted track version
                    durationMs: k,
                    // for PulseSync: BEGIN substituted track coverUri
                    coverUri: e?.substituted?.coverUri || e?.substituted?.ogImage || e?.substituted?.cover?.uri || e?.substituted?.albums?.[0]?.coverUri || e?.coverUri,
                    // for PulseSync: END substituted track coverUri
                    averageColor: A,
                    trackParameters: null == e ? void 0 : e.trackParameters,
                    trackSource: null == e ? void 0 : e.trackSource,
                    // for PulseSync: BEGIN substituted track albumId
                    albumId: e?.albums?.[0]?.id == null ? void 0 : Number(e.albums[0].id),
                    // for PulseSync: END substituted track albumId
                    // for PulseSync: BEGIN substituted track disclaimers
                    disclaimers:
                        e?.isSubstituted || e?.substituted
                            ? Array.from(new Set([...(e.disclaimers ?? []), 'substitutedIcon:pulsesync-substituted', 'descriptionText:pulsesync-substituted']))
                            : e?.disclaimers,
                    // for PulseSync: END substituted track disclaimers
                    // for PulseSync: BEGIN normalize substituted MUSIC track types to lowercase
                    type: e?.type === 'MUSIC' ? 'music' : e?.type,
                    // for PulseSync: END normalize substituted MUSIC track types to lowercase
                    pubDate: null == e ? void 0 : e.pubDate,
                    hasLyrics: null == e || null == (d = e.lyricsInfo) ? void 0 : d.hasAvailableTextLyrics,
                    hasSyncLyrics: null == e || null == (g = e.lyricsInfo) ? void 0 : g.hasAvailableSyncLyrics,
                    shouldRememberPosition: null == e ? void 0 : e.rememberPosition,
                    streamProgress: ((e, t) => ({
                        endPositionSec: null == e ? void 0 : e.endPositionSec,
                        hasEverFinished: (null == t ? void 0 : t.hasEverFinished) || (null == e ? void 0 : e.everFinished),
                    }))(null == e ? void 0 : e.streamProgress, { hasEverFinished: p }),
                    shortDescription: null != (K = null == e ? void 0 : e.shortDescription) ? K : '',
                    trailer: I,
                    // for PulseSync: BEGIN substituted track clipIds
                    clipIds: e?.substituted?.clipIds ?? e?.clipIds,
                    // for PulseSync: END substituted track clipIds
                    major: (null == e ? void 0 : e.major) ? { id: e.major.id, name: e.major.name } : null,
                    genre: null == e || null == (m = e.albums) || null == (c = m[0]) ? void 0 : c.genre,
                    realId: null == e ? void 0 : e.realId,
                    cutoutCover: null == e ? void 0 : e.cutoutCover,
                    // for PulseSync: BEGIN use substituted artists in track metadata
                    artists: null == e || null == (v = e.substituted?.artists ?? e.artists) ? void 0 : v.map(l.G),
                    // for PulseSync: END use substituted artists in track metadata
                    albums: null == e || null == (b = e.albums) ? void 0 : b.map((e) => (0, n.m)(e, { mapArtists: !1 })),
                };
            };
        },
        57285: (e, t, i) => {
            i.d(t, { n: () => r });
            let r = (e) => ({ available: !!(null == e ? void 0 : e.available) });
        },
        59497: (e, t, i) => {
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
            i.d(t, { I: () => l });
            var r = i(40753),
                n = i(88333);
            let l = r.gK.model('Chart', { position: r.gK.maybe(r.gK.number), progress: r.gK.maybe(r.gK.enumeration(Object.values(n._))) });
        },
        62697: (e, t, i) => {
            i.d(t, { E: () => u });
            var r = i(40753),
                n = i(62837),
                l = i(91121),
                a = i(80629),
                s = i(20775),
                o = i(81828);
            let u = r.gK
                .model('ExplicitModel', {
                    contentWarning: r.gK.maybe(r.gK.enumeration(Object.values(l.K))),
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
                    getIsLegalRejected: (t) => !!(0, r._n)(e) && (0, s.x)(t, e.disclaimers),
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
            i.d(t, { $: () => n });
            var r = i(40753);
            let n = r.gK.model('Cover', { uri: r.gK.maybe(r.gK.string), color: r.gK.maybe(r.gK.string), videoUrl: r.gK.maybe(r.gK.string) });
        },
        76626: (e, t, i) => {
            i.d(t, { v: () => l });
            var r = i(40753),
                n = i(54912);
            let l = (e, t) => {
                let i = (0, n.K)(e, t);
                return (0, r.wg)(i);
            };
        },
        81592: (e, t, i) => {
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
            i.d(t, { A: () => n });
            var r = i(91121);
            let n = (e) => e === r.K.EXPLICIT;
        },
        88797: (e, t, i) => {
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
            i.d(t, { i: () => n });
            var r = i(88572);
            let n = (e) => ''.concat(r._.ALBUM_ITEM).concat(e);
        },
        89625: (e, t, i) => {
            i.d(t, { G: () => o });
            var r = i(48109),
                n = i(31510),
                l = i(57285),
                a = i(81592),
                s = i(53399);
            let o = (e) => {
                var t;
                return {
                    ...(0, a.v)(e),
                    decomposed: (0, s.m)(e.decomposed),
                    coverType: null == (t = e.cover) ? void 0 : t.type,
                    averageColor: (0, r.Q)(e.derivedColors),
                    counts: e.counts ? ((e) => ({ albums: e.directAlbums, compilations: e.alsoAlbums, tracks: e.tracks }))(e.counts) : void 0,
                    trailer: (0, l.n)(e.trailer),
                    cutoutCover: e.cutoutCover ? (0, n.e)(e.cutoutCover) : void 0,
                };
            };
        },
        90544: (e, t, i) => {
            i.d(t, { P: () => K });
            var r = i(40753),
                n = i(41039),
                l = i(19388),
                a = i(50633),
                s = i(85587),
                o = i(63425),
                u = i(62697),
                d = i(23744),
                g = i(97335),
                c = i(35994),
                m = i(6215);
            let v = r.gK
                    .compose(
                        r.gK.model('BaseArtist', {
                            id: r.gK.string,
                            name: r.gK.string,
                            various: r.gK.maybe(r.gK.boolean),
                            isComposer: r.gK.maybe(r.gK.boolean),
                            isAvailable: r.gK.boolean,
                            trailer: r.gK.maybe(d.a),
                            coverUri: r.gK.maybe(r.gK.string),
                            coverType: r.gK.maybe(r.gK.string),
                            cutoutCover: r.gK.maybe(o.$),
                        }),
                        g.t,
                        u.E,
                    )
                    .views((e) => ({
                        get key() {
                            return ''.concat(e.id, '_').concat(e.name);
                        },
                        get url() {
                            let { href: t } = (0, c.R)(e.id);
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
                        getDisclaimerEntityRef: (t) => ({ entityType: null != t ? t : s.n.ARTIST, entityId: e.id }),
                    }))
                    .actions((e) => ({
                        toggleLike: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, a.M)(e);
                            if (i.isAuthorized) {
                                let n = yield t.toggleArtistLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, r._n)(e) && n === l.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), n);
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
                    .actions(i(999994).metadataModelActions('artist')),
                    // for PulseSync: END attach addon artist metadata actions
                b = r.gK.model('Counts', { albums: r.gK.number, compilations: r.gK.number, tracks: r.gK.number }),
                y = v.props({ separator: r.gK.maybe(r.gK.string) }),
                K = v.props({ decomposed: r.gK.maybe(r.gK.array(y)), averageColor: r.gK.maybe(r.gK.string), counts: r.gK.maybe(b) }).views((e) => ({
                    get isAvailableForPlaying() {
                        if (void 0 === e.counts) return !0;
                        return e.counts.tracks > 0;
                    },
                }));
        },
        96826: (e, t, i) => {
            i.d(t, { v: () => _ });
            var r = i(40753),
                n = i(80822),
                l = i(80629),
                a = i(5836),
                s = i(24739),
                o = i(90544),
                u = i(62390),
                d = i(88797),
                g = i(47580),
                c = i(50633),
                m = i(27506),
                v = i(85587),
                b = i(63425),
                y = i(62697),
                K = i(23744),
                f = i(78686),
                p = i(63698),
                A = i(16501),
                k = i(70565),
                I = i(5706),
                T = i(25918);
            let h = [l.S.MUSIC, l.S.TRACK, l.S.NOISE, l.S.ASMR],
                _ = r.gK
                    .compose(
                        r.gK.model({
                            id: r.gK.string,
                            isAvailable: r.gK.boolean,
                            isRemoved: r.gK.boolean,
                            title: r.gK.string,
                            trackSource: r.gK.maybe(r.gK.enumeration(Object.values(a.J))),
                            version: r.gK.maybe(r.gK.string),
                            durationMs: r.gK.maybe(r.gK.number),
                            coverUri: r.gK.maybe(r.gK.string),
                            averageColor: r.gK.maybe(r.gK.string),
                            trackParameters: r.gK.maybe(r.gK.frozen()),
                            albums: r.gK.array(s.J),
                            albumId: r.gK.maybe(r.gK.number),
                            artists: r.gK.array(o.P),
                            chart: r.gK.maybe(u.I),
                            type: r.gK.maybe(r.gK.enumeration(Object.values(l.S))),
                            pubDate: r.gK.maybe(r.gK.string),
                            hasLyrics: r.gK.maybe(r.gK.boolean),
                            hasSyncLyrics: r.gK.maybe(r.gK.boolean),
                            trailer: r.gK.maybe(K.a),
                            shouldRememberPosition: r.gK.maybe(r.gK.boolean),
                            streamProgress: r.gK.maybe(T.B),
                            shortDescription: r.gK.maybe(r.gK.string),
                            major: r.gK.maybeNull(r.gK.frozen()),
                            clipIds: r.gK.maybeNull(r.gK.frozen()),
                            genre: r.gK.maybeNull(r.gK.string),
                            realId: r.gK.maybe(r.gK.string),
                            cutoutCover: r.gK.maybe(b.$),
                        }),
                        y.E,
                    )
                    .views((e) => {
                        let t = {
                            get restrictedContentMark() {
                                return (0, d.y)(e.disclaimers);
                            },
                            get isRestrictedByContentSettings() {
                                if (!(0, r._n)(e) || !t.restrictedContentMark) return !1;
                                return (0, c.M)(e).settings.isContentRestrictionActive;
                            },
                            get isAvailableForInteraction() {
                                return e.isAvailable && !t.isRestrictedByContentSettings;
                            },
                            get artistsNames() {
                                return (0, g.j)(e.artists);
                            },
                            get isLiked() {
                                if ((0, r._n)(e)) {
                                    let { library: t } = (0, c.M)(e);
                                    return t.isTrackLiked(e.id);
                                }
                                return !1;
                            },
                            get isDownloaded() {
                                if (!(0, r._n)(e)) return !1;
                                let { slam: t } = (0, c.M)(e);
                                return t.isTrackDownloaded(e.id);
                            },
                            get isDownloading() {
                                if (!(0, r._n)(e)) return !1;
                                let { slam: t } = (0, c.M)(e);
                                return t.isTrackDownloading(e.id);
                            },
                            get downloadingProgress() {
                                if (!(0, r._n)(e)) return 0;
                                let { slam: t } = (0, c.M)(e);
                                return t.getTrackDownloadingProgress(e.id);
                            },
                            get index() {
                                var i, a, s;
                                return null != (s = null == (a = e.albums[0]) || null == (i = a.trackPosition) ? void 0 : i.index) ? s : null;
                            },
                            get isAvailableForDownload() {
                                if (!(0, r._n)(e)) return !1;
                                return (e.type && h.includes(e.type)) || !!t.isUGC;
                            },
                            get isAvailableOnlyForPlus() {
                                var o;
                                return !!(null == (o = this.mainAlbum) ? void 0 : o.isAvailableOnlyForPlus);
                            },
                            getUrl(t) {
                                let { href: i } = (0, p.l)(e.id, e.albumId, t);
                                return i;
                            },
                            get url() {
                                return t.getUrl();
                            },
                            get isDisliked() {
                                if ((0, r._n)(e)) {
                                    let { library: t } = (0, c.M)(e);
                                    return t.isTrackDisliked(e.id);
                                }
                                return !1;
                            },
                            get isTrackPodcast() {
                                if ((0, r._n)(e)) return e.type === l.S.PODCAST;
                                return !1;
                            },
                            get isPlusSubscribed() {
                                if (!(0, r._n)(e)) return !1;
                                let { user: t } = (0, c.M)(e);
                                return t.hasPlus;
                            },
                            get isSyncLyricsAvailableWithOfflineFeature() {
                                if (!(0, r._n)(e) || t.isRestrictedByContentSettings) return !1;
                                let { slam: i } = (0, c.M)(e);
                                return !!e.hasSyncLyrics && !i.isOfflineModeEnabled;
                            },
                            get isSyncLyricsAvailable() {
                                return this.isPlusSubscribed && this.isSyncLyricsAvailableWithOfflineFeature;
                            },
                            get isLyricsAvailable() {
                                if (!(0, r._n)(e) || t.isRestrictedByContentSettings) return !1;
                                let { slam: i, user: n } = (0, c.M)(e);
                                if (!n.hasPlus) return !1;
                                return !!e.hasLyrics && !i.isOfflineModeEnabled;
                            },
                            get isAddToPlaylistAvailable() {
                                if (!(0, r._n)(e)) return !1;
                                return e.isAvailable && !e.isRemoved && !!(e.type || this.isUGC || this.isOwnReplacedToUGC);
                            },
                            get isTrackAudiobook() {
                                if ((0, r._n)(e)) return e.type === l.S.AUDIOBOOK;
                                return !1;
                            },
                            get isTrackFairyTale() {
                                if ((0, r._n)(e)) return e.type === l.S.FAIRY_TALE;
                                return !1;
                            },
                            get isTrackNonMusic() {
                                return this.isTrackPodcast || this.isTrackAudiobook || this.isTrackFairyTale;
                            },
                            get isTrackMusic() {
                                if ((0, r._n)(e)) return (0, I.f)(e.type);
                                return !1;
                            },
                            get objectType() {
                                if (this.isTrackPodcast) return n.DomainObjectType.PodcastEpisode;
                                if (this.isTrackAudiobook || this.isTrackFairyTale) return n.DomainObjectType.AudiobookChapter;
                                return n.DomainObjectType.Track;
                            },
                            get isUGC() {
                                if ((0, r._n)(e)) {
                                    let { isUGC: t } = (0, k.I)(e.trackSource);
                                    return t;
                                }
                                return;
                            },
                            get isOwn() {
                                if ((0, r._n)(e)) {
                                    let { isOwn: t } = (0, k.I)(e.trackSource);
                                    return t;
                                }
                                return;
                            },
                            get isOwnReplacedToUGC() {
                                if ((0, r._n)(e)) {
                                    let { isOwnReplacedToUGC: t } = (0, k.I)(e.trackSource);
                                    return t;
                                }
                                return;
                            },
                            get mainAlbum() {
                                var u, m;
                                return null != (m = null == (u = e.albums) ? void 0 : u[0]) ? m : null;
                            },
                            get mainArtist() {
                                return (0, A.m)(e.artists);
                            },
                            get seeds() {
                                return ['track:'.concat(e.id)];
                            },
                            get isLegalRejected() {
                                // for PulseSync: BEGIN ignore metadata updates after the model is destroyed
                                if (!(0, r._n)(e)) return !1;
                                // for PulseSync: END ignore metadata updates after the model is destroyed
                                return e.getIsLegalRejected(e.isAvailable);
                            },
                            get isUnsafeLegal() {
                                // for PulseSync: BEGIN ignore metadata updates after the model is destroyed
                                if (!(0, r._n)(e)) return !1;
                                // for PulseSync: END ignore metadata updates after the model is destroyed
                                return e.getIsUnsafeLegal(e.isAvailable);
                            },
                            get entityId() {
                                if (e.albumId) return ''.concat(e.id, ':').concat(e.albumId);
                                return e.id;
                            },
                            get hasAlbumLink() {
                                if (!(0, r._n)(e)) return !1;
                                return !!(e.albumId && this.isOwn && e.isAvailable);
                            },
                            get hasTrackLink() {
                                if (!(0, r._n)(e)) return !1;
                                let {
                                    settings: { isMobile: t },
                                    slam: i,
                                } = (0, c.M)(e);
                                return (0, f.t)(e, { isMobile: t, isOfflineModeEnabled: i.isOfflineModeEnabled });
                            },
                            get isNonUserGenerated() {
                                if (!(0, r._n)(e)) return !1;
                                let { isNonUserGenerated: t } = (0, k.I)(e.trackSource);
                                return t;
                            },
                            get hasModalAccess() {
                                return e.hasModalDisclaimer;
                            },
                            getDisclaimerEntityRef: (i) =>
                                i
                                    ? { entityType: i, entityId: e.id }
                                    : t.isTrackPodcast
                                      ? { entityType: v.n.PODCAST, entityId: e.id }
                                      : t.isTrackAudiobook
                                        ? { entityType: v.n.AUDIOBOOK, entityId: e.id }
                                        : { entityType: v.n.TRACK, entityId: e.id },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        afterCreate() {
                            e.trackType = e.type;
                        },
                        changeTrackInfo: (0, r.L3)(function* (t, i) {
                            let { ugcResource: n, modelActionsLogger: l } = (0, r._$)(e);
                            if (e.artists.map((e) => e.name).join(', ') === i && t === e.title) return m.F.OK;
                            try {
                                var a;
                                (yield n.changeTrack({ trackId: e.id, title: t, artist: i }), (e.title = t));
                                let l = (null == (a = e.artists[0]) ? void 0 : a.id) || '0';
                                if (((e.artists = (0, r.wg)([])), i)) {
                                    let t = o.P.create({ id: l, name: i, isAvailable: !0 });
                                    e.artists = (0, r.wg)([t]);
                                }
                                return m.F.OK;
                            } catch (e) {
                                return (l.error(e), m.F.ERROR);
                            }
                        }),
                        toggleLike: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, c.M)(e);
                            if (i.isAuthorized) return yield t.toggleTrackLike({ entityId: e.id, albumId: e.albumId, userId: i.account.data.uid });
                        }),
                        toggleDislike: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, c.M)(e);
                            if (i.isAuthorized) return yield t.toggleTrackDislike({ entityId: e.id, albumId: e.albumId, userId: i.account.data.uid });
                        }),
                        setListeningFinishedStatus: (0, r.L3)(function* () {
                            let t = e.streamProgress;
                            if (t)
                                return (null == t ? void 0 : t.hasEverFinished)
                                    ? yield null == t ? void 0 : t.markUnlistened({ trackId: Number(e.id) })
                                    : yield null == t ? void 0 : t.markListened({ trackId: Number(e.id) });
                        }),
                        getKey: (t) => ''.concat(t, '_').concat(e.id),
                    }))
                    // for PulseSync: BEGIN attach addon track metadata actions
                    .actions(i(999994).metadataModelActions('track'))
                    // for PulseSync: END attach addon track metadata actions
                    .named('Track');
        },
        97335: (e, t, i) => {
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
    },
]);

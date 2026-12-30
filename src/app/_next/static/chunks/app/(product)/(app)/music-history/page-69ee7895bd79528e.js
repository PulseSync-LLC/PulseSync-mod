(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [819, 5507],
    {
        108: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => n });
            var a = i(50987),
                r = i(64485);
            let n = (e, t) => {
                let { formatMessage: i } = (0, a.A)();
                if (e)
                    switch (t) {
                        case r._.AUDIOBOOK:
                            return i({ id: 'non-music.shelf-unsubscribe' });
                        case r._.FAIRY_TALE:
                            return i({ id: 'interface-actions.do-not-like' });
                        default:
                            return i({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case r._.AUDIOBOOK:
                        return i({ id: 'non-music.shelf-subscribe' });
                    case r._.FAIRY_TALE:
                        return i({ id: 'interface-actions.like' });
                    default:
                        return i({ id: 'interface-actions.subscribe' });
                }
            };
        },
        202: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => n });
            var a = i(39499),
                r = i(18755);
            let n = (e) => {
                let { format: t, onSuccess: i, onError: n } = e;
                return {
                    startClipboardWrite: (0, r.c)(() => {
                        let e = () => void 0,
                            r = () => void 0,
                            s = !1,
                            o = new Promise((t, i) => {
                                ((e = t), (r = i));
                            }),
                            l = (async (e) => {
                                try {
                                    (await window.navigator.clipboard.write([e]), null == i || i());
                                } catch (e) {
                                    s || null == n || n(e);
                                }
                            })(new ClipboardItem({ 'text/plain': (async () => new Blob([await o], { type: 'text/plain' }))() }));
                        return {
                            copy: (i) => (e(t(i)), l),
                            cancel: () => {
                                ((s = !0), r(new a.t('Clipboard write cancelled')));
                            },
                        };
                    }),
                };
            };
        },
        554: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => a });
            let a = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(t, ':').concat(i);
            };
        },
        989: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => r });
            let a = new Set(Object.values(i(27673).y)),
                r = (e) => {
                    let t = null == e ? void 0 : e.toLowerCase();
                    return ((e) => 'string' == typeof e && a.has(e))(t) ? t : void 0;
                };
        },
        1401: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => c });
            var a = i(88800),
                r = i(19696),
                n = i(15077),
                s = i(42729),
                o = i(14307),
                l = i.n(o);
            let c = (e) => {
                let { vibe: t, closeToast: i } = e;
                return (0, a.jsx)(s.O, {
                    className: l().root,
                    closeToast: i,
                    entityVariant: n.c.VIBE,
                    customCover: (0, a.jsx)(r.t, { className: l().icon, variant: 'vibe', size: 'xxs' }),
                    collectionUrl: '/collection',
                    isLiked: t.isLiked,
                });
            };
        },
        2147: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => c });
            var a = i(88800),
                r = i(19388),
                n = i(18755),
                s = i(25555),
                o = i(72288),
                l = i(1401);
            let c = function (e) {
                let { showNotificationOnMobile: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    { user: i, paywall: c } = (0, o.g)(),
                    d = (0, s.I)({
                        action: async () => (await (null == e ? void 0 : e.toggleLike())) === r.f.OK,
                        notification: (0, a.jsx)(l.T, { vibe: { isLiked: !(null == e ? void 0 : e.isLiked) } }),
                        showNotificationOnMobile: t,
                    });
                return (0, n.c)(async () => {
                    if (e) {
                        if (i.isAuthorized && !i.hasPlus && !e.isLiked) return void c.openModal();
                        await d();
                    }
                });
            };
        },
        3150: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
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
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => n });
            var a = i(72288),
                r = i(97956);
            let n = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: n },
                    experiments: s,
                } = (0, a.g)();
                return (
                    !(null == n ? void 0 : n.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = s.getExperiment(r.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        5048: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => n });
            var a = i(64485),
                r = i(15077);
            let n = (e) => {
                switch (e) {
                    case a._.PODCAST:
                        return r.c.PODCAST;
                    case a._.AUDIOBOOK:
                        return r.c.AUDIOBOOK;
                    case a._.FAIRY_TALE:
                        return r.c.FAIRY_TALE;
                    default:
                        return r.c.ALBUM;
                }
            };
        },
        6900: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => n, o: () => r });
            var a = i(8655);
            let r = { [a.S.Dark]: 'ym-dark-theme', [a.S.Light]: 'ym-light-theme' },
                n = (e) => {
                    switch (e) {
                        case a.S.Light:
                        case a.S.Dark:
                            return r[e];
                        default:
                            return '';
                    }
                };
        },
        7019: (e) => {
            e.exports = {
                iconContainer: 'QueryToVibeBase_iconContainer__AM7_Y',
                root_withControls: 'QueryToVibeBase_root_withControls__h9kvG',
                comet: 'QueryToVibeBase_comet__TR7wA',
                root: 'QueryToVibeBase_root__YPyW_',
                root_loading: 'QueryToVibeBase_root_loading__ATBRE',
                caption: 'QueryToVibeBase_caption__QUrL9',
                'caption-pulse': 'QueryToVibeBase_caption-pulse__OYj1G',
                iconPulse: 'QueryToVibeBase_iconPulse__113Fc',
                icon: 'QueryToVibeBase_icon__GNNz8',
                icon_lumen: 'QueryToVibeBase_icon_lumen__avViX',
                meta: 'QueryToVibeBase_meta__hQX1A',
                controls: 'QueryToVibeBase_controls__MZ7Wo',
            };
        },
        7227: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var a = i(40753),
                r = i(989),
                n = i(93512);
            let s = (e, t) => (0, a.wg)({ title: e.name, seeds: e.seeds, description: e.description, type: (0, r.a)(e.type), agent: (0, n.K)(t) });
        },
        7665: (e) => {
            e.exports = { ndaLabel: 'ShareVibeMenuItem_ndaLabel__LZvFN' };
        },
        8273: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => l });
            var a = i(88800),
                r = i(65724),
                n = i(1952),
                s = i(34411),
                o = i.n(s);
            let l = (e) => {
                let { isActive: t, count: i = 2, className: s, width: l } = e;
                return (0, a.jsx)('div', {
                    className: (0, r.$)(o().root, s),
                    children: Array.from({ length: i }, (e, i) => (0, a.jsx)(n.W, { isActive: t, width: l, className: o().cover, radius: 'round' }, i)),
                });
            };
        },
        8655: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => a });
            var a = (function (e) {
                return ((e.Dark = 'dark'), (e.Light = 'light'), e);
            })({});
        },
        8824: (e, t, i) => {
            'use strict';
            i.d(t, { MusicHistoryPageStoreProvider: () => $ });
            var a = i(34961),
                r = i(53892),
                n = i(40753),
                s = i(96922),
                o = i(47149),
                l = i(7227);
            let c = (e) => {
                var t, i;
                let { wave: a, agent: r } = e;
                return (0, n.wg)({
                    ...(0, l.l)(a, r),
                    imageUrl: null == r || null == (t = r.cover) ? void 0 : t.uri,
                    colors: { average: '', waveText: '' },
                    backgroundColor: null == r || null == (i = r.cover) ? void 0 : i.color,
                });
            };
            var d = i(52643),
                u = i(74773),
                m = i(14374),
                _ = i(76626);
            let v = (e) => {
                    let { albumId: t, trackId: i } = e.data.itemId;
                    return t ? ''.concat(i, ':').concat(t) : i;
                },
                p = (e, t) => {
                    let i = t ? (0, m.d)(Number(e.data.itemId.trackId), t) : void 0;
                    if ('fullModel' in e.data) {
                        let { fullModel: t } = e.data;
                        return (0, n.wg)({ type: o.D.TRACK, id: v(e), positionInAlbum: i, loadingState: u.G.RESOLVE, data: (0, _.v)(t) });
                    }
                    return (0, n.wg)({ type: o.D.TRACK, id: v(e), positionInAlbum: i, data: null, loadingState: u.G.IDLE });
                };
            var g = i(14283),
                h = i(54020);
            let x = (e) => e.data.itemId.seeds.sort().join(',');
            var b = i(73245);
            let y = (e) => {
                    let { uid: t, kind: i } = e.data.itemId;
                    return ''.concat(t, ':').concat(i);
                },
                C = (e) => e.data.itemId.seeds.sort().join(',');
            var A = i(12622);
            let T = (e) => e.data.itemId.seeds.sort().join(','),
                f = (e) => {
                    var t;
                    let i =
                        null == (t = e.items)
                            ? void 0
                            : t
                                  .map((e) => {
                                      switch (e.context.type) {
                                          case o.D.ALBUM:
                                              return ((e, t) => {
                                                  let { data: i } = e;
                                                  if ('fullModel' in i) {
                                                      let { fullModel: a } = i;
                                                      return (0, n.wg)({
                                                          type: o.D.ALBUM,
                                                          available: a.available,
                                                          id: e.data.itemId.id,
                                                          meta: (0, d.s)({ album: a.album, artists: a.artists }),
                                                          loadingState: u.G.RESOLVE,
                                                          tracks: t.map((e) => p(e, a.trackIdsByVolume)),
                                                      });
                                                  }
                                                  return (0, n.wg)({
                                                      type: o.D.ALBUM,
                                                      available: !0,
                                                      id: e.data.itemId.id,
                                                      meta: null,
                                                      loadingState: u.G.IDLE,
                                                      tracks: t.map((e) => p(e)),
                                                  });
                                              })(e.context, e.tracks);
                                          case o.D.PLAYLIST:
                                              return ((e, t) => {
                                                  let { data: i, type: a } = e;
                                                  if ('fullModel' in i) {
                                                      let { fullModel: r } = i;
                                                      return (0, n.wg)({
                                                          type: a,
                                                          id: y(e),
                                                          meta: { ...(0, b.b)({ playlist: r.playlist }), tracksCount: r.tracksCount },
                                                          loadingState: u.G.RESOLVE,
                                                          tracks: t.map((e) => p(e)),
                                                      });
                                                  }
                                                  return (0, n.wg)({ type: o.D.PLAYLIST, id: y(e), meta: null, loadingState: u.G.IDLE, tracks: t.map((e) => p(e)) });
                                              })(e.context, e.tracks);
                                          case o.D.ARTIST:
                                              return ((e, t) => {
                                                  let { data: i, type: a } = e;
                                                  if ('fullModel' in i) {
                                                      let { fullModel: r } = i;
                                                      return (0, n.wg)({
                                                          type: a,
                                                          available: r.available,
                                                          id: e.data.itemId.id,
                                                          meta: (0, g.a)({ artist: r.artist }),
                                                          loadingState: u.G.RESOLVE,
                                                          tracks: t.map((e) => p(e)),
                                                      });
                                                  }
                                                  return (0, n.wg)({
                                                      type: a,
                                                      available: !0,
                                                      id: e.data.itemId.id,
                                                      meta: null,
                                                      loadingState: u.G.IDLE,
                                                      tracks: t.map((e) => p(e)),
                                                  });
                                              })(e.context, e.tracks);
                                          case o.D.WAVE:
                                              return ((e, t) => {
                                                  let { data: i, type: a } = e;
                                                  if ('fullModel' in i) {
                                                      let { fullModel: r } = i;
                                                      return (0, n.wg)({
                                                          type: a,
                                                          id: T(e),
                                                          meta: {
                                                              ...(0, A.e)(r.wave),
                                                              imageUrl: r.simpleWaveForegroundImageUrl,
                                                              backgroundColor: r.simpleWaveBackgroundColor,
                                                          },
                                                          loadingState: u.G.RESOLVE,
                                                          tracks: t.map((e) => p(e)),
                                                      });
                                                  }
                                                  return (0, n.wg)({ type: a, id: T(e), meta: null, loadingState: u.G.IDLE, tracks: t.map((e) => p(e)) });
                                              })(e.context, e.tracks);
                                          case o.D.MULTIVIBE_WAVE:
                                              return ((e, t) => {
                                                  let { data: i } = e;
                                                  return 'fullModel' in i
                                                      ? (0, n.wg)({
                                                            type: o.D.MULTIVIBE_WAVE,
                                                            id: x(e),
                                                            meta: c(i.fullModel),
                                                            loadingState: u.G.RESOLVE,
                                                            tracks: t.map((e) => p(e)),
                                                        })
                                                      : (0, n.wg)({ type: o.D.MULTIVIBE_WAVE, id: x(e), meta: null, loadingState: u.G.IDLE, tracks: t.map((e) => p(e)) });
                                              })(e.context, e.tracks);
                                          case o.D.SEARCH:
                                          case o.D.OTHER:
                                              return ((e, t) => {
                                                  let { type: i } = e;
                                                  return (0, n.wg)({ type: i, id: (0, h.A)(), tracks: t.map((e) => p(e)) });
                                              })(e.context, e.tracks);
                                          case o.D.QUERY_TO_VIBE:
                                              return ((e, t) => {
                                                  let { data: i } = e;
                                                  if ('fullModel' in i) {
                                                      let { fullModel: a } = i;
                                                      return (0, n.wg)({
                                                          type: o.D.QUERY_TO_VIBE,
                                                          id: C(e),
                                                          meta: { ...(0, l.l)(a.wave, a.agent) },
                                                          loadingState: u.G.RESOLVE,
                                                          tracks: t.map((e) => p(e)),
                                                      });
                                                  }
                                                  return (0, n.wg)({ type: o.D.QUERY_TO_VIBE, id: C(e), meta: null, loadingState: u.G.IDLE, tracks: t.map((e) => p(e)) });
                                              })(e.context, e.tracks);
                                          default:
                                              return null;
                                      }
                                  })
                                  .filter((e) => e);
                    return { date: e.date, blocks: null != i ? i : null };
                },
                k = (e) => (null == e ? void 0 : e.type) === o.D.WAVE || (null == e ? void 0 : e.type) === o.D.MULTIVIBE_WAVE;
            var I = i(59497);
            let E = n.gK.compose(
                n.gK.model({
                    id: n.gK.string,
                    type: n.gK.enumeration(Object.values(o.D)),
                    tabIndex: n.gK.number,
                    blockIndex: n.gK.number,
                    trackIndex: n.gK.maybeNull(n.gK.number),
                }),
                I.X,
            );
            var N = i(24739),
                S = i(27277);
            let L = (e) => ({ type: S.z4.Unloaded, meta: { id: e.entityId } });
            var j = i(96826);
            let R = n.gK
                    .compose(
                        n.gK.model('MusicHistoryTrack', {
                            type: n.gK.literal(o.D.TRACK),
                            id: n.gK.string,
                            data: n.gK.maybeNull(j.v),
                            positionInAlbum: n.gK.maybe(n.gK.number),
                        }),
                        I.X,
                    )
                    .views((e) => ({
                        get key() {
                            return ''.concat(e.type, '_').concat(e.id);
                        },
                        get isShimmerVisible() {
                            return e.isNeededToLoad || e.isLoading || e.isRejected;
                        },
                        get isShimmerActive() {
                            return e.isLoading;
                        },
                        get entityId() {
                            var t;
                            if (!e.data) return e.id;
                            let { id: i, albums: a } = e.data,
                                r = null == (t = a[0]) ? void 0 : t.id;
                            return r ? ''.concat(i, ':').concat(r) : i;
                        },
                    }))
                    .named('MusicHistoryPlaylist'),
                w = n.gK.compose(n.gK.model('MusicHistoryBaseBlock', { id: n.gK.string, tracks: n.gK.array(R) }), I.X).views((e) => ({
                    get isShimmerVisible() {
                        return e.isNeededToLoad || e.isLoading || e.isRejected;
                    },
                    get isShimmerActive() {
                        return e.isLoading;
                    },
                    get contextId() {
                        return e.id;
                    },
                    get entitiesData() {
                        return e.tracks.map(L);
                    },
                })),
                O = w
                    .props({ type: n.gK.literal(o.D.ALBUM), available: n.gK.boolean, meta: n.gK.maybeNull(N.J) })
                    .views((e) => ({
                        get key() {
                            return ''.concat(e.type, '_').concat(e.id);
                        },
                        get autoflowSeeds() {
                            var t;
                            return ['album:'.concat(null == (t = e.meta) ? void 0 : t.id)];
                        },
                    }))
                    .named('MusicHistoryAlbum');
            var M = i(90544);
            let P = w
                    .props({ type: n.gK.literal(o.D.ARTIST), available: n.gK.boolean, meta: n.gK.maybeNull(M.P) })
                    .views((e) => ({
                        get key() {
                            return ''.concat(e.type, '_').concat(e.id);
                        },
                        get autoflowSeeds() {
                            var t;
                            return ['artist:'.concat(null == (t = e.meta) ? void 0 : t.id)];
                        },
                    }))
                    .named('MusicHistoryArtist'),
                B = n.gK
                    .model('MusicHistoryCommon', { id: n.gK.string, type: n.gK.union(n.gK.literal(o.D.OTHER), n.gK.literal(o.D.SEARCH)), tracks: n.gK.array(R) })
                    .views((e) => ({
                        get key() {
                            return ''.concat(e.type, '_').concat(e.id);
                        },
                        get contextId() {
                            return e.tracks.map((e) => e.id).join(',');
                        },
                        get entitiesData() {
                            return e.tracks.map(L);
                        },
                    }));
            var D = i(78460);
            let K = w
                .props({ type: n.gK.literal(o.D.PLAYLIST), meta: n.gK.maybeNull(D.I) })
                .views((e) => ({
                    get key() {
                        return ''.concat(e.type, '_').concat(e.id);
                    },
                    get autoflowSeeds() {
                        var t, i;
                        return ['playlist:'.concat(null == (t = e.meta) ? void 0 : t.uid, '_').concat(null == (i = e.meta) ? void 0 : i.kind)];
                    },
                }))
                .named('MusicHistoryPlaylist');
            var U = i(41814),
                V = i(90420);
            let H = w
                    .props({
                        id: n.gK.string,
                        type: n.gK.union(n.gK.literal(o.D.WAVE), n.gK.literal(o.D.MULTIVIBE_WAVE), n.gK.literal(o.D.QUERY_TO_VIBE)),
                        meta: n.gK.maybeNull(U.G),
                    })
                    .views((e) => ({
                        get key() {
                            return ''.concat(e.type, '_').concat(e.id);
                        },
                        get contextId() {
                            var t, i;
                            return null != (i = null == (t = e.meta) ? void 0 : t.stationId) ? i : V.M1;
                        },
                        get autoflowSeeds() {
                            var a;
                            return null == (a = e.meta) ? void 0 : a.seeds;
                        },
                        get isMultivibe() {
                            return e.type === o.D.MULTIVIBE_WAVE;
                        },
                    })),
                z = n.gK.union(O, P, K, H, B),
                W = n.gK.model('MusicHistoryTab', { date: n.gK.string, blocks: n.gK.maybeNull(n.gK.array(z)) }).views((e) => ({
                    getVisibleBlocks(t) {
                        var i;
                        let a = [];
                        return (
                            null == (i = e.blocks) ||
                                i.forEach((e, i) => {
                                    (e.type !== o.D.QUERY_TO_VIBE || (t && e.meta)) && a.push({ block: e, blockIndex: i });
                                }),
                            a
                        );
                    },
                })),
                Y = n.gK
                    .compose(
                        n.gK.model('MusicHistoryPage', {
                            indexesMap: n.gK.map(n.gK.number),
                            items: n.gK.maybeNull(n.gK.array(E)),
                            datesMap: n.gK.map(n.gK.boolean),
                            tabs: n.gK.maybeNull(n.gK.array(W)),
                        }),
                        I.X,
                    )
                    .views((e) => {
                        let t = {
                            get isEmpty() {
                                var i;
                                return (e.isResolved || e.isRejected) && (null == (i = e.tabs) ? void 0 : i.length) === 0;
                            },
                            get isShimmerVisible() {
                                return e.isNeededToLoad || e.isLoading || e.isRejected;
                            },
                            get isShimmerActive() {
                                return e.isLoading;
                            },
                            getStartAndEndIndexes(t) {
                                var i, a;
                                let r = t,
                                    n = t + 1;
                                return (
                                    (null == (i = e.items) ? void 0 : i.slice(t - 25 + 1, t).some((e) => !e.isResolved)) && (r = t - 25 + 1),
                                    (null == (a = e.items) ? void 0 : a.slice(t, t + 25).some((e) => !e.isResolved)) && (n = t + 25),
                                    [r, n]
                                );
                            },
                            getItemsToLoad(i) {
                                var a, r;
                                let [n, s] = t.getStartAndEndIndexes(i);
                                return null != (r = null == (a = e.items) ? void 0 : a.slice(n, s).filter((e) => !e.isResolved)) ? r : [];
                            },
                            isInObservationRange(t) {
                                var i;
                                return (0 !== t && t % 25 == 0) || (e.items && t === (null == (i = e.items) ? void 0 : i.length) - 1);
                            },
                            getVisibleBlockOffsets(t) {
                                var i, a;
                                let r = 0;
                                return null !=
                                    (a =
                                        null == (i = e.tabs)
                                            ? void 0
                                            : i.map((e) => {
                                                  let i = r;
                                                  return ((r += e.getVisibleBlocks(t).length), i);
                                              }))
                                    ? a
                                    : [];
                            },
                            get dates() {
                                var a, r;
                                return null != (r = null == (a = e.tabs) ? void 0 : a.map((e) => e.date)) ? r : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            fillItemsAndIndexes() {
                                var t;
                                let i = 0;
                                ((e.items = (0, n.wg)([])),
                                    null == (t = e.tabs) ||
                                        t.forEach((t, a) => {
                                            var r;
                                            (e.datesMap.set(t.date, !1),
                                                null == (r = t.blocks) ||
                                                    r.forEach((t, r) => {
                                                        var n;
                                                        let s = t.id;
                                                        (e.indexesMap.set(''.concat(a, '_').concat(r, '_').concat(s), i),
                                                            null == (n = e.items) ||
                                                                n.push({
                                                                    id: s,
                                                                    type: t.type,
                                                                    tabIndex: a,
                                                                    blockIndex: r,
                                                                    trackIndex: null,
                                                                    loadingState: i < 25 ? u.G.RESOLVE : u.G.IDLE,
                                                                }),
                                                            ++i,
                                                            t.tracks.forEach((t, n) => {
                                                                var s;
                                                                (e.indexesMap.set(''.concat(a, '_').concat(r, '_').concat(n, '_').concat(t.id), i),
                                                                    null == (s = e.items) ||
                                                                        s.push({
                                                                            id: t.id,
                                                                            type: t.type,
                                                                            tabIndex: a,
                                                                            blockIndex: r,
                                                                            trackIndex: n,
                                                                            loadingState: i < 25 ? u.G.RESOLVE : u.G.IDLE,
                                                                        }),
                                                                    ++i);
                                                            }));
                                                    }));
                                        }));
                            },
                            setTrack(t, i) {
                                var a, r, n, s;
                                let { tabIndex: o, blockIndex: l, trackIndex: c } = t,
                                    { fullModel: d } = i.data;
                                if (null === c) return;
                                let m = null == (s = e.tabs) || null == (n = s[o]) || null == (r = n.blocks) || null == (a = r[l]) ? void 0 : a.tracks[c];
                                m && ((m.data = (0, _.v)(d)), (m.loadingState = u.G.RESOLVE));
                            },
                            setAlbum(t, i) {
                                var a, r, n;
                                let { tabIndex: l, blockIndex: c } = t,
                                    { fullModel: _ } = i.data,
                                    v = null == (n = e.tabs) || null == (r = n[l]) || null == (a = r.blocks) ? void 0 : a[c];
                                (null == v ? void 0 : v.type) === o.D.ALBUM &&
                                    ((v.meta = (0, d.s)({ album: _.album, artists: _.artists })),
                                    v.tracks.forEach((e) => {
                                        let t = Number((0, s.d)(e.id)[0]);
                                        e.positionInAlbum = (0, m.d)(t, _.trackIdsByVolume);
                                    }),
                                    (v.loadingState = u.G.RESOLVE));
                            },
                            setArtist(t, i) {
                                var a, r, n;
                                let { tabIndex: s, blockIndex: l } = t,
                                    { fullModel: c } = i.data,
                                    d = null == (n = e.tabs) || null == (r = n[s]) || null == (a = r.blocks) ? void 0 : a[l];
                                (null == d ? void 0 : d.type) === o.D.ARTIST && ((d.meta = (0, g.a)({ artist: c.artist })), (d.loadingState = u.G.RESOLVE));
                            },
                            setPlaylist(t, i) {
                                var a, r, n;
                                let { tabIndex: s, blockIndex: l } = t,
                                    { fullModel: c } = i.data,
                                    d = null == (n = e.tabs) || null == (r = n[s]) || null == (a = r.blocks) ? void 0 : a[l];
                                (null == d ? void 0 : d.type) === o.D.PLAYLIST &&
                                    ((d.meta = { ...(0, b.b)({ playlist: c.playlist }), tracksCount: c.tracksCount }), (d.loadingState = u.G.RESOLVE));
                            },
                            setVibe(t, i) {
                                var a, r, n;
                                let { tabIndex: s, blockIndex: o } = t,
                                    { fullModel: l } = i.data,
                                    c = null == (n = e.tabs) || null == (r = n[s]) || null == (a = r.blocks) ? void 0 : a[o];
                                k(c) &&
                                    ((c.meta = { ...(0, A.e)(l.wave), imageUrl: l.simpleWaveForegroundImageUrl, backgroundColor: l.simpleWaveBackgroundColor }),
                                    (c.loadingState = u.G.RESOLVE));
                            },
                            setMultivibe(t, i) {
                                var a, r, n;
                                let { tabIndex: s, blockIndex: o } = t,
                                    { fullModel: l } = i.data,
                                    d = null == (n = e.tabs) || null == (r = n[s]) || null == (a = r.blocks) ? void 0 : a[o];
                                k(d) && ((d.meta = c(l)), (d.loadingState = u.G.RESOLVE));
                            },
                            getMusicHistory: (0, n.L3)(function* () {
                                let { musicHistoryResource: i, modelActionsLogger: a } = (0, n._$)(e);
                                if (e.loadingState !== u.G.PENDING)
                                    try {
                                        e.loadingState = u.G.PENDING;
                                        let a = yield i.getMusicHistory({ fullModelsCount: 25 }),
                                            r = ((e) => {
                                                let t = { historyTabs: [] },
                                                    i = 0;
                                                for (let n of e.historyTabs) {
                                                    var a, r;
                                                    if (i > 1e3) break;
                                                    let e = { ...n, items: [] };
                                                    for (let t of null != (a = n.items) ? a : []) {
                                                        if (i > 1e3) break;
                                                        let a = { ...t, tracks: [] };
                                                        for (let e of t.tracks) {
                                                            if (i > 1e3) break;
                                                            (a.tracks.push(e), ++i);
                                                        }
                                                        null == (r = e.items) || r.push(a);
                                                    }
                                                    e.items && e.items.length > 0 && t.historyTabs.push(e);
                                                }
                                                return t;
                                            })(a);
                                        ((e.tabs = (0, n.wg)(r.historyTabs.map(f))), t.fillItemsAndIndexes(), (e.loadingState = u.G.RESOLVE));
                                    } catch (t) {
                                        (a.error(t), (e.loadingState = u.G.REJECT));
                                    }
                            }),
                            getItems: (0, n.L3)(function* (i) {
                                let { musicHistoryResource: a, modelActionsLogger: r } = (0, n._$)(e);
                                try {
                                    let r = e.getItemsToLoad(i);
                                    r.forEach((e) => {
                                        e.loadingState = u.G.RESOLVE;
                                    });
                                    let n = yield a.getMusicHistoryItems({
                                            items: r
                                                .map((e) => {
                                                    switch (e.type) {
                                                        case o.D.ARTIST:
                                                        case o.D.ALBUM:
                                                            return { type: e.type, data: { itemId: { id: e.id } } };
                                                        case o.D.PLAYLIST: {
                                                            let [t, i] = e.id.split(':');
                                                            return { type: e.type, data: { itemId: { uid: Number(t), kind: Number(i) } } };
                                                        }
                                                        case o.D.WAVE:
                                                        case o.D.MULTIVIBE_WAVE:
                                                            return { type: e.type, data: { itemId: { seeds: e.id.split(',') } } };
                                                        case o.D.TRACK: {
                                                            let [t, i] = e.id.split(':');
                                                            return { type: e.type, data: { itemId: { trackId: String(t), albumId: i } } };
                                                        }
                                                        default:
                                                            return null;
                                                    }
                                                })
                                                .filter((e) => e),
                                        }),
                                        s = r.reduce((e, t) => {
                                            let i = ''.concat(t.type, '_').concat(t.id);
                                            if (i in e) {
                                                var a;
                                                null == (a = e[i]) || a.push(t);
                                            } else e[i] = [t];
                                            return e;
                                        }, {});
                                    n.items.forEach((e) => {
                                        var i;
                                        null ==
                                            (i =
                                                s[
                                                    ((e) => {
                                                        switch (e.type) {
                                                            case o.D.ALBUM:
                                                                return ''.concat(e.type, '_').concat(e.data.itemId.id);
                                                            case o.D.TRACK:
                                                                return ''.concat(e.type, '_').concat(v(e));
                                                            case o.D.WAVE:
                                                                return ''.concat(e.type, '_').concat(T(e));
                                                            case o.D.MULTIVIBE_WAVE:
                                                                return ''.concat(e.type, '_').concat(x(e));
                                                            case o.D.PLAYLIST:
                                                                return ''.concat(e.type, '_').concat(y(e));
                                                            case o.D.ARTIST:
                                                                return ''.concat(e.type, '_').concat(e.data.itemId.id);
                                                            case o.D.QUERY_TO_VIBE:
                                                                return ''.concat(e.type, '_').concat(C(e));
                                                        }
                                                    })(e)
                                                ]) ||
                                            i.forEach((i) => {
                                                switch (e.type) {
                                                    case o.D.ALBUM:
                                                        t.setAlbum(i, e);
                                                        break;
                                                    case o.D.TRACK:
                                                        t.setTrack(i, e);
                                                        break;
                                                    case o.D.WAVE:
                                                        t.setVibe(i, e);
                                                        break;
                                                    case o.D.MULTIVIBE_WAVE:
                                                        t.setMultivibe(i, e);
                                                        break;
                                                    case o.D.PLAYLIST:
                                                        t.setPlaylist(i, e);
                                                        break;
                                                    case o.D.ARTIST:
                                                        t.setArtist(i, e);
                                                }
                                                i.loadingState = u.G.RESOLVE;
                                            });
                                    });
                                } catch (e) {
                                    r.error(e);
                                }
                            }),
                            setDatesMap(t, i) {
                                e.datesMap.set(t, i);
                            },
                            reset() {
                                ((e.items = null), (e.tabs = null), e.indexesMap.clear(), e.datesMap.clear(), (e.loadingState = u.G.IDLE));
                            },
                        };
                        return t;
                    }),
                F = { loadingState: u.G.IDLE, indexesMap: {}, items: null, datesMap: {}, tabs: null },
                { pageStoreProvider: G } = (0, a.W)({ createStore: (e) => Y.create(F, e), patchKey: r.n.MUSIC_HISTORY }),
                $ = G;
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
        10829: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => x });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(17392),
                l = i(34126),
                c = i(39079),
                d = i(72288),
                u = i(39267),
                m = i(13619),
                _ = i(73805),
                v = i(15232),
                p = i(56712),
                g = i(26243),
                h = i.n(g);
            let x = (0, n.PA)((e) => {
                var t;
                let {
                        track: i,
                        playContextParams: n,
                        className: g,
                        withDNDBlock: x,
                        isDragging: b,
                        draggingClassName: y,
                        ignoreDislikedStyles: C,
                        withSecondaryColor: A,
                        handleRemove: T,
                        withDislike: f,
                        withTrailer: k = !0,
                        beforeTitle: I,
                        removeButtonAriaLabel: E,
                        hideControls: N,
                    } = e,
                    S = (0, c.D)({ playContextParams: n, entityId: i.entityId }),
                    {
                        settings: { isMobile: L },
                    } = (0, d.g)(),
                    j = (0, l.X)(i.trackSource, { isMobile: L }),
                    R = (0, s.useCallback)(
                        (e) =>
                            (0, a.jsx)(u.q, {
                                hasContentRestrictionModalAccess: i.isAvailable && i.isRestrictedByContentSettings,
                                isAvailable: i.isAvailableForInteraction,
                                isDisliked: i.isDisliked,
                                coverUri: i.coverUri,
                                title: i.title,
                                className: h().playButtonCell,
                                ignoreDislikedStyles: C,
                                radius: 'xs',
                                ...e,
                            }),
                        [C, i.coverUri, i.isAvailable, i.isRestrictedByContentSettings, i.isAvailableForInteraction, i.isDisliked, i.title],
                    );
                return (0, a.jsx)(p.C, {
                    className: (0, r.$)(g, { [h().trackWithDots]: x, [h().important]: x }),
                    track: i,
                    beforeBlock: x ? (0, a.jsx)(m.O, { className: (0, r.$)(h().dots, y), isDragging: b }) : void 0,
                    meta: (0, a.jsx)(v.j, { withArtistLink: j, beforeTitle: I, track: i, ignoreDislikedStyles: C, withSecondaryColor: A }),
                    playButtonCellRender: R,
                    controls: (0, a.jsx)(_.Q, {
                        track: i,
                        className: h().controlsBarCell,
                        ignoreDislikedStyles: C,
                        utmLink: null == (t = n.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: A,
                        handleRemove: T,
                        withDislike: f,
                        withTrailer: k,
                        removeButtonAriaLabel: E,
                        hideControls: N,
                    }),
                    ...S,
                    'data-test-id': o.Kq.track.TRACK_PLAYLIST,
                });
            });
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
        12622: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => s });
            var a = i(40753),
                r = i(989),
                n = i(93512);
            let s = (e) => {
                var t, i, s, o;
                return (0, a.wg)({
                    title: e.title,
                    description: e.header,
                    seeds: e.seeds,
                    animationUrl: e.animationUrl,
                    backgroundImageUrl: e.backgroundImageUrl,
                    imageUrl: e.imageUrl,
                    colors: {
                        average: null != (s = null == (t = e.colors) ? void 0 : t.average) ? s : '',
                        waveText: null != (o = null == (i = e.colors) ? void 0 : i.waveText) ? o : '',
                    },
                    agent: (0, n.K)(e.agent),
                    type: (0, r.a)(e.type),
                });
            };
        },
        12906: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => n });
            var a = i(40753),
                r = i(57285);
            let n = (e) => {
                let t = (0, r.n)(e);
                return (0, a.wg)(t);
            };
        },
        13619: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => l });
            var a = i(88800),
                r = i(65724),
                n = i(19696),
                s = i(30907),
                o = i.n(s);
            let l = (e) => {
                let { isDragging: t, className: i } = e;
                return (0, a.jsx)(n.t, { variant: 'dragDots', size: 'xxs', className: (0, r.$)(o().root, { [o().root_active]: t }, i), 'aria-hidden': !0 });
            };
        },
        13797: (e) => {
            e.exports = {
                root: 'AlbumTrackShimmer_root__fBjbK',
                infoContainer: 'AlbumTrackShimmer_infoContainer__4fdAk',
                coverContainer: 'AlbumTrackShimmer_coverContainer__frW12',
                textContainer: 'AlbumTrackShimmer_textContainer__5wNPM',
                title: 'AlbumTrackShimmer_title__HC_Pa',
                cover: 'AlbumTrackShimmer_cover__36UkV',
                action: 'AlbumTrackShimmer_action__oI5t5',
            };
        },
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => H });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(65840),
                l = i(24792),
                c = i(24548),
                d = i(18755),
                u = i(72288),
                m = i(35994);
            let _ = (e, t) => {
                let { withLink: i, separator: a } = t,
                    r = i && !e.various ? (0, m.R)(e.id) : null;
                return { artist: e, name: e.name, separator: a, link: r };
            };
            var v = i(21010),
                p = i.n(v),
                g = i(17392),
                h = i(24767),
                x = i(91292),
                b = i(50987),
                y = i(80822),
                C = i(7600),
                A = i(78940),
                T = i(55693),
                f = i(58217);
            let k = (0, n.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: r, captionSize: n = 'm', allArtistsTitle: s, withCustomTooltip: o, hoverSettings: c } = e,
                        {
                            name: m,
                            link: _,
                            title: v,
                            ariaLabel: p,
                            tooltipText: k,
                            isTooltipEnabled: I,
                            handleNavigate: E,
                        } = ((e) => {
                            var t, i;
                            let { item: a, allArtistsTitle: r, withCustomTooltip: n } = e,
                                { formatMessage: s } = (0, b.A)(),
                                o = ((e, t) => {
                                    let { item: i, allArtistsTitle: a, withCustomTooltip: r } = e,
                                        n = a || i.name;
                                    return {
                                        ...i,
                                        title: r ? void 0 : n,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: n,
                                        isTooltipEnabled: !a && r,
                                    };
                                })({ item: a, allArtistsTitle: r, withCustomTooltip: n }, s),
                                {
                                    track: l,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                m = (0, A.Z)(null != (i = null == (t = o.link) ? void 0 : t.href) ? i : o.artist.url),
                                { sendNavigateSearchFeedback: _ } = (0, T.z)(),
                                v = (0, C.S)(),
                                p = (0, d.c)((e) => {
                                    (c && l.isOpened && l.close(), m(e));
                                }),
                                g = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: a, fullscreenPlayer: r, fullscreenVideoPlayer: n } = (0, u.g)(),
                                        { modal: s } = a;
                                    return (0, f.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), s.isOpened && (a.reset(), s.close()), r.isOpened && r.close());
                                        },
                                        onAfterHandled: () => {
                                            n.modal.isOpened && n.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: o.artist, callback: p }),
                                h = (0, d.c)((e) => {
                                    (v({ to: y.AppScreen.ArtistScreen }), null == _ || _(), g(e));
                                });
                            return { ...o, handleNavigate: h };
                        })({ item: t, allArtistsTitle: s, withCustomTooltip: o });
                    return _
                        ? (0, a.jsx)(x.N, {
                              ..._,
                              'aria-label': p,
                              className: i,
                              onClick: E,
                              title: v,
                              'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, a.jsx)(l.m, {
                                  enabled: I,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: k,
                                  hoverSettings: c,
                                  children: (0, a.jsx)(h.t, { variant: 'span', type: 'entity', size: n, weight: 'medium', className: r, children: m }),
                              }),
                          })
                        : (0, a.jsx)(l.m, {
                              enabled: I,
                              offsetOptions: 4,
                              placement: 'top',
                              text: k,
                              hoverSettings: c,
                              children: (0, a.jsx)(h.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: n,
                                  weight: 'medium',
                                  className: r,
                                  title: v,
                                  'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: m,
                              }),
                          });
                }),
                I = (e) => {
                    let { group: t, linkClassName: i, captionClassName: r, captionSize: n, allArtistsTitle: o, withCustomTooltip: l, hoverSettings: c } = e;
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, a.jsx)(k, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: r,
                                captionSize: n,
                                allArtistsTitle: o,
                                withCustomTooltip: l,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, a.jsxs)(
                                    s.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, a.jsx)(k, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: r,
                                                captionSize: n,
                                                allArtistsTitle: o,
                                                withCustomTooltip: l,
                                                hoverSettings: c,
                                            }),
                                        ],
                                    },
                                    e.artist.id,
                                ),
                            ),
                        ],
                    });
                };
            var E = i(74648),
                N = i(59583);
            let S = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: n } = e;
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        ' ',
                        (0, a.jsx)(N.N, {
                            role: 'button',
                            href: '',
                            className: (0, r.$)(p().spoiler, i),
                            onClick: n,
                            rel: 'nofollow',
                            'data-test-id': g.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, a.jsx)(E.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var L = i(61013),
                j = i(87819),
                R = i(40634),
                w = i(48468),
                O = i.n(w);
            let M = (0, n.PA)((e) => {
                    let { label: t, artists: i, forwardRef: r } = e;
                    return (0, a.jsxs)(l.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, j.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, a.jsx)('div', { ref: r, children: t }),
                            (0, a.jsx)(l.Z, { className: O().tooltipContent, children: i.map((e) => (0, a.jsx)(R.V, { artist: e, className: O().artistItem }, e.id)) }),
                        ],
                    });
                }),
                P = (0, s.forwardRef)((e, t) => (0, a.jsx)(M, { forwardRef: t, ...e }));
            var B = i(42551),
                D = i(70396),
                K = i.n(D);
            let U = (0, n.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: n } = (0, b.A)();
                    return (0, a.jsx)(B.W1, {
                        isMobile: !0,
                        className: (0, r.$)(K().root, K().important),
                        label: t,
                        ariaLabel: n({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, a.jsx)(R.V, { artist: e }, e.id)),
                    });
                }),
                V = (0, n.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: r } = e,
                        [n, l] = (0, s.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        m = (0, d.c)(() => {
                            let e = r.current;
                            e && l(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        _ = (0, o.L)(() =>
                            (0, L.A)(() => {
                                m();
                            }, 100),
                        );
                    if (
                        ((0, s.useEffect)(
                            () => (
                                window.addEventListener('resize', _),
                                m(),
                                () => {
                                    window.removeEventListener('resize', _);
                                }
                            ),
                            [_, m],
                        ),
                        (0, s.useEffect)(() => {
                            m();
                        }, [t, m]),
                        0 !== t.length)
                    )
                        return (n || c) && (!c || 1 !== t.length) ? (c ? (0, a.jsx)(U, { artists: t, label: i }) : (0, a.jsx)(P, { artists: t, label: i })) : i;
                }),
                H = (0, n.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: n,
                            linkClassName: m,
                            captionClassName: v,
                            captionSize: g,
                            variant: h = 'breakAll',
                            spoilerComponent: x,
                            ...b
                        } = e,
                        y = ((e) => {
                            var t, i, a;
                            let { separator: r, visibleArtistsCount: n, withLink: o, withComposer: l, artistIdWithoutLink: c, withContextMenu: m } = e,
                                v = null != (t = e.artists) ? t : [],
                                p = null == (i = e.withAllArtistsTitle) || i,
                                g = null == (a = e.withCustomTooltip) || a,
                                h = (0, s.useRef)(null),
                                [x, b] = (0, s.useState)(!1),
                                {
                                    settings: { isMobile: y },
                                } = (0, u.g)(),
                                C = ((!y || 1 === v.length) && m) || !m,
                                A = ((e, t) => {
                                    var i, a, r;
                                    let n = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        s = null == (a = null == t ? void 0 : t.withLink) || a,
                                        o = null != (r = null == t ? void 0 : t.separator) ? r : ', ',
                                        l = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(o),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: a } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => a || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: n, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: a, separator: r, isFirst: n } = t;
                                                return {
                                                    primary: _(e, { withLink: a, separator: n ? void 0 : r }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = r ? e.separator : '';
                                                        return _(e, { withLink: a, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: s && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: o, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: l,
                                        hiddenArtistsCount: d,
                                    };
                                })(v, { separator: r, visibleArtistsCount: x ? void 0 : n, withComposer: l, withLink: !!C && o, artistIdWithoutLink: c }),
                                T = p ? A.allArtistsTitle : '',
                                f = (0, d.c)((e) => {
                                    (b(!0), e.preventDefault());
                                });
                            return {
                                artists: v,
                                groups: A.groups,
                                hiddenArtistsCount: A.hiddenArtistsCount,
                                allArtistsTitle: T,
                                withCustomTooltip: g,
                                withContextMenu: m,
                                labelRef: h,
                                handleOnSpoilerClick: f,
                                isTooltipEnabled: !!T && g && !m && !y,
                                title: !T || g || m ? void 0 : T,
                            };
                        })(b),
                        C = (0, o.L)(() =>
                            y.hiddenArtistsCount <= 0
                                ? null
                                : (0, s.isValidElement)(x)
                                  ? x
                                  : (0, a.jsx)(S, { spoilerClassName: n, spoilerArtistsCount: y.hiddenArtistsCount, handleOnSpoilerClick: y.handleOnSpoilerClick }),
                        ),
                        A = (0, a.jsx)(l.m, {
                            referenceRef: y.labelRef,
                            enabled: y.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: y.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, a.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, r.$)(p().root, p()['root_variant_'.concat(h)], { [p().root_clamp]: i && i > 0, [p().ellipsis]: !i }, t),
                                title: y.title,
                                children: [
                                    y.groups.map((e) =>
                                        (0, a.jsx)(
                                            I,
                                            {
                                                group: e,
                                                linkClassName: m,
                                                captionClassName: v,
                                                captionSize: g,
                                                allArtistsTitle: y.allArtistsTitle,
                                                withCustomTooltip: y.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    C,
                                ],
                            }),
                        });
                    return y.withContextMenu ? (0, a.jsx)(V, { labelRef: y.labelRef, artists: y.artists, label: A }) : A;
                });
        },
        14283: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => o });
            var a = i(40753),
                r = i(51724),
                n = i(12906),
                s = i(53399);
            let o = (e) => {
                var t, i;
                let { artist: o, trailer: l, isComposer: c, likesCount: d } = e,
                    u = (0, s.m)(o.decomposed),
                    { available: m, disclaimers: _ } = (0, r.f)(o);
                return (0, a.wg)({
                    id: String(o.id),
                    name: o.name,
                    // for PulseSync WebHost: BEGIN accept alternate addon album cover fields
                    coverUri: (null == (t = o.cover) ? void 0 : t.uri) ?? o.coverUri ?? o.ogImage,
                    // for PulseSync WebHost: END accept alternate addon album cover fields
                    various: o.various,
                    decomposed: u,
                    isAvailable: m,
                    disclaimers: _,
                    isComposer: c,
                    averageColor: null == (i = o.cover) ? void 0 : i.color,
                    trailer: (0, n.m)(l),
                    likesCount: d,
                });
            };
        },
        14307: (e) => {
            e.exports = { root: 'NotificationLike_root__DM13k', icon: 'NotificationLike_icon__MLzAr' };
        },
        14329: (e) => {
            e.exports = {
                root: 'NotificationPin_root__DBEub',
                view: 'NotificationPin_view__daGc_',
                image: 'NotificationPin_image__o5F7B',
                multivibeContainer: 'NotificationPin_multivibeContainer__ZbXhn',
                multivibeCover: 'NotificationPin_multivibeCover__n_5EZ',
                multivibeAvatar: 'NotificationPin_multivibeAvatar__4P5gm',
                multivibeControl: 'NotificationPin_multivibeControl__iOOyQ',
            };
        },
        14347: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => p });
            var a = i(88800),
                r = i(84961),
                n = i(53548),
                s = i(17392),
                o = i(39079),
                l = i(98644),
                c = i(73805),
                d = i(15232),
                u = i(99479),
                m = i(56712),
                _ = i(33133),
                v = i.n(_);
            let p = (0, r.PA)((e) => {
                let { track: t, albumArtists: i, position: r, playContextParams: _, withLightning: p } = e,
                    g = (0, o.D)({ playContextParams: _, entityId: t.entityId }),
                    h = (0, n.useCallback)((e) => (0, a.jsx)(u.G, { track: t, position: r, className: v().playButtonCell, ...e }), [t, r]);
                return (0, a.jsx)(m.C, {
                    track: t,
                    withLightning: p,
                    meta: (0, a.jsx)(d.j, { variant: l.X.ALBUM, albumArtists: i, track: t, withSavingQueryParams: !0 }),
                    playButtonCellRender: h,
                    controls: (0, a.jsx)(c.Q, { withLightning: p, track: t, className: v().controlsBarCell, utmLink: _.contextData.utmLink }),
                    ...g,
                    'data-test-id': s.Kq.track.TRACK_ALBUM,
                });
            });
        },
        14374: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => a });
            let a = (e, t) => {
                let i = t.find((t) => t.includes(e));
                return i ? i.indexOf(e) + 1 : void 0;
            };
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => L });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(74648);
            i(30282);
            var l = i(80822),
                c = i(78126),
                d = i(17533),
                u = i(37848),
                m = i(31006),
                _ = i(19696),
                v = i(97674),
                p = i(24767),
                g = i(44230),
                h = i(4370),
                x = i(72288),
                b = i(97956),
                y = i(16689),
                C = i(74402),
                A = i(78940);
            let T = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var f = i(96856),
                k = i.n(f);
            let I = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                    { slam: s } = (0, x.g)(),
                    { contentRef: l } = (0, g.g)(),
                    c = (0, A.Z)(h.Z.mymusicDownloadsTracks.href);
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(k().root, t),
                    children: [
                        i &&
                            (0, a.jsx)(y.L, {
                                withBackwardFallback: '/',
                                className: (0, r.$)(k().navigation, { [k().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, a.jsxs)('div', {
                            className: (0, r.$)(k().content, { [k().content_shrink]: !i }),
                            children: [
                                (0, a.jsx)(C._, { className: k().image, src: T.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, a.jsxs)('div', {
                                    className: k().message,
                                    children: [
                                        (0, a.jsx)(v.t, {
                                            className: k().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, a.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, a.jsx)(p.t, {
                                            className: k().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, a.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                s.hasDownloadedTracks &&
                                    (0, a.jsx)(m.t, {
                                        className: k().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, a.jsx)(p.t, {
                                            className: k().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, a.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var E = i(9184),
                N = i.n(E);
            let S = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                        u = (0, s.useContext)(x.P),
                        { contentRef: C } = (0, g.g)(),
                        A = null == u ? void 0 : u.experiments.checkExperiment(b.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let T = (0, d.I)(),
                        f = (0, s.useCallback)(() => {
                            (T({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = h.Z.main.href));
                        }, [T]);
                    return A
                        ? (0, a.jsx)(I, { className: t, withBackwardControl: i, onBack: n })
                        : (0, a.jsxs)('div', {
                              className: (0, r.$)(N().root, t),
                              children: [
                                  i &&
                                      (0, a.jsx)(y.L, {
                                          withBackwardFallback: '/',
                                          className: (0, r.$)(N().navigation, { [N().navigation_desktop]: !C }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, a.jsxs)('div', {
                                      className: (0, r.$)(N().content, { [N().content_shrink]: !i }),
                                      children: [
                                          (0, a.jsx)(_.t, { className: N().icon, variant: 'attention', size: 'xxl' }),
                                          (0, a.jsx)(v.t, {
                                              className: (0, r.$)(N().title, N().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, a.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, a.jsxs)(p.t, {
                                              className: (0, r.$)(N().text, N().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, a.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, a.jsx)(m.t, {
                                              onClick: f,
                                              className: N().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, a.jsxs)(p.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, a.jsx)(o.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                L = (e) =>
                    (0, a.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, a.jsx)(S, { ...e }),
                    });
            L.displayName = 'SomethingWentWrong';
        },
        14912: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => r });
            var a = i(53548);
            let r = () =>
                (0, a.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
        },
        15232: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => k });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(58390),
                c = i(17392),
                d = i(65840),
                u = i(24792),
                m = i(24767),
                _ = i(13946),
                v = i(55693),
                p = i(72288),
                g = i(24548),
                h = i(85587),
                x = i(90224),
                b = i(91292),
                y = i(7608),
                C = i(6667),
                A = i(85463),
                T = i(65462),
                f = i.n(T);
            let k = (0, n.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: i,
                        track: n,
                        albumArtists: T,
                        withExplicitMark: k,
                        withSecondaryColor: I,
                        captionSize: E = 'm',
                        explicitSize: N = 'xxxs',
                        withAllArtistsTitle: S,
                        textClassName: L,
                        artistsClassName: j,
                        ignoreDislikedStyles: R,
                        withCustomTooltip: w = !0,
                        hasLineClamp: O = !0,
                        withSavingQueryParams: M,
                        beforeTitle: P,
                        withArtistLink: B,
                        variant: D,
                        withTrackLink: K,
                        afterTitle: U,
                        withContextMenuArtists: V,
                    } = e,
                    { formatMessage: H } = (0, o.A)(),
                    { sendNavigateSearchFeedback: z } = (0, v.z)(),
                    {
                        settings: { isMobile: W },
                        slam: Y,
                    } = (0, p.g)(),
                    F = (0, C.$)({ withCustomTooltip: w }),
                    G = (0, l.useSearchParams)(),
                    $ = (0, y.B)(n, {
                        isMobile: W,
                        isOfflineModeEnabled: Y.isOfflineModeEnabled,
                        albumArtists: T,
                        withTrackLink: K,
                        withArtistLink: B,
                        variant: D,
                        withExplicitMark: k,
                        query: M ? Object.fromEntries(G) : void 0,
                    }),
                    {
                        displayTitle: q,
                        ariaLabel: X,
                        tooltipText: Q,
                        titleAttribute: J,
                        versionTitleAttribute: Z,
                        isTooltipEnabled: ee,
                    } = ((e, t, i, a) => {
                        var r, n;
                        let { canEnableCustomTooltip: s, isMobile: o } = i,
                            l = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, a),
                            c = t.shouldShowRemovedTitle ? l : ''.concat(l, ' ').concat(null != (r = t.version) ? r : ''),
                            d = a({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: l,
                            ariaLabel: ''.concat(d, ' ').concat(null != (n = e.version) ? n : ''),
                            tooltipText: c,
                            isTooltipEnabled: s && !o,
                            titleAttribute: !s && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: s ? void 0 : t.version,
                        };
                    })(n, $, { canEnableCustomTooltip: F, isMobile: W }, H),
                    et = (0, A.O)({ track: n, onNavigate: z, withSavingQueryParams: M, entityType: h.n.TRACK }),
                    ei = (0, s.useCallback)(
                        (e) =>
                            (0, a.jsx)(u.m, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: Q,
                                hoverSettings: g.V,
                                children: (0, a.jsx)(m.t, {
                                    className: (0, r.$)(f().text, f().title),
                                    type: 'entity',
                                    size: E,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: q,
                                }),
                            }),
                        [E, q, Q, ee],
                    ),
                    ea = (0, d.L)(() =>
                        $.shouldShowRemovedTitle
                            ? (0, a.jsx)(u.m, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: Q,
                                  hoverSettings: g.V,
                                  children: (0, a.jsx)(m.t, {
                                      className: (0, r.$)(f().text, f().title),
                                      type: 'entity',
                                      size: E,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: J,
                                      children: q,
                                  }),
                              })
                            : $.link
                              ? (0, a.jsx)(b.N, {
                                    onClick: et,
                                    className: f().albumLink,
                                    href: $.link.href,
                                    'aria-label': X,
                                    title: J,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ei(),
                                })
                              : ei({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    er = (0, s.useMemo)(() => +!!O, [O]);
                return (0, a.jsx)('div', {
                    className: (0, r.$)(
                        f().root,
                        { [f().root_disabled]: !n.isAvailableForInteraction, [f().root_disliked]: n.isDisliked && !R, [f().root_withSecondaryColor]: I },
                        t,
                    ),
                    children: (0, a.jsxs)('div', {
                        className: f().metaContainer,
                        children: [
                            (0, a.jsxs)('div', {
                                className: (0, r.$)(f().titleContainer, { [f().titleContainer_withVersion]: n.version }, i),
                                children: [
                                    (0, a.jsxs)(m.t, {
                                        className: (0, r.$)(f().text, L),
                                        type: 'entity',
                                        size: E,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            P,
                                            ea,
                                            $.version &&
                                                (0, a.jsxs)(m.t, {
                                                    className: (0, r.$)(f().text, f().version),
                                                    type: 'entity',
                                                    size: E,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: Z,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', $.version],
                                                }),
                                        ],
                                    }),
                                    $.explicitMark &&
                                        (0, a.jsx)(x.N, {
                                            containerClassName: f().explicitMarkContainer,
                                            getDescriptionTexts: n.getDescriptionTexts,
                                            size: N,
                                            variant: $.explicitMark,
                                            className: f().explicitMark,
                                            trackId: n.id,
                                        }),
                                    U,
                                ],
                            }),
                            $.artists.length > 0 &&
                                (0, a.jsx)(_.i, {
                                    className: (0, r.$)(f().text, { [f().artists]: O }, j, L),
                                    withAllArtistsTitle: S,
                                    linkClassName: (0, r.$)(f().text, f().link),
                                    captionClassName: (0, r.$)(f().text, f().artistCaption),
                                    artists: $.artists,
                                    withLink: $.withArtistLink,
                                    lineClamp: er,
                                    captionSize: E,
                                    withContextMenu: V,
                                }),
                        ],
                    }),
                });
            });
        },
        15526: (e) => {
            e.exports = { descriptionTextItem: 'DescriptionTextsDisclaimer_descriptionTextItem__XtzRU' };
        },
        16112: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => I });
            var a = i(88800),
                r = i(96706),
                n = i(53548),
                s = i(50987),
                o = i(88572),
                l = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                m = i(65724),
                _ = i(84961),
                v = i(17392),
                p = i(65840),
                g = i(74402),
                h = i(97956),
                x = i(90420),
                b = i(15077),
                y = i(33719),
                C = i(55211),
                A = i(14329),
                T = i.n(A);
            let f = (0, _.PA)((e) => {
                let { vibe: t, closeToast: i } = e,
                    { experiments: r } = (0, d.g)(),
                    n = r.checkExperiment(h.z.WebNextWaveAgentExperiment, 'on'),
                    s = t.type === x.q7,
                    o = (0, p.L)(() => {
                        var e;
                        return n && t.agent
                            ? (0, a.jsx)(C.n, {
                                  agent: t.agent,
                                  shouldShowControl: !1,
                                  className: (0, m.$)(T().view, { [T().multivibeContainer]: s }),
                                  coverClassName: (0, m.$)({ [T().multivibeCover]: s }),
                                  entityCoverClassName: (0, m.$)({ [T().multivibeAvatar]: s }),
                                  controlClassName: (0, m.$)({ [T().multivibeControl]: s }),
                              })
                            : (0, a.jsx)(g._, {
                                  className: T().image,
                                  src: t.backgroundImageUrl,
                                  size: 100,
                                  fit: 'cover',
                                  withAvatarReplace: !0,
                                  'aria-hidden': !0,
                                  style: { backgroundColor: null == (e = t.colors) ? void 0 : e.average },
                                  withLoadingIndicator: !1,
                                  'data-test-id': v.S7.BASE_NOTIFICATION_PIN_VIBE_COVER,
                              });
                    }),
                    l = n && t.agent ? void 0 : 'round';
                return (0, a.jsx)(y.k, {
                    closeToast: i,
                    entityVariant: b.c.VIBE,
                    entityTitle: t.title,
                    entityDescription: t.getDescription(),
                    isPinned: t.isPinned,
                    customCover: o,
                    radius: l,
                    className: T().root,
                });
            });
            var k = i(93512);
            let I = (e, t) => {
                let { user: i, pinsCollection: m } = (0, d.g)(),
                    { notify: _ } = (0, c.l)(),
                    { formatMessage: v } = (0, s.A)(),
                    [p, g] = (0, n.useState)(!1);
                return (0, n.useCallback)(async () => {
                    if (!e) return;
                    if (!i.isAuthorized) return void _((0, a.jsx)(u.h, { error: v({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (p) return;
                    let n = { ...(0, r.HO)(e), title: null != t ? t : e.title, isPinned: !e.isPinned, getDescription: e.getDescription },
                        s = (0, r.HO)(m.get(e.pinId));
                    g(!0);
                    let c = await e.togglePin();
                    (g(!1),
                        s &&
                            s.type === o._.WAVE_ITEM &&
                            s.data.backgroundImageUrl &&
                            ((n.backgroundImageUrl = s.data.backgroundImageUrl), (n.colors = s.data.colors), (n.agent = s.data.agent)),
                        c &&
                            'object' == typeof c &&
                            'data' in c &&
                            (c.data.backgroundImageUrl && (n.backgroundImageUrl = c.data.backgroundImageUrl),
                            c.data.colors && (n.colors = { average: c.data.colors.average, waveText: c.data.colors.waveText }),
                            c.data.agent && (n.agent = (0, k.K)(c.data.agent))),
                        c
                            ? _((0, a.jsx)(f, { vibe: n }), { containerId: l.u.INFO })
                            : _((0, a.jsx)(u.h, { error: v({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [v, _, p, m, t, i.isAuthorized, e]);
            };
        },
        16689: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => g });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(17392),
                c = i(18755),
                d = i(31006),
                u = i(19696),
                m = i(11689),
                _ = i(46422),
                v = i(50320),
                p = i.n(v);
            let g = (0, n.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: i = !0,
                        shouldFocusOnMount: n = !0,
                        className: v,
                        withBackwardFallback: g,
                        buttonSize: h = 'xxs',
                        onBackwardClick: x,
                    } = e,
                    { formatMessage: b } = (0, o.A)(),
                    {
                        canBack: y,
                        canForward: C,
                        moveBack: A,
                        moveForward: T,
                    } = ((e) => {
                        let t = (0, _.W)(),
                            i = (0, s.useMemo)(
                                () =>
                                    (0, m.A)(() => {
                                        if (e && !t.canBack) return void t.replaceState({ href: e });
                                        null == t || t.back();
                                    }, 200),
                                [t, e],
                            ),
                            a = (0, s.useMemo)(
                                () =>
                                    (0, m.A)(() => {
                                        null == t || t.forward();
                                    }, 200),
                                [t],
                            );
                        return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: i, moveForward: a };
                    })(g),
                    f = (0, s.useRef)(null),
                    k = (0, c.c)((e) => {
                        if ((e.stopPropagation(), x)) return void x();
                        A();
                    }),
                    I = (0, c.c)((e) => {
                        (e.stopPropagation(), T());
                    });
                return (
                    (0, s.useEffect)(() => {
                        n && f.current && y && f.current.focus();
                    }, [y]),
                    (0, a.jsxs)('div', {
                        className: (0, r.$)(p().root, v),
                        'data-test-id': l.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, a.jsx)(d.t, {
                                    ref: f,
                                    'aria-label': b({ id: 'navigation.go-back' }),
                                    radius: 'round',
                                    disabled: !y,
                                    size: h,
                                    icon: (0, a.jsx)(u.t, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: k,
                                    'data-test-id': l.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            i &&
                                (0, a.jsx)(d.t, {
                                    'aria-label': b({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !C,
                                    size: h,
                                    icon: (0, a.jsx)(u.t, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: I,
                                    'data-test-id': l.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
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
        16782: (e) => {
            e.exports = {
                root: 'BlockHeader_root__j3mbg',
                titleIcon: 'BlockHeader_titleIcon__GQFEK',
                start: 'BlockHeader_start__ZrGP5',
                coverContainer: 'BlockHeader_coverContainer__lATZT',
                cover: 'BlockHeader_cover__koOXq',
                textContainer: 'BlockHeader_textContainer___2wn9',
                title: 'BlockHeader_title__5xlx6',
                description: 'BlockHeader_description__hAk9D',
                description_widthLimit: 'BlockHeader_description_widthLimit__CXxK1',
                linkContainer: 'BlockHeader_linkContainer__EuW_L',
                linkText: 'BlockHeader_linkText__Or6VB',
                heading: 'BlockHeader_heading__4iqvS',
                heading_notAvailable: 'BlockHeader_heading_notAvailable__r_dm1',
                shimmerCover: 'BlockHeader_shimmerCover__m2PJl',
                textShimmerContainer: 'BlockHeader_textShimmerContainer__hT_Zo',
                shimmerTitle: 'BlockHeader_shimmerTitle__kAkgm',
                shimmerDescription: 'BlockHeader_shimmerDescription__Bya4z',
            };
        },
        16818: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => l });
            var a = i(53647),
                r = i(4086),
                n = i(41928),
                s = i(65523),
                o = i(57448);
            let l = () => {
                let e = (0, n.N)(),
                    t = e.get(r.oo),
                    i = e.get(r.QG),
                    l = e.get(r.uM),
                    c = e.get(r.ff),
                    d = e.get(r.V4),
                    u = e.get(r.P0),
                    m = (0, o.f)(),
                    _ = (0, s.U)(),
                    v = (0, n.N)().get(r.TK),
                    p = e.get(r.ni),
                    g = e.get(r.RD),
                    h = new a.si(),
                    x = new a.fW();
                return {
                    ...m,
                    acqOffers: l,
                    disclaimerDictionary: c,
                    logger: _,
                    modelActionsLogger: v,
                    localStorage: h,
                    sessionStorage: x,
                    containerStorage: t,
                    authorization: i,
                    config: d,
                    clientSafeConfig: u,
                    landingSdk: p,
                    tagSandbox: g,
                };
            };
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18243: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => r });
            var a = i(88572);
            let r = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(a._.PLAYLIST_ITEM).concat(t, '_').concat(i);
            };
        },
        18278: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => c });
            var a = i(88800),
                r = i(53548),
                n = i(17392),
                s = i(24767),
                o = i(15526),
                l = i.n(o);
            let c = (e) => {
                let { getDescriptionTexts: t, entityId: i } = e,
                    [o, c] = (0, r.useState)(null);
                if (
                    ((0, r.useEffect)(() => {
                        t && t().then(c);
                    }, [t]),
                    o)
                )
                    return o.map((e, t) =>
                        (0, a.jsx)(
                            s.t,
                            {
                                className: l().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': n.S7.DESCRIPTION_TEXT,
                                children: e,
                            },
                            ''.concat(i, '-descpription-text-').concat(t),
                        ),
                    );
            };
        },
        18486: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => y });
            var a = i(88800),
                r = i(65724),
                n = i(53548),
                s = i(80822),
                o = i(48686),
                l = i(7600),
                c = i(17392),
                d = i(19696),
                u = i(74402),
                m = i(15757),
                _ = i(1952),
                v = i(97674),
                p = i(24767),
                g = i(91292),
                h = i(16782),
                x = i.n(h);
            let b = (e) => {
                    let {
                        className: t,
                        coverUrl: i,
                        labeledForId: h,
                        subTitle: b,
                        title: y,
                        description: C,
                        viewAllActionLink: A,
                        controls: T,
                        titleSize: f = 'm',
                        coverBackgroundColor: k,
                        coverRadius: I = 's',
                        titleClassName: E,
                        titleLineClamp: N,
                        fallbackIconVariant: S,
                        available: L = !0,
                        onViewAllAction: j,
                        titleChildren: R,
                        children: w,
                        headingRef: O,
                        coverContainerClassName: M,
                        headingVariant: P = 'h3',
                        withDescriptionWidthLimit: B = !0,
                        isShimmerVisible: D,
                        isShimmerActive: K,
                        withCover: U,
                        withDescription: V,
                        forwardRef: H,
                        shimmerCoverClassName: z,
                        shouldSendAnalyticsOnLoaded: W,
                        ...Y
                    } = e;
                    (0, o.W)({ enabled: !!W });
                    let F = (0, n.useRef)(null),
                        G = i || U,
                        $ = C || V,
                        q = (0, n.useCallback)(() => {
                            F.current && 'focus' in F.current && F.current.focus();
                        }, []),
                        X = (0, l.S)(),
                        Q = (0, n.useCallback)(() => {
                            j ? j() : X({ to: s.AppScreen.Link });
                        }, [X, j]),
                        J = (0, n.useMemo)(
                            () =>
                                y && A && L
                                    ? (0, a.jsxs)(g.N, {
                                          className: x().title,
                                          containerClassName: x().linkContainer,
                                          textClassName: x().linkText,
                                          icon: (0, a.jsx)(d.t, { className: x().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: A,
                                          onClick: Q,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, a.jsx)(v.t, {
                                                  id: h,
                                                  className: (0, r.$)(x().heading, E),
                                                  variant: P,
                                                  size: f,
                                                  weight: 'bold',
                                                  lineClamp: N,
                                                  ref: O,
                                                  children: y,
                                              }),
                                              R,
                                          ],
                                      })
                                    : (0, a.jsxs)('div', {
                                          className: x().title,
                                          children: [
                                              (0, a.jsx)(v.t, {
                                                  id: h,
                                                  className: (0, r.$)(x().heading, E, { [x().heading_notAvailable]: !L }),
                                                  variant: P,
                                                  size: f,
                                                  weight: 'bold',
                                                  lineClamp: N,
                                                  ref: O,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: y,
                                              }),
                                              R,
                                          ],
                                      }),
                            [L, Q, O, P, h, y, E, N, f, A, R],
                        ),
                        Z = (0, n.useMemo)(() => (V && D ? (0, a.jsx)(_.W, { isActive: K, className: x().shimmerDescription }) : C), [V, D, C, K]),
                        ee = (0, n.useMemo)(
                            () =>
                                U && D
                                    ? (0, a.jsx)(_.W, { isActive: K, className: (0, r.$)(x().shimmerCover, z), radius: 's' })
                                    : (0, a.jsx)(u._, {
                                          src: i,
                                          fallbackIconVariant: S,
                                          style: { backgroundColor: k },
                                          className: x().cover,
                                          ref: F,
                                          onClick: q,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [k, i, S, q, K, D, z, U],
                        );
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(x().root, t),
                        ref: H,
                        ...Y,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, a.jsxs)('div', {
                                className: x().start,
                                children: [
                                    G && (0, a.jsx)(m.t, { radius: I, className: (0, r.$)(x().coverContainer, M), children: ee }),
                                    (0, a.jsxs)('div', {
                                        className: x().textContainer,
                                        children: [
                                            b,
                                            J,
                                            $ &&
                                                (0, a.jsx)(p.t, {
                                                    id: ''.concat(h, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: B ? 2 : void 0,
                                                    className: (0, r.$)(x().description, { [x().description_widthLimit]: B }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: Z,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            T || w,
                        ],
                    });
                },
                y = (0, n.forwardRef)((e, t) => (0, a.jsx)(b, { forwardRef: t, ...e }));
        },
        18896: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => D });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(50987),
                o = i(74648),
                l = i(17392),
                c = i(18755),
                d = i(65840),
                u = i(25005),
                m = i(14902),
                _ = i(19696),
                v = i(42551),
                p = i(81038),
                g = i(24767),
                h = i(29595),
                x = i(74965),
                b = i(4370),
                y = i(78940),
                C = i(72288),
                A = i(27506),
                T = i(66943),
                f = i(59378),
                k = i(56475),
                I = i(40753),
                E = i(53548),
                N = i(89916),
                S = i(80989),
                L = i(51966),
                j = i(80822),
                R = i(46640),
                w = i(40887),
                O = i(16112),
                M = i(89718),
                P = i(59265),
                B = i.n(P);
            let D = (0, n.PA)((e) => {
                let { vibe: t, context: i, className: n, renderContextButton: P } = e,
                    {
                        collection: { vibeRooms: D },
                        settings: { isMobile: K },
                        user: U,
                    } = (0, C.g)(),
                    { formatMessage: V } = (0, s.A)(),
                    { notify: H } = (0, x.l)(),
                    z = (0, y.Z)(b.Z.collectionVibeRooms.href),
                    { state: W, toggleTrue: Y, toggleFalse: F } = (0, u.e)(!1),
                    {
                        room: G,
                        name: $,
                        isLoading: q,
                        resolveRoom: X,
                        clearRoom: Q,
                    } = ((e) => {
                        var t;
                        let { seeds: i, name: a } = e,
                            r = (0, C.g)(),
                            { multivibe: n } = r,
                            [s, o] = (0, E.useState)(),
                            [l, d] = (0, E.useState)(!1),
                            u = (0, E.useRef)(void 0),
                            m = (0, S.f)(i),
                            _ = n.contextMenuRooms.get(m);
                        (0, E.useEffect)(
                            () => () => {
                                u.current = void 0;
                            },
                            [],
                        );
                        let v = (0, c.c)(async () => {
                                var e;
                                if ((null == (e = u.current) ? void 0 : e.seedsId) === m) return A.F.OK;
                                let t = { seedsId: m };
                                ((u.current = t), d(!0));
                                let { waveResource: s, modelActionsLogger: l } = (0, I._$)(r);
                                try {
                                    let e = await s.resolveRoomBySeeds({ seeds: [...i] });
                                    if (u.current !== t) return A.F.OK;
                                    if (!(0, L.a)(e)) return (o(m), A.F.ERROR);
                                    return (n.setContextMenuRoom(m, e.id, a), o(void 0), A.F.OK);
                                } catch (e) {
                                    if (u.current !== t) return A.F.OK;
                                    if ((o(m), e instanceof N.GX && e.statusCode === N.X1.NOT_FOUND)) return (n.removeContextMenuRoom(m), A.F.OK);
                                    return (l.error(e), A.F.ERROR);
                                } finally {
                                    u.current === t && ((u.current = void 0), d(!1));
                                }
                            }),
                            p = (0, c.c)(() => {
                                n.removeContextMenuRoom(m);
                            });
                        return {
                            room: s === m ? void 0 : _,
                            name: (null == _ ? void 0 : _.isRenamed) && null != (t = _.name) ? t : a,
                            isLoading: l,
                            resolveRoom: v,
                            clearRoom: p,
                        };
                    })({ seeds: t.seeds, name: null != i ? i : t.title }),
                    { editVibeRoom: J, isPending: Z } = (0, k.h)(G),
                    {
                        handlePinClick: ee,
                        handleExitClick: et,
                        isExitPending: ei,
                    } = ((e) => {
                        let { room: t, vibe: i, onRoomSuccessExit: a } = e,
                            r = (0, O.A)(i, null == t ? void 0 : t.name),
                            { exitVibeRoom: n, isPending: s } = (0, w.J)({ room: t, onRoomSuccessExit: a }),
                            o = (0, R.D)();
                        return {
                            handleExitClick: (0, c.c)(async () => {
                                (o({ actionType: j.ActionType.Remove, userInteractionType: j.UserInteractionType.Tap }), await n());
                            }),
                            handlePinClick: (0, c.c)(async () => {
                                (o({ actionType: j.ActionType.Pin, userInteractionType: j.UserInteractionType.Tap }), await r());
                            }),
                            isExitPending: s,
                        };
                    })({
                        room: G,
                        vibe: t,
                        onRoomSuccessExit: (0, c.c)((e) => {
                            (D.deleteRoomFromItems(e), Q());
                        }),
                    }),
                    ea = (0, c.c)(async (e) => {
                        e &&
                            U.isAuthorized &&
                            !Z &&
                            !ei &&
                            (await X()) === A.F.ERROR &&
                            H((0, a.jsx)(T.h, { error: V({ id: 'error-messages.error-during-action' }) }), { containerId: h.u.ERROR });
                    }),
                    er = (0, c.c)(() => {
                        ea(!0);
                    }),
                    en = (0, c.c)((e) => {
                        e.stopPropagation();
                    }),
                    es = (0, c.c)(async (e) => {
                        Z || (await J(e), F());
                    }),
                    eo = (0, d.L)(() =>
                        W && G && !K
                            ? (0, a.jsx)(f.A, {
                                  text: G.name,
                                  className: B().renameInput,
                                  onChangeFinish: es,
                                  readOnly: Z,
                                  maxTextLength: 200,
                                  minTextLength: 1,
                                  placeholder: V({ id: 'vibe-actions.enter-title' }),
                                  'aria-label': V({ id: 'interface-actions.rename' }),
                                  shouldFinishOnKeyPress: !0,
                                  'data-test-id': l.OA.vibe.VIBE_ROOM_RENAME_INPUT,
                              })
                            : null,
                    ),
                    el = (0, d.L)(() =>
                        q
                            ? (0, a.jsx)('div', {
                                  className: B().loader,
                                  'data-test-id': l.Kq.multivibe.MULTIVIBE_CONTEXT_MENU_LOADER,
                                  children: (0, a.jsx)(p.y, { size: 'xs' }),
                              })
                            : G
                              ? (0, a.jsx)(M.J, { vibe: t, className: n, onRenameClick: Y, onPinClick: ee, onExitClick: et, isExitPending: ei, isRenamePending: Z })
                              : null,
                    ),
                    ec = (0, a.jsxs)(a.Fragment, {
                        children: [
                            el,
                            G && !q && (0, a.jsx)(m.t, { className: B().divider }),
                            (0, a.jsx)(v.Dr, {
                                className: n,
                                icon: (0, a.jsx)(_.t, { variant: 'twoUsers', size: 'xxs' }),
                                onClick: z,
                                'data-test-id': l.Kq.multivibe.MULTIVIBE_GO_TO_COLLECTION_BUTTON,
                                children: (0, a.jsxs)('span', {
                                    className: B().collection,
                                    children: [
                                        (0, a.jsx)(o.A, { id: 'interface-actions.show-all' }),
                                        (0, a.jsx)(g.t, {
                                            variant: 'span',
                                            type: 'controls',
                                            size: 'xs',
                                            className: B().description,
                                            children: (0, a.jsx)(o.A, { id: 'page.vibe-rooms' }),
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    });
                if (P) return P({ context: $, contextControl: eo, onOpenChange: ea, children: ec });
                let ed = V({ id: 'interface-actions.context-menu' });
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(B().controls, { [B().controls_renaming]: !!eo }),
                    onClick: en,
                    onDoubleClick: en,
                    onKeyDown: en,
                    children: [
                        eo,
                        (0, a.jsx)(v.W1, {
                            className: B().contextMenuButton,
                            wrapperClassName: (0, r.$)({ [B().contextMenu_hidden]: !!eo }),
                            menuClassName: K ? void 0 : B().contextMenu,
                            isMobile: K,
                            size: 'xs',
                            variant: 'text',
                            icon: (0, a.jsx)(_.t, { variant: 'more', size: 'xs' }),
                            ariaLabel: $ ? ''.concat($, ': ').concat(ed) : ed,
                            onShow: er,
                            returnFocus: !eo,
                            'data-test-id': l.OA.vibe.HORIZONTAL_VIBE_CONTEXT_MENU_BUTTON,
                            children: ec,
                        }),
                    ],
                });
            });
        },
        20562: (e, t, i) => {
            'use strict';
            i.d(t, { MusicHistoryPageSuspenseLoader: () => p });
            var a = i(88800),
                r = i(74648),
                n = i(72113),
                s = i(97674),
                o = i(53132),
                l = i(98904),
                c = i(60266),
                d = i(16689),
                u = i(76099),
                m = i(82007),
                _ = i.n(m),
                v = i(65600);
            let p = () =>
                (0, a.jsxs)('div', {
                    className: _().root,
                    children: [
                        (0, a.jsxs)('div', {
                            className: _().headerContainer,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: _().header,
                                    children: [
                                        (0, a.jsx)(d.L, { withForwardControl: !1 }),
                                        (0, a.jsx)(s.t, {
                                            variant: 'h1',
                                            weight: 'bold',
                                            size: 'xl',
                                            lineClamp: 1,
                                            children: (0, a.jsx)(r.A, { id: 'music-history.title' }),
                                        }),
                                    ],
                                }),
                                (0, a.jsx)(o.F, { className: _().carousel, carouselElement: (0, a.jsx)(u.zr, { isActive: !0, className: _().tabs, count: 5 }) }),
                            ],
                        }),
                        (0, a.jsxs)(n.N, {
                            className: _().scroll,
                            containerClassName: _().scrollContainer,
                            children: [
                                (0, a.jsx)('div', { className: _().content, children: (0, a.jsx)(v.v, { isActive: !0 }) }),
                                (0, a.jsx)(c.A, { children: (0, a.jsx)(l.w, { className: _().footer }) }),
                            ],
                        }),
                    ],
                });
        },
        21010: (e) => {
            e.exports = {
                root_clamp: 'SeparatedArtists_root_clamp__SyvjM',
                root_variant_breakAll: 'SeparatedArtists_root_variant_breakAll__34YbW',
                root_variant_breakWord: 'SeparatedArtists_root_variant_breakWord__1sziE',
                ellipsis: 'SeparatedArtists_ellipsis__0SUCv',
            };
        },
        21869: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => h });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(80822),
                o = i(84807),
                l = i(46640),
                c = i(18755),
                d = i(72288),
                u = i(97956),
                m = i(93091),
                _ = i(27817),
                v = i(16112),
                p = i(67453),
                g = i.n(p);
            let h = (0, n.PA)((e) => {
                let { vibe: t, onLikeClick: i, className: n, iconClassName: p } = e,
                    {
                        experiments: h,
                        user: x,
                        settings: { isMobile: b },
                    } = (0, d.g)(),
                    y = h.checkExperiment(u.z.WebNextWaveLikesAndShares, 'on'),
                    C = (0, o.D)(),
                    A = (0, l.D)(),
                    T = (0, v.A)(t),
                    f = (0, c.c)(() => {
                        (A({ actionType: t.isLiked ? s.ActionType.Unlike : s.ActionType.Like, userInteractionType: s.UserInteractionType.Tap }), i());
                    });
                return (0, a.jsxs)('div', {
                    ref: C,
                    children: [
                        !b && (0, a.jsx)(_.L, { className: n, iconClassName: p, onClick: T, isPinned: t.isPinned }),
                        y &&
                            (0, a.jsx)(m.T, {
                                className: (0, r.$)(n, { [g().root_liked]: t.isLiked }),
                                iconClassName: p,
                                onClick: f,
                                isLiked: t.isLiked,
                                disabled: !x.isAuthorized,
                            }),
                    ],
                });
            });
        },
        23192: (e, t, i) => {
            'use strict';
            i.d(t, { $Y: () => m, fR: () => n, mQ: () => u, vU: () => r });
            var a = i(8655);
            let r = 'withLumen',
                n = 'withoutLumen',
                s = '#63c9d9',
                o = '#106573',
                l = '#0097ba',
                c = '#0097ba00',
                d = '#b239f3',
                u = {
                    [a.S.Dark]: {
                        '--q2v-accent-color': s,
                        '--q2v-glow-color': s,
                        '--q2v-intro-glow-start-color': s,
                        '--q2v-intro-glow-end-color': s,
                        '--q2v-intro-stroke-start-color': s,
                        '--q2v-intro-stroke-middle-color': s,
                        '--q2v-intro-stroke-end-color': s,
                        '--q2v-haze-start-color': s,
                        '--q2v-haze-end-color': l,
                        '--q2v-suggestion-start-color': s,
                        '--q2v-suggestion-end-color': c,
                    },
                    [a.S.Light]: {
                        '--q2v-accent-color': o,
                        '--q2v-glow-color': o,
                        '--q2v-intro-glow-start-color': o,
                        '--q2v-intro-glow-end-color': o,
                        '--q2v-intro-stroke-start-color': o,
                        '--q2v-intro-stroke-middle-color': o,
                        '--q2v-intro-stroke-end-color': o,
                        '--q2v-haze-start-color': s,
                        '--q2v-haze-end-color': l,
                        '--q2v-suggestion-start-color': '#087f94',
                        '--q2v-suggestion-end-color': c,
                    },
                },
                m = {
                    '--q2v-accent-color': d,
                    '--q2v-glow-color': d,
                    '--q2v-intro-glow-start-color': '#9100df',
                    '--q2v-intro-glow-end-color': '#b900b7',
                    '--q2v-intro-stroke-start-color': '#da95ff',
                    '--q2v-intro-stroke-middle-color': '#f44dbb',
                    '--q2v-intro-stroke-end-color': '#ff309f',
                    '--q2v-haze-start-color': d,
                    '--q2v-haze-end-color': d,
                    '--q2v-suggestion-start-color': d,
                    '--q2v-suggestion-end-color': 'transparent',
                };
        },
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => a });
            let a = { delay: { open: 1e3, close: 0 } };
        },
        25555: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var a = i(88800),
                r = i(53548),
                n = i(50987),
                s = i(18755),
                o = i(66943),
                l = i(29595),
                c = i(74965),
                d = i(72288);
            let u = (e) => {
                let { action: t, notification: i, showNotificationOnMobile: u = !1 } = e,
                    {
                        user: m,
                        settings: { isMobile: _ },
                    } = (0, d.g)(),
                    { formatMessage: v } = (0, n.A)(),
                    { notify: p } = (0, c.l)(),
                    g = (0, r.useRef)(!1);
                return (0, s.c)(async () => {
                    if (!m.isAuthorized) return void p((0, a.jsx)(o.h, { error: v({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (!g.current) {
                        g.current = !0;
                        try {
                            (await t())
                                ? (!_ || u) && p(i, { containerId: l.u.INFO })
                                : p((0, a.jsx)(o.h, { error: v({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR });
                        } finally {
                            g.current = !1;
                        }
                    }
                });
            };
        },
        26243: (e) => {
            e.exports = {
                playButtonCell: 'TrackPlaylist_playButtonCell__Q6YT_',
                controlsBarCell: 'TrackPlaylist_controlsBarCell__6clda',
                dots: 'TrackPlaylist_dots__nLYej',
                trackWithDots: 'TrackPlaylist_trackWithDots__EU6LD',
                important: 'TrackPlaylist_important__n8Tjb',
            };
        },
        26835: (e) => {
            e.exports = {
                root: 'PlaylistTrackShimmer_root__nZ9KR',
                infoContainer: 'PlaylistTrackShimmer_infoContainer__xLd7a',
                textContainer: 'PlaylistTrackShimmer_textContainer__QI5cC',
                title: 'PlaylistTrackShimmer_title__MojYd',
                cover: 'PlaylistTrackShimmer_cover__xyDhR',
                action: 'PlaylistTrackShimmer_action__tT5xx',
            };
        },
        27157: (e) => {
            e.exports = {
                root: 'CommonTrack_root__i6shE',
                root_disabled: 'CommonTrack_root_disabled__vDyCm',
                root_current: 'CommonTrack_root_current__MNrpS',
                ripple: 'CommonTrack_ripple__wnpUs',
            };
        },
        27344: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => d });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(74402),
                o = i(55750),
                l = i(72288);
            let c = { src: '/_next/static/media/q2v.08d8cb75.webp' },
                d = (0, n.PA)((e) => {
                    let { agentCoverUri: t, variant: i = 'cover', blurredClassName: n, className: d, ...u } = e,
                        { lumen: m } = (0, l.g)(),
                        { uri: _, fallback: v } = (0, o.x)()[i],
                        p = {
                            src: m.isEnabled ? _ : t,
                            fallbackSrc: m.isEnabled ? v : c.src,
                            withAvatarReplace: !0,
                            draggable: !1,
                            withFallback: !1,
                            withLoadingIndicator: !1,
                        };
                    return (0, a.jsxs)(a.Fragment, {
                        children: [n && (0, a.jsx)(s._, { ...p, fit: u.fit, className: (0, r.$)(d, n) }), (0, a.jsx)(s._, { ...p, ...u, className: d })],
                    });
                });
        },
        27817: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => u });
            var a = i(88800),
                r = i(84961),
                n = i(53548),
                s = i(74648),
                o = i(17392),
                l = i(19696),
                c = i(42551),
                d = i(72288);
            let u = (0, r.PA)((e) => {
                let { isPinned: t, onClick: i, disabled: r, className: u, iconClassName: m } = e,
                    { user: _ } = (0, d.g)(),
                    v = t ? 'unpin' : 'pin',
                    p = t ? o.S7.CONTEXT_MENU_UNPIN_BUTTON : o.S7.CONTEXT_MENU_PIN_BUTTON,
                    g = (0, n.useMemo)(() => (t ? (0, a.jsx)(s.A, { id: 'interface-actions.unpin' }) : (0, a.jsx)(s.A, { id: 'interface-actions.pin' })), [t]);
                return (0, a.jsx)(c.Dr, {
                    className: u,
                    onClick: i,
                    icon: (0, a.jsx)(l.t, { className: m, variant: v, size: 'xxs' }),
                    'data-test-id': p,
                    disabled: r || !_.isAuthorized,
                    children: g,
                });
            });
        },
        28119: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => n });
            var a = i(72288),
                r = i(97956);
            let n = () => {
                let {
                        experiments: e,
                        user: { hasPlus: t, isLumenAvailable: i },
                    } = (0, a.g)(),
                    n = e.checkExperiment(r.z.WebNextQueryToVibeLumenOptionCheck, 'on');
                return t && e.checkExperiment(r.z.WebNextQueryToVibe, 'on') && (!n || !!i);
            };
        },
        29126: (e) => {
            e.exports = {
                root: 'AwakeLumenModal_root__KutgH',
                header: 'AwakeLumenModal_header__uptVv',
                content: 'AwakeLumenModal_content__IGhwx',
                iframe: 'AwakeLumenModal_iframe__VUNuR',
                playButton: 'AwakeLumenModal_playButton__n3HTQ',
                playButtonVisible: 'AwakeLumenModal_playButtonVisible__wA_ri',
            };
        },
        30907: (e) => {
            e.exports = { root: 'DragAndDropIcon_root__OstQU', root_active: 'DragAndDropIcon_root_active__xOTKt' };
        },
        31510: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => a });
            let a = (e) => ({ uri: e.uri, color: e.color });
        },
        31764: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => m });
            var a = i(88800),
                r = i(65724),
                n = i(53548),
                s = i(17392),
                o = i(34431),
                l = i(31006),
                c = i(19696),
                d = i(89544),
                u = i.n(d);
            let m = (e) => {
                let {
                        carouselRef: t,
                        backwardControlClassName: i,
                        forwardControlClassName: d,
                        className: m,
                        withSecondaryColor: _,
                        buttonSize: v = 'xxxs',
                        buttonVariant: p = 'outline',
                    } = e,
                    { swipeBackward: g, swipeForward: h, shouldBackwardButtonBeDisabled: x, shouldForwardButtonBeDisabled: b, shouldHideControls: y } = (0, o.Y)(t),
                    C = (0, n.useCallback)(
                        (e) => {
                            (g(), e.stopPropagation());
                        },
                        [g],
                    ),
                    A = (0, n.useCallback)(
                        (e) => {
                            (h(), e.stopPropagation());
                        },
                        [h],
                    );
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(u().root, m),
                    'data-test-id': s.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, a.jsx)(l.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, r.$)(u().control, i, { [u().control_hidden]: y, [u().control_withSecondaryColor]: _ }),
                            onClick: C,
                            size: v,
                            radius: 'round',
                            variant: p,
                            withRipple: !1,
                            icon: (0, a.jsx)(c.t, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: x,
                            'data-test-id': s.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, a.jsx)(l.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, r.$)(u().control, d, { [u().control_hidden]: y, [u().control_withSecondaryColor]: _ }),
                            onClick: A,
                            size: v,
                            radius: 'round',
                            variant: p,
                            withRipple: !1,
                            icon: (0, a.jsx)(c.t, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: b,
                            'data-test-id': s.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        32353: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => a, u: () => r });
            var a = (function (e) {
                    return ((e[(e.Mobile = 768)] = 'Mobile'), (e[(e.Desktop = 1440)] = 'Desktop'), e);
                })({}),
                r = (function (e) {
                    return ((e.Mobile = 'Mobile'), (e.Desktop = 'Desktop'), e);
                })({});
        },
        33133: (e) => {
            e.exports = { playButtonCell: 'TrackAlbum_playButtonCell__pLJte', controlsBarCell: 'TrackAlbum_controlsBarCell__XUUCc' };
        },
        33586: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => s });
            var a = i(88800),
                r = i(53548),
                n = i(12241);
            let s = (e) => {
                let { sourceContextData: t, children: i } = e,
                    s = (0, r.useMemo)(() => ({ sourceContextData: t }), [t]);
                return (0, a.jsx)(n.l.Provider, { value: s, children: i });
            };
        },
        33719: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => y });
            var a = i(88800),
                r = i(65724),
                n = i(53548),
                s = i(17392),
                o = i(74402),
                l = i(12737),
                c = i(24767),
                d = i(50987),
                u = i(74648),
                m = i(18755),
                _ = i(15077),
                v = i(72288),
                p = i(97956),
                g = i(91292),
                h = i(59304),
                x = i(95641),
                b = i.n(x);
            let y = (e) => {
                let {
                        closeToast: t,
                        className: i,
                        coverUri: x,
                        entityTitle: y,
                        entityDescription: C,
                        entityVariant: A,
                        entityUrl: T,
                        customCover: f,
                        radius: k,
                        isPinned: I,
                    } = e,
                    E = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, v.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: r, values: n, entityTitle: s, entityDescription: o } = i;
                            switch (r) {
                                case _.c.ALBUM:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.album-pinned-in-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.AUDIOBOOK:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.FAIRY_TALE:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.PODCAST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.podcast-pinned-in-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.PLAYLIST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.playlist-pinned-in-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.ARTIST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.artist-pinned-in-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.VIBE:
                                    if (!t.checkExperiment(p.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, a.jsx)(u.A, { id: 'notifications-info.my-vibe-pinned-in-menu', values: n }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-pinned-in-menu' }, { entity: s }),
                                        };
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.entity-pinned-in-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.entity-pinned-in-menu' }, { entity: s, description: o }),
                                    };
                            }
                        });
                    })(),
                    N = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, v.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: r, values: n, entityTitle: s, entityDescription: o } = i;
                            switch (r) {
                                case _.c.ALBUM:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.album-unpinned-from-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.AUDIOBOOK:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.FAIRY_TALE:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.PODCAST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.PLAYLIST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.ARTIST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.artist-unpinned-from-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.VIBE:
                                    if (!t.checkExperiment(p.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, a.jsx)(u.A, { id: 'notifications-info.my-vibe-unpinned-from-menu', values: n }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-unpinned-from-menu' }, { entity: s }),
                                        };
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.entity-unpinned-from-menu', values: n }),
                                        ariaLabel: e({ id: 'notifications-info.entity-unpinned-from-menu' }, { entity: s, description: o }),
                                    };
                            }
                        });
                    })(),
                    S = (0, n.useMemo)(
                        () =>
                            T
                                ? (0, a.jsx)(g.N, {
                                      className: b().link,
                                      href: T,
                                      title: y,
                                      children: (0, a.jsxs)(c.t, {
                                          className: b().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', y, '\xa0'],
                                      }),
                                  })
                                : (0, a.jsxs)(c.t, {
                                      className: b().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: y,
                                      children: ['\xa0', y, '\xa0'],
                                  }),
                        [y, T],
                    ),
                    L = (0, n.useMemo)(
                        () => f || (0, a.jsx)(o._, { className: b().image, src: x, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [x, f],
                    ),
                    j = (0, n.useMemo)(() => {
                        let e = { entity: S, description: C };
                        return I
                            ? E({ entityVariant: A, values: e, entityTitle: y, entityDescription: C })
                            : N({ entityVariant: A, values: e, entityTitle: y, entityDescription: C });
                    }, [S, C, I, N, A, y, E]);
                return (0, a.jsx)(h.$, {
                    className: (0, r.$)(b().root, { [b().root_withLongText]: A === _.c.AUDIOBOOK }, i),
                    closeToast: t,
                    cover: L,
                    message: (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(l.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': j.ariaLabel }) }),
                            (0, a.jsx)(c.t, {
                                className: b().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': s.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: j.caption,
                            }),
                        ],
                    }),
                    coverRadius: k,
                });
            };
        },
        33786: (e) => {
            e.exports = { root: 'NdaLabel_root__WeDgT', root_small: 'NdaLabel_root_small__1vy_B', text: 'NdaLabel_text__sfQ_Y' };
        },
        34250: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'EntityMeta_root__Zn4Th',
                root_disabled: 'EntityMeta_root_disabled__u3DaR',
                albumLink: 'EntityMeta_albumLink__vxRG7',
                artistCaption: 'EntityMeta_artistCaption__3JqiO',
                artistLink: 'EntityMeta_artistLink__rMKgI',
                description: 'EntityMeta_description__cSa2I',
                explicitMark: 'EntityMeta_explicitMark__wOyns',
                likesCount: 'EntityMeta_likesCount__cw2GN',
                subtitle: 'EntityMeta_subtitle__yE1NK',
                title: 'EntityMeta_title__6_ChR',
                titleContainer: 'EntityMeta_titleContainer__WMe1r',
                version: 'EntityMeta_version__7Z948',
                root_disliked: 'EntityMeta_root_disliked__PhzHW',
                title_withVersion: 'EntityMeta_title_withVersion__rbXWv',
                text: 'EntityMeta_text___lB4k',
                icon: 'EntityMeta_icon__tTxs3',
            };
        },
        34407: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => a });
            let a = 100;
        },
        34411: (e) => {
            e.exports = { root: 'TabCoversShimmers_root__0Uskz', cover: 'TabCoversShimmers_cover__HZu32' };
        },
        34961: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => g, s: () => h });
            var a = i(88800),
                r = i(84961),
                n = i(58390),
                s = i(53548),
                o = i(33580),
                l = i(39499),
                c = i(89108),
                d = i(70003),
                u = i(72288),
                m = i(16818);
            (0, r.eO)(!1);
            let _ = (0, s.createContext)(null),
                v = (e) => {
                    let { children: t, store: i, storeKey: r } = e,
                        n = (0, s.useMemo)(() => ({ store: i, storeKey: r }), [i, r]);
                    return (0, a.jsx)(_.Provider, { value: n, children: t });
                },
                p = (e) => {
                    let { nonce: t, patchKey: i, patchesRef: r } = e;
                    return (
                        (0, n.useServerInsertedHTML)(() => {
                            let e = r.current;
                            return ((r.current = []), 0 === e.length)
                                ? null
                                : (0, a.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, o.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(c.O, "'));\n    "))(i, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                g = (e) => {
                    let { createStore: t, patchKey: i } = e,
                        r = () => {
                            var e, t;
                            let a = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[i]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[i], a);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: n, nonce: s } = e,
                                o = (0, m.Y)(),
                                l = (0, u.g)(),
                                { store: _, patchesRef: g } = (0, d.m)({
                                    createStore: () => t({ ...o, rootStore: l }),
                                    getPendingPatchBatches: r,
                                    patchesUpdatedEventName: c.O,
                                });
                            return (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)(p, { nonce: s, patchKey: i, patchesRef: g }), (0, a.jsx)(v, { store: _, storeKey: i, children: n })],
                            });
                        },
                    };
                };
            function h(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    i = (0, s.useContext)(_);
                if (!i || i.storeKey !== e) {
                    var a;
                    if (!t) return null;
                    throw new l.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (a = null == i ? void 0 : i.storeKey) ? a : 'null', expectedStoreKey: e },
                    });
                }
                return i.store;
            }
        },
        34970: (e) => {
            e.exports = { root: 'TextField_root__RO2Hk', root_textarea: 'TextField_root_textarea__N0PF_', root_outline: 'TextField_root_outline__8JfQF' };
        },
        35402: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => r });
            var a = i(63674);
            let r = i(6087).default.default(
                () =>
                    Promise.resolve()
                        .then(i.bind(i, 63674))
                        .then((e) => e.DotLottieWorkerReact),
                { ssr: !1 },
            );
            {
                let e = new i.U(i(72546)).href;
                (0, a.setWasmUrl)(new URL(e, window.location.href).href);
            }
        },
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => r });
            var a = i(67174);
            let r = (e) => (0, a.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => n });
            var a = i(53548);
            i(30282);
            var r = i(58390);
            let n = (e) => {
                let t = (0, r.usePathname)(),
                    [i, n] = (0, a.useState)(!1);
                ((0, a.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, a.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), n(!0));
                    }, [e, i, t]));
            };
        },
        38514: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => r });
            var a = i(67174);
            let r = (e) => (0, a.u)('/album/:albumId', { params: { albumId: e } });
        },
        39339: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => h });
            var a = i(40753),
                r = i(89916),
                n = i(91927),
                s = i(19388),
                o = i(50633),
                l = i(27506),
                c = i(67174),
                d = i(23744),
                u = i(97335),
                m = i(67318),
                _ = i(34407),
                v = i(554),
                p = i(18243),
                g = i(99007);
            let h = a.gK
                .compose(
                    a.gK.model({
                        uuid: a.gK.string,
                        isAvailable: a.gK.boolean,
                        revision: a.gK.maybe(a.gK.number),
                        uid: a.gK.number,
                        kind: a.gK.number,
                        title: a.gK.maybe(a.gK.string),
                        coverUri: a.gK.maybe(a.gK.string),
                        tracksCount: a.gK.maybe(a.gK.number),
                        averageColor: a.gK.maybe(a.gK.string),
                        generatedPlaylistType: a.gK.maybe(a.gK.string),
                        personalColor: a.gK.maybeNull(a.gK.number),
                        visibility: a.gK.maybe(a.gK.string),
                        trailer: a.gK.maybe(d.a),
                    }),
                    u.t,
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
                        return e.kind === g.j.LIKE || e.kind === g.j.CHART || e.generatedPlaylistType;
                    },
                    get isFavouritePlaylist() {
                        return e.kind === g.j.LIKE;
                    },
                    get isPublic() {
                        return e.visibility === n.L.PUBLIC;
                    },
                    get isLiked() {
                        if (!(0, a._n)(e)) return !1;
                        let { library: t } = (0, o.M)(e);
                        return t.isPlaylistLiked((0, v.m)(e));
                    },
                    get pinId() {
                        return (0, p.f)(e);
                    },
                    get id() {
                        return (0, v.m)(e);
                    },
                    get isPinned() {
                        if (!(0, a._n)(e)) return !1;
                        let { pinsCollection: t } = (0, o.M)(e);
                        return t.isPinned(this.pinId);
                    },
                    get isOwnPlaylist() {
                        let { user: t } = (0, o.M)(e);
                        return !!(t.isAuthorized && e.uid && t.account.data.uid && e.uid === t.account.data.uid);
                    },
                    get canUserChange() {
                        if (!(0, a._n)(e)) return !1;
                        return this.isOwnPlaylist && !this.isFavouritePlaylist;
                    },
                    get isOwnFavouritePlaylist() {
                        if (!(0, a._n)(e)) return !1;
                        return this.isFavouritePlaylist && this.isOwnPlaylist;
                    },
                }))
                .actions((e) => ({
                    toggleLike: (0, a.L3)(function* () {
                        if (!(0, a._n)(e)) return;
                        let { library: t, user: i } = (0, o.M)(e);
                        if (i.isAuthorized) {
                            let r = yield t.togglePlaylistLike({ userId: i.account.data.uid, entityId: e.id, ownerId: e.uid, kindId: e.kind });
                            return ((0, a._n)(e) && r === s.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), r);
                        }
                    }),
                    togglePin: (0, a.L3)(function* () {
                        if (!(0, a._n)(e)) return;
                        let { pinsCollection: t, user: i } = (0, o.M)(e);
                        if (i.isAuthorized) return yield t.togglePlaylistPin({ uid: e.uid, kind: e.kind }, e.pinId);
                    }),
                    changePlaylist: (0, a.L3)(function* (t) {
                        if (!(0, a._n)(e)) return m.Y.ERROR;
                        let { usersResource: i, modelActionsLogger: n } = (0, a._$)(e);
                        try {
                            var s, o;
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            let result = yield i.changePlaylistRelative({ userId: e.uid, diff: t, revision: null != (s = e.revision) ? s : 0, playlistKind: e.kind });
                            if (!(0, a._n)(e)) return m.Y.ERROR;
                            // for PulseSync: END preserve playlist revision and availability after edits
                            // for PulseSync: BEGIN keep playlist track counts for append-to-end insertion
                            Number.isSafeInteger(result.trackCount) && result.trackCount >= 0 && (e.tracksCount = result.trackCount);
                            // for PulseSync: END keep playlist track counts for append-to-end insertion
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            return ((e.revision = result.revision), (e.isAvailable = null == (o = result.available) || o), m.Y.OK);
                            // for PulseSync: END preserve playlist revision and availability after edits
                        } catch (e) {
                            if ((n.error(e), e && 'object' == typeof e && 'statusCode' in e && e.statusCode === r.X1.PRECONDITION_FAILED)) return m.Y.RELOAD;
                            return m.Y.ERROR;
                        }
                    }),
                    changeTitle: (0, a.L3)(function* (t) {
                        if (!(0, a._n)(e)) return l.F.ERROR;
                        if (e.title === t) return l.F.OK;
                        let { usersResource: i, modelActionsLogger: r } = (0, a._$)(e);
                        if (e.canUserChange) {
                            if (t.length < 1 || t.length > _.k) return l.F.ERROR;
                            let a = e.title;
                            e.title = t;
                            try {
                                let r = yield i.changePlaylistTitle({ title: t, userId: e.uid, playlistKind: e.kind });
                                if (!(null == r ? void 0 : r.title)) return ((e.title = a), l.F.ERROR);
                                return ((e.title = r.title), l.F.OK);
                            } catch (t) {
                                ((e.title = a), r.error(t));
                            }
                        }
                        return l.F.ERROR;
                    }),
                    deletePlaylist: (0, a.L3)(function* () {
                        if (!(0, a._n)(e) || !e.canUserChange) return l.F.ERROR;
                        let { pinsCollection: t } = (0, o.M)(e),
                            { usersResource: i, modelActionsLogger: r } = (0, a._$)(e);
                        try {
                            return (yield i.deletePlaylist({ userId: e.uid, playlistKind: e.kind }), t.isPinned(e.pinId) && t.deletePin(e.pinId), l.F.OK);
                        } catch (e) {
                            r.error(e);
                        }
                        return l.F.ERROR;
                    }),
                    toggleVisibility: (0, a.L3)(function* (t) {
                        if (!(0, a._n)(e) || (!e.canUserChange && !e.isOwnFavouritePlaylist)) return l.F.ERROR;
                        let { usersResource: i, modelActionsLogger: r } = (0, a._$)(e),
                            { user: s } = (0, o.M)(e),
                            c = e.visibility,
                            d = e.isPublic ? n.L.PRIVATE : n.L.PUBLIC;
                        t && (d = t);
                        try {
                            return (
                                (e.visibility = d),
                                e.isOwnFavouritePlaylist
                                    ? yield s.setSettings({ userMusicVisibility: d })
                                    : yield i.togglePlaylistVisibility({ visibility: d, userId: e.uid, playlistKind: e.kind }),
                                l.F.OK
                            );
                        } catch (e) {
                            r.error(e);
                        }
                        return ((e.visibility = c), l.F.ERROR);
                    }),
                    // for PulseSync: BEGIN playlist model download-to-file action
                    downloadToFile: (0, a.L3)(function* () {
                        if (!(0, a._n)(e)) return;
                        let { usersResource: resource, modelActionsLogger: logger } = (0, a._$)(e);
                        try {
                            let { tracks = [] } = yield resource.getPlaylistWithTracksIds({
                                userId: String(e.uid),
                                playlistKind: e.kind,
                                resumeStream: !1,
                            });
                            if (!(0, a._n)(e)) return;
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
        39585: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => m });
            var a = i(88800),
                r = i(65724),
                n = i(8655),
                s = i(23192),
                o = i(44378),
                l = i(82039),
                c = i.n(l);
            let d = {
                    [s.vU]: {
                        [n.S.Dark]: 'https://music-custom-wave-media.music.yandex.net/dark_q2v_history.lottie',
                        [n.S.Light]: 'https://music-custom-wave-media.music.yandex.net/light_q2v_history.lottie',
                    },
                    [s.fR]: {
                        [n.S.Dark]: 'https://music-custom-wave-media.music.yandex.net/q2v_without_lumen_history.lottie',
                        [n.S.Light]: 'https://music-custom-wave-media.music.yandex.net/q2v_without_lumen_history.lottie',
                    },
                },
                u = {
                    loading: {},
                    idle: { frameRange: { start: 0, end: 0 } },
                    playing: { frameRange: { start: 0 } },
                    paused: { frameRange: { start: 0 }, mode: 'reverse' },
                },
                m = (e) => {
                    let { className: t, ...i } = e;
                    return (0, a.jsx)(o.D, { className: (0, r.$)(c().root, t), animationByLumenAndTheme: d, animationConfig: u, ...i });
                };
        },
        39631: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => N });
            var a = i(88800),
                r = i(53548),
                n = i(18896),
                s = i(72288),
                o = i(97956),
                l = i(90420),
                c = i(84961),
                d = i(50987),
                u = i(80822),
                m = i(31266),
                _ = i(94394),
                v = i(17392),
                p = i(18755),
                g = i(71142),
                h = i(19696),
                x = i(42551),
                b = i(2147),
                y = i(21869),
                C = i(64284),
                A = i(49738),
                T = i(64546),
                f = i(70134),
                k = i(83559),
                I = i.n(k);
            let E = (0, c.PA)((e) => {
                    let { vibe: t } = e,
                        {
                            settings: { isMobile: i },
                        } = (0, s.g)(),
                        { formatMessage: r } = (0, d.A)(),
                        n = (0, b.K)(t, { showNotificationOnMobile: !0 }),
                        o = (0, p.c)((e) => {
                            e.stopPropagation();
                        });
                    return (0, a.jsx)('div', {
                        className: I().root,
                        onClick: o,
                        onDoubleClick: o,
                        onKeyDown: o,
                        children: (0, a.jsx)(g.h, {
                            className: I().controls,
                            bottomContainerClassName: I().bottom,
                            isVisible: !0,
                            likeControl: (0, a.jsx)(T.WithOffline, {
                                fallback: (0, a.jsx)('div', {
                                    className: I().like,
                                    children: (0, a.jsx)(A.c, { size: 'xs', iconSize: 'xxs', className: I().likeButton, isLiked: t.isLiked, onClick: n }),
                                }),
                            }),
                            menuControl: (0, a.jsx)('div', {
                                className: I().menu,
                                children: (0, a.jsx)(m.F, {
                                    blockId: C.U.VIBE_CONTEXT_MENU,
                                    blockType: C.U.VIBE_CONTEXT_MENU,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, a.jsx)(x.W1, {
                                        className: I().contextMenuButton,
                                        isMobile: i,
                                        menuClassName: i ? void 0 : I().contextMenu,
                                        variant: 'text',
                                        size: 'xs',
                                        icon: (0, a.jsx)(h.t, { variant: 'more', size: 'xs' }),
                                        ariaLabel: r({ id: 'interface-actions.context-menu' }),
                                        'data-test-id': v.OA.vibe.HORIZONTAL_VIBE_CONTEXT_MENU_BUTTON,
                                        children: (0, a.jsxs)(_.B, {
                                            objectType: u.DomainObjectType.Wave,
                                            objectId: t.seedsId,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: [
                                                (0, a.jsx)(T.WithOffline, { fallback: (0, a.jsx)(y.S, { vibe: t, onLikeClick: n }) }),
                                                (0, a.jsx)(f.u, { vibe: t }),
                                            ],
                                        }),
                                    }),
                                }),
                            }),
                        }),
                    });
                }),
                N = () => {
                    let {
                        experiments: e,
                        user: { isAuthorized: t },
                    } = (0, s.g)();
                    return (0, r.useCallback)(
                        (i) =>
                            e.checkExperiment(o.z.WebNextWaveLikesAndShares, 'on') && t && i
                                ? i.stationType === l.q7
                                    ? (0, a.jsx)(n.w, { vibe: i })
                                    : i.isLikeEnabled
                                      ? (0, a.jsx)(E, { vibe: i })
                                      : null
                                : null,
                        [e, t],
                    );
                };
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => b });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(80822),
                l = i(7600),
                c = i(17392),
                d = i(18755),
                u = i(74402),
                m = i(42551),
                _ = i(15757),
                v = i(24767),
                p = i(78940),
                g = i(72288),
                h = i(80932),
                x = i.n(h);
            let b = (0, n.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: n } = (0, g.g)(),
                    h = (0, p.Z)(t.url),
                    y = (0, l.S)(),
                    C = (0, s.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, a.jsx)(b, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    A = (0, d.c)((e) => {
                        (n.isOpened && n.close(), y({ to: o.AppScreen.ArtistScreen }), h(e));
                    });
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsxs)(m.Dr, {
                            className: (0, r.$)(x().root, i),
                            onClick: A,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, a.jsx)(_.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, a.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, a.jsx)(v.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        C,
                    ],
                });
            });
        },
        40887: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => u });
            var a = i(88800),
                r = i(53548),
                n = i(50987),
                s = i(18755),
                o = i(29595),
                l = i(74965),
                c = i(27506),
                d = i(66943);
            let u = (e) => {
                let { room: t, onRoomSuccessExit: i } = e,
                    [u, m] = (0, r.useState)(!1),
                    { notify: _ } = (0, l.l)(),
                    v = (0, r.useRef)(!1),
                    { formatMessage: p } = (0, n.A)();
                return {
                    exitVibeRoom: (0, s.c)(async () => {
                        t &&
                            !v.current &&
                            (m(!0),
                            (v.current = !0),
                            (await t.exitRoom({ roomId: t.id })) === c.F.ERROR
                                ? _((0, a.jsx)(d.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR })
                                : i(t.id),
                            m(!1),
                            (v.current = !1));
                    }),
                    isPending: u,
                };
            };
        },
        41814: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => u });
            var a = i(40753),
                r = i(80989),
                n = i(27673),
                s = i(50633),
                o = i(97956),
                l = i(90420),
                c = i(63425);
            let d = a.gK.model('VibeAgent', { animationUri: a.gK.string, cover: c.$, entityType: a.gK.maybe(a.gK.string) }),
                u = a.gK
                    .model('Vibe', {
                        title: a.gK.optional(a.gK.string, ''),
                        description: a.gK.maybe(a.gK.string),
                        seeds: a.gK.array(a.gK.string),
                        imageUrl: a.gK.maybe(a.gK.string),
                        animationUrl: a.gK.maybe(a.gK.string),
                        backgroundImageUrl: a.gK.maybe(a.gK.string),
                        backgroundColor: a.gK.maybe(a.gK.string),
                        type: a.gK.maybe(a.gK.string),
                        colors: a.gK.maybe(a.gK.model({ average: a.gK.maybe(a.gK.string), waveText: a.gK.maybe(a.gK.string) })),
                        agent: a.gK.maybe(d),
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
                                    if (t.stationId !== l.M1) return e.title;
                                    else if (e.seeds.length > 1) return e.title;
                                }
                                return null;
                            },
                            get pinId() {
                                return (0, r.f)(e.seeds);
                            },
                            get isPinned() {
                                if (!(0, a._n)(e)) return !1;
                                let { pinsCollection: t } = (0, s.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isLikeEnabled() {
                                return e.seeds.length > 0 && e.seeds.every((e) => e !== l.M1 && e !== l.yx && !e.startsWith('playlist:'));
                            },
                            get isShareEnabled() {
                                return t.isLikeEnabled && t.stationType !== l.q7 && t.stationType !== l.N7;
                            },
                            get isLiked() {
                                if (!(0, a._n)(e)) return !1;
                                let { library: t } = (0, s.M)(e);
                                return t.isVibeLiked(e.seeds);
                            },
                            get stationType() {
                                var c, d;
                                return null != (d = null == (c = t.stationId) ? void 0 : c.split(':')[0]) ? d : '';
                            },
                            get isMix() {
                                return e.type === n.y.MIX;
                            },
                            get isQ2V() {
                                return e.type === n.y.Q2V;
                            },
                            get shouldShowAgent() {
                                if (!(0, a._n)(e)) return !1;
                                let { experiments: t } = (0, s.M)(e);
                                return t.checkExperiment(o.z.WebNextWaveAgentExperiment, 'on');
                            },
                            get cover() {
                                return (0, a.wg)({ uri: e.imageUrl, color: e.backgroundColor });
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getKey: (t) => ''.concat(t, '_').concat(e.seeds[0]),
                        togglePin: (0, a.L3)(function* () {
                            if (!(0, a._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, s.M)(e);
                            if (i.isAuthorized) return yield t.toggleVibePin({ seeds: e.seeds }, e.pinId);
                        }),
                        toggleLike: (0, a.L3)(function* () {
                            if (!(0, a._n)(e) || !e.isLikeEnabled) return;
                            let { library: t, user: i } = (0, s.M)(e);
                            if (i.isAuthorized) return yield t.toggleVibeLike({ seeds: [...e.seeds] });
                        }),
                        getDescription() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                            if (!(0, a._n)(e)) return t;
                            let { experiments: i } = (0, s.M)(e);
                            return i.checkExperiment(o.z.WebNextVibeDescription, 'on') && void 0 !== (null == e ? void 0 : e.description) ? e.description : t;
                        },
                    }));
        },
        41867: (e) => {
            e.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        42123: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => c });
            var a = i(88800),
                r = i(65724),
                n = i(15757),
                s = i(1952),
                o = i(16782),
                l = i.n(o);
            let c = (e) => {
                let { isActive: t, coverRadius: i = 'm', withDescription: o, className: c } = e;
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(l().start, c),
                    children: [
                        (0, a.jsx)(n.t, {
                            className: l().coverContainer,
                            radius: i,
                            children: (0, a.jsx)(s.W, { isActive: t, className: l().shimmerCover, radius: 'xl' }),
                        }),
                        (0, a.jsxs)('div', {
                            className: l().textShimmerContainer,
                            children: [
                                (0, a.jsx)(s.W, { isActive: t, className: l().shimmerTitle, radius: 'xl' }),
                                o && (0, a.jsx)(s.W, { isActive: t, className: l().shimmerDescription }),
                            ],
                        }),
                    ],
                });
            };
        },
        43966: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => c });
            var a = i(88800),
                r = i(65724),
                n = i(74648),
                s = i(24767),
                o = i(33786),
                l = i.n(o);
            let c = (e) => {
                let { className: t, size: i = 'm' } = e;
                return (0, a.jsx)('span', {
                    className: (0, r.$)(l().root, { [l().root_small]: 's' === i }, t),
                    children: (0, a.jsx)(s.t, {
                        variant: 'span',
                        size: 's' === i ? 'xs' : 'm',
                        weight: 'bold',
                        className: l().text,
                        children: (0, a.jsx)(n.A, { id: 'multivibe.nda' }),
                    }),
                });
            };
        },
        44378: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => D });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(58390),
                c = i(80822),
                d = i(21646),
                u = i(52104),
                m = i(7600),
                _ = i(48686),
                v = i(84807),
                p = i(17392),
                g = i(18755),
                h = i(24767),
                x = i(55693),
                b = i(47964),
                y = i(72288),
                C = i(8655),
                A = i(69704),
                T = i(49176),
                f = i(34303),
                k = i(76168),
                I = i(35402),
                E = i(62270),
                N = i.n(E),
                S = i(76816),
                L = i(34945),
                j = i(23192);
            let R = async (e, t) => {
                let { loop: i = !1, markerId: a, frameRange: r, mode: n = 'forward' } = t,
                    s = null,
                    o = null;
                if (a) {
                    let t = e.markers().find((e) => e.name === a);
                    if (!t) return;
                    ((s = t.start), (o = t.end));
                } else if (r) {
                    var l;
                    ((s = r.start), (o = null != (l = r.end) ? l : e.totalFrames));
                }
                null !== s &&
                    null !== o &&
                    (await Promise.all([e.setLoop(i), e.setMode(n), e.setSegment(s, o), e.setFrame('reverse' === n ? o : s)]), s !== o && (await e.play()));
            };
            var w = i(27344),
                O = i(7019),
                M = i.n(O);
            let P = { align: [0, 0.5], fit: 'contain' },
                B = { autoResize: !0, freezeOnOffscreen: !1 },
                D = (0, n.PA)((e) => {
                    var t, i, n, E;
                    let { animationByLumenAndTheme: O, animationConfig: D, className: K, controls: U, requestAwakeLumenModal: V, vibe: H } = e,
                        { formatMessage: z } = (0, o.A)(),
                        W = (0, l.useSearchParams)(),
                        Y = (0, k.z)(),
                        { screen: F } = (0, d.j)(),
                        G = null == F ? void 0 : F.pageIdForFrom,
                        { block: $ } = (0, d.j)(),
                        q = null == $ ? void 0 : $.blockIdForFrom,
                        { sendPlaySearchFeedback: X } = (0, x.z)(),
                        Q = (0, u.g)(),
                        J = (0, m.S)();
                    (0, _.W)();
                    let Z = (0, v.D)(),
                        { theme: ee } = (0, A.W)(),
                        { lumen: et } = (0, y.g)(),
                        ei = 'true' === W.get(f.K.LUMEN_AWAKE_PARAM),
                        ea = et.isEnabled && !et.isTriedToLoadData,
                        er = et.isEnabled && !et.isAwakened,
                        en = et.isEnabled ? j.vU : j.fR,
                        es = (0, s.useRef)(!1),
                        eo = (0, s.useRef)(D[H ? 'idle' : 'loading']),
                        el = (0, s.useRef)(void 0),
                        [ec, ed] = (0, s.useState)(null),
                        {
                            isPlaying: eu,
                            togglePlay: em,
                            isCurrent: e_,
                        } = (0, b.B)({ blockIdForFrom: q, pageIdForFrom: G, seeds: null != (i = null == H ? void 0 : H.seeds) ? i : [] });
                    ((0, s.useEffect)(() => {
                        if (!ec || es.current) return;
                        let e = () => {
                            ((es.current = !0), R(ec, eo.current));
                        };
                        return (ec.addEventListener('load', e), () => ec.removeEventListener('load', e));
                    }, [ec]),
                        (0, s.useEffect)(() => {
                            let e = ((e, t, i, a) =>
                                i
                                    ? t
                                        ? null == a
                                            ? void 0
                                            : a.playing
                                        : e === a.playing
                                          ? null == a
                                              ? void 0
                                              : a.paused
                                          : e === a.loading
                                            ? null == a
                                                ? void 0
                                                : a.idle
                                            : null
                                    : null == a
                                      ? void 0
                                      : a.loading)(eo.current, eu, !!H, D);
                            e && e !== eo.current && ((eo.current = e), ec && es.current && R(ec, e));
                        }, [D, ec, e_, eu, H]));
                    let ev = (0, g.c)(() => {
                        (el.current === (null == H ? void 0 : H.seedsId) || eu || ((el.current = null == H ? void 0 : H.seedsId), null == X || X()), em(), eu || Q());
                    });
                    (0, s.useEffect)(() => {
                        ei && !ea && H && (er && (null == V || V(ev)), Y([f.K.LUMEN_AWAKE_PARAM]));
                    }, [V, Y, ei, er, ea, ev, H]);
                    let ep = (0, g.c)(() => {
                            if (H) {
                                if (eu) return void em();
                                if (er) {
                                    (J({ to: c.AppScreen.LumenAwakeningScreen }), null == V || V(ev));
                                    return;
                                }
                                ev();
                            }
                        }),
                        eg = (0, g.c)((e) => {
                            (e.code === T.v.SPACE || e.code === T.v.ENTER) && (e.preventDefault(), ep());
                        }),
                        eh = null != (n = null == H ? void 0 : H.title) ? n : z({ id: 'entity-names.query-to-vibe-loading-title' }),
                        ex =
                            null != (E = null == H ? void 0 : H.description)
                                ? E
                                : z(
                                      et.isEnabled
                                          ? { id: 'entity-names.query-to-vibe-loading-description' }
                                          : { id: 'entity-names.query-to-vibe-loading-description-without-lumen' },
                                  ),
                        eb = H ? p.OA.vibe.QUERY_TO_VIBE_BLOCK : p.OA.vibe.QUERY_TO_VIBE_LOADING_BLOCK,
                        ey = H && (!et.isEnabled || et.isTriedToLoadData);
                    return (0, a.jsxs)('div', {
                        'aria-label': eh,
                        'aria-description': ex,
                        className: (0, r.$)(N().root, M().root, { [M().root_loading]: !H, [M().root_withControls]: U }, K),
                        tabIndex: 0,
                        onClick: ep,
                        onKeyDown: eg,
                        'data-test-id': eb,
                        children: [
                            (0, a.jsx)(I.j, { className: M().comet, layout: P, src: O[en][null != ee ? ee : C.S.Dark], renderConfig: B, dotLottieRefCallback: ed }),
                            (0, a.jsxs)('div', {
                                className: M().iconContainer,
                                children: [
                                    e_ && (0, a.jsx)(L.P, { className: M().iconPulse, stopAnimation: !eu }),
                                    (0, a.jsx)(w.N, {
                                        agentCoverUri: null == H || null == (t = H.agent) ? void 0 : t.cover.uri,
                                        className: (0, r.$)(M().icon, { [M().icon_lumen]: et.isEnabled }),
                                        fit: 'cover',
                                    }),
                                ],
                            }),
                            (0, a.jsx)(S.r, {
                                className: M().meta,
                                title: (0, a.jsx)(h.t, {
                                    className: (0, r.$)(N().text, N().titleText, M().caption),
                                    size: 'm',
                                    variant: 'div',
                                    type: 'text',
                                    children: eh,
                                }),
                                description: ex,
                                titleLineClamp: 2,
                            }),
                            U && (0, a.jsx)('div', { className: M().controls, children: U }),
                            ey && (0, a.jsx)('div', { ref: Z }),
                        ],
                    });
                });
        },
        44988: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => d });
            var a = i(88800),
                r = i(84961),
                n = i(17392),
                s = i(19696),
                o = i(42551),
                l = i(108),
                c = i(72288);
            let d = (0, r.PA)((e) => {
                let { isLiked: t, onClick: i, className: r, iconClassName: d, albumType: u, disabled: m } = e,
                    { user: _ } = (0, c.g)(),
                    v = t ? 'liked' : 'like',
                    p = (0, l.$)(t, u);
                return (0, a.jsx)(o.Dr, {
                    className: r,
                    onClick: i,
                    icon: (0, a.jsx)(s.t, { className: d, variant: v, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: m || !_.isAuthorized,
                    'data-test-id': n.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: p,
                });
            });
        },
        45873: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'PlayButtonWithPosition_root__H5FYg',
                playButton: 'PlayButtonWithPosition_playButton__7cfDQ',
                playButtonIcon: 'PlayButtonWithPosition_playButtonIcon___cLAL',
                playingAnimation: 'PlayButtonWithPosition_playingAnimation__Hy5rC',
                position: 'PlayButtonWithPosition_position__wk3OT',
                root_current: 'PlayButtonWithPosition_root_current__FCDLJ',
                root_playing: 'PlayButtonWithPosition_root_playing__RpnYU',
                root_disabled: 'PlayButtonWithPosition_root_disabled__PMV24',
                root_disliked: 'PlayButtonWithPosition_root_disliked__NIZzA',
                spinner: 'PlayButtonWithPosition_spinner__jNaNf',
            };
        },
        46422: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => r, W: () => n });
            var a = i(53548);
            let r = (0, a.createContext)({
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
                return (0, a.useContext)(r);
            }
        },
        47580: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            let a = (e) => e.map((e) => e.name).join(', ');
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        49176: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => a });
            var a = (function (e) {
                return ((e.SPACE = 'Space'), (e.ENTER = 'Enter'), (e.ESCAPE = 'Escape'), e);
            })({});
        },
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
        },
        50811: (e, t, i) => {
            'use strict';
            i.d(t, { MusicHistoryPage: () => eL });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(74648),
                l = i(80822),
                c = i(37848),
                d = i(17392),
                u = i(72113),
                m = i(85491),
                _ = i(24767),
                v = i(97674),
                p = i(50987);
            let g = () => {
                let { formatDate: e, formatRelativeTime: t } = (0, p.A)();
                return (0, s.useCallback)(
                    function (i) {
                        let a = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                            r = new Date(i),
                            n = new Date();
                        (r.setHours(0, 0, 0, 0), n.setHours(0, 0, 0, 0));
                        let s = (r.getTime() - n.getTime()) / 864e5,
                            o = t(s, 'day', { numeric: 'auto' }),
                            l = e(i, { day: 'numeric', month: 'long' });
                        switch (s) {
                            case 0:
                            case -1:
                            case -2:
                                if (a) return ''.concat(o, ', ').concat(l);
                                return o;
                            default:
                                return l;
                        }
                    },
                    [e, t],
                );
            };
            var h = i(47149),
                x = i(90233),
                b = i(28119),
                y = i(34961),
                C = i(53892),
                A = i(72288);
            let T = (0, s.createContext)({ observeElement: () => {}, unobserveElement: () => {} });
            var f = i(18593),
                k = i(13946),
                I = i(84384),
                E = i(18486),
                N = i(42123);
            let S = (e) => {
                    let { entityId: t, from: i } = e;
                    return { contextData: { type: f.K.Various, meta: { id: t }, from: i }, queueParams: { index: 0 }, loadContextMeta: !0 };
                },
                L = (e) => {
                    let { id: t, tabIndex: i, blockIndex: a, trackIndex: r } = e,
                        n = (0, y.s)(C.n.MUSIC_HISTORY),
                        o = (0, s.useId)(),
                        l = (0, s.useRef)(null),
                        { observeElement: c, unobserveElement: d } = (0, s.useContext)(T);
                    return (
                        (0, s.useEffect)(() => {
                            let e = void 0 !== r ? ''.concat(i, '_').concat(a, '_').concat(r, '_').concat(t) : ''.concat(i, '_').concat(a, '_').concat(t),
                                s = n.indexesMap.get(e);
                            n.isInObservationRange(s) &&
                                c({
                                    elementRef: l,
                                    elementId: o,
                                    index: s,
                                    onShow() {
                                        (n.getItems(this.index), d(o));
                                    },
                                });
                        }, [a, t, o, n, c, i, r, d]),
                        { intersectionPropertyId: o, ref: l }
                    );
                };
            var j = i(14347),
                R = i(10829),
                w = i(98644),
                O = i(93015),
                M = i(72713),
                P = i.n(M);
            let B = (0, n.PA)((e) => {
                let { type: t, track: i, artists: r, tabIndex: n, blockIndex: s, trackIndex: o, playContextParams: l } = e,
                    { ref: c, intersectionPropertyId: d } = L({ id: i.id, tabIndex: n, blockIndex: s, trackIndex: o });
                return i.isShimmerVisible || !i.data
                    ? (0, a.jsx)('div', {
                          'data-intersection-property-id': d,
                          ref: c,
                          children: (0, a.jsx)(O.D, {
                              isActive: i.isShimmerActive,
                              'data-intersection-property-id': d,
                              className: P().trackShimmer,
                              variant: t === f.K.Album ? w.X.ALBUM : w.X.PLAYLIST,
                          }),
                      })
                    : t === f.K.Album
                      ? (0, a.jsx)(j.F, { track: i.data, position: i.positionInAlbum, albumArtists: r, playContextParams: l })
                      : (0, a.jsx)(R.K, { track: i.data, playContextParams: l });
            });
            var D = i(54719),
                K = i.n(D);
            let U = (0, n.PA)((e) => {
                    var t, i, n, l, c;
                    let { album: u, tabIndex: m, blockIndex: _ } = e,
                        { ref: p, intersectionPropertyId: g } = L({ id: u.id, tabIndex: m, blockIndex: _ }),
                        { from: h } = (0, I.f)({ blockId: 'album-'.concat(u.id) }),
                        x = (0, s.useMemo)(() => {
                            var e, t;
                            return u.available
                                ? (0, a.jsx)(k.i, {
                                      className: K().artists,
                                      linkClassName: K().artistLink,
                                      artists: null == (e = u.meta) ? void 0 : e.artists,
                                      lineClamp: 1,
                                  })
                                : null == (t = u.meta)
                                  ? void 0
                                  : t.artistNames;
                        }, [u.available, null == (t = u.meta) ? void 0 : t.artistNames, null == (i = u.meta) ? void 0 : i.artists]),
                        b = (0, s.useMemo)(() => {
                            var e, t, i;
                            return u.isShimmerVisible
                                ? (0, a.jsx)(N.M, { isActive: u.isShimmerActive, className: K().header, withDescription: !0 })
                                : (0, a.jsx)(E.T, {
                                      className: K().header,
                                      coverUrl: null == (e = u.meta) ? void 0 : e.coverUri,
                                      title: null == (t = u.meta) ? void 0 : t.title,
                                      titleSize: 'xs',
                                      titleLineClamp: 1,
                                      description: x,
                                      titleClassName: K().headerTitle,
                                      viewAllActionLink: null == (i = u.meta) ? void 0 : i.url,
                                      available: u.available,
                                      fallbackIconVariant: 'album',
                                      headingVariant: 'h4',
                                      withCover: !0,
                                      withDescription: !!x,
                                  });
                        }, [
                            u.available,
                            u.isShimmerActive,
                            u.isShimmerVisible,
                            null == (n = u.meta) ? void 0 : n.coverUri,
                            null == (l = u.meta) ? void 0 : l.title,
                            null == (c = u.meta) ? void 0 : c.url,
                            x,
                        ]),
                        y = u.tracks.map((e, t) => {
                            var i;
                            let r = S({ entityId: e.entityId, from: h });
                            return (0, a.jsx)(
                                B,
                                { type: f.K.Album, track: e, playContextParams: r, tabIndex: m, blockIndex: _, trackIndex: t },
                                null == (i = e.data) ? void 0 : i.getKey(t),
                            );
                        });
                    return (0, a.jsxs)('section', {
                        className: K().root,
                        ref: p,
                        'data-intersection-property-id': g,
                        'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_ALBUM_BLOCK,
                        children: [
                            (0, a.jsx)(v.t, {
                                className: (0, r.$)(K().header, K().heading),
                                variant: 'h3',
                                'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_BLOCK_TYPE_ALBUM,
                                children: (0, a.jsx)(o.A, { id: 'music-history.album' }),
                            }),
                            b,
                            (0, a.jsx)('div', { className: K().content, children: y }),
                        ],
                    });
                }),
                V = (0, n.PA)((e) => {
                    var t, i, n;
                    let { artist: l, tabIndex: c, blockIndex: u } = e,
                        { ref: m, intersectionPropertyId: _ } = L({ id: l.id, tabIndex: c, blockIndex: u }),
                        { from: p } = (0, I.f)({ blockId: 'artist-'.concat(l.id) }),
                        g = (0, s.useMemo)(() => {
                            var e, t, i;
                            return l.isShimmerVisible
                                ? (0, a.jsx)(N.M, { isActive: l.isShimmerActive, className: K().header, coverRadius: 'round' })
                                : (0, a.jsx)(E.T, {
                                      titleSize: 'xs',
                                      titleLineClamp: 1,
                                      className: K().header,
                                      coverUrl: null == (e = l.meta) ? void 0 : e.coverUri,
                                      title: null == (t = l.meta) ? void 0 : t.name,
                                      titleClassName: K().headerTitle,
                                      viewAllActionLink: null == (i = l.meta) ? void 0 : i.url,
                                      available: l.available,
                                      withCover: !0,
                                      coverRadius: 'round',
                                      headingVariant: 'h4',
                                  });
                        }, [
                            l.available,
                            l.isShimmerActive,
                            l.isShimmerVisible,
                            null == (t = l.meta) ? void 0 : t.coverUri,
                            null == (i = l.meta) ? void 0 : i.name,
                            null == (n = l.meta) ? void 0 : n.url,
                        ]),
                        h = l.tracks.map((e, t) => {
                            var i;
                            let r = S({ entityId: e.entityId, from: p });
                            return (0, a.jsx)(
                                B,
                                { type: f.K.Artist, track: e, playContextParams: r, tabIndex: c, blockIndex: u, trackIndex: t },
                                null == (i = e.data) ? void 0 : i.getKey(t),
                            );
                        });
                    return (0, a.jsxs)('section', {
                        className: K().root,
                        ref: m,
                        'data-intersection-property-id': _,
                        'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_ARTIST_BLOCK,
                        children: [
                            (0, a.jsx)(v.t, {
                                className: (0, r.$)(K().header, K().heading),
                                variant: 'h3',
                                'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_BLOCK_TYPE_ARTIST,
                                children: (0, a.jsx)(o.A, { id: 'music-history.artist' }),
                            }),
                            g,
                            (0, a.jsx)('div', { className: K().content, children: h }),
                        ],
                    });
                });
            var H = i(33586),
                z = i(20584),
                W = i(93039);
            let Y = (0, n.PA)((e) => {
                    let { common: t, tabIndex: i, blockIndex: n } = e,
                        { ref: l, intersectionPropertyId: c } = L({ id: t.id, tabIndex: i, blockIndex: n }),
                        { from: u } = (0, I.f)(),
                        m = ((e) =>
                            (0, s.useMemo)(
                                () => (e === h.D.SEARCH ? (0, W.t)({ contextType: f.K.Various, contextId: '', entityContextType: z.h.MUSIC_HISTORY_SEARCH }) : null),
                                [e],
                            ))(t.type),
                        _ = t.tracks.map((e, t) => {
                            var r;
                            let s = S({ entityId: e.entityId, from: u });
                            return (0, a.jsx)(
                                B,
                                { playContextParams: s, type: f.K.Various, track: e, tabIndex: i, blockIndex: n, trackIndex: t },
                                null == (r = e.data) ? void 0 : r.getKey(t),
                            );
                        }),
                        p = (0, s.useMemo)(() => {
                            switch (t.type) {
                                case h.D.OTHER:
                                    return (0, a.jsx)(o.A, { id: 'music-history.shuffle' });
                                case h.D.SEARCH:
                                    return (0, a.jsx)(o.A, { id: 'music-history.search' });
                            }
                        }, [t.type]);
                    return (0, a.jsx)(H._, {
                        sourceContextData: m,
                        children: (0, a.jsxs)('section', {
                            className: K().root,
                            ref: l,
                            'data-intersection-property-id': c,
                            'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_COMMON_BLOCK,
                            children: [
                                (0, a.jsx)(v.t, {
                                    className: (0, r.$)(K().header, K().heading),
                                    variant: 'h3',
                                    'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_BLOCK_TYPE_COMMON,
                                    children: p,
                                }),
                                (0, a.jsx)('div', { className: K().content, children: _ }),
                            ],
                        }),
                    });
                }),
                F = (0, n.PA)((e) => {
                    var t, i, n, l, c;
                    let { playlist: u, tabIndex: m, blockIndex: _ } = e,
                        { ref: g, intersectionPropertyId: h } = L({ id: u.id, tabIndex: m, blockIndex: _ }),
                        { from: x } = (0, I.f)({ blockId: u.isResolved ? 'playlist-'.concat(null == (t = u.meta) ? void 0 : t.id) : '' }),
                        { formatMessage: b } = (0, p.A)(),
                        y = (0, s.useMemo)(() => {
                            var e, t, i, r;
                            return u.isShimmerVisible
                                ? (0, a.jsx)(N.M, { isActive: u.isShimmerActive, className: K().header, withDescription: !0 })
                                : (0, a.jsx)(E.T, {
                                      className: K().header,
                                      titleSize: 'xs',
                                      titleLineClamp: 1,
                                      coverUrl: null == (e = u.meta) ? void 0 : e.coverUri,
                                      title: null == (t = u.meta) ? void 0 : t.title,
                                      titleClassName: K().headerTitle,
                                      description: b({ id: 'entity-names.number-of-tracks' }, { counter: null == (i = u.meta) ? void 0 : i.tracksCount }),
                                      fallbackIconVariant: 'playlist',
                                      withCover: !0,
                                      viewAllActionLink: null == (r = u.meta) ? void 0 : r.url,
                                      headingVariant: 'h4',
                                      withDescription: !0,
                                  });
                        }, [
                            b,
                            u.isShimmerActive,
                            u.isShimmerVisible,
                            null == (i = u.meta) ? void 0 : i.coverUri,
                            null == (n = u.meta) ? void 0 : n.title,
                            null == (l = u.meta) ? void 0 : l.tracksCount,
                            null == (c = u.meta) ? void 0 : c.url,
                        ]),
                        C = u.tracks.map((e, t) => {
                            var i;
                            let r = S({ entityId: e.entityId, from: x });
                            return (0, a.jsx)(
                                B,
                                { playContextParams: r, type: f.K.Playlist, track: e, tabIndex: m, blockIndex: _, trackIndex: t },
                                null == (i = e.data) ? void 0 : i.getKey(t),
                            );
                        });
                    return (0, a.jsxs)('section', {
                        className: K().root,
                        ref: g,
                        'data-intersection-property-id': h,
                        'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_PLAYLIST_BLOCK,
                        children: [
                            (0, a.jsx)(v.t, {
                                className: (0, r.$)(K().header, K().heading),
                                variant: 'h3',
                                'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_BLOCK_TYPE_PLAYLIST,
                                children: (0, a.jsx)(o.A, { id: 'music-history.playlist' }),
                            }),
                            y,
                            (0, a.jsx)('div', { className: K().content, children: C }),
                        ],
                    });
                });
            var G = i(31266),
                $ = i(94394),
                q = i(39631),
                X = i(39585),
                Q = i(64284);
            let J = (0, n.PA)((e) => {
                let { requestAwakeLumenModal: t, vibe: i, blockIndex: n, tabIndex: s, analyticsBlockIndex: o } = e,
                    c = (0, q._)(),
                    { ref: u, intersectionPropertyId: m } = L({ id: i.id, blockIndex: n, tabIndex: s }),
                    { from: _ } = (0, I.f)({ blockId: ''.concat(Q.U.RADIO, '-').concat(Q.U.Q2V, '-').concat(i.id) }),
                    v = i.tracks.map((e, t) => {
                        var i;
                        let r = S({ entityId: e.entityId, from: _ });
                        return (0, a.jsx)(
                            B,
                            { playContextParams: r, type: f.K.Vibe, track: e, blockIndex: n, tabIndex: s, trackIndex: t },
                            null == (i = e.data) ? void 0 : i.getKey(t),
                        );
                    });
                return i.meta
                    ? (0, a.jsxs)('section', {
                          className: K().root,
                          ref: u,
                          'data-intersection-property-id': m,
                          'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_QUERY_TO_VIBE_BLOCK,
                          children: [
                              (0, a.jsx)(G.F, {
                                  blockId: Q.U.HISTORY,
                                  blockType: i.type,
                                  blockPosX: 1,
                                  blockPosY: o + 1,
                                  objectsCount: 1,
                                  children: (0, a.jsx)($.B, {
                                      objectType: l.DomainObjectType.Wave,
                                      objectId: i.meta.seedsId,
                                      objectPosX: 1,
                                      objectPosY: 1,
                                      children: (0, a.jsx)(X.K, {
                                          className: (0, r.$)(K().queryToVibeHeader, K().heading),
                                          requestAwakeLumenModal: t,
                                          vibe: i.meta,
                                          controls: c(i.meta),
                                      }),
                                  }),
                              }),
                              (0, a.jsx)('div', { className: K().content, children: v }),
                          ],
                      })
                    : null;
            });
            var Z = i(21646),
                ee = i(18755),
                et = i(65840),
                ei = i(55211),
                ea = i(5407),
                er = i(47964),
                en = i(97956),
                es = i(90420),
                eo = i(52726),
                el = i(8990),
                ec = i(39267);
            let ed = (0, n.PA)((e) => {
                var t, i, n, c, u, m;
                let { vibe: _, blockIndex: p, tabIndex: g, analyticsBlockIndex: h } = e,
                    {
                        experiments: x,
                        settings: { isMobile: b },
                        freeAccess: y,
                    } = (0, A.g)(),
                    { screen: C, block: T } = (0, Z.j)(),
                    k = null == C ? void 0 : C.pageIdForFrom,
                    { blockIdForFrom: j } = null != T ? T : {},
                    R = (0, ea.P)(),
                    [w, O] = (0, s.useState)(!1),
                    {
                        isPlaying: M,
                        togglePlay: P,
                        isCurrent: D,
                    } = (0, er.B)({ seeds: (null == (t = _.meta) ? void 0 : t.seeds) || [es.M1], pageIdForFrom: k, blockIdForFrom: j }),
                    U = (0, s.useId)(),
                    V = x.checkExperiment(en.z.WebNextVibeDescription, 'on'),
                    H = _.isMultivibe,
                    z = (0, q._)()(_.meta),
                    W = H ? 'xs' : 'm',
                    { ref: Y, intersectionPropertyId: F } = L({ id: _.id, blockIndex: p, tabIndex: g }),
                    { from: X } = (0, I.f)({ blockId: 'wave-'.concat(_.id) }),
                    J = (0, ee.c)(() => {
                        if (!R()) {
                            if (y.isVibeStartRestricted) return void O(!0);
                            P();
                        }
                    }),
                    ed = (0, ee.c)((e) => {
                        if (b || 2 === e.detail) return void J();
                    }),
                    eu = (0, et.L)(() => {
                        var e, t, i, a, r, n, s, o;
                        return V
                            ? {
                                  title: null == (e = _.meta) ? void 0 : e.title,
                                  description:
                                      null == (a = _.meta)
                                          ? void 0
                                          : a.getDescription(null != (o = null == (t = _.meta) ? void 0 : t.title) ? o : null == (i = _.meta) ? void 0 : i.description),
                              }
                            : { title: null != (s = null == (r = _.meta) ? void 0 : r.title) ? s : null == (n = _.meta) ? void 0 : n.description };
                    }),
                    em = (0, s.useCallback)(() => {
                        var e, t, i, n, s;
                        return (null == (e = _.meta) ? void 0 : e.shouldShowAgent) && (null == (t = _.meta) ? void 0 : t.agent)
                            ? (0, a.jsx)(ei.n, {
                                  agent: _.meta.agent,
                                  isPlaying: M,
                                  isCurrent: D,
                                  onPlayButtonClick: J,
                                  className: (0, r.$)(K().vibeCover, { [K().multivibeContainer]: H }),
                                  playButtonIconSize: W,
                                  fallbackIconSize: W,
                                  coverClassName: (0, r.$)({ [K().multivibeCover]: H }),
                                  entityCoverClassName: (0, r.$)({ [K().multivibeAvatar]: H }),
                                  controlClassName: (0, r.$)({ [K().multivibeControl]: H }),
                              })
                            : (0, a.jsx)(ec.q, {
                                  isCurrent: D,
                                  isPlaying: M,
                                  isAvailable: !0,
                                  onPlayButtonClick: J,
                                  title: null == (i = _.meta) ? void 0 : i.title,
                                  entityCoverStyle: { backgroundColor: null == (n = _.meta) ? void 0 : n.backgroundColor },
                                  ariaDescribedBy: U,
                                  coverUri: null == (s = _.meta) ? void 0 : s.imageUrl,
                                  radius: 'round',
                                  withLoadingIndicator: !1,
                                  className: (0, r.$)(K().vibeCover, { [K().multivibeContainer]: H }),
                                  playButtonIconSize: W,
                                  fallbackIconSize: W,
                                  coverClassName: (0, r.$)({ [K().multivibeCover]: H }),
                                  entityCoverClassName: (0, r.$)({ [K().multivibeAvatar]: H }),
                                  controlClassName: (0, r.$)({ [K().multivibeControl]: H }),
                              });
                    }, [
                        J,
                        D,
                        M,
                        U,
                        null == (i = _.meta) ? void 0 : i.agent,
                        null == (n = _.meta) ? void 0 : n.backgroundColor,
                        null == (c = _.meta) ? void 0 : c.imageUrl,
                        null == (u = _.meta) ? void 0 : u.shouldShowAgent,
                        null == (m = _.meta) ? void 0 : m.title,
                        H,
                        W,
                    ]),
                    e_ = (0, et.L)(() => {
                        var e, t;
                        return _.isShimmerVisible
                            ? (0, a.jsx)(N.M, { isActive: _.isShimmerActive, className: K().header, coverRadius: 'round' })
                            : (0, a.jsx)(G.F, {
                                  blockId: Q.U.HISTORY,
                                  blockType: _.type,
                                  blockPosX: 1,
                                  blockPosY: h + 1,
                                  objectsCount: 1,
                                  children: (0, a.jsx)($.B, {
                                      objectType: l.DomainObjectType.Wave,
                                      objectId: null == (e = _.meta) ? void 0 : e.seedsId,
                                      objectPosX: 1,
                                      objectPosY: 1,
                                      children: (0, a.jsxs)(el.C, {
                                          className: (0, r.$)(K().header, K().vibeHeader),
                                          onClick: ed,
                                          'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_HEADER,
                                          children: [
                                              (0, a.jsx)(eo.S, {
                                                  isOpened: w,
                                                  onOpenChange: O,
                                                  isEnabled: y.isVibeStartRestricted,
                                                  placement: 'bottom',
                                                  textVariant: 'vibe',
                                                  vibeTextVariant: null == (t = _.meta) ? void 0 : t.stationType,
                                                  renderChildren: em,
                                              }),
                                              (0, a.jsx)(E.T, {
                                                  titleSize: 'xs',
                                                  titleLineClamp: 1,
                                                  headingVariant: 'h4',
                                                  labeledForId: U,
                                                  className: (0, r.$)(K().vibeTextBlock, { [K().vibeTextBlock_withControls]: z }),
                                                  ...eu,
                                              }),
                                              z,
                                          ],
                                      }),
                                  }),
                              });
                    }),
                    ev = _.tracks.map((e, t) => {
                        var i;
                        let r = S({ entityId: e.entityId, from: X });
                        return (0, a.jsx)(
                            B,
                            { playContextParams: r, type: f.K.Vibe, track: e, blockIndex: p, tabIndex: g, trackIndex: t },
                            null == (i = e.data) ? void 0 : i.getKey(t),
                        );
                    });
                return (0, a.jsxs)('section', {
                    className: K().root,
                    ref: Y,
                    'data-intersection-property-id': F,
                    'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_VIBE_BLOCK,
                    children: [
                        !V &&
                            (0, a.jsx)(v.t, {
                                className: (0, r.$)(K().header, K().heading),
                                variant: 'h3',
                                'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_BLOCK_TYPE_VIBE,
                                children: (0, a.jsx)(o.A, { id: 'music-history.my-vibe' }),
                            }),
                        e_,
                        (0, a.jsx)('div', { className: K().content, children: ev }),
                    ],
                });
            });
            var eu = i(67841),
                em = i.n(eu);
            let e_ = (0, n.PA)((e) => {
                let { tab: t, tabIndex: i, analyticsBlockOffset: r, onTabShowOrHide: n, shouldHideInactiveTab: o, ...l } = e,
                    { lumen: c } = (0, A.g)(),
                    u = (0, y.s)(C.n.MUSIC_HISTORY),
                    { awakeLumenModal: m, requestAwakeLumenModal: _ } = (0, x.z)(),
                    p = (0, b.f)(),
                    f = t.getVisibleBlocks(p).map((e, t) => {
                        let { block: n, blockIndex: s } = e;
                        switch (n.type) {
                            case h.D.ALBUM:
                                return (0, a.jsx)(U, { album: n, blockIndex: s, tabIndex: i }, ''.concat(n.key, '_').concat(s));
                            case h.D.PLAYLIST:
                                return (0, a.jsx)(F, { playlist: n, blockIndex: s, tabIndex: i }, ''.concat(n.key, '_').concat(s));
                            case h.D.MULTIVIBE_WAVE:
                            case h.D.WAVE:
                                return (0, a.jsx)(ed, { vibe: n, blockIndex: s, analyticsBlockIndex: r + t, tabIndex: i }, ''.concat(n.key, '_').concat(s));
                            case h.D.ARTIST:
                                return (0, a.jsx)(V, { artist: n, blockIndex: s, tabIndex: i }, ''.concat(n.key, '_').concat(s));
                            case h.D.SEARCH:
                            case h.D.OTHER:
                                return (0, a.jsx)(Y, { common: n, blockIndex: s, tabIndex: i }, ''.concat(n.key, '_').concat(s));
                            case h.D.QUERY_TO_VIBE:
                                return (0, a.jsx)(
                                    J,
                                    { requestAwakeLumenModal: _, vibe: n, blockIndex: s, analyticsBlockIndex: r + t, tabIndex: i },
                                    ''.concat(n.key, '_').concat(s),
                                );
                            default:
                                return null;
                        }
                    }),
                    k = g(),
                    I = (0, s.useRef)(null),
                    { observeElement: E } = (0, s.useContext)(T),
                    N = u.datesMap.get(t.date);
                return (
                    (0, s.useEffect)(() => {
                        E({
                            elementId: t.date,
                            elementRef: I,
                            index: 0,
                            onShow: () => {
                                (u.setDatesMap(t.date, !0), n());
                            },
                            onHide: () => {
                                (u.setDatesMap(t.date, !1), n());
                            },
                        });
                    }, [u, u.datesMap, E, n, t.date]),
                    (0, s.useEffect)(() => {
                        c.isEnabled && c.getData();
                    }, [c]),
                    (0, a.jsxs)('div', {
                        'aria-hidden': !N && o,
                        ref: I,
                        'data-intersection-property-id': t.date,
                        className: em().root,
                        ...l,
                        ...{ inert: !!(!N && o) },
                        'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB,
                        children: [
                            m,
                            (0, a.jsx)(v.t, {
                                'data-date-anchor': t.date,
                                className: em().date,
                                variant: 'h2',
                                size: 'm',
                                'data-test-id': d.e8.musicHistory.MUSIC_HISTORY_TAB_DATE,
                                children: k(t.date),
                            }),
                            (0, a.jsx)('div', { className: em().content, children: f }),
                        ],
                    })
                );
            });
            var ev = i(14847),
                ep = i(98427),
                eg = i(44230),
                eh = i(37670),
                ex = i(53132),
                eb = i(98904),
                ey = i(60266),
                eC = i(16689),
                eA = i(87366),
                eT = i(76099),
                ef = i(662);
            let ek = (e) => {
                    let { children: t } = e,
                        i = (0, s.useRef)({}),
                        r = (0, s.useMemo)(
                            () =>
                                (0, ef.Gv)((e) => {
                                    var t, a;
                                    let r = (0, ef.L5)(e.target),
                                        n = i.current[r];
                                    e.isIntersecting ? null == n || null == (t = n.onShow) || t.call(n) : null == n || null == (a = n.onHide) || a.call(n);
                                }),
                            [],
                        );
                    (0, s.useEffect)(() => () => (null == r ? void 0 : r.disconnect()), [r]);
                    let n = (0, s.useCallback)(
                            (e) => {
                                !i.current[e.elementId] && e.elementRef.current && (null == r || r.observe(e.elementRef.current), (i.current[e.elementId] = e));
                            },
                            [r],
                        ),
                        o = (0, s.useCallback)(
                            (e) => {
                                let t = i.current[e];
                                t && t.elementRef.current && (null == r || r.unobserve(t.elementRef.current));
                            },
                            [r],
                        ),
                        l = (0, s.useMemo)(() => ({ observeElement: n, unobserveElement: o }), [n, o]);
                    return (0, a.jsx)(T.Provider, { value: l, children: t });
                },
                eI = async (e, t) =>
                    new Promise((i) => {
                        if ('onscrollend' in window) {
                            var a;
                            let r = () => {
                                var e;
                                (i(), null == (e = t.current) || e.removeEventListener('scrollend', r));
                            };
                            (null == (a = t.current) || a.addEventListener('scrollend', r), e.scrollIntoView({ behavior: 'smooth' }));
                        } else (e.scrollIntoView({ behavior: 'smooth' }), setTimeout(i, 1e3));
                    });
            var eE = i(82007),
                eN = i.n(eE),
                eS = i(65600);
            let eL = (0, n.PA)(() => {
                let [e, t] = (0, s.useState)(!1),
                    i = (0, y.s)(C.n.MUSIC_HISTORY),
                    { contentScrollRef: n, setContentScrollRef: p } = (0, eg.g)(),
                    h = (0, m.zb)(0),
                    x = (0, s.useRef)(!1),
                    A = (0, s.useRef)(null),
                    T = (0, s.useCallback)(
                        async (e) => {
                            var a;
                            t(!0);
                            let r = i.dates[e];
                            if (!r) return;
                            (null == (a = h.onTabChange) || a.call(h, e), (x.current = !0));
                            let s = document.querySelector('[data-date-anchor="'.concat(r, '"]'));
                            (s && ((A.current = n), await eI(s, A)), (x.current = !1));
                        },
                        [i.dates, h, n],
                    ),
                    f = (0, s.useCallback)(() => {
                        if (x.current) return;
                        let e = i.dates.findIndex((e) => i.datesMap.get(e));
                        if (e >= 0) {
                            var t;
                            null == (t = h.onTabChange) || t.call(h, e);
                        }
                    }, [i.dates, i.datesMap, h]);
                ((0, s.useEffect)(() => () => i.reset(), [i]), (0, eh.J)(i.isResolved));
                let k = (0, b.f)(),
                    I = i.tabs,
                    E = (0, s.useMemo)(() => (I ? i.getVisibleBlockOffsets(k) : []), [I, i, k]),
                    N = (0, s.useMemo)(() => {
                        var t;
                        return i.isRejected
                            ? (0, a.jsx)(ev.SomethingWentWrong, { className: (0, r.$)(eN().error, eN().important), withBackwardControl: !1 })
                            : i.isShimmerVisible
                              ? (0, a.jsx)(eS.v, { isActive: i.isShimmerActive })
                              : i.isEmpty
                                ? (0, a.jsx)('div', {
                                      className: eN().empty,
                                      children: (0, a.jsx)(_.t, {
                                          variant: 'div',
                                          size: 'm',
                                          weight: 'normal',
                                          children: (0, a.jsx)(o.A, { id: 'music-history.empty-title' }),
                                      }),
                                  })
                                : null == (t = i.tabs)
                                  ? void 0
                                  : t.map((t, i) => {
                                        var r;
                                        return (0, a.jsx)(
                                            e_,
                                            {
                                                onTabShowOrHide: f,
                                                'data-intersection-property-id': t.date,
                                                tab: t,
                                                tabIndex: i,
                                                analyticsBlockOffset: null != (r = E[i]) ? r : 0,
                                                shouldHideInactiveTab: e,
                                            },
                                            i,
                                        );
                                    });
                    }, [E, f, i.isEmpty, i.isRejected, i.isShimmerActive, i.isShimmerVisible, i.tabs, e]),
                    S = g(),
                    L = (0, s.useMemo)(
                        () =>
                            (0, a.jsx)(eT.wI, {
                                isShimmerVisible: i.isShimmerVisible,
                                className: eN().tabs,
                                ...h,
                                onTabChange: T,
                                shimmer: (0, a.jsx)(eT.zr, { className: eN().tabs, count: 5 }),
                                children: i.dates.map((e, t) =>
                                    (0, a.jsx)(
                                        eA.o,
                                        {
                                            className: (0, r.$)(eN().tab, { [eN().tab_selected]: t === h.value }),
                                            titleClassName: eN().date,
                                            'aria-label': S(e, !1),
                                            title: S(e, !1),
                                            value: t,
                                        },
                                        t,
                                    ),
                                ),
                            }),
                        [S, T, i.dates, i.isShimmerVisible, h],
                    );
                return (
                    i.isNeededToLoad && (0, s.use)(i.getMusicHistory()),
                    (0, a.jsx)(c.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: l.AppScreen.MusicHistoryScreen,
                        pageIdForFrom: ep.b.HISTORY,
                        children: (0, a.jsxs)('div', {
                            className: eN().root,
                            'data-test-id': d.Xk.musicHistory.MUSIC_HISTORY_PAGE,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: eN().headerContainer,
                                    children: [
                                        (0, a.jsxs)('div', {
                                            className: eN().header,
                                            children: [
                                                (0, a.jsx)(eC.L, { withForwardControl: !1 }),
                                                (0, a.jsx)(v.t, {
                                                    variant: 'h1',
                                                    weight: 'bold',
                                                    size: 'xl',
                                                    lineClamp: 1,
                                                    children: (0, a.jsx)(o.A, { id: 'music-history.title' }),
                                                }),
                                            ],
                                        }),
                                        (0, a.jsx)(ex.F, { className: eN().carousel, carouselElement: L }),
                                    ],
                                }),
                                (0, a.jsxs)(u.N, {
                                    ref: p,
                                    className: eN().scroll,
                                    containerClassName: eN().scrollContainer,
                                    children: [
                                        (0, a.jsx)(ek, { children: (0, a.jsx)('div', { className: eN().content, children: N }) }),
                                        (0, a.jsx)(ey.A, { children: (0, a.jsx)(eb.w, { className: eN().footer }) }),
                                    ],
                                }),
                            ],
                        }),
                    })
                );
            });
        },
        51072: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => n });
            var a = i(4182),
                r = i(3150);
            let n = (e, t, i) => {
                switch (e) {
                    case r.j.YANDEX:
                        if (t === a.r.RU || t === a.r.KZ || t === a.r.KG) return 'https://ya.ru';
                        return;
                    case r.j.YANDEX_PROJECTS:
                        if (t === a.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case r.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case r.j.COPYRIGHT_HOLDER:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                    case r.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                    case r.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case r.j.HELP:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                    case r.j.PRIVACY_POLICY:
                        if (t === a.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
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
        51105: (e) => {
            e.exports = { message: 'ShareVibeSuccessNotification_message__edF4z', icon: 'ShareVibeSuccessNotification_icon__zjcuv' };
        },
        51231: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => n });
            var a = i(40753),
                r = i(31510);
            let n = (e) => {
                let t = (0, r.e)(e);
                return (0, a.wg)(t);
            };
        },
        51611: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => s });
            var a = i(53548),
                r = i(4086),
                n = i(41928);
            let s = () => {
                let e = (0, n.N)().get(r.Xc),
                    t = e.getLanguage(),
                    i = e.getDefaultLanguage(),
                    s = e.getDictionary(),
                    o = e.getAvailableLanguages(),
                    l = (0, a.useCallback)(
                        (t) => {
                            e.setLanguage(t);
                        },
                        [t],
                    );
                return (0, a.useMemo)(() => ({ dictionary: s, language: t, defaultLanguage: i, availableLanguages: o, setLanguage: l }), [t, l]);
            };
        },
        51724: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => a });
            let a = (e) => {
                var t, i, a, r, n, s;
                let o = null == (t = e.available) || t,
                    l = null != (i = e.disclaimers) ? i : [];
                return (
                    e.contentRestrictions &&
                        ((o = null == (n = null == (a = e.contentRestrictions) ? void 0 : a.available) || n),
                        (l = null != (s = null == (r = e.contentRestrictions) ? void 0 : r.disclaimers) ? s : [])),
                    { available: o, disclaimers: l }
                );
            };
        },
        51966: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => a });
            let a = (e) => 'object' == typeof e && null !== e && 'id' in e && 'owner' in e && 'members' in e && 'status' in e;
        },
        52150: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            let a = (0, i(53548).createContext)({ pageAlbumId: void 0 });
        },
        52643: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => o });
            var a = i(40753),
                r = i(14283),
                n = i(51724),
                s = i(12906);
            let o = (e) => {
                var t, i;
                let { album: o, artists: l, bookmateOptionRequired: c, chart: d, likesCount: u, trailer: m, releaseYear: _, releaseDate: v } = e,
                    { available: p, disclaimers: g } = (0, n.f)(o);
                return (0, a.wg)({
                    // for PulseSync WebHost: BEGIN normalize addon album IDs to numbers
                    id: Number(o.id),
                    // for PulseSync WebHost: END normalize addon album IDs to numbers
                    title: o.title,
                    // for PulseSync WebHost: BEGIN accept addon album cover and album-type metadata
                    coverUri: (null == (t = o.cover) ? void 0 : t.uri) ?? o.coverUri ?? o.ogImage,
                    type: o.albumType ?? o.type,
                    // for PulseSync WebHost: END accept addon album cover and album-type metadata
                    disclaimers: g,
                    artists: null == l ? void 0 : l.map((e) => (0, r.a)({ artist: e })),
                    averageColor: null == (i = o.cover) ? void 0 : i.color,
                    isAvailable: p,
                    likesCount: u,
                    bookmateOptionRequired: c,
                    chart: d,
                    trailer: (0, s.m)(m),
                    // for PulseSync WebHost: BEGIN accept addon album year and release-date metadata
                    year: _ ? Number(_) : o.year,
                    releaseDate: v ?? o.releaseDate,
                    // for PulseSync WebHost: END accept addon album year and release-date metadata
                });
            };
        },
        53132: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => x });
            var a = i(88800),
                r = i(65724),
                n = i(14231),
                s = i(84961),
                o = i(53548),
                l = i(17392),
                c = i(34431),
                d = i(70767),
                u = i(32353),
                m = i(72288),
                _ = i(31764),
                v = i(81192),
                p = i.n(v);
            let g = { [u.u.Desktop]: { start: 40, end: 20 }, [u.u.Mobile]: { start: 40, end: 40 } },
                h = (0, s.PA)((e) => {
                    let {
                            className: t,
                            carouselElement: i,
                            forwardRef: s,
                            scrollPadding: v,
                            isCarouselBetweenArrows: h = !1,
                            controlsWrapperClassName: x,
                            buttonSize: b,
                            buttonVariant: y,
                            withSecondaryColor: C,
                        } = e,
                        {
                            settings: { isMobile: A },
                        } = (0, m.g)(),
                        T = (0, d.y)(s, null),
                        { shouldBackwardButtonBeDisabled: f, shouldForwardButtonBeDisabled: k, shouldHideControls: I } = (0, c.Y)(T),
                        [E, N] = (0, o.useMemo)(() => {
                            let e = (0, n.A)(g, v);
                            return [A ? e[u.u.Mobile].start : e[u.u.Desktop].start, A ? e[u.u.Mobile].end : e[u.u.Desktop].end];
                        }, [v, A]),
                        S = (0, o.useCallback)(
                            (e) => {
                                var t;
                                let i = null == (t = T.current) ? void 0 : t.children[e],
                                    { current: a } = T;
                                if (!a || !(i instanceof HTMLElement)) return;
                                if (i.offsetLeft - a.scrollLeft < E) {
                                    a.scrollLeft = i.offsetLeft - E;
                                    return;
                                }
                                let r = a.scrollLeft + a.clientWidth - i.offsetLeft - i.offsetWidth;
                                r < N && (a.scrollLeft -= r - N);
                            },
                            [T, N, E],
                        ),
                        L = (0, o.useCallback)(
                            (e) => {
                                var t, a;
                                (S(e), null == (t = (a = i.props).onTabChange) || t.call(a, e));
                            },
                            [i, S],
                        ),
                        j = (0, o.cloneElement)(i, { forwardRef: T, className: (0, r.$)(p().wrapper, i.props.className, p().carousel, p().important), onTabChange: L });
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(
                            p().root,
                            {
                                [p().root_carouselBetweenArrows]: h,
                                [p().root_arrowLeft_hidden]: f,
                                [p().root_arrowRight_hidden]: k,
                                [p().root_arrow_hidden]: f && k && I,
                            },
                            t,
                        ),
                        'data-test-id': l.S7.CAROUSEL_WITH_ARROWS,
                        children: [
                            (0, a.jsx)('div', { className: p().list, children: j }),
                            !A &&
                                (0, a.jsx)(_.X, {
                                    className: (0, r.$)(p().buttons, x),
                                    carouselRef: T,
                                    backwardControlClassName: p().control,
                                    forwardControlClassName: p().control,
                                    withSecondaryColor: C,
                                    buttonSize: b,
                                    buttonVariant: y,
                                }),
                        ],
                    });
                }),
                x = (0, o.forwardRef)((e, t) => (0, a.jsx)(h, { forwardRef: t, ...e }));
        },
        53647: (e, t, i) => {
            'use strict';
            i.d(t, { V8: () => n, si: () => o, fW: () => m, MJ: () => u, jU: () => v, Bx: () => _ });
            var a = i(77451);
            function r(e) {
                if (!e) return null;
                try {
                    return JSON.parse(e);
                } catch (e) {
                    return (console.error(e), null);
                }
            }
            class n {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    try {
                        let s = (0, a.Jt)(e);
                        if (t) {
                            var i, n;
                            return null != (n = null == (i = r(s)) ? void 0 : i.value) ? n : null;
                        }
                        return null != s ? s : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, i) {
                    let r = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
                    try {
                        let n = r ? JSON.stringify({ value: t }) : t;
                        (0, a.hZ)(e, n, i);
                    } catch (e) {
                        console.error(e);
                    }
                }
                has(e) {
                    return null !== this.get(e, !1);
                }
                remove(e) {
                    try {
                        (0, a.TF)(e);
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
            class o {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        i = s('localStorage');
                    if (!i) return null;
                    try {
                        var a;
                        let n = i.getItem(e) || void 0;
                        if (!t) return n;
                        let s = r(n);
                        if (!s) return null;
                        let o = null != (a = null == s ? void 0 : s.value) ? a : null;
                        if ((null == s ? void 0 : s.expires) && Date.now() > new Date(s.expires).getTime()) return (this.remove(e), null);
                        return o;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, i) {
                    if ('number' == typeof (null == i ? void 0 : i.expires)) {
                        let e = new Date();
                        (e.setMilliseconds(e.getMilliseconds() + 864e5 * i.expires), (i.expires = e));
                    }
                    let a = s('localStorage');
                    if (a)
                        try {
                            a.setItem(e, JSON.stringify({ value: t, ...i }));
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
            var l = i(9519),
                c = i(39499);
            class d extends c.t {
                constructor(e, t, { code: i = 'E_STORAGE', ...a } = {}) {
                    (super('There is no '.concat(t, ' storage on the ').concat(e, ' platform'), { code: i, ...a }),
                        (0, l._)(this, 'name', 'Storage Exception'),
                        Object.setPrototypeOf(this, d.prototype));
                }
            }
            class u {
                get(e) {
                    throw new d(this.platform, this.type);
                }
                set(e, t, i) {
                    throw new d(this.platform, this.type);
                }
                has(e) {
                    throw new d(this.platform, this.type);
                }
                remove(e) {
                    throw new d(this.platform, this.type);
                }
                constructor(e, t) {
                    ((0, l._)(this, 'platform', ''), (0, l._)(this, 'type', ''), (this.platform = e), (this.type = t));
                }
            }
            class m {
                get(e) {
                    let t = s('sessionStorage');
                    if (!t) return null;
                    try {
                        var i, a, n;
                        let s = null != (a = t.getItem(e)) ? a : void 0;
                        return null != (n = null == (i = r(s)) ? void 0 : i.value) ? n : null;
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
            function _(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                Array.isArray(t) &&
                    t.forEach((t) => {
                        let i = 'object' != typeof t ? t : t.name,
                            a = 'object' != typeof t ? { expires: 365 } : t.options || { expires: 365 },
                            r = e.get(i);
                        null != r && e.set(i, r, a);
                    });
            }
            function v(e) {
                let { name: t, group: i, value: a } = e;
                return a && 0 !== Object.keys(a).length
                    ? a.title
                        ? { [t]: { group: i, value: { ...a, title: i } } }
                        : { [t]: { group: i, value: { title: i, value: a } } }
                    : { [t]: { group: i, value: { title: i } } };
            }
        },
        53892: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => a });
            let a = {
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
        54719: (e) => {
            e.exports = {
                header: 'MusicHistoryBlock_header__sIFVC',
                queryToVibeHeader: 'MusicHistoryBlock_queryToVibeHeader__iRBjG',
                vibeHeader: 'MusicHistoryBlock_vibeHeader__HWzD5',
                vibeCover: 'MusicHistoryBlock_vibeCover__RnM_6',
                multivibeContainer: 'MusicHistoryBlock_multivibeContainer__GTbRL',
                multivibeCover: 'MusicHistoryBlock_multivibeCover__rzU94',
                multivibeAvatar: 'MusicHistoryBlock_multivibeAvatar__Tbme3',
                multivibeControl: 'MusicHistoryBlock_multivibeControl__J85EM',
                vibeTextBlock: 'MusicHistoryBlock_vibeTextBlock__nvhPk',
                vibeTextBlock_withControls: 'MusicHistoryBlock_vibeTextBlock_withControls__GrTcY',
                heading: 'MusicHistoryBlock_heading__HEfmk',
                headerTitle: 'MusicHistoryBlock_headerTitle__Yhyst',
                content: 'MusicHistoryBlock_content__S9lfi',
                artists: 'MusicHistoryBlock_artists__AjuWP',
                artistLink: 'MusicHistoryBlock_artistLink__yFHPE',
                shimmerTitle: 'MusicHistoryBlock_shimmerTitle__Mx1IC',
            };
        },
        55211: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => d });
            var a = i(88800),
                r = i(65724),
                n = i(99074),
                s = i(65840),
                o = i(39267),
                l = i(85925),
                c = i.n(l);
            let d = (e) => {
                let {
                        agent: t,
                        isPlaying: i,
                        isCurrent: l,
                        onPlayButtonClick: d,
                        shouldShowControl: u = !0,
                        playButtonIconSize: m,
                        alt: _,
                        className: v,
                        coverClassName: p,
                        entityCoverClassName: g,
                        controlClassName: h,
                        fallbackIconSize: x,
                    } = e,
                    b = (0, s.L)(() => {
                        if (t.entityType) return t.entityType === n.h.ARTIST ? 'round' : 'xs';
                    });
                return (0, a.jsx)(o.q, {
                    isAvailable: !0,
                    coverUri: t.cover.uri,
                    className: (0, r.$)(c().root, c()['root_radius_'.concat(b)], { [c().root_withShadow]: !!t.entityType }, v),
                    radius: b,
                    onPlayButtonClick: d,
                    isPlaying: i,
                    isCurrent: l,
                    alt: _,
                    withLoadingIndicator: !1,
                    shouldShowControl: u,
                    playButtonIconSize: m,
                    fallbackIconSize: x,
                    coverClassName: p,
                    entityCoverClassName: g,
                    controlClassName: h,
                });
            };
        },
        55750: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => l });
            var a = i(72288),
                r = i(8655),
                n = i(69704);
            let s = { src: '/_next/static/media/lumen-face.061816fc.webp' },
                o = { src: '/_next/static/media/lumen.1a45b1d2.webp' },
                l = () => {
                    var e, t, i;
                    let { lumen: l } = (0, a.g)(),
                        { theme: c } = (0, n.W)(),
                        d = null == (e = l.themes) ? void 0 : e[null != c ? c : r.S.Dark],
                        u = l.hasCompletedInitialLoad ? o.src : void 0,
                        m = null == d ? void 0 : d.cover.uri;
                    return {
                        cover: { uri: m, fallback: u },
                        fullCover: { uri: (null == d || null == (t = d.fullCover) ? void 0 : t.uri) || m, fallback: u },
                        faceCover: { uri: null == d || null == (i = d.faceCover) ? void 0 : i.uri, fallback: l.hasCompletedInitialLoad ? s.src : void 0 },
                        solidColor: null == d ? void 0 : d.solidColor,
                    };
                };
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var a = i(88800),
                r = i(53548),
                n = i(50987),
                s = i(17392),
                o = i(31006),
                l = i(19696),
                c = i(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: r,
                            radius: d,
                            iconSize: u,
                            disabled: m,
                            onClick: _,
                            iconClassName: v,
                            className: p,
                            forwardRef: g,
                            style: h,
                            children: x,
                        } = e,
                        { formatMessage: b } = (0, n.A)(),
                        y = b({ id: 'trailer.button-aria-label' });
                    return (0, a.jsx)(o.t, {
                        className: p,
                        color: 'secondary',
                        radius: d,
                        size: r,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': y,
                        onClick: _,
                        ref: g,
                        icon: (0, a.jsx)(l.t, { variant: 'trailer', size: u, className: v }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: h,
                        'data-test-id': s.S7.TRAILER_BUTTON,
                        children: x,
                    });
                },
                u = (0, r.forwardRef)((e, t) => (0, a.jsx)(d, { forwardRef: t, ...e }));
        },
        56475: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => m });
            var a = i(88800),
                r = i(53548),
                n = i(50987),
                s = i(18755),
                o = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(27506),
                u = i(66943);
            let m = (e, t) => {
                let { multivibe: i } = (0, c.g)(),
                    [m, _] = (0, r.useState)(!1),
                    { notify: v } = (0, l.l)(),
                    p = (0, r.useRef)(!1),
                    { formatMessage: g } = (0, n.A)();
                return {
                    editVibeRoom: (0, s.c)(async (r) => {
                        if (!e || p.current) return;
                        (_(!0), (p.current = !0));
                        let n = e.name;
                        ((await e.editRoom({ roomId: e.id, name: r })) === d.F.ERROR
                            ? v((0, a.jsx)(u.h, { error: g({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR })
                            : (null == n ? void 0 : n.trim()) !== r.trim() && i.renameContextMenuRoom(e.id, r.trim(), t),
                            _(!1),
                            (p.current = !1));
                    }),
                    isPending: m,
                };
            };
        },
        56712: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => T });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(84807),
                l = i(52104),
                c = i(18755),
                d = i(70471),
                u = i(5407),
                m = i(9618),
                _ = i(4795),
                v = i(55693),
                p = i(27277),
                g = i(72288),
                h = i(8990),
                x = i(50987),
                b = i(47580),
                y = i(95993),
                C = i(27157),
                A = i.n(C);
            let T = (0, n.PA)((e) => {
                var t;
                let {
                        className: i,
                        track: n,
                        meta: C,
                        beforeBlock: T,
                        controls: f,
                        playButtonCellRender: k,
                        withLightning: I,
                        isPlaying: E,
                        isCurrent: N,
                        togglePlay: S,
                        restartPlay: L,
                        onPlayClick: j,
                        playButtonIconSize: R,
                        skipFreemiumCloseListeningPaywall: w = !1,
                        ...O
                    } = e,
                    { shouldShowBuySubscriptionModal: M, showBuySubscriptionModal: P } = (0, m.q)(),
                    {
                        track: B,
                        fullscreenPlayer: D,
                        settings: { isMobile: K },
                        album: U,
                        albumCPA: { isPlusCPAPlayerBarEnabled: V },
                        paywall: { modal: H },
                    } = (0, g.g)(),
                    z = (0, o.D)(),
                    W = (0, l.g)(),
                    Y = (0, u.P)(),
                    F = ((e) => {
                        let { track: t, withLightning: i } = e,
                            { formatMessage: a } = (0, x.A)();
                        return ((e, t, i) => {
                            var a;
                            let { withLightning: r, isAvailable: n = e.isAvailable } = t,
                                s = (0, b.j)(null != (a = e.artists) ? a : []);
                            return n
                                ? [s, e.title, e.version, r && i({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(i({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(s, ' ')
                                      .concat(e.title);
                        })(t, { withLightning: i, isAvailable: t.isAvailableForInteraction }, a);
                    })({ withLightning: I, track: n }),
                    G = ((e) => {
                        let { sonataState: t } = (0, g.g)(),
                            i = t.status === p.MT.LOADING_MEDIA_SOURCE || t.status === p.MT.BUFFERING;
                        if (e && t.entityMeta) {
                            let a = t.entityMeta.entityId;
                            return i && a === e;
                        }
                        return i;
                    })(n.entityId),
                    $ = V(U.id, null == (t = U.meta) ? void 0 : t.isNonMusic),
                    q = n.isAvailable && M && !$,
                    X = (0, _.N)(),
                    Q = n.isAvailable && X && !$ && !w,
                    J = (0, y.w)({ track: n, callback: S, isCurrent: N }),
                    Z = (0, c.c)(() => {
                        B.open({ trackId: n.id, albumId: n.albumId });
                    }),
                    ee = (0, y.w)({ track: n, callback: Z }),
                    { sendPlaySearchFeedback: et } = (0, v.z)(),
                    [ei, ea] = (0, s.useState)(!1),
                    er = (0, c.c)(() => {
                        if (!Y()) {
                            if (q) return void P();
                            if (Q) return void H.open();
                            (ei || E || (ea(!0), null == et || et()), J(), E || W(), null == j || j(!E));
                        }
                    }),
                    en = (0, c.c)(() => {
                        if (E) return void L();
                        er();
                    }),
                    es = (0, c.c)((e) => {
                        if (!n.isAvailable && !n.hasModalAccess) {
                            (M && n.isAvailableOnlyForPlus && P(), X && n.isAvailableOnlyForPlus && H.open());
                            return;
                        }
                        if (q) return void P();
                        let t = !K && (2 === e.detail || (1 === e.detail && n.hasTrackLink && !D.isOpened));
                        return Q && !t
                            ? void H.open()
                            : ((0, d.P)(e, A().ripple), K)
                              ? void er()
                              : 2 === e.detail
                                ? void en()
                                : void (1 === e.detail && n.hasTrackLink && !D.isOpened && (ee(), Q && H.open()));
                    }),
                    eo = null == k ? void 0 : k({ onPlayButtonClick: er, isPlaying: E, isCurrent: N, isLoading: G, playButtonIconSize: R });
                return (0, a.jsxs)(h.C, {
                    ref: z,
                    'aria-label': F,
                    // for PulseSync: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': n.id,
                    // for PulseSync: END publish the track ID on the native track DOM element for addons
                    onClick: es,
                    className: (0, r.$)(A().root, { [A().root_disabled]: !n.isAvailableForInteraction, [A().root_current]: N && K }, i),
                    ...O,
                    children: [T, eo, C, f],
                });
            });
        },
        57448: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => n });
            var a = i(4086),
                r = i(41928);
            let n = () => {
                let e = (0, r.N)(),
                    t = e.get(a.$I),
                    i = e.get(a.EN),
                    n = e.get(a.N1),
                    s = e.get(a._1),
                    o = e.get(a.V3),
                    l = e.get(a.Lb),
                    c = e.get(a.wK),
                    d = e.get(a.tz),
                    u = e.get(a.$8),
                    m = e.get(a.Oo),
                    _ = e.get(a.X4),
                    v = e.get(a.O9),
                    p = e.get(a.E),
                    g = e.get(a.wH),
                    h = e.get(a.ok),
                    x = e.get(a.X8),
                    b = e.get(a.yq),
                    y = e.get(a.NN),
                    C = e.get(a.qN),
                    A = e.get(a.ro),
                    T = e.get(a.nM),
                    f = e.get(a.Ut),
                    k = e.get(a.K1),
                    I = e.get(a.eu),
                    E = e.get(a.SD),
                    N = e.get(a.aE),
                    S = e.get(a.ki),
                    L = e.get(a.c9),
                    j = e.get(a.en),
                    R = e.get(a.jQ),
                    w = e.get(a.cZ),
                    O = e.get(a.Zl),
                    M = e.get(a.CN),
                    P = e.get(a.P1),
                    B = e.get(a.zj),
                    D = e.get(a.re),
                    K = e.get(a.JM),
                    U = e.get(a.Lk),
                    V = e.get(a.$$),
                    H = e.get(a.sv),
                    z = e.get(a.gd),
                    W = e.get(a.Ez),
                    Y = e.get(a.u2),
                    F = e.get(a.TD),
                    G = e.get(a.dh),
                    $ = e.get(a.LC),
                    q = e.get(a.PL),
                    X = e.get(a.DT);
                return {
                    accountResource: t,
                    afterTrackResource: i,
                    disclaimersResource: n,
                    usersResource: s,
                    landingResource: o,
                    landing3Resource: l,
                    landingBlocksResource: c,
                    albumResource: d,
                    libraryResource: u,
                    tracksResource: m,
                    topResource: _,
                    artistsResource: v,
                    slidesResource: p,
                    redAlertResource: g,
                    rotorResource: h,
                    waveResource: x,
                    searchResource: b,
                    searchPlaylistResource: y,
                    playlistResource: C,
                    playlistsResource: A,
                    pinResource: T,
                    metatagsResource: f,
                    tagResource: k,
                    feedResource: I,
                    wizard3Resource: E,
                    pinsResource: N,
                    musicHistoryResource: S,
                    dynamicPagesResource: L,
                    chartResource: j,
                    clipsResource: R,
                    lyricViewsResource: w,
                    nonMusicResource: O,
                    donationResource: M,
                    loaderResource: P,
                    lumenResource: B,
                    prefixlessResource: D,
                    streamsResource: K,
                    filtersResource: U,
                    ugcResource: V,
                    collectionResource: H,
                    adsResource: z,
                    personalResource: W,
                    familyResource: Y,
                    childrenLandingResource: F,
                    promoResource: G,
                    telemetryResource: $,
                    labelsResource: q,
                    concertsResource: X,
                    wordsResource: e.get(a.dA),
                    wheelResource: e.get(a.$Y),
                };
            };
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => v });
            var a = i(53548),
                r = i(80822),
                n = i(78299),
                s = i(97342),
                o = i(98708),
                l = i(64179),
                c = i(21646),
                d = i(58779),
                u = i(98427);
            let m = {
                    [u.b.HOME]: r.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: r.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: r.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: r.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: r.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: r.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: r.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: r.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: r.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: r.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: r.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: r.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: r.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: r.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: r.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: r.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: r.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: r.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: r.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: r.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: r.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: r.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                _ = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                v = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, o.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, l.g)(),
                        { screen: d, block: u, object: v, tab: p } = (0, c.j)(),
                        g = null == d ? void 0 : d.pageIdForFrom,
                        h = null == d ? void 0 : d.pageId,
                        { tabId: x, tabPos: b, isTabSelectedByDefault: y } = null != p ? p : {},
                        { blockId: C, blockType: A, blockPosX: T, blockPosY: f, objectsCount: k } = null != u ? u : {},
                        { objectType: I, objectId: E, objectPosX: N, objectPosY: S } = null != v ? v : {},
                        L = null == d ? void 0 : d.skeletonId;
                    return (0, a.useCallback)(
                        (e, a) => {
                            if (t && void 0 !== i && g)
                                if (_.some((e) => e === g)) {
                                    if (void 0 === A || void 0 === C || void 0 === I || void 0 === E) return;
                                    let e = m[g];
                                    if (!e) return;
                                    let a = {
                                        hash: i,
                                        pageId: e,
                                        tabId: x,
                                        tabPos: b,
                                        entityType: A,
                                        entityId: C,
                                        entityPosX: T,
                                        entityPosY: f,
                                        isTabSelectedByDefault: y,
                                        objectsCount: k,
                                        objectType: I,
                                        objectId: E,
                                        objectPosX: N,
                                        objectPosY: S,
                                        from: e,
                                        to: r.AppScreen.TrailerScreen,
                                    };
                                    if ((L && (a.skeletonId = L), Object.values(a).some((e) => void 0 === e))) return;
                                    (0, n.QS)(t, a);
                                } else {
                                    if (!h) return;
                                    let n = { hash: i, pageId: h, mainObjectType: e, mainObjectId: a, from: h, to: r.AppScreen.TrailerScreen };
                                    if (Object.values(n).some((e) => void 0 === e)) return;
                                    (0, s.Mu)(t, n);
                                }
                        },
                        [C, T, f, A, i, y, t, E, N, S, I, k, g, h, L, x, b],
                    );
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
        59265: (e) => {
            e.exports = {
                controls: 'MultivibeContextMenu_controls__YNvPC',
                controls_renaming: 'MultivibeContextMenu_controls_renaming__ojUjw',
                contextMenu: 'MultivibeContextMenu_contextMenu__F1lu5',
                contextMenu_hidden: 'MultivibeContextMenu_contextMenu_hidden__01LaD',
                contextMenuButton: 'MultivibeContextMenu_contextMenuButton__7_r0x',
                collection: 'MultivibeContextMenu_collection__7dnDT',
                description: 'MultivibeContextMenu_description__v_EaQ',
                divider: 'MultivibeContextMenu_divider__84xJC',
                loader: 'MultivibeContextMenu_loader__iTBIV',
                renameInput: 'MultivibeContextMenu_renameInput___vU4d',
            };
        },
        59378: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => c });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(34970),
                l = i.n(o);
            let c = (0, n.PA)((e) => {
                let {
                        className: t,
                        text: i = '',
                        maxTextLength: n,
                        minTextLength: o,
                        variant: c = 'input',
                        shouldFinishOnKeyPress: d = !1,
                        placeholder: u,
                        onChangeFinish: m,
                        withOutline: _ = !1,
                        readOnly: v = !1,
                        'aria-label': p,
                        'data-test-id': g,
                    } = e,
                    [h, x] = (0, s.useState)(i),
                    b = (0, s.useRef)(!1),
                    y = (0, s.useRef)(null),
                    C = (0, s.useCallback)((e) => {
                        x(e.target.value);
                    }, []),
                    A = (0, s.useCallback)(
                        (e) => {
                            if (d && ['Enter', 'Escape'].includes(e.key)) {
                                var t;
                                ('Escape' === e.key && (b.current = !0), null == (t = e.currentTarget) || t.blur());
                            }
                        },
                        [d],
                    ),
                    T = (0, s.useCallback)(() => {
                        let e = h.trim();
                        b.current || (o && e.length < o) ? ((b.current = !1), null == m || m(i)) : null == m || m(e);
                    }, [h, b, o, m, i]);
                ((0, s.useEffect)(() => {
                    y.current && ((y.current.selectionStart = y.current.value.length), (y.current.selectionEnd = y.current.value.length));
                }, []),
                    (0, s.useLayoutEffect)(() => {
                        let e = y.current;
                        if (e) {
                            e.style.height = '0px';
                            let t = e.scrollHeight;
                            e.style.height = ''.concat(t, 'px');
                        }
                    }, [y, h]));
                let f = (0, s.useMemo)(() => ('textarea' === c ? (e) => (0, a.jsx)('textarea', { ref: y, rows: 6, ...e }) : (e) => (0, a.jsx)('input', { ...e })), [c]);
                return (0, a.jsx)(f, {
                    className: (0, r.$)(l().root, t, { [l().root_textarea]: 'textarea' === c, [l().root_outline]: _ }),
                    type: 'text',
                    value: h,
                    readOnly: v,
                    maxLength: n,
                    onBlur: T,
                    onChange: C,
                    onKeyDown: A,
                    placeholder: u,
                    'aria-label': p,
                    autoFocus: !0,
                    'data-test-id': g,
                });
            });
        },
        60208: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => n });
            var a = i(4086),
                r = i(41928);
            let n = () => (0, r.N)().get(a.SX);
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => s });
            var a = i(88800);
            i(30282);
            var r = i(11006),
                n = i.n(r);
            let s = (e) => {
                let { children: t } = e;
                return (0, a.jsx)('footer', { className: n().empty });
            };
        },
        62270: (e) => {
            e.exports = {
                buttonArrow: 'EntityCard_buttonArrow__ussa7',
                titleLink: 'EntityCard_titleLink__3ucPa',
                titleText: 'EntityCard_titleText___EU9t',
                root: 'EntityCard_root__HNsWx',
                root_disabled: 'EntityCard_root_disabled__qdBaH',
                ripple: 'EntityCard_ripple__iMHNo',
                playButtonCell: 'EntityCard_playButtonCell__AYoR5',
                controlsBarCell: 'EntityCard_controlsBarCell__GpbEX',
                text: 'EntityCard_text__hChwj',
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => r });
            var a = i(97956);
            let r = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: r, userRegion: n } = e;
                return 'ru' === n && t(a.z.WebNextFooterDisclaimer, 'on') ? i() : r();
            };
        },
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => o });
            var a = i(4086),
                r = i(41928),
                n = i(44084);
            let s = new WeakMap(),
                o = () =>
                    ((e) => {
                        if (e instanceof n.r) return e;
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
                    })((0, r.N)().get(a.Zf));
        },
        65600: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => d });
            var a = i(88800),
                r = i(1952),
                n = i(98644),
                s = i(42123),
                o = i(93015),
                l = i(97766),
                c = i.n(l);
            let d = (e) => {
                let { isActive: t } = e,
                    i = (0, a.jsxs)('div', {
                        className: c().trackListShimmers,
                        children: [
                            (0, a.jsx)(o.D, { isActive: t, variant: n.X.PLAYLIST }),
                            (0, a.jsx)(o.D, { isActive: t, variant: n.X.PLAYLIST }),
                            (0, a.jsx)(o.D, { isActive: t, variant: n.X.PLAYLIST }),
                        ],
                    });
                return (0, a.jsxs)('div', {
                    className: c().shimmersContainer,
                    children: [
                        (0, a.jsx)(r.W, { isActive: t, className: c().dateShimmer }),
                        (0, a.jsx)(r.W, { isActive: t, className: c().contextNameShimmer }),
                        (0, a.jsx)(s.M, { withDescription: !0, className: c().contextHeaderShimmer }),
                        i,
                        (0, a.jsx)(r.W, { isActive: t, className: c().contextNameShimmer }),
                        (0, a.jsx)(s.M, { coverRadius: 'round', className: c().contextHeaderShimmer }),
                        i,
                    ],
                });
            };
        },
        67453: (e) => {
            e.exports = { root_liked: 'VibeContextMenuContent_root_liked__chhN6' };
        },
        67841: (e) => {
            e.exports = { date: 'MusicHistoryTab_date__Fjy3P', content: 'MusicHistoryTab_content__Jt15j' };
        },
        69704: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => r, W: () => n });
            var a = i(53548);
            let r = (0, a.createContext)({ theme: null, setTheme: () => {} }),
                n = () => (0, a.useContext)(r);
        },
        70003: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => n });
            var a = i(40753),
                r = i(53548);
            let n = (e) => {
                let { createStore: t, getPendingPatchBatches: i, patchesUpdatedEventName: n } = e,
                    s = (0, r.useRef)([]),
                    [o] = (0, r.useState)(() => {
                        let e = t();
                        for (let t of i()) (0, a.X6)(e, t);
                        return e;
                    });
                return (
                    (0, r.useLayoutEffect)(() => {
                        let e = () => {
                            for (let e of i()) (0, a.X6)(o, e);
                        };
                        return (e(), window.addEventListener(n, e), () => window.removeEventListener(n, e));
                    }, [i, n, o]),
                    { store: o, patchesRef: s }
                );
            };
        },
        70134: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => O });
            var a = i(88800),
                r = i(84961),
                n = i(74648),
                s = i(17392),
                o = i(19696),
                l = i(42551),
                c = i(72288),
                d = i(43966),
                u = i(53548),
                m = i(50987),
                _ = i(33580),
                v = i(80822),
                p = i(46640),
                g = i(39499),
                h = i(18755),
                x = i(4086),
                b = i(41928),
                y = i(65523),
                C = i(29595),
                A = i(74965),
                T = i(57448),
                f = i(72131),
                k = i(202),
                I = i(66943),
                E = i(24767),
                N = i(59304),
                S = i(51105),
                L = i.n(S);
            let j = (e) => {
                let { closeToast: t } = e;
                return (0, a.jsx)(N.$, {
                    closeToast: t,
                    cover: (0, a.jsx)(o.t, { className: L().icon, size: 'xs', variant: 'chain' }),
                    coverRadius: 's',
                    message: (0, a.jsx)(E.t, {
                        className: L().message,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        children: (0, a.jsx)(n.A, { id: 'shared-vibe.link-successfully-copied', values: { b: (e) => (0, a.jsx)('b', { children: e }) } }),
                    }),
                });
            };
            var R = i(7665),
                w = i.n(R);
            let O = (0, r.PA)((e) => {
                let { vibe: t, className: i, iconClassName: r } = e,
                    { sharedVibe: E } = (0, c.g)(),
                    { shareVibe: N } = ((e) => {
                        let { vibe: t } = e,
                            { user: i, paywall: r, slam: n } = (0, c.g)(),
                            { waveResource: s } = (0, T.f)(),
                            { notify: o } = (0, A.l)(),
                            { formatMessage: l } = (0, m.A)(),
                            d = (0, y.U)(),
                            E = (0, b.N)().get(x.V4),
                            N = (0, f._)(E.webHost),
                            S = (0, u.useRef)(!1),
                            L = (0, p.D)(),
                            R = (0, h.c)((e) => {
                                (e && d.error(new g.t('Failed to share a vibe', { cause: e })),
                                    o((0, a.jsx)(I.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: C.u.ERROR }));
                            }),
                            { startClipboardWrite: w } = (0, k.$)({
                                format: (e) => (0, _.no)('/myvibe/:shareId', { params: { shareId: e }, options: { host: 'https://'.concat(N) } }).href,
                                onSuccess: () => {
                                    o((0, a.jsx)(j, {}), { containerId: C.u.INFO });
                                },
                                onError: R,
                            });
                        return {
                            shareVibe: (0, h.c)(async () => {
                                let e;
                                if (!S.current) {
                                    if (!i.isAuthorized)
                                        return void o((0, a.jsx)(I.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: C.u.ERROR });
                                    if (!i.hasPlus) return void r.openModal();
                                    if (n.networkStatus.isOffline || n.isOfflineModeEnabled) return void R();
                                    ((S.current = !0), L({ actionType: v.ActionType.Share, userInteractionType: v.UserInteractionType.Tap }));
                                    try {
                                        e = w();
                                        let { shareId: i } = await s.createShare({ seeds: [...t.seeds] });
                                        await e.copy(i);
                                    } catch (t) {
                                        (null == e || e.cancel(), R(t));
                                    } finally {
                                        S.current = !1;
                                    }
                                }
                            }),
                        };
                    })({ vibe: t });
                return t.isShareEnabled
                    ? (0, a.jsxs)(l.Dr, {
                          className: i,
                          icon: (0, a.jsx)(o.t, { className: r, variant: 'share', size: 'xxs' }),
                          onClick: N,
                          'data-test-id': s.S7.CONTEXT_MENU_SHARE_BUTTON,
                          children: [(0, a.jsx)(n.A, { id: 'interface-actions.share' }), E.isNdaLabelEnabled && (0, a.jsx)(d.g, { className: w().ndaLabel, size: 's' })],
                      })
                    : null;
            });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        72130: (e) => {
            e.exports = { root: 'TabCarousel_root__8DoRy' };
        },
        72713: (e) => {
            e.exports = { trackShimmer: 'MusicHistoryTrack_trackShimmer__yxcx9' };
        },
        73245: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => n });
            var a = i(40753),
                r = i(12906);
            let n = (e) => {
                var t, i;
                let { playlist: n, generatedPlaylistType: s, likesCount: o, trailer: l, tracksCount: c } = e;
                return (0, a.wg)({
                    isAvailable: null == (i = n.available) || i,
                    uuid: n.playlistUuid,
                    title: n.title,
                    uid: n.uid,
                    kind: n.kind,
                    coverUri: null == (t = n.cover) ? void 0 : t.uri,
                    generatedPlaylistType: s,
                    likesCount: o,
                    tracksCount: c,
                    trailer: (0, r.m)(l),
                });
            };
        },
        73805: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => O });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(80822),
                c = i(17392),
                d = i(18755),
                u = i(19696),
                m = i(24792),
                _ = i(24767),
                v = i(42174),
                p = i(31006);
            let g = (e) => {
                let { className: t, variant: i = 'text', onClick: r, iconClassName: n, iconSize: l, size: d = 's', ariaLabel: m } = e,
                    { formatMessage: _ } = (0, o.A)(),
                    v = null != m ? m : _({ id: 'play-queue.delete-from-queue' }),
                    g = (0, s.useCallback)(
                        (e) => {
                            (null == r || r(), e.stopPropagation());
                        },
                        [r],
                    );
                return (0, a.jsx)(p.t, {
                    className: t,
                    withRipple: !1,
                    variant: i,
                    size: d,
                    radius: 'round',
                    'aria-label': v,
                    onClick: g,
                    icon: (0, a.jsx)(u.t, { size: l, className: n, variant: 'bucket' }),
                    'data-test-id': c.OA.track.REMOVE_BUTTON,
                });
            };
            var h = i(5407),
                x = i(57934),
                b = i(55693),
                y = i(72288),
                C = i(49738),
                A = i(56446),
                T = i(64546),
                f = i(29831),
                k = i(30123),
                I = i(54965),
                E = i(11534),
                N = i(82092),
                S = i.n(N),
                L = i(79262),
                j = i(41867),
                R = i.n(j);
            let w = (0, n.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: i } = (0, o.A)();
                    return t.isDownloaded
                        ? (0, a.jsx)(u.t, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': i({ id: 'offline.track-downloaded' }),
                              'data-test-id': c.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, a.jsx)(L.A, { value: t.downloadingProgress, size: 16, className: R().downloadingProgress, progressBarClassName: R().progress })
                          : null;
                }),
                O = (0, n.PA)((e) => {
                    var t;
                    let {
                            className: i,
                            track: n,
                            withLightning: p,
                            ignoreDislikedStyles: N,
                            onLikeClick: L,
                            onContextMenuLike: j,
                            onContextMenuDislike: R,
                            utmLink: O,
                            withSecondaryColor: M,
                            handleRemove: P,
                            withTrailer: B = !0,
                            likeIconSize: D = 'xxs',
                            removeButtonAriaLabel: K,
                            hideControls: U,
                        } = e,
                        { user: V, trailer: H } = (0, y.g)(),
                        { formatMessage: z } = (0, o.A)(),
                        { sendLikeSearchFeedback: W } = (0, b.z)(),
                        [Y, F] = (0, s.useState)(!1),
                        [G, $] = (0, s.useState)(!1),
                        q = (0, h.P)(),
                        X = (0, v.K)(n),
                        {
                            duration: Q,
                            lightning: J,
                            ugc: Z,
                        } = ((e, t, i) => {
                            var a;
                            let { withLightning: r, isUGC: n } = t,
                                s = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / k.k7);
                                              return (0, I.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== s ? { text: s, ariaLabel: (0, f.j)(Math.round((null != (a = e.durationMs) ? a : 0) / 1e3), i) } : null,
                                lightning: r ? { label: i({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: n ? { label: i({ id: 'ugc.track-description' }) } : null,
                            };
                        })(n, { withLightning: p, isUGC: n.isUGC }, z),
                        ee = (0, x.F)(),
                        et = V.hasPlus,
                        ei = !n.isRemoved && n.isAvailableForInteraction && !U,
                        ea = (0, d.c)(async () => {
                            (Y || n.isLiked || (F(!0), null == W || W()), await X(), null == L || L(n.isLiked));
                        }),
                        er = (0, d.c)((e) => {
                            e.stopPropagation();
                        }),
                        en = (0, d.c)((e) => {
                            if ((e.stopPropagation(), q())) return void e.preventDefault();
                            (H.openTrackTrailer(n.id), ee(l.DomainObjectType.Track, n.id));
                        }),
                        es = (0, s.useMemo)(() => {
                            if (ei)
                                return (0, a.jsx)('div', {
                                    onClick: er,
                                    children: (0, a.jsx)(E._, {
                                        track: n,
                                        open: G,
                                        onOpenChange: $,
                                        placement: 'bottom',
                                        icon: (0, a.jsx)(u.t, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: O,
                                        className: (0, r.$)(S().contextMenu, { [S().contextMenu_visible]: G }),
                                        handleRemove: P,
                                        withTrailer: B,
                                        onLikeAccepted: j,
                                        onDislikeAccepted: R,
                                        'data-test-id': c.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [er, P, G, ei, B, n, O, j, R]);
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(S().root, S().controls, i, {
                            [S().controls_dislikedControls]: n.isDisliked,
                            [S().controls_dislikedColors]: n.isDisliked && !N,
                            [S().controls_disabled]: !n.isAvailableForInteraction,
                            [S().root_withSecondaryColor]: M,
                        }),
                        children: [
                            J && (0, a.jsx)(u.t, { 'aria-label': J.label, size: 'xxs', className: S().lightning, variant: 'lightning' }),
                            Z &&
                                (0, a.jsxs)(m.m, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, a.jsx)(u.t, {
                                            'aria-label': Z.label,
                                            size: 'xxs',
                                            className: S().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': c.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, a.jsx)(m.Z, { children: Z.label }),
                                    ],
                                }),
                            et && (0, a.jsx)('div', { className: (0, r.$)(S().item, S().downloadIcon), children: (0, a.jsx)(w, { track: n }) }),
                            P && !U && (0, a.jsx)(g, { size: 'xs', iconSize: 'xxs', className: (0, r.$)(S().item, S().removeButton), onClick: P, ariaLabel: K }),
                            ei &&
                                (0, a.jsx)(T.WithOffline, {
                                    fallback: (0, a.jsx)(C.c, {
                                        size: 'xs',
                                        iconSize: D,
                                        className: (0, r.$)(S().item, S().likeIcon),
                                        isLiked: n.isLiked,
                                        onClick: ea,
                                        disabled: !V.isAuthorized,
                                    }),
                                }),
                            (null == (t = n.trailer) ? void 0 : t.isAvailable) &&
                                n.isAvailableForInteraction &&
                                (0, a.jsx)(T.WithOffline, {
                                    fallback: (0, a.jsx)(A.k, {
                                        className: (0, r.$)(S().item, S().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: en,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, a.jsxs)('div', {
                                className: (0, r.$)(S().item, S().contextMenuWrapper),
                                children: [
                                    null !== Q &&
                                        (0, a.jsx)(_.t, {
                                            variant: 'span',
                                            className: (0, r.$)(S().duration, { [S().duration_hidden]: G && ei }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': Q.ariaLabel,
                                            role: 'text',
                                            'data-test-id': c.Kq.track.TRACK_DURATION,
                                            children: (0, a.jsx)('span', { 'aria-hidden': 'true', children: Q.text }),
                                        }),
                                    es,
                                ],
                            }),
                        ],
                    });
                });
        },
        74773: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => a });
            var a = (function (e) {
                return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), e);
            })({});
        },
        76099: (e, t, i) => {
            'use strict';
            i.d(t, { wI: () => b, zr: () => h, nR: () => x });
            var a = i(88800),
                r = i(65724),
                n = i(53548),
                s = i(17392),
                o = i(85491),
                l = i(1952),
                c = i(8273),
                d = i(16740),
                u = i.n(d);
            let m = (e) => {
                    let { isActive: t } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(u().root, u().root_withCovers),
                        children: [
                            (0, a.jsx)(c.E, { width: 36 }),
                            (0, a.jsxs)('div', {
                                className: u().lines,
                                children: [
                                    (0, a.jsx)(l.W, { isActive: t, width: 98, className: u().title }),
                                    (0, a.jsx)(l.W, { isActive: t, width: 85, className: u().subtitle }),
                                ],
                            }),
                        ],
                    });
                },
                _ = (e) => {
                    let { isActive: t, className: i } = e;
                    return (0, a.jsx)('div', { className: (0, r.$)(u().root, i), children: (0, a.jsx)(l.W, { isActive: t, width: 78, className: u().tab }) });
                };
            var v = i(72130),
                p = i.n(v);
            let g = (e) => {
                    let { isShimmerVisible: t, value: i, shimmer: n, children: s, onTabChange: l, className: c, elementId: d, forwardRef: u, ...m } = e;
                    return t && n ? n : (0, a.jsx)(o.tU, { className: (0, r.$)(p().root, c), value: i, elementId: d, onTabChange: l, ref: u, ...m, children: s });
                },
                h = (e) => {
                    let { isActive: t, className: i, shimmerClassName: n, count: s = 2 } = e;
                    return (0, a.jsx)('div', {
                        className: (0, r.$)(p().root, i),
                        children: Array.from({ length: s }, (e, i) => (0, a.jsx)(_, { isActive: t, className: n }, i)),
                    });
                },
                x = (e) => {
                    let { className: t, isActive: i, count: n = 2 } = e;
                    return (0, a.jsx)('div', { className: (0, r.$)(p().root, t), children: Array.from({ length: n }, (e, t) => (0, a.jsx)(m, { isActive: i }, t)) });
                },
                b = (0, n.forwardRef)((e, t) => {
                    let { ...i } = e;
                    return (0, a.jsx)(g, { forwardRef: t, ...i, 'data-test-id': s.S7.TAB_CAROUSEL });
                });
        },
        76168: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => s });
            var a = i(18755),
                r = i(72288),
                n = i(14912);
            let s = () => {
                let { location: e } = (0, r.g)(),
                    t = (0, n.X)();
                return (0, a.c)((i) => {
                    let a = new URL(window.location.href);
                    i.forEach((e) => a.searchParams.delete(e));
                    let r = a.toString();
                    (t(r), e.setHref(r), e.setSearchParams(a.searchParams.toString()));
                });
            };
        },
        76816: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => _ });
            var a = i(88800),
                r = i(65724),
                n = i(50987),
                s = i(17392),
                o = i(65840),
                l = i(19696),
                c = i(24767),
                d = i(90224),
                u = i(34250),
                m = i.n(u);
            let _ = (e) => {
                let {
                        isDisliked: t,
                        isDisabled: i,
                        description: u,
                        getDescriptionTexts: _,
                        explicitMarkVariant: v,
                        className: p,
                        version: g,
                        title: h,
                        artistsComponent: x,
                        likesCount: b,
                        isLiked: y,
                        releaseYear: C,
                        titleLineClamp: A = 1,
                    } = e,
                    { formatMessage: T, formatNumber: f } = (0, n.A)(),
                    k = (0, o.L)(() => {
                        let e = null == x ? void 0 : x((0, r.$)(m().text, m().artistLink), (0, r.$)(m().text, m().artistCaption));
                        if (!e && !b) return;
                        let t = (0, a.jsx)(c.t, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                        return (0, a.jsxs)('div', {
                            className: m().subtitle,
                            'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_SUBTITLE,
                            children: [
                                'number' == typeof b &&
                                    b > 0 &&
                                    (0, a.jsxs)('div', {
                                        className: m().likesCount,
                                        'aria-label': T({ id: 'entity-names.likes-counter' }, { counter: b }),
                                        'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT,
                                        children: [
                                            (0, a.jsx)(l.t, {
                                                className: m().icon,
                                                variant: y ? 'likedVariant' : 'likeVariant',
                                                size: 'xxs',
                                                'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_ICON,
                                            }),
                                            (0, a.jsx)(c.t, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                'aria-hidden': !0,
                                                'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_TEXT,
                                                children: f(b),
                                            }),
                                        ],
                                    }),
                                !!b && e && t,
                                e,
                                !!C && e && t,
                                (0, a.jsx)(c.t, { variant: 'span', size: 'm', weight: 'medium', children: C }),
                            ],
                        });
                    });
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(m().root, { [m().root_disabled]: i, [m().root_disliked]: t }, p),
                    'data-test-id': s.S7.ENTITY_CARD_ENTITY_META,
                    children: [
                        (0, a.jsxs)('div', {
                            className: m().titleContainer,
                            children: [
                                (0, a.jsxs)(c.t, {
                                    className: (0, r.$)(m().text, m().title, { [m().title_withVersion]: g }),
                                    size: 'm',
                                    variant: 'div',
                                    lineClamp: A,
                                    type: 'text',
                                    'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_TITLE,
                                    children: [
                                        h,
                                        g &&
                                            (0, a.jsx)(c.t, {
                                                className: (0, r.$)(m().text, m().version),
                                                size: 'm',
                                                variant: 'div',
                                                type: 'text',
                                                'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_VERSION,
                                                children: ' '.concat(g),
                                            }),
                                    ],
                                }),
                                v && (0, a.jsx)(d.N, { className: m().explicitMark, getDescriptionTexts: _, variant: v }),
                            ],
                        }),
                        u &&
                            (0, a.jsx)(c.t, {
                                className: (0, r.$)(m().text, m().description),
                                variant: 'span',
                                size: 'm',
                                weight: 'medium',
                                lineClamp: 1,
                                'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_DESCRIPTION,
                                children: u,
                            }),
                        k,
                    ],
                });
            };
        },
        78460: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => n });
            var a = i(40753),
                r = i(90544);
            let n = i(83176).Z.props({ artists: a.gK.maybe(a.gK.array(r.P)) });
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        81192: (e) => {
            e.exports = {
                control: 'CarouselWithArrows_control__3uyYB',
                list: 'CarouselWithArrows_list__2f6lz',
                buttons: 'CarouselWithArrows_buttons__fW_Dp',
                root: 'CarouselWithArrows_root__RreSk',
                root_arrowLeft_hidden: 'CarouselWithArrows_root_arrowLeft_hidden__WmoMn',
                root_arrowRight_hidden: 'CarouselWithArrows_root_arrowRight_hidden__sQTGA',
                root_arrow_hidden: 'CarouselWithArrows_root_arrow_hidden__sltkz',
                control_left: 'CarouselWithArrows_control_left__GrTcO',
                control_right: 'CarouselWithArrows_control_right__Si_BV',
                root_carouselBetweenArrows: 'CarouselWithArrows_root_carouselBetweenArrows___aN_d',
                wrapper: 'CarouselWithArrows_wrapper__Kezgl',
                carousel: 'CarouselWithArrows_carousel__gm5sM',
                important: 'CarouselWithArrows_important__ZFlvq',
            };
        },
        82007: (e) => {
            e.exports = {
                root: 'MusicHistoryPage_root__FYB2m',
                scroll: 'MusicHistoryPage_scroll__ykpDX',
                scrollContainer: 'MusicHistoryPage_scrollContainer__eemvg',
                headerContainer: 'MusicHistoryPage_headerContainer__QG0L3',
                header: 'MusicHistoryPage_header__dzEvD',
                content: 'MusicHistoryPage_content__j4evw',
                footer: 'MusicHistoryPage_footer__Vu7aC',
                empty: 'MusicHistoryPage_empty__fQRHA',
                carousel: 'MusicHistoryPage_carousel__jcl8l',
                tabs: 'MusicHistoryPage_tabs__v_5Zg',
                tab: 'MusicHistoryPage_tab__WDE1e',
                tab_selected: 'MusicHistoryPage_tab_selected__nmn8P',
                date: 'MusicHistoryPage_date__OV6rR',
                error: 'MusicHistoryPage_error__9f_8i',
                important: 'MusicHistoryPage_important__qNFO8',
            };
        },
        82039: (e) => {
            e.exports = { root: 'QueryToVibeSimple_root__fOVFG' };
        },
        82092: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'CommonControlsBar_root__N8b0F',
                root_withSecondaryColor: 'CommonControlsBar_root_withSecondaryColor__4Y1P_',
                item: 'CommonControlsBar_item__qGErG',
                contextMenu: 'CommonControlsBar_contextMenu__EAq_c',
                contextMenu_visible: 'CommonControlsBar_contextMenu_visible__M0ry0',
                contextMenuWrapper: 'CommonControlsBar_contextMenuWrapper__XjkaL',
                lightning: 'CommonControlsBar_lightning__o7wrY',
                ugcIcon: 'CommonControlsBar_ugcIcon__OV0Cl',
                lightning_withOffset: 'CommonControlsBar_lightning_withOffset__LGvUS',
                duration: 'CommonControlsBar_duration__un38A',
                duration_hidden: 'CommonControlsBar_duration_hidden__noQ4S',
                alwaysVisibleDuration: 'CommonControlsBar_alwaysVisibleDuration__3V6gl',
                controls: 'CommonControlsBar_controls__QrogT',
                trailerIcon: 'CommonControlsBar_trailerIcon__ZHSBo',
                removeButton: 'CommonControlsBar_removeButton__35xHY',
                controls_disabled: 'CommonControlsBar_controls_disabled__0RmLo',
                explicitMark: 'CommonControlsBar_explicitMark__3I_Op',
                controls_dislikedControls: 'CommonControlsBar_controls_dislikedControls__mMjKC',
                likeIcon: 'CommonControlsBar_likeIcon__YqgZY',
                controls_dislikedColors: 'CommonControlsBar_controls_dislikedColors__h5lev',
                downloadIcon: 'CommonControlsBar_downloadIcon__2mM6m',
                popover: 'CommonControlsBar_popover__6bmNd',
            };
        },
        83176: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => n });
            var a = i(40753);
            let r = a.gK.model('TrackIdModel', { id: a.gK.union(a.gK.string, a.gK.number), albumId: a.gK.maybe(a.gK.number), timestamp: a.gK.maybe(a.gK.string) }),
                n = i(39339)
                    .$.props({ tracks: a.gK.maybe(a.gK.array(r)) })
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        83559: (e) => {
            e.exports = {
                root: 'HorizontalVibeControls_root__S1iQK',
                controls: 'HorizontalVibeControls_controls__AYIDP',
                bottom: 'HorizontalVibeControls_bottom__R4Elh',
                like: 'HorizontalVibeControls_like__ty4og',
                likeButton: 'HorizontalVibeControls_likeButton__77s_p',
                menu: 'HorizontalVibeControls_menu__83kQh',
                contextMenu: 'HorizontalVibeControls_contextMenu__rXU6_',
                contextMenuButton: 'HorizontalVibeControls_contextMenuButton__vX_59',
            };
        },
        83772: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 8824)), Promise.resolve().then(i.bind(i, 50811)), Promise.resolve().then(i.bind(i, 20562)));
        },
        85925: (e) => {
            e.exports = {
                root: 'VibeSmallView_root__6IYFM',
                root_radius_xs: 'VibeSmallView_root_radius_xs__hrEG3',
                root_radius_round: 'VibeSmallView_root_radius_round__t4uAR',
                root_withShadow: 'VibeSmallView_root_withShadow__HU7NP',
            };
        },
        87366: (e, t, i) => {
            'use strict';
            i.d(t, { o: () => p });
            var a = i(88800),
                r = i(65724),
                n = i(53548),
                s = i(17392),
                o = i(1952),
                l = i(85491),
                c = i(97674),
                d = i(24767),
                u = i(81877),
                m = i(8273),
                _ = i(58014),
                v = i.n(_);
            let p = (e) => {
                let {
                        className: t,
                        value: i,
                        title: _,
                        subtitle: p,
                        covers: g,
                        titleClassName: h,
                        withCovers: x,
                        withHeading: b,
                        withSubtitle: y,
                        isShimmerVisible: C,
                        ...A
                    } = e,
                    T = (0, n.useMemo)(
                        () =>
                            b
                                ? (0, a.jsx)(c.t, { className: (0, r.$)(v().title, h), variant: 'div', size: 'xs', weight: 'bold', lineClamp: 1, children: _ })
                                : (0, a.jsx)(d.t, {
                                      className: (0, r.$)(v().title, h),
                                      variant: 'div',
                                      type: 'controls',
                                      size: 'm',
                                      weight: 'bold',
                                      lineClamp: 1,
                                      children: _,
                                  }),
                        [_, h, b],
                    ),
                    f = (0, n.useMemo)(
                        () =>
                            x && !g && C
                                ? (0, a.jsx)(m.E, { width: 36, count: 1 })
                                : g
                                  ? (0, a.jsx)('span', {
                                        className: v().covers,
                                        children: g.map((e, t) => (0, a.jsx)(u.B, { className: v().image, src: e, fit: 'cover', size: 50, withAvatarReplace: !0 }, t)),
                                    })
                                  : null,
                        [g, C, x],
                    ),
                    k = (0, n.useMemo)(
                        () =>
                            y && !p && C
                                ? (0, a.jsx)(o.W, { isActive: !0, width: 84, className: v().shimmerSubtitle })
                                : p
                                  ? (0, a.jsx)(d.t, { className: v().subtitle, variant: 'div', type: 'controls', size: 's', weight: 'medium', lineClamp: 1, children: p })
                                  : null,
                        [C, p, y],
                    );
                return (0, a.jsxs)(l.oz, {
                    value: i,
                    className: (0, r.$)(
                        v().root,
                        { [v().tab_size_s]: !y && x, [v().tab_size_m]: !y && !x, [v().tab_withCovers]: x, [v().tab_withMissingCovers]: x && !g },
                        t,
                    ),
                    'data-test-id': s.S7.TAB,
                    ...A,
                    children: [f, (0, a.jsxs)('span', { className: v().description, children: [T, k] })],
                });
            };
        },
        87762: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => n });
            var a = i(53548),
                r = i(52150);
            function n() {
                return (0, a.useContext)(r.H);
            }
        },
        89108: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => r, s: () => a });
            let a = 'yMusicStatePatchesUpdated',
                r = 'yMusicPageStatePatchesUpdated';
        },
        89544: (e) => {
            e.exports = {
                root: 'CarouselControls_root__E_hwc',
                control: 'CarouselControls_control__L8t4i',
                control_hidden: 'CarouselControls_control_hidden__pLrn6',
                control_withSecondaryColor: 'CarouselControls_control_withSecondaryColor__KqSEN',
            };
        },
        89718: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => m });
            var a = i(88800),
                r = i(84961),
                n = i(74648),
                s = i(17392),
                o = i(19696),
                l = i(42551),
                c = i(81038),
                d = i(72288),
                u = i(27817);
            let m = (0, r.PA)((e) => {
                let { vibe: t, isDisabled: i, onRenameClick: r, isRenamePending: m, onPinClick: _, onExitClick: v, isExitPending: p, className: g } = e,
                    {
                        settings: { isMobile: h },
                    } = (0, d.g)();
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        !i && !h && (0, a.jsx)(u.L, { className: g, onClick: _, isPinned: null == t ? void 0 : t.isPinned }),
                        !i &&
                            !h &&
                            (0, a.jsx)(l.Dr, {
                                className: g,
                                icon: (0, a.jsx)(o.t, { variant: 'edit', size: 'xxs' }),
                                onClick: r,
                                disabled: m,
                                spinner: m ? (0, a.jsx)(c.y, { size: 'xs' }) : void 0,
                                'data-test-id': s.OA.vibe.VIBE_ROOM_CONTEXT_MENU_RENAME_BUTTON,
                                children: (0, a.jsx)(n.A, { id: 'interface-actions.rename' }),
                            }),
                        (0, a.jsx)(l.Dr, {
                            className: g,
                            icon: (0, a.jsx)(o.t, { variant: 'bucket', size: 'xxs' }),
                            onClick: v,
                            disabled: p,
                            spinner: p ? (0, a.jsx)(c.y, { size: 'xs' }) : void 0,
                            'data-test-id': s.OA.vibe.VIBE_ROOM_CONTEXT_MENU_EXIT_BUTTON,
                            children: (0, a.jsx)(n.A, { id: 'interface-actions.delete-multivibe' }),
                        }),
                    ],
                });
            });
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => p });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(17392),
                c = i(19696),
                d = i(62837),
                u = i(72288),
                m = i(94398),
                _ = i(17332),
                v = i.n(_);
            let p = (0, n.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: n, containerClassName: _, variant: p,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: g = 'xxxs',
                    ...h
                } = e,
                    { formatMessage: x } = (0, o.A)(),
                    {
                        settings: { isMobile: b },
                    } = (0, u.g)(),
                    [y, C] = (0, s.useState)(null);
                (0, s.useEffect)(() => {
                    i && i().then(C);
                }, [i, n]);
                let {
                    iconVariant: A,
                    descriptionText: T,
                    isTooltipEnabled: f,
                    ariaLabel: k,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: a, isMobile: r } = e,
                        n = (null == a ? void 0 : a.join('\n')) || '';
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
                        descriptionText: n,
                        isTooltipEnabled: !!(null == a ? void 0 : a.length) && !r,
                        ariaLabel: n.length > 0 ? n : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: p, descriptionTexts: y, isMobile: b }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = p === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${g})`, height: `var(--ym-icon-size-${g})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, a.jsx)(m.k, {
                    description: T,
                    placement: 'bottom-start',
                    enabled: f,
                    children: (0, a.jsx)('span', {
                        className: _,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, a.jsxs)('svg', {
                                      className: (0, r.$)(v().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': k,
                                      style: iconStyle,
                                      ...h,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, a.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, a.jsx)('text', {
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
                                : (0, a.jsx)(c.t, {
                                      className: (0, r.$)(v().explicitMark, t),
                                      'aria-label': k,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : A,
                                      size: resolvedIcon ? resolvedIcon.size : g,
                                      style: iconStyle,
                                      ...h,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        90233: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => E });
            var a = i(88800),
                r = i(53548),
                n = i(80822),
                s = i(37848),
                o = i(94394),
                l = i(18755),
                c = i(65840),
                d = i(98427),
                u = i(72288),
                m = i(65724),
                _ = i(84961),
                v = i(17533),
                p = i(17392),
                g = i(85873),
                h = i(6900),
                x = i(8655),
                b = i(29126),
                y = i.n(b),
                C = i(50987),
                A = i(78126),
                T = i(31006),
                f = i(51611);
            let k = (e) => {
                    let { isPlayButtonVisible: t, onPlayClick: i } = e,
                        { formatMessage: r } = (0, C.A)(),
                        { language: n } = (0, f.h)();
                    return (
                        (0, A.u)(),
                        (0, a.jsxs)(a.Fragment, {
                            children: [
                                (0, a.jsx)('iframe', {
                                    referrerPolicy: 'no-referrer',
                                    sandbox: 'allow-forms allow-modals allow-popups allow-scripts allow-same-origin',
                                    className: y().iframe,
                                    src: ''.concat('https://lumen.yandex.ru/lumen/birth?utm_source=music&utm_medium=q2v', '&lang=').concat(n),
                                    'data-test-id': p.S7.AWAKE_LUMEN_MODAL_IFRAME,
                                }),
                                (0, a.jsx)(T.t, {
                                    className: (0, m.$)(y().playButton, t && y().playButtonVisible),
                                    radius: 'xxxl',
                                    size: 'default',
                                    variant: 'default',
                                    color: 'primary',
                                    onClick: i,
                                    'data-test-id': p.S7.AWAKE_LUMEN_MODAL_PLAY_BUTTON,
                                    children: r({ id: 'player-actions.listen' }),
                                }),
                            ],
                        })
                    );
                },
                I = (0, _.PA)((e) => {
                    let { open: t, onOpenChange: i, onPlayAfterAwake: s } = e,
                        {
                            lumen: o,
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        [d, _] = (0, r.useState)(!1),
                        b = (0, v.I)(),
                        C = (0, l.c)(async (e) => {
                            let t = o.isAwakened;
                            try {
                                e || (await o.getData(!0));
                            } finally {
                                (e ||
                                    t ||
                                    !o.isAwakened ||
                                    b({
                                        actionType: n.ActionType.LumenAwakened,
                                        userInteractionType: n.UserInteractionType.Tap,
                                        entityId: n.EntityTypes.Button,
                                        entityType: n.EntityTypes.Button,
                                    }),
                                    i(e));
                            }
                        }),
                        A = (0, l.c)(() => C(!1)),
                        T = (0, l.c)(() => {
                            (s(), C(!1));
                        });
                    return (
                        (0, r.useEffect)(() => {
                            if (!t) return void _(!1);
                            let e = window.setTimeout(() => _(!0), o.playButtonShowDelay);
                            return () => window.clearTimeout(e);
                        }, [t, o.playButtonShowDelay]),
                        (0, a.jsx)(g.a, {
                            open: t,
                            onOpenChange: C,
                            onClose: A,
                            placement: c ? 'default' : 'center',
                            size: 'fitContent',
                            overlayColor: 'full',
                            className: (0, m.$)(y().root, (0, h.J)(x.S.Dark)),
                            headerClassName: y().header,
                            contentClassName: y().content,
                            closeOnOutsidePress: !0,
                            closeButtonDataTestId: p.S7.AWAKE_LUMEN_MODAL_CLOSE_BUTTON,
                            escapeKey: !0,
                            'data-test-id': p.S7.AWAKE_LUMEN_MODAL,
                            children: (0, a.jsx)(k, { isPlayButtonVisible: d, onPlayClick: T }),
                        })
                    );
                }),
                E = () => {
                    let { lumen: e } = (0, u.g)(),
                        t = (0, r.useRef)(null),
                        [i, m] = (0, r.useState)(!1),
                        [_, v] = (0, r.useState)(0),
                        p = (0, l.c)((e) => {
                            ((t.current = e), i || (v((e) => e + 1), m(!0)));
                        }),
                        g = (0, l.c)(() => {
                            var e;
                            return null == (e = t.current) ? void 0 : e.call(t);
                        }),
                        h = (0, l.c)((e) => {
                            (e || (t.current = null), m(e));
                        });
                    return {
                        awakeLumenModal: (0, c.L)(() => {
                            if (e.isEnabled)
                                return (0, a.jsx)(
                                    s.a,
                                    {
                                        shouldTrackIncomingDeeplink: !1,
                                        mainObjectId: '',
                                        mainObjectType: n.DomainObjectType.Lumen,
                                        pageId: n.AppScreen.LumenAwakeningScreen,
                                        pageIdForFrom: d.b.LUMEN_AWAKENING_SCREEN,
                                        pageStyle: n.PageStyles.Sheet,
                                        pagePlacement: n.PagePlacements.Bottom,
                                        children: (0, a.jsx)(o.B, {
                                            objectId: '',
                                            objectType: n.DomainObjectType.Lumen,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, a.jsx)(I, { open: i, onOpenChange: h, onPlayAfterAwake: g }),
                                        }),
                                    },
                                    _,
                                );
                        }),
                        requestAwakeLumenModal: p,
                    };
                };
        },
        92966: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => p });
            var a = i(88800),
                r = i(50987),
                n = i(18755),
                s = i(87762),
                o = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(96706),
                m = i(53548),
                _ = i(19388),
                v = i(96295);
            let p = (e) => {
                let {
                        user: t,
                        paywall: i,
                        albumCPA: { isPlusCPAEnabled: p },
                    } = (0, c.g)(),
                    { formatMessage: g } = (0, r.A)(),
                    { notify: h } = (0, l.l)(),
                    x = (() => {
                        let { notify: e } = (0, l.l)(),
                            { fullscreenPlayer: t } = (0, c.g)(),
                            [i, s] = (0, m.useState)(!1),
                            { formatMessage: p } = (0, r.A)();
                        return (0, n.c)(async (r) => {
                            let { album: n, withLink: l = !0, withNotification: c = !0 } = r;
                            if (i) return;
                            let m = { ...(0, u.HO)(n), url: n.url, isLiked: !n.isLiked };
                            s(!0);
                            let g = await n.toggleLike();
                            if ((s(!1), !c)) return;
                            let h = t.isOpened;
                            g === _.f.OK
                                ? e((0, a.jsx)(v.T, { withLink: l, album: m }), { containerId: h ? o.u.FULLSCREEN_INFO : o.u.INFO })
                                : e((0, a.jsx)(d.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: h ? o.u.FULLSCREEN_ERROR : o.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: b } = (0, s.T)();
                return (0, n.c)(async () => {
                    if (e)
                        return p({ pageAlbumId: b, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void i.openModal()
                            : t.isAuthorized
                              ? x({ album: e })
                              : void h((0, a.jsx)(d.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                });
            };
        },
        93015: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => p });
            var a = i(88800),
                r = i(98644),
                n = i(65724),
                s = i(53548),
                o = i(50987),
                l = i(1952),
                c = i(13797),
                d = i.n(c);
            let u = (e) => {
                let { isActive: t, className: i } = e,
                    { formatMessage: r } = (0, o.A)(),
                    c = (0, s.useMemo)(() => r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.track' }) }), [r]);
                return (0, a.jsxs)('div', {
                    'aria-label': c,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, n.$)(d().root, i),
                    children: [
                        (0, a.jsxs)('div', {
                            className: d().infoContainer,
                            children: [
                                (0, a.jsx)('div', { className: d().coverContainer, children: (0, a.jsx)(l.W, { isActive: t, className: d().cover, radius: 'round' }) }),
                                (0, a.jsx)('div', { className: d().textContainer, children: (0, a.jsx)(l.W, { isActive: t, className: d().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, a.jsx)(l.W, { isActive: t, className: d().action, radius: 'l' }),
                    ],
                });
            };
            var m = i(26835),
                _ = i.n(m);
            let v = (e) => {
                    let { isActive: t, className: i } = e,
                        { formatMessage: r } = (0, o.A)(),
                        c = (0, s.useMemo)(() => r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.track' }) }), [r]);
                    return (0, a.jsxs)('div', {
                        'aria-label': c,
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        className: (0, n.$)(_().root, i),
                        children: [
                            (0, a.jsxs)('div', {
                                className: _().infoContainer,
                                children: [
                                    (0, a.jsx)(l.W, { isActive: t, className: _().cover, radius: 's' }),
                                    (0, a.jsx)('div', { className: _().textContainer, children: (0, a.jsx)(l.W, { isActive: t, className: _().title, radius: 'l' }) }),
                                ],
                            }),
                            (0, a.jsx)(l.W, { isActive: t, className: _().action, radius: 'l' }),
                        ],
                    });
                },
                p = (e) => {
                    let { isActive: t, variant: i, className: n } = e;
                    switch (i) {
                        case r.X.PLAYLIST:
                            return (0, a.jsx)(v, { isActive: t, className: n });
                        case r.X.ALBUM:
                            return (0, a.jsx)(u, { isActive: t, className: n });
                    }
                };
        },
        93512: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => r });
            var a = i(51231);
            let r = (e) => {
                var t;
                if (e) return { animationUri: e.animationUri, cover: (0, a.p)(e.cover), entityType: null == (t = e.entity) ? void 0 : t.type };
            };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => r, P: () => n });
            var a = i(53548);
            let r = (0, a.createContext)(null),
                n = () => (0, a.useContext)(r);
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => d });
            var a = i(88800),
                r = i(17392),
                n = i(24792),
                s = i(24767),
                o = i(37438),
                l = i.n(o);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: i, title: o, placement: d = 'top', children: u } = e;
                    return (0, a.jsxs)(n.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, a.jsx)(n.Z, {
                                className: l().root,
                                'data-test-id': r.S7.TOOLTIP_WITH_TITLE,
                                children: (0, a.jsxs)('div', {
                                    className: l().text,
                                    children: [
                                        o && (0, a.jsx)(s.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: o }),
                                        (0, a.jsx)(s.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: l().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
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
        95993: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => l });
            var a = i(53548),
                r = i(18755),
                n = i(58217),
                s = i(72288),
                o = i(85587);
            let l = (e) => {
                let { track: t, callback: i, disclaimerRejectHandler: l, trackModal: c, isCurrent: d = !1 } = e,
                    {
                        disclaimerModalState: u,
                        modals: { disclaimerModal: m },
                    } = (0, s.g)(),
                    _ = (0, n.l)({ entity: c && !c.isOpened ? null : t, entityType: o.n.TRACK, callback: i, onReject: l, preventDefaultWhenSafe: !1 }),
                    v = (0, r.c)(() => (null == c ? void 0 : c.onClose())),
                    p = m.isOpened && u.type === o.Z.REJECT && u.entityType === o.n.TRACK && u.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, a.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && (null == t ? void 0 : t.isLegalRejected) && p && v();
                    }, [null == c ? void 0 : c.isOpened, null == t ? void 0 : t.isLegalRejected, p, v]),
                    (0, a.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && _();
                    }, [_, null == c ? void 0 : c.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    (0, r.c)((e) => {
                        if (t && !t.isLegalRejected && t.isRestrictedByContentSettings && !d) {
                            (null == e || e.preventDefault(), u.setContentRestriction(t.restrictedContentMark), m.open());
                            return;
                        }
                        _(e);
                    })
                );
            };
        },
        96295: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var a = i(88800),
                r = i(84961),
                n = i(42729),
                s = i(5048);
            let o = (0, r.PA)((e) => {
                let { album: t, closeToast: i, withLink: r } = e,
                    o = (0, s.b)(t.type);
                return (0, a.jsx)(n.O, {
                    closeToast: i,
                    entityVariant: o,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: r,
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
        97766: (e) => {
            e.exports = {
                shimmersContainer: 'MusicHistoryPageContentShimmer_shimmersContainer__82cj6',
                dateShimmer: 'MusicHistoryPageContentShimmer_dateShimmer__d4_te',
                contextNameShimmer: 'MusicHistoryPageContentShimmer_contextNameShimmer__Tzbqr',
                contextHeaderShimmer: 'MusicHistoryPageContentShimmer_contextHeaderShimmer__Tq0PZ',
                trackListShimmers: 'MusicHistoryPageContentShimmer_trackListShimmers__4GSp8',
            };
        },
        98904: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => k });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(50987),
                o = i(30282),
                l = i(94144),
                c = i(51072),
                d = i(3150);
            let u = (e) => {
                let { formatMessage: t, language: i, tld: a, year: r } = e;
                return {
                    year: r,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, a, i) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, a, i) },
                };
            };
            var m = i(62293),
                _ = i(99839);
            let v = (e) => e(new Date(), (0, _.m)());
            var p = i(51611),
                g = i(72288),
                h = i(11006),
                x = i.n(h),
                b = i(17392),
                y = i(24767),
                C = i(91292);
            let A = (e) => {
                    let { className: t, data: i } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(x().copyrights, t),
                        'data-test-id': b.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, a.jsxs)(y.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: x().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, a.jsx)(C.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, r.$)(x().copyrightLink, x().yandexMusicLink),
                                        'data-test-id': b.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, a.jsx)(y.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, a.jsx)(C.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: x().copyrightLink,
                                'data-test-id': b.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                T = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, a.jsxs)('div', {
                        className: x().links,
                        children: [
                            (0, a.jsx)('ol', {
                                className: x().list,
                                'data-test-id': b.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: r } = e;
                                    return (0, a.jsx)(
                                        'li',
                                        {
                                            className: x().item,
                                            children: (0, a.jsx)(C.N, { target: '_blank', href: r, className: x().link, 'data-test-id': b.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, a.jsx)(y.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: x().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': b.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                f = (e) => {
                    let { className: t, data: i } = e;
                    return (0, a.jsxs)('footer', {
                        className: (0, r.$)(x().root, x().important, t),
                        'data-test-id': b.S7.FOOTER,
                        children: [(0, a.jsx)(T, { links: i.links, disclaimer: i.disclaimer }), (0, a.jsx)(A, { data: i.copyrights })],
                    });
                };
            (0, n.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, g.g)(),
                    { formatDate: r, formatMessage: n } = (0, s.A)(),
                    { language: o } = (0, p.h)(),
                    l = u({ formatMessage: n, language: o, tld: i.tld, year: v(r) });
                return (0, a.jsx)(A, { className: t, data: l });
            });
            let k = (0, n.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: n, location: _, user: h } = (0, g.g)(),
                    { formatDate: b, formatMessage: y } = (0, s.A)(),
                    { isEnabled: C } = null != (t = (0, l.P)()) ? t : {},
                    { language: A } = (0, p.h)(),
                    T = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: a, language: r, tld: n, userRegion: s, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: a, language: r, userRegion: n } = e,
                                    s = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, a, r) },
                                    o = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, a, r) },
                                    l = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, a, r) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, a, r),
                                    },
                                    m = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, a, r) },
                                    _ = [s, l, u];
                                return (i && 'ru' === n && _.push(o), _.push(m), _);
                            })({ formatMessage: i, isWebApplication: a, language: r, tld: n, userRegion: s }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: s,
                            }),
                            copyrights: u({ formatMessage: i, language: r, tld: n, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => n.checkExperiment(e, t),
                        formatMessage: y,
                        isWebApplication: o.$3,
                        tld: _.tld,
                        language: A,
                        userRegion: h.account.data.userSessionRegionIso,
                        year: v(b),
                    });
                return (0, a.jsx)(f, { className: (0, r.$)({ [x().root_withOffsetForDeeplink]: C }, i), data: T });
            });
        },
        99007: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            var a = (function (e) {
                return ((e[(e.LIKE = 3)] = 'LIKE'), (e[(e.CHART = 1076)] = 'CHART'), e);
            })({});
        },
        99479: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => v });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                s = i(17392),
                o = i(81038),
                l = i(24767),
                c = i(72288),
                d = i(16704),
                u = i(34945),
                m = i(45873),
                _ = i.n(m);
            let v = (0, n.PA)((e) => {
                let { className: t, track: i, position: n, onPlayButtonClick: m, isPlaying: v, isCurrent: p, withDislikeStyles: g = !0, isLoading: h } = e,
                    {
                        settings: { isMobile: x },
                    } = (0, c.g)();
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(t, _().root, {
                        [_().root_disabled]: !i.isAvailable && !i.hasModalAccess,
                        [_().root_playing]: v,
                        [_().root_disliked]: i.isDisliked && g,
                        [_().root_current]: p,
                    }),
                    children: [
                        (i.isAvailable || i.hasModalAccess) &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    !h && (0, a.jsx)(u.P, { stopAnimation: !v, className: _().playingAnimation }),
                                    h && x && (0, a.jsx)(o.y, { size: 'xs', className: _().spinner }),
                                    !x &&
                                        (0, a.jsx)(d.D, {
                                            variant: 'filled',
                                            className: _().playButton,
                                            iconClassName: _().playButtonIcon,
                                            isPlaying: v,
                                            onClick: m,
                                            iconSize: 'xs',
                                        }),
                                ],
                            }),
                        n &&
                            (0, a.jsx)(l.t, {
                                variant: 'div',
                                className: _().position,
                                weight: 'normal',
                                type: 'entity',
                                size: 'm',
                                'data-test-id': s.Kq.track.TRACK_POSITION,
                                children: n,
                            }),
                    ],
                });
            });
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => a });
            let a = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                3076, 4262, 3089, 3418, 692, 1191, 3776, 5926, 6740, 4119, 33, 5389, 7859, 9609, 7760, 5395, 6706, 4771, 4487, 4454, 4786, 6389, 4212, 9598, 3450, 7129,
                5854, 2284, 577, 7266, 5200, 1424, 5847, 2591, 467, 219, 763, 2670, 7358,
            ],
            () => e((e.s = 83772)),
        ),
            (_N_E = e.O()));
    },
]);

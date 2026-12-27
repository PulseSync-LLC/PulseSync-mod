'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1699],
    {
        11699: (t, e, i) => {
            i.d(e, { X: () => r, ET: () => n.ET, F6: () => W, $b: () => s });
            var s,
                a = i(9519),
                o = i(39499);
            class r {
                apply(t) {
                    let { hooks: e } = t;
                    e.afterError.tapPromise('LandingLoggerPlugin', async (t) => {
                        let e;
                        ((e = t instanceof o.t ? t : new o.t('Error in LandingSdk', { code: 'E_LANDING_SDK', cause: t })),
                            this.logger.error('[LandingSdk] '.concat(e.message), { ...e.data, code: e.code, cause: e.cause }),
                            await Promise.resolve());
                    });
                }
                constructor({ logger: t }) {
                    ((0, a._)(this, 'logger', void 0), (this.logger = t));
                }
            }
            var n = i(54264);
            !(function (t) {
                ((t.LANDING_PAGE = 'LANDING_PAGE'), (t.ARTIST_PAGE = 'ARTIST_PAGE'));
            })(s || (s = {}));
            class l {
                async load(t) {
                    switch (t.type) {
                        case s.ARTIST_PAGE:
                            return this.artistsResource.getSkeleton({ artistId: t.artistId, skeletonId: t.skeletonId });
                        case s.LANDING_PAGE:
                            return this.landingResource.getSkeleton({ id: t.id, showWizard: t.showWizard });
                        default:
                            return Promise.reject();
                    }
                }
                constructor({ artistsResource: t, landingResource: e }) {
                    ((0, a._)(this, 'artistsResource', void 0), (0, a._)(this, 'landingResource', void 0), (this.artistsResource = t), (this.landingResource = e));
                }
            }
            var d = i(58522),
                h = i(82141),
                c = i(14088);
            class u extends n.P7 {
                get showPolicy() {
                    var t, e;
                    return null != (e = null == (t = this.data.dataFromSkeleton) ? void 0 : t.showPolicy) ? e : c.E.SHOW_AND_LOAD;
                }
                async loadMetadata() {
                    this.data.meta = await this.metadataSource.load(this.data);
                }
                constructor(t) {
                    (super(t), (0, a._)(this, 'metadataSource', void 0), (this.metadataSource = t.metadataSource));
                }
            }
            class S extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e, i, s;
                                return (
                                    !!this.isLoading ||
                                    !!this.isRejected ||
                                    !!this.isNeededToLoad ||
                                    (null != (s = null == (i = this.data.meta) || null == (e = i.chart) || null == (t = e.tracks) ? void 0 : t.length) ? s : 0) > 0
                                );
                            }),
                        ));
                }
            }
            class m extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e, i;
                                return (
                                    !!this.data.canShowEmptyBlock ||
                                    (0, n.PP)({
                                        showPolicy: this.showPolicy,
                                        isNeededToLoad: this.isNeededToLoad,
                                        isLoading: this.isLoading,
                                        isLoaded: this.isLoaded,
                                        isRejected: this.isRejected,
                                        isNotEmpty: (null != (i = null == (e = this.data.meta) || null == (t = e.items) ? void 0 : t.length) ? i : 0) > 0,
                                    })
                                );
                            }),
                        ));
                }
            }
            class v extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e, i;
                                return (0, n.PP)({
                                    showPolicy: this.showPolicy,
                                    isNeededToLoad: this.isNeededToLoad,
                                    isLoading: this.isLoading,
                                    isLoaded: this.isLoaded,
                                    isRejected: this.isRejected,
                                    isNotEmpty: (null != (i = null == (e = this.data.meta) || null == (t = e.concerts) ? void 0 : t.length) ? i : 0) > 0,
                                });
                            }),
                        ));
                }
            }
            class E extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() =>
                                (0, n.PP)({
                                    showPolicy: this.showPolicy,
                                    isNeededToLoad: this.isNeededToLoad,
                                    isLoading: this.isLoading,
                                    isLoaded: this.isLoaded,
                                    isRejected: this.isRejected,
                                    isNotEmpty: !!this.data.meta,
                                }),
                            ),
                        ));
                }
            }
            class y extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e, i;
                                return (0, n.PP)({
                                    showPolicy: this.showPolicy,
                                    isNeededToLoad: this.isNeededToLoad,
                                    isLoading: this.isLoading,
                                    isLoaded: this.isLoaded,
                                    isRejected: this.isRejected,
                                    isNotEmpty: (null != (i = null == (e = this.data.meta) || null == (t = e.donations) ? void 0 : t.length) ? i : 0) > 0,
                                });
                            }),
                        ));
                }
            }
            class g extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e, i;
                                return (0, n.PP)({
                                    showPolicy: this.showPolicy,
                                    isNeededToLoad: this.isNeededToLoad,
                                    isLoading: this.isLoading,
                                    isLoaded: this.isLoaded,
                                    isRejected: this.isRejected,
                                    isNotEmpty: (null != (i = null == (e = this.data.meta) || null == (t = e.items) ? void 0 : t.length) ? i : 0) > 0,
                                });
                            }),
                        ));
                }
            }
            class b extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t;
                                return !!this.isNeededToLoad || !!this.isLoading || !!this.isRejected || !!(null == (t = this.data.meta) ? void 0 : t.promotions.length);
                            }),
                        ));
                }
            }
            class L extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t;
                                return !!this.isLoading || !!this.isRejected || !!this.isNeededToLoad || (null == (t = this.data.meta) ? void 0 : t.items.length) !== 0;
                            }),
                        ));
                }
            }
            class k extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t;
                                return !!this.isLoading || !!this.isRejected || !!this.isNeededToLoad || (null == (t = this.data.meta) ? void 0 : t.items.length) !== 0;
                            }),
                        ));
                }
            }
            var _ = i(70030);
            class T {
                constructor({ artists: t, album: e, releaseDate: i, cover: s, trailer: o }) {
                    ((0, a._)(this, 'artists', void 0),
                        (0, a._)(this, 'album', void 0),
                        (0, a._)(this, 'releaseDate', void 0),
                        (0, a._)(this, 'cover', void 0),
                        (0, a._)(this, 'trailer', void 0),
                        (this.artists = t),
                        (this.album = e),
                        (this.releaseDate = i),
                        (this.cover = s),
                        (this.trailer = o));
                }
            }
            class f extends u {
                loadingStatusChangeHandler() {
                    if (this.data.meta && this.state.loadingStatus.value === _.rl.RESOLVE) for (let t of this.data.meta.newReleases) this.items.push(new T(t));
                }
                onLoadingStatusChange() {
                    this.loadingStatusChangeUnsub = this.state.loadingStatus.onChange(this.loadingStatusChangeHandler.bind(this));
                }
                offLoadingStatusChange() {
                    var t;
                    null == (t = this.loadingStatusChangeUnsub) || t.call(this);
                }
                constructor(t) {
                    (super(t),
                        (0, a._)(this, 'loadingStatusChangeUnsub', void 0),
                        (0, a._)(this, 'items', []),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e;
                                return (0, n.PP)({
                                    showPolicy: this.showPolicy,
                                    isNeededToLoad: this.isNeededToLoad,
                                    isLoading: this.isLoading,
                                    isLoaded: this.isLoaded,
                                    isRejected: this.isRejected,
                                    isNotEmpty: (null != (e = null == (t = this.data.meta) ? void 0 : t.newReleases.length) ? e : 0) > 0,
                                });
                            }),
                        ),
                        this.onLoadingStatusChange());
                }
            }
            class I extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t;
                                let e = null == (t = this.data.meta) ? void 0 : t.waves,
                                    i = (null == e ? void 0 : e.length) === 0,
                                    s = null == e ? void 0 : e.every((t) => !t.items.length);
                                return (0, n.PP)({
                                    showPolicy: this.showPolicy,
                                    isNeededToLoad: this.isNeededToLoad,
                                    isLoading: this.isLoading,
                                    isLoaded: this.isLoaded,
                                    isRejected: this.isRejected,
                                    isNotEmpty: !i || !s,
                                });
                            }),
                        ));
                }
            }
            class w {
                create() {
                    return {
                        load: async (t) => {
                            if (!('dataFromSkeleton' in t) || !(0, n.vW)(t.dataFromSkeleton))
                                throw new o.t('Block with type='.concat(t.type, ' and id=').concat(t.id, ' is not fetchable'));
                            return this.landingResource.getBlock({ type: t.type, source: t.dataFromSkeleton.source });
                        },
                    };
                }
                constructor(t) {
                    ((0, a._)(this, 'landingResource', void 0), (this.landingResource = t));
                }
            }
            class C extends n.r1 {
                changeSelectedTab(t) {
                    var e, i;
                    super.changeSelectedTab(t);
                    let s = null == (e = this.children[t]) ? void 0 : e.data.id;
                    s && (null == (i = this.tabIdQueryParamController) || i.update(s));
                }
                async loadMetadata() {
                    var t, e;
                    this.data.meta = await this.metadataSource.load(this.data);
                    let i = null != (e = null == (t = this.data.meta) ? void 0 : t.tabs) ? e : [];
                    for (let t = 0; t < i.length; t++) {
                        let e = this.children[t],
                            s = i[t];
                        e && s && (e.data.meta = s);
                    }
                }
                constructor({ data: t, tabIdQueryParamController: e, metadataSource: i, hooksEmitter: s }) {
                    (super({
                        data: t,
                        selectedTabIndex: (function (t, e) {
                            var i, s, a, o, r;
                            let n = null != (o = null == (i = t.dataFromSkeleton) ? void 0 : i.selectedTabIndex) ? o : 0;
                            if (!e) return n;
                            let l = e.get();
                            if (!l) return n;
                            let d = null != (r = null == (a = t.dataFromSkeleton) || null == (s = a.tabs) ? void 0 : s.findIndex((t) => t.id === l)) ? r : -1;
                            return d >= 0 ? d : n;
                        })(t, e),
                        hooksEmitter: s,
                    }),
                        (0, a._)(this, 'metadataSource', void 0),
                        (0, a._)(this, 'tabIdQueryParamController', void 0),
                        (0, a._)(this, 'isVisible', new h.rm(() => !0)),
                        (this.metadataSource = i),
                        (this.tabIdQueryParamController = e));
                }
            }
            class R extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e;
                                return (
                                    !!this.isLoading ||
                                    !!this.isRejected ||
                                    !!this.isNeededToLoad ||
                                    !!((null == (t = this.data.meta) ? void 0 : t.favorites) && (null == (e = this.data.meta) ? void 0 : e.history))
                                );
                            }),
                        ));
                }
            }
            class p extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e, i;
                                return (
                                    !!this.isLoading ||
                                    !!this.isRejected ||
                                    !!this.isNeededToLoad ||
                                    (null != (i = null == (e = this.data.meta) || null == (t = e.items) ? void 0 : t.length) ? i : 0) > 0
                                );
                            }),
                        ));
                }
            }
            class A extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e;
                                return (0, n.PP)({
                                    showPolicy: this.showPolicy,
                                    isNeededToLoad: this.isNeededToLoad,
                                    isLoading: this.isLoading,
                                    isLoaded: this.isLoaded,
                                    isRejected: this.isRejected,
                                    isNotEmpty: (null != (e = null == (t = this.data.meta) ? void 0 : t.items.length) ? e : 0) > 0,
                                });
                            }),
                        ));
                }
            }
            class N extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t;
                                return !!(null == (t = this.data.dataFromSkeleton) ? void 0 : t.message);
                            }),
                        ));
                }
            }
            class P extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e;
                                return (
                                    !!this.isLoading ||
                                    !!this.isRejected ||
                                    !!this.isNeededToLoad ||
                                    (null != (e = null == (t = this.data.meta) ? void 0 : t.items.length) ? e : 0) > 0
                                );
                            }),
                        ));
                }
            }
            class V extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e, i;
                                return (
                                    !!this.data.canShowEmptyBlock ||
                                    (0, n.PP)({
                                        showPolicy: this.showPolicy,
                                        isNeededToLoad: this.isNeededToLoad,
                                        isLoading: this.isLoading,
                                        isLoaded: this.isLoaded,
                                        isRejected: this.isRejected,
                                        isNotEmpty: (null != (i = null == (e = this.data.meta) || null == (t = e.tracks) ? void 0 : t.length) ? i : 0) > 0,
                                    })
                                );
                            }),
                        ));
                }
            }
            class B extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e;
                                return (0, n.PP)({
                                    showPolicy: this.showPolicy,
                                    isNeededToLoad: this.isNeededToLoad,
                                    isLoading: this.isLoading,
                                    isLoaded: this.isLoaded,
                                    isRejected: this.isRejected,
                                    isNotEmpty: (null != (e = null == (t = this.data.meta) ? void 0 : t.albumBanners.length) ? e : 0) > 0,
                                });
                            }),
                        ));
                }
            }
            class O extends B {}
            class M extends B {}
            class D extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e;
                                let i = (null == (t = this.data.meta) ? void 0 : t.inStyleTabs.length) === 0,
                                    s = null == (e = this.data.meta) ? void 0 : e.inStyleTabs.every((t) => !t.items.length);
                                return (0, n.PP)({
                                    showPolicy: this.showPolicy,
                                    isNeededToLoad: this.isNeededToLoad,
                                    isLoading: this.isLoading,
                                    isLoaded: this.isLoaded,
                                    isRejected: this.isRejected,
                                    isNotEmpty: !i && !s,
                                });
                            }),
                        ));
                }
            }
            class F extends u {
                constructor(...t) {
                    (super(...t), (0, a._)(this, 'isVisible', new h.rm(() => !0)));
                }
            }
            class x extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e;
                                return (
                                    !!this.isLoading ||
                                    !!this.isRejected ||
                                    !!this.isNeededToLoad ||
                                    (null != (e = null == (t = this.data.meta) ? void 0 : t.items.length) ? e : 0) > 0
                                );
                            }),
                        ));
                }
            }
            class G extends u {
                constructor(...t) {
                    (super(...t),
                        (0, a._)(
                            this,
                            'isVisible',
                            new h.rm(() => {
                                var t, e, i;
                                return (0, n.PP)({
                                    showPolicy: this.showPolicy,
                                    isNotEmpty: (null != (i = null == (e = this.data.meta) || null == (t = e.items) ? void 0 : t.length) ? i : 0) > 0,
                                    isLoaded: this.isLoaded,
                                    isLoading: this.isLoading,
                                    isRejected: this.isRejected,
                                    isNeededToLoad: this.isNeededToLoad,
                                });
                            }),
                        ));
                }
            }
            class U extends u {
                constructor(...t) {
                    (super(...t), (0, a._)(this, 'isVisible', new h.rm(() => !!this.isLoading || !!this.isRejected || !!this.isNeededToLoad || !!this.data.meta)));
                }
            }
            class j {
                createBlock(t) {
                    switch (t.data.type) {
                        case d.t.CONTINUE_LISTEN:
                            return new E({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.TABS:
                            return new C({
                                data: t.data,
                                tabIdQueryParamController: this.tabIdQueryParamController,
                                hooksEmitter: this.hooksEmitter,
                                metadataSource: this.metadataSourceFactory.create(),
                            });
                        case d.t.NEW_RELEASES:
                        case d.t.EDITORIAL_NEW_RELEASES:
                            return new f({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.NEW_PLAYLISTS:
                        case d.t.EDITORIAL_COMPILATION:
                        case d.t.RECOMMENDED_PLAYLISTS:
                        case d.t.META_TAG_POPULAR_PLAYLISTS:
                        case d.t.META_TAG_NEW_ALBUMS:
                        case d.t.META_TAG_PLAYLISTS:
                        case d.t.MICRO_GENRE_ALBUMS:
                        case d.t.META_TAG_ALBUMS:
                        case d.t.ARTIST_PLAYLISTS:
                        case d.t.ARTIST_ALBUMS:
                        case d.t.ARTIST_COMPILATIONS:
                        case d.t.ARTIST_STUDIO_ALBUMS:
                        case d.t.ARTIST_SIMILAR_ENTITIES:
                        case d.t.COLLECTION_SIMILAR_ENTITIES:
                            return new g({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.WAVES:
                        case d.t.SETS_BY_WAVES:
                        case d.t.WAVES_AGENT:
                        case d.t.SETS_BY_WAVES_AGENT:
                            return new I({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.EDITORIAL_WAVES:
                        case d.t.META_TAG_WAVE:
                        case d.t.MICRO_GENRE_WAVE:
                        case d.t.MICRO_GENRE_SIMILAR_WAVE:
                        case d.t.META_TAG_SIMILAR_WAVE:
                        case d.t.EDITORIAL_WAVES_AGENT:
                        case d.t.META_TAG_WAVE_AGENT:
                        case d.t.MICRO_GENRE_WAVE_AGENT:
                        case d.t.MICRO_GENRE_SIMILAR_WAVE_AGENT:
                        case d.t.META_TAG_SIMILAR_WAVE_AGENT:
                            return new L({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.OVERVIEW:
                            return new N({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.EDITORIAL_PROMOTIONS:
                            return new b({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.ITEM_LIST:
                            return new k({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.MIXES_GRID:
                        case d.t.MIXES_MUSIC:
                            return new G({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.LIKES_AND_HISTORY:
                            return new R({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.CHART_TRACKS:
                            return new S({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.NEUROMUSIC:
                            return new p({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.Q2V_SUGGESTIONS:
                            return new A({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.CONCERTS_TOP:
                        case d.t.CONCERTS_PERSONAL:
                        case d.t.EDITORIAL_CONCERTS:
                        case d.t.VIEWED_CONCERTS:
                            return new v({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.OPEN_PLAYLIST:
                        case d.t.SMART_OPEN_PLAYLIST:
                        case d.t.NON_MUSIC_OPEN_PLAYLIST:
                            return new V({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.COLLECTION_PLAYLIST_WITH_LIKES:
                            return new V({
                                data: { ...t.data, canShowEmptyBlock: !0 },
                                hooksEmitter: this.hooksEmitter,
                                metadataSource: this.metadataSourceFactory.create(),
                            });
                        case d.t.DONATIONS:
                            return new y({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.PERSONAL_PLAYLISTS:
                        case d.t.REWIND_PLAYLISTS:
                            return new P({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.PERSONAL_ARTISTS:
                        case d.t.NEW_STARS_ARTISTS:
                        case d.t.EDITORIAL_ARTISTS:
                        case d.t.META_TAG_POPULAR_ARTISTS:
                        case d.t.MICRO_GENRE_ARTISTS:
                        case d.t.MICRO_GENRE_TOP_ARTISTS:
                        case d.t.META_TAG_ARTISTS:
                        case d.t.SIMILAR_ARTISTS:
                            return new m({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.ALBUM_PROMO:
                        case d.t.SIMPLE_ALBUM_PROMO:
                            return new O({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.ARTIST_RECOMMENDATIONS_PROMO:
                        case d.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO:
                            return new M({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.IN_STYLE:
                            return new D({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.WIZARD:
                            return new F({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.NON_MUSIC_EDITORIAL_COMPILATION:
                        case d.t.NON_MUSIC_CATEGORY:
                            return new x({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        case d.t.SPECIAL:
                            return new U({ data: t.data, hooksEmitter: this.hooksEmitter, metadataSource: this.metadataSourceFactory.create() });
                        default:
                            return;
                    }
                }
                createTab(t) {
                    var e;
                    return new n.ZZ({ data: t.data, config: null == (e = this.config) ? void 0 : e.tabConfig });
                }
                constructor(t) {
                    ((0, a._)(this, 'hooksEmitter', void 0),
                        (0, a._)(this, 'metadataSourceFactory', void 0),
                        (0, a._)(this, 'tabIdQueryParamController', void 0),
                        (0, a._)(this, 'config', void 0),
                        (this.metadataSourceFactory = new w(t.landingResource)),
                        (this.tabIdQueryParamController = t.tabIdQueryParamController),
                        (this.hooksEmitter = t.hooksEmitter),
                        (this.config = t.config));
                }
            }
            class W {
                create(t) {
                    var e;
                    let { data: i, hooksEmitter: s } = t,
                        a = new l({ landingResource: this.landingResource, artistsResource: this.artistsResource }),
                        o = new j({
                            landingResource: this.landingResource,
                            hooksEmitter: s,
                            tabIdQueryParamController: this.tabIdQueryParamController,
                            config: null == (e = this.config) ? void 0 : e.nodesConfig,
                        });
                    return new n.xd({ data: i, hooksEmitter: s, skeletonMetadataSource: a, nodeFactory: o });
                }
                constructor({ landingResource: t, artistsResource: e, tabIdQueryParamController: i, config: s }) {
                    ((0, a._)(this, 'landingResource', void 0),
                        (0, a._)(this, 'artistsResource', void 0),
                        (0, a._)(this, 'tabIdQueryParamController', void 0),
                        (0, a._)(this, 'config', void 0),
                        (this.landingResource = t),
                        (this.artistsResource = e),
                        (this.tabIdQueryParamController = i),
                        (this.config = s));
                }
            }
        },
        54264: (t, e, i) => {
            i.d(e, { P7: () => _, ZZ: () => w, r1: () => I, SU: () => l, xd: () => g, ET: () => C, PP: () => f, vW: () => k });
            var s,
                a = i(9519),
                o = i(70030),
                r = i(30431);
            class n {
                async beforeSkeletonLoad(t) {
                    await this.safeEmitAsync(async () => {
                        await this.hooks.beforeSkeletonLoad.promise(t);
                    });
                }
                async afterSkeletonLoad(t) {
                    await this.safeEmitAsync(async () => {
                        await this.hooks.afterSkeletonLoad.promise(t);
                    });
                }
                async beforeBlockLoad(t) {
                    await this.safeEmitAsync(async () => {
                        await this.hooks.beforeBlockLoad.promise(t);
                    });
                }
                async afterBlockLoad(t) {
                    await this.safeEmitAsync(async () => {
                        await this.hooks.afterBlockLoad.promise(t);
                    });
                }
                beforeTabChange(t) {
                    this.safeEmitSync(() => this.hooks.beforeTabChange.call(t));
                }
                afterTabChange(t) {
                    this.safeEmitSync(() => this.hooks.afterTabChange.call(t));
                }
                async afterError(t) {
                    try {
                        await this.hooks.afterError.promise(t);
                    } catch (t) {}
                }
                async safeEmitAsync(t) {
                    try {
                        await t();
                    } catch (t) {
                        await this.afterError(t);
                    }
                }
                safeEmitSync(t) {
                    try {
                        t();
                    } catch (t) {
                        this.scheduleErrorReport(t);
                    }
                }
                scheduleErrorReport(t) {
                    let e = this.scheduledErrorReport.catch(() => void 0);
                    this.scheduledErrorReport = e.then(async () => {
                        await this.afterError(t);
                    });
                }
                constructor({ hooks: t }) {
                    ((0, a._)(this, 'hooks', void 0), (0, a._)(this, 'scheduledErrorReport', Promise.resolve()), (this.hooks = t));
                }
            }
            class l {
                get skeleton() {
                    return this.skeletonSdk.skeleton;
                }
                async loadAndCreateSkeleton(t) {
                    return this.skeletonSdk.loadAndCreateSkeleton(t);
                }
                createSkeleton(t) {
                    this.skeletonSdk.createSkeleton(t);
                }
                async loadNodes(t) {
                    return this.skeletonSdk.loadNodes(t);
                }
                createVisibilityController(t) {
                    this.skeletonSdk.createVisibilityController(t);
                }
                observe() {
                    for (var t = arguments.length, e = Array(t), i = 0; i < t; i++) e[i] = arguments[i];
                    this.skeletonSdk.observe(...e);
                }
                unobserve(t) {
                    this.skeletonSdk.unobserve(t);
                }
                observeList(t) {
                    var e;
                    let { tabId: i, sizes: s, ...a } = t,
                        o = null == (e = this.skeleton) ? void 0 : e.getTabById(i),
                        r = [];
                    return (
                        o &&
                            (r = o.children.flatMap((t) => {
                                let e = t.data.id,
                                    i = s[t.data.type];
                                return 'number' != typeof i || !Number.isFinite(i) || i < 0 ? [] : [{ id: e, estimatedSize: i }];
                            })),
                        this.skeletonSdk.observeList({ ...a, items: r })
                    );
                }
                destroy() {
                    this.skeletonSdk.destroy();
                }
                constructor({ skeletonFactory: t, visibilityControllerParams: e, plugins: i }) {
                    ((0, a._)(this, 'hooks', void 0), (0, a._)(this, 'skeletonSdk', void 0));
                    let s = {
                            beforeSkeletonLoad: new r.AsyncSeriesHook(['loadData']),
                            afterSkeletonLoad: new r.AsyncSeriesHook(['loadData']),
                            beforeBlockLoad: new r.AsyncSeriesHook(['blockLoadData']),
                            afterBlockLoad: new r.AsyncSeriesHook(['blockLoadData']),
                            beforeTabChange: new r.SyncHook(['tabChangeData']),
                            afterTabChange: new r.SyncHook(['tabChangeData']),
                            afterError: new r.AsyncSeriesHook(['error']),
                        },
                        l = new n({ hooks: s });
                    ((this.hooks = s),
                        (this.skeletonSdk = new o.mz({
                            skeletonFactory: {
                                create: (e) => {
                                    let { data: i } = e;
                                    return t.create({ data: i, hooksEmitter: l });
                                },
                            },
                        })),
                        e && this.createVisibilityController(e),
                        null == i ||
                            i.forEach((t) => {
                                t.apply({ hooks: this.hooks, landingSdk: this });
                            }));
                }
            }
            var d = i(58522);
            function h(t) {
                return (null == t ? void 0 : t.data.nodeType) === s.TAB;
            }
            function c(t) {
                return 'id' in t && 'title' in t && 'blocks' in t;
            }
            function u(t) {
                return 'id' in t && 'type' in t && 'data' in t;
            }
            function S(t) {
                return u(t) && t.type === d.t.TABS;
            }
            function m(t) {
                return u(t) && t.type !== d.t.TABS;
            }
            function v(t, e) {
                let i = [t];
                for (; i.length > 0;) {
                    var s;
                    let t = i.pop();
                    e(t);
                    let a = null != (s = t.children) ? s : [];
                    for (let t = a.length - 1; t >= 0; t -= 1) {
                        let e = a[t];
                        e && i.push(e);
                    }
                }
            }
            function E(t) {
                return (null == t ? void 0 : t.data.nodeType) === s.BLOCK;
            }
            function y(t) {
                return (null == t ? void 0 : t.data.nodeType) === s.TABS_BLOCK;
            }
            !(function (t) {
                ((t.TAB = 'TAB'), (t.BLOCK = 'BLOCK'), (t.TABS_BLOCK = 'TABS_BLOCK'));
            })(s || (s = {}));
            class g {
                async loadSkeletonMeta() {
                    await this.hooksEmitter.beforeSkeletonLoad({ data: this.data });
                    try {
                        let t = await this.skeletonMetadataSource.load(this.data);
                        ((this.data.meta = t), await this.hooksEmitter.afterSkeletonLoad({ data: this.data }));
                    } catch (t) {
                        throw (await this.hooksEmitter.afterError(t), t);
                    }
                }
                createSkeletonTree(t) {
                    this.data.meta &&
                        ((this.root = (function (t, e) {
                            let i,
                                a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                                o = [{ parent: void 0, child: t }];
                            for (; o.length > 0;) {
                                var r, n, l;
                                let t = o.pop();
                                if (!t) continue;
                                let d = (function (t, e) {
                                    let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                                        a = i.find((e) => e.id === t.id);
                                    return c(t)
                                        ? e.createTab({ data: { ...a, id: t.id, title: t.title, nodeType: s.TAB } })
                                        : m(t)
                                          ? e.createBlock({ data: { ...a, dataFromSkeleton: t.data, id: t.id, type: t.type, nodeType: s.BLOCK } })
                                          : S(t)
                                            ? e.createBlock({ data: { ...a, dataFromSkeleton: t.data, id: t.id, type: t.type, nodeType: s.TABS_BLOCK } })
                                            : void 0;
                                })(t.child, e, a);
                                if (d) {
                                    for (let e of (void 0 === i && h(d) && (i = d),
                                    null == (n = t.parent) || null == (r = n.children) || r.push(d),
                                    c((l = t.child))
                                        ? [...l.blocks].reverse()
                                        : S(l)
                                          ? [...l.data.tabs].reverse()
                                          : m(l) && 'blocks' in l.data
                                            ? [...l.data.blocks].reverse()
                                            : []))
                                        o.push({ parent: d, child: e });
                                }
                            }
                            return i;
                        })(this.data.meta, this.nodeFactory, this.data.nodesData)),
                        this.initBlocksToShow(),
                        this.hydratePreloadedBlocksMeta(t));
                }
                getNodeById(t) {
                    if (this.root)
                        return (function (t, e) {
                            let i = [t],
                                s = new Set();
                            for (; i.length > 0;) {
                                var a;
                                let t = i.pop();
                                if (s.has(t)) continue;
                                if ((s.add(t), t.data.id === e)) return t;
                                let o = null != (a = t.children) ? a : [];
                                for (let t = o.length - 1; t >= 0; t -= 1) {
                                    let e = o[t];
                                    e && i.push(e);
                                }
                            }
                        })(this.root, t);
                }
                getTabById(t) {
                    var e, i, s;
                    let a = null == (i = this.root) || null == (e = i.getTabsBlock()) ? void 0 : e.children,
                        o = null != (s = null == a ? void 0 : a.find((e) => e.data.id === t)) ? s : this.getNodeById(t);
                    return h(o) ? o : void 0;
                }
                async preloadBlocks(t) {
                    if (!this.root || t <= 0) return;
                    let e = t,
                        i = [],
                        s = (t) => {
                            if (y(t)) return void i.push(t.load());
                            if (E(t) && !(e <= 0) && t.state.loadingStatus.value === o.rl.IDLE) {
                                if (((e -= 1), this.hasBlockChildren(t))) return void i.push(...this.preloadCompositeBlockChildren(t));
                                i.push(t.load());
                            }
                        };
                    (v(this.root, s), i.length > 0 && (await Promise.allSettled(i)));
                }
                getPreloadedBlocksMeta() {
                    let t = {};
                    return (
                        this.root &&
                            v(this.root, (e) => {
                                (E(e) || y(e)) && e.state.loadingStatus.value === o.rl.RESOLVE && void 0 !== e.data.meta && (t[e.data.id] = e.data.meta);
                            }),
                        t
                    );
                }
                hydratePreloadedBlocksMeta(t) {
                    if (!this.root || !t) return;
                    let e = (e) => {
                        let i = t[e.data.id];
                        void 0 !== i && ((e.data.meta = i), (e.state.loadingStatus.value = o.rl.RESOLVE), y(e) && this.hydrateTabsBlockChildrenMeta(e));
                    };
                    v(this.root, e);
                }
                preloadCompositeBlockChildren(t) {
                    var e;
                    let i = [];
                    for (let s of null != (e = t.children) ? e : []) {
                        if (y(s)) {
                            s.state.loadingStatus.value === o.rl.IDLE && i.push(s.load());
                            continue;
                        }
                        if (E(s) && s.state.loadingStatus.value === o.rl.IDLE) {
                            if (this.hasBlockChildren(s)) {
                                i.push(...this.preloadCompositeBlockChildren(s));
                                continue;
                            }
                            i.push(s.load());
                        }
                    }
                    return i;
                }
                hasBlockChildren(t) {
                    var e;
                    return !!(null == (e = t.children) ? void 0 : e.some((t) => E(t) || y(t)));
                }
                hydrateTabsBlockChildrenMeta(t) {
                    var e, i;
                    let s = null != (i = null == (e = t.data.meta) ? void 0 : e.tabs) ? i : [];
                    for (let e = 0; e < s.length; e += 1) {
                        let i = t.children[e],
                            a = s[e];
                        i && a && (i.data.meta = a);
                    }
                }
                initBlocksToShow() {
                    this.root &&
                        v(this.root, (t) => {
                            h(t) && t.initBlocksToShow();
                        });
                }
                onNodesVisibilityChange() {
                    this.root && v(this.root, (t) => t.onVisibilityChange());
                }
                destroy() {
                    (this.offBlocksLoadingStatusChangeInTab(), this.offNodesVisibilityChange());
                }
                offBlocksLoadingStatusChangeInTab() {
                    this.root &&
                        v(this.root, (t) => {
                            h(t) && t.offBlocksLoadingStatusChange();
                        });
                }
                offNodesVisibilityChange() {
                    this.root && v(this.root, (t) => t.offVisibilityChange());
                }
                constructor({ data: t, skeletonMetadataSource: e, nodeFactory: i, hooksEmitter: s }) {
                    ((0, a._)(this, 'data', void 0),
                        (0, a._)(this, 'skeletonMetadataSource', void 0),
                        (0, a._)(this, 'root', void 0),
                        (0, a._)(this, 'nodeFactory', void 0),
                        (0, a._)(this, 'hooksEmitter', void 0),
                        (this.data = t),
                        (this.skeletonMetadataSource = e),
                        (this.nodeFactory = i),
                        (this.hooksEmitter = s));
                }
            }
            var b = i(82141);
            class L {
                constructor({ loadingStatus: t, visibilityStatus: e }) {
                    ((0, a._)(this, 'loadingStatus', void 0),
                        (0, a._)(this, 'visibilityStatus', void 0),
                        (this.loadingStatus = new b.cJ(t)),
                        (this.visibilityStatus = new b.cJ(e)));
                }
            }
            let k = (t) => !!(t && 'object' == typeof t && 'source' in t);
            class _ {
                get isNeededToLoad() {
                    return this.state.loadingStatus.value === o.rl.IDLE;
                }
                get isLoading() {
                    return this.state.loadingStatus.value === o.rl.PENDING;
                }
                get isLoaded() {
                    return this.state.loadingStatus.value === o.rl.RESOLVE;
                }
                get isRejected() {
                    return this.state.loadingStatus.value === o.rl.REJECT;
                }
                async load() {
                    if (this.state.loadingStatus.value !== o.rl.IDLE) return;
                    let t = { blockId: this.data.id, blockType: this.data.type, status: o.rl.IDLE };
                    ((this.state.loadingStatus.value = o.rl.PENDING), await this.hooksEmitter.beforeBlockLoad(t));
                    try {
                        (k(this.data.dataFromSkeleton) && (await this.loadMetadata()),
                            (this.state.loadingStatus.value = o.rl.RESOLVE),
                            await this.hooksEmitter.afterBlockLoad({ ...t, status: o.rl.RESOLVE }));
                    } catch (e) {
                        ((this.state.loadingStatus.value = o.rl.REJECT),
                            await this.hooksEmitter.afterError(e),
                            await this.hooksEmitter.afterBlockLoad({ ...t, status: o.rl.REJECT }));
                    }
                }
                async reload() {
                    ((this.state.loadingStatus.value = o.rl.IDLE), await this.load());
                }
                onVisibilityChange() {
                    this.visibilityChangeUnsub = this.state.visibilityStatus.onChange(this.visibilityHandler.bind(this));
                }
                offVisibilityChange() {
                    var t;
                    (null == (t = this.visibilityChangeUnsub) || t.call(this), (this.visibilityChangeUnsub = void 0));
                }
                visibilityHandler() {
                    this.state.visibilityStatus.value === o.zE.VISIBLE && this.load();
                }
                constructor({ data: t, hooksEmitter: e }) {
                    ((0, a._)(this, 'data', void 0),
                        (0, a._)(this, 'children', []),
                        (0, a._)(this, 'state', void 0),
                        (0, a._)(this, 'visibilityChangeUnsub', void 0),
                        (0, a._)(this, 'hooksEmitter', void 0),
                        (this.data = t),
                        (this.hooksEmitter = e),
                        (this.state = new L({ loadingStatus: o.rl.IDLE, visibilityStatus: o.zE.HIDDEN })));
                }
            }
            var T = i(14088);
            let f = (t) => {
                let { showPolicy: e, isNeededToLoad: i, isLoading: s, isLoaded: a, isRejected: o, isNotEmpty: r } = t;
                switch (e) {
                    case T.E.SHOW_AND_LOAD:
                        if (s || o || i) return !0;
                        return r;
                    case T.E.LOAD_AND_SHOW:
                        return a && r;
                    default:
                        return !0;
                }
            };
            class I extends _ {
                changeSelectedTab(t) {
                    let e = this.tabIndex.value,
                        i = { tabsBlockId: this.data.id, previousIndex: e, nextIndex: t };
                    (this.hooksEmitter.beforeTabChange(i), (this.tabIndex.value = t), this.hooksEmitter.afterTabChange(i));
                }
                constructor({ data: t, selectedTabIndex: e, hooksEmitter: i }) {
                    var s, o;
                    (super({ data: t, hooksEmitter: i }),
                        (0, a._)(this, 'children', []),
                        (0, a._)(this, 'selectedTab', void 0),
                        (0, a._)(this, 'tabIndex', void 0),
                        (this.tabIndex = new b.cJ(null != (o = null != e ? e : null == (s = t.dataFromSkeleton) ? void 0 : s.selectedTabIndex) ? o : 0)),
                        (this.selectedTab = new b.rm(() => this.children[this.tabIndex.value])));
                }
            }
            class w {
                updateBlocksToShow() {
                    let t = [];
                    (this.children.forEach((e, i) => {
                        var s, a;
                        if (e.isVisible.value) return void t.push(i);
                        let o = E(e) && (null == (s = e.data.dataFromSkeleton) ? void 0 : s.showPolicy) === T.E.LOAD_AND_SHOW && e.isNeededToLoad;
                        (null == (a = this.config) ? void 0 : a.addLoadAndShowBlocks) && o && t.push(i);
                    }),
                        (this.blocksIndexesToShow.value = t));
                }
                initBlocksToShow() {
                    for (let t = 0; t < this.children.length; t++) this.blocksIndexesToShow.value.push(t);
                    this.onBlocksLoadingStatusChange();
                }
                onBlocksLoadingStatusChange() {
                    for (let t of this.children) {
                        let e = t.state.loadingStatus.onChange(() => {
                            var e;
                            if ([o.rl.RESOLVE, o.rl.REJECT].includes(t.state.loadingStatus.value)) {
                                if (E(t) && (null == (e = t.data.dataFromSkeleton) ? void 0 : e.showPolicy) === T.E.SHOW_AND_LOAD) {
                                    t.state.loadingStatus.value === o.rl.REJECT && this.updateBlocksToShow();
                                    return;
                                }
                                this.updateBlocksToShow();
                            }
                        });
                        this.blocksLoadingStatusChangeUnsubs.push(e);
                    }
                }
                offBlocksLoadingStatusChange() {
                    for (let t of this.blocksLoadingStatusChangeUnsubs) t();
                    this.blocksLoadingStatusChangeUnsubs = [];
                }
                get upperBlocks() {
                    let t = [];
                    for (let e of this.children) {
                        if (y(e)) break;
                        t.push(e);
                    }
                    return t;
                }
                getTabsBlock(t) {
                    let e,
                        i = (e) => !t || e.data.id === t;
                    for (let t of this.children)
                        if (y(t) && i(t)) {
                            e = t;
                            break;
                        }
                    return e;
                }
                async load() {
                    return Promise.resolve();
                }
                reloadErrorBlocks() {
                    this.children.forEach((t) => {
                        t.isRejected && t.reload();
                    });
                }
                onVisibilityChange() {
                    this.visibilityChangeUnsub = this.state.visibilityStatus.onChange(() => {});
                }
                offVisibilityChange() {
                    var t;
                    (null == (t = this.visibilityChangeUnsub) || t.call(this), (this.visibilityChangeUnsub = void 0));
                }
                constructor({ data: t, config: e }) {
                    ((0, a._)(this, 'data', void 0),
                        (0, a._)(this, 'children', []),
                        (0, a._)(this, 'state', void 0),
                        (0, a._)(this, 'blocksIndexesToShow', new b.cJ([])),
                        (0, a._)(this, 'hasErrorBlocks', new b.rm(() => this.children.some((t) => t.isRejected && t.isVisible.value))),
                        (0, a._)(this, 'visibilityChangeUnsub', void 0),
                        (0, a._)(this, 'blocksLoadingStatusChangeUnsubs', []),
                        (0, a._)(this, 'config', void 0),
                        (this.data = t),
                        (this.config = e),
                        (this.state = new L({ loadingStatus: o.rl.IDLE, visibilityStatus: o.zE.HIDDEN })));
                }
            }
            class C {
                get() {
                    if (this.requestUrl) {
                        let t = new URL(this.requestUrl).searchParams.get('tab');
                        return null != t ? t : void 0;
                    }
                    let t = new URLSearchParams(window.location.search).get('tab');
                    return null != t ? t : void 0;
                }
                update(t) {
                    let e = new URL(window.location.href);
                    (e.searchParams.set('tab', t), window.history.replaceState(window.history.state, '', e.toString()));
                }
                constructor(t) {
                    ((0, a._)(this, 'requestUrl', void 0), (this.requestUrl = t));
                }
            }
        },
        70030: (t, e, i) => {
            i.d(e, { u2: () => d, rl: () => s, mz: () => l, yq: () => c, zE: () => a });
            var s,
                a,
                o = i(9519),
                r = i(39499);
            (!(function (t) {
                ((t.IDLE = 'IDLE'), (t.PENDING = 'PENDING'), (t.RESOLVE = 'RESOLVE'), (t.REJECT = 'REJECT'));
            })(s || (s = {})),
                (function (t) {
                    ((t.HIDDEN = 'HIDDEN'), (t.VISIBLE = 'VISIBLE'));
                })(a || (a = {})));
            class n {
                attachSkeleton(t) {
                    (this.disconnect(), (this.skeleton = t));
                }
                observe(t) {
                    let { element: e, id: i } = t;
                    e && this.detector && (this.targetsToIdMap.set(e, i), this.detector.observe(e));
                }
                unobserve(t) {
                    let { element: e } = t;
                    e && this.detector && (this.targetsToIdMap.delete(e), this.detector.unobserve(e));
                }
                observeList(t) {
                    var e, i;
                    if (!this.createVirtualizedMetadataLoader) return () => void 0;
                    let { container: a, items: o } = t;
                    null == (e = this.stopListByContainer.get(a)) || e();
                    let r = this.createVirtualizedMetadataLoader(),
                        n = [],
                        l = () =>
                            o.filter((t) => {
                                var e;
                                let { id: i } = t,
                                    a = null == (e = this.skeleton) ? void 0 : e.getNodeById(i);
                                return a && a.state.loadingStatus.value !== s.REJECT;
                            }),
                        d = () => {
                            this.stopListByContainer.get(a) === d && (this.stopListByContainer.delete(a), n.forEach((t) => t()), r.unobserveList());
                        };
                    for (let { id: t } of (this.stopListByContainer.set(a, d), o)) {
                        let e = null == (i = this.skeleton) ? void 0 : i.getNodeById(t);
                        if (!e) continue;
                        let a = e.state.loadingStatus.value === s.REJECT,
                            o = e.state.loadingStatus.onChange(() => {
                                let t = e.state.loadingStatus.value === s.REJECT;
                                t !== a && ((a = t), r.updateItems(l()));
                            });
                        n.push(o);
                    }
                    return (r.observeList({ ...t, items: l(), onVisibilityChange: this.onListVisibilityChange }), d);
                }
                disconnect() {
                    var t;
                    (this.stopListByContainer.forEach((t) => t()), null == (t = this.detector) || t.disconnect(), this.targetsToIdMap.clear(), (this.skeleton = void 0));
                }
                constructor({ visibilityConfig: t }) {
                    if (
                        ((0, o._)(this, 'detector', void 0),
                        (0, o._)(this, 'createVirtualizedMetadataLoader', void 0),
                        (0, o._)(this, 'skeleton', void 0),
                        (0, o._)(this, 'targetsToIdMap', new Map()),
                        (0, o._)(this, 'stopListByContainer', new Map()),
                        (0, o._)(this, 'visibleListCountById', new Map()),
                        (0, o._)(this, 'setNodeVisibility', (t, e) => {
                            var i;
                            let s = null == (i = this.skeleton) ? void 0 : i.getNodeById(t);
                            if (!s) return;
                            let o = e ? a.VISIBLE : a.HIDDEN;
                            s.state.visibilityStatus.value !== o && (s.state.visibilityStatus.value = o);
                        }),
                        (0, o._)(this, 'onListVisibilityChange', (t) => {
                            for (let { id: i, isVisible: s } of t) {
                                var e;
                                let t = (null != (e = this.visibleListCountById.get(i)) ? e : 0) + (s ? 1 : -1);
                                (t > 0 ? this.visibleListCountById.set(i, t) : this.visibleListCountById.delete(i), this.setNodeVisibility(i, t > 0));
                            }
                        }),
                        (0, o._)(this, 'onElementsVisibilityChange', (t) => {
                            for (let e of t) {
                                let t = this.targetsToIdMap.get(e.target);
                                t && this.setNodeVisibility(t, e.isIntersecting);
                            }
                        }),
                        'listVisibility' === t.type)
                    ) {
                        this.createVirtualizedMetadataLoader = t.createVirtualizedMetadataLoader;
                        return;
                    }
                    this.detector = t.detectorFactory.create({ onVisibilityChange: this.onElementsVisibilityChange });
                }
            }
            class l {
                async loadAndCreateSkeleton(t) {
                    let { data: e, preloadedBlocksMeta: i } = t,
                        s = this.skeletonFactory.create({ data: e });
                    (this.visibilityController && this.visibilityController.attachSkeleton(s),
                        await s.loadSkeletonMeta(),
                        s.createSkeletonTree(i),
                        s.onNodesVisibilityChange(),
                        (this.skeleton = s));
                }
                createSkeleton(t) {
                    let { data: e, preloadedBlocksMeta: i } = t,
                        s = this.skeletonFactory.create({ data: e });
                    (this.visibilityController && this.visibilityController.attachSkeleton(s), s.createSkeletonTree(i), s.onNodesVisibilityChange(), (this.skeleton = s));
                }
                async loadNodes(t) {
                    if (!this.skeleton) return;
                    let e = [];
                    for (let i of t) {
                        let t = this.skeleton.getNodeById(i);
                        t && e.push(t.load());
                    }
                    await Promise.allSettled(e);
                }
                createVisibilityController(t) {
                    this.hasVisibilityController ||
                        ((this.visibilityController = new n(t)),
                        this.skeleton && this.visibilityController.attachSkeleton(this.skeleton),
                        (this.hasVisibilityController = !0));
                }
                observe(t) {
                    let { target: e, loadIfNoElement: i = !1 } = t,
                        { element: s, id: a } = e;
                    if (!s && i) {
                        var o;
                        let t = null == (o = this.skeleton) ? void 0 : o.getNodeById(a);
                        null == t || t.load();
                        return;
                    }
                    if (!this.visibilityController) throw new r.t('VisibilityController has not been created');
                    this.visibilityController.observe(e);
                }
                unobserve(t) {
                    if (!this.visibilityController) throw new r.t('VisibilityController has not been created');
                    this.visibilityController.unobserve(t);
                }
                observeList(t) {
                    if (!this.visibilityController) throw new r.t('VisibilityController has not been created');
                    return this.visibilityController.observeList(t);
                }
                destroy() {
                    var t, e;
                    (null == (t = this.visibilityController) || t.disconnect(), null == (e = this.skeleton) || e.destroy(), (this.skeleton = void 0));
                }
                constructor({ skeletonFactory: t }) {
                    ((0, o._)(this, 'skeletonFactory', void 0),
                        (0, o._)(this, 'visibilityController', void 0),
                        (0, o._)(this, 'hasVisibilityController', !1),
                        (0, o._)(this, 'skeleton', void 0),
                        (this.skeletonFactory = t));
                }
            }
            class d {
                observe(t, e) {
                    let i = new ResizeObserver(() => e());
                    return (i.observe(t, { box: 'border-box' }), () => i.disconnect());
                }
            }
            let h = (t) => 'window' in t && t.window === t;
            class c {
                observeList(t) {
                    let { container: e, scrollElement: i, items: s, gap: a, overscan: o = 2, onVisibilityChange: r } = t;
                    if (
                        (this.unobserveList(),
                        (this.container = e),
                        (this.scrollElement = i),
                        (this.items = s),
                        (this.gap = a),
                        (this.overscan = Number.isFinite(o) ? Math.max(0, o) : 2),
                        (this.onVisibilityChange = r),
                        (this.abortController = new AbortController()),
                        this.rebuildLayout(),
                        this.scrollElement.addEventListener('scroll', this.scheduleRefresh, { passive: !0, signal: this.abortController.signal }),
                        !h(i))
                    ) {
                        var n;
                        this.stopObservingResize = null == (n = this.resizeObserverAdapter) ? void 0 : n.observe(i, this.scheduleRefresh);
                    }
                    this.refresh();
                }
                updateItems(t) {
                    ((this.items = t), this.rebuildLayout(), this.refresh());
                }
                refresh() {
                    if ((this.cancelScheduledRefresh(), !this.container || !this.scrollElement || !this.onVisibilityChange)) return;
                    if (!this.container.isConnected || 0 === this.layout.totalSize) return void this.updateVisibility([]);
                    let t = this.container.getBoundingClientRect(),
                        e = h(this.scrollElement) ? { top: 0, bottom: this.scrollElement.innerHeight } : this.scrollElement.getBoundingClientRect(),
                        i = Math.max(0, e.top - t.top),
                        s = Math.min(this.layout.totalSize, e.bottom - t.top);
                    if (s <= i) return void this.updateVisibility([]);
                    let a = ((t) => {
                        let { items: e, viewportStart: i, viewportEnd: s, overscan: a } = t;
                        if (0 === e.length) return [];
                        let o = ((t, e) => {
                                let i = 0,
                                    s = t.length - 1,
                                    a = -1;
                                for (; i <= s;) {
                                    let o = Math.floor((i + s) / 2),
                                        r = t[o];
                                    if (!r) break;
                                    r.end >= e ? ((a = o), (s = o - 1)) : (i = o + 1);
                                }
                                return a;
                            })(e, i),
                            r = ((t, e) => {
                                let i = 0,
                                    s = t.length - 1,
                                    a = -1;
                                for (; i <= s;) {
                                    let o = Math.floor((i + s) / 2),
                                        r = t[o];
                                    if (!r) break;
                                    r.start <= e ? ((a = o), (i = o + 1)) : (s = o - 1);
                                }
                                return a;
                            })(e, s);
                        if (-1 === o || -1 === r || o > r) return [];
                        let n = Math.max(0, o - a),
                            l = Math.min(e.length - 1, r + a);
                        return e.slice(n, l + 1);
                    })({ items: this.layout.items, viewportStart: i, viewportEnd: s, overscan: this.overscan });
                    this.updateVisibility(a);
                }
                unobserveList() {
                    var t, e;
                    (null == (t = this.stopObservingResize) || t.call(this),
                        (this.stopObservingResize = void 0),
                        null == (e = this.abortController) || e.abort(),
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
                updateVisibility(t) {
                    let e = new Set(t.map((t) => t.id)),
                        i = [];
                    if (
                        (e.forEach((t) => {
                            this.visibleItemIds.has(t) || i.push({ id: t, isVisible: !0 });
                        }),
                        this.visibleItemIds.forEach((t) => {
                            e.has(t) || i.push({ id: t, isVisible: !1 });
                        }),
                        (this.visibleItemIds = e),
                        i.length > 0)
                    ) {
                        var s;
                        null == (s = this.onVisibilityChange) || s.call(this, i);
                    }
                }
                constructor({ resizeObserverAdapter: t } = {}) {
                    ((0, o._)(this, 'resizeObserverAdapter', void 0),
                        (0, o._)(this, 'container', void 0),
                        (0, o._)(this, 'scrollElement', void 0),
                        (0, o._)(this, 'gap', 0),
                        (0, o._)(this, 'overscan', 2),
                        (0, o._)(this, 'onVisibilityChange', void 0),
                        (0, o._)(this, 'abortController', void 0),
                        (0, o._)(this, 'items', []),
                        (0, o._)(this, 'layout', { items: [], totalSize: 0 }),
                        (0, o._)(this, 'visibleItemIds', new Set()),
                        (0, o._)(this, 'animationFrameId', void 0),
                        (0, o._)(this, 'stopObservingResize', void 0),
                        (0, o._)(this, 'rebuildLayout', () => {
                            this.layout = ((t) => {
                                let { items: e, gap: i } = t,
                                    s = [],
                                    a = 0,
                                    o = !1;
                                return (
                                    e.forEach((t, e) => {
                                        if (t.estimatedSize <= 0) return;
                                        let r = t.estimatedSize + i;
                                        (s.push({ id: t.id, index: e, start: a, end: a + r, size: r }), (a += r), (o = !0));
                                    }),
                                    { items: s, totalSize: o ? Math.max(0, a - i) : 0 }
                                );
                            })({ items: this.items, gap: this.gap });
                        }),
                        (0, o._)(this, 'cancelScheduledRefresh', () => {
                            var t;
                            if (void 0 === this.animationFrameId) return;
                            let e = null == (t = this.container) ? void 0 : t.ownerDocument.defaultView;
                            (null == e || e.cancelAnimationFrame(this.animationFrameId), (this.animationFrameId = void 0));
                        }),
                        (0, o._)(this, 'scheduleRefresh', () => {
                            if (!this.container || void 0 !== this.animationFrameId) return;
                            let t = this.container.ownerDocument.defaultView;
                            if (!t) return void this.refresh();
                            this.animationFrameId = t.requestAnimationFrame(() => {
                                ((this.animationFrameId = void 0), this.refresh());
                            });
                        }),
                        (this.resizeObserverAdapter = t));
                }
            }
        },
    },
]);

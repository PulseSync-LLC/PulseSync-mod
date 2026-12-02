(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4874],
    {
        1220: (t, e, i) => {
            'use strict';
            var s;
            (i.d(e, { $: () => s }),
                (function (t) {
                    ((t.RU = 'ru'),
                        (t.EN = 'en'),
                        (t.UK = 'uk'),
                        (t.BE = 'be'),
                        (t.KK = 'kk'),
                        (t.HY = 'hy'),
                        (t.AZ = 'az'),
                        (t.KA = 'ka'),
                        (t.HE = 'he'),
                        (t.UZ = 'uz'),
                        (t.TG = 'tg'),
                        (t.TR = 'tr'),
                        (t.JA = 'ja'),
                        (t.ZH = 'zh'),
                        (t.KO = 'ko'),
                        (t.TH = 'th'),
                        (t.ID = 'id'),
                        (t.DE = 'de'),
                        (t.EL = 'el'),
                        (t.RO = 'ro'),
                        (t.MO = 'mo'),
                        (t.AR = 'ar'));
                })(s || (s = {})));
        },
        2410: (t, e, i) => {
            'use strict';
            i.d(e, { N: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getAlbumDonations(t, e) {
                    let i = await this.httpClient.get(
                        'donation/albums/'.concat(t.albumId),
                        this.createHttpOptions({ timeoutKey: 'getAlbumDonations', params: t, signal: null == e ? void 0 : e.signal }),
                    );
                    return await i.json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        3744: (t, e, i) => {
            'use strict';
            i.d(e, { Y: () => r });
            var s = i(62837),
                a = i(9519);
            class n {
                async loadAll() {
                    return (await this.resource.getDisclaimers()).map((t) => ({
                        id: t.id,
                        type: t.type,
                        title: t.title,
                        description: t.description,
                        details: t.details ? { text: t.details.text, url: t.details.url } : void 0,
                    }));
                }
                constructor(t) {
                    ((0, a._)(this, 'resource', void 0), (this.resource = t));
                }
            }
            let r = (t) => new s.AS({ dataSource: new n(t) });
        },
        5993: (t, e, i) => {
            'use strict';
            i.d(e, { L: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getSkeleton(t, e) {
                    return (
                        await this.httpClient.get(
                            'children-landing/category/'.concat(t.categoryId),
                            this.createHttpOptions({ timeoutKey: 'getSkeleton', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getEditorialPlaylist(t, e) {
                    return (
                        await this.httpClient.get(
                            'children-landing/editorial/playlist/'.concat(t.id),
                            this.createHttpOptions({ timeoutKey: 'getEditorialPlaylist', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getEditorialAlbum(t, e) {
                    return (
                        await this.httpClient.get(
                            'children-landing/editorial/album/'.concat(t.id),
                            this.createHttpOptions({ timeoutKey: 'getEditorialAlbum', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        7527: (t, e, i) => {
            'use strict';
            i.d(e, { a: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async getTopByGenre(t, e) {
                    return (
                        await this.httpClient.get(
                            'top/'.concat(t.category),
                            this.createHttpOptions({
                                timeoutKey: 'getTopByGenre',
                                params: t,
                                searchParams: (0, n.P)({
                                    genre: t.genre,
                                    period: t.period,
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    popularTracksPerArtist: t.popularTracksPerArtist,
                                    chartRegion: t.chartRegion,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        7588: (t, e, i) => {
            'use strict';
            i.d(e, { H: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getDisclaimers(t, e) {
                    // for PulseSync: BEGIN add the substituted-track informational disclaimer
                    // for PulseSync: BEGIN capture native disclaimers before adding the substituted-track notice
                    let i = await (
                            await this.httpClient.get(
                                'disclaimers',
                                this.createHttpOptions({ timeoutKey: 'getDisclaimers', params: t, signal: null == e ? void 0 : e.signal }),
                            )
                        ).json(),
                        // for PulseSync: END capture native disclaimers before adding the substituted-track notice
                        s = {
                            id: 'pulsesync-substituted',
                            type: 'informational',
                            title: 'Подменённые данные трека были восстановлены',
                        };
                    return Array.isArray(i) && !i.some((e) => e.id === s.id) ? [...i, s] : i;
                    // for PulseSync: END add the substituted-track informational disclaimer
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        7809: (t, e, i) => {
            'use strict';
            i.d(e, { v: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async getTrackIds(t, e) {
                    return (
                        await this.httpClient.get(
                            'search-playlist/'.concat(t.uid, '/').concat(t.kind),
                            this.createHttpOptions({
                                timeoutKey: 'getTrackIds',
                                params: t,
                                searchParams: (0, n.P)({ part: t.part }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        8193: (t, e, i) => {
            'use strict';
            i.d(e, { L: () => o });
            var s = i(59412),
                a = i(89468),
                n = i(4724),
                r = i(99092);
            let o = (t) =>
                new s.h([
                    new a.F({ measurementId: 'G-TVP6E5VSV4', logger: t }),
                    new n.l({ pixelId: '391539463491699', logger: t }),
                    new r.F({ pixelId: 'DBPHQ6BC77U0QK5QHAO0', logger: t }),
                ]);
        },
        8438: (t, e, i) => {
            'use strict';
            i.d(e, { y: () => r });
            var s = i(30282),
                a = i(12149),
                n = i(44702);
            let r = () => ''.concat(s.sK.DESKTOP).concat((0, n.$)((0, a.u)()));
        },
        8646: (t, e, i) => {
            'use strict';
            i.d(e, { D: () => d });
            var s = i(38937),
                a = i(99103),
                n = i(56717),
                r = i(13218),
                o = i(8438),
                l = i(85230),
                c = i(15253);
            let u = (t) => {
                    let { resource: e, scopeMetrics: i } = t,
                        s = i.flatMap((t) => {
                            let { metrics: e } = t;
                            return e.flatMap((t) => {
                                let { descriptor: e, dataPoints: i } = t;
                                return i.map((t) => {
                                    let { attributes: i, value: s } = t;
                                    return {
                                        name: e.name,
                                        labels: Object.entries(i)
                                            .map((t) => t.join('='))
                                            .join(', '),
                                        value: s,
                                    };
                                });
                            });
                        }),
                        a = s.map((t) => {
                            let { name: e, labels: i, value: s } = t,
                                a = { Метрика: e, Метки: i };
                            return 'number' == typeof s ? { ...a, Значение: s } : { ...a, Замеров: s.count, Сумма: s.sum, Минимум: s.min, Максимум: s.max };
                        }),
                        n = e.attributes['service.name'],
                        r = 'string' == typeof n ? ''.concat(n, '_metrics') : 'tech_metrics',
                        o = 'player' === n ? 'Метрики плеера' : 'Технические метрики',
                        l = JSON.stringify({ type: r, resource: e.attributes, scopeMetrics: i });
                    for (let { name: t, labels: e, value: i } of (console.group(''.concat(o, ' [').concat(r, ']')),
                    console.table(a, ['Метрика', 'Значение', 'Замеров', 'Сумма', 'Минимум', 'Максимум', 'Метки']),
                    s)) {
                        if ('number' == typeof i || !('buckets' in i)) continue;
                        let { boundaries: s, counts: a } = i.buckets;
                        (console.groupCollapsed('Бакеты', t, e),
                            console.table(
                                a.flatMap((t, e) => {
                                    var i, a, n, r;
                                    if (0 === t) return [];
                                    let o = null != (n = null == (i = s[e - 1]) ? void 0 : i.toFixed(2)) ? n : '−∞',
                                        l = null != (r = null == (a = s[e]) ? void 0 : a.toFixed(2)) ? r : '+∞',
                                        c = e === s.length ? ')' : ']';
                                    return [{ Бакет: e + 1, Интервал: '('.concat(o, ', ').concat(l).concat(c), 'Замеров в бакете': t }];
                                }),
                            ),
                            console.groupEnd());
                    }
                    (console.groupCollapsed('Данные пакета'), console.info(l), console.groupEnd(), console.groupEnd());
                },
                d = (t, e, i) => {
                    let { defaultExportIntervalSeconds: d, otlp: h } = t,
                        p = i ? e.get(c.c.TechMetricsExportIntervalSeconds) : null,
                        g = (0, n.F)(p) ? p : d,
                        y = new a.r({ url: h.url, headers: { 'X-Yandex-Music-Client': (0, l._)() }, timeoutMillis: Math.min(h.timeoutMillis, 1e3 * g) });
                    return new r.Y({
                        meter: new s.t(),
                        appId: (0, o.y)(),
                        transport: y,
                        exportIntervalMillis: 1e3 * g,
                        isDebugBuild: i && !0 === e.get(c.c.EnableMetricsPluginDebugMode),
                        debugSink: u,
                    });
                };
        },
        8868: (t, e, i) => {
            'use strict';
            i.d(e, { q: () => o });
            var s = i(9519),
                a = i(55532),
                n = i(86818),
                r = i(13964);
            class o extends a.X {
                async getBlockBanners(t, e) {
                    return (
                        await this.httpClient.get(
                            'promo/block/banners',
                            this.createHttpOptions({
                                timeoutKey: 'getBlockBanners',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, r.P)({ deduplicateNewReleases: t.deduplicateNewReleases, impId: t.impId }),
                            }),
                        )
                    ).json();
                }
                async getPromoAlbumInfo(t, e) {
                    return (
                        await this.httpClient.get(
                            'promo/albums/'.concat(t.albumId),
                            this.createHttpOptions({
                                timeoutKey: 'getPromoAlbumInfo',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, r.P)({ campaignId: t.campaignId }),
                            }),
                        )
                    ).json();
                }
                async getAlbumCpaId(t, e) {
                    return (
                        await this.httpClient.get(
                            'promo/albums/'.concat(t.albumId, '/cpa-id'),
                            this.createHttpOptions({ timeoutKey: 'getAlbumCpaId', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async sendFeedback(t, e) {
                    await this.httpClient.post(
                        'promo/feedback',
                        this.createHttpOptions({
                            timeoutKey: 'sendFeedback',
                            params: t,
                            signal: null == e ? void 0 : e.signal,
                            json: (0, n.F)({ reaction: t.reaction, yclid: t.yclid, campaignId: t.campaignId, trackId: t.trackId }),
                        }),
                    );
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        9176: (t, e, i) => {
            'use strict';
            i.d(e, { w: () => r });
            var s = i(9519),
                a = i(13964),
                n = i(55532);
            class r extends n.X {
                async getData(t, e) {
                    return (
                        await this.httpClient.get(
                            'labels/'.concat(t.labelId),
                            this.createHttpOptions({ timeoutKey: 'getData', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            'labels/'.concat(t.labelId, '/albums'),
                            this.createHttpOptions({
                                timeoutKey: 'getAlbums',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ page: t.page, pageSize: t.pageSize, sortBy: t.sortBy, sortOrder: t.sortOrder }),
                            }),
                        )
                    ).json();
                }
                async getArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            'labels/'.concat(t.labelId, '/artists'),
                            this.createHttpOptions({
                                timeoutKey: 'getArtists',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        10466: (t, e, i) => {
            'use strict';
            i.d(e, { n: () => n });
            var s = i(30282),
                a = i(35412);
            let n = (t, e) => async (i) => {
                let n = await t.post(i.url, {
                    json: void 0 === i.body ? void 0 : (0, a.UL)(i.body, e),
                    headers: i.headers,
                    signal: i.signal,
                    credentials: i.credentials,
                    retry: { config: s.tk },
                });
                return await n.json();
            };
        },
        11551: (t, e, i) => {
            'use strict';
            i.d(e, { u: () => r });
            var s = i(9519),
                a = i(13964),
                n = i(55532);
            class r extends n.X {
                async getCollectionKidsTracksLiked(t, e) {
                    return (
                        await this.httpClient.get(
                            'landing-blocks/collection/kids/tracks-liked',
                            this.createHttpOptions({
                                timeoutKey: 'getCollectionKidsTracksLiked',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getCollectionKidsPlaylistsLiked(t, e) {
                    return (
                        await this.httpClient.get(
                            'landing-blocks/collection/kids/playlists-liked',
                            this.createHttpOptions({
                                timeoutKey: 'getCollectionKidsPlaylistsLiked',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getCollectionKidsAlbumsLiked(t, e) {
                    return (
                        await this.httpClient.get(
                            'landing-blocks/collection/kids/albums-liked',
                            this.createHttpOptions({
                                timeoutKey: 'getCollectionKidsAlbumsLiked',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        12526: (t, e, i) => {
            var s = { './en.json': [46983, 6983], './kk.json': [64042, 4042], './ru.json': [20937, 937], './uz.json': [76707, 6707] };
            function a(t) {
                if (!i.o(s, t))
                    return Promise.resolve().then(() => {
                        var e = Error("Cannot find module '" + t + "'");
                        throw ((e.code = 'MODULE_NOT_FOUND'), e);
                    });
                var e = s[t],
                    a = e[0];
                return i.e(e[1]).then(() => i.t(a, 19));
            }
            ((a.keys = () => Object.keys(s)), (a.id = 12526), (t.exports = a));
        },
        14372: (t, e, i) => {
            'use strict';
            i.d(e, { C: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(86818);
            class r extends a.X {
                async wheelNew(t, e) {
                    let i = (0, n.F)({ context: t.context, feedbacks: t.feedbacks });
                    return (
                        await this.httpClient.post(
                            'wheel/new',
                            this.createHttpOptions({ timeoutKey: 'wheelNew', params: t, signal: null == e ? void 0 : e.signal, json: i }),
                        )
                    ).json();
                }
                async feedbacks(t, e) {
                    let i = (0, n.F)({ feedbacks: t.feedbacks });
                    await this.httpClient.post(
                        'wheel/feedbacks',
                        this.createHttpOptions({ timeoutKey: 'feedbacks', params: t, signal: null == e ? void 0 : e.signal, json: i }),
                    );
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        20049: (t, e, i) => {
            'use strict';
            i.d(e, { PW: () => n, uY: () => l, xW: () => o, ie: () => u });
            var s = i(5360),
                a = i(73898);
            let n = (t) => {
                let e = (0, s.e)(a.pL);
                for (let [i, s] of Object.entries(e)) t.headers.set(i, s);
            };
            var r = i(54020);
            let o = (t) => {
                    t.headers.has('x-request-id') || t.headers.set('x-request-id', (0, r.A)());
                },
                l = (t) => (e) => {
                    'string' == typeof t && t.length > 0 && e.headers.set('X-Yandex-Music-Crowdtest-Token', t);
                };
            var c = i(66363);
            let u = (t, e) => {
                let { cause: i } = t;
                if (((t) => 'object' == typeof t && null !== t && 'response' in t && 'request' in t)(i) || (0, c.Nh)(i)) {
                    var s;
                    let t = (null == (s = i.request.options) ? void 0 : s.headers) || i.request.originalRequestHeaders;
                    if (t instanceof Headers) {
                        t.set('x-retry-count', String(e));
                        let [i] = (t.get('x-request-id') || (0, r.A)()).split('.');
                        t.set('x-request-id', ''.concat(i, '.').concat(e));
                    }
                }
            };
        },
        21424: (t, e, i) => {
            'use strict';
            i.d(e, { k: () => s });
            let s = (t, e) => (t.langs.includes(e) ? e : t.defaultLang);
        },
        22e3: (t, e, i) => {
            'use strict';
            i.d(e, { U: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async getLumen(t, e) {
                    return (
                        await this.httpClient.get(
                            'lumen',
                            this.createHttpOptions({
                                timeoutKey: 'getLumen',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                cacheControl: null == e ? void 0 : e.cacheControl,
                                searchParams: (0, n.P)({ hash: null == t ? void 0 : t.hash }),
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        23405: (t, e, i) => {
            'use strict';
            async function s(t) {
                let { config: e } = await i(55256)('./'.concat(t, '.ts'));
                return e();
            }
            i.d(e, { B: () => s });
        },
        24041: (t, e, i) => {
            'use strict';
            i.d(e, { $: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async getMetatagById(t, e) {
                    return (
                        await this.httpClient.get(
                            'metatags/'.concat(t.id),
                            this.createHttpOptions({
                                timeoutKey: 'getMetatagById',
                                params: t,
                                searchParams: (0, n.P)({
                                    tracksCount: t.tracksCount,
                                    artistsCount: t.artistsCount,
                                    composersCount: t.composersCount,
                                    albumsCount: t.albumsCount,
                                    promotionsCount: t.promotionsCount,
                                    featuresCount: t.featuresCount,
                                    playlistsCount: t.playlistsCount,
                                    concertsCount: t.concertsCount,
                                    tracksSortBy: t.tracksSortBy,
                                    albumsSortBy: t.albumsSortBy,
                                    withLikesCount: t.withLikesCount,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getMetatagAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            'metatags/'.concat(t.id, '/albums'),
                            this.createHttpOptions({
                                timeoutKey: 'getMetatagAlbums',
                                params: t,
                                searchParams: (0, n.P)({ period: t.period, sortBy: t.sortBy, offset: t.offset, limit: t.limit }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getMetatagArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            'metatags/'.concat(t.id, '/artists'),
                            this.createHttpOptions({
                                timeoutKey: 'getMetatagArtists',
                                params: t,
                                searchParams: (0, n.P)({ period: t.period, sortBy: t.sortBy, offset: t.offset, limit: t.limit, tracksPerArtist: t.tracksPerArtist }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getMetatagPlaylists(t, e) {
                    return (
                        await this.httpClient.get(
                            'metatags/'.concat(t.id, '/playlists'),
                            this.createHttpOptions({
                                timeoutKey: 'getMetatagPlaylists',
                                params: t,
                                searchParams: (0, n.P)({ sortBy: t.sortBy, offset: t.offset, limit: t.limit, withLikesCount: t.withLikesCount }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        25454: (t, e, i) => {
            'use strict';
            i.d(e, { V: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getUserSlides(t, e) {
                    return (
                        await this.httpClient.get(
                            'recap-slides/user',
                            this.createHttpOptions({ timeoutKey: 'getUserSlides', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getArtistSlides(t, e) {
                    return (
                        await this.httpClient.get(
                            'recap-slides/artist/'.concat(t.artistId),
                            this.createHttpOptions({ timeoutKey: 'getArtistSlides', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getPodcastSlides(t, e) {
                    return (
                        await this.httpClient.get(
                            'recap-slides/podcast/'.concat(t.podcastId),
                            this.createHttpOptions({ timeoutKey: 'getPodcastSlides', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getSpecialSlides(t, e) {
                    return (
                        await this.httpClient.get(
                            'recap-slides/special/'.concat(t.campaignId),
                            this.createHttpOptions({ timeoutKey: 'getSpecialSlides', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getKidsSlides(t, e) {
                    return (
                        await this.httpClient.get(
                            'recap-slides/kids',
                            this.createHttpOptions({ timeoutKey: 'getKidsSlides', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        27114: (t, e, i) => {
            'use strict';
            i.d(e, { l: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getTopArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            'personal/top/artists/month',
                            this.createHttpOptions({ timeoutKey: 'getTopArtists', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        27253: (t, e, i) => {
            'use strict';
            i.d(e, { L: () => s });
            let s = 'mocksConfiguration';
        },
        27822: (t, e, i) => {
            'use strict';
            i.d(e, { p: () => o });
            var s = i(9519),
                a = i(55532),
                n = i(86818),
                r = i(13964);
            class o extends a.X {
                async getInstantMixedSearch(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                'search/instant/mixed',
                                this.createHttpOptions({
                                    timeoutKey: 'getInstantMixedSearch',
                                    params: t,
                                    searchParams: (0, r.P)({
                                        text: t.text,
                                        type: t.type,
                                        page: t.page,
                                        filter: t.filter,
                                        pageSize: t.pageSize,
                                        nocorrect: t.nocorrent,
                                        onlyCounters: t.onlyCounters,
                                        withLikesCount: t.withLikesCount,
                                        from: t.from,
                                        inputType: t.inputType,
                                        vocalTypes: t.vocalTypes,
                                        releaseYears: t.releaseYears,
                                        epochs: t.epochs,
                                        moods: t.moods,
                                        activities: t.activities,
                                        genres: t.genres,
                                        lyricsLanguages: t.lyricsLanguages,
                                        moodScoresFrom: t.moodScoresFrom,
                                        moodScoresTo: t.moodScoresTo,
                                        activityScoresFrom: t.activityScoresFrom,
                                        activityScoresTo: t.activityScoresTo,
                                        withBestResults: t.withBestResults,
                                        locations: t.locations,
                                    }),
                                    signal: null == e ? void 0 : e.signal,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept search.getInstantMixedSearch for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('search', 'getInstantMixedSearch', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept search.getInstantMixedSearch for addons
                }
                async sendFeedback(t, e) {
                    let i = (0, n.F)({
                        blockType: t.blockType,
                        entityId: t.entityId,
                        timestamp: t.timestamp,
                        blockPosition: t.blockPosition,
                        position: t.position,
                        searchRequestId: t.searchRequestId,
                        query: t.query,
                        page: t.page,
                        clickType: t.clickType,
                        clientNow: t.clientNow,
                        absolutePosition: t.absoluteBlockPosition,
                        clientSearchContext: t.clientSearchContext,
                        searchType: t.searchType,
                    });
                    return (
                        await this.httpClient.post(
                            'search/feedback',
                            this.createHttpOptions({ timeoutKey: 'sendFeedback', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async sendQ2vSuggestionsFeedback(t, e) {
                    let i = (0, n.F)({ events: t.events });
                    return (
                        await this.httpClient.post(
                            'search/suggestions/q2v/feedback',
                            this.createHttpOptions({ timeoutKey: 'sendQ2vSuggestionsFeedback', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        28800: (t, e, i) => {
            'use strict';
            i.d(e, { c: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async progressSync(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/sync',
                            this.createHttpOptions({
                                timeoutKey: 'progressSync',
                                params: t,
                                json: { lastSyncTimestamp: t.lastSyncTimestamp, trackStreams: t.trackStreams },
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async markAlbumFinished(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-album-finished',
                            this.createHttpOptions({
                                timeoutKey: 'markAlbumFinished',
                                params: t,
                                searchParams: (0, n.P)({ albumId: t.albumId }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async markAlbumUnfinished(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-album-unfinished',
                            this.createHttpOptions({
                                timeoutKey: 'markAlbumUnfinished',
                                params: t,
                                searchParams: (0, n.P)({ albumId: t.albumId }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async markFinished(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-finished',
                            this.createHttpOptions({
                                timeoutKey: 'markFinished',
                                params: t,
                                searchParams: (0, n.P)({ trackId: t.trackId }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async markUnfinished(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-unfinished',
                            this.createHttpOptions({
                                timeoutKey: 'markUnfinished',
                                params: t,
                                searchParams: (0, n.P)({ trackId: t.trackId }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async progressSaveCurrent(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/save-current',
                            this.createHttpOptions({
                                timeoutKey: 'progressSaveCurrent',
                                params: t,
                                searchParams: (0, n.P)({
                                    trackId: t.trackId,
                                    positionSec: t.positionSec,
                                    trackLengthSec: t.trackLengthSec,
                                    finished: t.finished,
                                    timestamp: t.timestamp,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        29636: (t, e, i) => {
            'use strict';
            i.d(e, { w: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(86818);
            class r extends a.X {
                async createRoom(t, e) {
                    return (
                        await this.httpClient.post('wave/rooms', this.createHttpOptions({ timeoutKey: 'createRoom', params: t, signal: null == e ? void 0 : e.signal }))
                    ).json();
                }
                async getRooms(t, e) {
                    return (
                        await this.httpClient.get('wave/rooms', this.createHttpOptions({ timeoutKey: 'getRooms', params: t, signal: null == e ? void 0 : e.signal }))
                    ).json();
                }
                async getRoomById(t, e) {
                    return (
                        await this.httpClient.get(
                            'wave/rooms/'.concat(t.roomId),
                            this.createHttpOptions({ timeoutKey: 'getRoomById', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async resolveRoomBySeeds(t, e) {
                    return (
                        await this.httpClient.put(
                            'wave/rooms/resolve',
                            this.createHttpOptions({
                                timeoutKey: 'resolveRoomBySeeds',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                json: (0, n.F)({ seeds: t.seeds }),
                            }),
                        )
                    ).json();
                }
                async editRoom(t, e) {
                    let i = (0, n.F)({ name: t.name });
                    return (
                        await this.httpClient.put(
                            'wave/rooms/'.concat(t.roomId),
                            this.createHttpOptions({ timeoutKey: 'editRoom', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async enterRoom(t, e) {
                    return (
                        await this.httpClient.put(
                            'wave/rooms/'.concat(t.roomId, '/enter'),
                            this.createHttpOptions({ timeoutKey: 'enterRoom', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async exitRoom(t, e) {
                    await this.httpClient.put(
                        'wave/rooms/'.concat(t.roomId, '/exit'),
                        this.createHttpOptions({ timeoutKey: 'exitRoom', params: t, signal: null == e ? void 0 : e.signal }),
                    );
                }
                async getWavesBatch(t, e) {
                    return (
                        await this.httpClient.put(
                            'wave/v1/waves/get-batch',
                            this.createHttpOptions({ timeoutKey: 'getWavesBatch', params: t, signal: null == e ? void 0 : e.signal, json: (0, n.F)({ waves: t.waves }) }),
                        )
                    ).json();
                }
                async createShare(t, e) {
                    return (
                        await this.httpClient.put(
                            'wave/v1/shares',
                            this.createHttpOptions({ timeoutKey: 'createShare', params: t, signal: null == e ? void 0 : e.signal, json: (0, n.F)({ seeds: t.seeds }) }),
                        )
                    ).json();
                }
                async getShare(t, e) {
                    return (
                        await this.httpClient.get(
                            'wave/v1/shares/'.concat(encodeURIComponent(t.shareId)),
                            this.createHttpOptions({ timeoutKey: 'getShare', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        30868: (t, e, i) => {
            'use strict';
            i.d(e, { b: () => r });
            var s = i(9519),
                a = i(13964),
                n = i(55532);
            class r extends n.X {
                async getArtistTracks(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        var s, i;
                        return (
                            await this.httpClient.get(
                                'artists/'.concat(t.artistId, '/tracks'),
                                this.createHttpOptions({
                                    timeoutKey: 'getArtistTracks',
                                    params: t,
                                    signal: null == e ? void 0 : e.signal,
                                    searchParams: (0, a.P)({
                                        'sort-by': null == (s = t.sort) ? void 0 : s.sortBy,
                                        'sort-order': null == (i = t.sort) ? void 0 : i.sortOrder,
                                        page: t.page,
                                        pageSize: t.pageSize,
                                    }),
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept artists.getArtistTracks for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getArtistTracks', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept artists.getArtistTracks for addons
                }
                async getArtistTrackIds(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                'artists/'.concat(t.artistId, '/track-ids'),
                                this.createHttpOptions({
                                    timeoutKey: 'getArtistTrackIds',
                                    params: t,
                                    signal: null == e ? void 0 : e.signal,
                                    searchParams: (0, a.P)({ page: t.page, pageSize: t.pageSize }),
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept artists.getArtistTrackIds for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getArtistTrackIds', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept artists.getArtistTrackIds for addons
                }
                async getSafeDirectAlbums(t, e) {
                    var i, s;
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/safe-direct-albums'),
                            this.createHttpOptions({
                                timeoutKey: 'getSafeDirectAlbums',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({
                                    'sort-by': null == (i = t.sort) ? void 0 : i.sortBy,
                                    'sort-order': null == (s = t.sort) ? void 0 : s.sortOrder,
                                    limit: t.limit,
                                }),
                            }),
                        )
                    ).json();
                }
                async getBriefInfo(t, e) {
                    // for PulseSync: BEGIN intercept artists.getBriefInfo and publish artist metadata
                    // for PulseSync WebHost: BEGIN wrap the upstream entity request for addon interception and publication
                    const pulseSyncOriginal = async (t, e) => {
                        let pulseSyncEntity = await (
                            await this.httpClient.get(
                                'artists/'.concat(t.artistId, '/brief-info'),
                                this.createHttpOptions({
                                    timeoutKey: 'getBriefInfo',
                                    params: t,
                                    signal: null == e ? void 0 : e.signal,
                                    searchParams: (0, a.P)({
                                        popularTracksCount: t.popularTracksCount,
                                        useClipDataFormat: t.useClipDataFormat,
                                        discographyBlockEnabled: t.discographyBlockEnabled,
                                        fetchPlaylistLikesCounts: t.fetchPlaylistLikesCounts,
                                    }),
                                }),
                            )
                        ).json();
                        return pulseSyncEntity;
                    };
                    // for PulseSync WebHost: END wrap the upstream entity request for addon interception and publication
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getBriefInfo', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    if (!window.pulsesyncApi?.isInternalResourceCall?.(e)) window.pulsesyncApi?.publishPageEntity?.('artist', pulseSyncResponse, void 0, !0);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept artists.getBriefInfo and publish artist metadata
                }
                async getAboutArtist(t, e) {
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/about-artist'),
                            this.createHttpOptions({ timeoutKey: 'getAboutArtist', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getSimilarArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/similar'),
                            this.createHttpOptions({ timeoutKey: 'getSimilarArtists', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getDiscographyAlbums(t, e) {
                    var i, s;
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/discography-albums'),
                            this.createHttpOptions({
                                timeoutKey: 'getDiscographyAlbums',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    'sort-by': null == (i = t.sort) ? void 0 : i.sortBy,
                                    'sort-order': null == (s = t.sort) ? void 0 : s.sortOrder,
                                }),
                            }),
                        )
                    ).json();
                }
                async getDirectAlbums(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        var s, i;
                        return (
                            await this.httpClient.get(
                                'artists/'.concat(t.artistId, '/direct-albums'),
                                this.createHttpOptions({
                                    timeoutKey: 'getDirectAlbums',
                                    params: t,
                                    signal: null == e ? void 0 : e.signal,
                                    searchParams: (0, a.P)({
                                        page: t.page,
                                        pageSize: t.pageSize,
                                        'sort-by': null == (s = t.sort) ? void 0 : s.sortBy,
                                        'sort-order': null == (i = t.sort) ? void 0 : i.sortOrder,
                                    }),
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept artists.getDirectAlbums for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getDirectAlbums', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept artists.getDirectAlbums for addons
                }
                async getAlsoAlbums(t, e) {
                    var i, s;
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/also-albums'),
                            this.createHttpOptions({
                                timeoutKey: 'getAlsoAlbums',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    'sort-by': null == (i = t.sort) ? void 0 : i.sortBy,
                                    'sort-order': null == (s = t.sort) ? void 0 : s.sortOrder,
                                }),
                            }),
                        )
                    ).json();
                }
                async getConcerts(t, e) {
                    let i = await this.httpClient.get(
                        'artists/'.concat(t.artistId, '/concerts'),
                        this.createHttpOptions({
                            timeoutKey: 'getConcerts',
                            params: { ...t, common: { ...t, withoutInvocationInfo: !1 } },
                            signal: null == e ? void 0 : e.signal,
                            searchParams: (0, a.P)({ locations: t.locations }),
                        }),
                    );
                    return (await i.json()).result;
                }
                async getFamiliarYouInfo(t, e) {
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/familiar-you/info'),
                            this.createHttpOptions({
                                timeoutKey: 'getFamiliarYouInfo',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ withWaveInfo: t.withWaveInfo, withCollectionInfo: t.withCollectionInfo }),
                            }),
                        )
                    ).json();
                }
                async getFamiliarYou(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                'artists/'.concat(t.artistId, '/familiar-you'),
                                this.createHttpOptions({
                                    timeoutKey: 'getFamiliarYou',
                                    params: t,
                                    signal: null == e ? void 0 : e.signal,
                                    searchParams: (0, a.P)({
                                        waveTracksLimit: t.waveTracksLimit,
                                        collectionTracksLimit: t.collectionTracksLimit,
                                        collectionAlbumsLimit: t.collectionAlbumsLimit,
                                        withIds: t.withIds,
                                    }),
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept artists.getFamiliarYou for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getFamiliarYou', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept artists.getFamiliarYou for addons
                }
                async getDisclaimer(t, e) {
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/disclaimer'),
                            this.createHttpOptions({ timeoutKey: 'getDisclaimer', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getTrailer(t, e) {
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/trailer'),
                            this.createHttpOptions({ timeoutKey: 'getTrailer', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getInfo(t, e) {
                    // for PulseSync: BEGIN intercept artists.getInfo and publish artist metadata
                    // for PulseSync WebHost: BEGIN wrap the upstream entity request for addon interception and publication
                    const pulseSyncOriginal = async (t, e) => {
                        let pulseSyncEntity = await (
                            await this.httpClient.get(
                                'artists/'.concat(t.artistId, '/info'),
                                this.createHttpOptions({ timeoutKey: 'getInfo', params: t, signal: null == e ? void 0 : e.signal }),
                            )
                        ).json();
                        return pulseSyncEntity;
                    };
                    // for PulseSync WebHost: END wrap the upstream entity request for addon interception and publication
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getInfo', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    if (!window.pulsesyncApi?.isInternalResourceCall?.(e))
                        window.pulsesyncApi?.publishPageEntity?.('artist', pulseSyncResponse, () => this.getBriefInfo(t, e));
                    return pulseSyncResponse;
                    // for PulseSync: END intercept artists.getInfo and publish artist metadata
                }
                async getSkeleton(t, e) {
                    // for PulseSync: BEGIN intercept artists.getSkeleton for addons
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                'artists/'.concat(t.artistId, '/skeletons/').concat(t.skeletonId),
                                this.createHttpOptions({ timeoutKey: 'getSkeleton', params: t, signal: null == e ? void 0 : e.signal }),
                            )
                        ).json();
                    };
                    return window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getSkeleton', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    // for PulseSync: END intercept artists.getSkeleton for addons
                }
                async getClips(t, e) {
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/blocks/artist-clips'),
                            this.createHttpOptions({
                                timeoutKey: 'getClips',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getDonation(t, e) {
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/blocks/artist-donation'),
                            this.createHttpOptions({ timeoutKey: 'getDonation', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getArtistLinks(t, e) {
                    return (
                        await this.httpClient.get(
                            'artists/'.concat(t.artistId, '/artist-links'),
                            this.createHttpOptions({ timeoutKey: 'getArtistLinks', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        31015: (t, e, i) => {
            'use strict';
            i.d(e, { wS: () => o });
            var s = i(94846),
                a = i(16399),
                n = i(42668);
            let r = [s.$, a.Y].map((t) =>
                t
                    .split(n.B)
                    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
                    .join('[a-z]+'),
            );
            function o(t) {
                let e,
                    i,
                    s,
                    a = { enabled: !1 },
                    n = (t) => !!t && new URL(t.scriptURL).href === i.href,
                    r = () => {
                        let t = null == e ? void 0 : e.controller;
                        return t && n(t) ? t : void 0;
                    },
                    o = (t) => {
                        let e = { type: 'SET_CACHE_CONFIG', payload: a };
                        t.postMessage(e);
                    },
                    l = () => {
                        let t = null == e ? void 0 : e.controller;
                        t && (!a.enabled || n(t)) && o(t);
                    },
                    c = async (t, e) =>
                        new Promise((i, s) => {
                            if (e.aborted) return void s(e.reason);
                            let a = setTimeout(() => {
                                    (l(), s(Error('Service worker did not take control of this page')));
                                }, 1e4),
                                n = () => {
                                    (l(), s(e.reason));
                                },
                                o = () => {
                                    let t = r();
                                    t && (l(), i(t));
                                };
                            function l() {
                                (clearTimeout(a), t.removeEventListener('controllerchange', o), e.removeEventListener('abort', n));
                            }
                            (e.addEventListener('abort', n, { once: !0 }), t.addEventListener('controllerchange', o), o());
                        });
                return {
                    initialize: () => {
                        !e &&
                            'undefined' != typeof navigator &&
                            'undefined' != typeof location &&
                            'serviceWorker' in navigator &&
                            ((i = new URL(t, location.href)),
                            (e = navigator.serviceWorker).addEventListener('controllerchange', l),
                            e.addEventListener('message', (t) => {
                                var e;
                                let i = r();
                                (null == (e = t.data) ? void 0 : e.type) === 'GET_CACHE_CONFIG' && i && t.source === i && o(i);
                            }));
                    },
                    start: async (i) => {
                        null == s || s.abort();
                        let u = new AbortController(),
                            { signal: d } = u;
                        ((s = u), (a = { enabled: !0, puid: i }));
                        try {
                            if (!e) throw Error('Service worker is not initialized');
                            if (!r()) {
                                let i = await e.getRegistrations();
                                if (d.aborted) return;
                                i.some((t) => location.href.startsWith(t.scope) && [t.active, t.waiting, t.installing].some(n)) || (await e.register(t));
                            }
                            if (d.aborted) return;
                            let i = await c(e, d);
                            if (d.aborted) return;
                            o(i);
                        } catch (t) {
                            if (d.aborted) return;
                            throw ((a = { enabled: !1 }), l(), t);
                        } finally {
                            s === u && (s = void 0);
                        }
                    },
                    stop: async () => (null == s || s.abort(), (s = void 0), (a = { enabled: !1 }), l(), Promise.resolve()),
                };
            }
            new RegExp('^(?:'.concat(r.join('|'), ')$'));
        },
        32030: (t, e, i) => {
            'use strict';
            i.d(e, { L: () => o });
            var s = i(9519),
                a = i(89916),
                n = i(55532),
                r = i(13964);
            class o extends n.X {
                async getStorageData(t, e) {
                    let { formatFlags: i, direct: s, preview: a, canUseStreaming: n, tsInSeconds: o, sign: l, debug: c, isAliceRequester: u, requireMp3Link: d } = t;
                    return (
                        await this.httpClient.get(
                            'tracks/'.concat(t.trackId, '/download-info'),
                            this.createHttpOptions({
                                timeoutKey: 'getStorageData',
                                params: t,
                                searchParams: (0, r.P)({
                                    formatFlags: i,
                                    debug: c,
                                    preview: a,
                                    direct: s,
                                    isAliceRequester: u,
                                    requireMp3Link: d,
                                    canUseStreaming: n,
                                    ts: o,
                                    sign: l,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getTracksMeta(t, e) {
                    // for PulseSync: BEGIN restore substituted track fields and intercept tracks.getTracksMeta
                    // for PulseSync WebHost: BEGIN wrap the upstream track metadata request for substitution and addon hooks
                    const pulseSyncOriginal = async (t, e) => {
                        let s = await (
                            await this.httpClient.post(
                                'tracks',
                                this.createHttpOptions({
                                    timeoutKey: 'getTracksMeta',
                                    params: t,
                                    body: (function (t) {
                                        let e = new FormData();
                                        return (
                                            Object.getOwnPropertyNames(t).forEach((s) => {
                                                let i = t[s];
                                                (('number' == typeof i || 'string' == typeof i || 'boolean' == typeof i) && e.append(s, String(i)),
                                                    Array.isArray(i) &&
                                                        i.forEach((t) => {
                                                            ('number' == typeof t || 'string' == typeof t) && e.append(s, String(t));
                                                        }));
                                            }),
                                            e
                                        );
                                    })({ trackIds: t.trackIds, removeDuplicates: t.removeDuplicates || !1, withProgress: t.withProgress, withMixData: t.withMixData }),
                                    signal: null == e ? void 0 : e.signal,
                                }),
                            )
                        ).json();
                        s = s.map((t) => ({ ...t }));
                        return (
                            s.forEach((t) => {
                                (t.substituted &&
                                    ((t.isSubstituted = !0),
                                    (t.artists = t.substituted.artists ?? t.artists),
                                    (t.ogImage = t.substituted.ogImage ?? t.substituted.coverUri ?? t.ogImage),
                                    (t.title = t.substituted.title ?? t.title),
                                    (t.derivedColors = t.substituted.derivedColors ?? t.derivedColors),
                                    (t.version = t.substituted.version ?? t.version),
                                    (t.disclaimers = Array.from(
                                        new Set([...(t.disclaimers ?? []), 'substitutedIcon:pulsesync-substituted', 'descriptionText:pulsesync-substituted']),
                                    ))),
                                    (t.coverUri =
                                        t.substituted?.coverUri ||
                                        t.substituted?.ogImage ||
                                        t.substituted?.cover?.uri ||
                                        t.substituted?.albums?.[0]?.coverUri ||
                                        t.albums?.[0]?.coverUri ||
                                        t.ogImage ||
                                        t.cover?.uri ||
                                        t.coverUri));
                            }),
                            s
                        );
                    };
                    // for PulseSync WebHost: END wrap the upstream track metadata request for substitution and addon hooks
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('tracks', 'getTracksMeta', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END restore substituted track fields and intercept tracks.getTracksMeta
                }
                async getTrack(t, e) {
                    return (
                        await this.httpClient.get(
                            'tracks/v2/tracks/'.concat(t.trackId),
                            this.createHttpOptions({ timeoutKey: 'getTrack', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getTracksBatch(t, e) {
                    return (
                        await this.httpClient.put(
                            'tracks/v2/tracks/get-batch',
                            this.createHttpOptions({ timeoutKey: 'getTracksBatch', params: t, json: { trackIds: t.trackIds }, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getFullInfoTrack(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let s = t.albumId ? ''.concat(t.trackId, ':').concat(t.albumId) : t.trackId;
                        return (
                            await this.httpClient.get(
                                'tracks/'.concat(s, '/full-info'),
                                this.createHttpOptions({ timeoutKey: 'getFullInfoTrack', params: t, signal: null == e ? void 0 : e.signal }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept tracks.getFullInfoTrack for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('tracks', 'getFullInfoTrack', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept tracks.getFullInfoTrack for addons
                }
                async getFullInfoTrackWithEtag(t, e) {
                    // for PulseSync WebHost: BEGIN intercept tracks.getFullInfoTrackWithEtag for addons
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let s = t.albumId ? ''.concat(t.trackId, ':').concat(t.albumId) : t.trackId,
                            i = this.createHttpOptions({ timeoutKey: 'getFullInfoTrackWithEtag', params: t, signal: null == e ? void 0 : e.signal });
                        t.ifNoneMatch && i.headers && (i.headers['if-none-match'] = t.ifNoneMatch);
                        let n = await this.httpClient.get('tracks/'.concat(s, '/full-info'), i);
                        const pulseSyncResponse =
                            n.statusCode === a.X1.NOT_MODIFIED ? { notModified: !0, etag: n.headers.etag } : { notModified: !1, data: await n.json(), etag: n.headers.etag };
                        return pulseSyncResponse;
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('tracks', 'getFullInfoTrackWithEtag', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept tracks.getFullInfoTrackWithEtag for addons
                }
                async getFullDescriptionTrack(t, e) {
                    return (
                        await this.httpClient.get(
                            'tracks/'.concat(t.trackId, '/supplement'),
                            this.createHttpOptions({ timeoutKey: 'getFullDescriptionTrack', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getCredits(t, e) {
                    return (
                        await this.httpClient.get(
                            'tracks/'.concat(t.trackId, '/credits'),
                            this.createHttpOptions({ timeoutKey: 'getCredits', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getDisclaimer(t, e) {
                    return (
                        await this.httpClient.get(
                            'tracks/'.concat(t.trackId, '/disclaimer'),
                            this.createHttpOptions({ timeoutKey: 'getDisclaimer', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getTrailer(t, e) {
                    return (
                        await this.httpClient.get(
                            'tracks/'.concat(t.trackId, '/trailer'),
                            this.createHttpOptions({ timeoutKey: 'getTrailer', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getLyrics(t, e) {
                    return (
                        await this.httpClient.get(
                            'tracks/'.concat(t.trackId, '/lyrics'),
                            this.createHttpOptions({
                                timeoutKey: 'getLyrics',
                                params: t,
                                searchParams: (0, r.P)({ sign: t.sign, timeStamp: t.timeStamp, format: t.format }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        33850: (t, e, i) => {
            'use strict';
            i.d(e, { H: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getMetatags(t, e) {
                    return (
                        await this.httpClient.get(
                            'landing3/metatags',
                            this.createHttpOptions({ timeoutKey: 'getMetatags', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getChart(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get('landing3/chart', this.createHttpOptions({ timeoutKey: 'getChart', params: t, signal: null == e ? void 0 : e.signal }))
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept landing3.getChart for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('landing3', 'getChart', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept landing3.getChart for addons
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        35486: (t, e, i) => {
            'use strict';
            i.d(e, { L: () => o });
            var s = i(9519),
                a = i(55532),
                n = i(86818),
                r = i(13964);
            class o extends a.X {
                async sync(t, e) {
                    return (
                        await this.httpClient.post(
                            'collection/sync',
                            this.createHttpOptions({
                                timeoutKey: 'sync',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                json: (0, n.F)({
                                    likedAlbums: t.likedAlbums,
                                    likedArtists: t.likedArtists,
                                    likedClips: t.likedClips,
                                    likedTracks: t.likedTracks,
                                    likedWaves: t.likedWaves,
                                    presavedAlbums: t.presavedAlbums,
                                    ownPlaylists: t.ownPlaylists,
                                    likedPlaylists: t.likedPlaylists,
                                }),
                            }),
                        )
                    ).json();
                }
                async likeWaves(t, e) {
                    return (
                        await this.httpClient.post(
                            'collection/v1/waves/like',
                            this.createHttpOptions({ timeoutKey: 'likeWaves', params: t, signal: null == e ? void 0 : e.signal, json: (0, n.F)({ waves: t.waves }) }),
                        )
                    ).json();
                }
                async unlikeWaves(t, e) {
                    return (
                        await this.httpClient.post(
                            'collection/v1/waves/unlike',
                            this.createHttpOptions({ timeoutKey: 'unlikeWaves', params: t, signal: null == e ? void 0 : e.signal, json: (0, n.F)({ waves: t.waves }) }),
                        )
                    ).json();
                }
                async getWaves(t, e) {
                    return (
                        await this.httpClient.get(
                            'collection/v1/waves',
                            this.createHttpOptions({
                                timeoutKey: 'getWaves',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, r.P)({
                                    filter: null == t ? void 0 : t.filter,
                                    size: null == t ? void 0 : t.size,
                                    pageToken: null == t ? void 0 : t.pageToken,
                                }),
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        39964: (t, e, i) => {
            'use strict';
            i.d(e, { s: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async uploadFile(t, e) {
                    return (
                        await this.httpClient.post(
                            t.url,
                            this.createHttpOptions(
                                {
                                    timeoutKey: 'uploadFile',
                                    params: t,
                                    body: t.formData,
                                    excludeHeaders: ['x-request-id', 'x-retry-count'],
                                    signal: null == e ? void 0 : e.signal,
                                },
                                { withoutHeaders: !0 },
                            ),
                        )
                    ).json();
                }
                async reportForPromo(t, e) {
                    await this.httpClient.get(
                        t,
                        this.createHttpOptions(
                            { timeoutKey: 'reportForPromo', excludeHeaders: ['x-request-id', 'x-retry-count'], signal: null == e ? void 0 : e.signal },
                            { withoutHeaders: !0 },
                        ),
                    );
                }
                async getLyricsText(t, e) {
                    return (
                        await this.httpClient.get(
                            t,
                            this.createHttpOptions(
                                { timeoutKey: 'getLyricsText', excludeHeaders: ['x-request-id', 'x-retry-count'], signal: null == e ? void 0 : e.signal },
                                { withoutHeaders: !0 },
                            ),
                        )
                    ).text();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        42159: (t, e, i) => {
            'use strict';
            i.d(e, { M: () => r });
            var s = i(35412),
                a = i(51646),
                n = i(94746);
            let r = (t, e, i) => {
                let r,
                    o = (t) => {
                        r = void 0;
                        try {
                            i.error('[PlayerMetricsReporter] Failed to initialize player metrics reporter', { error: (0, s.y0)(t) });
                        } catch (t) {}
                    };
                null == t || t.catch(o);
                try {
                    t &&
                        (r =
                            null == e
                                ? void 0
                                : e.createReporter('player', {
                                      allowedLabels: { content_type: Object.values(a.r), extra_track_type: Object.values(n.p).map((t) => t.toLowerCase()) },
                                  }));
                } catch (t) {
                    o(t);
                }
                return {
                    send: (t) => {
                        null == r || r.send(t);
                    },
                };
            };
        },
        42953: (t, e, i) => {
            'use strict';
            i.d(e, { P: () => a });
            let s = [5e3, 1e4, 2e4, 3e4];
            function a(t) {
                let e,
                    i,
                    { probe: a, probeTimeoutMs: n = 5e3 } = t,
                    r = !1 === navigator.onLine ? 'offline' : 'unknown',
                    o = !1,
                    l = 0,
                    c = new Set();
                function u(t) {
                    r !== t && ((r = t), c.forEach((t) => t(r)));
                }
                function d() {
                    e && (clearTimeout(e), (e = void 0));
                }
                function h() {
                    i && (clearTimeout(i.timeout), i.controller.abort(), (i = void 0));
                }
                function p() {
                    if (o) return;
                    d();
                    let t = s[Math.min(l, s.length - 1)];
                    ((l += 1),
                        (e = setTimeout(() => {
                            ((e = void 0), g());
                        }, t)));
                }
                function g() {
                    if (o || i) return;
                    d();
                    let t = new AbortController(),
                        e = {
                            controller: t,
                            timeout: setTimeout(() => {
                                i === e && (t.abort(), (i = void 0), u('offline'), p());
                            }, n),
                        };
                    ((i = e),
                        a(t.signal)
                            .then(() => {
                                o || i !== e || (clearTimeout(e.timeout), (i = void 0), (l = 0), u('online'));
                            })
                            .catch(() => {
                                o || i !== e || (clearTimeout(e.timeout), (i = void 0), u('offline'), p());
                            }));
                }
                function y() {
                    (d(), h(), u('offline'));
                }
                function m() {
                    (d(), g());
                }
                return (
                    window.addEventListener('offline', y),
                    window.addEventListener('online', m),
                    'unknown' === r && g(),
                    {
                        getStatus: () => r,
                        subscribe: (t) => (
                            c.add(t),
                            () => {
                                c.delete(t);
                            }
                        ),
                        dispose: () => {
                            ((o = !0), window.removeEventListener('offline', y), window.removeEventListener('online', m), d(), h(), c.clear());
                        },
                    }
                );
            }
        },
        43540: (t, e, i) => {
            'use strict';
            i.d(e, { V: () => a });
            var s = i(9519);
            class a {
                setPassportUid(t) {
                    let e = this.executionContext.getStore();
                    (void 0 !== e && (e.puid = t), (this.passportUid = t));
                }
                getPassportUid() {
                    return this.passportUid;
                }
                constructor(t) {
                    ((0, s._)(this, 'executionContext', void 0), (0, s._)(this, 'passportUid', void 0), (this.executionContext = t));
                }
            }
        },
        44698: (t, e, i) => {
            'use strict';
            i.d(e, { P: () => r });
            var s = i(9519),
                a = i(10285),
                n = i(42668);
            class r {
                setRedirectUrl(t) {
                    let { pathname: e, host: i, searchParams: s, tld: a } = t;
                    ((this.host = null != i ? i : this.host),
                        (this.tld = null != a ? a : this.tld),
                        (this.searchParams = null != s ? s : this.searchParams),
                        (this.pathname = null != e ? e : this.pathname));
                }
                setRedirectHandler(t) {
                    this.redirect = t;
                }
                setPassportOriginResolver(t) {
                    this.passportOriginResolver = t;
                }
                get passportOrigin() {
                    var t, e;
                    return null != (e = null == (t = this.passportOriginResolver) ? void 0 : t.call(this)) ? e : this.config.passportCredentials.origin;
                }
                getPassportHostWithTld(t, e) {
                    if (!t || !e) return;
                    let {
                        passportCredentials: { host: i },
                    } = this.config;
                    return (0, a.r)(i, this.tld, n.B);
                }
                get passportLogin() {}
                get yandexUid() {}
                observe(t) {}
                disconnect() {}
                constructor(t, e) {
                    ((0, s._)(this, 'storage', void 0),
                        (0, s._)(this, 'config', void 0),
                        (0, s._)(this, 'pathname', void 0),
                        (0, s._)(this, 'searchParams', void 0),
                        (0, s._)(this, 'host', void 0),
                        (0, s._)(this, 'tld', void 0),
                        (0, s._)(this, 'redirect', void 0),
                        (0, s._)(this, 'passportOriginResolver', void 0),
                        (this.storage = t),
                        (this.config = e),
                        (this.pathname = ''),
                        (this.searchParams = ''),
                        (this.host = ''),
                        (this.tld = ''),
                        (this.redirect = () => {}));
                }
            }
        },
        44702: (t, e, i) => {
            'use strict';
            i.d(e, { $: () => a });
            var s = i(55956);
            let a = (t) => {
                switch (t) {
                    case 'win32':
                        return s.V.WINDOWS;
                    case 'darwin':
                        return s.V.MACOS;
                    case 'linux':
                        return s.V.LINUX;
                }
                return null;
            };
        },
        44928: (t, e, i) => {
            'use strict';
            i.d(e, { _: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async getAvailabilityTracks(t, e) {
                    return (
                        await this.httpClient.post(
                            'availability/tracks',
                            this.createHttpOptions({
                                timeoutKey: 'getAvailabilityTracks',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, n.P)({ trackIds: t.trackIds }),
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        46414: (t, e, i) => {
            'use strict';
            i.d(e, { Z: () => l });
            var s = i(9519);
            let a = (t) => ({ sessionId: t.radioSessionId, seeds: t.seeds, feedbacks: t.feedbacks });
            var n = i(13964),
                r = i(86818),
                o = i(55532);
            class l extends o.X {
                createSessionRequestHeaders(t) {
                    let e = this.createRequestHeaders({ params: t });
                    return (
                        void 0 !== t.contentType && (e['X-Yandex-Music-Content-Type'] = t.contentType),
                        t.aiContentReductionEnabled && (e['X-Yandex-Music-AI-Content-Rate'] = 'reduced'),
                        e
                    );
                }
                async getStationInfo(t, e) {
                    return (
                        await this.httpClient.get(
                            'rotor/station/'.concat(t.stationId, '/info'),
                            this.createHttpOptions({ timeoutKey: 'getStationInfo', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async sessionNew(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        var s;
                        let i = null == (s = t.sessions) ? void 0 : s.map(a),
                            n = (0, r.F)({
                                seeds: t.seeds,
                                queue: t.queue,
                                includeTracksInResponse: t.includeTracksInResponse,
                                trackToStartFrom: t.trackToStartFrom,
                                clientRemoteType: t.clientRemoteType,
                                incognito: t.incognito,
                                child: t.child,
                                allowExplicit: t.allowExplicit,
                                aliceExperiments: t.aliceExperiments,
                                djData: t.djData,
                                useIchwill: t.useIchwill,
                                includeWaveModel: t.includeWaveModel,
                                interactive: t.interactive,
                                sessions: i,
                            });
                        return (
                            await this.httpClient.post(
                                'rotor/session/new',
                                this.createHttpOptions({
                                    timeoutKey: 'sessionNew',
                                    params: t,
                                    headers: this.createSessionRequestHeaders(t),
                                    json: n,
                                    signal: null == e ? void 0 : e.signal,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept rotor.sessionNew for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionNew', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept rotor.sessionNew for addons
                }
                async sessionClone(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        var s;
                        let i = null == (s = t.sessions) ? void 0 : s.map(a),
                            n = (0, r.F)({
                                queue: t.queue,
                                includeTracksInResponse: t.includeTracksInResponse,
                                trackToStartFrom: t.trackToStartFrom,
                                clientRemoteType: t.clientRemoteType,
                                incognito: t.incognito,
                                child: t.child,
                                allowExplicit: t.allowExplicit,
                                aliceExperiments: t.aliceExperiments,
                                djData: t.djData,
                                useIchwill: t.useIchwill,
                                includeWaveModel: t.includeWaveModel,
                                interactive: t.interactive,
                                sessions: i,
                            });
                        return (
                            await this.httpClient.post(
                                'rotor/session/'.concat(t.radioSessionId, '/clone'),
                                this.createHttpOptions({
                                    timeoutKey: 'sessionClone',
                                    params: t,
                                    headers: this.createSessionRequestHeaders(t),
                                    json: n,
                                    signal: null == e ? void 0 : e.signal,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept rotor.sessionClone for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionClone', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept rotor.sessionClone for addons
                }
                async sessionTracks(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        var s;
                        let i = (0, r.F)({
                            queue: t.queue,
                            aliceExperiments: t.aliceExperiments,
                            djData: t.djData,
                            useIchwill: t.useIchwill,
                            feedbacks: t.feedbacks,
                            sessions: (null == (s = t.sessions) ? void 0 : s.length) ? t.sessions.map(a) : void 0,
                        });
                        return (
                            await this.httpClient.post(
                                'rotor/session/'.concat(t.radioSessionId, '/tracks'),
                                this.createHttpOptions({
                                    timeoutKey: 'sessionTracks',
                                    params: t,
                                    headers: this.createSessionRequestHeaders(t),
                                    json: i,
                                    signal: null == e ? void 0 : e.signal,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept rotor.sessionTracks for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionTracks', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept rotor.sessionTracks for addons
                }
                async sessionFeedback(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let s = (0, r.F)({ event: t.feedback.event, batchId: t.feedback.batchId, from: t.feedback.from });
                        return (
                            await this.httpClient.post(
                                'rotor/session/'.concat(t.radioSessionId, '/feedback/'),
                                this.createHttpOptions({ timeoutKey: 'sessionFeedback', params: t, json: s, signal: null == e ? void 0 : e.signal }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept rotor.sessionFeedback for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionFeedback', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept rotor.sessionFeedback for addons
                }
                async sessionFeedbacks(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let s = {
                            feedbacks: t.feedbacks.map((t) => {
                                let { event: e, batchId: s, from: i } = t;
                                return (0, r.F)({ event: e, batchId: s, from: i });
                            }),
                        };
                        return (
                            await this.httpClient.post(
                                'rotor/session/'.concat(t.radioSessionId, '/feedbacks/'),
                                this.createHttpOptions({ timeoutKey: 'sessionFeedbacks', params: t, json: s, signal: null == e ? void 0 : e.signal }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept rotor.sessionFeedbacks for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionFeedbacks', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept rotor.sessionFeedbacks for addons
                }
                async sessionsFeedbacks(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let s = t.sessions.map(a);
                        return (
                            await this.httpClient.post(
                                'rotor/sessions/feedbacks/',
                                this.createHttpOptions({ timeoutKey: 'sessionsFeedbacks', params: t, json: { sessions: s }, signal: null == e ? void 0 : e.signal }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept rotor.sessionsFeedbacks for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionsFeedbacks', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept rotor.sessionsFeedbacks for addons
                }
                async waveLast(t, e) {
                    return (
                        await this.httpClient.get('rotor/wave/last', this.createHttpOptions({ timeoutKey: 'waveLast', params: t, signal: null == e ? void 0 : e.signal }))
                    ).json();
                }
                async waveSettings(t, e) {
                    return (
                        await this.httpClient.get(
                            'rotor/wave/settings',
                            this.createHttpOptions({
                                timeoutKey: 'waveSettings',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, n.P)({ seeds: null == t ? void 0 : t.seeds }),
                            }),
                        )
                    ).json();
                }
                async waveLastReset(t, e) {
                    return (
                        await this.httpClient.post(
                            'rotor/wave/last/reset',
                            this.createHttpOptions({ timeoutKey: 'waveLastReset', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getGenerativeInfo(t, e) {
                    return (
                        await this.httpClient.get(
                            'rotor/station/'.concat(t.stationId, '/stream'),
                            this.createHttpOptions({ timeoutKey: 'getGenerativeInfo', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async stationFeedback(t, e) {
                    return (
                        await this.httpClient.post(
                            'rotor/station/'.concat(t.stationId, '/feedback'),
                            this.createHttpOptions({
                                timeoutKey: 'stationFeedback',
                                params: t,
                                json: (0, r.F)({ type: t.type, timestamp: t.timestamp }),
                                searchParams: (0, n.P)({ streamId: t.streamId }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async combinedLanding(t, e) {
                    return (
                        await this.httpClient.post(
                            'rotor/combined/session/landing',
                            this.createHttpOptions({
                                timeoutKey: 'combinedLanding',
                                params: t,
                                json: (0, r.F)({ supportedTypes: t.supportedTypes, child: t.child, allowExplicit: t.allowExplicit }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async combinedSessionNew(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.post(
                                'rotor/combined/session/new',
                                this.createHttpOptions({
                                    timeoutKey: 'combinedSessionNew',
                                    params: t,
                                    json: (0, r.F)({ supportedTypes: t.supportedTypes, child: t.child, allowExplicit: t.allowExplicit, queue: t.queue }),
                                    signal: null == e ? void 0 : e.signal,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept rotor.combinedSessionNew for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'combinedSessionNew', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept rotor.combinedSessionNew for addons
                }
                async combinedSessionNext(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.post(
                                'rotor/combined/session/'.concat(t.sessionid, '/next'),
                                this.createHttpOptions({
                                    timeoutKey: 'combinedSessionNext',
                                    params: t,
                                    json: (0, r.F)({ queue: t.queue }),
                                    signal: null == e ? void 0 : e.signal,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept rotor.combinedSessionNext for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'combinedSessionNext', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept rotor.combinedSessionNext for addons
                }
                async stationsDashboard(t, e) {
                    return (
                        await this.httpClient.get(
                            'rotor/stations/dashboard',
                            this.createHttpOptions({
                                timeoutKey: 'stationsDashboard',
                                params: t,
                                searchParams: (0, n.P)({ limit: t.limit }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        46646: (t, e, i) => {
            var s = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function a(t) {
                if (!i.o(s, t))
                    return Promise.resolve().then(() => {
                        var e = Error("Cannot find module '" + t + "'");
                        throw ((e.code = 'MODULE_NOT_FOUND'), e);
                    });
                var e = s[t],
                    a = e[0];
                return i.e(e[1]).then(() => i.t(a, 19));
            }
            ((a.keys = () => Object.keys(s)), (a.id = 46646), (t.exports = a));
        },
        48018: (t, e, i) => {
            'use strict';
            i.d(e, { J: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getInviteInfo(t) {
                    return (
                        await this.httpClient.get(
                            'account/family/invite-info/'.concat(t.inviteId, '/'),
                            this.createHttpOptions({ timeoutKey: 'getInviteInfo', params: t }),
                        )
                    ).json();
                }
                async acceptInvite(t) {
                    await this.httpClient.post('account/family/accept-invite/'.concat(t.inviteId), this.createHttpOptions({ timeoutKey: 'acceptInvite', params: t }));
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        51646: (t, e, i) => {
            'use strict';
            var s;
            (i.d(e, { r: () => s }),
                (function (t) {
                    ((t.TRACK = 'track'), (t.SET = 'set'), (t.TRAILER = 'trailer'), (t.NON_MUSIC = 'non_music'));
                })(s || (s = {})));
        },
        51751: (t, e, i) => {
            'use strict';
            i.d(e, { I: () => o });
            var s = i(9519),
                a = i(55532),
                n = i(13964),
                r = i(86818);
            class o extends a.X {
                async getMusicHistory(t, e) {
                    return (
                        await this.httpClient.get(
                            'music-history',
                            this.createHttpOptions({
                                timeoutKey: 'getMusicHistory',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, n.P)({ fullModelsCount: t.fullModelsCount }),
                            }),
                        )
                    ).json();
                }
                async getMusicHistoryItems(t, e) {
                    return (
                        await this.httpClient.post(
                            'music-history/items',
                            this.createHttpOptions({
                                timeoutKey: 'getMusicHistoryItems',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                json: (0, r.F)({ items: t.items }),
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        52028: (t, e, i) => {
            'use strict';
            i.d(e, { BD: () => o, GY: () => n, BP: () => l });
            var s = i(9519),
                a = i(39499);
            class n {
                async send(t, e) {
                    var i, s, n, r, o, l, c;
                    let { name: u, data: d } = t,
                        h = this.rum._errorSettings,
                        p = this.rum._buildAdditional(h.additional, d),
                        g = this.rum._buildExperiments(null != (c = h.experiments) ? c : []),
                        y = {
                            ...this.rum._vars,
                            '-project': 'music.frontend',
                            '-service': e.service,
                            '-experiments': g,
                            '-yandexuid': h.yandexuid,
                            '-loggedin': h.loggedin,
                            '-referrer': this.rum._getReferrer(h),
                            '-additional': p,
                            '-ts': Date.now(),
                            '-type': 'string',
                            '-name': u,
                            '-value': this.clientType,
                        },
                        m = this.rum._createVarsString(y),
                        v = (null == (i = (s = this.rum).getSetting) ? void 0 : i.call(s, 'reqid')) || '',
                        w = null == (n = (r = this.rum).getSetting) ? void 0 : n.call(r, 'slots'),
                        C = null == (o = (l = this.rum).getSetting) ? void 0 : o.call(l, 'experiments');
                    try {
                        await this.rumResource.sendMetrics({
                            varsString: m,
                            reqid: v,
                            table: 'rum_events',
                            slots: w,
                            experimentsSetting: C,
                            name: u,
                            clientType: this.clientType,
                        });
                    } catch (t) {
                        throw new a.t('Failed to send metrics to RUM', { code: 'E_RUM_METRICS_SEND', cause: t });
                    }
                }
                constructor(t, e, i) {
                    ((0, s._)(this, 'clientType', void 0),
                        (0, s._)(this, 'rumResource', void 0),
                        (0, s._)(this, 'rum', void 0),
                        (this.clientType = t),
                        (this.rumResource = e),
                        (this.rum = i));
                }
            }
            var r = i(77107);
            class o {
                export(t, e) {
                    let i = Promise.allSettled(t.map(async (t) => this.sendRecord(t))).then((t) => {
                        this.pending.delete(i);
                        let s = t.find((t) => 'rejected' === t.status);
                        if ((null == s ? void 0 : s.status) === 'rejected')
                            return void e({ code: r.V.FAILED, error: s.reason instanceof Error ? s.reason : Error(String(s.reason)) });
                        e({ code: r.V.SUCCESS });
                    });
                    this.pending.add(i);
                }
                async forceFlush() {
                    await Promise.all(this.pending);
                }
                async shutdown() {
                    await this.forceFlush();
                }
                async sendRecord(t) {
                    var e, i, s, n, r, o, l;
                    let { service: c, ...u } = t.attributes;
                    if ('string' != typeof c || !0 !== t.attributes['tech-metrics']) return;
                    let d = t.body;
                    if ('string' != typeof d) throw Error('RUM log record must have a string body');
                    let h = this.rum._errorSettings,
                        p = this.rum._buildAdditional(h.additional, u),
                        g = this.rum._buildExperiments(null != (l = h.experiments) ? l : []),
                        y = {
                            ...this.rum._vars,
                            '-project': 'music.frontend',
                            '-service': c,
                            '-experiments': g,
                            '-yandexuid': h.yandexuid,
                            '-loggedin': h.loggedin,
                            '-referrer': this.rum._getReferrer(h),
                            '-additional': p,
                            '-ts': Date.now(),
                            '-type': 'string',
                            '-name': d,
                            '-value': this.clientType,
                        },
                        m = this.rum._createVarsString(y),
                        v = (null == (e = (i = this.rum).getSetting) ? void 0 : e.call(i, 'reqid')) || '',
                        w = null == (s = (n = this.rum).getSetting) ? void 0 : s.call(n, 'slots'),
                        C = null == (r = (o = this.rum).getSetting) ? void 0 : r.call(o, 'experiments');
                    try {
                        await this.rumResource.sendMetrics({
                            varsString: m,
                            reqid: v,
                            table: 'rum_events',
                            slots: w,
                            experimentsSetting: C,
                            name: d,
                            clientType: this.clientType,
                        });
                    } catch (t) {
                        throw new a.t('Failed to send metrics to RUM', { code: 'E_RUM_METRICS_SEND', cause: t });
                    }
                }
                constructor(t, e, i) {
                    ((0, s._)(this, 'clientType', void 0),
                        (0, s._)(this, 'rumResource', void 0),
                        (0, s._)(this, 'rum', void 0),
                        (0, s._)(this, 'pending', new Set()),
                        (this.clientType = t),
                        (this.rumResource = e),
                        (this.rum = i));
                }
            }
            class l {
                async send(t, e) {
                    return new Promise((i) => {
                        let s = { [t.name]: { ...t.data } };
                        (this.yaMetrika.count(s, e.topLevelParameter), i());
                    });
                }
                constructor(t) {
                    ((0, s._)(this, 'yaMetrika', void 0), (this.yaMetrika = t));
                }
            }
        },
        54300: (t, e, i) => {
            'use strict';
            i.d(e, { e: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async getPlaylists(t, e) {
                    return (
                        await this.httpClient.get(
                            'playlists',
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylists',
                                params: t,
                                searchParams: (0, n.P)({ resumeStream: t.resumeStream, page: t.page, pageSize: t.pageSize, playlistIds: t.playlistIds }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getPlaylistPersonal(t, e) {
                    return (
                        await this.httpClient.get(
                            'playlists/personal/'.concat(t.playlistId),
                            this.createHttpOptions({ timeoutKey: 'getPlaylistPersonal', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        55256: (t, e, i) => {
            var s = {
                './default.ts': [84971, 4971],
                './development.ts': [20911, 911],
                './production.ts': [43389, 3389],
                './qa.ts': [95452, 5452],
                './stress.ts': [50490, 490],
                './tokens/DevToolsTokens.ts': [3629],
            };
            function a(t) {
                if (!i.o(s, t))
                    return Promise.resolve().then(() => {
                        var e = Error("Cannot find module '" + t + "'");
                        throw ((e.code = 'MODULE_NOT_FOUND'), e);
                    });
                var e = s[t],
                    a = e[0];
                return Promise.all(e.slice(1).map(i.e)).then(() => i(a));
            }
            ((a.keys = () => Object.keys(s)), (a.id = 55256), (t.exports = a));
        },
        55267: (t, e, i) => {
            'use strict';
            i.d(e, { o: () => n });
            var s = i(66363),
                a = i(99890);
            let n = (t, e) => async (i) => {
                let n = i.cause;
                if (
                    (0, s.Nh)(n) &&
                    401 ===
                        ((t) => {
                            var e, i, a, n;
                            if ((0, s.Nh)(t.cause))
                                return (
                                    (null == (i = t.cause) || null == (e = i.response) ? void 0 : e.statusCode) ||
                                    (null == (n = t.cause) || null == (a = n.response) ? void 0 : a.status)
                                );
                        })(i)
                )
                    try {
                        let t = await e.about();
                        (0, a.uV)({ stage: 'account-validation', result: (0, a.UC)(t), decision: 'keep-session' });
                    } catch (i) {
                        let e = (0, a.dM)(i);
                        '401' === e
                            ? ((0, a.uV)({ stage: 'attempt-start', trigger: 'confirmed-401' }),
                              (0, a.uV)({ stage: 'account-validation', result: e, decision: 'redirect-authorization' }),
                              t.redirectToAuthorizationUrl())
                            : (0, a.uV)({ stage: 'account-validation', result: e, decision: 'none' });
                    }
                return i;
            };
        },
        55956: (t, e, i) => {
            'use strict';
            i.d(e, { V: () => s });
            var s = (function (t) {
                return ((t.WINDOWS = 'Windows'), (t.MACOS = 'MacOS'), (t.LINUX = 'Linux'), t);
            })({});
        },
        56717: (t, e, i) => {
            'use strict';
            i.d(e, { F: () => a, Z: () => s });
            let s = Math.floor(2147483.647),
                a = (t) => 'number' == typeof t && Number.isInteger(t) && t > 0 && t <= s;
        },
        59174: (t, e, i) => {
            'use strict';
            i.d(e, { p: () => n });
            var s = i(10285),
                a = i(42668);
            let n = (t) => {
                let { serviceWorkerPath: e, config: i, urlCapturePattern: n, musicExternalApiPrefixUrl: r, tld: o } = t,
                    l = (0, s.r)(n || ''.concat(r, '/*'), o, a.B);
                l.endsWith('*') || (l += '*');
                let c = new URLSearchParams({ config: JSON.stringify(i), capture: l });
                return ''.concat(e, '?').concat(c.toString());
            };
        },
        60520: (t, e, i) => {
            'use strict';
            i.d(e, { S: () => r });
            var s = i(9519),
                a = i(13964),
                n = i(55532);
            class r extends n.X {
                async getUploadUrl(t, e) {
                    return (
                        await this.httpClient.post(
                            'loader/upload-url',
                            this.createHttpOptions({
                                timeoutKey: 'getUploadUrl',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ uid: t.uid, 'playlist-id': t.playlistId, visibility: t.visibility, path: t.path }),
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        61624: (t, e, i) => {
            'use strict';
            i.d(e, { B: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getChartPodcasts(t, e) {
                    return (
                        await this.httpClient.get(
                            'chart/podcasts',
                            this.createHttpOptions({ timeoutKey: 'getChartPodcasts', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getChartPodcastsCategory(t, e) {
                    return (
                        await this.httpClient.get(
                            'chart/podcasts/category/'.concat(t.categoryId),
                            this.createHttpOptions({ timeoutKey: 'getChartPodcastsCategory', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        63111: (t, e, i) => {
            'use strict';
            i.d(e, { s: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getMainPageCommunication(t, e) {
                    let i = await this.httpClient.get(
                        'dynamic-pages/main-page-communication',
                        this.createHttpOptions({ timeoutKey: 'getMainPageCommunication', params: t, signal: null == e ? void 0 : e.signal }),
                    );
                    return 204 === i.statusCode ? null : i.json();
                }
                async getTriggers(t, e) {
                    return (
                        await this.httpClient.post(
                            'dynamic-pages/trigger/polling',
                            this.createHttpOptions({ timeoutKey: 'getTriggers', params: t, json: { anchorIds: t.anchorIds }, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getTrigger(t, e) {
                    return (
                        await this.httpClient.get(
                            'dynamic-pages/trigger/polling/'.concat(t.anchorId),
                            this.createHttpOptions({ timeoutKey: 'getTrigger', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async shown(t, e) {
                    await this.httpClient.post(
                        'dynamic-pages/trigger/shown',
                        this.createHttpOptions({
                            timeoutKey: 'shown',
                            params: t,
                            json: { anchorIds: t.anchorIds, screenId: t.screenId },
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                }
                async action(t, e) {
                    await this.httpClient.post(
                        'dynamic-pages/trigger/action',
                        this.createHttpOptions({
                            timeoutKey: 'action',
                            params: t,
                            json: { anchorIds: t.anchorIds, screenId: t.screenId, actionId: t.actionId },
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                }
                async getTriggersV2(t, e) {
                    return (
                        await this.httpClient.post(
                            'dynamic-pages/v2/trigger/polling',
                            this.createHttpOptions({ timeoutKey: 'getTriggers', params: t, json: { anchorIds: t.anchorIds }, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async shownV2(t, e) {
                    await this.httpClient.post(
                        'dynamic-pages/v2/trigger/shown',
                        this.createHttpOptions({
                            timeoutKey: 'shown',
                            params: t,
                            json: { anchorIds: t.anchorIds, feedbackToken: t.feedbackToken },
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                }
                async actionV2(t, e) {
                    await this.httpClient.post(
                        'dynamic-pages/v2/trigger/action',
                        this.createHttpOptions({
                            timeoutKey: 'action',
                            params: t,
                            json: { anchorIds: t.anchorIds, actionId: t.actionId, feedbackToken: t.feedbackToken },
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        63744: (t, e, i) => {
            'use strict';
            i.d(e, { z: () => r });
            var s = i(9519),
                a = i(13964),
                n = i(55532);
            class r extends n.X {
                async saveAds(t, e) {
                    return (
                        await this.httpClient.post(
                            'ads/save-ads',
                            this.createHttpOptions({
                                timeoutKey: 'saveAds',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ from: t.from, trackId: t.trackId, type: t.type }),
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        64965: (t, e, i) => {
            'use strict';
            i.d(e, { Z: () => o });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async sendMetrics(t) {
                    let { varsString: e, reqid: i, table: s, path: a, slots: n, experimentsSetting: r } = t,
                        o = [
                            '/reqid='.concat(i),
                            '/table='.concat(s),
                            a ? '/path='.concat(a) : '',
                            n ? '/slots='.concat(Array.isArray(n) ? n.join(';') : n) : '',
                            r ? '/experiments='.concat(Array.isArray(r) ? r.join(';') : r) : '',
                            '/vars='.concat(e),
                            '/cts='.concat(Date.now()),
                            '/*',
                        ]
                            .filter(Boolean)
                            .join('');
                    return this.httpClient.post('', {
                        prefixUrl: this.config.prefixUrl,
                        body: o,
                        retry: this.config.retryPolicyConfig ? { config: this.config.retryPolicyConfig } : void 0,
                    });
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
            var r = i(85230);
            let o = (t) => {
                let { httpClient: e, publicConfig: i } = t,
                    s = i.resources.musicExternalApi;
                return new n(e, { prefixUrl: i.player.telemetry.rumUrl, retryPolicyConfig: s.retryPolicyConfig, params: { common: { client: (0, r._)() } } });
            };
        },
        64966: (t, e, i) => {
            'use strict';
            i.d(e, { T: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async getPlaylist(t, e) {
                    // for PulseSync WebHost: BEGIN capture native playlist metadata for addon publication
                    let pulseSyncEntity = await (
                        await this.httpClient.get(
                            'playlist/'.concat(t.playlistUuid),
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylist',
                                params: t,
                                searchParams: (0, n.P)({
                                    resumeStream: t.resumeStream,
                                    richTracks: t.richTracks,
                                    trackPlayCounts: t.trackPlayCounts,
                                    withSimilarsLikesCount: t.withSimilarsLikesCount,
                                    page: t.page,
                                    pageSize: t.pageSize,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                    // for PulseSync WebHost: END capture native playlist metadata for addon publication
                    // for PulseSync WebHost: BEGIN publish playlist page metadata to addons
                    return (window.pulsesyncApi?.publishPageEntity?.('playlist', pulseSyncEntity), pulseSyncEntity);
                    // for PulseSync WebHost: END publish playlist page metadata to addons
                }
                async getSimilarEntities(t, e) {
                    return (
                        await this.httpClient.get(
                            'playlist/'.concat(t.playlistUuid, '/similar-entities'),
                            this.createHttpOptions({ timeoutKey: 'getSimilarEntities', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        66059: (t, e, i) => {
            'use strict';
            i.d(e, { b: () => a });
            var s = i(89916);
            let a = (t) => {
                let e = t.error.bind(t),
                    i = (t, i) => {
                        !(t instanceof s.m5) && (t instanceof Error || 'string' == typeof t) && e(t, i);
                    };
                return new Proxy(t, { get: (t, e, s) => ('error' === e ? i : Reflect.get(t, e, s)) });
            };
        },
        66880: (t, e, i) => {
            'use strict';
            i.d(e, { p: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getPlaylistIds(t, e) {
                    return (
                        await this.httpClient.get(
                            'tags/'.concat(t.id, '/playlist-ids'),
                            this.createHttpOptions({ timeoutKey: 'getPlaylistIds', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        71575: (t, e, i) => {
            'use strict';
            i.d(e, { s: () => o });
            var s = i(16936),
                a = i(52028),
                n = i(8438),
                r = i(49124);
            let o = (t) => {
                var e, i;
                let { environment: o, appVersion: l, rumResource: c, metrics: u } = t,
                    d = null == (e = window.Ya) ? void 0 : e.Rum;
                return d || u
                    ? (0, s.r)({
                          app: {
                              name: 'music-tech-metrics',
                              hostname: window.location.hostname,
                              version: null != (i = null != l ? l : r.env.APP_VERSION) ? i : 'unknown',
                          },
                          environment: o,
                          logs: !!d && { logRecordExporter: new a.BD((0, n.y)(), c, d), batch: !1 },
                          metrics: u,
                      })
                    : null;
            };
        },
        72542: (t, e, i) => {
            'use strict';
            i.d(e, { Xn: () => n, cy: () => a, pE: () => s });
            let s = {
                    yandex: {
                        regions: ['RU', 'BY', 'KZ', 'UZ', 'KG'],
                        regionLangs: {
                            RU: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            BY: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            KZ: { langs: ['kk', 'en', 'ru', 'uz'], defaultLang: 'kk' },
                            UZ: { langs: ['uz', 'en', 'ru', 'kk'], defaultLang: 'uz' },
                            KG: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                        },
                        langs: ['ru', 'en', 'uz', 'kk'],
                        defaultLang: 'ru',
                    },
                    yango: {
                        regions: ['AE', 'BH', 'EG', 'IQ', 'JO', 'KW', 'OM', 'QA', 'SA'],
                        regionLangs: {
                            AE: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            BH: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            EG: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            IQ: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            JO: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            KW: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            OM: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            QA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            SA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                        },
                        langs: ['en', 'ar'],
                        defaultLang: 'en',
                    },
                },
                a = 'yandex',
                n = 'ru-RU';
        },
        72694: (t, e, i) => {
            'use strict';
            i.d(e, { Y: () => a });
            var s = i(9519);
            class a {
                getStore() {
                    return this.store;
                }
                constructor(t) {
                    ((0, s._)(this, 'store', void 0), (this.store = t));
                }
            }
        },
        74527: (t, e, i) => {
            'use strict';
            i.d(e, { _: () => l });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async log(t) {
                    await this.httpClient.post(
                        'log',
                        this.createHttpOptions(
                            {
                                timeoutKey: 'log',
                                params: t,
                                body: t.payload,
                                excludeHeaders: ['x-request-id', 'x-retry-count', 'x-retpath-y'],
                                searchParams: (0, n.P)(t.urlParams),
                            },
                            { withoutHeaders: !0 },
                        ),
                    );
                }
                async perfLog(t) {
                    await this.httpClient.post(
                        'perf',
                        this.createHttpOptions(
                            {
                                timeoutKey: 'perfLog',
                                params: t,
                                json: t.payload,
                                excludeHeaders: ['x-request-id', 'x-retry-count', 'x-retpath-y'],
                                searchParams: (0, n.P)(t.urlParams),
                            },
                            { withoutHeaders: !0 },
                        ),
                    );
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
            var o = i(85230);
            let l = (t) => {
                let { httpClient: e, musicExternalApi: i, publicConfig: s } = t;
                return new r(e, {
                    prefixUrl: s.player.telemetry.telemetryUrl,
                    retryPolicyConfig: i.retryPolicyConfig,
                    timeouts: i.timeouts.telemetryResouce,
                    params: { common: { client: (0, o._)() } },
                });
            };
        },
        77348: (t, e, i) => {
            'use strict';
            i.d(e, { q: () => a });
            var s = i(9519);
            class a {
                get(t) {
                    return this.config.get(t);
                }
                set(t, e) {
                    this.config.set(t, e);
                }
                constructor(t) {
                    ((0, s._)(this, 'config', void 0), (this.config = t));
                }
            }
        },
        77584: (t, e, i) => {
            'use strict';
            i.d(e, { d: () => l });
            var s = i(9519),
                a = i(79390),
                n = i(97804),
                r = i(13964),
                o = i(55532);
            class l extends o.X {
                async getLikedAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/likes/albums/page'),
                            this.createHttpOptions({
                                timeoutKey: 'getLikedAlbums',
                                params: t,
                                searchParams: (0, r.P)({
                                    rich: !0,
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    'sort-by': t.sortBy,
                                    'sort-order': t.sortOrder,
                                    metaType: t.metaType,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getLikedArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/likes/artists/page'),
                            this.createHttpOptions({
                                timeoutKey: 'getLikedArtists',
                                params: t,
                                searchParams: (0, r.P)({
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    'sort-by': t.sortBy,
                                    'sort-order': t.sortOrder,
                                    withTimestamps: t.withTimestamps,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getDislikedArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/dislikes/artists'),
                            this.createHttpOptions({
                                timeoutKey: 'getDislikedArtists',
                                params: t,
                                searchParams: (0, r.P)({ 'sort-by': t.sortBy, 'sort-order': t.sortOrder }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getLikedPlaylists(t, e) {
                    let i = await this.httpClient.get(
                            'users/'.concat(t.userId, '/likes/playlists'),
                            this.createHttpOptions({
                                timeoutKey: 'getLikedPlaylists',
                                params: { ...t, common: { ...t.common, withoutInvocationInfo: !1 } },
                                searchParams: (0, r.P)({
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    'sort-by': t.sortBy,
                                    'sort-order': t.sortOrder,
                                    playlistMetaType: t.playlistMetaType,
                                    withTracks: t.withTracks,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        ),
                        s = await i.json();
                    return { likedPlaylists: s.result, pager: s.pager };
                }
                async getPlaylistsKinds(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/playlists/list/kinds'),
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylistsKinds',
                                params: t,
                                searchParams: (0, r.P)({ addPlaylistWithLikes: t.addPlaylistWithLikes }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async createPlaylist(t, e) {
                    return (
                        await this.httpClient.post(
                            'users/'.concat(t.userId, '/playlists/create'),
                            this.createHttpOptions({
                                timeoutKey: 'createPlaylist',
                                params: t,
                                searchParams: (0, r.P)({ visibility: t.visibility, title: t.title, description: t.description }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getPlaylistsByKinds(t, e) {
                    return (
                        await this.httpClient.post(
                            'users/'.concat(t.userId, '/playlists'),
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylistsByKinds',
                                params: t,
                                searchParams: (0, r.P)({ kinds: t.kinds, withLikesCount: t.withLikesCount, withTracks: t.withTracks }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getCreatedPlaylists(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/playlists/list'),
                            this.createHttpOptions({
                                timeoutKey: 'getCreatedPlaylists',
                                params: t,
                                searchParams: (0, r.P)({
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    'sort-by': t.sortBy,
                                    'sort-order': t.sortOrder,
                                    withLikesCount: t.withLikesCount,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getPlaylistWithRichTracks(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/playlists/').concat(t.playlistKind),
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylistWithRichTracks',
                                params: t,
                                searchParams: (0, r.P)({
                                    resumeStream: t.resumeStream,
                                    trackMetaType: t.trackMetaType,
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    trackPlayCounts: t.trackPlayCounts,
                                    withSimilarsLikesCount: t.withSimilarsLikesCount,
                                    richTracks: !0,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async changePlaylistTitle(t, e) {
                    return (
                        await this.httpClient.post(
                            'users/'.concat(t.userId, '/playlists/').concat(t.playlistKind, '/name'),
                            this.createHttpOptions({
                                timeoutKey: 'changePlaylistTitle',
                                params: t,
                                searchParams: (0, r.P)({ value: t.title }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async changePlaylistPosition(t, e) {
                    return (
                        await this.httpClient.post(
                            'users/'.concat(t.userId, '/playlists/').concat(t.playlistKind, '/change-position'),
                            this.createHttpOptions({
                                timeoutKey: 'changePlaylistPosition',
                                params: t,
                                searchParams: (0, r.P)({ from: t.from, to: t.to }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async deletePlaylist(t, e) {
                    return (
                        await this.httpClient.post(
                            'users/'.concat(t.userId, '/playlists/').concat(t.playlistKind, '/delete'),
                            this.createHttpOptions({ timeoutKey: 'deletePlaylist', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async changePlaylistDescription(t, e) {
                    return (
                        await this.httpClient.post(
                            'users/'.concat(t.userId, '/playlists/').concat(t.playlistKind, '/description'),
                            this.createHttpOptions({
                                timeoutKey: 'changePlaylistDescription',
                                params: t,
                                searchParams: (0, r.P)({ value: t.description }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getPlaylistWithTracksIds(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/playlists/').concat(t.playlistKind),
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylistWithTracksIds',
                                params: t,
                                searchParams: (0, r.P)({
                                    resumeStream: t.resumeStream,
                                    trackMetaType: t.trackMetaType,
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    trackPlayCounts: t.trackPlayCounts,
                                    withSimilarsLikesCount: t.withSimilarsLikesCount,
                                    richTracks: !1,
                                }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async likeTrack(t, e) {
                    let i = await this.httpClient.post(
                            'users/'.concat(t.userId, '/likes/tracks/add'),
                            this.createHttpOptions({
                                timeoutKey: 'likeTrack',
                                params: t,
                                searchParams: (0, r.P)({ 'track-id': t.entityId }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        ),
                        s = await i.json();
                    return (null == s ? void 0 : s.revision) ? a.f.OK : a.f.ERROR;
                }
                async unlikeTrack(t, e) {
                    let i = await this.httpClient.post(
                            'users/'.concat(t.userId, '/likes/tracks/').concat(t.entityId, '/remove'),
                            this.createHttpOptions({ timeoutKey: 'unlikeTrack', params: t, signal: null == e ? void 0 : e.signal }),
                        ),
                        s = await i.json();
                    return (null == s ? void 0 : s.revision) ? a.f.OK : a.f.ERROR;
                }
                async getDislikedTracks(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/dislikes/tracks'),
                            this.createHttpOptions({ timeoutKey: 'getDislikedTracks', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async dislikeTrack(t, e) {
                    let i = await this.httpClient.post(
                            'users/'.concat(t.userId, '/dislikes/tracks/add'),
                            this.createHttpOptions({
                                timeoutKey: 'dislikeTrack',
                                params: t,
                                searchParams: (0, r.P)({ 'track-id': t.entityId }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        ),
                        s = await i.json();
                    return (null == s ? void 0 : s.revision) ? a.f.OK : a.f.ERROR;
                }
                async undislikeTrack(t, e) {
                    let i = await this.httpClient.post(
                            'users/'.concat(t.userId, '/dislikes/tracks/').concat(t.entityId, '/remove'),
                            this.createHttpOptions({ timeoutKey: 'undislikeTrack', params: t, signal: null == e ? void 0 : e.signal }),
                        ),
                        s = await i.json();
                    return (null == s ? void 0 : s.revision) ? a.f.OK : a.f.ERROR;
                }
                async likeArtist(t, e) {
                    let i = await this.httpClient.post(
                        'users/'.concat(t.userId, '/likes/artists/add'),
                        this.createHttpOptions({
                            timeoutKey: 'likeArtist',
                            params: t,
                            searchParams: (0, r.P)({ 'artist-id': t.entityId }),
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                    return (await i.json()) === a.f.OK ? a.f.OK : a.f.ERROR;
                }
                async unlikeArtist(t, e) {
                    let i = await this.httpClient.post(
                        'users/'.concat(t.userId, '/likes/artists/').concat(t.entityId, '/remove'),
                        this.createHttpOptions({ timeoutKey: 'unlikeArtist', params: t, signal: null == e ? void 0 : e.signal }),
                    );
                    return (await i.json()) === a.f.OK ? a.f.OK : a.f.ERROR;
                }
                async dislikeArtist(t, e) {
                    let i = await this.httpClient.post(
                        'users/'.concat(t.userId, '/dislikes/artists/add'),
                        this.createHttpOptions({
                            timeoutKey: 'dislikeArtist',
                            params: t,
                            searchParams: (0, r.P)({ 'artist-id': t.entityId }),
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                    return (await i.json()) === a.f.OK ? a.f.OK : a.f.ERROR;
                }
                async undislikeArtist(t, e) {
                    let i = await this.httpClient.post(
                        'users/'.concat(t.userId, '/dislikes/artists/').concat(t.entityId, '/remove'),
                        this.createHttpOptions({ timeoutKey: 'undislikeArtist', params: t, signal: null == e ? void 0 : e.signal }),
                    );
                    return (await i.json()) === a.f.OK ? a.f.OK : a.f.ERROR;
                }
                async likeAlbum(t, e) {
                    let i = await this.httpClient.post(
                        'users/'.concat(t.userId, '/likes/albums/add'),
                        this.createHttpOptions({
                            timeoutKey: 'likeAlbum',
                            params: t,
                            searchParams: (0, r.P)({ 'album-id': t.entityId }),
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                    return (await i.json()) === a.f.OK ? a.f.OK : a.f.ERROR;
                }
                async unlikeAlbum(t, e) {
                    let i = await this.httpClient.post(
                        'users/'.concat(t.userId, '/likes/albums/').concat(t.entityId, '/remove'),
                        this.createHttpOptions({ timeoutKey: 'unlikeAlbum', params: t, signal: null == e ? void 0 : e.signal }),
                    );
                    return (await i.json()) === a.f.OK ? a.f.OK : a.f.ERROR;
                }
                async likePlaylist(t, e) {
                    let i = await this.httpClient.post(
                        'users/'.concat(t.userId, '/likes/playlists/add'),
                        this.createHttpOptions({
                            timeoutKey: 'likePlaylist',
                            params: t,
                            searchParams: (0, r.P)({ 'owner-uid': t.ownerId, kind: t.kindId }),
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                    return (await i.json()) === a.f.OK ? a.f.OK : a.f.ERROR;
                }
                async unlikePlaylist(t, e) {
                    let i = await this.httpClient.post(
                        'users/'.concat(t.userId, '/likes/playlists/').concat(t.ownerId, '-').concat(t.kindId, '/remove'),
                        this.createHttpOptions({ timeoutKey: 'unlikePlaylist', params: t, signal: null == e ? void 0 : e.signal }),
                    );
                    return (await i.json()) === a.f.OK ? a.f.OK : a.f.ERROR;
                }
                async getLikedClips(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/likes/clips'),
                            this.createHttpOptions({
                                timeoutKey: 'getLikedClips',
                                params: t,
                                searchParams: (0, r.P)({ page: t.page, pageSize: t.pageSize }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async likeClip(t, e) {
                    await this.httpClient.post(
                        'users/'.concat(t.userId, '/likes/clips/add'),
                        this.createHttpOptions({
                            timeoutKey: 'likeClip',
                            params: t,
                            searchParams: (0, r.P)({ 'clip-id': t.entityId }),
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                }
                async unlikeClip(t, e) {
                    await this.httpClient.post(
                        'users/'.concat(t.userId, '/likes/clips/').concat(t.entityId, '/remove'),
                        this.createHttpOptions({ timeoutKey: 'unlikeClip', params: t, signal: null == e ? void 0 : e.signal }),
                    );
                }
                async presaveAlbum(t, e) {
                    let i = await this.httpClient.post(
                        'users/'.concat(t.userId, '/presaves/add'),
                        this.createHttpOptions({
                            timeoutKey: 'presaveAlbum',
                            params: t,
                            searchParams: (0, r.P)({ albumId: t.albumId, likeAfterRelease: t.likeAfterRelease }),
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                    return (await i.json()) === n.J.OK ? n.J.OK : n.J.ERROR;
                }
                async removePresaveAlbum(t, e) {
                    let i = await this.httpClient.post(
                        'users/'.concat(t.userId, '/presaves/remove'),
                        this.createHttpOptions({
                            timeoutKey: 'removePresaveAlbum',
                            params: t,
                            searchParams: (0, r.P)({ albumId: t.albumId }),
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                    return (await i.json()) === n.J.OK ? n.J.OK : n.J.ERROR;
                }
                async getPresaves(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/presaves'),
                            this.createHttpOptions({
                                timeoutKey: 'getPresaves',
                                params: t,
                                searchParams: (0, r.P)({ includeReleased: t.includeReleased, includeUpcoming: t.includeUpcoming }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getSearchHistory(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/search-history'),
                            this.createHttpOptions({
                                timeoutKey: 'getSearchHistory',
                                params: t,
                                searchParams: (0, r.P)({ clientSearchContext: t.clientSearchContext, contentType: t.contentType, supportedTypes: t.supportedTypes }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async clearSearchHistory(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/search-history/clear'),
                            this.createHttpOptions({ timeoutKey: 'clearSearchHistory', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async changePlaylistRelative(t, e) {
                    return (
                        await this.httpClient.post(
                            'users/'.concat(t.userId, '/playlists/').concat(t.playlistKind, '/change-relative'),
                            this.createHttpOptions({
                                timeoutKey: 'changePlaylistRelative',
                                params: t,
                                body: (0, r.P)({ diff: t.diff, revision: t.revision }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async uploadPlaylistCover(t, e) {
                    return (
                        await this.httpClient.post(
                            'users/'.concat(t.userId, '/playlists/').concat(t.playlistKind, '/cover/upload'),
                            this.createHttpOptions({ timeoutKey: 'uploadPlaylistCover', params: t, body: t.formData, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getPlaylistTrailer(t, e) {
                    return (
                        await this.httpClient.get(
                            'users/'.concat(t.userId, '/playlists/').concat(t.playlistKind, '/trailer'),
                            this.createHttpOptions({ timeoutKey: 'getPlaylistTrailer', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async togglePlaylistVisibility(t, e) {
                    return (
                        await this.httpClient.post(
                            'users/'.concat(t.userId, '/playlists/').concat(t.playlistKind, '/visibility'),
                            this.createHttpOptions({
                                timeoutKey: 'createPlaylist',
                                params: t,
                                searchParams: (0, r.P)({ value: t.visibility }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        78572: (t, e, i) => {
            'use strict';
            i.d(e, { Q: () => o });
            var s = i(9519),
                a = i(55532),
                n = i(86818),
                r = i(13964);
            class o extends a.X {
                async cards(t, e) {
                    let i = (0, n.F)({
                            trackIds: t.trackIds,
                            viewedCards: t.viewedCards,
                            viewedBigCards: t.viewedBigCards,
                            locations: t.locations,
                            actionProvider: t.actionProvider,
                            waveContext: t.waveContext,
                        }),
                        s = await this.httpClient.post(
                            'words/cards',
                            this.createHttpOptions({
                                timeoutKey: 'cards',
                                params: t,
                                json: i,
                                searchParams: (0, r.P)({ locations: t.locations }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        );
                    return (await s.json()).result;
                }
                async bigCards(t, e) {
                    let i = (0, n.F)({ bigCardIds: t.bigCardIds, bigCardContexts: t.bigCardContexts, actionProvider: t.actionProvider }),
                        s = await this.httpClient.post(
                            'words/big-cards',
                            this.createHttpOptions({ timeoutKey: 'bigCards', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        );
                    return (await s.json()).result;
                }
                async cardsFeedback(t, e) {
                    let i = (0, n.F)({ feedback: t.feedback });
                    await this.httpClient.put(
                        'words/cards/feedback',
                        this.createHttpOptions({ timeoutKey: 'cardsFeedback', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                    );
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        80500: (t, e, i) => {
            'use strict';
            i.d(e, { g: () => r });
            var s = i(9519),
                a = i(86818),
                n = i(55532);
            class r extends n.X {
                async getTracksFilters(t, e) {
                    let i = (0, a.F)({ trackIds: t.trackIds });
                    return (
                        await this.httpClient.post(
                            'filters/tracks',
                            this.createHttpOptions({ timeoutKey: 'getTracksFilters', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getFilterName(t, e) {
                    return (
                        await this.httpClient.get(
                            'filters/'.concat(t.filterId),
                            this.createHttpOptions({ timeoutKey: 'getFilterName', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        80643: (t, e, i) => {
            'use strict';
            i.d(e, { k: () => a });
            var s = i(11107);
            let a = function () {
                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return new s.t({ ...t, name: 'Music Tech Metrics', level: 'info' });
            };
        },
        80690: (t, e, i) => {
            'use strict';
            i.d(e, { D: () => o });
            var s = i(9519),
                a = i(55532),
                n = i(13964),
                r = i(86818);
            class o extends a.X {
                async getPromotionsById(t, e) {
                    return (
                        await this.httpClient.get(
                            'feed/promotions/'.concat(t.promoId),
                            this.createHttpOptions({
                                timeoutKey: 'getPromotionsById',
                                params: t,
                                searchParams: (0, n.P)({ checkContent: t.checkContent }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async getWizardGenres(t, e) {
                    return (
                        await this.httpClient.get(
                            'feed/wizard2-new/get-genres',
                            this.createHttpOptions({ timeoutKey: 'getWizardGenres', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getWizardArtistsByGenre(t, e) {
                    let i = (0, r.F)({
                        genre: t.genre,
                        showedArtists: t.showedArtists,
                        likedArtists: t.likedArtists,
                        unlikedArtists: t.unlikedArtists,
                        countOfNewArtists: t.countOfNewArtists,
                    });
                    return (
                        await this.httpClient.post(
                            'feed/wizard2-new/get-artists-by-genre',
                            this.createHttpOptions({ timeoutKey: 'getWizardArtistsByGenre', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async finishWizard(t, e) {
                    let i = (0, r.F)({ genre: t.genre, likedArtists: t.likedArtists, unlikedArtists: t.unlikedArtists });
                    await this.httpClient.post(
                        'feed/wizard2-new/finish',
                        this.createHttpOptions({ timeoutKey: 'finishWizard', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                    );
                }
                async infiniteFeed(t, e) {
                    return (
                        await this.httpClient.get(
                            'infinite-feed',
                            this.createHttpOptions({
                                timeoutKey: 'infiniteFeed',
                                params: t,
                                searchParams: (0, n.P)({ batchNumber: t.batchNumber, landingType: t.landingType, supportedBlocks: 'generic' }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        82556: (t, e, i) => {
            'use strict';
            i.d(e, { o: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(86818);
            class r extends a.X {
                async pinAlbum(t, e) {
                    let i = (0, n.F)({ id: t.id });
                    return (
                        await this.httpClient.put(
                            'pin/album',
                            this.createHttpOptions({ timeoutKey: 'pinAlbum', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async unpinAlbum(t, e) {
                    let i = (0, n.F)({ id: t.id });
                    return (
                        await this.httpClient.delete(
                            'pin/album',
                            this.createHttpOptions({ timeoutKey: 'unpinAlbum', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async pinPlaylist(t, e) {
                    let i = (0, n.F)({ uid: t.uid, kind: t.kind });
                    return (
                        await this.httpClient.put(
                            'pin/playlist',
                            this.createHttpOptions({ timeoutKey: 'pinPlaylist', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async unpinPlaylist(t, e) {
                    let i = (0, n.F)({ uid: t.uid, kind: t.kind });
                    return (
                        await this.httpClient.delete(
                            'pin/playlist',
                            this.createHttpOptions({ timeoutKey: 'unpinPlaylist', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async pinArtist(t, e) {
                    let i = (0, n.F)({ id: t.id });
                    return (
                        await this.httpClient.put(
                            'pin/artist',
                            this.createHttpOptions({ timeoutKey: 'pinArtist', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async unpinArtist(t, e) {
                    let i = (0, n.F)({ id: t.id });
                    return (
                        await this.httpClient.delete(
                            'pin/artist',
                            this.createHttpOptions({ timeoutKey: 'unpinArtist', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async pinWave(t, e) {
                    let i = (0, n.F)({ seeds: t.seeds });
                    return (
                        await this.httpClient.put(
                            'pin/wave',
                            this.createHttpOptions({ timeoutKey: 'pinWave', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async unpinWave(t, e) {
                    let i = (0, n.F)({ seeds: t.seeds });
                    return (
                        await this.httpClient.delete(
                            'pin/wave',
                            this.createHttpOptions({ timeoutKey: 'unpinWave', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        82740: (t, e, i) => {
            'use strict';
            i.d(e, { w: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getAllIds(t, e) {
                    return (
                        await this.httpClient.get(
                            'library/all-ids',
                            this.createHttpOptions({ timeoutKey: 'getAllIds', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        83210: (t, e, i) => {
            'use strict';
            function s() {
                var t;
                return null == (t = window.musicDesktop) ? void 0 : t.runtime.version;
            }
            i.d(e, { B: () => s });
        },
        83602: (t, e, i) => {
            'use strict';
            i.d(e, { E: () => d });
            var s = i(9519),
                a = i(72542),
                n = i(21424),
                r = i(4653);
            let o = (t) => r.U.parseAcceptLanguage(null != t ? t : void 0);
            var l = i(1220);
            let c = (t) => {
                var e;
                return null != (e = { ru: l.$.RU, en: l.$.EN, uz: l.$.UZ, kk: l.$.KK }[t]) ? e : l.$.RU;
            };
            var u = i(95330);
            class d {
                static getDefaultLocale() {
                    return new Intl.Locale(a.Xn);
                }
                getLocale() {
                    let t;
                    try {
                        t = new Intl.Locale(this.serverDetectedLocale).region;
                    } catch (e) {
                        t = d.getDefaultLocale().region;
                    }
                    return new Intl.Locale(this.language, { region: t });
                }
                getDefaultLanguage() {
                    return c((0, n.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return c((0, n.k)(this.config, this.language));
                }
                setLanguage(t) {
                    var e, i, s;
                    let a = (0, n.k)(this.config, t);
                    a !== (null == (e = this.storage) ? void 0 : e.get()) &&
                        (null == (i = this.storage) || i.set(a), null == (s = this.changeLanguageHandler) || s.onChangeLanguage(a));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((t) => c((0, n.k)(this.config, t)));
                }
                async loadDictionary() {
                    let t = (0, n.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, u.M)(t);
                    } catch (e) {
                        (e instanceof Error && this.logger.error(e, { language: t }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: t, isBuildTypeDesktop: e, storage: i, changeLanguageHandler: l, logger: c }) {
                    let u;
                    if (
                        ((0, s._)(this, 'language', void 0),
                        (0, s._)(this, 'storage', void 0),
                        (0, s._)(this, 'dictionary', void 0),
                        (0, s._)(this, 'config', void 0),
                        (0, s._)(this, 'logger', void 0),
                        (0, s._)(this, 'changeLanguageHandler', void 0),
                        (0, s._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = i),
                        (this.logger = c),
                        (this.changeLanguageHandler = l),
                        (this.serverDetectedLocale = t),
                        (this.config = a.pE[a.cy]),
                        e)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var d;
                            let t;
                            u = ((t = this.config), new r.U({ brandConfig: t, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (d = this.storage) ? void 0 : d.get()) || void 0,
                                acceptLangs: o(navigator.languages.join()),
                            });
                        }
                    } else [u] = o(t) || [];
                    this.language = (0, n.k)(this.config, u);
                }
            }
        },
        83692: (t, e, i) => {
            'use strict';
            i.d(e, { E: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(86818);
            class r extends a.X {
                async changeTrack(t, e) {
                    return (
                        await this.httpClient.post(
                            'ugc/tracks/'.concat(t.trackId, '/change'),
                            this.createHttpOptions({
                                timeoutKey: 'changeTrack',
                                params: t,
                                json: (0, n.F)({ artist: t.artist, title: t.title }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        85230: (t, e, i) => {
            'use strict';
            i.d(e, { _: () => r });
            var s = i(30282),
                a = i(83210),
                n = i(8438);
            let r = () => {
                let t = (0, a.B)(),
                    e = (0, n.y)();
                return (0, s.CP)(e, t);
            };
        },
        85281: (t, e, i) => {
            'use strict';
            i.d(e, { D: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async getShelfRecentlyPlayed(t, e) {
                    return (
                        await this.httpClient.get(
                            'non-music/bookshelf/recently-played',
                            this.createHttpOptions({
                                timeoutKey: 'getShelfRecentlyPlayed',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, n.P)({ page: null == t ? void 0 : t.page, pageSize: null == t ? void 0 : t.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getShelfLiked(t, e) {
                    return (
                        await this.httpClient.get(
                            'non-music/bookshelf/liked',
                            this.createHttpOptions({
                                timeoutKey: 'getShelfLiked',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, n.P)({ page: null == t ? void 0 : t.page, pageSize: null == t ? void 0 : t.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getPlaylists(t, e) {
                    return (
                        await this.httpClient.get(
                            'non-music/editorial/playlist/'.concat(t.categoryId, '/'),
                            this.createHttpOptions({ timeoutKey: 'getPlaylists', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getNewEpisodes(t, e) {
                    return (
                        await this.httpClient.get(
                            'non-music/new-episodes',
                            this.createHttpOptions({ timeoutKey: 'getNewEpisodes', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getEditorialAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            'non-music/editorial/album/'.concat(t.id),
                            this.createHttpOptions({ timeoutKey: 'getEditorialAlbums', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getCategory(t, e) {
                    return (
                        await this.httpClient.get(
                            'non-music/category/'.concat(t.categoryId),
                            this.createHttpOptions({ timeoutKey: 'getCategory', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getCategoryAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            'non-music/category/'.concat(t.id, '/albums'),
                            this.createHttpOptions({ timeoutKey: 'getCategoryAlbums', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        86057: (t, e, i) => {
            'use strict';
            i.d(e, { B: () => o });
            var s = i(9519),
                a = i(89916),
                n = i(13964),
                r = i(55532);
            class o extends r.X {
                async getAlbumWithRichTracks(t, e) {
                    // for PulseSync: BEGIN intercept albums.getAlbumWithRichTracks and publish album metadata
                    // for PulseSync WebHost: BEGIN wrap the upstream entity request for addon interception and publication
                    const pulseSyncOriginal = async (t, e) => {
                        let pulseSyncEntity = await (
                            await this.httpClient.get(
                                'albums/'.concat(t.albumId, '/with-tracks'),
                                this.createHttpOptions({
                                    timeoutKey: 'getAlbumWithRichTracks',
                                    params: t,
                                    signal: null == e ? void 0 : e.signal,
                                    searchParams: (0, n.P)({
                                        resumeStream: t.resumeStream,
                                        page: t.page,
                                        pageSize: t.pageSize,
                                        'sort-order': t.sortOrder,
                                        richTracks: !0,
                                        withListeningFinished: !0,
                                    }),
                                }),
                            )
                        ).json();
                        return pulseSyncEntity;
                    };
                    // for PulseSync WebHost: END wrap the upstream entity request for addon interception and publication
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('albums', 'getAlbumWithRichTracks', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    if (!window.pulsesyncApi?.isInternalResourceCall?.(e)) window.pulsesyncApi?.publishPageEntity?.('album', pulseSyncResponse);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept albums.getAlbumWithRichTracks and publish album metadata
                }
                async getAlbumWithTracksIds(t, e) {
                    // for PulseSync: BEGIN intercept albums.getAlbumWithTracksIds and publish album metadata
                    // for PulseSync WebHost: BEGIN wrap the upstream entity request for addon interception and publication
                    const pulseSyncOriginal = async (t, e) => {
                        let pulseSyncEntity = await (
                            await this.httpClient.get(
                                'albums/'.concat(t.albumId, '/with-tracks'),
                                this.createHttpOptions({
                                    timeoutKey: 'getAlbumWithTracksIds',
                                    params: t,
                                    signal: null == e ? void 0 : e.signal,
                                    searchParams: (0, n.P)({
                                        resumeStream: t.resumeStream,
                                        page: t.page,
                                        pageSize: t.pageSize,
                                        'sort-order': t.sortOrder,
                                        richTracks: !1,
                                        withListeningFinished: !0,
                                    }),
                                }),
                            )
                        ).json();
                        return pulseSyncEntity;
                    };
                    // for PulseSync WebHost: END wrap the upstream entity request for addon interception and publication
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('albums', 'getAlbumWithTracksIds', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    if (!window.pulsesyncApi?.isInternalResourceCall?.(e)) window.pulsesyncApi?.publishPageEntity?.('album', pulseSyncResponse);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept albums.getAlbumWithTracksIds and publish album metadata
                }
                async getAlbumWithTracksIdsWithEtag(t, e) {
                    // for PulseSync WebHost: BEGIN intercept albums.getAlbumWithTracksIdsWithEtag for addons
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let s = this.createHttpOptions({
                            timeoutKey: 'getAlbumWithTracksIdsWithEtag',
                            params: t,
                            signal: null == e ? void 0 : e.signal,
                            searchParams: (0, n.P)({
                                resumeStream: t.resumeStream,
                                page: t.page,
                                pageSize: t.pageSize,
                                'sort-order': t.sortOrder,
                                richTracks: !1,
                                withListeningFinished: !0,
                            }),
                        });
                        t.ifNoneMatch && s.headers && (s.headers['if-none-match'] = t.ifNoneMatch);
                        let i = await this.httpClient.get('albums/'.concat(t.albumId, '/with-tracks'), s);
                        const pulseSyncResponse =
                            i.statusCode === a.X1.NOT_MODIFIED ? { notModified: !0, etag: i.headers.etag } : { notModified: !1, data: await i.json(), etag: i.headers.etag };
                        return pulseSyncResponse;
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('albums', 'getAlbumWithTracksIdsWithEtag', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept albums.getAlbumWithTracksIdsWithEtag for addons
                }
                async getDisclaimer(t, e) {
                    return (
                        await this.httpClient.get(
                            'albums/'.concat(t.albumId, '/disclaimer'),
                            this.createHttpOptions({ timeoutKey: 'getDisclaimer', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getTrailer(t, e) {
                    return (
                        await this.httpClient.get(
                            'albums/'.concat(t.albumId, '/trailer'),
                            this.createHttpOptions({ timeoutKey: 'getTrailer', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getRelatedContent(t, e) {
                    return (
                        await this.httpClient.get(
                            'albums/'.concat(t.albumId, '/related-content'),
                            this.createHttpOptions({ timeoutKey: 'getRelatedContent', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getAlbums(t, e) {
                    // for PulseSync WebHost: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                'albums',
                                this.createHttpOptions({
                                    timeoutKey: 'getAlbums',
                                    params: t,
                                    signal: null == e ? void 0 : e.signal,
                                    searchParams: (0, n.P)({ albumIds: t.albumIds.join(',') }),
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync WebHost: END wrap the upstream resource method for addon interception
                    // for PulseSync WebHost: BEGIN intercept albums.getAlbums for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('albums', 'getAlbums', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync WebHost: END intercept albums.getAlbums for addons
                }
                async getSimilarEntities(t, e) {
                    return (
                        await this.httpClient.get(
                            'albums/'.concat(t.albumId, '/similar-entities'),
                            this.createHttpOptions({ timeoutKey: 'getSimilarEntities', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getExternalStreamingLinks(t, e) {
                    return (
                        await this.httpClient.get(
                            'albums/'.concat(t.albumId, '/external-streaming-links'),
                            this.createHttpOptions({ timeoutKey: 'getExternalStreamingLinks', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        86818: (t, e, i) => {
            'use strict';
            function s(t) {
                let e = {};
                return (
                    Object.getOwnPropertyNames(t)
                        .filter((e) => void 0 !== t[e] && null !== t[e])
                        .map((i) => {
                            e[i] = t[i];
                        }),
                    e
                );
            }
            i.d(e, { F: () => s });
        },
        87123: (t, e, i) => {
            'use strict';
            i.d(e, { i: () => l });
            var s = i(9519),
                a = i(99298);
            let n = ['x-request-id', 'x-retry-count', 'X-Requested-With', 'X-Retpath-Y'],
                r = { statusCodes: {}, totalRequestsLimit: 0 };
            class o extends a.Y {
                async ping(t) {
                    let e = new URL(this.url, window.location.origin);
                    (e.searchParams.set('_', String(Date.now())),
                        await this.httpClient.head(String(e), { credentials: 'omit', excludeHeaders: n, retry: { config: r }, signal: null == t ? void 0 : t.signal }));
                }
                constructor(t, e) {
                    (super(t), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'url', void 0), (this.httpClient = t), (this.url = e));
                }
            }
            let l = (t) => {
                let { httpClientFactory: e, publicConfig: i } = t;
                return new o(e({ credentials: 'omit' }), i.resources.networkReachability.url);
            };
        },
        87671: (t, e, i) => {
            'use strict';
            i.d(e, { c: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(86818);
            class r extends a.X {
                async sendViews(t, e) {
                    let i = (0, n.F)({ lyricViews: t.lyricViews });
                    await this.httpClient.post(
                        'lyric-views',
                        this.createHttpOptions({ timeoutKey: 'sendViews', params: t, signal: null == e ? void 0 : e.signal, json: i }),
                    );
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        92360: (t, e, i) => {
            'use strict';
            i.d(e, { O: () => r });
            var s = i(9519),
                a = i(13964),
                n = i(55532);
            class r extends n.X {
                async getTabConfig(t, e) {
                    let i = await this.httpClient.get(
                        'concerts/tab-config',
                        this.createHttpOptions({ timeoutKey: 'getTabConfig', params: t, signal: null == e ? void 0 : e.signal }),
                    );
                    return await i.json();
                }
                async getFeed(t, e) {
                    let i = await this.httpClient.get(
                        'concerts/feed',
                        this.createHttpOptions({
                            timeoutKey: 'getFeed',
                            params: t,
                            searchParams: (0, a.P)({ locations: t.locations }),
                            signal: null == e ? void 0 : e.signal,
                        }),
                    );
                    return await i.json();
                }
                async getInfo(t, e) {
                    let i = await this.httpClient.get(
                        'concerts/'.concat(t.concertId, '/info'),
                        this.createHttpOptions({ timeoutKey: 'getInfo', params: t, signal: null == e ? void 0 : e.signal }),
                    );
                    return await i.json();
                }
                async getSkeleton(t, e) {
                    return (
                        await this.httpClient.get(
                            'concerts/'.concat(t.concertId, '/skeletons/').concat(t.skeletonId),
                            this.createHttpOptions({ timeoutKey: 'getSkeleton', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getConcertsDetails(t, e) {
                    return (
                        await this.httpClient.get(
                            'concerts/details/'.concat(t.type, '/').concat(t.id),
                            this.createHttpOptions({
                                timeoutKey: 'getConcertsDetails',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ locations: t.locations }),
                            }),
                        )
                    ).json();
                }
                async getLocations(t, e) {
                    return (
                        await this.httpClient.get(
                            'concerts/locations',
                            this.createHttpOptions({ timeoutKey: 'getLocations', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        93452: (t, e, i) => {
            'use strict';
            i.d(e, { _: () => r });
            var s = i(9519),
                a = i(13964),
                n = i(55532);
            class r extends n.X {
                async getClip(t, e) {
                    return (
                        await this.httpClient.get(
                            'clips',
                            this.createHttpOptions({
                                timeoutKey: 'getClip',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ clipIds: t.clipIds.join(',') }),
                            }),
                        )
                    ).json();
                }
                async getCredits(t, e) {
                    return (
                        await this.httpClient.get(
                            'clips/'.concat(t.clipId, '/credits'),
                            this.createHttpOptions({ timeoutKey: 'getCredits', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getDisclaimer(t, e) {
                    return (
                        await this.httpClient.get(
                            'clips/'.concat(t.clipId, '/disclaimer'),
                            this.createHttpOptions({ timeoutKey: 'getDisclaimer', params: t, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getClipsWillLike(t, e) {
                    return (
                        await this.httpClient.get(
                            'clips/will/like',
                            this.createHttpOptions({
                                timeoutKey: 'getClipsWillLike',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, a.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        94746: (t, e, i) => {
            'use strict';
            var s;
            (i.d(e, { p: () => s }),
                (function (t) {
                    ((t.SKIPPED = 'SKIPPED'), (t.NEXT = 'NEXT'), (t.FROM_QUEUE = 'FROM_QUEUE'), (t.OTHER = 'OTHER'));
                })(s || (s = {})));
        },
        94899: (t, e, i) => {
            'use strict';
            i.d(e, { c: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async getRedAlerts(t, e) {
                    var i;
                    let s = (null == (i = t.common) ? void 0 : i.language) || this.config.params.common.language;
                    return (
                        await this.httpClient.get(
                            'proxy/plus-red-alert/v1/alerts',
                            this.createHttpOptions({
                                timeoutKey: 'getRedAlerts',
                                params: t,
                                searchParams: (0, n.P)({ service: t.service, client: t.client, platform: t.platform, countryId: t.countryId, language: s }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        95212: (t, e, i) => {
            'use strict';
            i.d(e, { _: () => r });
            var s = i(9519),
                a = i(55532),
                n = i(13964);
            class r extends a.X {
                async getAfterTrack(t, e) {
                    return (
                        await this.httpClient.get(
                            'after-track',
                            this.createHttpOptions({
                                timeoutKey: 'getAfterTrack',
                                params: t,
                                signal: null == e ? void 0 : e.signal,
                                searchParams: (0, n.P)({ from: t.from, types: t.types, nextTrackId: t.nextTrackId, prevTrackId: t.prevTrackId }),
                            }),
                        )
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        95330: (t, e, i) => {
            'use strict';
            i.d(e, { M: () => c, X: () => l });
            var s = i(39499),
                a = i(72542);
            let n = async (t) => t.then((t) => t.default),
                r = a.pE[a.cy],
                o = r.langs.reduce((t, e) => (t.set(e, async () => n(i(12526)('./'.concat(e, '.json')))), t), new Map()),
                l = r.langs.reduce((t, e) => (t.set(e, async () => n(i(46646)('./'.concat(e, '.json')))), t), new Map()),
                c = async function (t) {
                    let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o,
                        i = e.get(t),
                        a = e.get('ru');
                    if (i) return i();
                    if (a) return a();
                    throw new s.t('No translations for '.concat(t, ' or ru languages'));
                };
        },
        96614: (t, e, i) => {
            'use strict';
            i.d(e, { l: () => n });
            var s = i(9519),
                a = i(55532);
            class n extends a.X {
                async getPins(t, e) {
                    return (
                        await this.httpClient.get('pins', this.createHttpOptions({ timeoutKey: 'getPins', params: t, signal: null == e ? void 0 : e.signal }))
                    ).json();
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
        97860: (t, e, i) => {
            'use strict';
            i.d(e, { F: () => o });
            var s = i(9519),
                a = i(55532),
                n = i(86818),
                r = i(13964);
            class o extends a.X {
                async getInitialArtists(t, e) {
                    let i = (0, n.F)({ genre: t.genre, matrixHeight: t.matrixHeight, matrixWidth: t.matrixWidth, wizardType: t.wizardType });
                    return (
                        await this.httpClient.post(
                            'wizard3/initial-artists',
                            this.createHttpOptions({ timeoutKey: 'getInitialArtists', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getSimilarArtists(t, e) {
                    let i = (0, n.F)({ genre: t.genre, currentArtists: t.currentArtists, wizardType: t.wizardType });
                    return (
                        await this.httpClient.post(
                            'wizard3/similar-artists',
                            this.createHttpOptions({ timeoutKey: 'getSimilarArtists', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async getSimilarArtistsByTap(t, e) {
                    let i = (0, n.F)({ genre: t.genre, selectedArtist: t.selectedArtist, currentArtists: t.currentArtists, wizardType: t.wizardType });
                    return (
                        await this.httpClient.post(
                            'wizard3/similar-artists-by-tap',
                            this.createHttpOptions({ timeoutKey: 'getSimilarArtistsByTap', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async likeArtist(t, e) {
                    let i = (0, n.F)({ selectedArtist: t.selectedArtist });
                    return (
                        await this.httpClient.post(
                            'wizard3/like',
                            this.createHttpOptions({ timeoutKey: 'likeArtist', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async unlikeArtist(t, e) {
                    let i = (0, n.F)({ selectedArtist: t.selectedArtist });
                    return (
                        await this.httpClient.post(
                            'wizard3/unlike',
                            this.createHttpOptions({ timeoutKey: 'unlikeArtist', params: t, json: i, signal: null == e ? void 0 : e.signal }),
                        )
                    ).json();
                }
                async isNeedToPass(t, e) {
                    return (
                        await this.httpClient.get(
                            'wizard3/is-need-to-pass',
                            this.createHttpOptions({
                                timeoutKey: 'isNeedToPass',
                                params: t,
                                searchParams: (0, r.P)({ entryPoint: null == t ? void 0 : t.entryPoint }),
                                signal: null == e ? void 0 : e.signal,
                            }),
                        )
                    ).json();
                }
                async finish(t, e) {
                    await this.httpClient.get('wizard3/finish', this.createHttpOptions({ timeoutKey: 'finish', params: t, signal: null == e ? void 0 : e.signal }));
                }
                async close(t, e) {
                    await this.httpClient.put('wizard3/close', this.createHttpOptions({ timeoutKey: 'close', params: t, signal: null == e ? void 0 : e.signal }));
                }
                constructor(t, e) {
                    (super(t, e), (0, s._)(this, 'httpClient', void 0), (0, s._)(this, 'config', void 0), (this.httpClient = t), (this.config = e));
                }
            }
        },
    },
]);

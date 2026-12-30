(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2995],
    {
        4682: (e, t, l) => {
            'use strict';
            l.d(t, { CollectionShelfRecentlyPlayedPage: () => A });
            var a = l(88800),
                o = l(65724),
                i = l(84961),
                s = l(53548),
                n = l(50987),
                r = l(74648),
                c = l(17392),
                d = l(18755),
                m = l(97674),
                y = l(14847),
                h = l(69630),
                p = l(76843),
                _ = l(46422),
                u = l(44230),
                C = l(37670),
                P = l(6668),
                g = l(72288),
                f = l(98644),
                x = l(54320),
                S = l(98904),
                j = l(60266),
                E = l(93317),
                v = l(93015),
                L = l(79418),
                R = l(71104),
                N = l(94092),
                b = l(40068),
                k = l(31582),
                w = l.n(k);
            let A = (0, i.PA)(() => {
                let {
                        settings: { isMobile: e },
                        collection: { shelfRecentlyPlayed: t },
                    } = (0, g.g)(),
                    { contentScrollRef: l, setContentScrollRef: i } = (0, u.g)(),
                    k = (0, _.W)(),
                    { formatMessage: A } = (0, n.A)(),
                    T = (0, P.w)(),
                    F = (0, d.c)((e) => {
                        t.getData({ page: e, pageSize: R.c });
                    });
                (0, x.X)(t.pagesLoader, F);
                let D = (0, s.useMemo)(() => ({ Footer: () => (0, a.jsx)(j.A, { children: (0, a.jsx)(S.w, { className: w().footer }) }) }), []),
                    I = t.isShimmerVisible ? 20 : t.items.length;
                return ((0, s.useEffect)(
                    () => () => {
                        t.reset();
                    },
                    [t],
                ),
                (0, C.J)(t.isResolved),
                t.isNeededToLoad && (0, s.use)(t.getData({ pageSize: R.c })),
                t.isRejected)
                    ? (0, a.jsx)(y.SomethingWentWrong, {})
                    : t.isEmpty
                      ? (0, a.jsx)(b.F, { title: A({ id: 'error-messages.empty-shelf-page-title' }) })
                      : (0, a.jsx)(h.h, {
                            scrollElement: l,
                            outerTitle: A({ id: 'podcast.shelf-recently-played-title' }),
                            children: (0, a.jsxs)('div', {
                                className: w().root,
                                'data-test-id': c.Xk.collection.COLLECTION_SHELF_RECENTLY_PLAYED_PAGE,
                                children: [
                                    (0, a.jsx)(E.Y, {
                                        variant: E.V.TEXT,
                                        withForwardControl: !1,
                                        withBackwardControl: k.canBack,
                                        children: (0, a.jsx)(m.t, {
                                            variant: 'h2',
                                            weight: 'bold',
                                            size: 'xl',
                                            lineClamp: 1,
                                            children: (0, a.jsx)(r.A, { id: 'podcast.shelf-recently-played-title' }),
                                        }),
                                    }),
                                    (0, a.jsx)(L.$, {
                                        className: (0, o.$)(w().scrollContainer, w().important),
                                        customComponents: D,
                                        itemContentCallback: (e) => {
                                            let l = t.items[e];
                                            if (!l) return (0, a.jsx)(v.D, { variant: f.X.PLAYLIST, isActive: !0 }, e);
                                            let o = (0, N.T)(l, t.typeForFrom);
                                            return (0, a.jsx)(
                                                p.K,
                                                {
                                                    track: l.track,
                                                    playContextParams: T(e, { contextData: o, queueParams: { entityId: l.track.id, index: e } }),
                                                    withPodcastName: !0,
                                                },
                                                e,
                                            );
                                        },
                                        initialItemCount: I,
                                        totalCount: I,
                                        onGetDataByPage: F,
                                        pageSize: R.c,
                                        totalRequests: t.requestsCount,
                                        listClassName: w().content,
                                        itemClassName: w().item,
                                        handleRef: i,
                                        context: { listAriaLabel: A({ id: 'podcast.shelf-recently-played-title' }) },
                                        isMobileLayout: e,
                                        useWindowScroll: e,
                                    }),
                                ],
                            }),
                        });
            });
        },
        31582: (e) => {
            e.exports = {
                root: 'CollectionShelfRecentlyPlayedPage_root__1eSLj',
                footer: 'CollectionShelfRecentlyPlayedPage_footer__5pPcU',
                scrollContainer: 'CollectionShelfRecentlyPlayedPage_scrollContainer__2ErJI',
                important: 'CollectionShelfRecentlyPlayedPage_important___ajYP',
                content: 'CollectionShelfRecentlyPlayedPage_content__p4qEp',
                item: 'CollectionShelfRecentlyPlayedPage_item__gQR_c',
            };
        },
        76268: (e, t, l) => {
            (Promise.resolve().then(l.bind(l, 57328)), Promise.resolve().then(l.bind(l, 4682)));
        },
        94092: (e, t, l) => {
            'use strict';
            l.d(t, { T: () => i });
            var a = l(18593),
                o = l(36174);
            let i = (e, t) => {
                var l, i;
                return e.type === o.U.ALBUM
                    ? { type: a.K.Album, meta: { id: (null == (i = e.album) ? void 0 : i.id) || 0 }, from: t || '' }
                    : { type: a.K.Playlist, meta: { id: (null == (l = e.playlist) ? void 0 : l.id) || '' }, from: t || '' };
            };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 5926, 3776, 3089, 3418, 692, 1191, 4119, 5213, 8735, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 1924, 2837, 9638, 4883,
                5200, 1424, 3317, 5847, 2591, 467, 3563, 9004, 763, 2670, 7358,
            ],
            () => e((e.s = 76268)),
        ),
            (_N_E = e.O()));
    },
]);

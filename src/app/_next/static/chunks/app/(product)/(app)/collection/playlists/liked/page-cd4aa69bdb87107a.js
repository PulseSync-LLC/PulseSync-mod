(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5233],
    {
        4044: (e) => {
            e.exports = {
                root: 'NotificationReloadBlocks_root__qNd_1',
                important: 'NotificationReloadBlocks_important__QsAfb',
                text: 'NotificationReloadBlocks_text__TN_U0',
                icon: 'NotificationReloadBlocks_icon__vVN__',
                button: 'NotificationReloadBlocks_button__uXYiL',
                message: 'NotificationReloadBlocks_message__uQ1hC',
            };
        },
        9492: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => C });
            var s = a(88800),
                o = a(65724),
                l = a(53548),
                i = a(50987),
                n = a(74648),
                r = a(17392),
                c = a(31006),
                d = a(19696),
                u = a(24767),
                _ = a(59304),
                m = a(4044),
                p = a.n(m);
            let C = (e) => {
                let { reloadBlocks: t, closeToast: a } = e,
                    m = (0, l.useRef)(null),
                    { formatMessage: C } = (0, i.A)();
                (0, l.useEffect)(() => {
                    var e;
                    null == (e = m.current) || e.focus({ preventScroll: !0 });
                }, []);
                let g = (0, l.useMemo)(
                    () =>
                        (0, s.jsxs)('div', {
                            className: p().message,
                            'data-test-id': r.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, s.jsx)(u.t, {
                                    className: p().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, s.jsx)(n.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, s.jsx)(c.t, {
                                    ref: m,
                                    className: p().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': C({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, s.jsx)(d.t, { variant: 'reset', size: 'xxs', className: p().icon }),
                                }),
                            ],
                        }),
                    [C, t],
                );
                return (0, s.jsx)(_.$, { className: (0, o.$)(p().root, p().important), message: g, closeToast: a });
            };
        },
        11886: (e) => {
            e.exports = {
                root: 'CollectionPlaylistsLikedPage_root__ZyIwA',
                scrollContainer: 'CollectionPlaylistsLikedPage_scrollContainer__H_vPA',
                important: 'CollectionPlaylistsLikedPage_important__GjYTU',
                content: 'CollectionPlaylistsLikedPage_content__WIxhp',
                footer: 'CollectionPlaylistsLikedPage_footer__A60Ui',
                item: 'CollectionPlaylistsLikedPage_item__PpCht',
            };
        },
        54320: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => d });
            var s = a(88800),
                o = a(53548),
                l = a(18755),
                i = a(9492),
                n = a(29595),
                r = a(74965),
                c = a(74773);
            let d = (e, t) => {
                let { notify: a, dismiss: d } = (0, r.l)(),
                    u = (0, o.useRef)(void 0),
                    _ = (0, l.c)(() => {
                        var a;
                        (d({ notificationId: u.current }), (u.current = 0));
                        let s = [...(null != (a = e.lastRejectedPagesList) ? a : [])].reverse().filter((t) => {
                            var a;
                            return (null == (a = e.pageStates) ? void 0 : a[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            s.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, o.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !u.current && (u.current = a((0, s.jsx)(i.L, { reloadBlocks: _ }), { containerId: n.u.ERROR, autoClose: !1 }));
                }, [d, _, a, e.rejectedPagesCount]);
            };
        },
        65799: (e, t, a) => {
            (Promise.resolve().then(a.bind(a, 57328)), Promise.resolve().then(a.bind(a, 89442)));
        },
        89442: (e, t, a) => {
            'use strict';
            a.d(t, { CollectionPlaylistsLikedPage: () => R });
            var s = a(88800),
                o = a(65724),
                l = a(84961),
                i = a(53548),
                n = a(50987),
                r = a(74648),
                c = a(80822),
                d = a(94394),
                u = a(37848),
                _ = a(31266),
                m = a(17392),
                p = a(93230),
                C = a(78614),
                g = a(97674),
                P = a(69630),
                k = a(43861),
                x = a(64284),
                y = a(98427),
                j = a(46422),
                f = a(44230),
                h = a(37670),
                L = a(72288),
                b = a(54320),
                N = a(98904),
                S = a(60266),
                v = a(93317),
                I = a(37770),
                T = a(79418),
                A = a(11886),
                E = a.n(A);
            let R = (0, l.PA)(() => {
                let {
                        user: e,
                        collection: {
                            playlists: { playlistsLiked: t },
                        },
                        settings: { isMobile: a },
                    } = (0, L.g)(),
                    { formatMessage: l } = (0, n.A)(),
                    { contentScrollRef: A, setContentScrollRef: R } = (0, f.g)(),
                    B = (0, j.W)(),
                    O = (0, i.useMemo)(() => ({ Footer: () => (0, s.jsx)(S.A, { children: (0, s.jsx)(N.w, { className: E().footer }) }) }), []);
                (0, h.J)(t.isResolved);
                let w = (0, i.useCallback)(
                    (a) => {
                        e.account.data.uid && t.getData({ userId: e.account.data.uid, sortOrder: p.x.DESC, playlistMetaType: C.S.MUSIC, page: a, pageSize: 20 });
                    },
                    [t, e.account.data.uid],
                );
                ((0, b.X)(t.pagesLoader, w),
                    (0, i.useEffect)(
                        () => () => {
                            t.reset();
                        },
                        [t],
                    ),
                    e.account.data.uid &&
                        t.isNeededToLoad &&
                        (0, i.use)(t.getData({ userId: e.account.data.uid, sortOrder: p.x.DESC, playlistMetaType: C.S.MUSIC, page: 0, pageSize: 20 })));
                let D = t.isShimmerVisible ? 20 : t.items.length;
                return (0, s.jsx)(u.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: c.AppScreen.CollectionPlaylistsScreen,
                    pageIdForFrom: y.b.OWN_PLAYLISTS,
                    children: (0, s.jsx)(P.h, {
                        scrollElement: A,
                        outerTitle: l({ id: 'entity-names.favourite-playlists' }),
                        children: (0, s.jsxs)('div', {
                            className: E().root,
                            'data-test-id': m.Xk.collection.COLLECTION_PLAYLISTS_LIKED_PAGE,
                            children: [
                                (0, s.jsx)(v.Y, {
                                    variant: v.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: B.canBack,
                                    children: (0, s.jsx)(g.t, {
                                        variant: 'h2',
                                        weight: 'bold',
                                        size: 'xl',
                                        lineClamp: 1,
                                        children: (0, s.jsx)(r.A, { id: 'entity-names.favourite-playlists' }),
                                    }),
                                }),
                                (0, s.jsx)(_.F, {
                                    blockId: x.U.PLAYLISTS,
                                    blockType: x.U.PLAYLISTS,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: t.items.length,
                                    children: (0, s.jsx)(T.$, {
                                        className: (0, o.$)(E().scrollContainer, E().important),
                                        customComponents: O,
                                        itemContentCallback: (e) => {
                                            let a = t.items[e],
                                                o = l({ id: 'loading-messages.entity-is-loading' }, { entityName: l({ id: 'entity-names.playlist' }) });
                                            return a
                                                ? (0, s.jsx)(
                                                      d.B,
                                                      {
                                                          objectType: c.DomainObjectType.Playlist,
                                                          objectId: a.id,
                                                          objectPosX: 1,
                                                          objectPosY: e + 1,
                                                          children: (0, s.jsx)(k.B, { playlist: a, contentLinesCount: 3, playbackBlockId: '' }),
                                                      },
                                                      a.key,
                                                  )
                                                : (0, s.jsx)(I.V, { 'aria-label': o });
                                        },
                                        totalCount: D,
                                        onGetDataByPage: w,
                                        pageSize: 20,
                                        totalRequests: t.requestsCount,
                                        listClassName: E().content,
                                        itemClassName: E().item,
                                        handleRef: R,
                                        context: { listAriaLabel: l({ id: 'collection.liked-playlists-list' }) },
                                        isMobileLayout: a,
                                        useWindowScroll: a,
                                    }),
                                }),
                            ],
                        }),
                    }),
                });
            });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 1191, 2031, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 5200, 1424, 3317, 5847, 3291, 244,
                763, 2670, 7358,
            ],
            () => e((e.s = 65799)),
        ),
            (_N_E = e.O()));
    },
]);

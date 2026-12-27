(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2157],
    {
        188: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => r });
            var n = i(18593);
            function r(e) {
                return (null == e ? void 0 : e.data.type) === n.K.Vibe;
            }
        },
        989: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => r });
            let n = new Set(Object.values(i(27673).y)),
                r = (e) => {
                    let t = null == e ? void 0 : e.toLowerCase();
                    return ((e) => 'string' == typeof e && n.has(e))(t) ? t : void 0;
                };
        },
        1500: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => m });
            var n = i(88800),
                r = i(50987),
                o = i(80822),
                a = i(7600),
                s = i(17392),
                l = i(18755),
                c = i(31006),
                u = i(4370),
                d = i(78940);
            let m = (e) => {
                let { isBlock: t = !0, onButtonClick: i } = e,
                    { formatMessage: m } = (0, r.A)(),
                    g = (0, d.Z)(u.Z.collectionVibeRooms.href),
                    p = (0, a.S)(),
                    C = (0, l.c)(() => {
                        (g(), null == i || i(), p({ to: o.AppScreen.MultivibeScreen }));
                    });
                return (0, n.jsx)(c.t, {
                    color: 'secondary',
                    size: 'default',
                    onClick: C,
                    radius: 'xxxl',
                    isBlock: t,
                    'data-test-id': s.Kq.multivibe.MULTIVIBE_GO_TO_COLLECTION_BUTTON,
                    children: m({ id: 'multivibe.go-to-collection-button-text' }),
                });
            };
        },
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
        4370: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => r });
            var n = i(67174);
            let r = {
                main: (0, n.u)('/'),
                chart: (0, n.u)('/chart'),
                chartPodcasts: (0, n.u)('/chart/podcasts'),
                collection: (0, n.u)('/collection'),
                collectionAlbums: (0, n.u)('/collection/albums'),
                collectionArtists: (0, n.u)('/collection/artists'),
                collectionClips: (0, n.u)('/collection/clips'),
                collectionDislikes: (0, n.u)('/collection/dislikes'),
                collectionKids: (0, n.u)('/collection/kids'),
                collectionKidsAlbums: (0, n.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, n.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, n.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, n.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, n.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, n.u)('/collection/multivibes'),
                collectionVibes: (0, n.u)('/collection/vibes'),
                collectionPlaylists: (0, n.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, n.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, n.u)('/collection/playlists/liked'),
                collectionShelf: (0, n.u)('/collection/shelf'),
                collectionShelfLiked: (0, n.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, n.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, n.u)('/collection/shelf/recently-played'),
                concerts: (0, n.u)('/concerts'),
                kids: (0, n.u)('/kids'),
                mixes: (0, n.u)('/mixes'),
                musicHistory: (0, n.u)('/music-history'),
                muzmarket: (0, n.u)('/muzmarket'),
                mymusic: (0, n.u)('/mymusic'),
                mymusicDownloadsTracks: (0, n.u)('/mymusic/downloads/tracks'),
                multivibe: (0, n.u)('/multivibe'),
                nonMusic: (0, n.u)('/non-music'),
                pay: (0, n.u)('/pay'),
                userSlides: (0, n.u)('/slides/user'),
                search: (0, n.u)('/search'),
                searchHistory: (0, n.u)('/search/history'),
                settings: (0, n.u)('/settings'),
                video: (0, n.u)('/video'),
            };
        },
        5114: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 76235)));
        },
        7227: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => a });
            var n = i(40753),
                r = i(989),
                o = i(93512);
            let a = (e, t) => (0, n.wg)({ title: e.name, seeds: e.seeds, description: e.description, type: (0, r.a)(e.type), agent: (0, o.K)(t) });
        },
        7628: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => g });
            var n = i(88800),
                r = i(74648),
                o = i(58390),
                a = i(17392),
                s = i(18755),
                l = i(31006),
                c = i(24767),
                u = i(99890),
                d = i(4086),
                m = i(41928);
            let g = (e) => {
                let { size: t = 'm', variant: i = 'default', color: g = 'primary', withRipple: p = !0, buttonText: C, isBlock: _, key: h, className: v } = e,
                    f = (0, o.useRouter)(),
                    b = (0, m.N)().get(d.QG),
                    y = (0, s.c)(() => {
                        b.authorizationUrl && ((0, u.uV)({ stage: 'attempt-start', trigger: 'user' }), f.push(b.authorizationUrl));
                    });
                return (0, n.jsx)(
                    l.t,
                    {
                        onClick: y,
                        className: v,
                        isBlock: _,
                        color: g,
                        variant: i,
                        size: t,
                        radius: 'xxxl',
                        withRipple: p,
                        'data-test-id': a.S7.UNAUTHORIZED_BUTTON,
                        children: C || (0, n.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, n.jsx)(r.A, { id: 'authorization.enter-button' }) }),
                    },
                    h,
                );
            };
        },
        8962: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => o });
            var n = i(51235),
                r = i(80989);
            let o = (e, t) => (0, n.A)((0, r.f)(e), (0, r.f)(t));
        },
        9264: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => o });
            var n = i(40753),
                r = i(27506);
            let o = n.gK.model('VibeRoomActions', { id: n.gK.string, name: n.gK.maybe(n.gK.string) }).actions((e) => ({
                editRoom: (0, n.L3)(function* (t) {
                    var i;
                    let { roomId: o, name: a } = t,
                        s = a.trim();
                    if ((null == (i = e.name) ? void 0 : i.trim()) === s) return r.F.OK;
                    let { waveResource: l, modelActionsLogger: c } = (0, n._$)(e);
                    try {
                        return (yield l.editRoom({ roomId: o, name: s }), (e.name = s), r.F.OK);
                    } catch (e) {
                        return (c.error(e), r.F.ERROR);
                    }
                }),
                exitRoom: (0, n.L3)(function* (t) {
                    let { roomId: i } = t,
                        { waveResource: o, modelActionsLogger: a } = (0, n._$)(e);
                    try {
                        return (yield o.exitRoom({ roomId: i }), r.F.OK);
                    } catch (e) {
                        return (a.error(e), r.F.ERROR);
                    }
                }),
            }));
        },
        9492: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => C });
            var n = i(88800),
                r = i(65724),
                o = i(53548),
                a = i(50987),
                s = i(74648),
                l = i(17392),
                c = i(31006),
                u = i(19696),
                d = i(24767),
                m = i(59304),
                g = i(4044),
                p = i.n(g);
            let C = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    g = (0, o.useRef)(null),
                    { formatMessage: C } = (0, a.A)();
                (0, o.useEffect)(() => {
                    var e;
                    null == (e = g.current) || e.focus({ preventScroll: !0 });
                }, []);
                let _ = (0, o.useMemo)(
                    () =>
                        (0, n.jsxs)('div', {
                            className: p().message,
                            'data-test-id': l.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, n.jsx)(d.t, {
                                    className: p().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, n.jsx)(s.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, n.jsx)(c.t, {
                                    ref: g,
                                    className: p().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': C({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, n.jsx)(u.t, { variant: 'reset', size: 'xxs', className: p().icon }),
                                }),
                            ],
                        }),
                    [C, t],
                );
                return (0, n.jsx)(m.$, { className: (0, r.$)(p().root, p().important), message: _, closeToast: i });
            };
        },
        9590: (e) => {
            e.exports = {
                root: 'EntityCardShimmer_root__Sh7ah',
                subcover: 'EntityCardShimmer_subcover__ESt3R',
                cover: 'EntityCardShimmer_cover__BXtjT',
                cover_round: 'EntityCardShimmer_cover_round__Ci3zW',
                cover_withSubcover: 'EntityCardShimmer_cover_withSubcover__v9l5y',
                infoContainer: 'EntityCardShimmer_infoContainer__22kYk',
                infoContainer_centered: 'EntityCardShimmer_infoContainer_centered__cxlPO',
                title: 'EntityCardShimmer_title__GQ2jX',
                title_withSubcover: 'EntityCardShimmer_title_withSubcover__lBHBC',
                content_linesCount_1: 'EntityCardShimmer_content_linesCount_1__JHlue',
                content_linesCount_2: 'EntityCardShimmer_content_linesCount_2__CMvO5',
                content_linesCount_3: 'EntityCardShimmer_content_linesCount_3__mPzav',
                content_linesCount_4: 'EntityCardShimmer_content_linesCount_4__8KtHO',
            };
        },
        10995: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => u });
            var n = i(40753),
                r = i(17513),
                o = i(41814),
                a = i(9264),
                s = i(89939),
                l = i(63425);
            let c = n.gK.model('VibeRoomMember', { uid: n.gK.maybe(n.gK.number), name: n.gK.string, cover: l.$, status: n.gK.maybe(n.gK.string) }).views((e) => ({
                    get isActive() {
                        return e.status === s.I.ACTIVE;
                    },
                })),
                u = n.gK
                    .compose('VibeRoom', a.u, n.gK.model({ owner: c, members: n.gK.array(c), wave: n.gK.maybe(o.G), status: n.gK.maybe(n.gK.string) }))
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
        11325: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'PlayButtonWithCover_root__s6Orw',
                coverImage: 'PlayButtonWithCover_coverImage__DhS1R',
                cover: 'PlayButtonWithCover_cover__5__Ms',
                playingAnimation: 'PlayButtonWithCover_playingAnimation__HWuOW',
                control: 'PlayButtonWithCover_control__iZy3t',
                playButton: 'PlayButtonWithCover_playButton__rV9pQ',
                playButton_loading: 'PlayButtonWithCover_playButton_loading__bqydK',
                'applying-setting': 'PlayButtonWithCover_applying-setting__ZvViA',
                root_current: 'PlayButtonWithCover_root_current__2QYEm',
                root_playing: 'PlayButtonWithCover_root_playing__tAgph',
                root_disabled: 'PlayButtonWithCover_root_disabled__EHoIx',
                root_withModalAccess: 'PlayButtonWithCover_root_withModalAccess__vTl65',
                root_disliked: 'PlayButtonWithCover_root_disliked__FoWzV',
                spinner: 'PlayButtonWithCover_spinner__ryn04',
                playButtonIcon: 'PlayButtonWithCover_playButtonIcon__DRjkN',
            };
        },
        12863: (e) => {
            e.exports = { root: 'VibeRoomCreateSuccess_root__bCDqM' };
        },
        12876: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => C });
            var n = i(88800),
                r = i(65724),
                o = i(53548),
                a = i(50987),
                s = i(17392),
                l = i(31006),
                c = i(19696),
                u = i(23299),
                d = i(84172),
                m = i.n(d);
            let g = { mainAxis: 10 },
                p = { isEnabled: !0, width: 20, height: 8, tipRadius: 2, className: m().arrow },
                C = (e) => {
                    let {
                            contentElement: t,
                            buttons: i,
                            className: d,
                            popoverContentClassName: C,
                            renderChildren: _,
                            renderChildrenText: h,
                            isOpened: v,
                            onOpenChange: f,
                            arrowProps: b,
                            offsetOptions: y,
                            isNested: L,
                            isEnabled: x = !0,
                            contentDataTestId: E,
                            ...A
                        } = e,
                        [I, S] = (0, o.useState)(!1),
                        T = (0, o.useId)(),
                        N = null != f ? f : S,
                        [j, P] = (0, o.useState)(!0),
                        { formatMessage: R } = (0, a.A)(),
                        M = (0, o.useCallback)(() => {
                            (P(!0), N(!1));
                        }, [P, N]),
                        w = (0, o.useCallback)((e) => {
                            e.stopPropagation();
                        }, []),
                        V = (0, o.useCallback)(
                            (e) => (t) => {
                                var i;
                                (t.stopPropagation(), P(null != (i = null == e ? void 0 : e(t)) && i), N(!1));
                            },
                            [P, N],
                        ),
                        O = (0, o.useMemo)(() => ({ ...p, ...b }), [b]),
                        k = (0, o.useMemo)(
                            () =>
                                i.map((e) => {
                                    let t = {
                                        className: (0, r.$)(m().button, e.props.className),
                                        onClick: V(e.props.onClick),
                                        'data-test-id': s.S7.POPOVER_WITH_ACTIONS_ACTION_BUTTON,
                                    };
                                    return (0, o.cloneElement)(e, t);
                                }),
                            [i, V],
                        ),
                        H = (0, o.useMemo)(() => {
                            let e = { isPopoverEnabled: x };
                            return (x && (e.popoverText = h), _(e));
                        }, [_, x, h]);
                    return x
                        ? (0, n.jsxs)(u.n, {
                              open: null != v ? v : I,
                              onOpenChange: N,
                              arrowProps: O,
                              offsetOptions: y || g,
                              isNested: L,
                              returnFocus: j,
                              ...A,
                              children: [
                                  H,
                                  (0, n.jsx)(u.t, {
                                      'aria-labelledby': T,
                                      className: (0, r.$)(m().popoverContent, C),
                                      onClick: w,
                                      'data-test-id': E,
                                      children: (0, n.jsxs)('div', {
                                          className: (0, r.$)(m().root, d),
                                          children: [
                                              !L &&
                                                  (0, n.jsx)(l.t, {
                                                      className: m().closeButton,
                                                      color: 'primary',
                                                      variant: 'text',
                                                      radius: 'round',
                                                      size: 'xxs',
                                                      onClick: M,
                                                      icon: (0, n.jsx)(c.t, { variant: 'close', size: 'xs' }),
                                                      'aria-label': R({ id: 'interface-actions.close' }),
                                                      'data-test-id': s.S7.POPOVER_WITH_ACTIONS_CLOSE_BUTTON,
                                                  }),
                                              (0, n.jsxs)('div', {
                                                  className: m().content,
                                                  'data-test-id': s.S7.POPOVER_WITH_ACTIONS_TEXT,
                                                  children: [(0, n.jsx)('div', { id: T, children: t }), (0, n.jsx)('div', { className: m().buttons, children: k })],
                                              }),
                                          ],
                                      }),
                                  }),
                              ],
                          })
                        : H;
                };
        },
        14912: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => r });
            var n = i(53548);
            let r = () =>
                (0, n.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
        },
        15324: (e) => {
            e.exports = { root: 'VirtualGrid_root__nSEzJ', column: 'VirtualGrid_column__P8hJp', row: 'VirtualGrid_row__PL5V_' };
        },
        16818: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => l });
            var n = i(53647),
                r = i(4086),
                o = i(41928),
                a = i(65523),
                s = i(57448);
            let l = () => {
                let e = (0, o.N)(),
                    t = e.get(r.oo),
                    i = e.get(r.QG),
                    l = e.get(r.uM),
                    c = e.get(r.ff),
                    u = e.get(r.V4),
                    d = e.get(r.P0),
                    m = (0, s.f)(),
                    g = (0, a.U)(),
                    p = (0, o.N)().get(r.TK),
                    C = e.get(r.ni),
                    _ = e.get(r.RD),
                    h = new n.si(),
                    v = new n.fW();
                return {
                    ...m,
                    acqOffers: l,
                    disclaimerDictionary: c,
                    logger: g,
                    modelActionsLogger: p,
                    localStorage: h,
                    sessionStorage: v,
                    containerStorage: t,
                    authorization: i,
                    config: u,
                    clientSafeConfig: d,
                    landingSdk: C,
                    tagSandbox: _,
                };
            };
        },
        20552: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionNotFoundPage: () => a });
            var n = i(88800),
                r = i(84961),
                o = i(24975);
            let a = (0, r.PA)(() => (0, n.jsx)(o.NotFound, {}));
        },
        21576: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => d });
            var n = i(88800),
                r = i(84961),
                o = i(53548),
                a = i(88542),
                s = i(47969),
                l = i(53360),
                c = i(15324),
                u = i.n(c);
            let d = (0, r.PA)((e) => {
                let {
                        count: t,
                        rowGap: i,
                        columnGap: r,
                        getEstimateRowSize: c,
                        minColumnCount: d = 2,
                        minColumnWidth: m,
                        maxColumnWidth: g,
                        maxColumnCount: p,
                        renderItemByIndex: C,
                        onChangeRange: _,
                    } = e,
                    [h, v] = (0, a.d)(),
                    {
                        virtualizer: f,
                        rowResizeObserver: b,
                        columnCount: y,
                        indices: L,
                    } = (0, s.L)({
                        count: t,
                        rowGap: i,
                        columnGap: r,
                        getEstimateRowSize: c,
                        minColumnCount: d,
                        minColumnWidth: m,
                        maxColumnWidth: g,
                        maxColumnCount: p,
                        containerRef: h,
                    });
                (0, o.useEffect)(() => {
                    !f.isScrolling && f.range && (null == _ || _(f.range, y));
                }, [_, f.isScrolling, f.range, y]);
                let x = { '--virtual-grid-height': ''.concat(f.getTotalSize(), 'px'), '--virtual-grid-column-count': y, '--virtual-grid-column-gap': ''.concat(r, 'px') };
                return (0, n.jsx)('div', {
                    ref: v,
                    style: x,
                    className: u().root,
                    children: f
                        .getVirtualItems()
                        .map((e) =>
                            (0, n.jsx)(
                                l.U,
                                {
                                    className: u().row,
                                    columnClassName: u().column,
                                    virtualItem: e,
                                    resizeObserver: b,
                                    indices: L,
                                    renderItemByIndex: C,
                                    scrollMargin: f.options.scrollMargin,
                                },
                                e.key,
                            ),
                        ),
                });
            });
        },
        21737: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => s });
            var n = i(40753),
                r = i(7227),
                o = i(51231);
            let a = (e) => (0, n.wg)({ uid: e.uid, name: e.name, cover: (0, o.p)(e.cover), status: e.status }),
                s = (e) =>
                    (0, n.wg)({
                        id: e.id,
                        name: e.name,
                        owner: a(e.owner),
                        members: e.members.filter((t) => t.uid !== e.owner.uid).map(a),
                        wave: e.wave ? (0, r.l)(e.wave) : void 0,
                        status: e.status,
                    });
        },
        24975: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { NotFound: () => R }));
            var n = i(88800),
                r = i(65724),
                o = i(84961),
                a = i(74648);
            i(30282);
            var s = i(80822),
                l = i(78126),
                c = i(31266),
                u = i(94394),
                d = i(37848),
                m = i(17392),
                g = i(19696),
                p = i(72113),
                C = i(97674),
                _ = i(24767),
                h = i(98427),
                v = i(44230),
                f = i(4370),
                b = i(95210),
                y = i(16689),
                L = i(53548),
                x = i(72288),
                E = i(26827),
                A = i.n(E),
                I = i(7600),
                S = i(18755),
                T = i(31006),
                N = i(78940);
            let j = () => {
                    let e = (0, I.S)(),
                        t = (0, N.Z)(f.Z.main.href),
                        i = (0, S.c)(() => {
                            (e({ to: s.AppScreen.MainScreen }), t());
                        });
                    return (0, n.jsx)(T.t, {
                        onClick: i,
                        className: A().button,
                        role: 'link',
                        color: 'secondary',
                        size: 'l',
                        radius: 'xxxl',
                        children: (0, n.jsx)(_.t, { type: 'controls', variant: 'span', size: 'm', children: (0, n.jsx)(a.A, { id: 'navigation.page-main' }) }),
                    });
                },
                P = (0, o.PA)((e) => {
                    let { className: t, title: i, description: o, iconVariant: d = 'musicLogo', iconClassName: h, iconSize: E } = e,
                        { contentRef: I, setContentScrollRef: S } = (0, v.g)();
                    return (
                        (0, l.u)(),
                        (0, b.N)(!0),
                        !(function () {
                            let { location: e } = (0, x.g)();
                            (0, L.useEffect)(
                                () => (
                                    e.setNotFound(!0),
                                    () => {
                                        e.setNotFound(!1);
                                    }
                                ),
                                [e],
                            );
                        })(),
                        (0, n.jsxs)(p.N, {
                            className: (0, r.$)(A().root, { [A().root_desktop]: !I }, t),
                            containerClassName: A().container,
                            ref: S,
                            'data-test-id': m.e8.notFound.NOT_FOUND,
                            children: [
                                (0, n.jsx)(y.L, { withBackwardFallback: '/', className: A().navigation, withForwardControl: !1 }),
                                (0, n.jsx)(c.F, {
                                    blockId: s.EntityTypes.Error,
                                    blockType: s.EntityTypes.Error,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, n.jsxs)('div', {
                                        className: A().content,
                                        children: [
                                            (0, n.jsx)(g.t, { className: (0, r.$)(A().icon, h), variant: d, size: E }),
                                            (0, n.jsx)(C.t, {
                                                className: (0, r.$)(A().title, A().important),
                                                variant: 'h3',
                                                size: 'xs',
                                                'data-test-id': m.e8.notFound.NOT_FOUND_TITLE,
                                                children: i || (0, n.jsx)(a.A, { id: 'page-error.page-does-not-exist' }),
                                            }),
                                            (0, n.jsx)(_.t, {
                                                className: (0, r.$)(A().text, A().important),
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'normal',
                                                children: o || (0, n.jsx)(a.A, { id: 'page-error.page-does-not-exist-description' }),
                                            }),
                                            (0, n.jsx)(u.B, {
                                                objectType: s.DomainObjectType.Link,
                                                objectId: f.Z.main.href,
                                                objectPosX: 1,
                                                objectPosY: 1,
                                                children: (0, n.jsx)(j, {}),
                                            }),
                                        ],
                                    }),
                                }),
                            ],
                        })
                    );
                }),
                R = (e) =>
                    (0, n.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: s.AppScreen.PageNotFoundScreen,
                        pageIdForFrom: h.b.PAGE_NOT_FOUND_SCREEN,
                        pageStyle: s.PageStyles.Fullscreen,
                        pagePlacement: s.PagePlacements.Fullscreen,
                        mainObjectType: s.DomainObjectType.NonApplicable,
                        mainObjectId: s.DomainObjectType.NonApplicable,
                        children: (0, n.jsx)(P, { ...e }),
                    });
        },
        25572: (e) => {
            e.exports = {
                root: 'MultivibeImage_root__X8dC_',
                root_marginBlockStart: 'MultivibeImage_root_marginBlockStart__HuA2M',
                image: 'MultivibeImage_image___49QZ',
            };
        },
        26827: (e) => {
            e.exports = {
                root: 'NotFound_root__47ZX6',
                root_desktop: 'NotFound_root_desktop___QqSb',
                container: 'NotFound_container__h1XeE',
                navigation: 'NotFound_navigation__q8rIW',
                content: 'NotFound_content__3kry_',
                icon: 'NotFound_icon___Wa9y',
                title: 'NotFound_title__akG_o',
                important: 'NotFound_important__z1LWl',
                text: 'NotFound_text__oxDZv',
                button: 'NotFound_button__jF4uH',
            };
        },
        27262: (e) => {
            e.exports = {
                animation_scaled: 'PinButton_animation_scaled__Aj6LA',
                scale: 'PinButton_scale__nyvJS',
                animation_unscaled: 'PinButton_animation_unscaled__QM3sC',
                unscale: 'PinButton_unscale__a8LwS',
            };
        },
        27817: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => d });
            var n = i(88800),
                r = i(84961),
                o = i(53548),
                a = i(74648),
                s = i(17392),
                l = i(19696),
                c = i(42551),
                u = i(72288);
            let d = (0, r.PA)((e) => {
                let { isPinned: t, onClick: i, disabled: r, className: d, iconClassName: m } = e,
                    { user: g } = (0, u.g)(),
                    p = t ? 'unpin' : 'pin',
                    C = t ? s.S7.CONTEXT_MENU_UNPIN_BUTTON : s.S7.CONTEXT_MENU_PIN_BUTTON,
                    _ = (0, o.useMemo)(() => (t ? (0, n.jsx)(a.A, { id: 'interface-actions.unpin' }) : (0, n.jsx)(a.A, { id: 'interface-actions.pin' })), [t]);
                return (0, n.jsx)(c.Dr, {
                    className: d,
                    onClick: i,
                    icon: (0, n.jsx)(l.t, { className: m, variant: p, size: 'xxs' }),
                    'data-test-id': C,
                    disabled: r || !g.isAuthorized,
                    children: _,
                });
            });
        },
        30664: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => u });
            var n = i(88800),
                r = i(65724),
                o = i(17392),
                a = i(74402),
                s = i(15757),
                l = i(25572),
                c = i.n(l);
            let u = (e) => {
                let {
                    radius: t = 'l',
                    size: i = 150,
                    src: l = 'avatars.mds.yandex.net/get-music-misc/29541/img.6a58b7c40bdb737c087aeab6/%%',
                    className: u,
                    imageClassName: d,
                    withSrcSet: m = !0,
                    withAspectRatio: g = !0,
                    withTopSpace: p = !0,
                } = e;
                return (0, n.jsx)(s.t, {
                    className: (0, r.$)(c().root, u, { [c().root_marginBlockStart]: p }),
                    radius: t,
                    children: (0, n.jsx)(a._, {
                        className: (0, r.$)(c().image, d),
                        src: l,
                        size: i,
                        alt: '',
                        'aria-hidden': !0,
                        fit: 'cover',
                        withAvatarReplace: !0,
                        withAspectRatio: g,
                        withSrcSet: m,
                        'data-test-id': o.Kq.multivibe.MULTIVIBE_MODAL_IMAGE,
                    }),
                });
            };
        },
        32721: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => n });
            var n = (function (e) {
                return (
                    (e.ALBUM = 'album'),
                    (e.ARTIST = 'artist'),
                    (e.PLAYLIST = 'playlist'),
                    (e.TRACK = 'track'),
                    (e.GENRE = 'genre'),
                    (e.ACTIVITY = 'activity'),
                    (e.MOOD = 'mood'),
                    (e.MICRO_GENRE = 'micro-genre'),
                    e
                );
            })({});
        },
        33719: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => b });
            var n = i(88800),
                r = i(65724),
                o = i(53548),
                a = i(17392),
                s = i(74402),
                l = i(12737),
                c = i(24767),
                u = i(50987),
                d = i(74648),
                m = i(18755),
                g = i(15077),
                p = i(72288),
                C = i(97956),
                _ = i(91292),
                h = i(59304),
                v = i(95641),
                f = i.n(v);
            let b = (e) => {
                let {
                        closeToast: t,
                        className: i,
                        coverUri: v,
                        entityTitle: b,
                        entityDescription: y,
                        entityVariant: L,
                        entityUrl: x,
                        customCover: E,
                        radius: A,
                        isPinned: I,
                    } = e,
                    S = (() => {
                        let { formatMessage: e } = (0, u.A)(),
                            { experiments: t } = (0, p.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: r, values: o, entityTitle: a, entityDescription: s } = i;
                            switch (r) {
                                case g.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.album-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: a }),
                                    };
                                case g.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: a }),
                                    };
                                case g.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: a }),
                                    };
                                case g.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.podcast-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: a }),
                                    };
                                case g.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.playlist-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: a }),
                                    };
                                case g.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.artist-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: a }),
                                    };
                                case g.c.VIBE:
                                    if (!t.checkExperiment(C.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, n.jsx)(d.A, { id: 'notifications-info.my-vibe-pinned-in-menu', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-pinned-in-menu' }, { entity: a }),
                                        };
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.entity-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.entity-pinned-in-menu' }, { entity: a, description: s }),
                                    };
                            }
                        });
                    })(),
                    T = (() => {
                        let { formatMessage: e } = (0, u.A)(),
                            { experiments: t } = (0, p.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: r, values: o, entityTitle: a, entityDescription: s } = i;
                            switch (r) {
                                case g.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.album-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: a }),
                                    };
                                case g.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: a }),
                                    };
                                case g.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: a }),
                                    };
                                case g.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: a }),
                                    };
                                case g.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: a }),
                                    };
                                case g.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.artist-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: a }),
                                    };
                                case g.c.VIBE:
                                    if (!t.checkExperiment(C.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, n.jsx)(d.A, { id: 'notifications-info.my-vibe-unpinned-from-menu', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-unpinned-from-menu' }, { entity: a }),
                                        };
                                    return {
                                        caption: (0, n.jsx)(d.A, { id: 'notifications-info.entity-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.entity-unpinned-from-menu' }, { entity: a, description: s }),
                                    };
                            }
                        });
                    })(),
                    N = (0, o.useMemo)(
                        () =>
                            x
                                ? (0, n.jsx)(_.N, {
                                      className: f().link,
                                      href: x,
                                      title: b,
                                      children: (0, n.jsxs)(c.t, {
                                          className: f().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', b, '\xa0'],
                                      }),
                                  })
                                : (0, n.jsxs)(c.t, {
                                      className: f().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: b,
                                      children: ['\xa0', b, '\xa0'],
                                  }),
                        [b, x],
                    ),
                    j = (0, o.useMemo)(
                        () => E || (0, n.jsx)(s._, { className: f().image, src: v, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [v, E],
                    ),
                    P = (0, o.useMemo)(() => {
                        let e = { entity: N, description: y };
                        return I
                            ? S({ entityVariant: L, values: e, entityTitle: b, entityDescription: y })
                            : T({ entityVariant: L, values: e, entityTitle: b, entityDescription: y });
                    }, [N, y, I, T, L, b, S]);
                return (0, n.jsx)(h.$, {
                    className: (0, r.$)(f().root, { [f().root_withLongText]: L === g.c.AUDIOBOOK }, i),
                    closeToast: t,
                    cover: j,
                    message: (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)(l.t, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': P.ariaLabel }) }),
                            (0, n.jsx)(c.t, {
                                className: f().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': a.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: P.caption,
                            }),
                        ],
                    }),
                    coverRadius: A,
                });
            };
        },
        34303: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => n });
            var n = (function (e) {
                return (
                    (e.TAB = 'tab'),
                    (e.URL = 'url'),
                    (e.ACTIVE_TAB = 'activeTab'),
                    (e.BLOCK = 'block'),
                    (e.IDS = 'ids'),
                    (e.ACTIVE_INDEX = 'activeIndex'),
                    (e.SORT = 'sort'),
                    (e.OPEN_TRAILER = 'openTrailer'),
                    (e.DEEPLINK = 'deeplink'),
                    (e.SEEDS = 'seeds'),
                    (e.STATION_ID = 'stationId'),
                    (e.OPEN_PLAYER = 'openPlayer'),
                    (e.SCREEN = 'screen'),
                    (e.CLID = 'clid'),
                    (e.UTM_SOURCE = 'utm_source'),
                    (e.YCLID = 'yclid'),
                    (e.UTM_CAMPAIGN = 'utm_campaign'),
                    (e.UTM_MEDIUM = 'utm_medium'),
                    (e.REF_ID = 'ref_id'),
                    (e.LUMEN_AWAKE_PARAM = 'shouldAwakeLumen'),
                    (e.BEST_PLAY = 'bestPlay'),
                    (e.TEXT = 'text'),
                    e
                );
            })({});
        },
        34945: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => l });
            var n = i(88800),
                r = i(65724),
                o = i(17392),
                a = i(97811),
                s = i.n(a);
            let l = (e) => {
                let { className: t, stopAnimation: i } = e;
                return (0, n.jsx)('div', { className: (0, r.$)(s().root, { [s().root_stopAnimation]: i }, t), 'data-test-id': o.S7.PLAYING_ANIMATION });
            };
        },
        34961: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => _, s: () => h });
            var n = i(88800),
                r = i(84961),
                o = i(58390),
                a = i(53548),
                s = i(33580),
                l = i(39499),
                c = i(89108),
                u = i(70003),
                d = i(72288),
                m = i(16818);
            (0, r.eO)(!1);
            let g = (0, a.createContext)(null),
                p = (e) => {
                    let { children: t, store: i, storeKey: r } = e,
                        o = (0, a.useMemo)(() => ({ store: i, storeKey: r }), [i, r]);
                    return (0, n.jsx)(g.Provider, { value: o, children: t });
                },
                C = (e) => {
                    let { nonce: t, patchKey: i, patchesRef: r } = e;
                    return (
                        (0, o.useServerInsertedHTML)(() => {
                            let e = r.current;
                            return ((r.current = []), 0 === e.length)
                                ? null
                                : (0, n.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, s.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(c.O, "'));\n    "))(i, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                _ = (e) => {
                    let { createStore: t, patchKey: i } = e,
                        r = () => {
                            var e, t;
                            let n = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[i]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[i], n);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: o, nonce: a } = e,
                                s = (0, m.Y)(),
                                l = (0, d.g)(),
                                { store: g, patchesRef: _ } = (0, u.m)({
                                    createStore: () => t({ ...s, rootStore: l }),
                                    getPendingPatchBatches: r,
                                    patchesUpdatedEventName: c.O,
                                });
                            return (0, n.jsxs)(n.Fragment, {
                                children: [(0, n.jsx)(C, { nonce: a, patchKey: i, patchesRef: _ }), (0, n.jsx)(p, { store: g, storeKey: i, children: o })],
                            });
                        },
                    };
                };
            function h(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    i = (0, a.useContext)(g);
                if (!i || i.storeKey !== e) {
                    var n;
                    if (!t) return null;
                    throw new l.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (n = null == i ? void 0 : i.storeKey) ? n : 'null', expectedStoreKey: e },
                    });
                }
                return i.store;
            }
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => o });
            var n = i(53548);
            i(30282);
            var r = i(58390);
            let o = (e) => {
                let t = (0, r.usePathname)(),
                    [i, o] = (0, n.useState)(!1);
                ((0, n.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, n.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), o(!0));
                    }, [e, i, t]));
            };
        },
        37770: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => c });
            var n = i(88800),
                r = i(65724),
                o = i(17392),
                a = i(1952),
                s = i(9590),
                l = i.n(s);
            let c = (e) => {
                let {
                    isActive: t,
                    className: i,
                    shimmerClassName: s,
                    round: c,
                    'aria-label': u,
                    centered: d,
                    withInfo: m = !0,
                    linesCount: g = 3,
                    withSubcover: p,
                    radius: C = 'l',
                } = e;
                return (0, n.jsxs)('div', {
                    'aria-label': u,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, r.$)(l().root, i),
                    'data-test-id': o.S7.ENTITY_CARD_SHIMMER,
                    children: [
                        p && (0, n.jsx)(a.W, { isActive: t, className: l().subcover, radius: 'l' }),
                        (0, n.jsx)(a.W, { isActive: t, className: (0, r.$)(l().cover, s, { [l().cover_round]: c, [l().cover_withSubcover]: p }), radius: C }),
                        m &&
                            (0, n.jsx)('div', {
                                className: (0, r.$)(l().infoContainer, l()['content_linesCount_'.concat(g)], { [l().infoContainer_centered]: d }),
                                children: (0, n.jsx)(a.W, { isActive: t, className: (0, r.$)(l().title, { [l().title_withSubcover]: p }), radius: 's' }),
                            }),
                    ],
                });
            };
        },
        39267: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => v });
            var n = i(88800),
                r = i(65724),
                o = i(84961),
                a = i(53548),
                s = i(50987),
                l = i(17392),
                c = i(15757),
                u = i(81038),
                d = i(72288),
                m = i(81877),
                g = i(16704),
                p = i(34945),
                C = i(11325),
                _ = i.n(C);
            let h = (0, o.PA)((e) => {
                    let {
                            className: t,
                            isAvailable: i,
                            isCoverAvailable: o = i,
                            hasContentRestrictionModalAccess: a,
                            isDisliked: C,
                            coverUri: h,
                            title: v,
                            onPlayButtonClick: f,
                            isPlaying: b,
                            isCurrent: y,
                            radius: L,
                            isPlayButtonLoading: x,
                            isLoading: E,
                            shouldShowControl: A = !0,
                            ariaDescribedBy: I,
                            ignoreDislikedStyles: S,
                            entityCoverStyle: T,
                            forwardRef: N,
                            playButtonIconSize: j = 'xs',
                            alt: P,
                            withLoadingIndicator: R,
                            coverClassName: M,
                            entityCoverClassName: w,
                            controlClassName: V,
                            fallbackIconSize: O = 'xs',
                        } = e,
                        { formatMessage: k } = (0, s.A)(),
                        {
                            settings: { isMobile: H },
                        } = (0, d.g)();
                    return (0, n.jsx)('div', {
                        className: (0, r.$)(_().root, t, {
                            [_().root_disabled]: !i,
                            [_().root_withModalAccess]: a,
                            [_().root_current]: y,
                            [_().root_disliked]: C && !S,
                            [_().root_playing]: b,
                        }),
                        'data-test-id': l.S7.PLAY_BUTTON_WITH_COVER,
                        children: (0, n.jsxs)(c.t, {
                            className: (0, r.$)(_().cover, M),
                            radius: L,
                            children: [
                                (0, n.jsx)(m.B, {
                                    className: (0, r.$)(_().coverImage, w),
                                    src: h,
                                    size: 100,
                                    alt: null != P ? P : k({ id: 'entity-names.track-name' }, { trackName: v }),
                                    fit: 'cover',
                                    withAvatarReplace: !0,
                                    isAvailable: o,
                                    fallbackIconSize: O,
                                    style: T,
                                    withLoadingIndicator: R,
                                }),
                                A &&
                                    (0, n.jsxs)('div', {
                                        className: (0, r.$)(_().control, V),
                                        children: [
                                            !E && (0, n.jsx)(p.P, { stopAnimation: !b, className: _().playingAnimation }),
                                            E && H && (0, n.jsx)(u.y, { size: 'xs', className: _().spinner }),
                                            !H &&
                                                (0, n.jsx)(g.D, {
                                                    ref: N,
                                                    variant: 'filled',
                                                    className: (0, r.$)(_().playButton, { [_().playButton_loading]: x }),
                                                    iconClassName: _().playButtonIcon,
                                                    isPlaying: b,
                                                    onClick: f,
                                                    iconSize: j,
                                                    ariaDescribedBy: I,
                                                    disabled: !i && !a,
                                                }),
                                        ],
                                    }),
                            ],
                        }),
                    });
                }),
                v = (0, a.forwardRef)((e, t) => (0, n.jsx)(h, { forwardRef: t, ...e }));
        },
        41814: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => d });
            var n = i(40753),
                r = i(80989),
                o = i(27673),
                a = i(50633),
                s = i(97956),
                l = i(90420),
                c = i(63425);
            let u = n.gK.model('VibeAgent', { animationUri: n.gK.string, cover: c.$, entityType: n.gK.maybe(n.gK.string) }),
                d = n.gK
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
                                    if (t.stationId !== l.M1) return e.title;
                                    else if (e.seeds.length > 1) return e.title;
                                }
                                return null;
                            },
                            get pinId() {
                                return (0, r.f)(e.seeds);
                            },
                            get isPinned() {
                                if (!(0, n._n)(e)) return !1;
                                let { pinsCollection: t } = (0, a.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isLikeEnabled() {
                                return e.seeds.length > 0 && e.seeds.every((e) => e !== l.M1 && e !== l.yx && !e.startsWith('playlist:'));
                            },
                            get isShareEnabled() {
                                return t.isLikeEnabled && t.stationType !== l.q7 && t.stationType !== l.N7;
                            },
                            get isLiked() {
                                if (!(0, n._n)(e)) return !1;
                                let { library: t } = (0, a.M)(e);
                                return t.isVibeLiked(e.seeds);
                            },
                            get stationType() {
                                var c, u;
                                return null != (u = null == (c = t.stationId) ? void 0 : c.split(':')[0]) ? u : '';
                            },
                            get isMix() {
                                return e.type === o.y.MIX;
                            },
                            get isQ2V() {
                                return e.type === o.y.Q2V;
                            },
                            get shouldShowAgent() {
                                if (!(0, n._n)(e)) return !1;
                                let { experiments: t } = (0, a.M)(e);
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
                            let { pinsCollection: t, user: i } = (0, a.M)(e);
                            if (i.isAuthorized) return yield t.toggleVibePin({ seeds: e.seeds }, e.pinId);
                        }),
                        toggleLike: (0, n.L3)(function* () {
                            if (!(0, n._n)(e) || !e.isLikeEnabled) return;
                            let { library: t, user: i } = (0, a.M)(e);
                            if (i.isAuthorized) return yield t.toggleVibeLike({ seeds: [...e.seeds] });
                        }),
                        getDescription() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                            if (!(0, n._n)(e)) return t;
                            let { experiments: i } = (0, a.M)(e);
                            return i.checkExperiment(s.z.WebNextVibeDescription, 'on') && void 0 !== (null == e ? void 0 : e.description) ? e.description : t;
                        },
                    }));
        },
        42674: (e) => {
            e.exports = {
                root: 'Login_root__VtFg_',
                title: 'Login_title__dqQz1',
                important: 'Login_important__Z8S9I',
                text: 'Login_text__1uju5',
                button: 'Login_button__ZYvZY',
            };
        },
        46372: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => L });
            var n = i(88800),
                r = i(50987),
                o = i(33580),
                a = i(39499),
                s = i(4086),
                l = i(41928),
                c = i(65523),
                u = i(29595),
                d = i(74965),
                m = i(72131),
                g = i(202),
                p = i(66943),
                C = i(74648),
                _ = i(19696),
                h = i(24767),
                v = i(59304),
                f = i(12863),
                b = i.n(f);
            let y = (e) => {
                    let { closeToast: t } = e,
                        i = (0, n.jsx)(h.t, { variant: 'div', type: 'controls', size: 'm', children: (0, n.jsx)(C.A, { id: 'multivibe.link-successfully-copied' }) });
                    return (0, n.jsx)(v.$, {
                        className: b().root,
                        closeToast: t,
                        cover: (0, n.jsx)(_.t, { size: 'xs', variant: 'chain' }),
                        message: i,
                        coverRadius: 's',
                    });
                },
                L = (e) => {
                    let { onSuccess: t } = e,
                        { notify: i } = (0, d.l)(),
                        { formatMessage: C } = (0, r.A)(),
                        _ = (0, c.U)(),
                        h = (0, l.N)().get(s.V4),
                        v = (0, m._)(h.webHost),
                        { startClipboardWrite: f } = (0, g.$)({
                            format: (e) => {
                                let { href: t } = (0, o.no)('/multivibe/:roomId', { params: { roomId: e }, options: { host: 'https://'.concat(v) } });
                                return t;
                            },
                            onSuccess: () => {
                                (i((0, n.jsx)(y, {}), { containerId: u.u.INFO }), null == t || t());
                            },
                            onError: (e) => {
                                (_.error(new a.t('Failed to copy vibe room invite link', { cause: e })),
                                    i((0, n.jsx)(p.h, { error: C({ id: 'error-messages.multivibe-create-link' }) }), { containerId: u.u.ERROR }));
                            },
                        });
                    return { initCopyVibeRoomInviteLink: f };
                };
        },
        47964: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => b });
            var n = i(88800),
                r = i(53548),
                o = i(50987),
                a = i(188),
                s = i(18593),
                l = i(80989),
                c = i(18755),
                u = i(27277),
                d = i(66943),
                m = i(84384),
                g = i(29595),
                p = i(74965),
                C = i(72288),
                _ = i(90420);
            let h = 'radio';
            var v = i(8962),
                f = i(9630);
            let b = (e) => {
                var t, i;
                let { seeds: b = [_.M1], pageIdForFrom: y, blockIdForFrom: L, onPlayInterrupted: x, onContextPlayback: E, parentContextId: A } = e,
                    { from: I } = (0, m.f)(
                        ((e, t) =>
                            !t || (null == e ? void 0 : e.includes(h)) || t.includes(h)
                                ? { pageId: e, blockId: t }
                                : { pageId: e, blockId: ''.concat(t, '-').concat(h) })(y, L),
                    ),
                    { formatMessage: S } = (0, o.A)(),
                    T = (0, f.e)(),
                    { notify: N } = (0, p.l)(),
                    { sonataState: j, vibe: P, fullscreenPlayer: R, user: M, freeAccess: w } = (0, C.g)(),
                    [V, O] = (0, r.useState)(null),
                    k = (0, c.c)(() => (R.isOpened ? g.u.FULLSCREEN_ERROR : g.u.ERROR));
                ((0, r.useEffect)(() => {
                    let e =
                        null == T
                            ? void 0
                            : T.state.currentContext.onChange(() => {
                                  (0, a.i)(T.state.currentContext.value) ? O(T.state.currentContext.value) : O(null);
                              });
                    return () => {
                        null == e || e();
                    };
                }, [T]),
                    (0, r.useEffect)(() => {
                        let e =
                            null == V
                                ? void 0
                                : V.observableActiveSession.onChange(() => {
                                      var e, t;
                                      (null == V || null == (e = V.observableActiveSession.value) ? void 0 : e.wave) &&
                                          P.setVibe(null == V || null == (t = V.observableActiveSession.value) ? void 0 : t.wave);
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [V, P]));
                let H = (0, c.c)(async (e) => {
                        try {
                            let t = [...e];
                            await (null == T
                                ? void 0
                                : T.playContext({
                                      contextData: {
                                          type: s.K.Vibe,
                                          meta: { id: (0, l.f)(t) },
                                          seeds: t,
                                          from: I,
                                          includeTracksInResponse: !0,
                                          interactive: !0,
                                          parentContextId: A,
                                      },
                                      loadContextMeta: !0,
                                  }));
                        } catch (e) {
                            N((0, n.jsx)(d.h, { error: S({ id: 'vibe-errors.start-vibe' }) }), { containerId: k() });
                        }
                    }),
                    B = (0, c.c)(async (e) => {
                        if (T && V)
                            try {
                                await V.setSettings({ seeds: [...e], queueState: T.state.queueState, interactive: !0, from: I });
                            } catch (e) {
                                N((0, n.jsx)(d.h, { error: S({ id: 'vibe-errors.apply-vibe-setting' }) }), { containerId: k() });
                            }
                    }),
                    K = (0, c.c)(async (e) => {
                        if (T)
                            try {
                                await T.restartContext({ playAfterRestart: e });
                            } catch (e) {
                                N((0, n.jsx)(d.h, { error: S({ id: 'error-messages.something-went-wrong' }) }), { containerId: k() });
                            }
                    }),
                    D = !!V,
                    z = D && (0, v._)(null != (i = null == (t = P.meta) ? void 0 : t.seeds) ? i : [], b),
                    U = z && j.status === u.MT.PLAYING,
                    q = z && j.status === u.MT.PAUSED;
                (0, r.useEffect)(() => {
                    U && P.setIsApplying(!1);
                }, [U, P]);
                let Z = (0, c.c)(async () => {
                        if (!U && (w.isFreeWebUser || !M.isAuthorized)) {
                            null == x || x();
                            return;
                        }
                        P.setIsApplying(!0);
                        let e = H(b);
                        (z || null == E || E(e), await e, P.setIsApplying(!1));
                    }),
                    F = (0, c.c)(async (e, t) => {
                        var i;
                        P.setIsApplying(!0);
                        let n = [];
                        if (P.meta && Array.isArray(null == (i = P.meta) ? void 0 : i.seeds))
                            if (P.meta.seeds.includes(e)) n = P.meta.seeds.filter((t) => t !== e);
                            else if (t) n = [e, ...P.meta.seeds.filter((e) => e.includes('setting'))];
                            else {
                                let t = e.split(':')[0];
                                n = t
                                    ? ['settingDiversity', 'settingMoodEnergy', 'settingLanguage'].includes(t)
                                        ? [...P.meta.seeds.filter((e) => !e.startsWith(''.concat(t, ':'))), e]
                                        : [...P.meta.seeds, e]
                                    : [...P.meta.seeds];
                            }
                        else n = [e];
                        (V ? (await B(n), await K(!0)) : await H(n), P.setIsApplying(!1));
                    });
                return {
                    isVibeContext: D,
                    isPlaying: U,
                    isPaused: q,
                    isCurrent: z,
                    togglePlay: Z,
                    resetContext: (0, c.c)(async function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [_.M1];
                        (P.setIsApplying(!0), V ? (await B(e), await K(!0)) : await H(e), P.setIsApplying(!1));
                    }),
                    applySetting: F,
                    // for PulseSync: BEGIN play native wave seeds through the authorized playback flow
                    playSeeds: (0, c.c)(async (e) => {
                        let t = Array.isArray(e) && e.length > 0 ? e : b;
                        if (w.isFreeWebUser || !M.isAuthorized) {
                            null == x || x();
                            return;
                        }
                        (P.setIsApplying(!0), V ? (await B(t), await K(!0)) : await H(t), P.setIsApplying(!1));
                    }),
                    // for PulseSync: END play native wave seeds through the authorized playback flow
                };
            };
        },
        47969: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => c });
            var n = i(11558),
                r = i(65840),
                o = i(61013),
                a = i(53548);
            let s = (e) => {
                let { minColumnWidth: t, maxColumnWidth: i, containerWidth: n, totalCount: r, columnGap: o, minColumnCount: a, maxColumnCount: s } = e,
                    l = Math.max(1, Math.floor((n + o) / (t + o))),
                    c = Math.max(a, Math.floor((n + o) / ((i + t) * 0.5 + o)));
                for (let e = a; e <= l; e++) {
                    let r = (n - (e - 1) * o) / e;
                    if (r >= t && r <= i) {
                        c = e;
                        break;
                    }
                }
                return { rowCount: Math.ceil(r / (c = s ? Math.min(c, s) : c)), columnCount: c };
            };
            var l = i(10270);
            let c = (e) => {
                let {
                        count: t,
                        getEstimateRowSize: i,
                        rowGap: c,
                        columnGap: u,
                        minColumnWidth: d,
                        maxColumnWidth: m,
                        minColumnCount: g,
                        maxColumnCount: p,
                        containerRef: C,
                    } = e,
                    { rowCount: _, columnCount: h } = ((e) => {
                        let { containerRef: t, minColumnCount: i, maxColumnWidth: n, minColumnWidth: r, totalCount: l, columnGap: c, maxColumnCount: u } = e,
                            [d, m] = (0, a.useState)({ rowCount: 0, columnCount: 0 }),
                            g = (0, a.useRef)(null),
                            p = (0, a.useMemo)(
                                () =>
                                    (0, o.A)(
                                        (e) => {
                                            m(
                                                s({
                                                    minColumnWidth: r,
                                                    maxColumnWidth: n,
                                                    containerWidth: e.contentRect.width,
                                                    totalCount: l,
                                                    columnGap: c,
                                                    minColumnCount: i,
                                                    maxColumnCount: u,
                                                }),
                                            );
                                        },
                                        100,
                                        { trailing: !0 },
                                    ),
                                [c, u, n, i, r, l],
                            );
                        return (
                            (0, a.useLayoutEffect)(
                                () => (
                                    g.current && g.current.disconnect(),
                                    (g.current = new ResizeObserver((e) => {
                                        e.forEach(p);
                                    })),
                                    t &&
                                        (m(
                                            s({
                                                minColumnWidth: r,
                                                maxColumnWidth: n,
                                                containerWidth: t.getBoundingClientRect().width,
                                                totalCount: l,
                                                columnGap: c,
                                                minColumnCount: i,
                                                maxColumnCount: u,
                                            }),
                                        ),
                                        g.current.observe(t)),
                                    () => {
                                        var e;
                                        null == (e = g.current) || e.disconnect();
                                    }
                                ),
                                [c, t, p, u, n, i, r, l],
                            ),
                            d
                        );
                    })({ totalCount: t, columnGap: null != u ? u : 0, minColumnCount: g, maxColumnWidth: m, minColumnWidth: d, maxColumnCount: p, containerRef: C }),
                    { virtualizer: v, resizeObserver: f } = (0, l.r)({ count: _, getEstimateSize: i, gap: c, containerRef: C, useVirtualizerMeasurement: !1 }),
                    b = (0, n.A)(
                        Array.from({ length: t }, (e, t) => t),
                        h,
                    ),
                    y = (0, r.L)(() => {
                        var e, t;
                        if (!v.range) return null;
                        let i = null == (e = b[v.range.startIndex]) ? void 0 : e.at(0),
                            n = null == (t = b[v.range.endIndex]) ? void 0 : t.at(-1);
                        return void 0 !== i && void 0 !== n ? { startIndex: i, endIndex: n } : null;
                    });
                return { virtualizer: v, rowResizeObserver: f, indices: b, columnCount: h, visibleRange: y };
            };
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
        51516: (e) => {
            e.exports = { root: 'VirtualGridRow_root___UfbI' };
        },
        52726: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => g });
            var n = i(88800),
                r = i(53548),
                o = i(50987),
                a = i(17392),
                s = i(64485),
                l = i(31006),
                c = i(24767),
                u = i(72288),
                d = i(32721),
                m = i(12876);
            let g = (e) => {
                let { textVariant: t, vibeTextVariant: i, albumTextVariant: g, buttonText: p, customButtons: C, onOpenMenuChange: _, ...h } = e,
                    v = (0, r.useId)(),
                    { formatMessage: f } = (0, o.A)(),
                    {
                        paywall: { modal: b },
                    } = (0, u.g)(),
                    y = f({ id: 'payment.try-button' }),
                    L = (0, r.useMemo)(() => {
                        switch (i) {
                            case d.I.ALBUM:
                                return f({ id: 'onboarding.try-plus-to-listen-vibe-by-album' }, { br: '\n', nbsp: ' ' });
                            case d.I.ARTIST:
                                return f({ id: 'onboarding.try-plus-to-listen-vibe-by-artist' }, { br: '\n', nbsp: ' ' });
                            case d.I.PLAYLIST:
                                return f({ id: 'onboarding.try-plus-to-listen-vibe-by-playlist' }, { br: '\n', nbsp: ' ' });
                            case d.I.TRACK:
                                return f({ id: 'onboarding.try-plus-to-listen-vibe-by-track' }, { br: '\n', nbsp: ' ' });
                            case d.I.GENRE:
                            case d.I.MICRO_GENRE:
                                return f({ id: 'onboarding.try-plus-to-listen-vibe-by-genre' }, { br: '\n', nbsp: ' ' });
                            case d.I.MOOD:
                                return f({ id: 'onboarding.try-plus-to-listen-vibe-by-mood' }, { br: '\n', nbsp: ' ' });
                            case d.I.ACTIVITY:
                                return f({ id: 'onboarding.try-plus-to-listen-vibe-by-activity' }, { br: '\n', nbsp: ' ' });
                            default:
                                return f({ id: 'onboarding.try-plus-to-listen-vibe' }, { br: '\n', nbsp: ' ' });
                        }
                    }, [i, f]),
                    x = (0, r.useMemo)(() => {
                        switch (g) {
                            case s._.SINGLE:
                                return f({ id: 'entity-names.single-available-with-plus' });
                            case s._.PODCAST:
                                return f({ id: 'non-music.podcast-available-with-plus' });
                            case s._.AUDIOBOOK:
                                return f({ id: 'non-music.book-available-with-plus' });
                            case s._.FAIRY_TALE:
                                return f({ id: 'non-music.fairy-tale-available-with-plus' });
                            default:
                                return f({ id: 'entity-names.album-available-with-plus' });
                        }
                    }, [g, f]),
                    E = (0, r.useMemo)(() => {
                        switch (t) {
                            case 'fullTracks':
                                return f({ id: 'onboarding.try-plus-to-listen-full' }, { br: '\n', nbsp: ' ' });
                            case 'highQuality':
                                return f({ id: 'onboarding.try-plus-to-enable-high-quality' }, { br: '\n', nbsp: ' ' });
                            case 'sync-lyrics':
                                return f({ id: 'onboarding.try-plus-to-view-sync-lyrics' }, { br: '\n' });
                            case 'collectionFreemium':
                                return f({ id: 'onboarding.try-plus-to-open-collection' }, { nbsp: ' ' });
                            case 'vibe':
                                return L;
                            case 'album':
                                return x;
                            default:
                                return '';
                        }
                    }, [t, f, L, x]),
                    A = (0, r.useCallback)(() => {
                        (b.open(), null == _ || _(!1));
                    }, [b, _]),
                    I = (0, r.useMemo)(
                        () => [
                            (0, n.jsx)(
                                l.t,
                                { color: 'plus', size: 'xxs', radius: 'xxxl', onClick: A, children: (0, n.jsx)(c.t, { variant: 'div', size: 'm', children: p || y }) },
                                v,
                            ),
                        ],
                        [v, A, p, y],
                    );
                return (0, n.jsx)(m.z, {
                    contentElement: (0, n.jsx)(c.t, { variant: 'div', size: 'l', weight: 'bold', children: E }),
                    renderChildrenText: E,
                    buttons: null != C ? C : I,
                    contentDataTestId: a.S7.BUY_PLUS_POPOVER,
                    ...h,
                });
            };
        },
        52819: (e) => {
            e.exports = {
                root: 'VibeRoomLimitExceeded_root__HYm6J',
                message: 'VibeRoomLimitExceeded_message__jXgyF',
                info: 'VibeRoomLimitExceeded_info__CYdxC',
                button: 'VibeRoomLimitExceeded_button__MrpbK',
            };
        },
        53360: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => c });
            var n = i(88800),
                r = i(65724),
                o = i(84961),
                a = i(53548),
                s = i(51516),
                l = i.n(s);
            let c = (0, o.PA)((e) => {
                let { indices: t, virtualItem: i, renderItemByIndex: o, columnClassName: s, className: c, resizeObserver: u, scrollMargin: d } = e,
                    m = (0, a.useRef)(null),
                    g = t[i.index],
                    p = { '--virtual-grid-row-vertical-offset': ''.concat(i.start - d, 'px') };
                return (
                    (0, a.useEffect)(() => {
                        let e = m.current;
                        if (e)
                            return (
                                null == u || u.observe(e),
                                () => {
                                    null == u || u.unobserve(e);
                                }
                            );
                    }, [u]),
                    (0, n.jsx)('div', {
                        'data-index': i.index,
                        ref: m,
                        style: p,
                        className: (0, r.$)(l().root, c),
                        children: null == g ? void 0 : g.map((e, t) => (0, n.jsx)('div', { className: s, children: o(e, i.index, t) }, ''.concat(i.key, '_').concat(e))),
                    })
                );
            });
        },
        53643: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => s });
            var n = i(53470),
                r = i(84188),
                o = i(72288),
                a = i(51611);
            let s = () => {
                let { language: e } = (0, a.h)(),
                    {
                        user: {
                            account: {
                                data: { userSessionRegionIso: t },
                            },
                        },
                    } = (0, o.g)();
                return 'kz' === t ? (e === n.$.RU || e === n.$.KK ? r.Sz.RU : r.Sz.EN) : 'uz' === t ? r.Sz.EN : e === n.$.RU ? r.Sz.RU : r.Sz.EN;
            };
        },
        53647: (e, t, i) => {
            'use strict';
            i.d(t, { V8: () => o, si: () => s, fW: () => m, MJ: () => d, jU: () => p, Bx: () => g });
            var n = i(77451);
            function r(e) {
                if (!e) return null;
                try {
                    return JSON.parse(e);
                } catch (e) {
                    return (console.error(e), null);
                }
            }
            class o {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    try {
                        let a = (0, n.Jt)(e);
                        if (t) {
                            var i, o;
                            return null != (o = null == (i = r(a)) ? void 0 : i.value) ? o : null;
                        }
                        return null != a ? a : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, i) {
                    let r = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
                    try {
                        let o = r ? JSON.stringify({ value: t }) : t;
                        (0, n.hZ)(e, o, i);
                    } catch (e) {
                        console.error(e);
                    }
                }
                has(e) {
                    return null !== this.get(e, !1);
                }
                remove(e) {
                    try {
                        (0, n.TF)(e);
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
            class s {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        i = a('localStorage');
                    if (!i) return null;
                    try {
                        var n;
                        let o = i.getItem(e) || void 0;
                        if (!t) return o;
                        let a = r(o);
                        if (!a) return null;
                        let s = null != (n = null == a ? void 0 : a.value) ? n : null;
                        if ((null == a ? void 0 : a.expires) && Date.now() > new Date(a.expires).getTime()) return (this.remove(e), null);
                        return s;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, i) {
                    if ('number' == typeof (null == i ? void 0 : i.expires)) {
                        let e = new Date();
                        (e.setMilliseconds(e.getMilliseconds() + 864e5 * i.expires), (i.expires = e));
                    }
                    let n = a('localStorage');
                    if (n)
                        try {
                            n.setItem(e, JSON.stringify({ value: t, ...i }));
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
            var l = i(9519),
                c = i(39499);
            class u extends c.t {
                constructor(e, t, { code: i = 'E_STORAGE', ...n } = {}) {
                    (super('There is no '.concat(t, ' storage on the ').concat(e, ' platform'), { code: i, ...n }),
                        (0, l._)(this, 'name', 'Storage Exception'),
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
                    ((0, l._)(this, 'platform', ''), (0, l._)(this, 'type', ''), (this.platform = e), (this.type = t));
                }
            }
            class m {
                get(e) {
                    let t = a('sessionStorage');
                    if (!t) return null;
                    try {
                        var i, n, o;
                        let a = null != (n = t.getItem(e)) ? n : void 0;
                        return null != (o = null == (i = r(a)) ? void 0 : i.value) ? o : null;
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
            function g(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                Array.isArray(t) &&
                    t.forEach((t) => {
                        let i = 'object' != typeof t ? t : t.name,
                            n = 'object' != typeof t ? { expires: 365 } : t.options || { expires: 365 },
                            r = e.get(i);
                        null != r && e.set(i, r, n);
                    });
            }
            function p(e) {
                let { name: t, group: i, value: n } = e;
                return n && 0 !== Object.keys(n).length
                    ? n.title
                        ? { [t]: { group: i, value: { ...n, title: i } } }
                        : { [t]: { group: i, value: { title: i, value: n } } }
                    : { [t]: { group: i, value: { title: i } } };
            }
        },
        53892: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => n });
            let n = {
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
        56862: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => C });
            var n = i(88800),
                r = i(65724),
                o = i(84961),
                a = i(53548),
                s = i(50987),
                l = i(17392),
                c = i(10889),
                u = i(31006),
                d = i(19696),
                m = i(72288),
                g = i(27262),
                p = i.n(g);
            let C = (0, o.PA)((e) => {
                let { isPinned: t, onClick: i, className: o, size: g = 's', iconSize: C = 'xxs', withScaleAnimation: _ = !0, withRipple: h, isDisabled: v } = e,
                    { user: f } = (0, m.g)(),
                    { formatMessage: b } = (0, s.A)(),
                    { scaleAnimation: y, unscaleAnimation: L, handleAnimationEnd: x, handleClick: E } = (0, c.C)({ shouldStartFromUnscale: t, onClick: i, isEnabled: _ }),
                    A = t ? 'pin_filled' : 'pin',
                    I = (0, a.useMemo)(() => (t ? b({ id: 'interface-actions.unpin' }) : b({ id: 'interface-actions.pin' })), [b, t]);
                return (0, n.jsx)(u.t, {
                    className: (0, r.$)(p().root, { [p().animation_scaled]: y, [p().animation_unscaled]: L }, o),
                    onAnimationEnd: x,
                    variant: 'default',
                    color: 'secondary',
                    onClick: E,
                    'aria-label': I,
                    'aria-pressed': t,
                    size: g,
                    withRipple: h,
                    radius: 'round',
                    disabled: v || !f.isAuthorized,
                    icon: (0, n.jsx)(d.t, { className: p().icon, variant: A, size: C }),
                    'data-test-id': l.S7.PIN_BUTTON,
                });
            });
        },
        57328: (e, t, i) => {
            'use strict';
            i.d(t, { WithAuth: () => h });
            var n = i(88800),
                r = i(84961),
                o = i(58390),
                a = i(65724),
                s = i(74648),
                l = i(17392),
                c = i(97674),
                u = i(24767),
                d = i(7628),
                m = i(42674),
                g = i.n(m);
            let p = (0, r.PA)(() =>
                (0, n.jsxs)('div', {
                    className: g().root,
                    'data-test-id': l.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, n.jsx)(c.t, {
                            className: (0, a.$)(g().title, g().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': l.e8.login.LOGIN_TITLE,
                            children: (0, n.jsx)(s.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, n.jsx)(u.t, {
                            className: (0, a.$)(g().text, g().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': l.e8.login.LOGIN_TEXT,
                            children: (0, n.jsx)(s.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, n.jsx)(d.H, { size: 'l', className: g().button }),
                    ],
                }),
            );
            var C = i(4370),
                _ = i(72288);
            let h = (0, r.PA)((e) => {
                let { children: t, withRedirectToMainPage: i } = e,
                    { user: r } = (0, _.g)();
                return r.isAuthorized ? t : (i && (0, o.redirect)(C.Z.main.href), (0, n.jsx)(p, {}));
            });
        },
        59497: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => o });
            var n = i(40753),
                r = i(74773);
            let o = n.gK.model('LoadingState', { loadingState: n.gK.enumeration(Object.values(r.G)) }).views((e) => ({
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
        63425: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => r });
            var n = i(40753);
            let r = n.gK.model('Cover', { uri: n.gK.maybe(n.gK.string), color: n.gK.maybe(n.gK.string), videoUrl: n.gK.maybe(n.gK.string) });
        },
        64546: (e, t, i) => {
            'use strict';
            i.d(t, { WithOffline: () => l });
            var n = i(84961),
                r = i(4086),
                o = i(41928),
                a = i(70787),
                s = i(72288);
            let l = (0, n.PA)((e) => {
                let { fallback: t, children: i } = e,
                    n = (0, o.N)(),
                    { slam: l } = (0, s.g)(),
                    c = n.get(r.U2);
                return (0, a.g)(c) || l.isOfflineModeEnabled ? i : t;
            });
        },
        67311: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => r });
            var n = i(40753);
            let r = n.gK.model('ModelDestroyManager').actions(() => ({
                destroyItems(e) {
                    (e.forEach((e) => {
                        e && (0, n.Yo)(e);
                    }),
                        queueMicrotask(() => {
                            e.forEach((e) => {
                                e && (0, n.zr)(e);
                            });
                        }));
                },
            }));
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => d });
            var n = i(88800),
                r = i(61013),
                o = i(84961),
                a = i(53548),
                s = i(5332),
                l = i(72288),
                c = i(63807);
            let u = (e) => {
                    let { element: t, scrollTop: i, isMobile: n } = e,
                        r = 0.6 * t.clientHeight;
                    return i + (n ? 60 : 76) >= t.offsetTop + r;
                },
                d = (0, o.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: o = '', headerElement: d, headerThreshold: m, shouldHideHeader: g } = e,
                        [p, C] = (0, a.useState)(o),
                        [_, h] = (0, a.useState)(null),
                        [v, f] = (0, a.useState)(null),
                        [b, y] = (0, a.useState)(null),
                        [L, x] = (0, a.useState)(!1),
                        [E, A] = (0, a.useState)(!1),
                        [I, S] = (0, a.useState)(!1),
                        [T, N] = (0, a.useState)(!1),
                        {
                            settings: { isMobile: j },
                        } = (0, l.g)();
                    (0, a.useLayoutEffect)(() => {
                        C(o);
                    }, [o]);
                    let P = (0, a.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = d ? Number(d.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let n = (e) => {
                            (S(e > t),
                                g && N(e > 30),
                                (null == _ ? void 0 : _.current) && x(u({ element: null == _ ? void 0 : _.current, scrollTop: e, isMobile: j })),
                                (null == v ? void 0 : v.current) && A(u({ element: null == v ? void 0 : v.current, scrollTop: e, isMobile: j })));
                        };
                        j ? n(window.scrollY) : i && n(i.scrollTop);
                    }, [m, d, j, g, _, v, i]);
                    (0, a.useEffect)(() => {
                        j ? 0 === window.scrollY && S(!1) : (i && 0 !== i.scrollTop) || S(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, j]);
                    let R = (0, a.useMemo)(() => (j ? { onScroll: (0, r.A)(P, 200) } : { onScroll: (0, r.A)(P, 200), elementRef: i }), [P, i, j]);
                    (0, s.L)(R);
                    let M = (0, a.useMemo)(
                        () => ({
                            title: p,
                            setTitle: C,
                            titleElement: _,
                            scrollElement: j ? null : i,
                            setTitleElement: h,
                            childElement: v,
                            setChildElement: f,
                            child: b,
                            setChild: y,
                            isScrolledChild: E,
                            isScrolledTitle: L,
                            isScrolling: I,
                            isHeaderHidden: T,
                        }),
                        [p, L, _, i, I, j, b, v, E, T],
                    );
                    return (0, n.jsx)(c.B.Provider, { value: M, children: t });
                });
        },
        70003: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => o });
            var n = i(40753),
                r = i(53548);
            let o = (e) => {
                let { createStore: t, getPendingPatchBatches: i, patchesUpdatedEventName: o } = e,
                    a = (0, r.useRef)([]),
                    [s] = (0, r.useState)(() => {
                        let e = t();
                        for (let t of i()) (0, n.X6)(e, t);
                        return e;
                    });
                return (
                    (0, r.useLayoutEffect)(() => {
                        let e = () => {
                            for (let e of i()) (0, n.X6)(s, e);
                        };
                        return (e(), window.addEventListener(o, e), () => window.removeEventListener(o, e));
                    }, [i, o, s]),
                    { store: s, patchesRef: a }
                );
            };
        },
        70322: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => C });
            var n = i(88800),
                r = i(65724),
                o = i(80822),
                a = i(7600),
                s = i(84807),
                l = i(17392),
                c = i(18755),
                u = i(31006),
                d = i(24767),
                m = i(72288),
                g = i(72858),
                p = i.n(g);
            let C = (e) => {
                let { className: t, text: i } = e,
                    {
                        settings: { isMobile: g },
                        paywall: C,
                    } = (0, m.g)(),
                    _ = (0, a.S)(),
                    h = (0, s.D)(),
                    v = (0, c.c)((e) => {
                        (C.openModal(), e.stopPropagation(), _({ to: o.AppScreen.PaywallScreen }));
                    });
                return g
                    ? (0, n.jsx)(u.t, {
                          ref: h,
                          onClick: v,
                          className: (0, r.$)(p().root, t),
                          color: 'plus',
                          size: 'l',
                          radius: 'xxxl',
                          children: (0, n.jsx)(d.t, { className: p().title, weight: 'bold', variant: 'div', size: 'l', children: i }),
                      })
                    : (0, n.jsx)(u.t, {
                          ref: h,
                          onClick: v,
                          className: (0, r.$)(p().root, t),
                          color: 'plus',
                          size: 'm',
                          radius: 'xxxl',
                          'data-test-id': l.S7.PLUS_PAYWALL_BUTTON,
                          children: (0, n.jsx)(d.t, { className: p().title, weight: 'bold', variant: 'div', size: 'm', children: i }),
                      });
            };
        },
        70787: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => r });
            var n = i(15253);
            let r = (e) => {
                let t = e.get(n.c.OfflineMode);
                return 'boolean' == typeof t && t;
            };
        },
        72131: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => a });
            var n = i(10285),
                r = i(42668),
                o = i(72288);
            let a = (e) => {
                let { location: t } = (0, o.g)();
                return (0, n.r)(e, t.tld, r.B);
            };
        },
        72858: (e) => {
            e.exports = { root: 'PlusPaywallButton_root__ftsxl', title: 'PlusPaywallButton_title__8PpX0', subtitle: 'PlusPaywallButton_subtitle__brC59' };
        },
        73531: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => w });
            var n = i(88800),
                r = i(84961),
                o = i(80822),
                a = i(46640),
                s = i(17392),
                l = i(18755),
                c = i(31006),
                u = i(81038),
                d = i(53548),
                m = i(50987),
                g = i(7600),
                p = i(21377),
                C = i(29595),
                _ = i(74965),
                h = i(72288),
                v = i(27506),
                f = i(66943),
                b = i(74648),
                y = i(58390),
                L = i(78126),
                x = i(37848),
                E = i(24767),
                A = i(98427),
                I = i(4370),
                S = i(59304),
                T = i(1500),
                N = i(52819),
                j = i.n(N);
            let P = (e) => {
                    let { closeToast: t } = e,
                        i = (0, y.usePathname)() !== I.Z.collectionVibeRooms.href;
                    return (
                        (0, L.u)(),
                        (0, n.jsx)(S.$, {
                            closeToast: t,
                            className: j().root,
                            message: (0, n.jsxs)('div', {
                                className: j().message,
                                children: [
                                    (0, n.jsxs)('div', {
                                        className: j().info,
                                        children: [
                                            (0, n.jsx)(E.t, {
                                                variant: 'h2',
                                                type: 'controls',
                                                size: 'm',
                                                weight: 'medium',
                                                children: (0, n.jsx)(b.A, { id: 'multivibe.room-limit-exceeded-title' }),
                                            }),
                                            (0, n.jsx)(E.t, {
                                                variant: 'div',
                                                type: 'controls',
                                                size: 'xs',
                                                children: (0, n.jsx)(b.A, { id: 'multivibe.room-limit-exceeded-description' }),
                                            }),
                                        ],
                                    }),
                                    i && (0, n.jsx)('div', { className: j().button, children: (0, n.jsx)(T.m, { isBlock: !1 }) }),
                                ],
                            }),
                        })
                    );
                },
                R = (e) => {
                    let { closeToast: t } = e;
                    return (0, n.jsx)(x.a, {
                        shouldTrackIncomingDeeplink: !1,
                        pageId: o.AppScreen.MultivibeLimitScreen,
                        pageIdForFrom: A.b.MULTIVIBE_LIMIT_SCREEN,
                        pageStyle: o.PageStyles.Sheet,
                        pagePlacement: o.PagePlacements.Bottom,
                        children: (0, n.jsx)(P, { closeToast: t }),
                    });
                };
            var M = i(46372);
            let w = (0, r.PA)((e) => {
                let { title: t, isBlock: i = !1, onSuccess: r } = e,
                    { createVibeRoom: b, isPending: y } = ((e) => {
                        let { onSuccess: t } = e,
                            { multivibe: i } = (0, h.g)(),
                            { notify: r } = (0, _.l)(),
                            { formatMessage: a } = (0, m.A)(),
                            { initCopyVibeRoomInviteLink: s } = (0, M.r)({ onSuccess: t }),
                            c = (0, g.S)(),
                            [u, b] = (0, d.useState)(!1),
                            y = (0, d.useRef)(!1),
                            L = (0, l.c)(() => {
                                (b(!1), (y.current = !1));
                            });
                        return {
                            createVibeRoom: (0, l.c)(async () => {
                                if (y.current) return;
                                (b(!0), (y.current = !0));
                                let { copy: e, cancel: t } = s(),
                                    l = await i.createRoom(),
                                    u = i.createdRoomId;
                                if (l === v.F.ERROR && i.errorName === p.z.ROOM_LIMIT_EXCEEDED) {
                                    (t(), r((0, n.jsx)(R, {}), { containerId: C.u.INFO }), c({ to: o.AppScreen.MultivibeLimitScreen }), i.resetErrorName(), L());
                                    return;
                                }
                                if (l === v.F.OK && u) {
                                    (await e(u), L());
                                    return;
                                }
                                (t(), r((0, n.jsx)(f.h, { error: a({ id: 'error-messages.multivibe-create-link' }) }), { containerId: C.u.ERROR }), L());
                            }),
                            isPending: u,
                        };
                    })({ onSuccess: r }),
                    L = (0, a.D)(),
                    x = (0, l.c)(() => {
                        (L({ actionType: o.ActionType.Copied, userInteractionType: o.UserInteractionType.Tap }), b());
                    });
                return (0, n.jsx)(c.t, {
                    color: 'primary',
                    size: 'default',
                    onClick: x,
                    disabled: y,
                    spinner: y ? (0, n.jsx)(u.y, { size: 'xs' }) : void 0,
                    radius: 'xxxl',
                    isBlock: i,
                    'data-test-id': s.Kq.multivibe.MULTIVIBE_CREATE_ROOM_BUTTON,
                    children: t,
                });
            });
        },
        76056: (e) => {
            e.exports = {
                root: 'MultivibeCoBrand_root__fwk54',
                coBrandLabel: 'MultivibeCoBrand_coBrandLabel__ZGpSB',
                coBrandLogo: 'MultivibeCoBrand_coBrandLogo__qJTKY',
            };
        },
        76235: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionVibesPage: () => eR });
            var n = i(88800),
                r = i(65724),
                o = i(84961),
                a = i(53548),
                s = i(97155),
                l = i(50987),
                c = i(74648),
                u = i(80822),
                d = i(78126),
                m = i(26732),
                g = i(37848),
                p = i(17392),
                C = i(97674),
                _ = i(14847),
                h = i(69630),
                v = i(98427),
                f = i(46422),
                b = i(44230),
                y = i(37670),
                L = i(34961),
                x = i(53892),
                E = i(72288),
                A = i(97956),
                I = i(93317),
                S = i(63807),
                T = i(16689),
                N = i(87366),
                j = i(76099),
                P = i(40753),
                R = i(49307),
                M = i(89882),
                w = i(50633),
                V = i(27506),
                O = i(74773),
                k = i(59497),
                H = i(67311),
                B = i(21737),
                K = i(7227);
            let D = (e) => (e.type === M.H.WAVE_ROOM ? { type: e.type, room: (0, B.Q)(e.data.room) } : { type: e.type, vibe: (0, K.l)(e.data.wave, e.data.agent) });
            var z = i(41814),
                U = i(10995);
            let q = P.gK.union(
                    P.gK.model('CollectionVibesPageLikedItem', { type: P.gK.literal(M.H.LIKED_WAVE), vibe: z.G }),
                    P.gK.model('CollectionVibesPageRoomItem', { type: P.gK.literal(M.H.WAVE_ROOM), room: U.b }),
                ),
                Z = P.gK.model({
                    pagesLoader: P.gK.optional(
                        P.gK
                            .compose(
                                P.gK.model('CursorPageLoader', {
                                    items: P.gK.maybeNull(P.gK.array(q)),
                                    nextPageToken: P.gK.maybe(P.gK.string),
                                    initialRequestLoading: P.gK.optional(k.X, { loadingState: O.G.IDLE }),
                                    requestLoading: P.gK.optional(k.X, { loadingState: O.G.IDLE }),
                                    requestsCount: P.gK.optional(P.gK.number, 0),
                                }),
                                H.p,
                            )
                            .views((e) => {
                                let t = {
                                    get isSomePageResolved() {
                                        return e.initialRequestLoading.isResolved;
                                    },
                                    get isNeedToMakeInitialRequest() {
                                        return e.initialRequestLoading.isNeededToLoad;
                                    },
                                    get isInitialRequestRejected() {
                                        return e.initialRequestLoading.isRejected;
                                    },
                                    get hasMorePages() {
                                        return !t.isSomePageResolved || void 0 !== e.nextPageToken;
                                    },
                                    get isEmpty() {
                                        var i;
                                        return t.isSomePageResolved && !t.hasMorePages && !(null == (i = e.items) ? void 0 : i.length);
                                    },
                                    get rejectedPagesCount() {
                                        return t.isSomePageResolved && e.requestLoading.isRejected ? 1 : 0;
                                    },
                                };
                                return t;
                            })
                            .actions((e) => {
                                let t,
                                    i = 0,
                                    n = new Set();
                                return {
                                    startRequest() {
                                        if ((0, P._n)(e) && e.hasMorePages && !e.requestLoading.isLoading && !e.requestLoading.isRejected)
                                            return (
                                                (t = ++i),
                                                (e.requestLoading.loadingState = O.G.PENDING),
                                                e.isSomePageResolved || (e.initialRequestLoading.loadingState = O.G.PENDING),
                                                void 0 === e.nextPageToken ? { requestId: t } : { requestId: t, pageToken: e.nextPageToken }
                                            );
                                    },
                                    setItems(i, r) {
                                        let { requestId: o, nextPageToken: a, responseStatus: s } = r;
                                        return (
                                            !!(0, P._n)(e) &&
                                            void 0 !== t &&
                                            o === t &&
                                            (s === V.F.ERROR || !i || (void 0 !== a && n.has(a))
                                                ? ((e.requestLoading.loadingState = O.G.REJECT),
                                                  e.isSomePageResolved || (e.initialRequestLoading.loadingState = O.G.REJECT))
                                                : (e.items ? e.items.push(...i) : (e.items = (0, P.wg)(i)),
                                                  (e.nextPageToken = a),
                                                  void 0 !== a && n.add(a),
                                                  (e.initialRequestLoading.loadingState = O.G.RESOLVE),
                                                  (e.requestLoading.loadingState = O.G.RESOLVE)),
                                            (t = void 0),
                                            (e.requestsCount += 1),
                                            !0)
                                        );
                                    },
                                    resetRejectedPagesState() {
                                        e.requestLoading.isRejected &&
                                            ((e.requestLoading.loadingState = O.G.IDLE), e.isInitialRequestRejected && (e.initialRequestLoading.loadingState = O.G.IDLE));
                                    },
                                    reset() {
                                        ((t = void 0),
                                            n.clear(),
                                            (e.nextPageToken = void 0),
                                            (e.initialRequestLoading.loadingState = O.G.IDLE),
                                            (e.requestLoading.loadingState = O.G.IDLE),
                                            (e.requestsCount = 0),
                                            e.destroyItems([e.items]));
                                    },
                                };
                            }),
                        {},
                    ),
                    initialChainComplete: !1,
                }),
                F = P.gK
                    .model('CollectionVibesPage', {
                        filter: P.gK.optional(P.gK.enumeration(Object.values(R.h)), R.h.ALL),
                        tabs: P.gK.optional(P.gK.model({ [R.h.ALL]: P.gK.optional(Z, {}), [R.h.LIKED]: P.gK.optional(Z, {}), [R.h.ROOMS]: P.gK.optional(Z, {}) }), {}),
                        exitedRoomIds: P.gK.array(P.gK.string),
                    })
                    .views((e) => ({
                        get activeTab() {
                            return e.tabs[e.filter];
                        },
                        getItems(t) {
                            var i, n;
                            let { library: r } = (0, w.M)(e),
                                o = null !== r.vibes.revision,
                                a = new Set();
                            return null !=
                                (n =
                                    null == (i = t.pagesLoader.items)
                                        ? void 0
                                        : i.filter((t) => {
                                              let i = t.type === M.H.WAVE_ROOM ? t.room.getKey(t.type) : ''.concat(t.type, '_').concat(t.vibe.pinId);
                                              return !a.has(i) && ((a.add(i), t.type === M.H.WAVE_ROOM) ? !e.exitedRoomIds.includes(t.room.id) : !o || t.vibe.isLiked);
                                          }))
                                ? n
                                : [];
                        },
                    }))
                    .views((e) => ({
                        get items() {
                            return e.getItems(e.activeTab);
                        },
                        get pagesLoader() {
                            return e.activeTab.pagesLoader;
                        },
                        get isShimmerVisible() {
                            return !e.activeTab.initialChainComplete && !e.activeTab.pagesLoader.requestLoading.isRejected;
                        },
                        get isRejected() {
                            return !e.activeTab.initialChainComplete && e.activeTab.pagesLoader.requestLoading.isRejected;
                        },
                        get isResolved() {
                            return e.activeTab.initialChainComplete;
                        },
                        get isNeededToLoad() {
                            return e.activeTab.pagesLoader.isNeedToMakeInitialRequest;
                        },
                        get isLoading() {
                            return e.activeTab.pagesLoader.requestLoading.isLoading;
                        },
                        get hasMorePages() {
                            return e.activeTab.pagesLoader.hasMorePages;
                        },
                        get isLoadMoreRejected() {
                            return e.activeTab.initialChainComplete && e.activeTab.pagesLoader.rejectedPagesCount > 0;
                        },
                    }))
                    .views((e) => ({
                        get isEmpty() {
                            return e.isResolved && !e.hasMorePages && 0 === e.items.length;
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            getData: (0, P.L3)(function* () {
                                let { collectionResource: t, modelActionsLogger: i } = (0, P._$)(e),
                                    { filter: n, activeTab: r } = e,
                                    { pagesLoader: o } = r,
                                    a = o.startRequest();
                                if (a)
                                    try {
                                        let i = yield t.getWaves({ filter: n, size: 20, ...(void 0 === a.pageToken ? {} : { pageToken: a.pageToken }) });
                                        if (!(0, P._n)(e)) return;
                                        o.setItems(i.content.map(D), { requestId: a.requestId, nextPageToken: i.nextPageToken }) &&
                                            !o.requestLoading.isRejected &&
                                            (e.getItems(r).length > 0 || !o.hasMorePages) &&
                                            (r.initialChainComplete = !0);
                                    } catch (t) {
                                        if (!(0, P._n)(e)) return;
                                        o.setItems(null, { requestId: a.requestId, responseStatus: V.F.ERROR }) && i.error(t);
                                    }
                            }),
                            retry: (0, P.L3)(function* () {
                                (e.pagesLoader.resetRejectedPagesState(), yield t.getData());
                            }),
                            setFilter(t) {
                                e.filter !== t && ((e.filter = t), e.activeTab.initialChainComplete || e.pagesLoader.resetRejectedPagesState());
                            },
                            removeRoom(t) {
                                e.exitedRoomIds.includes(t) || e.exitedRoomIds.push(t);
                            },
                            reset() {
                                for (let t of Object.values(e.tabs)) (t.pagesLoader.reset(), (t.initialChainComplete = !1));
                                (e.exitedRoomIds.clear(), (e.filter = R.h.ALL));
                            },
                        };
                        return t;
                    }),
                { pageStoreProvider: W } = (0, L.W)({ createStore: (e) => F.create({}, e), patchKey: x.n.COLLECTION_VIBES });
            var G = i(18755),
                Y = i(29595),
                $ = i(74965),
                X = i(9492),
                Q = i(58390),
                J = i(38528),
                ee = i(4370),
                et = i(34303),
                ei = i(67174),
                en = i(14912);
            let er = [R.h.ALL, R.h.LIKED, R.h.ROOMS];
            var eo = i(20552),
                ea = i(94242),
                es = i.n(ea),
                el = i(31266),
                ec = i(94394),
                eu = i(65840),
                ed = i(72113),
                em = i(85491),
                eg = i(81217),
                ep = i(76830),
                eC = i(84200),
                e_ = i(21576),
                eh = i(88102),
                ev = i(64284),
                ef = i(37770),
                eb = i(43378),
                ey = i(74402),
                eL = i(24767),
                ex = i(73531),
                eE = i(30664),
                eA = i(70322);
            let eI = { src: '/_next/static/media/empty-vibes.8813f658.webp' },
                eS = (0, o.PA)((e) => {
                    let { filter: t } = e,
                        {
                            collection: { vibeRooms: i },
                            user: r,
                        } = (0, E.g)(),
                        { formatMessage: o } = (0, l.A)(),
                        a = t === R.h.ROOMS,
                        s = (0, eu.L)(() =>
                            a
                                ? (0, n.jsx)(eE.t, { className: es().roomImage, withTopSpace: !1 })
                                : (0, n.jsx)(ey._, { src: eI.src, className: es().emptyImage, alt: '', 'aria-hidden': !0, fit: 'contain' }),
                        ),
                        u = (0, eu.L)(() =>
                            a
                                ? (0, n.jsx)(c.A, { id: 'error-messages.empty-collection-vibe-rooms-title' })
                                : (0, n.jsx)(c.A, { id: 'error-messages.empty-collection-vibes-title' }),
                        ),
                        d = (0, eu.L)(() =>
                            a && i.isEnabled
                                ? r.hasPlus
                                    ? (0, n.jsx)(ex.M, { title: o({ id: 'interface-actions.copy-link' }) })
                                    : (0, n.jsx)(eA.h, { text: o({ id: 'interface-actions.create' }) })
                                : null,
                        );
                    return (0, n.jsxs)('div', {
                        className: es().empty,
                        'data-test-id': p.Xk.collection.COLLECTION_VIBES_PAGE_EMPTY,
                        children: [
                            s,
                            (0, n.jsx)(eL.t, {
                                className: es().emptyTitle,
                                variant: 'div',
                                size: 'l',
                                weight: 'bold',
                                'data-test-id': p.Xk.collection.COLLECTION_VIBES_PAGE_EMPTY_TITLE,
                                children: u,
                            }),
                            d && (0, n.jsx)('div', { className: es().createRoomButton, children: d }),
                        ],
                    });
                }),
                eT = (0, o.PA)((e) => {
                    let { filter: t, isShimmerVisible: i, setContentScrollRef: r, activeTab: o, tabElementId: s, children: c } = e,
                        {
                            collection: { vibeRooms: d },
                            user: m,
                            settings: { isMobile: g },
                        } = (0, E.g)(),
                        C = (0, L.s)(x.n.COLLECTION_VIBES),
                        { formatMessage: _ } = (0, l.A)(),
                        h = t === R.h.ROOMS,
                        v = h && g,
                        f = h && d.isEnabled && m.hasPlus,
                        b = C.items.length + Number(f),
                        y = _({ id: 'loading-messages.entity-is-loading' }, { entityName: _({ id: 'entity-names.my-vibe' }) }),
                        A = (0, a.useRef)(void 0);
                    (0, a.useEffect)(() => {
                        A.current = void 0;
                    }, [t]);
                    let I = (0, G.c)((e, n) => {
                        A.current = { range: e, columnCount: n };
                        let r = (e.endIndex + 1) * n;
                        C.filter !== t || i || !C.hasMorePages || C.isLoading || C.isLoadMoreRejected || !(r >= b - n) || C.getData();
                    });
                    (0, a.useEffect)(() => {
                        C.filter !== t ||
                            C.isRejected ||
                            !C.hasMorePages ||
                            C.isLoading ||
                            C.isLoadMoreRejected ||
                            (0 === C.items.length ? C.getData() : A.current && I(A.current.range, A.current.columnCount));
                    }, [t, I, C, C.filter, C.hasMorePages, C.isLoadMoreRejected, C.isLoading, C.isRejected, C.items.length, C.pagesLoader.requestsCount]);
                    let S = (0, a.useCallback)(
                            (e, t, i) => {
                                var r, o;
                                if (f && 0 === e) return (0, n.jsx)(ep.f, { withMobileLayout: v });
                                let a = C.items[e - Number(f)];
                                if (!a)
                                    return h
                                        ? (0, n.jsx)(eb.P, { isActive: !0, 'aria-label': y, withMobileLayout: v })
                                        : (0, n.jsx)(ef.V, { isActive: !0, round: !0, centered: !0, 'aria-label': y });
                                let s = a.type === M.H.WAVE_ROOM,
                                    l = s ? ev.U.WAVE_FOR_TWO : ev.U.LIKED_WAVES,
                                    c = s ? (null != (o = null == (r = a.room.wave) ? void 0 : r.seedsId) ? o : '') : a.vibe.seedsId,
                                    d = s ? a.room.getKey(a.type) : a.vibe.getKey(a.vibe.pinId),
                                    m = (0, eu.L)(() =>
                                        s
                                            ? (0, n.jsx)(eh.E, { room: a.room, withMobileLayout: v, onRoomSuccessExit: C.removeRoom })
                                            : (0, n.jsx)(eC.y, { vibe: a.vibe, additionalsLinesCount: 2, shouldShowDescription: !1 }),
                                    );
                                return (0, n.jsx)(
                                    el.F,
                                    {
                                        blockId: l,
                                        blockType: l,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, n.jsx)(ec.B, {
                                            objectType: u.DomainObjectType.Wave,
                                            objectId: c,
                                            objectPosX: i + 1,
                                            objectPosY: t + 1,
                                            children: m,
                                        }),
                                    },
                                    d,
                                );
                            },
                            [h, y, C, f, v],
                        ),
                        T = (0, G.c)(() => 315),
                        N = (0, eu.L)(() => (v ? { minColumnCount: 1, maxColumnCount: 1 } : { minColumnCount: 2, maxColumnCount: 7 })),
                        j = (0, eu.L)(() => (i ? 3 + Number(f) : C.isLoading ? b + 3 : b)),
                        P = (0, eu.L)(() =>
                            C.isEmpty
                                ? (0, n.jsx)(eS, { filter: t })
                                : (0, n.jsx)(
                                      e_.Q,
                                      {
                                          count: j,
                                          ...N,
                                          rowGap: 24,
                                          columnGap: 24,
                                          getEstimateRowSize: T,
                                          minColumnWidth: 170,
                                          maxColumnWidth: 270,
                                          onChangeRange: I,
                                          renderItemByIndex: S,
                                      },
                                      t,
                                  ),
                        ),
                        w = (0, eu.L)(() =>
                            s
                                ? (0, n.jsx)(em.Kp, { className: es().content, name: o, value: o, elementId: s, 'aria-busy': i, children: P })
                                : (0, n.jsx)('div', { className: es().content, 'aria-busy': i, children: P }),
                        );
                    return (0, n.jsxs)(ed.N, {
                        ref: r,
                        className: es().scroll,
                        containerClassName: es().container,
                        'data-test-id': p.Xk.collection.COLLECTION_VIBES_PAGE_CONTENT,
                        children: [c, w, h && (0, n.jsx)(eg.j, { className: es().footer })],
                    });
                }),
                eN = (0, s.YK)({ all: { id: 'collection.vibes-all' }, liked: { id: 'collection.vibes-liked' }, rooms: { id: 'collection.vibes-rooms' } }),
                ej = [
                    { title: eN.all, testId: p.Xk.collection.COLLECTION_VIBES_PAGE_ALL_TAB },
                    { title: eN.liked, testId: p.Xk.collection.COLLECTION_VIBES_PAGE_LIKED_TAB },
                    { title: eN.rooms, testId: p.Xk.collection.COLLECTION_VIBES_PAGE_ROOMS_TAB },
                ],
                eP = (0, o.PA)(() => {
                    let e = (0, L.s)(x.n.COLLECTION_VIBES),
                        {
                            collection: { vibeRooms: t },
                        } = (0, E.g)(),
                        i = t.isEnabled,
                        o = (0, f.W)(),
                        { setContentScrollRef: s } = (0, b.g)(),
                        { isScrolling: u } = (0, a.useContext)(S.B),
                        { formatMessage: g } = (0, l.A)(),
                        h = (0, a.useId)(),
                        v = g({ id: 'entity-names.my-vibe' }),
                        {
                            filter: A,
                            activeTab: P,
                            onTabChange: M,
                        } = ((e) => {
                            let t = (0, Q.useSearchParams)(),
                                i = (0, en.X)(),
                                n = (0, L.s)(x.n.COLLECTION_VIBES),
                                r = (0, J.M)();
                            (0, a.useLayoutEffect)(() => {
                                if (!e) return void n.setFilter(R.h.LIKED);
                                let i = t.get(et.K.TAB),
                                    r = i === R.h.LIKED || i === R.h.ROOMS ? i : R.h.ALL;
                                n.setFilter(r);
                            }, [e, t, n]);
                            let o = (0, G.c)((o) => {
                                    let a = er[o];
                                    if (!e || !a) return;
                                    let s = n.filter !== a;
                                    n.setFilter(a);
                                    let { href: l } = (0, ei.u)(ee.Z.collectionVibes.href, { query: { ...Object.fromEntries(t.entries()), [et.K.TAB]: a } });
                                    (i(l), s && r({ tabId: a, tabPos: o + 1, isTabSelectedByDefault: a === R.h.ALL }));
                                }),
                                s = e ? n.filter : R.h.LIKED;
                            return { filter: s, activeTab: er.indexOf(s), onTabChange: o };
                        })(i),
                        w = e.isShimmerVisible,
                        [V, O] = (0, a.useState)(e.isResolved),
                        k = !V && w;
                    if (
                        ((0, d.u)(),
                        (0, a.useEffect)(() => {
                            e.isResolved && O(!0);
                        }, [e.isResolved]),
                        (0, a.useEffect)(() => {
                            e.isNeededToLoad && e.getData();
                        }, [A, e]),
                        (0, a.useEffect)(() => () => e.reset(), [e]),
                        ((e) => {
                            let { notify: t, dismiss: i } = (0, $.l)(),
                                r = (0, G.c)(() => {
                                    e.retry();
                                });
                            (0, a.useEffect)(() => {
                                if (!e.isLoadMoreRejected) return;
                                let o = t((0, n.jsx)(X.L, { reloadBlocks: r }), { containerId: Y.u.ERROR, autoClose: !1 });
                                return () => i({ notificationId: o });
                            }, [i, r, t, e.filter, e.isLoadMoreRejected]);
                        })(e),
                        (0, y.J)(e.isResolved),
                        e.isRejected)
                    )
                        return (0, n.jsx)(_.SomethingWentWrong, {});
                    let H = (0, n.jsx)('div', {
                        className: (0, r.$)(es().root, { [es().root_withoutTabs]: !i }),
                        'data-test-id': p.Xk.collection.COLLECTION_VIBES_PAGE,
                        children: (0, n.jsx)(eT, {
                            filter: A,
                            isShimmerVisible: w,
                            setContentScrollRef: s,
                            activeTab: P,
                            tabElementId: i ? h : void 0,
                            children: (0, n.jsx)(I.Y, {
                                variant: I.V.STICKY,
                                className: es().header,
                                stickyClassName: (0, r.$)(es().headerContainer, { [es().headerContainer_idle]: !u }),
                                stickyChild: (0, n.jsxs)(n.Fragment, {
                                    children: [
                                        (0, n.jsxs)('div', {
                                            className: es().title,
                                            children: [
                                                o.canBack && (0, n.jsx)(T.L, { withForwardControl: !1, shouldFocusOnMount: !1 }),
                                                (0, n.jsx)(C.t, {
                                                    variant: 'h2',
                                                    weight: 'bold',
                                                    size: u ? 's' : 'xl',
                                                    lineClamp: 1,
                                                    children: (0, n.jsx)(c.A, { id: 'entity-names.my-vibe' }),
                                                }),
                                            ],
                                        }),
                                        i &&
                                            (0, n.jsx)(j.wI, {
                                                className: es().tabs,
                                                isShimmerVisible: k,
                                                shimmer: (0, n.jsx)(j.zr, { className: es().tabs, count: ej.length, isActive: !0 }),
                                                value: P,
                                                onTabChange: M,
                                                elementId: h,
                                                'aria-label': v,
                                                children: ej.map((e, t) => {
                                                    let { title: i, testId: r } = e;
                                                    return (0, n.jsx)(N.o, { className: es().tab, value: t, title: g(i), 'data-test-id': r }, r);
                                                }),
                                            }),
                                    ],
                                }),
                            }),
                        }),
                    });
                    return i ? (0, n.jsx)(m.h, { tabId: A, tabPos: P + 1, isTabSelectedByDefault: 0 === P, children: H }) : H;
                }),
                eR = (0, o.PA)(() => {
                    let { experiments: e } = (0, E.g)(),
                        { contentScrollRef: t } = (0, b.g)();
                    return e.checkExperiment(A.z.WebNextWaveLikesAndShares, 'on')
                        ? (0, n.jsx)(g.a, {
                              shouldTrackIncomingDeeplink: !0,
                              pageId: u.AppScreen.CollectionWavesScreen,
                              pageIdForFrom: v.b.OWN_COLLECTION,
                              children: (0, n.jsx)(W, { children: (0, n.jsx)(h.h, { scrollElement: t, children: (0, n.jsx)(eP, {}) }) }),
                          })
                        : (0, n.jsx)(eo.CollectionNotFoundPage, {});
                });
        },
        80989: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => n });
            let n = (e) => String([...e].sort());
        },
        81217: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => eu });
            var n,
                r,
                o,
                a,
                s,
                l,
                c,
                u,
                d,
                m,
                g,
                p,
                C,
                _,
                h,
                v,
                f,
                b,
                y,
                L,
                x,
                E,
                A,
                I,
                S,
                T,
                N,
                j,
                P,
                R,
                M,
                w,
                V,
                O,
                k,
                H,
                B,
                K,
                D,
                z,
                U,
                q,
                Z,
                F,
                W,
                G,
                Y,
                $,
                X = i(88800),
                Q = i(65724),
                J = i(50987),
                ee = i(17392),
                et = i(84188),
                ei = i(53643),
                en = i(53548);
            function er() {
                return (er = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var n in i) ({}).hasOwnProperty.call(i, n) && (e[n] = i[n]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let eo = function (e) {
                return en.createElement(
                    'svg',
                    er({ height: 16, viewBox: '0 0 512 39', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    n ||
                        (n = en.createElement('path', {
                            d: 'M143.955 34.1578C152.203 34.1578 158.889 27.4714 158.889 19.2234C158.889 10.9754 152.203 4.28906 143.955 4.28906C135.707 4.28906 129.021 10.9754 129.021 19.2234C129.021 27.4714 135.707 34.1578 143.955 34.1578Z',
                            fill: '#1a1a1a',
                        })),
                    r ||
                        (r = en.createElement('path', {
                            d: 'M155.43 16.4506L155.367 15.9825L151.532 15.0874L153.513 12.148L153.279 11.8293L150.19 13.3407L150.531 9.22976L150.19 9.06051L148.273 12.3609L146.016 7.39844H145.59L146.143 12.2551L140.498 7.76074L140.009 7.88899L144.354 13.3407L135.727 10.4661L135.323 10.913L143.033 15.2791L132.425 16.1742L132.318 16.8129L143.353 18.0056L134.13 25.5464L134.556 26.1216L145.483 20.1569L143.331 30.6159H143.991L148.209 20.7757L150.765 28.4646L151.212 28.1235L150.253 20.4134L154.151 24.8218L154.387 24.3749L151.49 18.9219L155.601 20.3711L155.643 19.9228L152.214 17.1752L155.43 16.4506Z',
                            fill: 'white',
                        })),
                    o ||
                        (o = en.createElement('path', {
                            d: 'M215.61 24.5959C214.387 25.8513 213.165 26.5777 211.315 26.5777C209.465 26.5777 208.705 25.6187 208.705 23.8345V14.1211H200.675V24.2317C200.675 28.8579 203.386 30.9385 208.01 30.9385C210.918 30.9385 213.428 30.2779 215.412 28.8229H215.61L215.741 30.4425H223.638V14.1211H215.608V24.5959H215.61Z',
                            fill: 'currentColor',
                        })),
                    a ||
                        (a = en.createElement('path', {
                            d: 'M239.399 19.9696C236.689 19.6383 234.277 19.5066 234.277 18.2841C234.277 17.391 235.532 17.0947 237.681 17.0947C240.192 17.0947 243.96 17.5906 245.478 18.5476V14.8474C243.132 14.0551 240.455 13.625 236.854 13.625C229.484 13.625 226.247 15.9381 226.247 19.2761C226.247 22.614 228.692 23.9352 231.764 24.5629C235.366 25.2893 238.572 25.2235 238.572 26.3142C238.572 27.2073 237.284 27.5036 234.573 27.5036C231.567 27.5036 228.295 26.9089 226.346 25.917V29.5842C227.305 29.9814 230.443 30.9383 235.697 30.9383C242.768 30.9383 246.602 29.22 246.602 25.3531C246.602 21.2558 242.77 20.3976 239.399 19.9675V19.9696Z',
                            fill: 'currentColor',
                        })),
                    s ||
                        (s = en.createElement('path', {
                            d: 'M182.216 20.7146L176.587 7.91016H167.104V30.4444H170.706V13.8699L178.106 30.4444H182.203L189.507 13.8658V30.4444H197.568V7.91016H187.69L182.216 20.7146Z',
                            fill: 'currentColor',
                        })),
                    l || (l = en.createElement('path', { d: 'M256.98 14.1211H248.917V30.4116H256.98V14.1211Z', fill: 'currentColor' })),
                    c ||
                        (c = en.createElement('path', {
                            d: 'M252.914 7.54688C250.502 7.54688 248.553 8.5388 248.553 10.1893C248.553 11.8397 250.502 12.8316 252.914 12.8316C255.458 12.8316 257.343 11.8397 257.343 10.1893C257.343 8.5388 255.427 7.54688 252.914 7.54688Z',
                            fill: 'currentColor',
                        })),
                    u ||
                        (u = en.createElement('path', {
                            d: 'M272.244 17.0947C275.053 17.0947 277.232 17.9878 278.622 18.7801V15.1787C277.498 14.5181 274.557 13.625 270.791 13.625C263.191 13.625 259.226 17.2593 259.226 22.2498C259.226 26.9748 263.092 30.9404 270.791 30.9404C273.897 30.9404 277.07 30.2469 278.622 29.3866V25.7524C277.002 26.7772 274.623 27.4378 272.244 27.4378C268.972 27.4378 267.387 25.2564 267.387 22.3485C267.387 19.4407 269.04 17.0947 272.244 17.0947Z',
                            fill: 'currentColor',
                        })),
                    d ||
                        (d = en.createElement('path', {
                            d: 'M30.1723 7.91016H26.0894L33.4773 23.9846V30.4341H37.3977V26.6105C37.3977 23.7253 37.0416 22.8836 35.9386 20.4861L30.1723 7.91016Z',
                            fill: 'currentColor',
                        })),
                    m || (m = en.createElement('path', { d: 'M40.7707 7.91016L35.9736 18.7986H39.9598L44.7569 7.91016H40.7707Z', fill: 'currentColor' })),
                    g ||
                        (g = en.createElement('path', {
                            d: 'M56.0978 19.3164C56.0978 15.3631 54.0893 13.8711 50.0043 13.8711C47.4443 13.8711 45.4357 14.7457 44.2689 15.5236V18.7978C45.3699 17.9869 47.3805 16.9497 49.5516 16.9497C51.3996 16.9497 52.2413 17.598 52.2413 19.3472V20.2548H51.626C45.728 20.2548 43.1021 22.1995 43.1021 25.5045C43.1021 28.8096 45.1106 30.6576 48.0925 30.6576C50.3604 30.6576 51.3338 29.9126 52.0787 29.1347H52.2413C52.2742 29.5566 52.4039 30.1061 52.5335 30.4312H56.2934C56.1637 29.1018 56.0978 27.7744 56.0978 26.445V19.3164ZM52.2413 26.5438C51.7556 27.2558 50.8481 27.8403 49.4857 27.8403C47.8661 27.8403 47.0553 26.8689 47.0553 25.4099C47.0553 23.4981 48.3847 22.8169 51.6898 22.8169H52.2413V26.5438Z',
                            fill: 'currentColor',
                        })),
                    p ||
                        (p = en.createElement('path', {
                            d: 'M98.4235 13.8086C93.7252 13.8086 91.4883 17.4058 91.4883 22.3325C91.4883 28.0042 94.2747 30.7577 99.2014 30.7577C101.665 30.7577 103.48 30.1094 104.614 29.3315V26.187C103.414 26.9978 101.405 27.7099 99.5265 27.7099C96.7175 27.7099 95.6268 26.3846 95.4909 23.6599H104.776V21.6184C104.776 15.9468 102.28 13.8086 98.4235 13.8086ZM100.854 20.8076H95.4827C95.5733 18.229 96.5117 16.8543 98.3576 16.8543C100.204 16.8543 100.854 18.443 100.854 20.4845V20.8076Z',
                            fill: 'currentColor',
                        })),
                    C ||
                        (C = en.createElement('path', {
                            d: 'M67.7336 13.875C65.4328 13.875 64.0725 14.7167 63.2946 15.4946H63.1012L63.0045 14.1343H59.2446V30.4351H63.1012V18.7358C63.8132 17.8612 64.9492 17.1162 66.3424 17.1162C67.7356 17.1162 68.3201 17.6986 68.3201 18.9313V30.4351H72.1766V18.5424C72.1766 15.3011 70.8801 13.875 67.7377 13.875H67.7336Z',
                            fill: 'currentColor',
                        })),
                    _ ||
                        (_ = en.createElement('path', {
                            d: 'M115.508 22.0291L120.104 14.1328H116.247L113.448 19.0554L110.349 14.1328H106.007L110.946 21.957L105.812 30.4336H109.734L113.012 24.9349L116.474 30.4336H120.816L115.508 22.0291Z',
                            fill: 'currentColor',
                        })),
                    h ||
                        (h = en.createElement('path', {
                            d: 'M85.1684 16.039C84.1827 14.5778 82.771 13.8082 81.0855 13.8082C77.3586 13.8082 74.7656 16.9527 74.7656 22.3959C74.7656 27.8391 77.2928 30.7572 80.9229 30.7572C82.7339 30.7572 84.2403 29.9176 85.2569 28.3227L85.4586 30.4341H89.0229V7.91016H85.1664V16.039H85.1684ZM81.8943 27.7115C79.787 27.7115 78.7498 26.0919 78.7498 22.3959C78.7498 18.6999 79.8508 16.8539 82.0548 16.8539C84.1292 16.8539 85.1664 18.5064 85.1664 22.2662C85.1664 26.0261 84.0654 27.7115 81.8922 27.7115H81.8943Z',
                            fill: 'currentColor',
                        })),
                    v ||
                        (v = en.createElement('path', {
                            d: 'M323.414 8.05762L312.271 19.1992L323.415 30.3438L321.847 32.0732L310.623 20.8486L299.399 32.0732L297.831 30.3438L308.974 19.1992L297.832 8.05762L299.4 6.32812L310.623 17.5508L321.846 6.32812L323.414 8.05762Z',
                            fill: 'currentColor',
                        })),
                    f ||
                        (f = en.createElement('path', {
                            d: 'M356.484 5.33203C364.138 5.33203 370.344 11.5379 370.344 19.1919C370.344 26.846 364.138 33.0518 356.484 33.0518C348.83 33.0518 342.622 26.8487 342.622 19.1946C342.622 11.5406 348.83 5.33203 356.484 5.33203Z',
                            fill: 'white',
                        })),
                    b ||
                        (b = en.createElement('path', {
                            d: 'M362.445 29.5138C357.739 32.2336 352.639 32.7254 349.381 31.0979C353.552 33.5949 358.918 33.8041 363.423 31.2011C367.928 28.5954 370.436 23.8378 370.343 18.9688C370.123 22.6124 367.151 26.794 362.445 29.5138Z',
                            fill: '#141414',
                        })),
                    y ||
                        (y = en.createElement('path', {
                            d: 'M358.237 6.31939C359.19 7.97138 356.886 11.096 353.085 13.2887C349.284 15.4841 345.434 15.9243 344.48 14.2696C344.439 14.1908 344.401 14.1066 344.374 14.0169C344.127 13.248 344.423 12.2508 345.135 11.202C345.252 11.039 345.368 10.876 345.491 10.7184C346.567 9.31634 347.928 8.09908 349.553 7.16169C351.175 6.22157 352.908 5.65098 354.658 5.41731C354.862 5.38742 355.06 5.36569 355.256 5.3521C356.519 5.257 357.527 5.49883 358.071 6.0993C358.136 6.17266 358.193 6.24603 358.239 6.31939',
                            fill: '#141414',
                        })),
                    L ||
                        (L = en.createElement('path', {
                            d: 'M364.128 8.10908C365.793 10.9974 362.432 16.062 356.62 19.4203C350.811 22.7814 344.746 23.1618 343.084 20.2735C342.806 19.7926 342.66 19.2655 342.63 18.6894C342.548 20.6267 342.874 22.6075 343.651 24.4823C343.768 24.7622 343.91 25.0257 344.043 25.3001C344.048 25.311 344.056 25.3246 344.062 25.3355C344.564 26.2049 345.306 26.8896 346.23 27.3842C349.491 29.1312 355.001 28.5308 360.155 25.5501C365.307 22.5695 368.584 18.0917 368.703 14.3937C368.738 13.3504 368.521 12.3668 368.024 11.4973C367.836 11.2147 367.638 10.9376 367.431 10.674C366.209 9.08995 364.687 7.85639 362.997 6.95703C363.467 7.26678 363.85 7.63087 364.125 8.10636C364.125 8.10636 364.125 8.10636 364.125 8.1118V8.10636L364.128 8.10908Z',
                            fill: '#141414',
                        })),
                    x ||
                        (x = en.createElement('path', {
                            d: 'M383.126 15.6377C383.591 14.752 384.281 14.0374 385.197 13.4885C386.112 12.9424 387.221 12.6679 388.52 12.6679C390.052 12.6679 391.391 13.0293 392.541 13.7521C393.69 14.4748 394.589 15.4937 395.239 16.8088C395.888 18.1239 396.214 19.6808 396.214 21.474C396.214 23.2673 395.888 24.8405 395.239 26.1909C394.589 27.5413 393.685 28.5847 392.524 29.3183C391.364 30.0519 390.019 30.4187 388.487 30.4187C387.117 30.4187 385.968 30.1389 385.042 29.5791C384.112 29.0194 383.417 28.2505 382.955 27.2723V30.0682H379.578V6.40234H383.129V15.6377H383.126ZM387.723 26.6582C389.37 26.6582 390.606 26.1855 391.43 25.2399C392.253 24.2944 392.666 23.0391 392.666 21.474C392.666 19.909 392.253 18.6755 391.43 17.7761C390.606 16.8767 389.381 16.4257 387.759 16.4257C386.599 16.4257 385.628 16.5887 384.851 16.9148C384.074 17.2435 383.498 17.7679 383.129 18.4934V24.6259C383.498 25.3513 384.074 25.8703 384.851 26.1855C385.628 26.5006 386.585 26.6582 387.723 26.6582Z',
                            fill: 'currentColor',
                        })),
                    E ||
                        (E = en.createElement('path', {
                            d: 'M414.383 24.6395C414.152 25.6828 413.723 26.642 413.095 27.5114C412.467 28.3809 411.628 29.0846 410.571 29.6172C409.514 30.1497 408.21 30.4187 406.656 30.4187C405.101 30.4187 403.68 30.0356 402.46 29.2694C401.243 28.5032 400.289 27.4489 399.605 26.1013C398.92 24.7563 398.578 23.2347 398.578 21.542C398.578 19.8493 398.925 18.3005 399.621 16.9664C400.317 15.6323 401.273 14.5808 402.493 13.8173C403.71 13.0511 405.12 12.668 406.721 12.668C408.321 12.668 409.726 13.0457 410.932 13.7983C412.139 14.5536 413.079 15.6024 413.753 16.9474C414.426 18.2923 414.764 19.871 414.764 21.6806C414.764 21.7512 414.758 21.8708 414.747 22.0447C414.736 22.2185 414.731 22.3408 414.731 22.4115H402.096C402.235 23.8271 402.716 24.9302 403.542 25.7182C404.365 26.5061 405.427 26.9028 406.726 26.9028C407.908 26.9028 408.867 26.6936 409.598 26.2752C410.329 25.8567 410.856 25.3133 411.182 24.6395H414.386H414.383ZM406.726 16.1812C405.495 16.1812 404.487 16.5235 403.699 17.2082C402.909 17.893 402.398 18.8494 402.167 20.0802H411.218C411.054 18.92 410.595 17.9799 409.843 17.2599C409.087 16.5398 408.049 16.1812 406.726 16.1812Z',
                            fill: 'currentColor',
                        })),
                    A ||
                        (A = en.createElement('path', {
                            d: 'M432.796 24.6395C432.565 25.6828 432.136 26.642 431.508 27.5114C430.88 28.3809 430.041 29.0846 428.984 29.6172C427.927 30.1497 426.623 30.4187 425.069 30.4187C423.515 30.4187 422.094 30.0356 420.874 29.2694C419.656 28.5032 418.703 27.4489 418.018 26.1013C417.333 24.7563 416.991 23.2347 416.991 21.542C416.991 19.8493 417.339 18.3005 418.034 16.9664C418.73 15.6323 419.686 14.5808 420.906 13.8173C422.123 13.0511 423.533 12.668 425.134 12.668C426.734 12.668 428.139 13.0457 429.345 13.7983C430.552 14.5536 431.492 15.6024 432.166 16.9474C432.84 18.2923 433.177 19.871 433.177 21.6806C433.177 21.7512 433.171 21.8708 433.16 22.0447C433.149 22.2185 433.144 22.3408 433.144 22.4115H420.509C420.648 23.8271 421.129 24.9302 421.955 25.7182C422.778 26.5061 423.841 26.9028 425.139 26.9028C426.324 26.9028 427.28 26.6936 428.011 26.2752C428.742 25.8567 429.269 25.3133 429.596 24.6395H432.799H432.796ZM425.137 16.1812C423.906 16.1812 422.898 16.5235 422.11 17.2082C421.319 17.893 420.808 18.8494 420.577 20.0802H429.628C429.465 18.92 429.006 17.9799 428.253 17.2599C427.498 16.5398 426.46 16.1812 425.137 16.1812Z',
                            fill: 'currentColor',
                        })),
                    I || (I = en.createElement('path', { d: 'M439.931 6.40234H436.38V30.0709H439.931V6.40234Z', fill: 'currentColor' })),
                    S ||
                        (S = en.createElement('path', {
                            d: 'M445.952 6.01953C446.578 6.01953 447.107 6.24777 447.537 6.70424C447.966 7.16071 448.181 7.77749 448.181 8.56002C448.181 9.34254 447.966 9.96475 447.537 10.4348C447.107 10.9048 446.58 11.1385 445.952 11.1385C445.325 11.1385 444.792 10.9048 444.352 10.4348C443.912 9.96475 443.692 9.34254 443.692 8.56002C443.692 7.77749 443.912 7.16071 444.352 6.70424C444.792 6.24777 445.328 6.01953 445.952 6.01953ZM444.178 13.016H447.729V30.0712H444.178V13.016Z',
                            fill: 'currentColor',
                        })),
                    T ||
                        (T = en.createElement('path', {
                            d: 'M466.489 30.071H462.937V19.6373C462.937 18.4744 462.636 17.6484 462.033 17.1593C461.429 16.6703 460.56 16.4257 459.422 16.4257C458.471 16.4257 457.669 16.5887 457.02 16.9148C456.37 17.2408 455.87 17.7625 455.523 18.4853V30.071H451.971V13.0158H455.349V16.1214C455.743 15.1433 456.387 14.3254 457.28 13.6624C458.175 12.9995 459.294 12.668 460.639 12.668C462.495 12.668 463.932 13.1625 464.954 14.1515C465.975 15.1405 466.486 16.6214 466.486 18.5994V30.0737L466.489 30.071Z',
                            fill: 'currentColor',
                        })),
                    N ||
                        (N = en.createElement('path', {
                            d: 'M485.354 24.6395C485.123 25.6828 484.693 26.642 484.066 27.5114C483.438 28.3809 482.599 29.0846 481.542 29.6172C480.485 30.1497 479.18 30.4187 477.626 30.4187C476.072 30.4187 474.651 30.0356 473.431 29.2694C472.214 28.5032 471.26 27.4489 470.575 26.1013C469.891 24.7563 469.548 23.2347 469.548 21.542C469.548 19.8493 469.896 18.3005 470.592 16.9664C471.287 15.6323 472.244 14.5808 473.464 13.8173C474.681 13.0511 476.091 12.668 477.692 12.668C479.292 12.668 480.697 13.0457 481.903 13.7983C483.109 14.5536 484.049 15.6024 484.723 16.9474C485.397 18.2923 485.734 19.871 485.734 21.6806C485.734 21.7512 485.729 21.8708 485.718 22.0447C485.707 22.2185 485.702 22.3408 485.702 22.4115H473.067C473.206 23.8271 473.686 24.9302 474.513 25.7182C475.336 26.5061 476.398 26.9028 477.697 26.9028C478.881 26.9028 479.838 26.6936 480.569 26.2752C481.3 25.8567 481.827 25.3133 482.153 24.6395H485.356H485.354ZM477.697 16.1812C476.466 16.1812 475.458 16.5235 474.67 17.2082C473.879 17.893 473.369 18.8494 473.138 20.0802H482.188C482.025 18.92 481.566 17.9799 480.814 17.2599C480.058 16.5398 479.02 16.1812 477.697 16.1812Z',
                            fill: 'currentColor',
                        })),
                );
            };
            function ea() {
                return (ea = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var n in i) ({}).hasOwnProperty.call(i, n) && (e[n] = i[n]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let es = function (e) {
                return en.createElement(
                    'svg',
                    ea({ height: 16, viewBox: '0 0 512 39', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    j ||
                        (j = en.createElement('path', {
                            d: 'M15.1044 30.398H19.0119V7.89844H13.3124C7.58795 7.89844 4.57639 10.8353 4.57639 15.1909C4.57639 18.6504 6.21906 20.6913 9.18084 22.782L4.07861 30.398H8.30972L14.0093 21.886L12.0431 20.5669C9.62884 18.9491 8.45906 17.6798 8.45906 14.9669C8.45906 12.5775 10.1515 10.9598 13.3373 10.9598H15.0795V30.398H15.1044ZM90.5924 30.7216C92.3595 30.7216 93.6288 30.398 94.5746 29.726V26.59C93.604 27.262 92.4342 27.6851 90.8164 27.6851C88.0537 27.6851 86.9337 25.5447 86.9337 22.1847C86.9337 18.6504 88.3275 16.8335 90.8413 16.8335C92.3346 16.8335 93.7782 17.3562 94.5497 17.8291V14.5687C93.7533 14.1207 92.3097 13.7971 90.4182 13.7971C85.4902 13.7971 82.9515 17.3313 82.9515 22.2842C82.9515 27.71 85.4404 30.7216 90.5924 30.7216ZM66.5248 29.3029V26.1669C65.3302 26.9633 63.3142 27.6851 61.4475 27.6851C58.6351 27.6851 57.5648 26.366 57.4155 23.6531H66.6991V21.6122C66.6991 15.9375 64.2102 13.822 60.3524 13.822C55.6484 13.7971 53.4084 17.3811 53.4084 22.3091C53.4084 27.9838 56.1959 30.7216 61.0991 30.7216C63.5631 30.7216 65.38 30.0744 66.5248 29.3029ZM31.2573 14.1207V20.5669H26.1053V14.1207H22.2475V30.398H26.1053V23.6033H31.2573V30.398H35.1151V14.1207H31.2573ZM52.4626 27.3616H50.7453V14.1207H39.5204V15.5144C39.5204 19.4967 39.2715 24.6487 37.9026 27.3616H36.7079V34.1313H40.2671V30.398H48.9035V34.1064H52.4626V27.3616ZM78.82 30.398H83.1755L77.0031 21.6371L82.4288 14.1207H78.5462L73.1204 21.6371V14.1207H69.2626V30.398H73.1204V22.4087L78.82 30.398ZM60.2777 16.8335C62.1942 16.8335 62.7666 18.4264 62.7666 20.4673V20.7909H57.3906C57.4902 18.2024 58.436 16.8335 60.2777 16.8335ZM46.9124 27.3616H41.4617C42.5319 24.8976 42.8306 20.4673 42.8306 17.6549V17.182H46.9124V27.3616Z',
                            fill: 'currentColor',
                        })),
                    P ||
                        (P = en.createElement('path', {
                            d: 'M116.964 34.1323C125.151 34.1323 131.787 27.4464 131.787 19.199C131.787 10.9515 125.151 4.26562 116.964 4.26562C108.777 4.26562 102.141 10.9515 102.141 19.199C102.141 27.4464 108.777 34.1323 116.964 34.1323Z',
                            fill: '#1a1a1a',
                        })),
                    R ||
                        (R = en.createElement('path', {
                            d: 'M128.229 16.2255L128.133 15.7728L124.354 15.1061L126.554 12.1038L126.301 11.8095L123.067 13.3796L123.476 9.21877L123.145 9.02328L121.178 12.398L118.976 7.375H118.588L119.113 12.2211L113.561 7.72688L113.093 7.86475L117.36 13.3014L108.906 10.4555L108.516 10.8876L116.074 15.244L105.652 16.1268L105.536 16.775L116.366 17.9705L107.327 25.5473L107.717 26.0761L118.469 20.1497L116.347 30.5909H116.991L121.119 20.7588L123.633 28.4508L124.081 28.0969L123.049 20.2876L126.963 24.7818L127.216 24.3682L124.217 18.7957L128.405 20.3658L128.444 19.8946L124.685 17.0877L128.229 16.2255Z',
                            fill: 'white',
                        })),
                    M ||
                        (M = en.createElement('path', {
                            d: 'M212.906 22.0459C215.931 21.4389 217.384 19.9511 217.384 18.3934C217.384 15.1236 212.826 13.5391 206.815 13.5391C202.687 13.5391 199.582 14.3313 197.435 15.4219V18.9551C199.318 17.9654 202.421 17.0064 205.658 17.0064C207.969 17.0064 209.323 17.5024 209.323 18.7576C209.323 20.0128 208.167 20.5088 205.426 20.5088H201.66V24.0091H205.393C208.926 24.0091 209.819 24.505 209.819 25.7602C209.819 26.8179 208.465 27.6102 205.294 27.6102C200.969 27.6102 198.458 26.2891 196.939 25.5627V29.1947C198.261 29.9869 201.333 30.9459 206.187 30.9459C213.782 30.9459 217.978 28.9642 217.978 25.7273C217.978 23.6572 216.153 22.511 212.906 22.048V22.0459Z',
                            fill: 'currentColor',
                        })),
                    w ||
                        (w = en.createElement('path', {
                            d: 'M155.042 20.7252L149.414 7.92578H139.936V30.4503H143.535V13.8851L150.933 30.4503H155.03L162.327 13.8789V30.4503H170.385V7.92578H160.512L155.042 20.7252Z',
                            fill: 'currentColor',
                        })),
                    V ||
                        (V = en.createElement('path', {
                            d: 'M192.348 14.1367L186.788 24.4421L180.757 14.1367H171.774L182.467 31.8625L179.238 36.9905H183.827L188.352 29.5269L196.939 14.1367H192.348Z',
                            fill: 'currentColor',
                        })),
                    O || (O = en.createElement('path', { d: 'M250.276 14.1367H242.25V30.4508H250.276V14.1367Z', fill: 'currentColor' })),
                    k ||
                        (k = en.createElement('path', {
                            d: 'M276.266 14.1367H270.223L261.504 20.6084V14.1367H253.479V30.4508H261.504V23.6478L267.218 30.4508H277.555L268.214 19.9993L276.266 14.1367Z',
                            fill: 'currentColor',
                        })),
                    H ||
                        (H = en.createElement('path', {
                            d: 'M231.585 18.592H228.282V14.1328H220.224V30.449H231.552C237.596 30.449 241.329 28.3356 241.329 24.4053C241.329 20.8721 238.026 18.592 231.585 18.592ZM230.462 27.0475H228.282V21.9935H230.462C232.213 21.9935 233.236 22.8187 233.236 24.504C233.236 26.4528 232.344 27.0475 230.462 27.0475Z',
                            fill: 'currentColor',
                        })),
                    B ||
                        (B = en.createElement('path', {
                            d: 'M293.54 14.1696L293.361 16.2213C291.725 14.7067 289.288 13.9062 286.175 13.9062C280.693 13.9062 276.201 16.8777 276.201 22.3946C276.201 27.9115 280.46 30.9159 286.142 30.9159C289.198 30.9159 291.694 30.1031 293.377 28.5268L293.54 30.4549H301.269V14.1696H293.54ZM288.85 27.2818C286.109 27.2818 284.424 25.9011 284.424 22.3617C284.424 18.6042 286.175 17.5403 288.85 17.5403C291.295 17.5403 293.243 18.5692 293.243 22.3617C293.243 26.1542 291.593 27.2818 288.85 27.2818Z',
                            fill: 'currentColor',
                        })),
                    K ||
                        (K = en.createElement('path', {
                            d: 'M346.124 8.05762L334.981 19.1992L346.125 30.3438L344.557 32.0732L333.333 20.8486L322.109 32.0732L320.541 30.3438L331.684 19.1992L320.542 8.05762L322.11 6.32812L333.333 17.5508L344.556 6.32812L346.124 8.05762Z',
                            fill: 'currentColor',
                        })),
                    D ||
                        (D = en.createElement('path', {
                            d: 'M482.764 11.5663C485.573 11.5663 487.57 10.0901 487.953 6.85547H485.193C484.908 7.99791 484.24 8.56777 482.767 8.56777C481.293 8.56777 480.531 7.99791 480.292 6.85547H477.532C477.909 10.0901 479.955 11.5663 482.761 11.5663',
                            fill: 'currentColor',
                        })),
                    z ||
                        (z = en.createElement('path', {
                            d: 'M426.114 24.7279V13.043H422.643V30.0764H426.26L433.253 18.1962V30.0764H436.727V13.043H433.112L426.114 24.7279Z',
                            fill: 'currentColor',
                        })),
                    U ||
                        (U = en.createElement('path', {
                            d: 'M411.712 13.1853C408.961 13.1853 406.614 14.4661 405.401 16.846C405.572 12.9845 406.34 10.6887 410.809 10.0917L417.756 9.13926L417.471 5.33203L410.239 6.33065C404.006 7.18544 402.245 11.994 402.245 19.5569C402.245 26.17 405.243 30.406 410.809 30.406C416.375 30.406 419.183 26.2162 419.183 21.318C419.183 16.4199 415.902 13.1826 411.712 13.1826M410.806 26.6476C407.664 26.6476 405.81 24.3655 405.81 20.9381V19.177C406.475 17.8446 408.239 16.7971 410.806 16.7971C413.52 16.7971 415.612 18.0807 415.612 21.318C415.612 24.5554 413.949 26.6476 410.806 26.6476Z',
                            fill: 'currentColor',
                        })),
                    q ||
                        (q = en.createElement('path', {
                            d: 'M504.446 13.043V19.4173H497.689V13.043H494.218V30.0764H497.689V22.9369H504.446V30.0764H507.922V13.043H504.446Z',
                            fill: 'currentColor',
                        })),
                    Z ||
                        (Z = en.createElement('path', {
                            d: 'M479.242 24.7279V13.043H475.768V30.0764H479.385L486.378 18.1962V30.0764H489.852V13.043H486.237L479.242 24.7279Z',
                            fill: 'currentColor',
                        })),
                    F ||
                        (F = en.createElement('path', {
                            d: 'M442.973 23.4633C442.594 25.3656 442.07 26.177 441.022 26.177C440.452 26.177 440.024 26.1281 439.739 26.0331V29.9815C440.168 30.1714 440.55 30.3152 441.451 30.3152C443.258 30.3152 444.545 29.2678 445.163 27.6505C445.543 26.6518 445.782 25.2706 445.975 23.5095C446.167 21.7483 446.308 19.4173 446.308 16.6602H450.924V30.0792H454.398V13.043H443.408C443.408 18.1826 443.264 21.5583 442.976 23.4633',
                            fill: 'currentColor',
                        })),
                    W ||
                        (W = en.createElement('path', {
                            d: 'M470.786 25.4604L470.834 18.7034C470.883 14.4213 468.265 12.6602 464.457 12.6602C461.315 12.6602 458.463 14.3725 458.034 18.3696H461.364C461.554 16.8012 462.791 16.2747 464.457 16.2747C466.124 16.2747 467.307 16.7984 467.48 18.5515L463.223 20.2719C460.322 21.4632 458.132 22.7929 458.132 25.6015C458.132 28.4101 459.749 30.3612 462.984 30.3612C465.217 30.3612 466.631 29.311 467.763 27.2595C467.931 29.311 469.293 30.2174 471.643 30.2174H472.596V26.9339H472.311C471.212 26.9339 470.786 26.5051 470.786 25.4577M464.265 26.7928C462.647 26.7928 461.456 26.364 461.456 24.8905C461.456 23.607 462.455 23.0371 464.17 22.3207L467.486 20.9422L467.45 25.5553C466.881 26.2717 465.738 26.7928 464.262 26.7928',
                            fill: 'currentColor',
                        })),
                    en.createElement('path', {
                        d: 'M379.176 5.36719C386.82 5.36719 393.018 11.5651 393.018 19.2094C393.018 26.8537 386.82 33.0517 379.176 33.0517C371.532 33.0517 365.331 26.8565 365.331 19.2121C365.331 11.5678 371.532 5.36719 379.176 5.36719Z',
                        fill: 'white',
                        style: { fill: 'white', fillOpacity: 1 },
                    }),
                    G ||
                        (G = en.createElement('path', {
                            d: 'M385.13 29.5199C380.43 32.2362 375.337 32.7274 372.083 31.1019C376.248 33.5958 381.608 33.8047 386.107 31.2051C390.606 28.6027 393.111 23.8511 393.019 18.9883C392.799 22.6273 389.83 26.8035 385.13 29.5199Z',
                            fill: '#141414',
                        })),
                    Y ||
                        (Y = en.createElement('path', {
                            d: 'M380.929 6.35329C381.882 8.00318 379.581 11.1239 375.784 13.3138C371.988 15.5064 368.143 15.946 367.19 14.2934C367.149 14.2147 367.112 14.1306 367.084 14.041C366.837 13.2731 367.133 12.2771 367.844 11.2297C367.961 11.0669 368.078 10.904 368.2 10.7467C369.274 9.34642 370.634 8.13072 372.257 7.19451C373.877 6.2556 375.608 5.68573 377.355 5.45236C377.559 5.42251 377.757 5.4008 377.952 5.38723C379.214 5.29226 380.221 5.53377 380.764 6.13348C380.829 6.20675 380.886 6.28002 380.932 6.35329',
                            fill: '#141414',
                        })),
                    $ ||
                        ($ = en.createElement('path', {
                            d: 'M386.813 8.14277C388.476 11.0274 385.119 16.0856 379.315 19.4396C373.513 22.7964 367.456 23.1763 365.795 20.2917C365.519 19.8114 365.372 19.2849 365.342 18.7097C365.261 20.6445 365.586 22.6227 366.363 24.4951C366.479 24.7746 366.62 25.0379 366.753 25.3119C366.759 25.3228 366.767 25.3363 366.772 25.3472C367.274 26.2156 368.015 26.8994 368.938 27.3933C372.194 29.1382 377.697 28.5384 382.845 25.5616C387.99 22.5847 391.263 18.1127 391.382 14.4194C391.418 13.3774 391.2 12.395 390.704 11.5267C390.517 11.2445 390.319 10.9677 390.112 10.7044C388.891 9.12239 387.372 7.8904 385.684 6.99219C386.153 7.30154 386.536 7.66517 386.81 8.14005C386.81 8.14005 386.81 8.14005 386.81 8.14548V8.14005L386.813 8.14277Z',
                            fill: '#141414',
                        })),
                );
            };
            var el = i(76056),
                ec = i.n(el);
            let eu = (e) => {
                let { className: t } = e,
                    { formatMessage: i } = (0, J.A)(),
                    n = (0, ei.j)() === et.Sz.EN ? eo : es;
                return (0, X.jsx)('div', {
                    className: (0, Q.$)(ec().root, t),
                    'aria-label': i({ id: 'multivibe.promo-modal-co-brand-a11y' }),
                    'data-test-id': ee.Kq.multivibe.MULTIVIBE_CO_BRAND,
                    children: (0, X.jsx)(n, { className: ec().coBrandLogo, 'aria-hidden': !0 }),
                });
            };
        },
        84172: (e) => {
            e.exports = {
                root: 'PopoverWithActions_root__g2_xV',
                arrow: 'PopoverWithActions_arrow__LOVdU',
                popoverContent: 'PopoverWithActions_popoverContent__uPXzG',
                content: 'PopoverWithActions_content__FwBlK',
                closeButton: 'PopoverWithActions_closeButton__c5mHz',
                buttons: 'PopoverWithActions_buttons__kiIc3',
                button: 'PopoverWithActions_button__XDFYY',
            };
        },
        89108: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => r, s: () => n });
            let n = 'yMusicStatePatchesUpdated',
                r = 'yMusicPageStatePatchesUpdated';
        },
        90420: (e, t, i) => {
            'use strict';
            i.d(t, { M1: () => n, N7: () => s, UM: () => r, q7: () => a, yx: () => o });
            let n = 'user:onyourwave',
                r = ['activity'],
                o = 'diversity:reshuffle',
                a = 'multivibe',
                s = 'user';
        },
        94242: (e) => {
            e.exports = {
                root: 'CollectionVibesPage_root__3F0YV',
                root_withoutTabs: 'CollectionVibesPage_root_withoutTabs__zQANf',
                scroll: 'CollectionVibesPage_scroll__tiTFo',
                footer: 'CollectionVibesPage_footer__IPcjh',
                header: 'CollectionVibesPage_header__uLzN_',
                headerContainer: 'CollectionVibesPage_headerContainer__TmUJV',
                title: 'CollectionVibesPage_title__DV5Qx',
                headerContainer_idle: 'CollectionVibesPage_headerContainer_idle__Qx6Qu',
                tabs: 'CollectionVibesPage_tabs__SZ9bS',
                tab: 'CollectionVibesPage_tab__GnXQM',
                content: 'CollectionVibesPage_content__e9KWU',
                container: 'CollectionVibesPage_container__yWaKJ',
                empty: 'CollectionVibesPage_empty__P5k7l',
                emptyImage: 'CollectionVibesPage_emptyImage__IhaHq',
                roomImage: 'CollectionVibesPage_roomImage__kTlku',
                emptyTitle: 'CollectionVibesPage_emptyTitle__kpNUp',
                createRoomButton: 'CollectionVibesPage_createRoomButton__ok57X',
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
        97811: (e) => {
            e.exports = {
                root: 'PlayingAnimation_root__YrWz7',
                'bubble-out': 'PlayingAnimation_bubble-out__k2fBS',
                root_stopAnimation: 'PlayingAnimation_root_stopAnimation__qOw_g',
            };
        },
        98939: (e, t, i) => {
            'use strict';
            i.d(t, { dZ: () => C, Nh: () => _, xW: () => u });
            var n = i(9519),
                r = i(98331),
                o = i(95958),
                a = i(33580),
                s = i(16992),
                l = i(69629);
            function c(e, t, i) {
                let n = (function (e) {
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
                                                return [null === e ? 'null' : l(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return l(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(i);
                void 0 !== n && (e[t] = n);
            }
            let u = [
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
            function d(e, t) {
                let i = {},
                    n = e instanceof Headers ? e.entries() : Object.entries((0, a.u4)(e) ? e : {}),
                    r = 'request' === t ? o.VT : o.J9;
                for (let [e, t] of n) {
                    let n = e.toLowerCase(),
                        o = u.includes('request.headers.'.concat(n)) || u.includes('response.headers.'.concat(n)) ? 'SECRET' : t;
                    c(i, ''.concat(r, '.').concat(n), o);
                }
                return i;
            }
            function m(e) {
                return (0, a.u4)(e) ? e : {};
            }
            function g(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function p(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class C {
                logError(e, t, i, n) {
                    var r, o, a;
                    let s = m(i.cause),
                        l = m(s.request),
                        c = m(s.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (r = l.method) ? r : c.method,
                            url: g(l.url) || g(l.requestUrl) || g(c.url),
                            headers: null != (o = l.headers) ? o : c.headers,
                            body: 'function' == typeof l.json ? void 0 : null != (a = l.json) ? a : c.json,
                        },
                        response: void 0 === s.response ? void 0 : m(s.response),
                        error: i,
                        retryCount: n,
                    });
                }
                log(e) {
                    var t, i;
                    let { level: n, status: a, request: l, error: u } = e,
                        C = g(l.url),
                        _ = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(C),
                        h = (function (e, t, i) {
                            let { request: n, response: r, retryCount: a } = e,
                                s = {};
                            if (
                                (c(s, o.uU, n.method),
                                c(s, o.U_, t),
                                c(s, o.NU, (null == i ? void 0 : i.search) ? i.search.slice(1) : void 0),
                                c(s, 'http.request.body', n.body),
                                c(s, 'http.request.retries', a),
                                Object.assign(s, d(n.headers, 'request')),
                                r)
                            ) {
                                let e = m(r.timings);
                                (c(s, o.z9, p(r)), c(s, o.n4, m(e.phases).total), Object.assign(s, d(r.headers, 'response')));
                            }
                            return s;
                        })(e, C, _),
                        v = 'string' == typeof l.method && l.method ? l.method : 'unknown',
                        f = (0, r.n)({
                            component: 'Resource',
                            status: a,
                            method: v,
                            host: null != (t = null == _ ? void 0 : _.origin) ? t : 'unknown',
                            path: null != (i = null == _ ? void 0 : _.pathname) ? i : 'unknown',
                        });
                    if (!u) return void this.logger[n](f, h);
                    let [b, y] = (0, s.$)(f, u),
                        L = { ...h, ...y };
                    (c(L, 'exception.data', u.data), this.logger[n](b, L));
                }
                constructor(e) {
                    ((0, n._)(this, 'logger', void 0),
                        (0, n._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, n._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, n._)(this, 'afterResponseHook', (e) => {
                            let t = m(e),
                                i = p(t);
                            if (void 0 !== i && i >= 200 && i <= 299) {
                                let i = m(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: i.method, url: e.url, headers: i.headers, body: i.body }, response: t });
                            }
                            return e;
                        }),
                        (0, n._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let _ = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99890: (e, t, i) => {
            'use strict';
            i.d(t, { C8: () => o, UC: () => a, dM: () => s, uV: () => l });
            var n = i(89916),
                r = i(98939);
            let o = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                a = (e) => (e.uid ? 'authorized' : 'no-uid'),
                s = (e) => {
                    if (!(e instanceof n.m5) || !(0, r.Nh)(e.cause)) return 'unexpected';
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
                l = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 5395, 3089, 5442, 3418, 5926, 692, 7859, 9609, 3377, 5389, 9150, 6706, 4771, 4487, 4454, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 577,
                6826, 5200, 1424, 3317, 5847, 9110, 6939, 763, 2670, 7358,
            ],
            () => e((e.s = 5114)),
        ),
            (_N_E = e.O()));
    },
]);

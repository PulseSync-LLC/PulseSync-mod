(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1401],
    {
        4196: (t, e, i) => {
            'use strict';
            i.d(e, { v: () => F });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(50987),
                r = i(74648),
                c = i(80822),
                d = i(84807),
                _ = i(52104),
                u = i(7600),
                x = i(17392),
                m = i(18593),
                C = i(18755),
                v = i(70471),
                b = i(19696),
                p = i(24767),
                k = i(5407),
                A = i(84384),
                h = i(4795),
                N = i(78940),
                y = i(55693),
                T = i(39079),
                j = i(72288),
                E = i(62270),
                I = i.n(E),
                M = i(76816),
                g = i(8990),
                f = i(91292),
                P = i(39267),
                S = i(47513),
                B = i(85902),
                L = i(57934),
                R = i(49738),
                z = i(56446),
                O = i(64546),
                w = i(94628),
                D = i.n(w);
            let U = (0, n.PA)((t) => {
                var e;
                let { className: i, playlist: n, likeIconSize: o = 'xxs' } = t,
                    { user: r, trailer: d } = (0, j.g)(),
                    _ = (0, k.P)(),
                    { sendLikeSearchFeedback: u } = (0, y.z)(),
                    x = (0, B.K)(n),
                    [m, v] = (0, s.useState)(!1),
                    p = (0, C.c)(async () => {
                        (m || n.isLiked || (v(!0), null == u || u()), await x());
                    }),
                    A = (0, L.F)(),
                    h = (0, C.c)((t) => {
                        if ((t.stopPropagation(), _())) return void t.preventDefault();
                        (d.openPlaylistTrailer(n.id), A(c.DomainObjectType.Playlist, n.id));
                    });
                return (0, a.jsxs)('div', {
                    className: (0, l.$)(D().root, D().controls, i, { [D().controls_disabled]: !n.isAvailable }),
                    children: [
                        n.isAvailable &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(O.WithOffline, {
                                        fallback: (0, a.jsx)(R.c, {
                                            size: 'xs',
                                            iconSize: o,
                                            className: (0, l.$)(D().item, D().likeIcon),
                                            isLiked: n.isLiked,
                                            onClick: p,
                                            disabled: !r.isAuthorized,
                                        }),
                                    }),
                                    (null == (e = n.trailer) ? void 0 : e.isAvailable) &&
                                        (0, a.jsx)(O.WithOffline, {
                                            fallback: (0, a.jsx)(z.k, {
                                                className: (0, l.$)(D().item, D().trailerIcon),
                                                iconSize: 'xs',
                                                variant: 'text',
                                                onClick: h,
                                                withRipple: !1,
                                            }),
                                        }),
                                ],
                            }),
                        (0, a.jsx)('div', {
                            className: (0, l.$)(D().item, D().item_buttonArrow),
                            children: (0, a.jsx)(b.t, { className: I().buttonArrow, variant: 'arrowRight', size: 'xs' }),
                        }),
                    ],
                });
            });
            var $ = i(75937),
                V = i.n($);
            let F = (0, n.PA)((t) => {
                let { className: e, playlist: i, pageId: n, coverClassName: E, playButtonIconSize: B, likeIconSize: L } = t,
                    R = (0, d.D)(),
                    { from: z } = (0, A.f)({ pageId: n }),
                    [O, w] = (0, s.useState)(!1),
                    D = (0, _.g)(),
                    $ = (0, S.r)(i),
                    F = i.title || '',
                    { formatMessage: H, formatNumber: K } = (0, o.A)(),
                    Y = (0, k.P)(),
                    { sendNavigateSearchFeedback: W, sendPlaySearchFeedback: q } = (0, y.z)(),
                    Z = (0, u.S)(),
                    {
                        paywall: { modal: X },
                    } = (0, j.g)(),
                    G = (0, h.N)(),
                    {
                        isPlaying: J,
                        isCurrent: Q,
                        togglePlay: tt,
                    } = (0, T.D)({ playContextParams: { contextData: { type: m.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: z }, loadContextMeta: !0 } }),
                    te = (0, N.Z)(i.url),
                    ti = (0, C.c)((t) => {
                        (null == W || W(), Z({ to: c.AppScreen.PlaylistScreen }), t.preventDefault(), te(t));
                    }),
                    ta = (0, C.c)(() => {
                        if (!Y()) {
                            if (G) return void X.open();
                            (O || J || (w(!0), null == q || q()), tt(), J || D());
                        }
                    }),
                    tl = (0, C.c)((t) => {
                        ((0, v.P)(t, I().ripple), ti(t));
                    }),
                    tn = (0, C.c)((t) => {
                        (t.stopPropagation(), ti(t));
                    }),
                    ts = (0, s.useCallback)(
                        (t) =>
                            (0, a.jsx)(P.q, {
                                isAvailable: i.isAvailable,
                                isDisliked: !1,
                                coverUri: i.coverUri,
                                title: F,
                                className: (0, l.$)(I().playButtonCell, E),
                                alt: H({ id: 'entity-names.playlist-name' }, { playlistName: F }),
                                radius: 'xs',
                                ...t,
                            }),
                        [i, F, E, H],
                    ),
                    to = null == ts ? void 0 : ts({ onPlayButtonClick: ta, isPlaying: J, isCurrent: Q, playButtonIconSize: B }),
                    tr = (0, s.useMemo)(
                        () =>
                            i.url && i.isAvailable
                                ? (0, a.jsx)(f.N, { className: (0, l.$)(I().text, I().titleLink), href: i.url, onClick: tn, children: F })
                                : (0, a.jsx)(p.t, { className: (0, l.$)(I().text, I().titleText), size: 'm', variant: 'div', type: 'text', children: F }),
                        [tn, i.isAvailable, i.url, F],
                    ),
                    tc = (0, s.useMemo)(() => {
                        if (void 0 === i.actualLikesCount || void 0 === i.tracksCount) return;
                        let t = (0, a.jsx)(p.t, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' }),
                            e = i.isLiked ? 'likedVariant' : 'likeVariant',
                            l = ''.concat($, ' ').concat(H({ id: 'entity-names.tracks-count' }, { value: i.tracksCount }));
                        return (0, a.jsxs)('div', {
                            className: V().description,
                            'aria-label': l,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: V().likesCount,
                                    'aria-hidden': !0,
                                    children: [
                                        (0, a.jsx)(b.t, { className: V().icon, variant: e, size: 'xxs' }),
                                        (0, a.jsx)(p.t, { variant: 'span', size: 'm', weight: 'medium', children: K(i.actualLikesCount) }),
                                    ],
                                }),
                                (0, a.jsxs)('div', {
                                    className: V().tracksCount,
                                    'aria-hidden': !0,
                                    children: [
                                        t,
                                        (0, a.jsx)(p.t, {
                                            variant: 'span',
                                            size: 'm',
                                            weight: 'medium',
                                            children: (0, a.jsx)(r.A, { id: 'entity-names.tracks-count', values: { value: K(i.tracksCount) } }),
                                        }),
                                    ],
                                }),
                            ],
                        });
                    }, [H, K, $, i.actualLikesCount, i.isLiked, i.tracksCount]);
                return (0, a.jsxs)(g.C, {
                    ref: R,
                    className: (0, l.$)(I().root, { [I().root_disabled]: !i.isAvailable }, e),
                    'aria-label': i.title || H({ id: 'entity-names.playlist' }),
                    onClick: tl,
                    'data-test-id': x.Kq.playlist.HORIZONTAL_PLAYLIST_CARD,
                    children: [to, (0, a.jsx)(M.r, { isDisabled: !i.isAvailable, title: tr, description: tc }), (0, a.jsx)(U, { playlist: i, likeIconSize: L })],
                });
            });
        },
        18896: (t, e, i) => {
            'use strict';
            i.d(e, { w: () => w });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(50987),
                o = i(74648),
                r = i(17392),
                c = i(18755),
                d = i(65840),
                _ = i(25005),
                u = i(14902),
                x = i(19696),
                m = i(42551),
                C = i(81038),
                v = i(24767),
                b = i(29595),
                p = i(74965),
                k = i(4370),
                A = i(78940),
                h = i(72288),
                N = i(27506),
                y = i(66943),
                T = i(59378),
                j = i(56475),
                E = i(40753),
                I = i(53548),
                M = i(89916),
                g = i(80989),
                f = i(51966),
                P = i(80822),
                S = i(46640),
                B = i(40887),
                L = i(16112),
                R = i(89718),
                z = i(59265),
                O = i.n(z);
            let w = (0, n.PA)((t) => {
                let { vibe: e, context: i, className: n, renderContextButton: z } = t,
                    {
                        collection: { vibeRooms: w },
                        settings: { isMobile: D },
                        user: U,
                    } = (0, h.g)(),
                    { formatMessage: $ } = (0, s.A)(),
                    { notify: V } = (0, p.l)(),
                    F = (0, A.Z)(k.Z.collectionVibeRooms.href),
                    { state: H, toggleTrue: K, toggleFalse: Y } = (0, _.e)(!1),
                    {
                        room: W,
                        name: q,
                        isLoading: Z,
                        resolveRoom: X,
                        clearRoom: G,
                    } = ((t) => {
                        var e;
                        let { seeds: i, name: a } = t,
                            l = (0, h.g)(),
                            { multivibe: n } = l,
                            [s, o] = (0, I.useState)(),
                            [r, d] = (0, I.useState)(!1),
                            _ = (0, I.useRef)(void 0),
                            u = (0, g.f)(i),
                            x = n.contextMenuRooms.get(u);
                        (0, I.useEffect)(
                            () => () => {
                                _.current = void 0;
                            },
                            [],
                        );
                        let m = (0, c.c)(async () => {
                                var t;
                                if ((null == (t = _.current) ? void 0 : t.seedsId) === u) return N.F.OK;
                                let e = { seedsId: u };
                                ((_.current = e), d(!0));
                                let { waveResource: s, modelActionsLogger: r } = (0, E._$)(l);
                                try {
                                    let t = await s.resolveRoomBySeeds({ seeds: [...i] });
                                    if (_.current !== e) return N.F.OK;
                                    if (!(0, f.a)(t)) return (o(u), N.F.ERROR);
                                    return (n.setContextMenuRoom(u, t.id, a), o(void 0), N.F.OK);
                                } catch (t) {
                                    if (_.current !== e) return N.F.OK;
                                    if ((o(u), t instanceof M.GX && t.statusCode === M.X1.NOT_FOUND)) return (n.removeContextMenuRoom(u), N.F.OK);
                                    return (r.error(t), N.F.ERROR);
                                } finally {
                                    _.current === e && ((_.current = void 0), d(!1));
                                }
                            }),
                            C = (0, c.c)(() => {
                                n.removeContextMenuRoom(u);
                            });
                        return {
                            room: s === u ? void 0 : x,
                            name: (null == x ? void 0 : x.isRenamed) && null != (e = x.name) ? e : a,
                            isLoading: r,
                            resolveRoom: m,
                            clearRoom: C,
                        };
                    })({ seeds: e.seeds, name: null != i ? i : e.title }),
                    { editVibeRoom: J, isPending: Q } = (0, j.h)(W),
                    {
                        handlePinClick: tt,
                        handleExitClick: te,
                        isExitPending: ti,
                    } = ((t) => {
                        let { room: e, vibe: i, onRoomSuccessExit: a } = t,
                            l = (0, L.A)(i, null == e ? void 0 : e.name),
                            { exitVibeRoom: n, isPending: s } = (0, B.J)({ room: e, onRoomSuccessExit: a }),
                            o = (0, S.D)();
                        return {
                            handleExitClick: (0, c.c)(async () => {
                                (o({ actionType: P.ActionType.Remove, userInteractionType: P.UserInteractionType.Tap }), await n());
                            }),
                            handlePinClick: (0, c.c)(async () => {
                                (o({ actionType: P.ActionType.Pin, userInteractionType: P.UserInteractionType.Tap }), await l());
                            }),
                            isExitPending: s,
                        };
                    })({
                        room: W,
                        vibe: e,
                        onRoomSuccessExit: (0, c.c)((t) => {
                            (w.deleteRoomFromItems(t), G());
                        }),
                    }),
                    ta = (0, c.c)(async (t) => {
                        t &&
                            U.isAuthorized &&
                            !Q &&
                            !ti &&
                            (await X()) === N.F.ERROR &&
                            V((0, a.jsx)(y.h, { error: $({ id: 'error-messages.error-during-action' }) }), { containerId: b.u.ERROR });
                    }),
                    tl = (0, c.c)(() => {
                        ta(!0);
                    }),
                    tn = (0, c.c)((t) => {
                        t.stopPropagation();
                    }),
                    ts = (0, c.c)(async (t) => {
                        Q || (await J(t), Y());
                    }),
                    to = (0, d.L)(() =>
                        H && W && !D
                            ? (0, a.jsx)(T.A, {
                                  text: W.name,
                                  className: O().renameInput,
                                  onChangeFinish: ts,
                                  readOnly: Q,
                                  maxTextLength: 200,
                                  minTextLength: 1,
                                  placeholder: $({ id: 'vibe-actions.enter-title' }),
                                  'aria-label': $({ id: 'interface-actions.rename' }),
                                  shouldFinishOnKeyPress: !0,
                                  'data-test-id': r.OA.vibe.VIBE_ROOM_RENAME_INPUT,
                              })
                            : null,
                    ),
                    tr = (0, d.L)(() =>
                        Z
                            ? (0, a.jsx)('div', {
                                  className: O().loader,
                                  'data-test-id': r.Kq.multivibe.MULTIVIBE_CONTEXT_MENU_LOADER,
                                  children: (0, a.jsx)(C.y, { size: 'xs' }),
                              })
                            : W
                              ? (0, a.jsx)(R.J, { vibe: e, className: n, onRenameClick: K, onPinClick: tt, onExitClick: te, isExitPending: ti, isRenamePending: Q })
                              : null,
                    ),
                    tc = (0, a.jsxs)(a.Fragment, {
                        children: [
                            tr,
                            W && !Z && (0, a.jsx)(u.t, { className: O().divider }),
                            (0, a.jsx)(m.Dr, {
                                className: n,
                                icon: (0, a.jsx)(x.t, { variant: 'twoUsers', size: 'xxs' }),
                                onClick: F,
                                'data-test-id': r.Kq.multivibe.MULTIVIBE_GO_TO_COLLECTION_BUTTON,
                                children: (0, a.jsxs)('span', {
                                    className: O().collection,
                                    children: [
                                        (0, a.jsx)(o.A, { id: 'interface-actions.show-all' }),
                                        (0, a.jsx)(v.t, {
                                            variant: 'span',
                                            type: 'controls',
                                            size: 'xs',
                                            className: O().description,
                                            children: (0, a.jsx)(o.A, { id: 'page.vibe-rooms' }),
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    });
                if (z) return z({ context: q, contextControl: to, onOpenChange: ta, children: tc });
                let td = $({ id: 'interface-actions.context-menu' });
                return (0, a.jsxs)('div', {
                    className: (0, l.$)(O().controls, { [O().controls_renaming]: !!to }),
                    onClick: tn,
                    onDoubleClick: tn,
                    onKeyDown: tn,
                    children: [
                        to,
                        (0, a.jsx)(m.W1, {
                            className: O().contextMenuButton,
                            wrapperClassName: (0, l.$)({ [O().contextMenu_hidden]: !!to }),
                            menuClassName: D ? void 0 : O().contextMenu,
                            isMobile: D,
                            size: 'xs',
                            variant: 'text',
                            icon: (0, a.jsx)(x.t, { variant: 'more', size: 'xs' }),
                            ariaLabel: q ? ''.concat(q, ': ').concat(td) : td,
                            onShow: tl,
                            returnFocus: !to,
                            'data-test-id': r.OA.vibe.HORIZONTAL_VIBE_CONTEXT_MENU_BUTTON,
                            children: tc,
                        }),
                    ],
                });
            });
        },
        27639: (t, e, i) => {
            'use strict';
            i.d(e, { c: () => U });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(50987),
                r = i(80822),
                c = i(84807),
                d = i(52104),
                _ = i(7600),
                u = i(17392),
                x = i(18593),
                m = i(18755),
                C = i(70471),
                v = i(24767),
                b = i(91959),
                p = i(5407),
                k = i(84384),
                A = i(4795),
                h = i(78940),
                N = i(55693),
                y = i(39079),
                T = i(72288),
                j = i(62270),
                E = i.n(j),
                I = i(76816),
                M = i(8990),
                g = i(91292),
                f = i(39267),
                P = i(19696),
                S = i(64207),
                B = i(57934),
                L = i(49738),
                R = i(56446),
                z = i(64546),
                O = i(34406),
                w = i.n(O);
            let D = (0, n.PA)((t) => {
                    var e;
                    let { className: i, artist: n, likeIconSize: o = 'xxs' } = t,
                        { user: c, trailer: d } = (0, T.g)(),
                        _ = (0, p.P)(),
                        { sendLikeSearchFeedback: u } = (0, N.z)(),
                        x = (0, S.K)(n),
                        [C, v] = (0, s.useState)(!1),
                        b = (0, m.c)(async () => {
                            (C || n.isLiked || (v(!0), null == u || u()), await x());
                        }),
                        k = (0, B.F)(),
                        A = (0, m.c)((t) => {
                            if ((t.stopPropagation(), _())) return void t.preventDefault();
                            (d.openArtistTrailer(n.id), k(r.DomainObjectType.Artist, n.id));
                        });
                    return (0, a.jsxs)('div', {
                        className: (0, l.$)(w().root, w().controls, i, { [w().controls_disabled]: !n.isAvailable }),
                        children: [
                            n.isAvailable &&
                                (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(z.WithOffline, {
                                            fallback: (0, a.jsx)(L.c, {
                                                size: 'xs',
                                                iconSize: o,
                                                className: (0, l.$)(w().item, w().likeIcon),
                                                isLiked: n.isLiked,
                                                onClick: b,
                                                disabled: !c.isAuthorized,
                                            }),
                                        }),
                                        (null == (e = n.trailer) ? void 0 : e.isAvailable) &&
                                            (0, a.jsx)(z.WithOffline, {
                                                fallback: (0, a.jsx)(R.k, {
                                                    className: (0, l.$)(w().item, w().trailerIcon),
                                                    iconSize: 'xs',
                                                    variant: 'text',
                                                    onClick: A,
                                                    withRipple: !1,
                                                }),
                                            }),
                                    ],
                                }),
                            (0, a.jsx)('div', {
                                className: (0, l.$)(w().item, w().item_buttonArrow),
                                children: (0, a.jsx)(P.t, { className: E().buttonArrow, variant: 'arrowRight', size: 'xs' }),
                            }),
                        ],
                    });
                }),
                U = (0, n.PA)((t) => {
                    let { className: e, artist: i, pageId: n, description: j, coverClassName: P, playButtonIconSize: S, likeIconSize: B } = t,
                        { formatMessage: L } = (0, o.A)(),
                        R = (0, c.D)(),
                        { from: z } = (0, k.f)({ pageId: n }),
                        [O, w] = (0, s.useState)(!1),
                        U = (0, h.Z)(i.url),
                        $ = (0, d.g)(),
                        V = (0, p.P)(),
                        { sendNavigateSearchFeedback: F, sendPlaySearchFeedback: H } = (0, N.z)(),
                        K = (0, _.S)(),
                        {
                            paywall: { modal: Y },
                        } = (0, T.g)(),
                        W = (0, A.N)(),
                        {
                            isPlaying: q,
                            isCurrent: Z,
                            togglePlay: X,
                        } = (0, y.D)({ playContextParams: { contextData: { type: x.K.Artist, meta: { id: Number(i.id) }, from: z }, loadContextMeta: !0 } }),
                        G = (0, b.S)({ artist: i, callback: U }),
                        J = (0, b.S)({ artist: i, callback: X }),
                        Q = (0, m.c)((t) => {
                            (null == F || F(), K({ to: r.AppScreen.ArtistScreen }), G(t));
                        }),
                        tt = (0, m.c)(() => {
                            if (!V()) {
                                if (W) return void Y.open();
                                (O || q || (w(!0), null == H || H()), J(), q || $());
                            }
                        }),
                        te = (0, m.c)((t) => {
                            ((0, C.P)(t, E().ripple), Q(t));
                        }),
                        ti = (0, m.c)((t) => {
                            (t.stopPropagation(), Q(t));
                        }),
                        ta = (0, s.useCallback)(
                            (t) =>
                                (0, a.jsx)(f.q, {
                                    isAvailable: i.isAvailable,
                                    isDisliked: !1,
                                    coverUri: i.coverUri,
                                    title: i.name,
                                    className: (0, l.$)(E().playButtonCell, P),
                                    radius: 'round',
                                    alt: L({ id: 'entity-names.artist-name' }, { artistName: i.name }),
                                    ...t,
                                }),
                            [i, P, L],
                        ),
                        tl = null == ta ? void 0 : ta({ onPlayButtonClick: tt, isPlaying: q, isCurrent: Z, playButtonIconSize: S }),
                        tn = (0, s.useMemo)(
                            () =>
                                i.url && i.isAvailable
                                    ? (0, a.jsx)(g.N, {
                                          className: (0, l.$)(E().text, E().titleLink),
                                          href: i.url,
                                          onClick: ti,
                                          'data-test-id': u.Kq.artist.SEARCH_ARTIST_CARD_TITLE_LINK,
                                          children: i.name,
                                      })
                                    : (0, a.jsx)(v.t, { className: (0, l.$)(E().text, E().titleText), size: 'm', variant: 'div', type: 'text', children: i.name }),
                            [i.isAvailable, i.name, i.url, ti],
                        );
                    return (0, a.jsxs)(M.C, {
                        ref: R,
                        className: (0, l.$)(E().root, { [E().root_disabled]: !i.isAvailable }, e),
                        'aria-label': i.name,
                        onClick: te,
                        'data-test-id': u.Kq.artist.HORIZONTAL_ARTIST_CARD,
                        children: [
                            tl,
                            (0, a.jsx)(I.r, {
                                isDisabled: !i.isAvailable,
                                isDisliked: !1,
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                title: tn,
                                description: j,
                            }),
                            (0, a.jsx)(D, { className: E().controlsBar, artist: i, likeIconSize: B }),
                        ],
                    });
                });
        },
        33932: (t) => {
            t.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'ControlsBar_root__hZQ_Z',
                item: 'ControlsBar_item__Y7iTC',
                item_buttonArrow: 'ControlsBar_item_buttonArrow__y_Ku0',
                controls: 'ControlsBar_controls__yRO8t',
                trailerIcon: 'ControlsBar_trailerIcon__areYT',
                controls_disabled: 'ControlsBar_controls_disabled___S7Rg',
                likeIcon: 'ControlsBar_likeIcon__eJvkI',
            };
        },
        34250: (t) => {
            t.exports = {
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
        34406: (t) => {
            t.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'ControlsBar_root__Cb_I5',
                item: 'ControlsBar_item__Bgdoc',
                item_buttonArrow: 'ControlsBar_item_buttonArrow__Hpg2f',
                controls: 'ControlsBar_controls__JCmC_',
                likeIcon: 'ControlsBar_likeIcon__LBoka',
                trailerIcon: 'ControlsBar_trailerIcon__W0fPg',
                controls_disabled: 'ControlsBar_controls_disabled__gLZiS',
            };
        },
        39631: (t, e, i) => {
            'use strict';
            i.d(e, { _: () => M });
            var a = i(88800),
                l = i(53548),
                n = i(18896),
                s = i(72288),
                o = i(97956),
                r = i(90420),
                c = i(84961),
                d = i(50987),
                _ = i(80822),
                u = i(31266),
                x = i(94394),
                m = i(17392),
                C = i(18755),
                v = i(71142),
                b = i(19696),
                p = i(42551),
                k = i(2147),
                A = i(21869),
                h = i(64284),
                N = i(49738),
                y = i(64546),
                T = i(70134),
                j = i(83559),
                E = i.n(j);
            let I = (0, c.PA)((t) => {
                    let { vibe: e } = t,
                        {
                            settings: { isMobile: i },
                        } = (0, s.g)(),
                        { formatMessage: l } = (0, d.A)(),
                        n = (0, k.K)(e, { showNotificationOnMobile: !0 }),
                        o = (0, C.c)((t) => {
                            t.stopPropagation();
                        });
                    return (0, a.jsx)('div', {
                        className: E().root,
                        onClick: o,
                        onDoubleClick: o,
                        onKeyDown: o,
                        children: (0, a.jsx)(v.h, {
                            className: E().controls,
                            bottomContainerClassName: E().bottom,
                            isVisible: !0,
                            likeControl: (0, a.jsx)(y.WithOffline, {
                                fallback: (0, a.jsx)('div', {
                                    className: E().like,
                                    children: (0, a.jsx)(N.c, { size: 'xs', iconSize: 'xxs', className: E().likeButton, isLiked: e.isLiked, onClick: n }),
                                }),
                            }),
                            menuControl: (0, a.jsx)('div', {
                                className: E().menu,
                                children: (0, a.jsx)(u.F, {
                                    blockId: h.U.VIBE_CONTEXT_MENU,
                                    blockType: h.U.VIBE_CONTEXT_MENU,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, a.jsx)(p.W1, {
                                        className: E().contextMenuButton,
                                        isMobile: i,
                                        menuClassName: i ? void 0 : E().contextMenu,
                                        variant: 'text',
                                        size: 'xs',
                                        icon: (0, a.jsx)(b.t, { variant: 'more', size: 'xs' }),
                                        ariaLabel: l({ id: 'interface-actions.context-menu' }),
                                        'data-test-id': m.OA.vibe.HORIZONTAL_VIBE_CONTEXT_MENU_BUTTON,
                                        children: (0, a.jsxs)(x.B, {
                                            objectType: _.DomainObjectType.Wave,
                                            objectId: e.seedsId,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: [
                                                (0, a.jsx)(y.WithOffline, { fallback: (0, a.jsx)(A.S, { vibe: e, onLikeClick: n }) }),
                                                (0, a.jsx)(T.u, { vibe: e }),
                                            ],
                                        }),
                                    }),
                                }),
                            }),
                        }),
                    });
                }),
                M = () => {
                    let {
                        experiments: t,
                        user: { isAuthorized: e },
                    } = (0, s.g)();
                    return (0, l.useCallback)(
                        (i) =>
                            t.checkExperiment(o.z.WebNextWaveLikesAndShares, 'on') && e && i
                                ? i.stationType === r.q7
                                    ? (0, a.jsx)(n.w, { vibe: i })
                                    : i.isLikeEnabled
                                      ? (0, a.jsx)(I, { vibe: i })
                                      : null
                                : null,
                        [t, e],
                    );
                };
        },
        46811: (t, e, i) => {
            'use strict';
            i.d(e, { M: () => V });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(80822),
                r = i(84807),
                c = i(52104),
                d = i(7600),
                _ = i(17392),
                u = i(18593),
                x = i(18755),
                m = i(65840),
                C = i(70471),
                v = i(24767),
                b = i(60757),
                p = i(29008),
                k = i(13946),
                A = i(5407),
                h = i(84384),
                N = i(4795),
                y = i(78940),
                T = i(55693),
                j = i(39079),
                E = i(72288),
                I = i(62270),
                M = i.n(I),
                g = i(76816),
                f = i(8990),
                P = i(91292),
                S = i(39267),
                B = i(19696),
                L = i(92966),
                R = i(57934),
                z = i(49738),
                O = i(56446),
                w = i(64546),
                D = i(33932),
                U = i.n(D);
            let $ = (0, n.PA)((t) => {
                    var e;
                    let { className: i, album: n, likeIconSize: r = 'xxs' } = t,
                        { user: c, trailer: d } = (0, E.g)(),
                        _ = (0, A.P)(),
                        { sendLikeSearchFeedback: u } = (0, T.z)(),
                        m = (0, L.K)(n),
                        [C, v] = (0, s.useState)(!1),
                        b = (0, x.c)(async () => {
                            (C || n.isLiked || (v(!0), null == u || u()), await m());
                        }),
                        p = (0, R.F)(),
                        k = (0, x.c)((t) => {
                            if ((t.stopPropagation(), _())) return void t.preventDefault();
                            (d.openAlbumTrailer(n.id), p(o.DomainObjectType.Album, String(n.id)));
                        });
                    return (0, a.jsxs)('div', {
                        className: (0, l.$)(U().root, U().controls, i, { [U().controls_disabled]: !n.isAvailable }),
                        children: [
                            n.isAvailable &&
                                (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(w.WithOffline, {
                                            fallback: (0, a.jsx)(z.c, {
                                                size: 'xs',
                                                iconSize: r,
                                                className: (0, l.$)(U().item, U().likeIcon),
                                                isLiked: n.isLiked,
                                                onClick: b,
                                                disabled: !c.isAuthorized,
                                            }),
                                        }),
                                        (null == (e = n.trailer) ? void 0 : e.isAvailable) &&
                                            (0, a.jsx)(w.WithOffline, {
                                                fallback: (0, a.jsx)(O.k, {
                                                    className: (0, l.$)(U().item, U().trailerIcon),
                                                    iconSize: 'xs',
                                                    variant: 'text',
                                                    onClick: k,
                                                    withRipple: !1,
                                                }),
                                            }),
                                    ],
                                }),
                            (0, a.jsx)('div', {
                                className: (0, l.$)(U().item, U().item_buttonArrow),
                                children: (0, a.jsx)(B.t, { className: M().buttonArrow, variant: 'arrowRight', size: 'xs' }),
                            }),
                        ],
                    });
                }),
                V = (0, n.PA)((t) => {
                    let {
                            className: e,
                            album: i,
                            playbackBlockId: n,
                            pageId: I,
                            coverClassName: B,
                            playButtonIconSize: L,
                            likeIconSize: R,
                            shouldShowReleaseYear: z,
                            description: O,
                        } = t,
                        w = (0, p.r)(i.type),
                        D = (0, r.D)(),
                        { from: U } = (0, h.f)({ pageId: I, blockId: n }),
                        [V, F] = (0, s.useState)(!1),
                        H = (0, c.g)(),
                        K = (0, y.Z)(i.url),
                        Y = (0, A.P)(),
                        { sendNavigateSearchFeedback: W, sendPlaySearchFeedback: q } = (0, T.z)(),
                        Z = (0, d.S)(),
                        {
                            paywall: { modal: X },
                        } = (0, E.g)(),
                        G = (0, N.N)(),
                        {
                            isPlaying: J,
                            isCurrent: Q,
                            togglePlay: tt,
                        } = (0, j.D)({ playContextParams: { contextData: { type: u.K.Album, meta: { id: i.id }, from: U }, loadContextMeta: !0 } }),
                        te = (0, b.c)({ album: i, callback: K }),
                        ti = (0, b.c)({ album: i, callback: tt }),
                        ta = (0, x.c)((t) => {
                            (null == W || W(), Z({ to: o.AppScreen.AlbumScreen }), te(t));
                        }),
                        tl = (0, x.c)(() => {
                            if (!Y()) {
                                if (G) return void X.open();
                                (V || J || (F(!0), null == q || q()), ti(), J || H());
                            }
                        }),
                        tn = (0, x.c)((t) => {
                            ((0, C.P)(t, M().ripple), ta(t));
                        }),
                        ts = (0, x.c)((t) => {
                            (t.stopPropagation(), ta(t));
                        }),
                        to = i.isAvailable && !i.isCoverRestrictedByContentSettings,
                        tr = (0, s.useCallback)(
                            (t) =>
                                (0, a.jsx)(S.q, {
                                    isAvailable: i.isAvailable,
                                    isCoverAvailable: to,
                                    isDisliked: !1,
                                    coverUri: i.coverUri,
                                    title: i.title,
                                    className: (0, l.$)(M().playButtonCell, B),
                                    alt: ''.concat(w, ' ').concat(i.title),
                                    radius: 'xs',
                                    ...t,
                                }),
                            [i.coverUri, i.isAvailable, i.title, B, w, to],
                        ),
                        tc = null == tr ? void 0 : tr({ onPlayButtonClick: tl, isPlaying: J, isCurrent: Q, playButtonIconSize: L }),
                        td = (0, s.useMemo)(
                            () =>
                                i.url && i.isAvailable
                                    ? (0, a.jsx)(P.N, { className: (0, l.$)(M().text, M().titleLink), href: i.url, onClick: ts, children: i.title })
                                    : (0, a.jsx)(v.t, { className: (0, l.$)(M().text, M().titleText), size: 'm', variant: 'div', type: 'text', children: i.title }),
                            [i.isAvailable, i.title, i.url, ts],
                        ),
                        t_ = (0, s.useCallback)(
                            (t, e) => {
                                var l;
                                return (null == (l = i.artists) ? void 0 : l.length)
                                    ? (0, a.jsx)(k.i, { linkClassName: t, captionClassName: e, artists: i.artists, lineClamp: 1, withLink: i.isAvailable })
                                    : null;
                            },
                            [i.artists, i.isAvailable],
                        ),
                        tu = (0, m.L)(() => [i.artistNames, i.title, i.version].filter(Boolean).join(' '));
                    return (0, a.jsxs)(f.C, {
                        ref: D,
                        className: (0, l.$)(M().root, { [M().root_disabled]: !i.isAvailable }, e),
                        'aria-label': tu,
                        onClick: tn,
                        'data-test-id': _.Kq.album.HORIZONTAL_ALBUM_CARD,
                        children: [
                            tc,
                            (0, a.jsx)(g.r, {
                                isDisabled: !i.isAvailable,
                                version: i.version,
                                title: td,
                                artistsComponent: t_,
                                getDescriptionTexts: i.getDescriptionTexts,
                                explicitMarkVariant: i.explicitDisclaimer,
                                likesCount: i.isNonMusic ? i.actualLikesCount : void 0,
                                isLiked: i.isNonMusic ? i.isLiked : void 0,
                                releaseYear: i.isNonMusic && z ? i.year : void 0,
                                description: O,
                            }),
                            (0, a.jsx)($, { className: M().controlsBar, album: i, likeIconSize: R }),
                        ],
                    });
                });
        },
        51966: (t, e, i) => {
            'use strict';
            i.d(e, { a: () => a });
            let a = (t) => 'object' == typeof t && null !== t && 'id' in t && 'owner' in t && 'members' in t && 'status' in t;
        },
        58378: (t, e, i) => {
            'use strict';
            i.d(e, { c: () => f });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(84807),
                r = i(52104),
                c = i(17392),
                d = i(18593),
                _ = i(59758),
                u = i(80629),
                x = i(18755),
                m = i(70471),
                C = i(5407),
                v = i(84384),
                b = i(9618),
                p = i(4795),
                k = i(55693),
                A = i(39079),
                h = i(72288),
                N = i(62270),
                y = i.n(N),
                T = i(8990),
                j = i(39267),
                E = i(95993),
                I = i(73805),
                M = i(48215),
                g = i(15232);
            let f = (0, n.PA)((t) => {
                var e;
                let { className: i, track: n, pageId: N, playContextParams: f } = t,
                    { shouldShowBuySubscriptionModal: P, showBuySubscriptionModal: S } = (0, b.q)(),
                    B = (0, o.D)(),
                    {
                        track: L,
                        settings: { isMobile: R },
                        paywall: { modal: z },
                    } = (0, h.g)(),
                    O = (0, p.N)(),
                    { from: w } = (0, v.f)({ pageId: N }),
                    D = (0, r.g)(),
                    U = {
                        contextData: { type: d.K.Various, meta: { id: n.entityId }, from: w, overrideContextType: _.b.Search },
                        queueParams: { index: 0, entityId: n.id },
                        loadContextMeta: !0,
                    },
                    $ = null != f ? f : U,
                    { isPlaying: V, isCurrent: F, togglePlay: H, restartPlay: K } = (0, A.D)({ playContextParams: $, entityId: n.entityId }),
                    Y = (0, C.P)(),
                    W = (0, E.w)({ track: n, callback: H, isCurrent: F }),
                    q = (0, s.useCallback)(() => {
                        L.open({ trackId: n.id, albumId: n.albumId });
                    }, [L, n.id, n.albumId]),
                    Z = (0, E.w)({ track: n, callback: q }),
                    { sendPlaySearchFeedback: X } = (0, k.z)(),
                    [G, J] = (0, s.useState)(!1),
                    Q = (0, x.c)(() => {
                        if (!Y()) {
                            if (P) return void S();
                            if (O) return void z.open();
                            (G || V || (J(!0), null == X || X()), W(), V || D());
                        }
                    }),
                    tt = (0, x.c)(() => {
                        if (V) return void K();
                        Q();
                    }),
                    te = (0, x.c)((t) => {
                        if (!n.isAvailable && !n.hasModalAccess) {
                            (P && n.isAvailableOnlyForPlus && S(), O && n.isAvailableOnlyForPlus && z.open());
                            return;
                        }
                        if (P) return void S();
                        let e = !R && (2 === t.detail || (1 === t.detail && n.hasTrackLink));
                        return O && !e
                            ? void z.open()
                            : ((0, m.P)(t, y().ripple), R)
                              ? void Q()
                              : 2 === t.detail
                                ? void tt()
                                : void (1 === t.detail && n.hasTrackLink && (Z(), O && z.open()));
                    }),
                    ti = (0, s.useCallback)(
                        (t) =>
                            (0, a.jsx)(j.q, {
                                hasContentRestrictionModalAccess: n.isAvailable && n.isRestrictedByContentSettings,
                                isAvailable: n.isAvailableForInteraction,
                                isDisliked: n.isDisliked,
                                coverUri: n.coverUri,
                                title: n.title,
                                className: y().playButtonCell,
                                radius: 'xs',
                                ...t,
                            }),
                        [n],
                    ),
                    ta = null == ti ? void 0 : ti({ onPlayButtonClick: Q, isPlaying: V, isCurrent: F });
                return (0, a.jsxs)(T.C, {
                    ref: B,
                    className: (0, l.$)(y().root, i),
                    'aria-label': ''
                        .concat(n.artistsNames, ' ')
                        .concat(n.title, ' ')
                        .concat(null != (e = n.version) ? e : ''),
                    onClick: te,
                    'data-test-id': c.Kq.track.SEARCH_TRACK_CARD,
                    children: [
                        ta,
                        n.type === u.S.PODCAST
                            ? (0, a.jsx)(M.w, { track: n, playContextParams: $, withPodcastName: !0, withListeningProgress: !0, withAlbumTitleLink: !R })
                            : (0, a.jsx)(g.j, { withArtistLink: !R, track: n }),
                        (0, a.jsx)(I.Q, { className: y().controlsBarCell, track: n }),
                    ],
                });
            });
        },
        59265: (t) => {
            t.exports = {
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
        59758: (t, e, i) => {
            'use strict';
            var a;
            (i.d(e, { b: () => a }),
                (function (t) {
                    ((t.Album = 'album'), (t.Artist = 'artist'), (t.Playlist = 'playlist'), (t.Radio = 'fm_radio'), (t.Other = 'other'), (t.Search = 'search'));
                })(a || (a = {})));
        },
        62270: (t) => {
            t.exports = {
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
        67665: (t, e, i) => {
            'use strict';
            i.d(e, { H: () => f });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(84807),
                r = i(21646),
                c = i(52104),
                d = i(17392),
                _ = i(18755),
                u = i(70471),
                x = i(24767),
                m = i(5407),
                C = i(55693),
                v = i(47964),
                b = i(72288),
                p = i(52726),
                k = i(62270),
                A = i.n(k),
                h = i(76816),
                N = i(8990),
                y = i(16704),
                T = i(39267),
                j = i(91198),
                E = i(45347),
                I = i(55211),
                M = i(83307),
                g = i.n(M);
            let f = (0, n.PA)((t) => {
                let { className: e, vibe: i, cover: n, coverClassName: k, playButtonIconSize: M, description: f, agentVariant: P, controls: S } = t,
                    B = (0, o.D)(),
                    { screen: L } = (0, r.j)(),
                    R = null == L ? void 0 : L.pageIdForFrom,
                    [z, O] = (0, s.useState)(!1),
                    { block: w } = (0, r.j)(),
                    D = null == w ? void 0 : w.blockIdForFrom,
                    { freeAccess: U } = (0, b.g)(),
                    { sendPlaySearchFeedback: $ } = (0, C.z)(),
                    V = (0, c.g)(),
                    [F, H] = (0, s.useState)(!1),
                    K = (0, m.P)(),
                    { isPlaying: Y, togglePlay: W, isCurrent: q } = (0, v.B)({ seeds: i.seeds, pageIdForFrom: R, blockIdForFrom: D }),
                    Z = (0, _.c)(() => {
                        if (!K()) {
                            if (U.isSearchVibeStartRestricted) return void H(!0);
                            (z || Y || (O(!0), null == $ || $()), W(), Y || V());
                        }
                    }),
                    X = (0, _.c)(() => {
                        Y || Z();
                    }),
                    G = (0, _.c)((t) => {
                        2 === t.detail ? X() : (0, u.P)(t, A().ripple);
                    }),
                    J = (0, s.useCallback)(() => {
                        if (i.shouldShowAgent && i.agent && P)
                            switch (P) {
                                case j.h.LARGE:
                                    return (0, a.jsxs)('div', {
                                        className: (0, l.$)(g().root, A().playButtonCell, k),
                                        children: [
                                            (0, a.jsx)(E.s, { agent: i.agent, isPlaying: Y }),
                                            (0, a.jsx)(y.D, {
                                                variant: 'filled',
                                                className: g().playButton,
                                                iconClassName: g().playButtonIcon,
                                                isPlaying: Y,
                                                onClick: Z,
                                                iconSize: 'm',
                                            }),
                                        ],
                                    });
                                case j.h.SMALL:
                                    return (0, a.jsx)(I.n, {
                                        agent: i.agent,
                                        isPlaying: Y,
                                        isCurrent: q,
                                        onPlayButtonClick: Z,
                                        alt: ''.concat(f, ' ').concat(i.title),
                                        className: (0, l.$)(A().playButtonCell, k),
                                    });
                            }
                        return (0, a.jsx)(T.q, {
                            isAvailable: !0,
                            coverUri: null == n ? void 0 : n.uri,
                            title: i.title,
                            className: (0, l.$)(A().playButtonCell, k),
                            entityCoverStyle: { backgroundColor: null == n ? void 0 : n.color },
                            radius: 'round',
                            onPlayButtonClick: Z,
                            isPlaying: Y,
                            isCurrent: q,
                            playButtonIconSize: M,
                            alt: ''.concat(f, ' ').concat(i.title),
                        });
                    }, [P, null == n ? void 0 : n.color, null == n ? void 0 : n.uri, k, f, Z, q, Y, M, i.agent, i.shouldShowAgent, i.title]);
                return (0, a.jsxs)(N.C, {
                    ref: B,
                    className: (0, l.$)(A().root, e),
                    'aria-label': i.title,
                    onClick: G,
                    'data-test-id': d.OA.vibe.SEARCH_VIBE_CARD,
                    children: [
                        (0, a.jsx)(p.S, {
                            isOpened: F,
                            onOpenChange: H,
                            isEnabled: U.isSearchVibeStartRestricted,
                            placement: 'bottom',
                            textVariant: 'vibe',
                            vibeTextVariant: i.stationType,
                            renderChildren: J,
                        }),
                        (0, a.jsx)(h.r, {
                            title: (0, a.jsx)(x.t, { className: (0, l.$)(A().text, A().titleText), size: 'm', variant: 'div', type: 'text', children: i.title }),
                            description: f,
                        }),
                        S,
                    ],
                });
            });
        },
        75937: (t) => {
            t.exports = {
                description: 'HorizontalPlaylistCard_description__KYHZF',
                likesCount: 'HorizontalPlaylistCard_likesCount__rgUhr',
                tracksCount: 'HorizontalPlaylistCard_tracksCount__ZdjzM',
                icon: 'HorizontalPlaylistCard_icon__LHymu',
            };
        },
        76816: (t, e, i) => {
            'use strict';
            i.d(e, { r: () => x });
            var a = i(88800),
                l = i(65724),
                n = i(50987),
                s = i(17392),
                o = i(65840),
                r = i(19696),
                c = i(24767),
                d = i(90224),
                _ = i(34250),
                u = i.n(_);
            let x = (t) => {
                let {
                        isDisliked: e,
                        isDisabled: i,
                        description: _,
                        getDescriptionTexts: x,
                        explicitMarkVariant: m,
                        className: C,
                        version: v,
                        title: b,
                        artistsComponent: p,
                        likesCount: k,
                        isLiked: A,
                        releaseYear: h,
                        titleLineClamp: N = 1,
                    } = t,
                    { formatMessage: y, formatNumber: T } = (0, n.A)(),
                    j = (0, o.L)(() => {
                        let t = null == p ? void 0 : p((0, l.$)(u().text, u().artistLink), (0, l.$)(u().text, u().artistCaption));
                        if (!t && !k) return;
                        let e = (0, a.jsx)(c.t, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                        return (0, a.jsxs)('div', {
                            className: u().subtitle,
                            'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_SUBTITLE,
                            children: [
                                'number' == typeof k &&
                                    k > 0 &&
                                    (0, a.jsxs)('div', {
                                        className: u().likesCount,
                                        'aria-label': y({ id: 'entity-names.likes-counter' }, { counter: k }),
                                        'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT,
                                        children: [
                                            (0, a.jsx)(r.t, {
                                                className: u().icon,
                                                variant: A ? 'likedVariant' : 'likeVariant',
                                                size: 'xxs',
                                                'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_ICON,
                                            }),
                                            (0, a.jsx)(c.t, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                'aria-hidden': !0,
                                                'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_TEXT,
                                                children: T(k),
                                            }),
                                        ],
                                    }),
                                !!k && t && e,
                                t,
                                !!h && t && e,
                                (0, a.jsx)(c.t, { variant: 'span', size: 'm', weight: 'medium', children: h }),
                            ],
                        });
                    });
                return (0, a.jsxs)('div', {
                    className: (0, l.$)(u().root, { [u().root_disabled]: i, [u().root_disliked]: e }, C),
                    'data-test-id': s.S7.ENTITY_CARD_ENTITY_META,
                    children: [
                        (0, a.jsxs)('div', {
                            className: u().titleContainer,
                            children: [
                                (0, a.jsxs)(c.t, {
                                    className: (0, l.$)(u().text, u().title, { [u().title_withVersion]: v }),
                                    size: 'm',
                                    variant: 'div',
                                    lineClamp: N,
                                    type: 'text',
                                    'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_TITLE,
                                    children: [
                                        b,
                                        v &&
                                            (0, a.jsx)(c.t, {
                                                className: (0, l.$)(u().text, u().version),
                                                size: 'm',
                                                variant: 'div',
                                                type: 'text',
                                                'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_VERSION,
                                                children: ' '.concat(v),
                                            }),
                                    ],
                                }),
                                m && (0, a.jsx)(d.N, { className: u().explicitMark, getDescriptionTexts: x, variant: m }),
                            ],
                        }),
                        _ &&
                            (0, a.jsx)(c.t, {
                                className: (0, l.$)(u().text, u().description),
                                variant: 'span',
                                size: 'm',
                                weight: 'medium',
                                lineClamp: 1,
                                'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_DESCRIPTION,
                                children: _,
                            }),
                        j,
                    ],
                });
            };
        },
        83307: (t) => {
            t.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'SearchVibeCard_root__9otOP',
                playButton: 'SearchVibeCard_playButton__ZNWNz',
                playButtonIcon: 'SearchVibeCard_playButtonIcon__GJrNv',
            };
        },
        83559: (t) => {
            t.exports = {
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
        91198: (t, e, i) => {
            'use strict';
            i.d(e, { h: () => a });
            var a = (function (t) {
                return ((t.SMALL = 'small'), (t.LARGE = 'large'), t);
            })({});
        },
        94628: (t) => {
            t.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'ControlsBar_root__mf9o_',
                item: 'ControlsBar_item__4YJMp',
                item_buttonArrow: 'ControlsBar_item_buttonArrow__9hTqa',
                controls: 'ControlsBar_controls__DcFpX',
                likeIcon: 'ControlsBar_likeIcon__g8y02',
                trailerIcon: 'ControlsBar_trailerIcon__iH6eY',
                controls_disabled: 'ControlsBar_controls_disabled___hlf6',
            };
        },
    },
]);

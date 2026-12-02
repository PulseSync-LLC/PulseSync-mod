(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1401],
    {
        4196: (t, e, i) => {
            'use strict';
            i.d(e, { v: () => V });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(50987),
                r = i(74648),
                c = i(7356),
                d = i(45149),
                _ = i(4638),
                u = i(67618),
                x = i(17392),
                m = i(18593),
                C = i(29993),
                v = i(52073),
                b = i(52300),
                p = i(29504),
                k = i(5407),
                h = i(84384),
                A = i(4795),
                N = i(78940),
                y = i(55693),
                T = i(39079),
                j = i(72288),
                I = i(62270),
                E = i.n(I),
                M = i(76816),
                g = i(8990),
                L = i(91292),
                f = i(39267),
                P = i(47513),
                S = i(85902),
                B = i(57934),
                z = i(49738),
                R = i(56446),
                O = i(64546),
                w = i(94628),
                D = i.n(w);
            let H = (0, n.PA)((t) => {
                var e;
                let { className: i, playlist: n, likeIconSize: o = 'xxs' } = t,
                    { user: r, trailer: d } = (0, j.g)(),
                    _ = (0, k.P)(),
                    { sendLikeSearchFeedback: u } = (0, y.z)(),
                    x = (0, S.K)(n),
                    [m, v] = (0, s.useState)(!1),
                    p = (0, C.c)(async () => {
                        (m || n.isLiked || (v(!0), null == u || u()), await x());
                    }),
                    h = (0, B.F)(),
                    A = (0, C.c)((t) => {
                        if ((t.stopPropagation(), _())) return void t.preventDefault();
                        (d.openPlaylistTrailer(n.id), h(c.DomainObjectType.Playlist, n.id));
                    });
                return (0, a.jsxs)('div', {
                    className: (0, l.$)(D().root, D().controls, i, { [D().controls_disabled]: !n.isAvailable }),
                    children: [
                        n.isAvailable &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(O.WithOffline, {
                                        fallback: (0, a.jsx)(z.c, {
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
                                            fallback: (0, a.jsx)(R.k, {
                                                className: (0, l.$)(D().item, D().trailerIcon),
                                                iconSize: 'xs',
                                                variant: 'text',
                                                onClick: A,
                                                withRipple: !1,
                                            }),
                                        }),
                                ],
                            }),
                        (0, a.jsx)('div', {
                            className: (0, l.$)(D().item, D().item_buttonArrow),
                            children: (0, a.jsx)(b.I, { className: E().buttonArrow, variant: 'arrowRight', size: 'xs' }),
                        }),
                    ],
                });
            });
            var U = i(75937),
                $ = i.n(U);
            let V = (0, n.PA)((t) => {
                let { className: e, playlist: i, pageId: n, coverClassName: I, playButtonIconSize: S, likeIconSize: B } = t,
                    z = (0, d.D)(),
                    { from: R } = (0, h.f)({ pageId: n }),
                    [O, w] = (0, s.useState)(!1),
                    D = (0, _.g)(),
                    U = (0, P.r)(i),
                    V = i.title || '',
                    { formatMessage: Y, formatNumber: K } = (0, o.A)(),
                    F = (0, k.P)(),
                    { sendNavigateSearchFeedback: W, sendPlaySearchFeedback: q } = (0, y.z)(),
                    Z = (0, u.S)(),
                    {
                        paywall: { modal: X },
                    } = (0, j.g)(),
                    G = (0, A.N)(),
                    {
                        isPlaying: J,
                        isCurrent: Q,
                        togglePlay: tt,
                    } = (0, T.D)({ playContextParams: { contextData: { type: m.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: R }, loadContextMeta: !0 } }),
                    te = (0, N.Z)(i.url),
                    ti = (0, C.c)((t) => {
                        (null == W || W(), Z({ to: c.AppScreen.PlaylistScreen }), t.preventDefault(), te(t));
                    }),
                    ta = (0, C.c)(() => {
                        if (!F()) {
                            if (G) return void X.open();
                            (O || J || (w(!0), null == q || q()), tt(), J || D());
                        }
                    }),
                    tl = (0, C.c)((t) => {
                        ((0, v.P)(t, E().ripple), ti(t));
                    }),
                    tn = (0, C.c)((t) => {
                        (t.stopPropagation(), ti(t));
                    }),
                    ts = (0, s.useCallback)(
                        (t) =>
                            (0, a.jsx)(f.q, {
                                isAvailable: i.isAvailable,
                                isDisliked: !1,
                                coverUri: i.coverUri,
                                title: V,
                                className: (0, l.$)(E().playButtonCell, I),
                                alt: Y({ id: 'entity-names.playlist-name' }, { playlistName: V }),
                                radius: 'xs',
                                ...t,
                            }),
                        [i, V, I, Y],
                    ),
                    to = null == ts ? void 0 : ts({ onPlayButtonClick: ta, isPlaying: J, isCurrent: Q, playButtonIconSize: S }),
                    tr = (0, s.useMemo)(
                        () =>
                            i.url && i.isAvailable
                                ? (0, a.jsx)(L.N, { className: (0, l.$)(E().text, E().titleLink), href: i.url, onClick: tn, children: V })
                                : (0, a.jsx)(p.HL, { className: (0, l.$)(E().text, E().titleText), size: 'm', variant: 'div', type: 'text', children: V }),
                        [tn, i.isAvailable, i.url, V],
                    ),
                    tc = (0, s.useMemo)(() => {
                        if (void 0 === i.actualLikesCount || void 0 === i.tracksCount) return;
                        let t = (0, a.jsx)(p.HL, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' }),
                            e = i.isLiked ? 'likedVariant' : 'likeVariant',
                            l = ''.concat(U, ' ').concat(Y({ id: 'entity-names.tracks-count' }, { value: i.tracksCount }));
                        return (0, a.jsxs)('div', {
                            className: $().description,
                            'aria-label': l,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: $().likesCount,
                                    'aria-hidden': !0,
                                    children: [
                                        (0, a.jsx)(b.I, { className: $().icon, variant: e, size: 'xxs' }),
                                        (0, a.jsx)(p.HL, { variant: 'span', size: 'm', weight: 'medium', children: K(i.actualLikesCount) }),
                                    ],
                                }),
                                (0, a.jsxs)('div', {
                                    className: $().tracksCount,
                                    'aria-hidden': !0,
                                    children: [
                                        t,
                                        (0, a.jsx)(p.HL, {
                                            variant: 'span',
                                            size: 'm',
                                            weight: 'medium',
                                            children: (0, a.jsx)(r.A, { id: 'entity-names.tracks-count', values: { value: K(i.tracksCount) } }),
                                        }),
                                    ],
                                }),
                            ],
                        });
                    }, [Y, K, U, i.actualLikesCount, i.isLiked, i.tracksCount]);
                return (0, a.jsxs)(g.C, {
                    ref: z,
                    className: (0, l.$)(E().root, { [E().root_disabled]: !i.isAvailable }, e),
                    'aria-label': i.title || Y({ id: 'entity-names.playlist' }),
                    onClick: tl,
                    'data-test-id': x.Kq.playlist.HORIZONTAL_PLAYLIST_CARD,
                    children: [to, (0, a.jsx)(M.r, { isDisabled: !i.isAvailable, title: tr, description: tc }), (0, a.jsx)(H, { playlist: i, likeIconSize: B })],
                });
            });
        },
        18896: (t, e, i) => {
            'use strict';
            i.d(e, { w: () => O });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(50987),
                o = i(74648),
                r = i(17392),
                c = i(29993),
                d = i(79070),
                _ = i(78275),
                u = i(98148),
                x = i(52300),
                m = i(19934),
                C = i(21416),
                v = i(29504),
                b = i(29595),
                p = i(74965),
                k = i(4370),
                h = i(78940),
                A = i(72288),
                N = i(27506),
                y = i(66943),
                T = i(59378),
                j = i(56475),
                I = i(40753),
                E = i(53548),
                M = i(89916),
                g = i(80989),
                L = i(7356),
                f = i(94854),
                P = i(40887),
                S = i(16112),
                B = i(89718),
                z = i(59265),
                R = i.n(z);
            let O = (0, n.PA)((t) => {
                let { vibe: e, context: i, className: n, renderContextButton: z } = t,
                    {
                        collection: { vibeRooms: O },
                        settings: { isMobile: w },
                        user: D,
                    } = (0, A.g)(),
                    { formatMessage: H } = (0, s.A)(),
                    { notify: U } = (0, p.l)(),
                    $ = (0, h.Z)(k.Z.collectionVibeRooms.href),
                    { state: V, toggleTrue: Y, toggleFalse: K } = (0, _.e)(!1),
                    {
                        room: F,
                        name: W,
                        isLoading: q,
                        resolveRoom: Z,
                        clearRoom: X,
                    } = ((t) => {
                        var e;
                        let { seeds: i, name: a } = t,
                            l = (0, A.g)(),
                            { multivibe: n } = l,
                            [s, o] = (0, E.useState)(),
                            [r, d] = (0, E.useState)(!1),
                            _ = (0, E.useRef)(void 0),
                            u = (0, g.f)(i),
                            x = n.contextMenuRooms.get(u);
                        (0, E.useEffect)(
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
                                let s = (0, I._$)(l);
                                try {
                                    let { roomId: t } = await s.waveResource.resolveRoomBySeeds({ seeds: [...i] });
                                    return (_.current === e && (n.setContextMenuRoom(u, t, a), o(void 0)), N.F.OK);
                                } catch (t) {
                                    if (_.current !== e) return N.F.OK;
                                    if ((o(u), t instanceof M.GX && t.statusCode === M.X1.NOT_FOUND)) return (n.removeContextMenuRoom(u), N.F.OK);
                                    return (s.modelActionsLogger.error(t), N.F.ERROR);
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
                    { editVibeRoom: G, isPending: J } = (0, j.h)(F),
                    {
                        handlePinClick: Q,
                        handleExitClick: tt,
                        isExitPending: te,
                    } = ((t) => {
                        let { room: e, vibe: i, onRoomSuccessExit: a } = t,
                            l = (0, S.A)(i, null == e ? void 0 : e.name),
                            { exitVibeRoom: n, isPending: s } = (0, P.J)({ room: e, onRoomSuccessExit: a }),
                            o = (0, f.D)();
                        return {
                            handleExitClick: (0, c.c)(async () => {
                                (o({ actionType: L.ActionType.Remove, userInteractionType: L.UserInteractionType.Tap }), await n());
                            }),
                            handlePinClick: (0, c.c)(async () => {
                                (o({ actionType: L.ActionType.Pin, userInteractionType: L.UserInteractionType.Tap }), await l());
                            }),
                            isExitPending: s,
                        };
                    })({
                        room: F,
                        vibe: e,
                        onRoomSuccessExit: (0, c.c)((t) => {
                            (O.deleteRoomFromItems(t), X());
                        }),
                    }),
                    ti = (0, c.c)(async (t) => {
                        t &&
                            D.isAuthorized &&
                            !J &&
                            !te &&
                            (await Z()) === N.F.ERROR &&
                            U((0, a.jsx)(y.h, { error: H({ id: 'error-messages.error-during-action' }) }), { containerId: b.u.ERROR });
                    }),
                    ta = (0, c.c)(() => {
                        ti(!0);
                    }),
                    tl = (0, c.c)((t) => {
                        t.stopPropagation();
                    }),
                    tn = (0, c.c)(async (t) => {
                        J || (await G(t), K());
                    }),
                    ts = (0, d.L)(() =>
                        V && F && !w
                            ? (0, a.jsx)(T.A, {
                                  text: F.name,
                                  className: R().renameInput,
                                  onChangeFinish: tn,
                                  readOnly: J,
                                  maxTextLength: 200,
                                  minTextLength: 1,
                                  placeholder: H({ id: 'vibe-actions.enter-title' }),
                                  'aria-label': H({ id: 'interface-actions.rename' }),
                                  shouldFinishOnKeyPress: !0,
                                  'data-test-id': r.OA.vibe.VIBE_ROOM_RENAME_INPUT,
                              })
                            : null,
                    ),
                    to = (0, d.L)(() =>
                        q
                            ? (0, a.jsx)('div', {
                                  className: R().loader,
                                  'data-test-id': r.Kq.multivibe.MULTIVIBE_CONTEXT_MENU_LOADER,
                                  children: (0, a.jsx)(C.y, { size: 'xs' }),
                              })
                            : F
                              ? (0, a.jsx)(B.J, { vibe: e, className: n, onRenameClick: Y, onPinClick: Q, onExitClick: tt, isExitPending: te, isRenamePending: J })
                              : null,
                    ),
                    tr = (0, a.jsxs)(a.Fragment, {
                        children: [
                            to,
                            F && !q && (0, a.jsx)(u.c, { className: R().divider }),
                            (0, a.jsx)(m.Dr, {
                                className: n,
                                icon: (0, a.jsx)(x.I, { variant: 'twoUsers', size: 'xxs' }),
                                onClick: $,
                                'data-test-id': r.Kq.multivibe.MULTIVIBE_GO_TO_COLLECTION_BUTTON,
                                children: (0, a.jsxs)('span', {
                                    className: R().collection,
                                    children: [
                                        (0, a.jsx)(o.A, { id: 'interface-actions.show-all' }),
                                        (0, a.jsx)(v.HL, {
                                            variant: 'span',
                                            type: 'controls',
                                            size: 'xs',
                                            className: R().description,
                                            children: (0, a.jsx)(o.A, { id: 'page.vibe-rooms' }),
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    });
                if (z) return z({ context: W, contextControl: ts, onOpenChange: ti, children: tr });
                let tc = H({ id: 'interface-actions.context-menu' });
                return (0, a.jsxs)('div', {
                    className: (0, l.$)(R().controls, { [R().controls_renaming]: !!ts }),
                    onClick: tl,
                    onDoubleClick: tl,
                    onKeyDown: tl,
                    children: [
                        ts,
                        (0, a.jsx)(m.W1, {
                            className: R().contextMenuButton,
                            wrapperClassName: (0, l.$)({ [R().contextMenu_hidden]: !!ts }),
                            menuClassName: w ? void 0 : R().contextMenu,
                            isMobile: w,
                            size: 'xs',
                            variant: 'text',
                            icon: (0, a.jsx)(x.I, { variant: 'more', size: 'xs' }),
                            ariaLabel: W ? ''.concat(W, ': ').concat(tc) : tc,
                            onShow: ta,
                            returnFocus: !ts,
                            'data-test-id': r.OA.vibe.HORIZONTAL_VIBE_CONTEXT_MENU_BUTTON,
                            children: tr,
                        }),
                    ],
                });
            });
        },
        27639: (t, e, i) => {
            'use strict';
            i.d(e, { c: () => H });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(50987),
                r = i(7356),
                c = i(45149),
                d = i(4638),
                _ = i(67618),
                u = i(17392),
                x = i(18593),
                m = i(29993),
                C = i(52073),
                v = i(29504),
                b = i(91959),
                p = i(5407),
                k = i(84384),
                h = i(4795),
                A = i(78940),
                N = i(55693),
                y = i(39079),
                T = i(72288),
                j = i(62270),
                I = i.n(j),
                E = i(76816),
                M = i(8990),
                g = i(91292),
                L = i(39267),
                f = i(52300),
                P = i(64207),
                S = i(57934),
                B = i(49738),
                z = i(56446),
                R = i(64546),
                O = i(34406),
                w = i.n(O);
            let D = (0, n.PA)((t) => {
                    var e;
                    let { className: i, artist: n, likeIconSize: o = 'xxs' } = t,
                        { user: c, trailer: d } = (0, T.g)(),
                        _ = (0, p.P)(),
                        { sendLikeSearchFeedback: u } = (0, N.z)(),
                        x = (0, P.K)(n),
                        [C, v] = (0, s.useState)(!1),
                        b = (0, m.c)(async () => {
                            (C || n.isLiked || (v(!0), null == u || u()), await x());
                        }),
                        k = (0, S.F)(),
                        h = (0, m.c)((t) => {
                            if ((t.stopPropagation(), _())) return void t.preventDefault();
                            (d.openArtistTrailer(n.id), k(r.DomainObjectType.Artist, n.id));
                        });
                    return (0, a.jsxs)('div', {
                        className: (0, l.$)(w().root, w().controls, i, { [w().controls_disabled]: !n.isAvailable }),
                        children: [
                            n.isAvailable &&
                                (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(R.WithOffline, {
                                            fallback: (0, a.jsx)(B.c, {
                                                size: 'xs',
                                                iconSize: o,
                                                className: (0, l.$)(w().item, w().likeIcon),
                                                isLiked: n.isLiked,
                                                onClick: b,
                                                disabled: !c.isAuthorized,
                                            }),
                                        }),
                                        (null == (e = n.trailer) ? void 0 : e.isAvailable) &&
                                            (0, a.jsx)(R.WithOffline, {
                                                fallback: (0, a.jsx)(z.k, {
                                                    className: (0, l.$)(w().item, w().trailerIcon),
                                                    iconSize: 'xs',
                                                    variant: 'text',
                                                    onClick: h,
                                                    withRipple: !1,
                                                }),
                                            }),
                                    ],
                                }),
                            (0, a.jsx)('div', {
                                className: (0, l.$)(w().item, w().item_buttonArrow),
                                children: (0, a.jsx)(f.I, { className: I().buttonArrow, variant: 'arrowRight', size: 'xs' }),
                            }),
                        ],
                    });
                }),
                H = (0, n.PA)((t) => {
                    let { className: e, artist: i, pageId: n, description: j, coverClassName: f, playButtonIconSize: P, likeIconSize: S } = t,
                        { formatMessage: B } = (0, o.A)(),
                        z = (0, c.D)(),
                        { from: R } = (0, k.f)({ pageId: n }),
                        [O, w] = (0, s.useState)(!1),
                        H = (0, A.Z)(i.url),
                        U = (0, d.g)(),
                        $ = (0, p.P)(),
                        { sendNavigateSearchFeedback: V, sendPlaySearchFeedback: Y } = (0, N.z)(),
                        K = (0, _.S)(),
                        {
                            paywall: { modal: F },
                        } = (0, T.g)(),
                        W = (0, h.N)(),
                        {
                            isPlaying: q,
                            isCurrent: Z,
                            togglePlay: X,
                        } = (0, y.D)({ playContextParams: { contextData: { type: x.K.Artist, meta: { id: Number(i.id) }, from: R }, loadContextMeta: !0 } }),
                        G = (0, b.S)({ artist: i, callback: H }),
                        J = (0, b.S)({ artist: i, callback: X }),
                        Q = (0, m.c)((t) => {
                            (null == V || V(), K({ to: r.AppScreen.ArtistScreen }), G(t));
                        }),
                        tt = (0, m.c)(() => {
                            if (!$()) {
                                if (W) return void F.open();
                                (O || q || (w(!0), null == Y || Y()), J(), q || U());
                            }
                        }),
                        te = (0, m.c)((t) => {
                            ((0, C.P)(t, I().ripple), Q(t));
                        }),
                        ti = (0, m.c)((t) => {
                            (t.stopPropagation(), Q(t));
                        }),
                        ta = (0, s.useCallback)(
                            (t) =>
                                (0, a.jsx)(L.q, {
                                    isAvailable: i.isAvailable,
                                    isDisliked: !1,
                                    coverUri: i.coverUri,
                                    title: i.name,
                                    className: (0, l.$)(I().playButtonCell, f),
                                    radius: 'round',
                                    alt: B({ id: 'entity-names.artist-name' }, { artistName: i.name }),
                                    ...t,
                                }),
                            [i, f, B],
                        ),
                        tl = null == ta ? void 0 : ta({ onPlayButtonClick: tt, isPlaying: q, isCurrent: Z, playButtonIconSize: P }),
                        tn = (0, s.useMemo)(
                            () =>
                                i.url && i.isAvailable
                                    ? (0, a.jsx)(g.N, {
                                          className: (0, l.$)(I().text, I().titleLink),
                                          href: i.url,
                                          onClick: ti,
                                          'data-test-id': u.Kq.artist.SEARCH_ARTIST_CARD_TITLE_LINK,
                                          children: i.name,
                                      })
                                    : (0, a.jsx)(v.HL, { className: (0, l.$)(I().text, I().titleText), size: 'm', variant: 'div', type: 'text', children: i.name }),
                            [i.isAvailable, i.name, i.url, ti],
                        );
                    return (0, a.jsxs)(M.C, {
                        ref: z,
                        className: (0, l.$)(I().root, { [I().root_disabled]: !i.isAvailable }, e),
                        'aria-label': i.name,
                        onClick: te,
                        'data-test-id': u.Kq.artist.HORIZONTAL_ARTIST_CARD,
                        children: [
                            tl,
                            (0, a.jsx)(E.r, {
                                isDisabled: !i.isAvailable,
                                isDisliked: !1,
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                title: tn,
                                description: j,
                            }),
                            (0, a.jsx)(D, { className: I().controlsBar, artist: i, likeIconSize: S }),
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
                _ = i(7356),
                u = i(19996),
                x = i(23248),
                m = i(17392),
                C = i(29993),
                v = i(29832),
                b = i(52300),
                p = i(19934),
                k = i(2147),
                h = i(21869),
                A = i(64284),
                N = i(49738),
                y = i(64546),
                T = i(70134),
                j = i(83559),
                I = i.n(j);
            let E = (0, c.PA)((t) => {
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
                        className: I().root,
                        onClick: o,
                        onDoubleClick: o,
                        onKeyDown: o,
                        children: (0, a.jsx)(v.hg, {
                            className: I().controls,
                            bottomContainerClassName: I().bottom,
                            isVisible: !0,
                            likeControl: (0, a.jsx)(y.WithOffline, {
                                fallback: (0, a.jsx)('div', {
                                    className: I().like,
                                    children: (0, a.jsx)(N.c, { size: 'xs', iconSize: 'xxs', className: I().likeButton, isLiked: e.isLiked, onClick: n }),
                                }),
                            }),
                            menuControl: (0, a.jsx)('div', {
                                className: I().menu,
                                children: (0, a.jsx)(u.F, {
                                    blockId: A.U.VIBE_CONTEXT_MENU,
                                    blockType: A.U.VIBE_CONTEXT_MENU,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, a.jsx)(p.W1, {
                                        className: I().contextMenuButton,
                                        isMobile: i,
                                        menuClassName: i ? void 0 : I().contextMenu,
                                        variant: 'text',
                                        size: 'xs',
                                        icon: (0, a.jsx)(b.I, { variant: 'more', size: 'xs' }),
                                        ariaLabel: l({ id: 'interface-actions.context-menu' }),
                                        'data-test-id': m.OA.vibe.HORIZONTAL_VIBE_CONTEXT_MENU_BUTTON,
                                        children: (0, a.jsxs)(x.B, {
                                            objectType: _.DomainObjectType.Wave,
                                            objectId: e.seedsId,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: [
                                                (0, a.jsx)(y.WithOffline, { fallback: (0, a.jsx)(h.S, { vibe: e, onLikeClick: n }) }),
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
                                      ? (0, a.jsx)(E, { vibe: i })
                                      : null
                                : null,
                        [t, e],
                    );
                };
        },
        46811: (t, e, i) => {
            'use strict';
            i.d(e, { M: () => $ });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(7356),
                r = i(45149),
                c = i(4638),
                d = i(67618),
                _ = i(17392),
                u = i(18593),
                x = i(29993),
                m = i(79070),
                C = i(52073),
                v = i(29504),
                b = i(60757),
                p = i(29008),
                k = i(13946),
                h = i(5407),
                A = i(84384),
                N = i(4795),
                y = i(78940),
                T = i(55693),
                j = i(39079),
                I = i(72288),
                E = i(62270),
                M = i.n(E),
                g = i(76816),
                L = i(8990),
                f = i(91292),
                P = i(39267),
                S = i(52300),
                B = i(92966),
                z = i(57934),
                R = i(49738),
                O = i(56446),
                w = i(64546),
                D = i(33932),
                H = i.n(D);
            let U = (0, n.PA)((t) => {
                    var e;
                    let { className: i, album: n, likeIconSize: r = 'xxs' } = t,
                        { user: c, trailer: d } = (0, I.g)(),
                        _ = (0, h.P)(),
                        { sendLikeSearchFeedback: u } = (0, T.z)(),
                        m = (0, B.K)(n),
                        [C, v] = (0, s.useState)(!1),
                        b = (0, x.c)(async () => {
                            (C || n.isLiked || (v(!0), null == u || u()), await m());
                        }),
                        p = (0, z.F)(),
                        k = (0, x.c)((t) => {
                            if ((t.stopPropagation(), _())) return void t.preventDefault();
                            (d.openAlbumTrailer(n.id), p(o.DomainObjectType.Album, String(n.id)));
                        });
                    return (0, a.jsxs)('div', {
                        className: (0, l.$)(H().root, H().controls, i, { [H().controls_disabled]: !n.isAvailable }),
                        children: [
                            n.isAvailable &&
                                (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(w.WithOffline, {
                                            fallback: (0, a.jsx)(R.c, {
                                                size: 'xs',
                                                iconSize: r,
                                                className: (0, l.$)(H().item, H().likeIcon),
                                                isLiked: n.isLiked,
                                                onClick: b,
                                                disabled: !c.isAuthorized,
                                            }),
                                        }),
                                        (null == (e = n.trailer) ? void 0 : e.isAvailable) &&
                                            (0, a.jsx)(w.WithOffline, {
                                                fallback: (0, a.jsx)(O.k, {
                                                    className: (0, l.$)(H().item, H().trailerIcon),
                                                    iconSize: 'xs',
                                                    variant: 'text',
                                                    onClick: k,
                                                    withRipple: !1,
                                                }),
                                            }),
                                    ],
                                }),
                            (0, a.jsx)('div', {
                                className: (0, l.$)(H().item, H().item_buttonArrow),
                                children: (0, a.jsx)(S.I, { className: M().buttonArrow, variant: 'arrowRight', size: 'xs' }),
                            }),
                        ],
                    });
                }),
                $ = (0, n.PA)((t) => {
                    let { className: e, album: i, pageId: n, coverClassName: E, playButtonIconSize: S, likeIconSize: B, shouldShowReleaseYear: z, description: R } = t,
                        O = (0, p.r)(i.type),
                        w = (0, r.D)(),
                        { from: D } = (0, A.f)({ pageId: n }),
                        [H, $] = (0, s.useState)(!1),
                        V = (0, c.g)(),
                        Y = (0, y.Z)(i.url),
                        K = (0, h.P)(),
                        { sendNavigateSearchFeedback: F, sendPlaySearchFeedback: W } = (0, T.z)(),
                        q = (0, d.S)(),
                        {
                            paywall: { modal: Z },
                        } = (0, I.g)(),
                        X = (0, N.N)(),
                        {
                            isPlaying: G,
                            isCurrent: J,
                            togglePlay: Q,
                        } = (0, j.D)({ playContextParams: { contextData: { type: u.K.Album, meta: { id: i.id }, from: D }, loadContextMeta: !0 } }),
                        tt = (0, b.c)({ album: i, callback: Y }),
                        te = (0, b.c)({ album: i, callback: Q }),
                        ti = (0, x.c)((t) => {
                            (null == F || F(), q({ to: o.AppScreen.AlbumScreen }), tt(t));
                        }),
                        ta = (0, x.c)(() => {
                            if (!K()) {
                                if (X) return void Z.open();
                                (H || G || ($(!0), null == W || W()), te(), G || V());
                            }
                        }),
                        tl = (0, x.c)((t) => {
                            ((0, C.P)(t, M().ripple), ti(t));
                        }),
                        tn = (0, x.c)((t) => {
                            (t.stopPropagation(), ti(t));
                        }),
                        ts = (0, s.useCallback)(
                            (t) =>
                                (0, a.jsx)(P.q, {
                                    isAvailable: i.isAvailable,
                                    isDisliked: !1,
                                    coverUri: i.coverUri,
                                    title: i.title,
                                    className: (0, l.$)(M().playButtonCell, E),
                                    alt: ''.concat(O, ' ').concat(i.title),
                                    radius: 'xs',
                                    ...t,
                                }),
                            [i.coverUri, i.isAvailable, i.title, E, O],
                        ),
                        to = null == ts ? void 0 : ts({ onPlayButtonClick: ta, isPlaying: G, isCurrent: J, playButtonIconSize: S }),
                        tr = (0, s.useMemo)(
                            () =>
                                i.url && i.isAvailable
                                    ? (0, a.jsx)(f.N, { className: (0, l.$)(M().text, M().titleLink), href: i.url, onClick: tn, children: i.title })
                                    : (0, a.jsx)(v.HL, { className: (0, l.$)(M().text, M().titleText), size: 'm', variant: 'div', type: 'text', children: i.title }),
                            [i.isAvailable, i.title, i.url, tn],
                        ),
                        tc = (0, s.useCallback)(
                            (t, e) => {
                                var l;
                                return (null == (l = i.artists) ? void 0 : l.length)
                                    ? (0, a.jsx)(k.i, { linkClassName: t, captionClassName: e, artists: i.artists, lineClamp: 1, withLink: i.isAvailable })
                                    : null;
                            },
                            [i.artists, i.isAvailable],
                        ),
                        td = (0, m.L)(() => [i.artistNames, i.title, i.version].filter(Boolean).join(' '));
                    return (0, a.jsxs)(L.C, {
                        ref: w,
                        className: (0, l.$)(M().root, { [M().root_disabled]: !i.isAvailable }, e),
                        'aria-label': td,
                        onClick: tl,
                        'data-test-id': _.Kq.album.HORIZONTAL_ALBUM_CARD,
                        children: [
                            to,
                            (0, a.jsx)(g.r, {
                                isDisabled: !i.isAvailable,
                                version: i.version,
                                title: tr,
                                artistsComponent: tc,
                                getDescriptionTexts: i.getDescriptionTexts,
                                explicitMarkVariant: i.explicitDisclaimer,
                                likesCount: i.isNonMusic ? i.actualLikesCount : void 0,
                                isLiked: i.isNonMusic ? i.isLiked : void 0,
                                releaseYear: i.isNonMusic && z ? i.year : void 0,
                                description: R,
                            }),
                            (0, a.jsx)(U, { className: M().controlsBar, album: i, likeIconSize: B }),
                        ],
                    });
                });
        },
        58378: (t, e, i) => {
            'use strict';
            i.d(e, { c: () => L });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(45149),
                r = i(4638),
                c = i(17392),
                d = i(18593),
                _ = i(59758),
                u = i(54667),
                x = i(29993),
                m = i(52073),
                C = i(5407),
                v = i(84384),
                b = i(9618),
                p = i(4795),
                k = i(55693),
                h = i(39079),
                A = i(72288),
                N = i(62270),
                y = i.n(N),
                T = i(8990),
                j = i(39267),
                I = i(95993),
                E = i(73805),
                M = i(48215),
                g = i(15232);
            let L = (0, n.PA)((t) => {
                var e;
                let { className: i, track: n, pageId: N, playContextParams: L } = t,
                    { shouldShowBuySubscriptionModal: f, showBuySubscriptionModal: P } = (0, b.q)(),
                    S = (0, o.D)(),
                    {
                        track: B,
                        settings: { isMobile: z },
                        paywall: { modal: R },
                    } = (0, A.g)(),
                    O = (0, p.N)(),
                    { from: w } = (0, v.f)({ pageId: N }),
                    D = (0, r.g)(),
                    H = {
                        contextData: { type: d.K.Various, meta: { id: n.entityId }, from: w, overrideContextType: _.b.Search },
                        queueParams: { index: 0, entityId: n.id },
                        loadContextMeta: !0,
                    },
                    U = null != L ? L : H,
                    { isPlaying: $, isCurrent: V, togglePlay: Y, restartPlay: K } = (0, h.D)({ playContextParams: U, entityId: n.entityId }),
                    F = (0, C.P)(),
                    W = (0, I.w)({ track: n, callback: Y }),
                    q = (0, s.useCallback)(() => {
                        B.open({ trackId: n.id, albumId: n.albumId });
                    }, [B, n.id, n.albumId]),
                    Z = (0, I.w)({ track: n, callback: q }),
                    { sendPlaySearchFeedback: X } = (0, k.z)(),
                    [G, J] = (0, s.useState)(!1),
                    Q = (0, x.c)(() => {
                        if (!F()) {
                            if (f) return void P();
                            if (O) return void R.open();
                            (G || $ || (J(!0), null == X || X()), W(), $ || D());
                        }
                    }),
                    tt = (0, x.c)(() => {
                        if ($) return void K();
                        Q();
                    }),
                    te = (0, x.c)((t) => {
                        if (!n.isAvailable && !n.hasModalAccess) {
                            (f && n.isAvailableOnlyForPlus && P(), O && n.isAvailableOnlyForPlus && R.open());
                            return;
                        }
                        if (f) return void P();
                        let e = !z && (2 === t.detail || (1 === t.detail && n.hasTrackLink));
                        return O && !e
                            ? void R.open()
                            : ((0, m.P)(t, y().ripple), z)
                              ? void Q()
                              : 2 === t.detail
                                ? void tt()
                                : void (1 === t.detail && n.hasTrackLink && (Z(), O && R.open()));
                    }),
                    ti = (0, s.useCallback)(
                        (t) =>
                            (0, a.jsx)(j.q, {
                                isAvailable: n.isAvailable,
                                isDisliked: n.isDisliked,
                                coverUri: n.coverUri,
                                title: n.title,
                                className: y().playButtonCell,
                                radius: 'xs',
                                ...t,
                            }),
                        [n],
                    ),
                    ta = null == ti ? void 0 : ti({ onPlayButtonClick: Q, isPlaying: $, isCurrent: V });
                return (0, a.jsxs)(T.C, {
                    ref: S,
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
                            ? (0, a.jsx)(M.w, { track: n, playContextParams: U, withPodcastName: !0, withListeningProgress: !0, withAlbumTitleLink: !z })
                            : (0, a.jsx)(g.j, { withArtistLink: !z, track: n }),
                        (0, a.jsx)(E.Q, { className: y().controlsBarCell, track: n }),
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
            i.d(e, { H: () => L });
            var a = i(88800),
                l = i(65724),
                n = i(84961),
                s = i(53548),
                o = i(45149),
                r = i(58096),
                c = i(4638),
                d = i(17392),
                _ = i(29993),
                u = i(52073),
                x = i(29504),
                m = i(5407),
                C = i(55693),
                v = i(47964),
                b = i(72288),
                p = i(52726),
                k = i(62270),
                h = i.n(k),
                A = i(76816),
                N = i(8990),
                y = i(16704),
                T = i(39267),
                j = i(91198),
                I = i(45347),
                E = i(55211),
                M = i(83307),
                g = i.n(M);
            let L = (0, n.PA)((t) => {
                let { className: e, vibe: i, cover: n, coverClassName: k, playButtonIconSize: M, description: L, agentVariant: f, controls: P } = t,
                    S = (0, o.D)(),
                    { screen: B } = (0, r.j)(),
                    z = null == B ? void 0 : B.pageIdForFrom,
                    [R, O] = (0, s.useState)(!1),
                    { block: w } = (0, r.j)(),
                    D = null == w ? void 0 : w.blockIdForFrom,
                    { freeAccess: H } = (0, b.g)(),
                    { sendPlaySearchFeedback: U } = (0, C.z)(),
                    $ = (0, c.g)(),
                    [V, Y] = (0, s.useState)(!1),
                    K = (0, m.P)(),
                    { isPlaying: F, togglePlay: W, isCurrent: q } = (0, v.B)({ seeds: i.seeds, pageIdForFrom: z, blockIdForFrom: D }),
                    Z = (0, _.c)(() => {
                        if (!K()) {
                            if (H.isSearchVibeStartRestricted) return void Y(!0);
                            (R || F || (O(!0), null == U || U()), W(), F || $());
                        }
                    }),
                    X = (0, _.c)(() => {
                        F || Z();
                    }),
                    G = (0, _.c)((t) => {
                        2 === t.detail ? X() : (0, u.P)(t, h().ripple);
                    }),
                    J = (0, s.useCallback)(() => {
                        if (i.shouldShowAgent && i.agent && f)
                            switch (f) {
                                case j.h.LARGE:
                                    return (0, a.jsxs)('div', {
                                        className: (0, l.$)(g().root, h().playButtonCell, k),
                                        children: [
                                            (0, a.jsx)(I.s, { agent: i.agent, isPlaying: F }),
                                            (0, a.jsx)(y.D, {
                                                variant: 'filled',
                                                className: g().playButton,
                                                iconClassName: g().playButtonIcon,
                                                isPlaying: F,
                                                onClick: Z,
                                                iconSize: 'm',
                                            }),
                                        ],
                                    });
                                case j.h.SMALL:
                                    return (0, a.jsx)(E.n, {
                                        agent: i.agent,
                                        isPlaying: F,
                                        isCurrent: q,
                                        onPlayButtonClick: Z,
                                        alt: ''.concat(L, ' ').concat(i.title),
                                        className: (0, l.$)(h().playButtonCell, k),
                                    });
                            }
                        return (0, a.jsx)(T.q, {
                            isAvailable: !0,
                            coverUri: null == n ? void 0 : n.uri,
                            title: i.title,
                            className: (0, l.$)(h().playButtonCell, k),
                            entityCoverStyle: { backgroundColor: null == n ? void 0 : n.color },
                            radius: 'round',
                            onPlayButtonClick: Z,
                            isPlaying: F,
                            isCurrent: q,
                            playButtonIconSize: M,
                            alt: ''.concat(L, ' ').concat(i.title),
                        });
                    }, [f, null == n ? void 0 : n.color, null == n ? void 0 : n.uri, k, L, Z, q, F, M, i.agent, i.shouldShowAgent, i.title]);
                return (0, a.jsxs)(N.C, {
                    ref: S,
                    className: (0, l.$)(h().root, e),
                    'aria-label': i.title,
                    onClick: G,
                    'data-test-id': d.OA.vibe.SEARCH_VIBE_CARD,
                    children: [
                        (0, a.jsx)(p.S, {
                            isOpened: V,
                            onOpenChange: Y,
                            isEnabled: H.isSearchVibeStartRestricted,
                            placement: 'bottom',
                            textVariant: 'vibe',
                            vibeTextVariant: i.stationType,
                            renderChildren: J,
                        }),
                        (0, a.jsx)(A.r, {
                            title: (0, a.jsx)(x.HL, { className: (0, l.$)(h().text, h().titleText), size: 'm', variant: 'div', type: 'text', children: i.title }),
                            description: L,
                        }),
                        P,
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
                o = i(79070),
                r = i(52300),
                c = i(29504),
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
                        isLiked: h,
                        releaseYear: A,
                        titleLineClamp: N = 1,
                    } = t,
                    { formatMessage: y, formatNumber: T } = (0, n.A)(),
                    j = (0, o.L)(() => {
                        let t = null == p ? void 0 : p((0, l.$)(u().text, u().artistLink), (0, l.$)(u().text, u().artistCaption));
                        if (!t && !k) return;
                        let e = (0, a.jsx)(c.HL, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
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
                                            (0, a.jsx)(r.I, {
                                                className: u().icon,
                                                variant: h ? 'likedVariant' : 'likeVariant',
                                                size: 'xxs',
                                                'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_ICON,
                                            }),
                                            (0, a.jsx)(c.HL, {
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
                                !!A && t && e,
                                (0, a.jsx)(c.HL, { variant: 'span', size: 'm', weight: 'medium', children: A }),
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
                                (0, a.jsxs)(c.HL, {
                                    className: (0, l.$)(u().text, u().title, { [u().title_withVersion]: v }),
                                    size: 'm',
                                    variant: 'div',
                                    lineClamp: N,
                                    type: 'text',
                                    'data-test-id': s.S7.ENTITY_CARD_ENTITY_META_TITLE,
                                    children: [
                                        b,
                                        v &&
                                            (0, a.jsx)(c.HL, {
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
                            (0, a.jsx)(c.HL, {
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

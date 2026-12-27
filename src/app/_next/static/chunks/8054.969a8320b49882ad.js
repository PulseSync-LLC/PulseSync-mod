(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8054],
    {
        714: (e) => {
            e.exports = { root: 'WheelMobileItemShimmer_root__mu_1t', petal: 'WheelMobileItemShimmer_petal__Oo99q' };
        },
        1570: (e) => {
            e.exports = {
                controls: 'WheelItemContextMenu_controls__GHZ5K',
                bottom: 'WheelItemContextMenu_bottom__uy7C_',
                root: 'WheelItemContextMenu_root__eFJWZ',
                root_open: 'WheelItemContextMenu_root_open__G_Zur',
                trigger: 'WheelItemContextMenu_trigger__afTFc',
                root_touch: 'WheelItemContextMenu_root_touch__RXoK_',
                triggerIcon: 'WheelItemContextMenu_triggerIcon__eOK1W',
                touchAnchor: 'WheelItemContextMenu_touchAnchor__TEXS3',
                menu: 'WheelItemContextMenu_menu__iNuvn',
                item: 'WheelItemContextMenu_item__Wmzbm',
                itemIcon: 'WheelItemContextMenu_itemIcon__rywrj',
                submenu: 'WheelItemContextMenu_submenu__i1qzS',
            };
        },
        4284: (e) => {
            e.exports = {
                root: 'WheelDesktop_root__09mK2',
                wrapper: 'WheelDesktop_wrapper__IXHUc',
                slide: 'WheelDesktop_slide__P_dLv',
                root_transitioning: 'WheelDesktop_root_transitioning__cMvYD',
            };
        },
        4803: (e) => {
            e.exports = {
                root_withMenu: 'WheelItem_root_withMenu__EfgMJ',
                root_withDesktopMenu: 'WheelItem_root_withDesktopMenu__nYycn',
                menuControl: 'WheelItem_menuControl__bo_UH',
                menuControl_vibe: 'WheelItem_menuControl_vibe__Y9hnK',
                root_menuOpened: 'WheelItem_root_menuOpened__DNy6y',
                root: 'WheelItem_root__rTS4x',
                important: 'WheelItem_important__l3Yv0',
                coverContainer: 'WheelItem_coverContainer__K_MG_',
                coverContainer_iconCover: 'WheelItem_coverContainer_iconCover___b3qE',
                multivibeContainer: 'WheelItem_multivibeContainer__6xdF2',
                multivibeCover: 'WheelItem_multivibeCover__DruJ2',
                multivibeAvatar: 'WheelItem_multivibeAvatar__CxLIm',
                multivibeControl: 'WheelItem_multivibeControl__lGcom',
                cover: 'WheelItem_cover__8Ljm6',
                innerCover: 'WheelItem_innerCover__9UVAJ',
                title: 'WheelItem_title___kPQk',
                title_accentColor: 'WheelItem_title_accentColor__QcDTs',
                description: 'WheelItem_description__XcQtW',
                titleContainer: 'WheelItem_titleContainer__PKr4f',
                explicitMark: 'WheelItem_explicitMark___BhCp',
                explicitMarkContainer: 'WheelItem_explicitMarkContainer__U630c',
                entityMeta: 'WheelItem_entityMeta__Zv3Op',
                icon: 'WheelItem_icon__ubVWk',
            };
        },
        6647: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN import wheel model lifecycle guard
            var pulseSyncMst = a(40753);
            // for PulseSync: END import wheel model lifecycle guard
            a.d(t, { p: () => k });
            var i = a(88800),
                l = a(65724),
                n = a(84961),
                o = a(53548),
                s = a(21646),
                r = a(52104),
                c = a(84807),
                d = a(17392),
                m = a(51096),
                u = a(18755),
                _ = a(65840),
                h = a(24767),
                v = a(55211),
                p = a(5407),
                b = a(64284),
                y = a(47964),
                x = a(72288),
                C = a(52726),
                I = a(62270),
                T = a.n(I),
                j = a(8990),
                E = a(87156),
                g = a(12198),
                N = a(4803),
                M = a.n(N);
            let k = (0, n.PA)((e) => {
                var t;
                let { item: a, description: n = a.description, shouldPlayOnClick: I = !0, onContextPlayback: N } = e,
                    { screen: k } = (0, s.j)(),
                    W = null == k ? void 0 : k.pageIdForFrom,
                    f = (0, p.P)(),
                    { freeAccess: A } = (0, x.g)(),
                    [w, D] = (0, o.useState)(!1),
                    O = (0, r.g)(),
                    // for PulseSync: BEGIN ignore feedback on disposed wheel models
                    S = (0, u.c)((e) => {
                        // for PulseSync: BEGIN ignore feedback on disposed wheel models
                        e && (0, pulseSyncMst._n)(a) && a.handleFeedbackView();
                        // for PulseSync: END ignore feedback on disposed wheel models
                    }),
                    // for PulseSync: END ignore feedback on disposed wheel models
                    P = (0, c.D)({ onVisibilityChange: S }),
                    L = (0, E.e)({ item: a, ref: P }),
                    B = (0, _.L)(() =>
                        L.isEnabled
                            ? (0, i.jsx)(g.z, {
                                  item: a,
                                  isOpened: L.isOpened,
                                  onOpenChange: L.onOpenChange,
                                  isTouch: L.isTouch,
                                  className: (0, l.$)(M().menuControl, M().menuControl_vibe),
                              })
                            : null,
                    ),
                    {
                        isPlaying: U,
                        togglePlay: V,
                        isCurrent: F,
                    } = (0, y.B)({ seeds: a.data.seeds, pageIdForFrom: W, blockIdForFrom: ''.concat(b.U.RADIO, '-').concat(b.U.WHEEL), onContextPlayback: N }),
                    R = (0, u.c)(() => {
                        if (I && !f()) {
                            if (A.isVibeStartRestricted) return void D(!0);
                            (V(), U || O(), a.handleFeedbackClick());
                        }
                    }),
                    K = a.style === m.y.MULTIVIBE,
                    H = (0, o.useCallback)(
                        () =>
                            a.data.agent
                                ? (0, i.jsx)('div', {
                                      className: (0, l.$)(M().coverContainer, { [M().multivibeContainer]: K }),
                                      children: (0, i.jsx)(v.n, {
                                          alt: ''.concat(a.data.description, ' ').concat(a.data.title),
                                          agent: a.data.agent,
                                          isPlaying: U,
                                          isCurrent: F,
                                          onPlayButtonClick: R,
                                          className: (0, l.$)(T().playButtonCell, M().cover, M().important),
                                          playButtonIconSize: K ? 'm' : 'l',
                                          fallbackIconSize: K ? 'xs' : 'm',
                                          coverClassName: (0, l.$)({ [M().multivibeCover]: K }),
                                          entityCoverClassName: (0, l.$)({ [M().multivibeAvatar]: K }),
                                          controlClassName: (0, l.$)({ [M().multivibeControl]: K }),
                                      }),
                                  })
                                : null,
                        [a.data.agent, a.data.description, a.data.title, U, F, R, K],
                    ),
                    $ = (0, _.L)(() =>
                        n
                            ? (0, i.jsx)(h.t, {
                                  className: M().description,
                                  variant: 'span',
                                  lineClamp: 1,
                                  'data-test-id': d.e8.wheel.WHEEL_ITEM_DESCRIPTION,
                                  children: n,
                              })
                            : null,
                    );
                return (0, i.jsxs)(j.C, {
                    ref: L.ref,
                    className: (0, l.$)(T().root, M().root, M().important, {
                        [M().root_withMenu]: L.isEnabled,
                        [M().root_withDesktopMenu]: L.isEnabled && !L.isTouch,
                        [M().root_menuOpened]: L.isOpened,
                    }),
                    'aria-label': ''.concat(null != (t = a.data.description) ? t : '', ' ').concat(a.data.title),
                    onClick: R,
                    'data-test-id': d.e8.wheel.WHEEL_VIBE_ITEM,
                    children: [
                        (0, i.jsx)(C.S, {
                            isOpened: w,
                            onOpenChange: D,
                            isEnabled: A.isVibeStartRestricted,
                            placement: 'bottom',
                            textVariant: 'vibe',
                            vibeTextVariant: a.data.stationType,
                            renderChildren: H,
                        }),
                        (0, i.jsxs)('div', {
                            className: M().entityMeta,
                            children: [
                                $,
                                (0, i.jsxs)('div', {
                                    className: M().titleContainer,
                                    children: [
                                        (0, i.jsx)(h.t, {
                                            className: M().title,
                                            variant: 'span',
                                            lineClamp: n ? 3 : 4,
                                            'data-test-id': d.e8.wheel.WHEEL_ITEM_TITLE,
                                            children: a.data.title,
                                        }),
                                        B,
                                    ],
                                }),
                            ],
                        }),
                    ],
                });
            });
        },
        12040: (e) => {
            e.exports = {
                root: 'WheelDesktopItem_root__VA3O3',
                root_disabled: 'WheelDesktopItem_root_disabled__fWAAR',
                element: 'WheelDesktopItem_element__hAPKK',
                'fade-in': 'WheelDesktopItem_fade-in__jQQIK',
                element_hidden: 'WheelDesktopItem_element_hidden__eQBf7',
                element_glow: 'WheelDesktopItem_element_glow__XBCbx',
                shimmer: 'WheelDesktopItem_shimmer__tqTY3',
                shimmer_visible: 'WheelDesktopItem_shimmer_visible__9ID3Q',
            };
        },
        12198: (e, t, a) => {
            'use strict';
            a.d(t, { z: () => M });
            var i = a(88800),
                l = a(65724),
                n = a(84961),
                o = a(50987),
                s = a(17392),
                r = a(11719),
                c = a(18755),
                d = a(65840),
                m = a(71142),
                u = a(19696),
                _ = a(42551),
                h = a(28675),
                v = a(1570),
                p = a.n(v),
                b = a(80822),
                y = a(31266),
                x = a(94394),
                C = a(70134),
                I = a(38035),
                T = a(2147),
                j = a(21869),
                E = a(64284),
                g = a(64546);
            let N = (0, n.PA)((e) => {
                    let { item: t } = e,
                        a = (0, T.K)(t.type === r.D.WAVE ? t.data : void 0);
                    switch (t.type) {
                        case r.D.WAVE:
                            return (0, i.jsx)(y.F, {
                                blockId: E.U.VIBE_CONTEXT_MENU,
                                blockType: E.U.VIBE_CONTEXT_MENU,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, i.jsxs)(x.B, {
                                    objectType: b.DomainObjectType.Wave,
                                    objectId: t.data.seedsId,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: [
                                        (0, i.jsx)(g.WithOffline, {
                                            fallback: (0, i.jsx)(j.S, { vibe: t.data, onLikeClick: a, className: p().item, iconClassName: p().itemIcon }),
                                        }),
                                        (0, i.jsx)(C.u, { vibe: t.data, className: p().item, iconClassName: p().itemIcon }),
                                    ],
                                }),
                            });
                        case r.D.ALBUM:
                            return (0, i.jsx)(I.z, {
                                album: t.data,
                                className: p().item,
                                iconClassName: p().itemIcon,
                                shareMenuClassName: p().submenu,
                                artistName: t.data.artistName,
                                artistId: t.data.artistId,
                            });
                        case r.D.NON_MUSIC:
                            return (0, i.jsx)(I.z, {
                                album: t.data.album,
                                className: p().item,
                                iconClassName: p().itemIcon,
                                shareMenuClassName: p().submenu,
                                artistName: t.data.album.artistName,
                                artistId: t.data.album.artistId,
                            });
                        default:
                            return null;
                    }
                }),
                M = (0, n.PA)((e) => {
                    let { item: t, isOpened: a, onOpenChange: n, isTouch: v, className: b } = e,
                        { formatMessage: y } = (0, o.A)(),
                        x = (0, c.c)((e) => {
                            e.stopPropagation();
                        }),
                        C = t.type === r.D.NON_MUSIC ? t.data.album.title : t.data.title,
                        I = ''.concat(C, ': ').concat(y({ id: 'interface-actions.context-menu' })),
                        T = (0, d.L)(() =>
                            (0, i.jsx)(_.W1, {
                                className: p().trigger,
                                icon: v ? null : (0, i.jsx)(u.t, { className: p().triggerIcon, variant: 'more', size: 'xxs', 'aria-hidden': !0 }),
                                size: 'xxxs',
                                radius: 'round',
                                variant: 'default',
                                ariaLabel: I,
                                open: a,
                                onOpenChange: n,
                                isMobile: !1,
                                disabled: v,
                                'aria-hidden': v || void 0,
                                tabIndex: v ? -1 : void 0,
                                placement: v ? 'top' : 'bottom',
                                offsetOptions: 4,
                                transition: v ? { duration: 0 } : void 0,
                                returnFocus: !v,
                                wrapperClassName: v ? p().touchAnchor : void 0,
                                menuClassName: p().menu,
                                submenuProps: v ? { 'aria-label': I, 'aria-labelledby': void 0 } : void 0,
                                containerDataTestId: s.e8.wheel.WHEEL_ITEM_CONTEXT_MENU,
                                'data-test-id': s.e8.wheel.WHEEL_ITEM_CONTEXT_MENU_BUTTON,
                                children: (0, i.jsx)(N, { item: t }),
                            }),
                        ),
                        j = (0, d.L)(() => (v ? T : (0, i.jsx)(m.h, { className: p().controls, bottomContainerClassName: p().bottom, menuControl: T, isVisible: !0 })));
                    return (0, h.Y)(t)
                        ? (0, i.jsx)('div', {
                              className: (0, l.$)(p().root, b, { [p().root_open]: a, [p().root_touch]: v }),
                              onClick: x,
                              onPointerDown: x,
                              onTouchStart: x,
                              onTouchMove: x,
                              onWheel: x,
                              children: j,
                          })
                        : null;
                });
        },
        14841: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => i });
            let i = (e) => ''.concat(e.wheelId, '-').concat(e.eventType, '-').concat(e.item.id);
        },
        19199: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN import wheel model lifecycle guard
            var pulseSyncMst = a(40753);
            // for PulseSync: END import wheel model lifecycle guard
            a.d(t, { T: () => T });
            var i = a(88800),
                l = a(65724),
                n = a(84961),
                o = a(53548),
                s = a(80822),
                r = a(7600),
                c = a(84807),
                d = a(17392),
                m = a(18755),
                u = a(24767),
                _ = a(72288),
                h = a(49176),
                v = a(52726),
                p = a(62270),
                b = a.n(p),
                y = a(81877),
                x = a(8990),
                C = a(4803),
                I = a.n(C);
            let T = (0, n.PA)((e) => {
                let { item: t, shouldActionOnClick: a = !0 } = e,
                    { vibeSettings: n, freeAccess: p } = (0, _.g)(),
                    [C, T] = (0, o.useState)(!1),
                    j = (0, r.S)(),
                    E = (0, m.c)((e) => {
                        // for PulseSync: BEGIN ignore feedback on disposed wheel models
                        e && (0, pulseSyncMst._n)(t) && t.handleFeedbackView();
                        // for PulseSync: END ignore feedback on disposed wheel models
                    }),
                    g = (0, c.D)({ onVisibilityChange: E }),
                    N = (0, m.c)(() => {
                        if (a) {
                            if ((t.handleFeedbackClick(), p.isFreeWebUser)) return void T(!0);
                            (n.modal.open(), j({ to: s.AppScreen.MyWaweSettingsScreen }));
                        }
                    }),
                    M = (0, m.c)((e) => {
                        (e.code === h.v.SPACE || e.code === h.v.ENTER) && (e.preventDefault(), N());
                    }),
                    k = (0, o.useCallback)(
                        () =>
                            (0, i.jsx)('div', {
                                className: (0, l.$)(I().coverContainer, I().coverContainer_iconCover),
                                children: (0, i.jsx)(y.B, {
                                    className: (0, l.$)(I().cover, I().important),
                                    src: t.data.cover.uri,
                                    size: 100,
                                    alt: t.data.title,
                                    fit: 'cover',
                                    withAvatarReplace: !0,
                                    fallbackIconSize: 'm',
                                    withLoadingIndicator: !1,
                                }),
                            }),
                        [t.data.cover.uri, t.data.title],
                    );
                return (0, i.jsxs)(x.C, {
                    ref: g,
                    className: (0, l.$)(b().root, I().root, I().important),
                    'aria-label': t.data.title,
                    role: 'button',
                    tabIndex: 0,
                    onClick: N,
                    onKeyDown: M,
                    'data-test-id': d.e8.wheel.WHEEL_SETTING_ITEM,
                    children: [
                        (0, i.jsx)(v.S, { isOpened: C, onOpenChange: T, isEnabled: p.isFreeWebUser, placement: 'bottom', textVariant: 'vibe', renderChildren: k }),
                        (0, i.jsx)('div', {
                            className: I().entityMeta,
                            children: (0, i.jsx)('div', {
                                className: I().titleContainer,
                                children: (0, i.jsx)(u.t, {
                                    className: I().title,
                                    variant: 'span',
                                    lineClamp: 4,
                                    'data-test-id': d.e8.wheel.WHEEL_ITEM_TITLE,
                                    children: t.data.title,
                                }),
                            }),
                        }),
                    ],
                });
            });
        },
        21750: (e) => {
            e.exports = {
                root: 'WheelDesktopItemShimmer_root__Uorp1',
                coverContainer: 'WheelDesktopItemShimmer_coverContainer__LEjCd',
                cover: 'WheelDesktopItemShimmer_cover__KHZHJ',
                meta: 'WheelDesktopItemShimmer_meta__p_hOu',
                title: 'WheelDesktopItemShimmer_title__SkDaw',
                subtitle: 'WheelDesktopItemShimmer_subtitle__vH1q_',
            };
        },
        28610: (e) => {
            e.exports = { root: 'Petal_root__EqgmK' };
        },
        28675: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => o });
            var i = a(51096),
                l = a(11719),
                n = a(90420);
            let o = (e) => {
                if (e.isDisabled || e.style === i.y.MULTIVIBE || e.style === i.y.CONTROL || e.style === i.y.CONTROL_ACCENT) return !1;
                switch (e.type) {
                    case l.D.WAVE:
                        return e.data.stationType !== n.q7 && e.data.isLikeEnabled;
                    case l.D.ALBUM:
                        return e.data.isAvailable;
                    case l.D.NON_MUSIC:
                        return e.data.album.isAvailable;
                    default:
                        return !1;
                }
            };
        },
        38490: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN import wheel model lifecycle guard
            var pulseSyncMst = a(40753);
            // for PulseSync: END import wheel model lifecycle guard
            a.d(t, { o: () => f });
            var i = a(88800),
                l = a(65724),
                n = a(84961),
                o = a(53548),
                s = a(21646),
                r = a(52104),
                c = a(84807),
                d = a(17392),
                m = a(18593),
                u = a(18755),
                _ = a(65840),
                h = a(24767),
                v = a(60757),
                p = a(29008),
                b = a(54152),
                y = a(5407),
                x = a(84384),
                C = a(39079),
                I = a(62270),
                T = a.n(I),
                j = a(90224),
                E = a(8990),
                g = a(39267),
                N = a(87156),
                M = a(12198),
                k = a(4803),
                W = a.n(k);
            let f = (0, n.PA)((e) => {
                let { item: t, shouldPlayOnClick: a = !0, onContextPlayback: n } = e,
                    { screen: I } = (0, s.j)(),
                    k = (0, p.r)(t.data.type),
                    f = ''.concat(k, ' ').concat(t.data.title),
                    { from: A } = (0, x.f)({ pageId: null == I ? void 0 : I.pageIdForFrom }),
                    w = (0, y.P)(),
                    D = (0, r.g)(),
                    // for PulseSync: BEGIN ignore feedback on disposed wheel models
                    O = (0, u.c)((e) => {
                        // for PulseSync: BEGIN ignore feedback on disposed wheel models
                        e && (0, pulseSyncMst._n)(t) && t.handleFeedbackView();
                        // for PulseSync: END ignore feedback on disposed wheel models
                    }),
                    // for PulseSync: END ignore feedback on disposed wheel models
                    S = (0, c.D)({ onVisibilityChange: O }),
                    P = (0, N.e)({ item: t, ref: S }),
                    L = (0, _.L)(() =>
                        P.isEnabled
                            ? (0, i.jsx)(M.z, { item: t, isOpened: P.isOpened, onOpenChange: P.onOpenChange, isTouch: P.isTouch, className: W().menuControl })
                            : null,
                    ),
                    {
                        isPlaying: B,
                        isCurrent: U,
                        togglePlay: V,
                    } = (0, C.D)({ playContextParams: { contextData: { type: m.K.Album, meta: { id: t.data.id }, from: A }, loadContextMeta: !0 } }),
                    F = (0, u.c)(() => {
                        let e = V();
                        (!U && t.data.isAvailable && (null == n || n(e)), B || D());
                    }),
                    R = (0, v.c)({ album: t.data, callback: F }),
                    K = (0, u.c)(() => {
                        a && (w() || (R(), t.handleFeedbackClick()));
                    }),
                    H = (0, o.useCallback)(
                        (e) =>
                            (0, i.jsx)('div', {
                                className: W().coverContainer,
                                children: (0, i.jsx)(g.q, {
                                    isAvailable: t.data.isAvailable,
                                    isDisliked: !1,
                                    coverUri: t.data.coverUri,
                                    title: t.data.title,
                                    className: (0, l.$)(T().playButtonCell, W().cover, W().important),
                                    coverClassName: W().innerCover,
                                    alt: f,
                                    radius: 'xs',
                                    playButtonIconSize: 'l',
                                    fallbackIconSize: 'm',
                                    ...e,
                                }),
                            }),
                        [t.data.isAvailable, t.data.coverUri, t.data.title, f],
                    ),
                    $ = null == H ? void 0 : H({ onPlayButtonClick: K, isPlaying: B, isCurrent: U }),
                    Y = (0, _.L)(() =>
                        t.description
                            ? (0, i.jsx)(h.t, {
                                  className: W().description,
                                  variant: 'span',
                                  lineClamp: 1,
                                  'data-test-id': d.e8.wheel.WHEEL_ITEM_DESCRIPTION,
                                  children: t.description,
                              })
                            : null,
                    ),
                    z = (0, _.L)(() => {
                        var e;
                        return (null == (e = t.data.artists) ? void 0 : e.length) ? ''.concat((0, b.X)(t.data.artists), ' — ').concat(t.data.title) : t.data.title;
                    });
                return (0, i.jsxs)(E.C, {
                    ref: P.ref,
                    className: (0, l.$)(T().root, W().root, W().important, {
                        [W().root_withMenu]: P.isEnabled,
                        [W().root_withDesktopMenu]: P.isEnabled && !P.isTouch,
                        [W().root_menuOpened]: P.isOpened,
                    }),
                    'aria-label': f,
                    onClick: K,
                    'data-test-id': d.e8.wheel.WHEEL_ALBUM_ITEM,
                    children: [
                        $,
                        (0, i.jsxs)('div', {
                            className: W().entityMeta,
                            children: [
                                Y,
                                (0, i.jsxs)('div', {
                                    className: W().titleContainer,
                                    children: [
                                        (0, i.jsx)(h.t, {
                                            className: W().title,
                                            variant: 'span',
                                            lineClamp: t.description ? 3 : 4,
                                            'data-test-id': d.e8.wheel.WHEEL_ITEM_TITLE,
                                            children: z,
                                        }),
                                        t.data.explicitDisclaimer &&
                                            (0, i.jsx)(j.N, {
                                                className: W().explicitMark,
                                                containerClassName: W().explicitMarkContainer,
                                                getDescriptionTexts: t.data.getDescriptionTexts,
                                                variant: t.data.explicitDisclaimer,
                                            }),
                                        L,
                                    ],
                                }),
                            ],
                        }),
                    ],
                });
            });
        },
        43272: (e, t, a) => {
            'use strict';
            (a.r(t), a.d(t, { Wheel: () => eT }));
            var i = a(88800),
                l = a(89622),
                n = a(84961),
                o = a(53548),
                s = a(80822),
                r = a(31266),
                c = a(65840),
                d = a(9630),
                m = a(72288),
                u = a(72042),
                _ = a(51993),
                h = a(4086),
                v = a(41928),
                p = a(9519),
                b = a(93609),
                y = a(74567),
                x = a(14841);
            let C = 'feedbacks';
            class I extends y.F {
                async addFeedback(e) {
                    let t = (0, x.q)(e);
                    return this.executeTransaction((a) => {
                        let i = a.transaction([C], 'readwrite').objectStore(C);
                        return i.get(t).then((a) => {
                            if (!a) return i.add({ ...e, uid: this.uid, feedbackKey: t });
                        });
                    })
                        .then(() => void 0)
                        .catch(b.A);
                }
                async getFeedbacks() {
                    return this.executeTransaction(
                        (e) =>
                            e
                                .getAllFromIndex(C, 'uid', this.uid)
                                .then((e) =>
                                    e
                                        .sort((e, t) => e.timestamp - t.timestamp)
                                        .reduce(
                                            (e, t) => (
                                                e.push({
                                                    feedbackKey: t.feedbackKey,
                                                    feedback: { wheelId: t.wheelId, timestamp: t.timestamp, eventType: t.eventType, item: t.item, position: t.position },
                                                }),
                                                e
                                            ),
                                            [],
                                        ),
                                )
                                .then((e) => e),
                        { defaultValue: [] },
                    ).catch(() => []);
                }
                async clearSentFeedbacks(e) {
                    return this.executeTransaction((t) => {
                        let a = t.transaction([C], 'readwrite').objectStore(C);
                        return Promise.all(e.map((e) => a.delete(e))).then(() => void 0);
                    }).catch(b.A);
                }
                constructor(e) {
                    (super({
                        dbName: 'music_wheel_feedbacks',
                        dbVersion: 1,
                        onUpgrade: (e) => {
                            e.createObjectStore(C, { keyPath: 'feedbackKey' }).createIndex('uid', 'uid', { unique: !1 });
                        },
                    }),
                        (0, p._)(this, 'uid', void 0),
                        (this.uid = e));
                }
            }
            var T = a(65724),
                j = a(50987),
                E = a(61758),
                g = a(44361),
                N = a(48686),
                M = a(17392),
                k = a(18755);
            let W = Math.PI / 2,
                f = (e) => {
                    let { translateXPx: t, opacity: a } = ((e) => {
                        let t = Math.abs(e) / 4,
                            a = Math.min(t / 2, 1),
                            i = 120 * (1 + Math.cos(((e) => (e <= 1 ? Math.PI - e * W : e <= 2 ? W - (e - 1) * W : 0))(t)));
                        return {
                            translateXPx: i,
                            opacity:
                                1 -
                                0.86 *
                                    ((e) => {
                                        let t = Math.min(Math.max(e, 0), 1);
                                        return t * t * (3 - 2 * t);
                                    })((a - 0.42) / 0.5800000000000001),
                        };
                    })(e);
                    return { transform: 'translate3d('.concat(t, 'px, 0, 0)'), opacity: a };
                };
            var A = a(66563);
            let w = function (e, t, a) {
                let i = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3],
                    l = Math.abs(e - t);
                return i ? Math.min(l, a - l) : l;
            };
            var D = a(11438),
                O = a(4284),
                S = a.n(O),
                P = a(94394),
                L = a(11719),
                B = a(51096),
                U = a(38490),
                V = a(76821),
                F = a(93061),
                R = a(58098),
                K = a(50601),
                H = a(19199),
                $ = a(6647),
                Y = a(1952),
                z = a(21750),
                X = a.n(z);
            let q = (e) => {
                let { isShimmerActive: t } = e;
                return (0, i.jsxs)('div', {
                    className: X().root,
                    children: [
                        (0, i.jsx)('div', { className: X().coverContainer, children: (0, i.jsx)(Y.W, { isActive: t, className: X().cover, radius: 'xs' }) }),
                        (0, i.jsxs)('div', {
                            className: X().meta,
                            children: [
                                (0, i.jsx)(Y.W, { isActive: t, className: X().title, radius: 's' }),
                                (0, i.jsx)(Y.W, { isActive: t, className: X().subtitle, radius: 's' }),
                            ],
                        }),
                    ],
                });
            };
            var G = a(12040),
                Q = a.n(G);
            let J = (0, n.PA)((e) => {
                    let { item: t, shouldActionOnClick: a, originalIndex: l, isShimmerVisible: n } = e,
                        o = (0, c.L)(() => {
                            switch (t.type) {
                                case L.D.BACK_TO_MY_WAVE:
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: s.DomainObjectType.Wave,
                                        objectPosX: 1,
                                        objectPosY: t.index + 1,
                                        children: (0, i.jsx)(V.B, { item: t, variant: 'desktop', shouldPlayOnClick: a }),
                                    });
                                case L.D.WAVE:
                                    if (t.style === B.y.CONTROL_ACCENT)
                                        return (0, i.jsx)(P.B, {
                                            objectId: t.id,
                                            objectType: s.DomainObjectType.Wave,
                                            objectPosX: 1,
                                            objectPosY: l + 1,
                                            children: (0, i.jsx)(K.L, { item: t, shouldPlayOnClick: a }),
                                        });
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: s.DomainObjectType.Wave,
                                        objectPosX: 1,
                                        objectPosY: l + 1,
                                        children: (0, i.jsx)($.p, { item: t, shouldPlayOnClick: a }),
                                    });
                                case L.D.ALBUM:
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: s.DomainObjectType.Album,
                                        objectPosX: 1,
                                        objectPosY: l + 1,
                                        children: (0, i.jsx)(U.o, { item: t, shouldPlayOnClick: a }),
                                    });
                                case L.D.NON_MUSIC:
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: t.data.album.mainObjectType,
                                        objectPosX: 1,
                                        objectPosY: l + 1,
                                        children: (0, i.jsx)(F.n, { item: t, shouldPlayOnClick: a }),
                                    });
                                case L.D.PROMO_LINK:
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: s.DomainObjectType.Link,
                                        objectPosX: 1,
                                        objectPosY: l + 1,
                                        children: (0, i.jsx)(R.G, { item: t, shouldNavigateOnClick: a }),
                                    });
                                case L.D.SETTING:
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: s.DomainObjectType.Link,
                                        objectPosX: 1,
                                        objectPosY: l + 1,
                                        children: (0, i.jsx)(H.T, { item: t, shouldActionOnClick: a }),
                                    });
                            }
                        });
                    return (0, i.jsxs)('div', {
                        className: (0, T.$)(Q().root, { [Q().root_disabled]: t.isDisabled }),
                        children: [
                            (0, i.jsx)('div', {
                                className: (0, T.$)(Q().element, { [Q().element_hidden]: n, [Q().element_glow]: t.type === L.D.BACK_TO_MY_WAVE }),
                                children: o,
                            }),
                            (0, i.jsx)('div', { className: (0, T.$)(Q().shimmer, { [Q().shimmer_visible]: n }), children: n && (0, i.jsx)(q, { isShimmerActive: !0 }) }),
                        ],
                    });
                }),
                Z = Math.floor(A.$y / 2),
                ee = (e) => {
                    let { className: t } = e;
                    return (0, i.jsx)('div', {
                        className: (0, T.$)(S().root, t),
                        children: (0, i.jsx)('div', {
                            className: S().wrapper,
                            children: Array.from({ length: A.$y }, (e, t) =>
                                (0, i.jsx)('div', { className: S().slide, style: f(t - Z), children: (0, i.jsx)(q, { isShimmerActive: !0 }) }, t),
                            ),
                        }),
                    });
                },
                et = (e) => {
                    e.slides.forEach((e) => {
                        let t = e.progress;
                        Number.isFinite(t) &&
                            ((e, t) => {
                                let { transform: a, opacity: i } = f(t);
                                ((e.style.transform = String(a)), (e.style.opacity = String(i)));
                            })(e, t);
                    });
                },
                ea = (0, n.PA)((e) => {
                    let { className: t, items: a, isShimmerVisible: l } = e,
                        {
                            wheel: { activeIndex: n, setActiveIndex: s, isEmpty: r },
                        } = (0, m.g)(),
                        { formatMessage: c } = (0, j.A)(),
                        d = (0, o.useRef)(null);
                    (0, N.W)({ enabled: !l });
                    let [u, _] = (0, o.useState)(A.$y),
                        h = ((e) => (0 === e.length ? e : Array.from({ length: Math.ceil(22 / e.length) }, () => e).flat()))(a),
                        { primary: v } = (0, D.w)();
                    (0, o.useEffect)(() => {
                        let e = d.current;
                        e && 0 !== a.length && e.realIndex !== n && (e.slideToLoop(n, 0), et(e));
                    }, [n, a.length]);
                    let p = (0, k.c)((e) => {
                            s(e.realIndex);
                        }),
                        b = (0, k.c)((e) => {
                            _(
                                ((e) => {
                                    let t = Math.floor(e / A.QK);
                                    return Math.max(A.hi, Math.min(A.$y, t));
                                })(e.wrapperEl.clientHeight),
                            );
                        }),
                        y = (0, k.c)((e) => {
                            ((d.current = e), et(e));
                        }),
                        x = (0, k.c)((e) => {
                            et(e);
                        }),
                        C = (0, k.c)((e) => {
                            (e.el.classList.remove(S().root_transitioning), s(e.realIndex), et(e));
                        }),
                        I = (0, k.c)((e) => {
                            e.el.classList.add(S().root_transitioning);
                        }),
                        W = (0, k.c)((e, t) => (a) => {
                            e >= 3 && d.current && (a.stopPropagation(), d.current.slideToLoop(t));
                        });
                    return l && r
                        ? (0, i.jsx)(ee, { className: t })
                        : (0, i.jsx)(g.RC, {
                              direction: 'vertical',
                              centeredSlides: !0,
                              loop: !0,
                              loopAdditionalSlides: u,
                              slidesPerView: u,
                              initialSlide: n,
                              allowTouchMove: !1,
                              watchSlidesProgress: !0,
                              modules: [E.Jq, E.FJ, E.U1],
                              a11y: A.Ng,
                              freeMode: !0,
                              mousewheel: A.Nz,
                              className: (0, T.$)(S().root, t),
                              style: { '--wheel-glow-color': v },
                              wrapperClass: S().wrapper,
                              onSwiper: y,
                              onResize: b,
                              onRealIndexChange: p,
                              onSlideChangeTransitionStart: I,
                              onTransitionEnd: C,
                              onProgress: x,
                              tag: 'section',
                              role: 'region',
                              'aria-label': c({ id: 'a11y-regions.wheel' }),
                              'data-test-id': M.e8.wheel.WHEEL_DESKTOP,
                              children: h.map((e, t) => {
                                  let o = w(t, n, h.length),
                                      s = W(o, t);
                                  return (0, i.jsx)(
                                      g.qr,
                                      {
                                          className: S().slide,
                                          'data-test-id': M.e8.wheel.WHEEL_DESKTOP_SLIDE,
                                          inert: e.isDisabled,
                                          onClickCapture: s,
                                          children: (0, i.jsx)(J, {
                                              item: e,
                                              shouldActionOnClick: o < 3,
                                              originalIndex: t % a.length,
                                              objectsCount: a.length,
                                              isShimmerVisible: l,
                                          }),
                                      },
                                      e.getKey(t),
                                  );
                              }),
                          });
                }),
                ei = function (e, t, a) {
                    let i = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3],
                        l = e - t;
                    return i && Math.abs(l) > a / 2 ? (l < 0 ? 'below' : 'above') : l < 0 ? 'above' : 'below';
                };
            var el = a(91796),
                en = a.n(el),
                eo = a(51506),
                es = a(33580);
            let er = [
                { position: 7, opacity: 1 },
                { position: 12, opacity: 0.92 },
                { position: 16, opacity: 0.85 },
                { position: 20, opacity: 0.78 },
                { position: 23, opacity: 0.72 },
                { position: 26, opacity: 0.65 },
                { position: 29, opacity: 0.59 },
                { position: 31, opacity: 0.53 },
                { position: 33, opacity: 0.47 },
                { position: 35, opacity: 0.41 },
                { position: 37, opacity: 0.35 },
                { position: 39, opacity: 0.28 },
                { position: 42, opacity: 0.22 },
                { position: 45, opacity: 0.15 },
                { position: 48, opacity: 0.08 },
                { position: 52, opacity: 0 },
            ];
            var ec = a(28610),
                ed = a.n(ec);
            let em = (e) => {
                let { color: t } = e;
                return (0, i.jsx)('div', {
                    className: ed().root,
                    style: ((e) => {
                        let { h: t, s: a } = (0, es.g8)(e),
                            { r: i, g: l, b: n } = (0, es.E2)(e),
                            o = er
                                .map((e) => {
                                    let { position: t, opacity: a } = e,
                                        o = Math.round(i * a),
                                        s = Math.round(l * a),
                                        r = Math.round(n * a);
                                    return 'rgba('.concat(o, ', ').concat(s, ', ').concat(r, ', ').concat(a, ') ').concat(t, '%');
                                })
                                .join(', ');
                        return {
                            '--petal-fill-gradient': 'linear-gradient(213deg, '.concat(o, ')'),
                            '--petal-stroke-color': 'hsl('.concat(t, ', ').concat(a, '%, 80%)'),
                        };
                    })(t),
                });
            };
            var eu = a(73602),
                e_ = a.n(eu);
            let eh = [B.y.PROMO, B.y.MULTIVIBE],
                ev = [B.y.CONTROL, B.y.CONTROL_ACCENT],
                ep = (0, n.PA)((e) => {
                    let { item: t, originalIndex: a } = e,
                        l = (0, c.L)(() => {
                            switch (t.type) {
                                case L.D.WAVE:
                                    if (t.style === B.y.CONTROL_ACCENT)
                                        return (0, i.jsx)(P.B, {
                                            objectId: t.id,
                                            objectType: s.DomainObjectType.Wave,
                                            objectPosX: a + 1,
                                            objectPosY: 1,
                                            children: (0, i.jsx)(K.L, { item: t }),
                                        });
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: s.DomainObjectType.Wave,
                                        objectPosX: a + 1,
                                        objectPosY: 1,
                                        children: (0, i.jsx)($.p, { item: t }),
                                    });
                                case L.D.ALBUM:
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: s.DomainObjectType.Album,
                                        objectPosX: a + 1,
                                        objectPosY: 1,
                                        children: (0, i.jsx)(U.o, { item: t }),
                                    });
                                case L.D.NON_MUSIC:
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: t.data.album.mainObjectType,
                                        objectPosX: a + 1,
                                        objectPosY: 1,
                                        children: (0, i.jsx)(F.n, { item: t }),
                                    });
                                case L.D.PROMO_LINK:
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: s.DomainObjectType.Link,
                                        objectPosX: a + 1,
                                        objectPosY: 1,
                                        children: (0, i.jsx)(R.G, { item: t }),
                                    });
                                case L.D.SETTING:
                                    return (0, i.jsx)(P.B, {
                                        objectId: t.id,
                                        objectType: s.DomainObjectType.Link,
                                        objectPosX: a + 1,
                                        objectPosY: 1,
                                        children: (0, i.jsx)(H.T, { item: t }),
                                    });
                            }
                        }),
                        n = (0, c.L)(() => {
                            switch (t.type) {
                                case L.D.WAVE:
                                    var e;
                                    return null == (e = t.data.agent) ? void 0 : e.cover.color;
                                case L.D.ALBUM:
                                    return t.data.averageColor;
                                case L.D.NON_MUSIC:
                                    return t.data.album.averageColor;
                                case L.D.PROMO_LINK:
                                    return t.data.color;
                                default:
                                    return;
                            }
                        }),
                        o = (0, c.L)(() => {
                            let e = t.style && eh.some((e) => e === t.style);
                            return n && e ? n : (0, eo.OH)(n).primary;
                        }),
                        r = !t.style || !ev.some((e) => e === t.style);
                    return (0, i.jsxs)('div', {
                        className: (0, T.$)(e_().root, { [e_().root_disabled]: t.isDisabled }),
                        children: [r && (0, i.jsx)(em, { color: o }), (0, i.jsx)('div', { className: e_().content, children: l })],
                    });
                });
            var eb = a(714),
                ey = a.n(eb);
            let ex = () => (0, i.jsx)('div', { className: ey().root, children: (0, i.jsx)('div', { className: ey().petal }) }),
                eC = (e) => {
                    let { className: t } = e;
                    return (0, i.jsx)('div', {
                        className: (0, T.$)(en().root, t),
                        children: (0, i.jsx)('div', {
                            className: en().wrapper,
                            children: Array.from({ length: 6 }).map((e, t) =>
                                (0, i.jsx)(
                                    'div',
                                    {
                                        className: (0, T.$)(
                                            en().slide,
                                            ((e) => {
                                                let t = Math.abs(e - 2),
                                                    a = e < 2 ? 'above' : 'below';
                                                return t < 1
                                                    ? en().slide_active
                                                    : t < 2
                                                      ? (0, T.$)(en().slide_near, en()['slide_near_'.concat(a)])
                                                      : t < 3
                                                        ? (0, T.$)(en().slide_medium, en()['slide_medium_'.concat(a)])
                                                        : (0, T.$)(en().slide_far, en()['slide_far_'.concat(a)]);
                                            })(t),
                                        ),
                                        children: (0, i.jsx)(ex, {}),
                                    },
                                    t,
                                ),
                            ),
                        }),
                    });
                },
                eI = (0, n.PA)((e) => {
                    let { className: t, inert: a, items: l, isShimmerVisible: n } = e,
                        {
                            wheel: { activeIndex: s, setActiveIndex: r },
                        } = (0, m.g)(),
                        { formatMessage: c } = (0, j.A)();
                    (0, N.W)({ enabled: !n });
                    let [d, u] = (0, o.useState)(null),
                        _ = l.filter((e) => e.type !== L.D.BACK_TO_MY_WAVE),
                        h = 3 * _.length,
                        v = (0, k.c)((e) => {
                            r(e.realIndex);
                        }),
                        p = (0, k.c)((e) => {
                            u(e.clickedIndex);
                        }),
                        b = (0, k.c)(() => {
                            u(null);
                        });
                    return n
                        ? (0, i.jsx)(eC, { className: t })
                        : (0, i.jsx)(g.RC, {
                              inert: a,
                              direction: 'horizontal',
                              centeredSlides: !0,
                              slideToClickedSlide: !0,
                              loopAdditionalSlides: 4,
                              slidesPerView: 4,
                              spaceBetween: 0,
                              initialSlide: _.length + 1,
                              modules: [E.Jq, E.U1],
                              a11y: A.Ng,
                              freeMode: { enabled: !0, sticky: !0 },
                              className: (0, T.$)(en().root, t),
                              wrapperClass: en().wrapper,
                              virtualTranslate: !0,
                              onRealIndexChange: v,
                              onTransitionEnd: v,
                              onTap: p,
                              tag: 'section',
                              role: 'region',
                              'aria-label': c({ id: 'a11y-regions.wheel' }),
                              'data-test-id': M.e8.wheel.WHEEL_MOBILE,
                              children: Array.from({ length: h }, (e, t) => {
                                  let a = t % _.length,
                                      l = _[a],
                                      n = Math.floor(t / _.length);
                                  if (void 0 === l) return null;
                                  let o = w(t, s, h, !1),
                                      r = ei(t, s, h, !1);
                                  return (0, i.jsx)(
                                      g.qr,
                                      {
                                          inert: l.isDisabled,
                                          className: (0, T.$)(
                                              en().slide,
                                              ((e, t) =>
                                                  e < 1
                                                      ? en().slide_active
                                                      : e < 2
                                                        ? (0, T.$)(en().slide_near, en()['slide_near_'.concat(t)])
                                                        : e < 3
                                                          ? (0, T.$)(en().slide_medium, en()['slide_medium_'.concat(t)])
                                                          : (0, T.$)(en().slide_far, en()['slide_far_'.concat(t)]))(o, r),
                                              { [en().slide_tap]: t === d },
                                          ),
                                          onAnimationEnd: b,
                                          children: (0, i.jsx)(ep, { item: l, originalIndex: a, objectsCount: _.length }),
                                      },
                                      ''.concat(l.getKey(a), '-').concat(n),
                                  );
                              }),
                          });
                }),
                eT = (0, n.PA)((e) => {
                    let { className: t, inert: a, mobileWheel: n = eI } = e,
                        {
                            wheel: p,
                            settings: { isMobile: b },
                        } = (0, m.g)(),
                        y = (0, d.e)(),
                        x = (0, _.U)(),
                        C = (() => {
                            let e = (0, v.N)().get(h.WA),
                                t = null == e ? void 0 : e.getPassportUid();
                            return (0, o.useMemo)(() => {
                                if (t) {
                                    let e = new I(String(t));
                                    return (e.openDatabase(), e);
                                }
                            }, [t]);
                        })(),
                        T = (0, u.M)();
                    ((0, o.useEffect)(() => {
                        p.setFeedbacksStore(C);
                    }, [p, C]),
                        (0, o.useEffect)(() => {
                            let e = null == y ? void 0 : y.state.queueState.currentEntity.onChange(x);
                            return () => {
                                null == e || e();
                            };
                        }, [y, x, p]),
                        (0, o.useEffect)(() => {
                            if (!p.isNeededToLoad || null === T) return;
                            let e = T.connector.state.connectionState.onChange((e) => {
                                e === l.iv.DISCONNECTED && x();
                            });
                            return () => {
                                null == e || e();
                            };
                        }, [x, p.isNeededToLoad, T]));
                    let j = (0, c.L)(() =>
                        b
                            ? (0, i.jsx)(n, { className: t, inert: a, items: p.items, isShimmerVisible: p.isShimmerVisible })
                            : (0, i.jsx)(ea, { className: t, items: p.items, isShimmerVisible: p.isShimmerVisible }),
                    );
                    return (0, i.jsx)(r.F, {
                        blockId: s.EntityTypes.Wheel,
                        blockType: s.EntityTypes.Wheel,
                        blockPosX: 1,
                        blockPosY: 3,
                        objectsCount: p.items.length,
                        children: j,
                    });
                });
        },
        50601: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN import wheel model lifecycle guard
            var pulseSyncMst = a(40753);
            // for PulseSync: END import wheel model lifecycle guard
            a.d(t, { L: () => k });
            var i = a(88800),
                l = a(65724),
                n = a(84961),
                o = a(53548),
                s = a(21646),
                r = a(52104),
                c = a(84807),
                d = a(17392),
                m = a(18755),
                u = a(24767),
                _ = a(5407),
                h = a(64284),
                v = a(47964),
                p = a(9630),
                b = a(72288),
                y = a(49176),
                x = a(90420),
                C = a(52726),
                I = a(62270),
                T = a.n(I),
                j = a(81877),
                E = a(8990),
                g = a(51993),
                N = a(4803),
                M = a.n(N);
            let k = (0, n.PA)((e) => {
                let { item: t, shouldPlayOnClick: a = !0, onContextPlayback: n } = e,
                    // for PulseSync: BEGIN ignore feedback on disposed wheel models
                    pulseSyncFeedbackModel = e.pulseSyncFeedbackModel ?? t,
                    // for PulseSync: END ignore feedback on disposed wheel models
                    { screen: I } = (0, s.j)(),
                    N = null == I ? void 0 : I.pageIdForFrom,
                    k = (0, _.P)(),
                    { freeAccess: W } = (0, b.g)(),
                    [f, A] = (0, o.useState)(!1),
                    w = (0, r.g)(),
                    D = (0, p.e)(),
                    O = (0, g.U)(),
                    S = (0, m.c)((e) => {
                        // for PulseSync: BEGIN ignore feedback on disposed wheel models
                        e && (0, pulseSyncMst._n)(pulseSyncFeedbackModel) && pulseSyncFeedbackModel.handleFeedbackView();
                        // for PulseSync: END ignore feedback on disposed wheel models
                    }),
                    P = (0, c.D)({ onVisibilityChange: S }),
                    { resetContext: L } = (0, v.B)({ seeds: t.data.seeds, pageIdForFrom: N, blockIdForFrom: ''.concat(h.U.RADIO, '-').concat(h.U.WHEEL) }),
                    B = (0, m.c)(() => {
                        var e;
                        if (!a || k()) return;
                        if (W.isFreeWebUser) return void A(!0);
                        let i = L(t.data.seeds);
                        (null == n || n(i),
                            t.data.seeds.includes(x.yx) &&
                                String(null == D || null == (e = D.state.queueState.currentEntity.value) ? void 0 : e.context.data.meta.id).includes(x.yx) &&
                                O(null == D ? void 0 : D.state.queueState.currentEntity.value, !0),
                            w(),
                            t.handleFeedbackClick());
                    }),
                    U = (0, o.useCallback)(
                        () =>
                            t.data.agent
                                ? (0, i.jsx)('div', {
                                      className: (0, l.$)(M().coverContainer, M().coverContainer_iconCover),
                                      children: (0, i.jsx)(j.B, {
                                          className: (0, l.$)(M().cover, M().important),
                                          src: t.data.agent.cover.uri,
                                          size: 100,
                                          alt: t.data.title,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 'm',
                                          withLoadingIndicator: !1,
                                      }),
                                  })
                                : null,
                        [t.data.agent, t.data.title],
                    ),
                    V = (0, m.c)((e) => {
                        (e.code === y.v.SPACE || e.code === y.v.ENTER) && (e.preventDefault(), B());
                    });
                return (0, i.jsxs)(E.C, {
                    ref: P,
                    className: (0, l.$)(T().root, M().root, M().important),
                    'aria-label': t.data.title,
                    role: 'button',
                    tabIndex: 0,
                    onClick: B,
                    onKeyDown: V,
                    'data-test-id': d.e8.wheel.WHEEL_RESHUFFLE_ITEM,
                    children: [
                        (0, i.jsx)(C.S, {
                            isOpened: f,
                            onOpenChange: A,
                            isEnabled: W.isFreeWebUser,
                            placement: 'bottom',
                            textVariant: 'vibe',
                            vibeTextVariant: t.data.stationType,
                            renderChildren: U,
                        }),
                        (0, i.jsx)('div', {
                            className: M().entityMeta,
                            children: (0, i.jsx)('div', {
                                className: M().titleContainer,
                                children: (0, i.jsx)(u.t, {
                                    className: (0, l.$)(M().title, M().title_accentColor),
                                    variant: 'span',
                                    lineClamp: 4,
                                    'data-test-id': d.e8.wheel.WHEEL_ITEM_TITLE,
                                    children: t.data.title,
                                }),
                            }),
                        }),
                    ],
                });
            });
        },
        51993: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => d });
            var i = a(50987),
                l = a(18755),
                n = a(72288),
                o = a(18593),
                s = a(64485),
                r = a(61655);
            let c = (e) => {
                    let t = e.data.meta;
                    if ('albums' in t) {
                        var a, i, l;
                        return null != (l = null == (i = t.albums) || null == (a = i[0]) ? void 0 : a.type) ? l : s._.ALBUM;
                    }
                    return s._.ALBUM;
                },
                d = () => {
                    let { formatMessage: e } = (0, i.A)(),
                        { wheel: t } = (0, n.g)();
                    return (0, l.c)((a, i) => {
                        let l = ((e) => {
                            var t, a, i, l, n, s;
                            if (!e || 'object' != typeof e) return { type: r.b.EMPTY };
                            let { context: d, entity: m, sourceContext: u } = e,
                                _ = null != u ? u : d,
                                h = null == (t = _.data) ? void 0 : t.type,
                                v = null == (i = _.data) || null == (a = i.meta) ? void 0 : a.id,
                                p = null == (n = m.data) || null == (l = n.meta) ? void 0 : l.id;
                            if (!h || void 0 === v) return { type: r.b.OTHER };
                            switch (h) {
                                case o.K.Album:
                                    return { type: r.b.ALBUM, data: { id: Number(v), trackData: { id: p, albumType: c(m) } } };
                                case o.K.Artist:
                                    return { type: r.b.ARTIST, data: { id: v.toString(), trackData: { id: p, albumType: c(m) } } };
                                case o.K.Playlist: {
                                    let e = d.data,
                                        t =
                                            null != (s = _.data.meta.playlistUuid)
                                                ? s
                                                : (null == e ? void 0 : e.type) === o.K.Playlist && e.meta.id === v
                                                  ? e.meta.playlistUuid
                                                  : void 0;
                                    return { type: r.b.PLAYLIST, data: { playlistUuid: String(null != t ? t : v), trackData: { id: p, albumType: c(m) } } };
                                }
                                case o.K.Vibe:
                                    return { type: r.b.WAVE, data: { seeds: String(v).split(',') } };
                                case o.K.Generative:
                                    return { type: r.b.GENERATIVE };
                                default:
                                    return { type: r.b.OTHER, data: { id: p, albumType: c(m) } };
                            }
                        })(a);
                        t.getData({ context: l, forceFetch: i }, e);
                    });
                };
        },
        58098: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN import wheel model lifecycle guard
            var pulseSyncMst = a(40753);
            // for PulseSync: END import wheel model lifecycle guard
            a.d(t, { G: () => E });
            var i = a(88800),
                l = a(65724),
                n = a(84961),
                o = a(80822),
                s = a(7600),
                r = a(84807),
                c = a(17392),
                d = a(18755),
                m = a(65840),
                u = a(19696),
                _ = a(24767),
                h = a(4370),
                v = a(78940),
                p = a(72288),
                b = a(49176),
                y = a(62270),
                x = a.n(y),
                C = a(81877),
                I = a(8990),
                T = a(4803),
                j = a.n(T);
            let E = (0, n.PA)((e) => {
                var t, a;
                let { item: n, shouldNavigateOnClick: y = !0 } = e,
                    T = (0, s.S)(),
                    { multivibe: E } = (0, p.g)(),
                    g = (0, d.c)((e) => {
                        // for PulseSync: BEGIN ignore feedback on disposed wheel models
                        e && (0, pulseSyncMst._n)(n) && n.handleFeedbackView();
                        // for PulseSync: END ignore feedback on disposed wheel models
                    }),
                    N = n.data.url === h.Z.multivibe.href,
                    M = (0, r.D)({ onVisibilityChange: g }),
                    k = (0, v.Z)(null != (t = n.data.url) ? t : ''),
                    W = (0, m.L)(() =>
                        n.description
                            ? (0, i.jsx)(_.t, {
                                  className: j().description,
                                  variant: 'span',
                                  lineClamp: 1,
                                  'data-test-id': c.e8.wheel.WHEEL_ITEM_DESCRIPTION,
                                  children: n.description,
                              })
                            : null,
                    ),
                    f = (0, d.c)((e) => {
                        var t;
                        y && (N ? E.promoModal.open() : k(e), T({ to: o.AppScreen.Link, deepLink: null != (t = n.data.url) ? t : void 0 }), n.handleFeedbackClick());
                    }),
                    A = (0, d.c)((e) => {
                        (e.code === b.v.SPACE || e.code === b.v.ENTER) && (e.preventDefault(), f());
                    });
                return (0, i.jsxs)(I.C, {
                    ref: M,
                    className: (0, l.$)(x().root, j().root, j().important),
                    'aria-label': ''.concat(n.data.title, ' ').concat(null != (a = n.description) ? a : ''),
                    role: 'link',
                    tabIndex: 0,
                    onClick: f,
                    onKeyDown: A,
                    'data-test-id': c.e8.wheel.WHEEL_PROMO_ITEM,
                    children: [
                        (0, i.jsx)('div', {
                            className: j().coverContainer,
                            children: (0, i.jsx)(C.B, {
                                className: (0, l.$)(j().cover, j().important),
                                src: n.data.cover.uri,
                                size: 100,
                                alt: n.data.title,
                                fit: 'cover',
                                withAvatarReplace: !0,
                                fallbackIconSize: 'm',
                                withLoadingIndicator: !1,
                            }),
                        }),
                        (0, i.jsxs)('div', {
                            className: j().entityMeta,
                            children: [
                                W,
                                (0, i.jsxs)('div', {
                                    className: j().titleContainer,
                                    children: [
                                        (0, i.jsx)(_.t, {
                                            className: j().title,
                                            variant: 'span',
                                            lineClamp: n.description ? 3 : 4,
                                            'data-test-id': c.e8.wheel.WHEEL_ITEM_TITLE,
                                            children: n.data.title,
                                        }),
                                        (0, i.jsx)(u.t, { className: j().icon, variant: 'link_rounded', size: 'xxs' }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                });
            });
        },
        61655: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { b: () => i }),
                (function (e) {
                    ((e.ALBUM = 'ALBUM'),
                        (e.ARTIST = 'ARTIST'),
                        (e.PLAYLIST = 'PLAYLIST'),
                        (e.WAVE = 'WAVE'),
                        (e.CLIP = 'CLIP'),
                        (e.GENERATIVE = 'GENERATIVE'),
                        (e.EMPTY = 'EMPTY'),
                        (e.OTHER = 'OTHER'));
                })(i || (i = {})));
        },
        63190: (e) => {
            e.exports = {
                root: 'WheelBackToMyWaveItem_root__SjYOc',
                root_clickable: 'WheelBackToMyWaveItem_root_clickable__tilHw',
                root_touch: 'WheelBackToMyWaveItem_root_touch__MDZk6',
                cover: 'WheelBackToMyWaveItem_cover__PCh1T',
                cover_round: 'WheelBackToMyWaveItem_cover_round__Bo_EA',
                cover_entity: 'WheelBackToMyWaveItem_cover_entity__r3f8W',
                image: 'WheelBackToMyWaveItem_image__Tl2gq',
                image_waveAgent: 'WheelBackToMyWaveItem_image_waveAgent__zmaLw',
                symbol: 'WheelBackToMyWaveItem_symbol__BQTIx',
                text: 'WheelBackToMyWaveItem_text__U24HA',
                titleRow: 'WheelBackToMyWaveItem_titleRow__qCrvQ',
                title: 'WheelBackToMyWaveItem_title__lUyFP',
                explicitMarkContainer: 'WheelBackToMyWaveItem_explicitMarkContainer__bU2Ko',
                reset: 'WheelBackToMyWaveItem_reset__WgFRW',
                resetIcon: 'WheelBackToMyWaveItem_resetIcon__Stdz_',
            };
        },
        66563: (e, t, a) => {
            'use strict';
            a.d(t, { $y: () => l, Ng: () => o, Nz: () => s, QK: () => n, hi: () => i });
            let i = 4,
                l = 9,
                n = 106,
                o = { slideLabelMessage: '', slideRole: 'listitem' },
                s = { forceToAxis: !0, sensitivity: 0.3 };
        },
        72042: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => s });
            var i = a(4086),
                l = a(41928),
                n = a(72288),
                o = a(97956);
            let s = () => {
                let e = (0, l.N)(),
                    { experiments: t } = (0, n.g)();
                return t.checkExperiment(o.z.WebNextYnisonNewConnector, 'on') ? e.get(i.s_) : e.get(i.by);
            };
        },
        73602: (e) => {
            e.exports = { root: 'WheelMobileItem_root__5jyac', root_disabled: 'WheelMobileItem_root_disabled__CVDgz', content: 'WheelMobileItem_content__I6Wm9' };
        },
        76821: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN import wheel model lifecycle guard
            var pulseSyncMst = a(40753);
            // for PulseSync: END import wheel model lifecycle guard
            a.d(t, { B: () => $ });
            var i = a(88800),
                l = a(84961),
                n = a(53548),
                o = a(62837),
                s = a(61655),
                r = a(51096),
                c = a(99074),
                d = a(18755),
                m = a(10997),
                u = a(72288),
                _ = a(90420),
                h = a(50601),
                v = a(65724),
                p = a(50987),
                b = a(80822),
                y = a(21646),
                x = a(52104),
                C = a(46640),
                I = a(84807),
                T = a(17392),
                j = a(18593),
                E = a(65840),
                g = a(19696),
                N = a(24767),
                M = a(37173),
                k = a(27344),
                W = a(5407),
                f = a(64284),
                A = a(47964),
                w = a(9630),
                D = a(81877),
                O = a(90224),
                S = a(59758),
                P = a(20584),
                L = a(99313),
                B = a(8962);
            let U = (e) => {
                var t, a, i;
                return (
                    (null == e ? void 0 : e.type) === j.K.Vibe &&
                    (0, B._)(null != (i = null == (a = e.meta.session) || null == (t = a.wave) ? void 0 : t.seeds) ? i : e.seeds, [_.M1])
                );
            };
            var V = a(4803),
                F = a.n(V),
                R = a(63190),
                K = a.n(R);
            let H = (0, l.PA)((e) => {
                    var t, a, l, o;
                    let {
                            variant: s,
                            isQ2V: r = !1,
                            shouldHoldPresentation: c,
                            presentationOverride: _,
                            shouldPlayOnClick: h = !0,
                            onClickFeedback: B,
                            onFeedbackView: V,
                            onContextPlayback: R,
                        } = e,
                        { formatMessage: H } = (0, p.A)(),
                        $ = (0, n.useId)(),
                        { screen: Y } = (0, y.j)(),
                        { sonataState: z, vibe: X, freeAccess: q, freePlayerAccess: G, paywall: Q, user: J } = (0, u.g)(),
                        Z = (0, w.e)(),
                        ee = null == Z ? void 0 : Z.state.queueState.currentEntity,
                        et = (0, n.useCallback)(
                            (e) => {
                                var t;
                                return null != (t = null == ee ? void 0 : ee.onChange(e)) ? t : () => void 0;
                            },
                            [ee],
                        ),
                        ea = (0, n.useSyncExternalStore)(
                            et,
                            () => (null == ee ? void 0 : ee.value),
                            () => void 0,
                        ),
                        ei = (0, W.P)(),
                        el = (0, x.g)(),
                        en = (0, C.D)(),
                        { togglePlay: eo, resetContext: es } = (0, A.B)({
                            seeds: null != (a = null == (t = X.meta) ? void 0 : t.seeds) ? a : [],
                            pageIdForFrom: null == Y ? void 0 : Y.pageIdForFrom,
                            blockIdForFrom: ''.concat(f.U.RADIO, '-').concat(f.U.WHEEL),
                            onPlayInterrupted: () => G.showRestrictionModal(M.W.Interrupted),
                        }),
                        er = null == ea ? void 0 : ea.context.data,
                        ec = er ? _ : void 0,
                        ed = !!er && !U(er),
                        em = !er && !z.entityMeta,
                        eu = !!Z && h && !c && (ed || em),
                        e_ =
                            !ec && ed
                                ? ((e, t) => {
                                      var a, i, l, n, o, s, r, c;
                                      let d = null == e ? void 0 : e.sourceContextType;
                                      if (
                                          (d && d !== P.h.BASED_ON_ENTITY_BY_DEFAULT
                                              ? d
                                              : ((e) => {
                                                    if ((null == e ? void 0 : e.type) === j.K.Various && e.overrideContextType === S.b.Search) return P.h.SEARCH;
                                                })(e)) === P.h.SEARCH
                                      )
                                          return {
                                              title: t({ id: 'entity-names.search' }),
                                              coverUri: 'avatars.mds.yandex.net/get-music-misc/2419084/img.6b1fbeaf4349044fef4f3f70/%%',
                                          };
                                      switch (null == e ? void 0 : e.type) {
                                          case j.K.Album:
                                              return { title: e.meta.title || t({ id: 'entity-names.album' }), coverUri: e.meta.coverUri };
                                          case j.K.Artist:
                                              return {
                                                  title: (null == (a = e.meta.artist) ? void 0 : a.name) || t({ id: 'entity-names.artist' }),
                                                  coverUri: null == (l = e.meta.artist) || null == (i = l.cover) ? void 0 : i.uri,
                                                  roundCover: !0,
                                              };
                                          case j.K.Playlist:
                                              return {
                                                  title: e.meta.title || t({ id: 'entity-names.playlist' }),
                                                  coverUri:
                                                      (null == (n = e.meta.cover) ? void 0 : n.uri) ||
                                                      (null == (s = e.meta.cover) || null == (o = s.itemsUri) ? void 0 : o[0]),
                                              };
                                          case j.K.Generative:
                                              return {
                                                  title: e.meta.title || t({ id: 'entity-names.generative' }),
                                                  coverUri: 'avatars.mds.yandex.net/get-music-misc/34161/img.6b1fcb65c15a7b1c2ed130bb/%%',
                                              };
                                          case j.K.Vibe:
                                              return {
                                                  title: (null == (c = e.meta.session) || null == (r = c.wave) ? void 0 : r.name) || t({ id: 'entity-names.my-vibe' }),
                                              };
                                          case j.K.Various:
                                              if (e.meta.id === L.H.DISLIKED_TRACKS)
                                                  return {
                                                      title: t({ id: 'entity-names.collection' }),
                                                      coverUri: 'avatars.mds.yandex.net/get-music-misc/2413828/img.6b20f443441a341357eebc22/%%',
                                                  };
                                              return { title: e.meta.title || t({ id: 'entity-names.my-vibe' }), coverUri: e.meta.coverUri };
                                          default:
                                              return { title: t({ id: 'entity-names.my-vibe' }) };
                                      }
                                  })(er, H)
                                : void 0,
                        eh = ec
                            ? !ec.waveAgentCover
                            : (null == er ? void 0 : er.type) === j.K.Album ||
                              (null == er ? void 0 : er.type) === j.K.Artist ||
                              (null == er ? void 0 : er.type) === j.K.Playlist,
                        ev = {
                            title: (null == ec ? void 0 : ec.title) || (null == e_ ? void 0 : e_.title) || H({ id: 'entity-names.my-vibe' }),
                            explicitMark: null == ec ? void 0 : ec.explicitMark,
                            coverUri: (null == ec ? void 0 : ec.coverUri) || (null == e_ ? void 0 : e_.coverUri),
                            roundCover: null != (l = null == ec ? void 0 : ec.roundCover) ? l : null == e_ ? void 0 : e_.roundCover,
                            waveAgentCover: null != (o = null == ec ? void 0 : ec.waveAgentCover) ? o : (null == er ? void 0 : er.type) === j.K.Vibe,
                            entityCover: eh,
                            isQ2vCover: r,
                            showReset: ed,
                        },
                        ep = (0, n.useRef)(ev),
                        eb = c ? ep.current : ev;
                    (0, m.o)(() => {
                        c || (ep.current = ev);
                    }, [c, ev]);
                    let { title: ey, explicitMark: ex, coverUri: eC, roundCover: eI, waveAgentCover: eT, entityCover: ej, isQ2vCover: eE, showReset: eg } = eb,
                        eN = H({ id: 'interface-actions.reset-my-vibe-settings' }),
                        eM = (0, d.c)((e) => {
                            e && (null == V || V());
                        }),
                        ek = (0, I.D)({ onVisibilityChange: eM }),
                        eW = (0, d.c)(() => {
                            var e;
                            if (!h || !Z || c) return;
                            let t = null == (e = Z.state.queueState.currentEntity.value) ? void 0 : e.context.data,
                                a = !!t && !U(t);
                            if (X.isApplying || (!a && (t || z.entityMeta)) || ei()) return;
                            if (q.isVibeStartRestricted) return void Q.modal.open();
                            (!t && J.isAuthorized && en({ actionType: b.ActionType.Play, userInteractionType: b.UserInteractionType.Tap }), el(), null == B || B());
                            let i = a ? es() : eo();
                            null == R || R(i);
                        }),
                        ef = (0, E.L)(() =>
                            eE
                                ? (0, i.jsx)(k.N, {
                                      variant: 'faceCover',
                                      agentCoverUri: eC,
                                      className: K().image,
                                      fit: 'contain',
                                      size: 100,
                                      'data-test-id': T.S7.ENTITY_COVER_IMAGE,
                                  })
                                : eC
                                  ? (0, i.jsx)(D.B, {
                                        alt: '',
                                        className: (0, v.$)(K().image, { [K().image_waveAgent]: eT }),
                                        fit: 'cover',
                                        size: 100,
                                        src: eC,
                                        withAvatarReplace: !0,
                                        withLoadingIndicator: !1,
                                    })
                                  : (0, i.jsx)(D.B, {
                                        alt: '',
                                        className: K().symbol,
                                        fit: 'contain',
                                        size: 100,
                                        src: 'avatars.mds.yandex.net/get-music-misc/34161/img.6b1a92f14349044fef4f3a7a/%%',
                                        withAvatarReplace: !0,
                                        withLoadingIndicator: !1,
                                    }),
                        );
                    return (0, i.jsxs)('button', {
                        ref: ek,
                        'aria-describedby': ex ? $ : void 0,
                        'aria-disabled': !eu,
                        'aria-label': eg ? H({ id: 'interface-actions.reset-context' }, { context: ey }) : em ? H({ id: 'vibe-actions.aria-label-play' }) : void 0,
                        className: (0, v.$)(K().root, { [K().root_clickable]: eu, [K().root_touch]: 'touch' === s }),
                        onClick: eW,
                        tabIndex: eu ? void 0 : -1,
                        type: 'button',
                        'data-test-id': T.e8.wheel.WHEEL_BACK_TO_MY_WAVE_ITEM,
                        children: [
                            (0, i.jsx)('span', {
                                className: (0, v.$)(F().coverContainer, K().cover, { [K().cover_round]: eI, [K().cover_entity]: !eE && eC && ej }),
                                children: ef,
                            }),
                            (0, i.jsxs)('span', {
                                className: K().text,
                                children: [
                                    (0, i.jsxs)('span', {
                                        className: K().titleRow,
                                        children: [
                                            (0, i.jsx)(N.t, {
                                                className: K().title,
                                                variant: 'span',
                                                lineClamp: 2,
                                                'data-test-id': T.e8.wheel.WHEEL_ITEM_TITLE,
                                                children: ey,
                                            }),
                                            ex &&
                                                (0, i.jsxs)(i.Fragment, {
                                                    children: [
                                                        (0, i.jsx)(O.N, {
                                                            className: F().explicitMark,
                                                            containerClassName: K().explicitMarkContainer,
                                                            getDescriptionTexts: ex.getDescriptionTexts,
                                                            variant: ex.variant,
                                                        }),
                                                        (0, i.jsx)('span', { id: $, hidden: !0, children: H({ id: 'extra-explicit.explicit-mark' }) }),
                                                    ],
                                                }),
                                        ],
                                    }),
                                    eg &&
                                        (0, i.jsxs)('span', {
                                            className: K().reset,
                                            children: [(0, i.jsx)(g.t, { className: K().resetIcon, variant: 'close_filled', size: 'xs' }), eN],
                                        }),
                                ],
                            }),
                        ],
                    });
                }),
                $ = (0, l.PA)((e) => {
                    var t, a, l;
                    let { item: v, variant: p, shouldPlayOnClick: b = !0, onContextPlayback: y } = e,
                        { lumen: x, vibe: C, wheel: I } = (0, u.g)(),
                        [T, j] = (0, n.useState)(!1),
                        E = I.getCurrentBackToMyWaveData(v),
                        g = C.isApplying || I.isLoading || v !== I.currentBackToMyWaveItem,
                        N = 'desktop' === p ? I.wheelId : void 0,
                        M = (null == E ? void 0 : E.contextType) === s.b.WAVE,
                        k = v.style === r.y.CONTROL_ACCENT && M && E.seeds.length > 0,
                        W = (0, n.useRef)({ itemKey: N, isReshuffle: k }),
                        f = g && W.current.itemKey === N,
                        A = f ? W.current.isReshuffle : k,
                        w = I.isCurrentBackToMyWaveQ2V,
                        D = w && x.isEnabled && x.isNeededToLoad;
                    ((0, m.o)(() => {
                        f || (W.current = { itemKey: N, isReshuffle: k });
                    }, [k, N, f]),
                        (0, n.useEffect)(() => {
                            D && x.getData();
                        }, [x, D]));
                    let O = (0, d.c)((e) => {
                            j(!0);
                            let t = () => {
                                j(!1);
                            };
                            (e.then(t, t), null == y || y(e));
                        }),
                        S = v.data;
                    if (A && (null == S ? void 0 : S.contextType) === s.b.WAVE)
                        return (0, i.jsx)(
                            h.L,
                            {
                                item: { data: S, handleFeedbackView: v.handleFeedbackView, handleFeedbackClick: v.handleFeedbackClick },
                                // for PulseSync: BEGIN ignore feedback on disposed wheel models
                                pulseSyncFeedbackModel: v,
                                // for PulseSync: END ignore feedback on disposed wheel models
                                shouldPlayOnClick: b && !g && !T,
                                onContextPlayback: O,
                            },
                            N,
                        );
                    let P = M && E.pinId === _.M1,
                        L = (null == E ? void 0 : E.contextType) === s.b.ARTIST,
                        B = M && (null == (t = E.agent) ? void 0 : t.entityType) === c.h.ARTIST,
                        U = L ? E.name : null == E ? void 0 : E.title,
                        V = M ? (null == (a = E.agent) ? void 0 : a.cover.uri) : null == E ? void 0 : E.coverUri,
                        F = L || (null == E ? void 0 : E.contextType) === s.b.ALBUM ? E : void 0,
                        R = null != (l = null == F ? void 0 : F.explicitDisclaimer) ? l : (null == F ? void 0 : F.isExplicit) ? o.JU.E : void 0;
                    return (0, i.jsx)(
                        H,
                        {
                            variant: p,
                            shouldHoldPresentation: g,
                            isQ2V: w,
                            presentationOverride: E && {
                                title: P ? void 0 : U,
                                coverUri: P ? void 0 : V,
                                roundCover: L || B,
                                waveAgentCover: M && !B,
                                explicitMark: F && R ? { variant: R, getDescriptionTexts: F.getDescriptionTexts } : void 0,
                            },
                            shouldPlayOnClick: b,
                            onContextPlayback: y,
                            onClickFeedback: v.handleFeedbackClick,
                            // for PulseSync: BEGIN ignore feedback on disposed wheel models
                            onFeedbackView: () => (0, pulseSyncMst._n)(v) && v.handleFeedbackView(),
                            // for PulseSync: END ignore feedback on disposed wheel models
                        },
                        N,
                    );
                });
        },
        83579: (e) => {
            function t() {}
            ((t.prototype = {
                on: function (e, t, a) {
                    var i = this.e || (this.e = {});
                    return ((i[e] || (i[e] = [])).push({ fn: t, ctx: a }), this);
                },
                once: function (e, t, a) {
                    var i = this;
                    function l() {
                        (i.off(e, l), t.apply(a, arguments));
                    }
                    return ((l._ = t), this.on(e, l, a));
                },
                emit: function (e) {
                    for (var t = [].slice.call(arguments, 1), a = ((this.e || (this.e = {}))[e] || []).slice(), i = 0, l = a.length; i < l; i++)
                        a[i].fn.apply(a[i].ctx, t);
                    return this;
                },
                off: function (e, t) {
                    var a = this.e || (this.e = {}),
                        i = a[e],
                        l = [];
                    if (i && t) for (var n = 0, o = i.length; n < o; n++) i[n].fn !== t && i[n].fn._ !== t && l.push(i[n]);
                    return (l.length ? (a[e] = l) : delete a[e], this);
                },
            }),
                (e.exports = t),
                (e.exports.TinyEmitter = t));
        },
        87156: (e, t, a) => {
            'use strict';
            a.d(t, { e: () => d });
            var i = a(53548),
                l = a(44361),
                n = a(18755),
                o = a(72346),
                s = a(72288),
                r = a(97956),
                c = a(28675);
            let d = (e) => {
                let { item: t, ref: a } = e,
                    { experiments: d, settings: m, wheel: u, user: _ } = (0, s.g)(),
                    h = (0, l.Mn)(),
                    [v, p] = (0, i.useState)(!1),
                    b = d.checkExperiment(r.z.WebNextWaveLikesAndShares, 'on') && !u.isShimmerVisible && (0, c.Y)(t),
                    y = b && (!m.isMobile || _.isAuthorized),
                    x = (0, n.c)(() => {
                        y && (h && 'allowClick' in h && (h.allowClick = !1), p(!0));
                    }),
                    { ref: C, reset: I } = (0, o.H)({ ref: a, disabled: !y || !m.isMobile, allowMouse: !1, onLongPress: x }),
                    T = (0, n.c)((e) => {
                        (p(e && y), e || I());
                    });
                return (
                    (0, i.useEffect)(() => {
                        y || (p(!1), I());
                    }, [y, I]),
                    { ref: C, isEnabled: b, isOpened: v && y, isTouch: m.isMobile, onOpenChange: T }
                );
            };
        },
        91796: (e) => {
            e.exports = {
                root: 'WheelMobile_root__VUNd_',
                wrapper: 'WheelMobile_wrapper__0eVMy',
                slide: 'WheelMobile_slide__weOOY',
                slide_active: 'WheelMobile_slide_active__h6xns',
                slide_near_above: 'WheelMobile_slide_near_above__YBxTV',
                slide_near_below: 'WheelMobile_slide_near_below__PjcpN',
                slide_medium_above: 'WheelMobile_slide_medium_above__2DKCg',
                slide_medium_below: 'WheelMobile_slide_medium_below__ZSCwN',
                slide_far: 'WheelMobile_slide_far__a_kSv',
                slide_far_above: 'WheelMobile_slide_far_above__DQ0zl',
                slide_far_below: 'WheelMobile_slide_far_below__V8_OD',
                slide_tap: 'WheelMobile_slide_tap__lD3Xp',
                'tap-scale': 'WheelMobile_tap-scale__B0SdO',
            };
        },
        93061: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN import wheel model lifecycle guard
            var pulseSyncMst = a(40753);
            // for PulseSync: END import wheel model lifecycle guard
            a.d(t, { n: () => W });
            var i = a(88800),
                l = a(65724),
                n = a(84961),
                o = a(21646),
                s = a(52104),
                r = a(84807),
                c = a(17392),
                d = a(18593),
                m = a(18755),
                u = a(65840),
                _ = a(24767),
                h = a(60757),
                v = a(29008),
                p = a(5407),
                b = a(84384),
                y = a(39079),
                x = a(9630),
                C = a(62270),
                I = a.n(C),
                T = a(90224),
                j = a(8990),
                E = a(39267),
                g = a(87156),
                N = a(12198),
                M = a(4803),
                k = a.n(M);
            let W = (0, n.PA)((e) => {
                let { item: t, shouldPlayOnClick: a = !0 } = e,
                    { album: n, resumeFrom: C } = t.data,
                    { trackId: M, startPositionSec: W } = C,
                    f = (0, x.e)(),
                    { screen: A } = (0, o.j)(),
                    { from: w } = (0, b.f)({ pageId: null == A ? void 0 : A.pageIdForFrom }),
                    D = (0, v.r)(n.type),
                    O = (0, p.P)(),
                    S = (0, s.g)(),
                    P = ''.concat(D, ' ').concat(n.title),
                    L = (0, m.c)((e) => {
                        // for PulseSync: BEGIN ignore feedback on disposed wheel models
                        e && (0, pulseSyncMst._n)(t) && t.handleFeedbackView();
                        // for PulseSync: END ignore feedback on disposed wheel models
                    }),
                    B = (0, r.D)({ onVisibilityChange: L }),
                    U = (0, g.e)({ item: t, ref: B }),
                    V = (0, u.L)(() =>
                        U.isEnabled
                            ? (0, i.jsx)(N.z, { item: t, isOpened: U.isOpened, onOpenChange: U.onOpenChange, isTouch: U.isTouch, className: k().menuControl })
                            : null,
                    ),
                    {
                        isPlaying: F,
                        isCurrent: R,
                        togglePlay: K,
                    } = (0, y.D)({
                        playContextParams: { contextData: { type: d.K.Album, meta: { id: n.id }, from: w }, loadContextMeta: !0, queueParams: { entityId: M } },
                        entityId: ''.concat(M, ':').concat(n.id),
                    }),
                    H = (0, m.c)(async () => {
                        (await K(), !R && f && (await f.setProgress(W)));
                    }),
                    $ = (0, h.c)({ album: n, callback: H }),
                    Y = (0, m.c)(() => {
                        a && (O() || ($(), F || S(), t.handleFeedbackClick()));
                    }),
                    z = (0, u.L)(() =>
                        t.description
                            ? (0, i.jsx)(_.t, {
                                  className: k().description,
                                  variant: 'span',
                                  lineClamp: 1,
                                  'data-test-id': c.e8.wheel.WHEEL_ITEM_DESCRIPTION,
                                  children: t.description,
                              })
                            : null,
                    );
                return (0, i.jsxs)(j.C, {
                    ref: U.ref,
                    className: (0, l.$)(I().root, k().root, k().important, {
                        [k().root_withMenu]: U.isEnabled,
                        [k().root_withDesktopMenu]: U.isEnabled && !U.isTouch,
                        [k().root_menuOpened]: U.isOpened,
                    }),
                    'aria-label': P,
                    onClick: Y,
                    'data-test-id': c.e8.wheel.WHEEL_NON_MUSIC_ITEM,
                    children: [
                        (0, i.jsx)('div', {
                            className: k().coverContainer,
                            children: (0, i.jsx)(E.q, {
                                isAvailable: n.isAvailable,
                                isDisliked: !1,
                                coverUri: n.coverUri,
                                title: n.title,
                                className: (0, l.$)(I().playButtonCell, k().cover, k().important),
                                coverClassName: k().innerCover,
                                alt: P,
                                radius: 'xs',
                                playButtonIconSize: 'l',
                                fallbackIconSize: 'm',
                                onPlayButtonClick: Y,
                                isPlaying: F,
                                isCurrent: R,
                            }),
                        }),
                        (0, i.jsxs)('div', {
                            className: k().entityMeta,
                            children: [
                                z,
                                (0, i.jsxs)('div', {
                                    className: k().titleContainer,
                                    children: [
                                        (0, i.jsx)(_.t, {
                                            className: k().title,
                                            variant: 'span',
                                            lineClamp: t.description ? 3 : 4,
                                            'data-test-id': c.e8.wheel.WHEEL_ITEM_TITLE,
                                            children: n.title,
                                        }),
                                        n.explicitDisclaimer &&
                                            (0, i.jsx)(T.N, {
                                                className: k().explicitMark,
                                                containerClassName: k().explicitMarkContainer,
                                                getDescriptionTexts: n.getDescriptionTexts,
                                                variant: n.explicitDisclaimer,
                                            }),
                                        V,
                                    ],
                                }),
                            ],
                        }),
                    ],
                });
            });
        },
    },
]);

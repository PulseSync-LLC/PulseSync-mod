(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6939],
    {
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
        10270: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => c });
            var o = i(56949),
                a = i(53548),
                n = i(18755),
                r = i(44230),
                s = i(72288);
            let l = { width: 400, height: 400 },
                c = (e) => {
                    let { count: t, getEstimateSize: i, getItemKey: c, gap: _, containerRef: m, overscan: d = 2, useVirtualizerMeasurement: b } = e,
                        {
                            settings: { isMobile: u },
                        } = (0, s.g)(),
                        { contentScrollRef: p } = (0, r.g)(),
                        v = (0, a.useRef)(new Map()),
                        x = (0, a.useRef)(void 0),
                        g = {
                            count: t,
                            gap: _,
                            getItemKey: c,
                            estimateSize: (e) => {
                                let t = v.current.get(String(e));
                                return null != t ? t : i(e);
                            },
                            overscan: d,
                            initialRect: l,
                            isScrollingResetDelay: 50,
                            scrollMargin: ((e, t, i, o) => {
                                if (!t) return 0;
                                let a = t.getBoundingClientRect().top;
                                return e && 1 ? a + window.scrollY : !e && i ? a - (o ? i.getBoundingClientRect().top + i.clientTop : 0) + i.scrollTop : 0;
                            })(u, m, p, b),
                        },
                        h = (0, o.XW)(g),
                        C = (0, o.Te)({ ...g, getScrollElement: () => p, initialOffset: null == p ? void 0 : p.scrollTop }),
                        R = u ? h : C;
                    b &&
                        (R.shouldAdjustScrollPositionOnItemSizeChange = (e) => {
                            let { scrollElement: t } = R;
                            if (!t) return !1;
                            let i = 'scrollY' in t ? t.scrollY : t.scrollTop;
                            return e.start < i && e.end <= i;
                        });
                    let S = (0, n.c)(() => {
                        R.measure();
                    });
                    return (
                        (0, a.useEffect)(() => {
                            b ||
                                x.current ||
                                (x.current = new ResizeObserver((e) => {
                                    let t = !1;
                                    (e.forEach((e) => {
                                        let i = e.target.getAttribute('data-index');
                                        if (e.target && i) {
                                            let o = e.contentRect.height;
                                            o && o !== v.current.get(i) && (v.current.set(i, e.contentRect.height), (t = !0));
                                        }
                                    }),
                                        t && S());
                                }));
                        }, [S, b]),
                        { virtualizer: R, resizeObserver: x.current }
                    );
                };
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => w });
            var o = i(88800),
                a = i(65724),
                n = i(84961),
                r = i(53548),
                s = i(74648);
            i(30282);
            var l = i(80822),
                c = i(78126),
                _ = i(17533),
                m = i(37848),
                d = i(31006),
                b = i(19696),
                u = i(97674),
                p = i(24767),
                v = i(44230),
                x = i(4370),
                g = i(72288),
                h = i(97956),
                C = i(16689),
                R = i(74402),
                S = i(78940);
            let N = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var M = i(96856),
                y = i.n(M);
            let A = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                    { slam: r } = (0, g.g)(),
                    { contentRef: l } = (0, v.g)(),
                    c = (0, S.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, o.jsxs)('div', {
                    className: (0, a.$)(y().root, t),
                    children: [
                        i &&
                            (0, o.jsx)(C.L, {
                                withBackwardFallback: '/',
                                className: (0, a.$)(y().navigation, { [y().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, o.jsxs)('div', {
                            className: (0, a.$)(y().content, { [y().content_shrink]: !i }),
                            children: [
                                (0, o.jsx)(R._, { className: y().image, src: N.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, o.jsxs)('div', {
                                    className: y().message,
                                    children: [
                                        (0, o.jsx)(u.t, {
                                            className: y().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, o.jsx)(s.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, o.jsx)(p.t, {
                                            className: y().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, o.jsx)(s.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                r.hasDownloadedTracks &&
                                    (0, o.jsx)(d.t, {
                                        className: y().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, o.jsx)(p.t, {
                                            className: y().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, o.jsx)(s.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var j = i(9184),
                T = i.n(j);
            let f = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                        m = (0, r.useContext)(g.P),
                        { contentRef: R } = (0, v.g)(),
                        S = null == m ? void 0 : m.experiments.checkExperiment(h.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let N = (0, _.I)(),
                        M = (0, r.useCallback)(() => {
                            (N({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [N]);
                    return S
                        ? (0, o.jsx)(A, { className: t, withBackwardControl: i, onBack: n })
                        : (0, o.jsxs)('div', {
                              className: (0, a.$)(T().root, t),
                              children: [
                                  i &&
                                      (0, o.jsx)(C.L, {
                                          withBackwardFallback: '/',
                                          className: (0, a.$)(T().navigation, { [T().navigation_desktop]: !R }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, o.jsxs)('div', {
                                      className: (0, a.$)(T().content, { [T().content_shrink]: !i }),
                                      children: [
                                          (0, o.jsx)(b.t, { className: T().icon, variant: 'attention', size: 'xxl' }),
                                          (0, o.jsx)(u.t, {
                                              className: (0, a.$)(T().title, T().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, o.jsx)(s.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, o.jsxs)(p.t, {
                                              className: (0, a.$)(T().text, T().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, o.jsx)(s.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, o.jsx)(d.t, {
                                              onClick: M,
                                              className: T().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, o.jsxs)(p.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, o.jsx)(s.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                w = (e) =>
                    (0, o.jsx)(m.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, o.jsx)(f, { ...e }),
                    });
            w.displayName = 'SomethingWentWrong';
        },
        40887: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => m });
            var o = i(88800),
                a = i(53548),
                n = i(50987),
                r = i(18755),
                s = i(29595),
                l = i(74965),
                c = i(27506),
                _ = i(66943);
            let m = (e) => {
                let { room: t, onRoomSuccessExit: i } = e,
                    [m, d] = (0, a.useState)(!1),
                    { notify: b } = (0, l.l)(),
                    u = (0, a.useRef)(!1),
                    { formatMessage: p } = (0, n.A)();
                return {
                    exitVibeRoom: (0, r.c)(async () => {
                        t &&
                            !u.current &&
                            (d(!0),
                            (u.current = !0),
                            (await t.exitRoom({ roomId: t.id })) === c.F.ERROR
                                ? b((0, o.jsx)(_.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: s.u.ERROR })
                                : i(t.id),
                            d(!1),
                            (u.current = !1));
                    }),
                    isPending: m,
                };
            };
        },
        41153: (e) => {
            e.exports = { root_mobile: 'VibeRoomContextMenu_root_mobile__mH0PT' };
        },
        42789: (e) => {
            e.exports = {
                root: 'VibeRoomCard_root__5_iia',
                root_mobile: 'VibeRoomCard_root_mobile__v2PVq',
                cardWrapper: 'VibeRoomCard_cardWrapper__SjvtK',
                cardWrapper_mobile: 'VibeRoomCard_cardWrapper_mobile__Zq5mQ',
                roomInfo: 'VibeRoomCard_roomInfo__OH814',
                roomInfo_mobile: 'VibeRoomCard_roomInfo_mobile__q49k2',
                unavailableStatus: 'VibeRoomCard_unavailableStatus___TRYU',
                unavailableStatusDot: 'VibeRoomCard_unavailableStatusDot__HhbgW',
                roomName: 'VibeRoomCard_roomName__vMTor',
                roomName_disabled: 'VibeRoomCard_roomName_disabled__ADQ3G',
                roomName_mobile: 'VibeRoomCard_roomName_mobile__AcCl_',
                textField: 'VibeRoomCard_textField__SZ7Nw',
                avatarsWrapper: 'VibeRoomCard_avatarsWrapper__y7_Rm',
                avatarsWrapper_mobile: 'VibeRoomCard_avatarsWrapper_mobile__jGyAN',
                avatarsWrapper_visible: 'VibeRoomCard_avatarsWrapper_visible__RCg1b',
                avatarsWrapper_disabled: 'VibeRoomCard_avatarsWrapper_disabled__P_0ea',
                playingAnimation: 'VibeRoomCard_playingAnimation__biX8D',
                cardControls: 'VibeRoomCard_cardControls__ffMym',
                control: 'VibeRoomCard_control__QKRAh',
                playControl: 'VibeRoomCard_playControl__DnQ9O',
                menuControl: 'VibeRoomCard_menuControl__KwpDi',
                pinControl: 'VibeRoomCard_pinControl__C3epe',
                menuControl_mobile: 'VibeRoomCard_menuControl_mobile__VsaOD',
                pinControl_mobile: 'VibeRoomCard_pinControl_mobile__5gVK6',
            };
        },
        43378: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => _ });
            var o = i(88800),
                a = i(65724),
                n = i(1952),
                r = i(72288),
                s = i(76524),
                l = i(80769),
                c = i.n(l);
            let _ = (e) => {
                let { isActive: t, className: i, 'aria-label': l, withMobileLayout: _ = !1 } = e,
                    {
                        settings: { isMobile: m },
                    } = (0, r.g)(),
                    d = _ && m;
                return (0, o.jsxs)('div', {
                    'aria-label': l,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, a.$)(c().root, { [c().root_mobile]: d }, i),
                    children: [
                        (0, o.jsxs)('div', {
                            className: (0, a.$)(c().coverContainer, { [c().coverContainer_mobile]: d }),
                            children: [
                                (0, o.jsx)(s.b, { align: 'back', children: (0, o.jsx)(n.W, { isActive: t, className: c().avatarShimmer, radius: 'round' }) }),
                                (0, o.jsx)(s.b, { align: 'front', children: (0, o.jsx)(n.W, { isActive: t, className: c().avatarShimmer, radius: 'round' }) }),
                            ],
                        }),
                        (0, o.jsx)('div', {
                            className: (0, a.$)(c().infoContainer, { [c().infoContainer_mobile]: d }),
                            children: (0, o.jsx)(n.W, { isActive: t, className: (0, a.$)(c().title, { [c().title_mobile]: d }), radius: 's' }),
                        }),
                    ],
                });
            };
        },
        47674: (e) => {
            e.exports = {
                root: 'MultivibeShowPromoModalButton_root__IVPw7',
                root_mobile: 'MultivibeShowPromoModalButton_root_mobile__WRav6',
                button: 'MultivibeShowPromoModalButton_button__FIPMr',
                button_mobile: 'MultivibeShowPromoModalButton_button_mobile__27mpZ',
                surface: 'MultivibeShowPromoModalButton_surface__moFgc',
                icon: 'MultivibeShowPromoModalButton_icon__Sq7Vg',
                title: 'MultivibeShowPromoModalButton_title__0ZG_f',
                titleWrapper: 'MultivibeShowPromoModalButton_titleWrapper__GNMdJ',
                title_mobile: 'MultivibeShowPromoModalButton_title_mobile__qZ_tH',
                content_linesCount_1: 'MultivibeShowPromoModalButton_content_linesCount_1__YfsBl',
                content_linesCount_2: 'MultivibeShowPromoModalButton_content_linesCount_2__AC_t8',
                content_linesCount_3: 'MultivibeShowPromoModalButton_content_linesCount_3___wDV_',
                content_linesCount_4: 'MultivibeShowPromoModalButton_content_linesCount_4__BuNw_',
            };
        },
        49176: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => o });
            var o = (function (e) {
                return ((e.SPACE = 'Space'), (e.ENTER = 'Enter'), (e.ESCAPE = 'Escape'), e);
            })({});
        },
        56475: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => d });
            var o = i(88800),
                a = i(53548),
                n = i(50987),
                r = i(18755),
                s = i(29595),
                l = i(74965),
                c = i(72288),
                _ = i(27506),
                m = i(66943);
            let d = (e, t) => {
                let { multivibe: i } = (0, c.g)(),
                    [d, b] = (0, a.useState)(!1),
                    { notify: u } = (0, l.l)(),
                    p = (0, a.useRef)(!1),
                    { formatMessage: v } = (0, n.A)();
                return {
                    editVibeRoom: (0, r.c)(async (a) => {
                        if (!e || p.current) return;
                        (b(!0), (p.current = !0));
                        let n = e.name;
                        ((await e.editRoom({ roomId: e.id, name: a })) === _.F.ERROR
                            ? u((0, o.jsx)(m.h, { error: v({ id: 'error-messages.error-during-action' }) }), { containerId: s.u.ERROR })
                            : (null == n ? void 0 : n.trim()) !== a.trim() && i.renameContextMenuRoom(e.id, a.trim(), t),
                            b(!1),
                            (p.current = !1));
                    }),
                    isPending: d,
                };
            };
        },
        63087: (e) => {
            e.exports = { surface: 'VibeRoomMemberAvatar_surface__L4WU2', overlay: 'VibeRoomMemberAvatar_overlay__9adN4', image: 'VibeRoomMemberAvatar_image__g4AsX' };
        },
        76524: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => s });
            var o = i(88800),
                a = i(65724),
                n = i(82892),
                r = i.n(n);
            let s = (e) => {
                let { align: t, children: i, overlay: n, isDisabled: s = !1, className: l, surfaceClassName: c, overlayClassName: _ } = e,
                    m = 'back' === t;
                return (0, o.jsxs)('span', {
                    className: (0, a.$)(r().root, m ? r().root_back : r().root_front, l),
                    children: [
                        (0, o.jsxs)('span', {
                            className: (0, a.$)(r().circle, { [r().circle_back]: m, [r().circle_disabled]: s }),
                            children: [(0, o.jsx)('span', { className: (0, a.$)(r().surface, c), children: i }), _ && (0, o.jsx)('span', { className: _ })],
                        }),
                        n,
                    ],
                });
            };
        },
        76830: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => h });
            var o = i(88800),
                a = i(65724),
                n = i(84961),
                r = i(50987),
                s = i(74648),
                l = i(80822),
                c = i(7600),
                _ = i(17392),
                m = i(18755),
                d = i(31006),
                b = i(19696),
                u = i(24767),
                p = i(72288),
                v = i(76524),
                x = i(47674),
                g = i.n(x);
            let h = (0, n.PA)((e) => {
                let { withMobileLayout: t } = e,
                    {
                        settings: { isMobile: i },
                        multivibe: n,
                    } = (0, p.g)(),
                    { formatMessage: x } = (0, r.A)(),
                    h = (0, c.S)(),
                    C = t && i,
                    R = (0, m.c)(() => {
                        (h({ to: l.AppScreen.MultivibeSendingInvitationScreen }), n.promoModal.open());
                    });
                return (0, o.jsxs)('div', {
                    className: (0, a.$)(g().root, { [g().root_mobile]: C }),
                    'data-test-id': _.Kq.multivibe.MULTIVIBE_SHOW_PROMO_MODAL_CARD,
                    children: [
                        (0, o.jsxs)(d.t, {
                            className: (0, a.$)(g().button, { [g().button_mobile]: C }),
                            'aria-label': x({ id: 'interface-actions.create' }),
                            onClick: R,
                            variant: 'text',
                            isBlock: !0,
                            withRipple: !1,
                            withHover: !1,
                            'data-test-id': _.Kq.multivibe.MULTIVIBE_SHOW_PROMO_MODAL_BUTTON,
                            children: [
                                (0, o.jsx)(v.b, { align: 'back', surfaceClassName: g().surface }),
                                (0, o.jsx)(v.b, {
                                    align: 'front',
                                    surfaceClassName: g().surface,
                                    children: (0, o.jsx)(b.t, { variant: 'add', size: C ? 'xxxs' : 'l', className: g().icon }),
                                }),
                            ],
                        }),
                        (0, o.jsx)('div', {
                            className: g().titleWrapper,
                            children: (0, o.jsx)(u.t, {
                                variant: 'div',
                                type: 'entity',
                                size: 'm',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                className: (0, a.$)(g().title, { [g().title_mobile]: C }),
                                children: (0, o.jsx)(s.A, { id: 'interface-actions.create' }),
                            }),
                        }),
                    ],
                });
            });
        },
        80769: (e) => {
            e.exports = {
                root: 'VibeRoomCardShimmer_root__lG3e3',
                root_mobile: 'VibeRoomCardShimmer_root_mobile__A462e',
                coverContainer: 'VibeRoomCardShimmer_coverContainer__dBb9G',
                coverContainer_mobile: 'VibeRoomCardShimmer_coverContainer_mobile__fcRcH',
                avatarShimmer: 'VibeRoomCardShimmer_avatarShimmer__ZHbcX',
                infoContainer: 'VibeRoomCardShimmer_infoContainer__WxMcd',
                infoContainer_mobile: 'VibeRoomCardShimmer_infoContainer_mobile__DJYX6',
                title: 'VibeRoomCardShimmer_title__X_5k3',
                title_mobile: 'VibeRoomCardShimmer_title_mobile___I56b',
            };
        },
        82892: (e) => {
            e.exports = {
                root: 'VibeRoomMemberAvatarSlot_root__0id8R',
                root_back: 'VibeRoomMemberAvatarSlot_root_back__whzaT',
                root_front: 'VibeRoomMemberAvatarSlot_root_front__ZAlv_',
                surface: 'VibeRoomMemberAvatarSlot_surface__Ylq3t',
                circle: 'VibeRoomMemberAvatarSlot_circle__N0n0t',
                circle_back: 'VibeRoomMemberAvatarSlot_circle_back__XNqs4',
                circle_disabled: 'VibeRoomMemberAvatarSlot_circle_disabled__KTcAv',
            };
        },
        88102: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => Y });
            var o = i(88800),
                a = i(65724),
                n = i(84961),
                r = i(53548),
                s = i(50987),
                l = i(74648),
                c = i(80822),
                _ = i(21646),
                m = i(84807),
                d = i(52104),
                b = i(46640),
                u = i(7600),
                p = i(17392),
                v = i(18755),
                x = i(65840),
                g = i(25005),
                h = i(71142),
                C = i(24767),
                R = i(5407),
                S = i(55693),
                N = i(47964),
                M = i(72288),
                y = i(49176),
                A = i(56862),
                j = i(16704),
                T = i(34945),
                f = i(59378),
                w = i(56475),
                k = i(16112),
                V = i(37848),
                P = i(19696),
                O = i(42551),
                I = i(98427),
                E = i(95210),
                W = i(40887),
                B = i(41153),
                D = i.n(B),
                U = i(78126),
                z = i(89718);
            let F = (0, n.PA)((e) => {
                    let { room: t, isRenamePending: i, onRenameClick: a, onPinClick: n, onExitClick: r, isExitPending: s } = e,
                        l = (0, b.D)();
                    (0, U.u)();
                    let _ = (0, v.c)(async () => {
                            (l({ actionType: c.ActionType.Pin, userInteractionType: c.UserInteractionType.Tap }), await n());
                        }),
                        m = (0, v.c)(async () => {
                            (l({ actionType: c.ActionType.Remove, userInteractionType: c.UserInteractionType.Tap }), await r());
                        });
                    return (0, o.jsx)(z.J, {
                        vibe: t.wave,
                        isDisabled: t.isDisabled,
                        onRenameClick: a,
                        isRenamePending: i,
                        onPinClick: _,
                        onExitClick: m,
                        isExitPending: s,
                    });
                }),
                L = (0, n.PA)((e) => {
                    let { room: t, onOpenChange: i, onRenameClick: n, isRenamePending: r, onRoomSuccessExit: l, open: _, className: m, ...d } = e,
                        {
                            settings: { isMobile: b },
                        } = (0, M.g)(),
                        { formatMessage: u } = (0, s.A)(),
                        v = (0, k.A)(t.wave),
                        { exitVibeRoom: x, isPending: g } = (0, W.J)({ room: t, onRoomSuccessExit: l });
                    return (
                        (0, E.N)(_),
                        (0, o.jsx)(O.W1, {
                            ...d,
                            isMobile: b,
                            offsetOptions: 10,
                            open: _,
                            onOpenChange: i,
                            ariaLabel: u({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: p.OA.vibe.VIBE_ROOM_CONTEXT_MENU,
                            size: 's',
                            icon: (0, o.jsx)(P.t, { size: 'xxs', variant: 'more' }),
                            color: 'secondary',
                            variant: 'default',
                            className: m,
                            menuClassName: (0, a.$)(D().root, { [D().root_mobile]: b }),
                            children: (0, o.jsx)(V.a, {
                                shouldTrackIncomingDeeplink: !1,
                                pageId: c.AppScreen.MultivibeActionScreen,
                                pageIdForFrom: I.b.MULTIVIBE_ACTION_SCREEN,
                                pageStyle: c.PageStyles.Sheet,
                                pagePlacement: c.PagePlacements.Bottom,
                                children: (0, o.jsx)(F, { room: t, onRenameClick: n, isRenamePending: r, onPinClick: v, onExitClick: x, isExitPending: g }),
                            }),
                        })
                    );
                });
            var $ = i(81877),
                H = i(76524),
                K = i(63087),
                X = i.n(K);
            let G = (e) => {
                let { align: t, controls: i, src: a, isDisabled: n = !1, isMobileLayout: r = !1 } = e;
                return (0, o.jsx)(H.b, {
                    align: t,
                    isDisabled: n,
                    overlay: i,
                    surfaceClassName: X().surface,
                    overlayClassName: X().overlay,
                    children: (0, o.jsx)($.B, {
                        size: 200,
                        fit: 'cover',
                        className: X().image,
                        src: a,
                        withSrcSet: !1,
                        alt: '',
                        withAvatarReplace: !0,
                        fallbackIconSize: r ? 'xxxs' : 'l',
                    }),
                });
            };
            var Z = i(42789),
                q = i.n(Z);
            let Y = (0, n.PA)((e) => {
                var t, i, n, V, P;
                let { room: O, contentLinesCount: I = 3, className: E, withMobileLayout: W = !1, onRoomSuccessExit: B } = e,
                    { screen: D } = (0, _.j)(),
                    U = null == D ? void 0 : D.pageIdForFrom,
                    z = (0, m.D)(),
                    {
                        settings: { isMobile: F },
                        multivibe: $,
                        user: H,
                        freeAccess: K,
                    } = (0, M.g)(),
                    X = (0, R.P)(),
                    { sendPlaySearchFeedback: Z } = (0, S.z)(),
                    [Y, J] = (0, r.useState)(!1),
                    Q = (0, k.A)(O.wave),
                    ee = (0, d.g)(),
                    et = (0, b.D)(),
                    ei = (0, u.S)(),
                    { state: eo, setState: ea } = (0, g.e)(!1),
                    { state: en, setState: er } = (0, g.e)(!1),
                    { state: es, toggleTrue: el, toggleFalse: ec } = (0, g.e)(!1),
                    { formatMessage: e_ } = (0, s.A)(),
                    { editVibeRoom: em, isPending: ed } = (0, w.h)(O, null == (t = O.wave) ? void 0 : t.seeds),
                    eb = W && F,
                    eu = (es || eo || en) && !F,
                    {
                        isPlaying: ep,
                        isPaused: ev,
                        togglePlay: ex,
                    } = (0, N.B)({ seeds: null != (P = null == (i = O.wave) ? void 0 : i.seeds) ? P : [], pageIdForFrom: U, blockIdForFrom: c.EntityTypes.Multiwave }),
                    eg = eb && !O.isDisabled && (ep || ev),
                    eh = (0, v.c)(() => {
                        !(O.isDisabled || X()) &&
                            (K.isVibeStartRestricted ||
                                (Y || ep || (J(!0), null == Z || Z()),
                                ex(),
                                ep || ee(),
                                et({ actionType: ep ? c.ActionType.Pause : c.ActionType.Play, userInteractionType: c.UserInteractionType.Tap })));
                    }),
                    eC = (0, v.c)(async () => {
                        (et({ actionType: c.ActionType.Pin, userInteractionType: c.UserInteractionType.Tap }), await Q());
                    }),
                    eR = (0, v.c)(() => {
                        if (O.isDisabled) {
                            ($.setDisabledRoomId(O.id), $.disabledRoomInfoModal.open(), ei({ to: c.AppScreen.MultivibeUnifiedScreen }));
                            return;
                        }
                        F && eh();
                    }),
                    eS = (0, v.c)((e) => {
                        (e && ei({ to: c.AppScreen.MultivibeActionScreen, objectType: c.DomainObjectType.Link }), ea(e), er(e));
                    }),
                    eN = (0, v.c)((e) => {
                        e.target === e.currentTarget && (e.code === y.v.SPACE || e.code === y.v.ENTER) && (e.preventDefault(), eR());
                    }),
                    [eM, ey] = (0, r.useState)(!1),
                    eA = (0, r.useCallback)(
                        (e) => {
                            (ey(!1), em(e), et({ actionType: c.ActionType.Rename, userInteractionType: c.UserInteractionType.Tap }));
                        },
                        [em, et, ey],
                    ),
                    ej = (0, r.useCallback)(() => {
                        (ey(!0), ei({ to: c.AppScreen.MultivibeRenameScreen }));
                    }, [ei, ey]),
                    eT = (0, x.L)(() =>
                        (0, o.jsx)(
                            L,
                            {
                                room: O,
                                onOpenChange: eS,
                                open: eo,
                                isRenamePending: ed,
                                onRenameClick: ej,
                                returnFocus: !eM,
                                className: (0, a.$)(q().menuControl, q().control, { [q().menuControl_mobile]: eb }),
                                onRoomSuccessExit: B,
                                'data-test-id': p.OA.vibe.VIBE_ROOM_CONTEXT_MENU_BUTTON,
                            },
                            O.getKey('VibeRoomContextMenu'),
                        ),
                    ),
                    ef = (0, x.L)(() => {
                        if (!O.isDisabled)
                            return (0, o.jsx)(
                                j.D,
                                {
                                    isPlaying: ep,
                                    onClick: eh,
                                    className: (0, a.$)(q().playControl, q().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                },
                                O.getKey('PlayButton'),
                            );
                    }),
                    ew = (0, x.L)(() => {
                        var e;
                        if (!O.isDisabled)
                            return (0, o.jsx)(
                                A.O,
                                {
                                    isPinned: null == (e = O.wave) ? void 0 : e.isPinned,
                                    onClick: eC,
                                    className: (0, a.$)(q().pinControl, q().control, { [q().pinControl_mobile]: eb }),
                                    withRipple: !1,
                                },
                                O.getKey('PinButton'),
                            );
                    }),
                    ek = O.isDisabled ? e_({ id: 'multivibe.room-status-disabled' }) : e_({ id: 'multivibe.room-status-enabled' }),
                    eV = e_({ id: 'entity-names.vibe-room-name' }, { name: O.name, status: ek }),
                    eP = O.owner.cover.uri,
                    eO = null == (n = O.members[0]) ? void 0 : n.cover.uri,
                    eI = (null == (V = O.owner) ? void 0 : V.uid) && O.owner.uid === H.puid,
                    eE = eI ? eP : eO,
                    eW = eI ? eO : eP,
                    eB = (0, x.L)(() =>
                        (0, o.jsxs)('div', {
                            className: (0, a.$)(q().avatarsWrapper, {
                                [q().avatarsWrapper_mobile]: eb,
                                [q().avatarsWrapper_disabled]: O.isDisabled,
                                [q().avatarsWrapper_visible]: eu,
                            }),
                            children: [
                                (0, o.jsx)(G, {
                                    align: 'back',
                                    isDisabled: O.isDisabled,
                                    isMobileLayout: eb,
                                    src: eE,
                                    controls: (0, o.jsx)(h.h, { isVisible: eu, className: q().cardControls, radius: 'round', pinControl: ew }),
                                }),
                                (0, o.jsx)(G, {
                                    align: 'front',
                                    isDisabled: O.isDisabled,
                                    isMobileLayout: eb,
                                    src: eW,
                                    controls: (0, o.jsx)(h.h, { isVisible: eu, className: q().cardControls, radius: 'round', playControl: ef, menuControl: eT }),
                                }),
                                eg && (0, o.jsx)(T.P, { stopAnimation: ev, className: q().playingAnimation }),
                            ],
                        }),
                    ),
                    eD = (0, x.L)(() =>
                        O.isDisabled
                            ? (0, o.jsxs)('span', {
                                  className: q().unavailableStatus,
                                  'data-test-id': p.OA.vibe.VIBE_ROOM_UNAVAILABLE_STATUS,
                                  children: [
                                      (0, o.jsx)('span', { className: q().unavailableStatusDot }),
                                      (0, o.jsx)(C.t, {
                                          variant: 'div',
                                          type: 'entity',
                                          size: 'xs',
                                          weight: 'medium',
                                          lineClamp: 1,
                                          children: (0, o.jsx)(l.A, { id: 'multivibe.room-unavailable' }),
                                      }),
                                  ],
                              })
                            : null,
                    ),
                    eU = (0, x.L)(() =>
                        eM
                            ? (0, o.jsx)('div', {
                                  className: q().textFieldContainer,
                                  children: (0, o.jsx)(f.A, {
                                      text: O.name,
                                      className: q().textField,
                                      onChangeFinish: eA,
                                      maxTextLength: 200,
                                      minTextLength: 1,
                                      placeholder: e_({ id: 'vibe-actions.enter-title' }),
                                      shouldFinishOnKeyPress: !0,
                                      'data-test-id': p.OA.vibe.VIBE_ROOM_RENAME_INPUT,
                                  }),
                              })
                            : (0, o.jsx)(C.t, {
                                  variant: 'div',
                                  type: 'entity',
                                  size: 'm',
                                  weight: 'medium',
                                  lineClamp: O.isDisabled ? 1 : 2,
                                  className: (0, a.$)(q().roomName, { [q().roomName_disabled]: O.isDisabled, [q().roomName_mobile]: eb }),
                                  'data-test-id': p.OA.vibe.VIBE_ROOM_NAME,
                                  children: O.name,
                              }),
                    );
                return (0, o.jsxs)(h.M, {
                    ref: z,
                    className: (0, a.$)(q().root, { [q().root_mobile]: eb }, E),
                    contentLinesCount: eb ? 2 : I,
                    textPosition: eb ? 'left' : 'center',
                    wrapperClassName: (0, a.$)(q().cardWrapper, { [q().cardWrapper_mobile]: eb }),
                    view: eB,
                    'aria-label': eV,
                    tabIndex: 0,
                    onClick: eR,
                    onKeyDown: eN,
                    onFocus: el,
                    onMouseEnter: el,
                    onMouseLeave: ec,
                    onBlur: ec,
                    'data-test-id': p.OA.vibe.VIBE_ROOM_CARD,
                    children: [(0, o.jsxs)('div', { className: (0, a.$)(q().roomInfo, { [q().roomInfo_mobile]: eb }), 'aria-hidden': !0, children: [eU, eD] }), eb && eT],
                });
            });
        },
        89718: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => d });
            var o = i(88800),
                a = i(84961),
                n = i(74648),
                r = i(17392),
                s = i(19696),
                l = i(42551),
                c = i(81038),
                _ = i(72288),
                m = i(27817);
            let d = (0, a.PA)((e) => {
                let { vibe: t, isDisabled: i, onRenameClick: a, isRenamePending: d, onPinClick: b, onExitClick: u, isExitPending: p, className: v } = e,
                    {
                        settings: { isMobile: x },
                    } = (0, _.g)();
                return (0, o.jsxs)(o.Fragment, {
                    children: [
                        !i && !x && (0, o.jsx)(m.L, { className: v, onClick: b, isPinned: null == t ? void 0 : t.isPinned }),
                        !i &&
                            !x &&
                            (0, o.jsx)(l.Dr, {
                                className: v,
                                icon: (0, o.jsx)(s.t, { variant: 'edit', size: 'xxs' }),
                                onClick: a,
                                disabled: d,
                                spinner: d ? (0, o.jsx)(c.y, { size: 'xs' }) : void 0,
                                'data-test-id': r.OA.vibe.VIBE_ROOM_CONTEXT_MENU_RENAME_BUTTON,
                                children: (0, o.jsx)(n.A, { id: 'interface-actions.rename' }),
                            }),
                        (0, o.jsx)(l.Dr, {
                            className: v,
                            icon: (0, o.jsx)(s.t, { variant: 'bucket', size: 'xxs' }),
                            onClick: u,
                            disabled: p,
                            spinner: p ? (0, o.jsx)(c.y, { size: 'xs' }) : void 0,
                            'data-test-id': r.OA.vibe.VIBE_ROOM_CONTEXT_MENU_EXIT_BUTTON,
                            children: (0, o.jsx)(n.A, { id: 'interface-actions.delete-multivibe' }),
                        }),
                    ],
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
    },
]);

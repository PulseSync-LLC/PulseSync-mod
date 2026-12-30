(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7062],
    {
        1698: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => a });
            var r = i(88800),
                l = i(37770);
            let a = (e) => {
                let {
                    isActive: t,
                    itemClassName: i,
                    round: a,
                    centered: s,
                    withInfo: n,
                    count: o = 10,
                    shimmerClassName: c,
                    linesCount: d,
                    'aria-label': u,
                    withSubcover: p,
                } = e;
                return Array.from(Array(o).keys()).map((e) =>
                    (0, r.jsx)(
                        l.V,
                        { isActive: t, linesCount: d, className: i, round: a, centered: s, withInfo: n, withSubcover: p, 'aria-label': u, shimmerClassName: c },
                        e,
                    ),
                );
            };
        },
        2180: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 29242));
        },
        3150: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => r });
            var r = (function (e) {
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
        6322: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var r = i(88800),
                l = i(15077),
                a = i(33719);
            let s = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(a.k, {
                    closeToast: i,
                    entityVariant: l.c.PLAYLIST,
                    entityUrl: t.url,
                    coverUri: t.coverUri,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            };
        },
        9492: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => _ });
            var r = i(88800),
                l = i(65724),
                a = i(53548),
                s = i(50987),
                n = i(74648),
                o = i(17392),
                c = i(31006),
                d = i(19696),
                u = i(24767),
                p = i(59304),
                m = i(4044),
                y = i.n(m);
            let _ = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    m = (0, a.useRef)(null),
                    { formatMessage: _ } = (0, s.A)();
                (0, a.useEffect)(() => {
                    var e;
                    null == (e = m.current) || e.focus({ preventScroll: !0 });
                }, []);
                let g = (0, a.useMemo)(
                    () =>
                        (0, r.jsxs)('div', {
                            className: y().message,
                            'data-test-id': o.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, r.jsx)(u.t, {
                                    className: y().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, r.jsx)(n.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, r.jsx)(c.t, {
                                    ref: m,
                                    className: y().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': _({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, r.jsx)(d.t, { variant: 'reset', size: 'xxs', className: y().icon }),
                                }),
                            ],
                        }),
                    [_, t],
                );
                return (0, r.jsx)(p.$, { className: (0, l.$)(y().root, y().important), message: g, closeToast: i });
            };
        },
        9618: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => a });
            var r = i(53548),
                l = i(72288);
            let a = () => {
                var e;
                let {
                        modals: { buySubscriptionModal: t },
                        user: i,
                        settings: a,
                        familyInvite: s,
                        freeAccess: n,
                    } = (0, l.g)(),
                    o = null == (e = a.browserInfo) ? void 0 : e.isTouch,
                    c = s.modal.isOpened;
                return (0, r.useMemo)(
                    () => ({
                        showBuySubscriptionModal: t.open,
                        hideBuySubscriptionModal: t.close,
                        shouldShowBuySubscriptionModal: (n.isFreeWebUser || !i.isAuthorized) && !!o && !c,
                    }),
                    [t.close, t.open, n.isFreeWebUser, o, i.isAuthorized, c],
                );
            };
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
        14567: (e, t) => {
            (e.exports = function (e, t, r, l) {
                return JSON.stringify(e, i(t, l), r);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    r = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + r.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (l, a) {
                        if (i.length > 0) {
                            var s = i.indexOf(this);
                            (~s ? i.splice(s + 1) : i.push(this), ~s ? r.splice(s, 1 / 0, l) : r.push(l), ~i.indexOf(a) && (a = t.call(this, l, a)));
                        } else i.push(a);
                        return null == e ? a : e.call(this, l, a);
                    }
                );
            }
        },
        15425: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => o });
            var r = i(88800),
                l = i(74648),
                a = i(17392),
                s = i(19696),
                n = i(42551);
            let o = (e) => {
                let { onClick: t, className: i, disabled: o } = e;
                return (0, r.jsx)(n.Dr, {
                    className: i,
                    onClick: t,
                    icon: (0, r.jsx)(s.t, { variant: 'trailer', size: 'xxs' }),
                    disabled: o,
                    'data-test-id': a.S7.CONTEXT_MENU_TRAILER_BUTTON,
                    children: (0, r.jsx)(l.A, { id: 'entity-names.trailer' }),
                });
            };
        },
        15979: (e) => {
            e.exports = {
                message: 'EditorsFeaturesNotification_message__Q__9v',
                text: 'EditorsFeaturesNotification_text__b79yA',
                title: 'EditorsFeaturesNotification_title__BuJZ_',
                link: 'EditorsFeaturesNotification_link__deYjx',
                playlistTitle: 'EditorsFeaturesNotification_playlistTitle__Hv7bZ',
                image: 'EditorsFeaturesNotification_image__AidPK',
            };
        },
        16434: (e) => {
            e.exports = {
                root: 'VirtualScroll_root__pCptn',
                root_scrolling: 'VirtualScroll_root_scrolling__dsQ6K',
                root_notScrolling: 'VirtualScroll_root_notScrolling__x4qdd',
                scroller_withFooter: 'VirtualScroll_scroller_withFooter__ntDaU',
                scroller_withHeader: 'VirtualScroll_scroller_withHeader__9yzCK',
                scroller_withForceScroll: 'VirtualScroll_scroller_withForceScroll__w7q1L',
            };
        },
        17533: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var r = i(53548),
                l = i(97342),
                a = i(58779),
                s = i(21450),
                n = i(98504),
                o = i(64179),
                c = i(21646),
                d = i(61647);
            let u = (0, a.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(s.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: a } = (0, c.j)();
                return (0, d.c)((r) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, l.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(a ?? n.Ve),
                        });
                });
            });
        },
        17657: (e) => {
            e.exports = {
                root: 'PlaylistCard_root__i3pR4',
                srTitleLink: 'PlaylistCard_srTitleLink__Gg2Dy',
                controls: 'PlaylistCard_controls__Ej8Rz',
                cover: 'PlaylistCard_cover__tpK5L',
                coverBlock: 'PlaylistCard_coverBlock__1slsN',
                image: 'PlaylistCard_image__Li6oy',
                titleLink: 'PlaylistCard_titleLink__H8qEc',
                artists: 'PlaylistCard_artists__HtVIF',
                artistLink: 'PlaylistCard_artistLink__jx3KB',
                playButton: 'PlaylistCard_playButton__eaduk',
                likeButton: 'PlaylistCard_likeButton__RYXJz',
                menuButton: 'PlaylistCard_menuButton__jFcWr',
                pinButton: 'PlaylistCard_pinButton__jhWnL',
                trailerButton: 'PlaylistCard_trailerButton__Qjg_U',
                control: 'PlaylistCard_control__73YUq',
            };
        },
        22505: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => U });
            var r = i(88800),
                l = i(84961),
                a = i(50987),
                s = i(30282),
                n = i(17392),
                o = i(42551),
                c = i(72288),
                d = i(46936),
                u = i(53548),
                p = i(29595),
                m = i(74965),
                y = i(27506),
                _ = i(74648),
                g = i(24767),
                x = i(59304),
                h = i(52424),
                v = i.n(h);
            let f = (e) => {
                    let { closeToast: t } = e;
                    return (0, r.jsx)(x.$, {
                        message: (0, r.jsx)(g.t, {
                            className: v().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, r.jsx)(_.A, { id: 'playlist-errors.failed-part-tracks-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                },
                C = (e) => {
                    let { closeToast: t } = e;
                    return (0, r.jsx)(x.$, {
                        message: (0, r.jsx)(g.t, {
                            className: v().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, r.jsx)(_.A, { id: 'playlist-errors.failed-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                };
            var L = i(15979),
                A = i.n(L);
            let E = (e) => {
                    let { closeToast: t } = e;
                    return (0, r.jsx)(x.$, {
                        message: (0, r.jsx)(g.t, {
                            variant: 'div',
                            size: 'm',
                            className: A().text,
                            children: (0, r.jsx)(_.A, { id: 'notifications-info.xlsx-success' }),
                        }),
                        closeToast: t,
                        coverRadius: 's',
                    });
                },
                T = () =>
                    (0, r.jsx)(x.$, {
                        message: (0, r.jsx)(g.t, {
                            variant: 'div',
                            size: 'm',
                            className: A().text,
                            children: (0, r.jsx)(_.A, { id: 'notifications-info.xlsx-loading' }),
                        }),
                        coverRadius: 's',
                    }),
                R = function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 40,
                        { fullscreenPlayer: t, playlist: i } = (0, c.g)(),
                        { notify: l, dismiss: a } = (0, m.l)(),
                        s = (0, u.useRef)(null),
                        n = t.isOpened ? p.u.FULLSCREEN_INFO : p.u.INFO;
                    return (0, u.useCallback)(async () => {
                        ((s.current = l((0, r.jsx)(T, {}), { containerId: n, autoClose: !1 })),
                            await i.editorFeature.getAllPlaylistItems({ batchSize: e }),
                            (await i.editorFeature.exportToExcel()) === y.F.OK
                                ? i.areAllTracksUploaded
                                    ? l((0, r.jsx)(E, {}), { containerId: n })
                                    : l((0, r.jsx)(f, {}), { containerId: t.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR, autoClose: !1 })
                                : l((0, r.jsx)(C, {}), { containerId: t.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR, autoClose: !1 }),
                            a({ notificationId: s.current, forceClose: !0 }));
                    }, [e, a, t.isOpened, n, l, i.areAllTracksUploaded, i.editorFeature]);
                };
            var P = i(65724),
                S = i(19696),
                j = i(74406),
                I = i.n(j);
            let N = (e) => {
                    let { text: t, onClick: i, isDisabled: l, className: a, isActive: s, 'aria-label': n } = e;
                    return (0, r.jsxs)(o.Dr, {
                        className: (0, P.$)(a, I().menuItem),
                        onClick: i,
                        disabled: l,
                        isSubMenu: !0,
                        children: [
                            (0, r.jsx)(g.t, { variant: 'div', size: 'm', lineClamp: 1, children: t }),
                            s && (0, r.jsx)(S.t, { className: I().icon, size: 'xxxs', variant: 'check', 'aria-label': n }),
                        ],
                    });
                },
                k = (0, l.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowDuplicate: t, shouldShowDuplicate: i } = e,
                        { formatMessage: l } = (0, a.A)();
                    return (0, r.jsx)(N, {
                        'aria-label': l({ id: 'entity-names.editor-feature-is-show' }),
                        text: l({ id: 'interface-actions.show-duplicates' }),
                        onClick: t,
                        isActive: i,
                    });
                }),
                O = (0, l.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowGenre: t, shouldShowGenre: i } = e,
                        { formatMessage: l } = (0, a.A)();
                    return (0, r.jsx)(N, {
                        'aria-label': l({ id: 'entity-names.editor-feature-is-show' }),
                        text: l({ id: 'interface-actions.show-genres' }),
                        onClick: t,
                        isActive: i,
                    });
                }),
                Y = (0, l.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowMajor: t, shouldShowMajor: i } = e,
                        { formatMessage: l } = (0, a.A)();
                    return (0, r.jsx)(N, {
                        'aria-label': l({ id: 'entity-names.editor-feature-is-show' }),
                        text: l({ id: 'interface-actions.show-majors' }),
                        onClick: t,
                        isActive: i,
                    });
                });
            var b = i(58390),
                M = i(18755);
            let D = (0, l.PA)((e) => {
                    let { adminUrl: t } = e;
                    (0, b.useRouter)();
                    let i = (0, M.c)(() => {
                        window.open(t, '_blank');
                    });
                    return (0, r.jsx)(o.Dr, {
                        onClick: i,
                        isSubMenu: !0,
                        children: (0, r.jsx)(g.t, { variant: 'div', size: 'm', lineClamp: 1, children: (0, r.jsx)(_.A, { id: 'interface-actions.navigate-to-admin' }) }),
                    });
                }),
                U = (0, l.PA)((e) => {
                    let { entityVariant: t, adminUrl: i, withPlaylistPageFeatures: l, className: u, isDisabled: p } = e,
                        {
                            settings: { isMobile: m },
                        } = (0, c.g)(),
                        { formatMessage: y } = (0, a.A)();
                    R();
                    let _ = t === d.D.PLAYLIST && l,
                        g = t === d.D.PLAYLIST && l,
                        x = t === d.D.PLAYLIST && l,
                        h = t === d.D.PLAYLIST && l;
                    return (0, r.jsxs)(o.W1, {
                        label: y({ id: 'interface-actions.editorial-tools' }),
                        menuClassName: u,
                        offsetOptions: 3,
                        isMobile: m,
                        disabled: p,
                        'data-test-id': n.OA.playlist.CONTEXT_MENU_EDITOR_FEATURES_BUTTON,
                        children: [i && (0, r.jsx)(D, { adminUrl: i }), _ && (0, r.jsx)(Y, {}), g && (0, r.jsx)(O, {}), x && (0, r.jsx)(k, {}), h && !s.NN && 0],
                    });
                });
        },
        23877: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Q: () => l, c: () => r }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(r || (r = {})));
            let l = { [r.ERROR]: 'error', [r.WARNING]: 'warn', [r.INFO]: 'info', [r.DEBUG]: 'debug', [r.TRACE]: 'trace' };
        },
        24460: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => p });
            var r = i(88800),
                l = i(96706),
                a = i(53548),
                s = i(50987),
                n = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(6322);
            let p = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: p } = (0, s.A)(),
                    [m, y] = (0, a.useState)(!1);
                return (0, a.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(d.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                    if (m) return;
                    let a = { ...(0, l.HO)(e), url: e.url, isPinned: !e.isPinned };
                    y(!0);
                    let s = await e.togglePin();
                    (y(!1),
                        s
                            ? i((0, r.jsx)(u.l, { playlist: a }), { containerId: n.u.INFO })
                            : i((0, r.jsx)(d.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: n.u.ERROR }));
                }, [t.isAuthorized, m, e, i, p]);
            };
        },
        25354: (e, t, i) => {
            'use strict';
            i.d(t, { El: () => n, I7: () => o, K$: () => s, cM: () => d, fZ: () => l, tA: () => a, vX: () => r, xi: () => c });
            let r = 16,
                l = 16,
                a = 315,
                s = 170,
                n = 270,
                o = 7,
                c = 30,
                d = 30;
        },
        29242: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => V }));
            var r = i(88800),
                l = i(53548),
                a = i(58390),
                s = i(65724),
                n = i(84961),
                o = i(50987),
                c = i(80822),
                d = i(94394),
                u = i(37848),
                p = i(31266),
                m = i(17392),
                y = i(97674),
                _ = i(14847),
                g = i(69630),
                x = i(43861),
                h = i(64284),
                v = i(98427),
                f = i(46422),
                C = i(44230),
                L = i(37670),
                A = i(34961),
                E = i(53892),
                T = i(72288),
                R = i(54320),
                P = i(98904),
                S = i(60266),
                j = i(93317),
                I = i(37770),
                N = i(79418),
                k = i(25354),
                O = i(30144),
                Y = i(324),
                b = i(46511),
                M = i(13012),
                D = i(57297),
                U = i(2218),
                w = i(77863),
                F = i(45383),
                K = i(40883);
            async function z(e, t) {
                let { locale: i, fullUrl: r, url: l, tld: a, host: s } = t,
                    n = await (0, b.W)(i),
                    o = e.title.fullTitle,
                    c = n({ id: 'metadata.genre-title' }, { genreTitle: o }),
                    d = (0, K.f)({ genreTitle: o, messageFormatter: n }),
                    u = new URL(''.concat('', '/meta/og-image.png'), 'https://'.concat(s)).href;
                return {
                    title: c,
                    description: d,
                    openGraph: (0, D.i)({
                        ogTitle: (0, M.N)(o),
                        ogDescription: d,
                        fullUrl: null != r ? r : '',
                        locale: i,
                        siteName: n({ id: 'metadata.yandex-music' }),
                        ogImage: u,
                    }),
                    twitter: (0, U.H)({ cardType: w.W.APP, title: c, url: null != l ? l : '', appName: n({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, Y.X)({
                        additional: { tld: a, url: null != l ? l : '', fullUrl: null != r ? r : '', host: s },
                        appName: n({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, F.S)('/genre/:metatagId/playlists', t.tld, { params: { metatagId: e.id } }),
                };
            }
            var B = i(68495),
                W = i(82565),
                J = i.n(W);
            let G = (0, n.PA)((e) => {
                let { metatagId: t, preloadedMeta: i } = e,
                    { playlistsSubpage: n } = (0, A.s)(E.n.GENRE),
                    {
                        settings: { isMobile: Y },
                    } = (0, T.g)(),
                    { formatMessage: b } = (0, o.A)(),
                    { contentScrollRef: M, setContentScrollRef: D } = (0, C.g)(),
                    U = (0, f.W)(),
                    w = (0, l.useCallback)(
                        (e) => {
                            t && n.getData({ metatagId: t, page: e, pageSize: k.cM });
                        },
                        [n, t],
                    );
                ((0, R.X)(n.pagesLoader, w),
                    (0, l.useEffect)(
                        () => () => {
                            n.reset();
                        },
                        [n],
                    ),
                    n.isNotFound && (0, a.notFound)(),
                    (0, L.J)(n.isResolved),
                    ((e) => {
                        let { fullscreenVideoPlayer: t } = (0, T.g)(),
                            i = null == e ? void 0 : e.fullTitle,
                            r = null == e ? void 0 : e.isResolved,
                            a = null == e ? void 0 : e.pagesLoader.isInitialRequestRejected,
                            s = (0, l.useCallback)(
                                (t) =>
                                    a
                                        ? {}
                                        : e && r && i
                                          ? z(
                                                ((e) => {
                                                    var t, i, r;
                                                    return {
                                                        id: '',
                                                        title: { title: '', fullTitle: e.fullTitle || '' },
                                                        playlists: e.items.map(B.J),
                                                        pager: {
                                                            page: (null == (t = e.pagesLoader.pager) ? void 0 : t.page) || 0,
                                                            perPage: (null == (i = e.pagesLoader.pager) ? void 0 : i.perPage) || 0,
                                                            total: (null == (r = e.pagesLoader.pager) ? void 0 : r.total) || 0,
                                                        },
                                                    };
                                                })(e),
                                                t,
                                            )
                                          : void 0,
                                [e, i, r, a],
                            );
                        (0, O.C)(t.modal.isOpened ? null : s);
                    })(n));
                let F = (0, l.useMemo)(() => ({ Footer: () => (0, r.jsx)(S.A, { children: (0, r.jsx)(P.w, { className: J().footer }) }) }), []);
                if ((t && n.isNeededToLoad && (0, l.use)(n.getData({ preloadedMeta: i, metatagId: t, page: 0, pageSize: k.cM })), n.isSomethingWrong))
                    return (0, r.jsx)(_.SomethingWentWrong, {});
                let K = n.isShimmerVisible ? 20 : n.totalCount;
                return (0, r.jsx)(u.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: c.AppScreen.GenrePlaylists,
                    mainObjectType: c.DomainObjectType.MetaTag,
                    mainObjectId: t,
                    pageIdForFrom: v.b.GENRE_PLAYLISTS,
                    children: (0, r.jsx)(g.h, {
                        scrollElement: M,
                        outerTitle: n.fullTitle,
                        children: (0, r.jsxs)('div', {
                            className: J().root,
                            'data-test-id': m.Xk.genre.GENRE_PLAYLISTS_PAGE,
                            children: [
                                (0, r.jsx)(j.Y, {
                                    variant: j.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: U.canBack,
                                    children: (0, r.jsx)(y.t, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: n.fullTitle }),
                                }),
                                (0, r.jsx)(p.F, {
                                    blockId: h.U.PLAYLISTS,
                                    blockType: h.U.PLAYLISTS,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: n.totalCount,
                                    children: (0, r.jsx)(N.$, {
                                        className: (0, s.$)(J().scrollContainer, J().important),
                                        customComponents: F,
                                        itemContentCallback: (e) => {
                                            let t = n.items[e],
                                                i = b({ id: 'loading-messages.entity-is-loading' }, { entityName: b({ id: 'entity-names.playlist' }) });
                                            return t
                                                ? (0, r.jsx)(
                                                      d.B,
                                                      {
                                                          objectType: c.DomainObjectType.Playlist,
                                                          objectId: t.id,
                                                          objectPosX: 1,
                                                          objectPosY: e + 1,
                                                          children: (0, r.jsx)(x.B, { playbackBlockId: '', playlist: t, contentLinesCount: 3 }),
                                                      },
                                                      t.key,
                                                  )
                                                : (0, r.jsx)(I.V, { 'aria-label': i });
                                        },
                                        totalCount: K,
                                        initialItemCount: K,
                                        onGetDataByPage: w,
                                        pageSize: k.cM,
                                        totalRequests: n.requestsCount,
                                        listClassName: J().content,
                                        itemClassName: J().item,
                                        handleRef: D,
                                        context: { listAriaLabel: b({ id: 'mixes.playlists-list' }, { genreName: n.fullTitle || '' }) },
                                        isMobileLayout: Y,
                                        useWindowScroll: Y,
                                    }),
                                }),
                            ],
                        }),
                    }),
                });
            });
            var H = i(1952),
                q = i(1698);
            let X = () => {
                    let e = (0, f.W)(),
                        { formatMessage: t } = (0, o.A)(),
                        i = t({ id: 'loading-messages.entity-is-loading' }, { entityName: t({ id: 'entity-names.playlist' }) });
                    return (0, r.jsx)(g.h, {
                        scrollElement: null,
                        children: (0, r.jsxs)('div', {
                            className: J().root,
                            children: [
                                (0, r.jsx)(j.Y, {
                                    variant: j.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: e.canBack,
                                    children: (0, r.jsx)(H.W, { className: J().shimmerTitle, radius: 'l' }),
                                }),
                                (0, r.jsx)('div', {
                                    className: (0, s.$)(J().scrollContainer, J().important, J().shimmerScrollContainer),
                                    children: (0, r.jsx)('div', {
                                        className: J().content,
                                        children: (0, r.jsx)(q.e, { isActive: !0, itemClassName: J().item, 'aria-label': i, count: 20 }),
                                    }),
                                }),
                            ],
                        }),
                    });
                },
                V = () => {
                    let e = (0, a.useSearchParams)().get('metatagId');
                    return (e || (0, a.notFound)(), (0, r.jsx)(l.Suspense, { fallback: (0, r.jsx)(X, {}), children: (0, r.jsx)(G, { metatagId: e }) }));
                };
        },
        30832: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => s });
            var r = i(88800),
                l = i(15077),
                a = i(42729);
            let s = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(a.O, {
                    entityVariant: l.c.PLAYLIST,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    closeToast: i,
                    coverUri: t.coverUri,
                });
            };
        },
        39079: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => n });
            var r = i(18755),
                l = i(27277),
                a = i(72288),
                s = i(9630);
            let n = (e) => {
                let { playContextParams: t, entityId: i, playbackId: n, sonataState: o } = e,
                    c = (0, s.e)(),
                    { sonataState: d } = (0, a.g)(),
                    u = o || d,
                    p = !1,
                    m = !1,
                    { contextData: y } = t,
                    {
                        type: _,
                        meta: { id: g },
                    } = y,
                    x = u.contextId === String(g) && _ === u.contextType;
                if (i) {
                    var h;
                    p = i === (null == (h = u.entityMeta) ? void 0 : h.idWithContext);
                } else p = x;
                return (
                    (m = p && u.status === l.MT.PLAYING),
                    {
                        isPlaying: m,
                        isCurrent: p,
                        togglePlay: (0, r.c)(() => {
                            var e;
                            if (!c) return Promise.resolve();
                            let r = null == (e = u.entityMeta) ? void 0 : e.idWithContext;
                            return void 0 !== i && i === r ? c.togglePause(n) : c.playContext(t, n);
                        }),
                        restartPlay: (0, r.c)(() => {
                            null == c || c.setProgress(0, n);
                        }),
                    }
                );
            };
        },
        39318: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => r });
            let r = 'onboarding-tooltip';
        },
        41039: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Q: () => r }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(r || (r = {})));
        },
        43861: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => ei });
            var r = i(88800),
                l = i(65724),
                a = i(84961),
                s = i(53548),
                n = i(50987),
                o = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                p = i(17392),
                m = i(18593),
                y = i(18755),
                _ = i(65840),
                g = i(71142),
                x = i(19696),
                h = i(15757),
                v = i(24767),
                f = i(13946),
                C = i(85902),
                L = i(24460),
                A = i(5407),
                E = i(57934),
                T = i(84384),
                R = i(4795),
                P = i(78940),
                S = i(55693),
                j = i(39079),
                I = i(72288),
                N = i(86298),
                k = i(81877),
                O = i(49738),
                Y = i(91292),
                b = i(56862),
                M = i(16704),
                D = i(56446),
                U = i(36207),
                w = i(47513),
                F = i(31266),
                K = i(94394),
                z = i(42551),
                B = i(48749),
                W = i(22505),
                J = i(95210),
                G = i(46936),
                H = i(97956),
                q = i(93091),
                X = i(27817),
                V = i(9618),
                $ = i(15425);
            // for PulseSync: BEGIN import the download icon for playlist menu actions
            var pulseSyncPlaylistDownloadIcons = x;
            // for PulseSync: END import the download icon for playlist menu actions
            // for PulseSync: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = r,
                pulseSyncMenuItems = z,
                pulseSyncMenuIcons = pulseSyncPlaylistDownloadIcons;
            // for PulseSync: END imports for native addon context menu items
            // for PulseSync: BEGIN refresh the playlist menu when native addon slots change
            const PulseSyncPlaylistMenuItems = (0, a.PA)(({ inject, items }) => {
                const [, refresh] = (0, s.useReducer)((revision) => revision + 1, 0);
                (0, s.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'playlistContextMenu') refresh();
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    refresh();
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                return inject(items);
            });
            const pulseSyncRenderMenuItems = (inject, items) => (0, pulseSyncMenuJsx.jsx)(PulseSyncPlaylistMenuItems, { inject, items });
            // for PulseSync: END refresh the playlist menu when native addon slots change
            let Z = (0, a.PA)((e) => {
                    let { playlist: t } = e,
                        { trailer: i } = (0, I.g)(),
                        { shouldShowBuySubscriptionModal: l, showBuySubscriptionModal: a } = (0, V.q)(),
                        s = (0, A.P)(),
                        n = (0, d.S)(),
                        c = (0, y.c)(() => {
                            if (l) return void a();
                            s() || (i.openPlaylistTrailer(t.id), n({ to: o.AppScreen.TrailerScreen }));
                        });
                    return (0, r.jsx)($.N, { onClick: c, disabled: !t.isAvailable });
                }),
                Q = (0, a.PA)((e) => {
                    var t;
                    let { playlist: i, onOpenChange: l, open: a, ...s } = e,
                        {
                            experiments: c,
                            settings: { isMobile: d },
                            user: u,
                        } = (0, I.g)(),
                        m = (0, C.K)(i),
                        y = (0, L.A)(i),
                        { formatMessage: _ } = (0, n.A)(),
                        g = c.checkExperiment(H.z.WebEditorsFeatures, 'on'),
                        x = (0, B.A)({ entityVariant: G.D.PLAYLIST, urlParams: { id: i.uid, kind: i.kind } });
                    // for PulseSync: BEGIN playlist context and native addon menu item rendering
                    const pulseSyncInjectPlaylistMenuItems = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('playlistContextMenu', items, {
                            eventDetail: {
                                id: String(i.kind ?? i.id),
                                uuid: String(i.uuid ?? ''),
                                url: String(i.url ?? ''),
                                ...(i.title ? { title: String(i.title) } : {}),
                            },
                            renderItem: ({ key, payload, activate }) => {
                                const label = String(payload?.label ?? '').trim(),
                                    icon = String(payload?.icon ?? '').trim();
                                if (!label || !icon) return null;
                                return (0, pulseSyncMenuJsx.jsx)(
                                    pulseSyncMenuItems.Dr,
                                    {
                                        icon: (0, pulseSyncMenuJsx.jsx)(pulseSyncMenuIcons.t, { variant: icon, size: 'xxs' }),
                                        onClick: () => {
                                            activate();
                                            l?.(!1);
                                        },
                                        children: label,
                                        'data-pulsesync-addon-menu-item': '',
                                    },
                                    key,
                                );
                            },
                        }) ?? items;
                    // for PulseSync: END playlist context and native addon menu item rendering
                    return (
                        (0, J.N)(a),
                        (0, r.jsxs)(z.W1, {
                            title: i.title,
                            onOpenChange: l,
                            open: a,
                            offsetOptions: 10,
                            isMobile: d,
                            ariaLabel: _({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: p.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                            ...s,
                            // for PulseSync: BEGIN inject native addon items into the playlist context menu
                            children: pulseSyncRenderMenuItems(pulseSyncInjectPlaylistMenuItems, [
                                g && (0, r.jsx)(W.d, { entityVariant: G.D.PLAYLIST, adminUrl: i.isFavouritePlaylist ? void 0 : x }),
                                !d && (0, r.jsx)(X.L, { onClick: y, isPinned: i.isPinned }),
                                !i.isFavouritePlaylist && (0, r.jsx)(q.T, { onClick: m, isLiked: i.isLiked, disabled: !u.isAuthorized }),
                                // for PulseSync: BEGIN download-to-file action in the playlist context menu
                                (i.tracksCount ?? 1) > 0 &&
                                    (0, r.jsx)(z.Dr, {
                                        onClick: i.downloadToFile,
                                        icon: (0, r.jsx)(pulseSyncPlaylistDownloadIcons.t, { variant: 'download', size: 'xxs' }),
                                        children: 'Скачать в файл',
                                    }),
                                // for PulseSync: END download-to-file action in the playlist context menu
                                (null == (t = i.trailer) ? void 0 : t.isAvailable) &&
                                    (0, r.jsx)(F.F, {
                                        blockType: o.EntityTypes.Menu,
                                        blockId: o.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, r.jsx)(K.B, {
                                            objectType: o.DomainObjectType.Playlist,
                                            objectId: i.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(Z, { playlist: i }),
                                        }),
                                    }),
                            ]),
                            // for PulseSync: END inject native addon items into the playlist context menu
                        })
                    );
                });
            var ee = i(17657),
                et = i.n(ee);
            let ei = (0, a.PA)((e) => {
                let { className: t, playlist: i, children: a, contentLinesCount: F, playbackBlockId: K, customDescription: z, onCoverMouseDown: B } = e,
                    W = (0, c.D)(),
                    {
                        trailer: J,
                        user: G,
                        paywall: { modal: H },
                    } = (0, I.g)(),
                    { from: q, utmLink: X } = (0, T.f)({ blockId: K, contextId: i.uuid, contextType: m.K.Playlist }),
                    { formatMessage: V } = (0, n.A)(),
                    { sendLikeSearchFeedback: $, sendNavigateSearchFeedback: Z, sendPlaySearchFeedback: ee } = (0, S.z)(),
                    [ei, er] = (0, s.useState)(!1),
                    [el, ea] = (0, s.useState)(!1),
                    [es, en] = (0, s.useState)(!1),
                    eo = (0, w.r)(i),
                    ec = (0, C.K)(i),
                    ed = (0, L.A)(i),
                    eu = (0, d.S)(),
                    ep = (0, u.g)(),
                    em = (0, P.Z)(i.url),
                    ey = (0, E.F)(),
                    e_ = (0, A.P)(),
                    eg = (0, y.c)((e) => {
                        if ((e.stopPropagation(), e_())) return void e.preventDefault();
                        (J.setUtmLink(X), J.openPlaylistTrailer(i.id), ey(o.DomainObjectType.Playlist, i.id));
                    }),
                    [ex, eh] = (0, s.useState)(!1),
                    { isPlaying: ev, togglePlay: ef } = (0, j.D)({
                        playContextParams: { contextData: { type: m.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: q, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eC = (0, y.c)(() => {
                        (eu({ to: o.AppScreen.PlaylistScreen }), null == Z || Z());
                    }),
                    eL = (0, y.c)((e) => {
                        (eC(), em(e));
                    }),
                    eA = (0, R.N)(),
                    eE = (0, y.c)(() => {
                        if (!e_()) {
                            if (eA) return void H.open();
                            (ei || ev || (er(!0), null == ee || ee()), ef(), ev || ep());
                        }
                    }),
                    eT = (0, y.c)(() => {
                        (el || i.isLiked || (ea(!0), null == $ || $()), ec());
                    }),
                    eR = (0, y.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eP = (0, y.c)((e) => {
                        (en(e), eh(e));
                    }),
                    eS = (0, s.useMemo)(() => {
                        var e;
                        return z
                            ? (0, r.jsx)(v.t, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: z }, i.getKey('description'))
                            : (null == (e = i.artists) ? void 0 : e.length)
                              ? (0, r.jsx)(
                                    f.i,
                                    { className: et().artists, artists: i.artists, lineClamp: 1, linkClassName: et().artistLink, captionSize: 's' },
                                    i.getKey('description'),
                                )
                              : void 0;
                    }, [z, i]),
                    ej = (0, _.L)(() => {
                        if (!i.isFavouritePlaylist)
                            return (0, r.jsx)(
                                O.c,
                                {
                                    className: (0, l.$)(et().likeButton, et().control),
                                    isLiked: i.isLiked,
                                    onClick: eT,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !G.isAuthorized,
                                },
                                i.getKey('LikeButton'),
                            );
                    }),
                    eI = (0, s.useMemo)(() => {
                        var e;
                        if (null == i || null == (e = i.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                U.n,
                                {
                                    children: (0, r.jsx)(
                                        D.k,
                                        { className: (0, l.$)(et().trailerButton, et().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eg },
                                        i.getKey('TrailerButton'),
                                    ),
                                },
                                i.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [eg, i]),
                    eN = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(
                                b.O,
                                { onClick: ed, isPinned: i.isPinned, className: (0, l.$)(et().pinButton, et().control), withRipple: !1 },
                                i.getKey('PinButton'),
                            ),
                        [ed, i],
                    ),
                    ek = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(h.t, {
                                className: et().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': p.Kq.playlist.PLAYLIST_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: et().coverBlock,
                                    onClick: eL,
                                    onMouseDown: B,
                                    children: [
                                        (0, r.jsx)(k.B, {
                                            className: et().image,
                                            src: i.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eo,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, r.jsx)(g.h, {
                                            isVisible: es || ex,
                                            className: et().controls,
                                            playControl: (0, r.jsx)(
                                                M.D,
                                                {
                                                    className: (0, l.$)(et().playButton, et().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: eE,
                                                    isPlaying: ev,
                                                    disabled: !i.isAvailable,
                                                },
                                                i.getKey('PlayButton'),
                                            ),
                                            likeControl: ej,
                                            menuControl: (0, r.jsx)(
                                                Q,
                                                {
                                                    playlist: i,
                                                    onOpenChange: eP,
                                                    open: es,
                                                    onClick: eR,
                                                    className: (0, l.$)(et().menuButton, et().control),
                                                    icon: (0, r.jsx)(x.t, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': p.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                i.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eN,
                                            trailerControl: eI,
                                        }),
                                    ],
                                }),
                            }),
                        [eL, B, i, eo, es, ex, eE, ev, ej, eP, eR, eN, eI],
                    ),
                    eO = !!i.actualLikesCount && !i.isLikesCountHidden;
                return (0, r.jsxs)(g.M, {
                    ref: W,
                    'aria-label': eo,
                    className: (0, l.$)(et().root, t),
                    title: (0, r.jsx)(v.t, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': p.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, r.jsx)(Y.N, { className: et().titleLink, href: i.url, tabIndex: -1, onClick: eC, children: i.title }),
                    }),
                    srTitle: (0, r.jsx)(Y.N, { className: et().srTitleLink, href: i.url, onClick: eC, children: i.title }),
                    contentLinesCount: F,
                    view: ek,
                    description: eS,
                    'data-test-id': p.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        eO &&
                            (0, r.jsx)(N.x, {
                                ariaLabel: V({ id: 'entity-names.likes-counter' }, { counter: i.actualLikesCount }),
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                handleLikeClick: ec,
                            }),
                        a,
                    ],
                });
            });
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => a });
            var r = i(23877),
                l = i(74021);
            class a extends l.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= r.c.INFO && this.logToConsole(r.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= r.c.DEBUG && this.logToConsole(r.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= r.c.TRACE && this.logToConsole(r.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= r.c.WARNING && this.logToConsole(r.c.WARNING, e, t), this.sendToErrorBooster(r.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= r.c.ERROR && this.logToConsole(r.c.ERROR, e, t), this.sendToErrorBooster(r.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(r.c.INFO, e, t);
                }
                logToConsole(e, t, i) {
                    if (this.disableLogToConsole) return;
                    let l = r.Q[e];
                    console[l](...this.formatMessage(e, t, i));
                }
                sendToErrorBooster(e, t, i) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: i ? this.obfuscateData({ ...this.additionalData, ...i }) : {} } });
                }
            }
        },
        46936: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => r });
            var r = (function (e) {
                return ((e.ALBUM = 'album'), (e.ARTIST = 'artist'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), (e.UGC_TRACK = 'ugc_track'), e);
            })({});
        },
        47513: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => a });
            var r = i(53548),
                l = i(50987);
            let a = (e) => {
                let { formatMessage: t } = (0, l.A)();
                return (0, r.useMemo)(() => {
                    let i = '';
                    e.isLiked && !e.actualLikesCount
                        ? (i = t({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (i =
                              e.actualLikesCount > 0
                                  ? t({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : t({ id: 'entity-names.likes-counter-empty' }));
                    let r = t({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(r, ' ').concat(i);
                }, [t, e]);
            };
        },
        48749: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            var r = i(60208),
                l = i(46936);
            let a = (e) => {
                let t,
                    { entityVariant: i, urlParams: a } = e,
                    s = (0, r.D)();
                if (
                    a.id &&
                    (t =
                        'production' === s
                            ? ((e) => {
                                  switch (e) {
                                      case l.D.ALBUM:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLJkvqJ0/LJkvqJ1WMQ06nJD=';
                                      case l.D.PLAYLIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3OfLKyfnKA0pl92nJI3YKOfLKyfnKA0YzSwqTyiow91nJD9BzyxWzgcozD9BzgcozD=';
                                      case l.D.ARTIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLKW0nKA0C2SlqTymqRyxCGccMN==';
                                      case l.D.TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgqUWuL2f/qUWuL2gWMQ06nJD=';
                                      case l.D.UGC_TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3IaLl92nJI3YKElLJAeC3ElLJAeFJD9Bzyx';
                                  }
                              })(i)
                            : ((e) => {
                                  switch (e) {
                                      case l.D.ALBUM:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLJkvqJ0/LJkvqJ1WMQ06nJD=';
                                      case l.D.PLAYLIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3OfLKyfnKA0pl92nJI3YKOfLKyfnKA0YzSwqTyiow91nJD9BzyxWzgcozD9BzgcozD=';
                                      case l.D.ARTIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLKW0nKA0C2SlqTymqRyxCGccMN==';
                                      case l.D.TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgqUWuL2f/qUWuL2gWMQ06nJD=';
                                      case l.D.UGC_TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3IaLl92nJI3YKElLJAeC3ElLJAeFJD9Bzyx';
                                  }
                              })(i))
                )
                    return ((e, t) => {
                        let i = ''.concat(e);
                        for (let [e, r] of Object.entries(t)) i.includes(':'.concat(e)) && ((i = i.replace(':'.concat(e), r.toString())), delete t[e]);
                        return ''.concat(i).concat(
                            ((e) => {
                                let t = Object.entries(e)
                                    .map((e) => {
                                        let [t, i] = e;
                                        return ''.concat(t, '=').concat(encodeURIComponent(i));
                                    })
                                    .join('&');
                                return t ? '?'.concat(t) : '';
                            })(t),
                        );
                    })(
                        atob(
                            t.replace(/[A-Za-z]/g, function (e) {
                                return String.fromCharCode(e.charCodeAt(0) + ('M' >= e.toUpperCase() ? 13 : -13));
                            }),
                        ),
                        a,
                    );
            };
        },
        51072: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => a });
            var r = i(4182),
                l = i(3150);
            let a = (e, t, i) => {
                switch (e) {
                    case l.j.YANDEX:
                        if (t === r.r.RU || t === r.r.KZ || t === r.r.KG) return 'https://ya.ru';
                        return;
                    case l.j.YANDEX_PROJECTS:
                        if (t === r.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case l.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case l.j.COPYRIGHT_HOLDER:
                        if (t === r.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                    case l.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                    case l.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case l.j.HELP:
                        if (t === r.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                    case l.j.PRIVACY_POLICY:
                        if (t === r.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    case l.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case l.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case l.j.PAYWALL_CASHBACK_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case l.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case l.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        52424: (e) => {
            e.exports = { message: 'EditorsFeaturesFailedNotification_message__EIgMe' };
        },
        53470: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { $: () => r }),
                (function (e) {
                    ((e.RU = 'ru'),
                        (e.EN = 'en'),
                        (e.UK = 'uk'),
                        (e.BE = 'be'),
                        (e.KK = 'kk'),
                        (e.HY = 'hy'),
                        (e.AZ = 'az'),
                        (e.KA = 'ka'),
                        (e.HE = 'he'),
                        (e.UZ = 'uz'),
                        (e.TG = 'tg'),
                        (e.TR = 'tr'),
                        (e.JA = 'ja'),
                        (e.ZH = 'zh'),
                        (e.KO = 'ko'),
                        (e.TH = 'th'),
                        (e.ID = 'id'),
                        (e.DE = 'de'),
                        (e.EL = 'el'),
                        (e.RO = 'ro'),
                        (e.MO = 'mo'),
                        (e.AR = 'ar'));
                })(r || (r = {})));
        },
        54320: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => d });
            var r = i(88800),
                l = i(53548),
                a = i(18755),
                s = i(9492),
                n = i(29595),
                o = i(74965),
                c = i(74773);
            let d = (e, t) => {
                let { notify: i, dismiss: d } = (0, o.l)(),
                    u = (0, l.useRef)(void 0),
                    p = (0, a.c)(() => {
                        var i;
                        (d({ notificationId: u.current }), (u.current = 0));
                        let r = [...(null != (i = e.lastRejectedPagesList) ? i : [])].reverse().filter((t) => {
                            var i;
                            return (null == (i = e.pageStates) ? void 0 : i[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            r.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, l.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !u.current && (u.current = i((0, r.jsx)(s.L, { reloadBlocks: p }), { containerId: n.u.ERROR, autoClose: !1 }));
                }, [d, p, i, e.rejectedPagesCount]);
            };
        },
        58217: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => u });
            var r = i(53548),
                l = i(54020),
                a = i(18755),
                s = i(4086),
                n = i(41928),
                o = i(72288),
                c = i(85587),
                d = i(15253);
            let u = (e) => {
                let {
                        entity: t,
                        entityType: i,
                        getStorageKey: u,
                        callback: p,
                        onAfterHandled: m,
                        onBeforeHandle: y,
                        onReject: _,
                        modalBehavior: g,
                        preventDefaultWhenSafe: x,
                    } = e,
                    {
                        disclaimerModalState: h,
                        modals: { disclaimerModal: v },
                    } = (0, o.g)(),
                    f = (0, r.useRef)(String((0, l.A)())),
                    C = (0, r.useRef)(!1),
                    L = (0, r.useRef)(!1),
                    A = (0, r.useRef)(0),
                    E = (0, r.useRef)(!0),
                    T = (0, n.N)().get(s.U2),
                    R = null == t ? void 0 : t.getDisclaimerEntityRef(i),
                    P = (0, a.c)((e) => {
                        (x && (null == e || e.preventDefault()), p && p(e), m && m());
                    });
                (0, r.useEffect)(() => {
                    h.isUnsafeDisclaimerConfirmed && h.id === f.current && !C.current && (P(), (C.current = !0));
                }, [h.id, h.isUnsafeDisclaimerConfirmed, P]);
                let S = null == t ? void 0 : t.resolvedModalData,
                    j =
                        h.id === f.current &&
                        h.entityType === (null == R ? void 0 : R.entityType) &&
                        h.entityId === (null == R ? void 0 : R.entityId) &&
                        h.isNeededToLoad &&
                        !!(null == t ? void 0 : t.isLegalRejected);
                return (
                    (0, r.useEffect)(() => {
                        j && S && h.setModalData(S);
                    }, [h, j, S]),
                    (0, r.useEffect)(
                        () => (
                            (E.current = !0),
                            () => {
                                ((E.current = !1), (A.current += 1), (L.current = !1));
                            }
                        ),
                        [
                            t,
                            null == R ? void 0 : R.entityType,
                            null == R ? void 0 : R.entityId,
                            null == t ? void 0 : t.isLegalRejected,
                            null == t ? void 0 : t.isUnsafeLegal,
                        ],
                    ),
                    (0, a.c)(async (e) => {
                        if (L.current) return;
                        ((L.current = !0), (A.current += 1));
                        let r = A.current;
                        try {
                            if ((null == y || y(e), t)) {
                                var l, a, s;
                                let n = t.getDisclaimerEntityRef(i),
                                    o = null != (l = null == u ? void 0 : u(t, n)) ? l : ''.concat(n.entityType, '_').concat(n.entityId),
                                    p = t.isLegalRejected || t.isUnsafeLegal;
                                if (t.isUnsafeLegal) {
                                    let t = T.get(d.c.ExEx);
                                    if (null == t ? void 0 : t.includes(o)) return void P(e);
                                }
                                if (p) {
                                    null == e || e.preventDefault();
                                    let i = await t.getModalDisclaimerData();
                                    if (A.current !== r || !E.current) return;
                                    (h.setType(t.isUnsafeLegal ? c.Z.UNSAFE : c.Z.REJECT),
                                        h.setDisclaimerRejectHandler(null != _ ? _ : null),
                                        h.setId(f.current),
                                        h.setEntityKey(o),
                                        h.setCurrentEntityRef(n.entityType, n.entityId),
                                        h.setShouldHistoryBack(!!(null == g ? void 0 : g.shouldHistoryBack)),
                                        h.setShouldCloseModalOnOutsidePress(null == (a = null == g ? void 0 : g.closeOnOutside) || a),
                                        h.setShouldCloseModalOnEscape(null == (s = null == g ? void 0 : g.closeOnEscape) || s),
                                        h.setModalData(null != i ? i : null),
                                        (C.current = !1),
                                        v.open());
                                    return;
                                }
                                (x && (null == e || e.preventDefault()), P(e));
                                return;
                            }
                            (x && (null == e || e.preventDefault()), P(e));
                        } finally {
                            A.current === r && (L.current = !1);
                        }
                    })
                );
            };
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => s });
            var r = i(88800);
            i(30282);
            var l = i(11006),
                a = i.n(l);
            let s = (e) => {
                let { children: t } = e;
                return (0, r.jsx)('footer', { className: a().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => l });
            var r = i(97956);
            let l = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: l, userRegion: a } = e;
                return 'ru' === a && t(r.z.WebNextFooterDisclaimer, 'on') ? i() : l();
            };
        },
        68495: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => l });
            var r = i(41039);
            let l = (e) => {
                var t;
                return e
                    ? {
                          playlistUuid: e.uuid,
                          available: e.isAvailable,
                          uid: e.uid,
                          kind: e.kind,
                          title: e.title || '',
                          revision: e.revision || 0,
                          snapshot: 0,
                          trackCount: e.tracksCount || 0,
                          visibility: e.visibility || 'public',
                          collective: !1,
                          created: '',
                          modified: '',
                          isBanner: !1,
                          isPremiere: !1,
                          durationMs: 0,
                          cover: { uri: e.coverUri || '', type: r.Q.PIC, prefix: '', custom: !1 },
                          ogImage: e.coverUri || '',
                          tags: [],
                          likesCount: e.likesCount || 0,
                          generatedPlaylistType: e.generatedPlaylistType || '',
                          trailer: { available: !!(null == (t = e.trailer) ? void 0 : t.isAvailable) },
                      }
                    : {
                          playlistUuid: '',
                          available: !0,
                          uid: 0,
                          kind: 0,
                          title: '',
                          revision: 0,
                          snapshot: 0,
                          trackCount: 0,
                          visibility: 'public',
                          collective: !1,
                          created: '',
                          modified: '',
                          isBanner: !1,
                          isPremiere: !1,
                          durationMs: 0,
                          cover: { uri: '', type: r.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          tags: [],
                          likesCount: 0,
                          generatedPlaylistType: '',
                          trailer: { available: !0 },
                      };
            };
        },
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => o });
            var r = i(14567),
                l = i(243),
                a = i(4199),
                s = i(33396);
            let n = () => 'SECRET';
            class o {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, l) {
                    let a,
                        n = String(t instanceof Error && t.stack ? t.stack : t),
                        o = (0, s.A)({ ...this.additionalData, ...i });
                    return (Object.keys(o).length && (a = this.obfuscateData(o)), l) ? `${n} ${r(a)}` : [n, a];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, l.A)(e, t) && (0, a.A)(e, t, n());
                    return e;
                }
            }
        },
        74406: (e) => {
            e.exports = { menuItem: 'ContextMenuWithCheckItem_menuItem__x6QcI', icon: 'ContextMenuWithCheckItem_icon__GowgV' };
        },
        77451: (e, t, i) => {
            'use strict';
            i.d(t, { Jt: () => a, TF: () => n, hZ: () => s });
            var r = function () {
                return (r =
                    Object.assign ||
                    function (e) {
                        for (var t, i = 1, r = arguments.length; i < r; i++)
                            for (var l in (t = arguments[i])) Object.prototype.hasOwnProperty.call(t, l) && (e[l] = t[l]);
                        return e;
                    }).apply(this, arguments);
            };
            function l(e, t) {
                if (!t) return '';
                var i = '; ' + e;
                return !0 === t ? i : i + '=' + t;
            }
            function a(e) {
                return (function (e) {
                    for (var t = {}, i = e ? e.split('; ') : [], r = 0; r < i.length; r++) {
                        var l = i[r].split('='),
                            a = l.slice(1).join('=');
                        '"' === a[0] && (a = a.slice(1, -1));
                        try {
                            t[decodeURIComponent(l[0])] = a.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function s(e, t, i) {
                var a;
                document.cookie =
                    ((a = r({ path: '/' }, i)),
                    encodeURIComponent(e)
                        .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
                        .replace(/\(/g, '%28')
                        .replace(/\)/g, '%29') +
                        '=' +
                        encodeURIComponent(t).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent) +
                        (function (e) {
                            if ('number' == typeof e.expires) {
                                var t = new Date();
                                (t.setMilliseconds(t.getMilliseconds() + 864e5 * e.expires), (e.expires = t));
                            }
                            return (
                                l('Expires', e.expires ? e.expires.toUTCString() : '') +
                                l('Domain', e.domain) +
                                l('Path', e.path) +
                                l('Secure', e.secure) +
                                l('SameSite', e.sameSite)
                            );
                        })(a));
            }
            function n(e, t) {
                s(e, '', r(r({}, t), { expires: -1 }));
            }
        },
        78126: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => p });
            var r = i(53548),
                l = i(97342),
                a = i(58779),
                s = i(21450),
                n = i(98504),
                o = i(68573),
                c = i(64179),
                d = i(21646),
                u = i(61647);
            let p = (0, a.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(s.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: a } = (0, d.j)(),
                    p = (0, r.useContext)(o.k)?.session,
                    { current: m } = (0, r.useRef)(Symbol()),
                    y = !!i,
                    _ = (r) => {
                        if (!e || !p || !i?.pageId || void 0 === t || !y) return !1;
                        let s = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(a ?? n.Ve),
                        };
                        return (r ? p.open(m, () => (0, l.Fn)(e, s)) : p.close(m, () => (0, l.PO)(e, s)), !0);
                    },
                    [g, x] = (0, r.useState)(() => ({ session: p, send: _, opened: !1 })),
                    h = g;
                (g.session !== p && x((h = { session: p, send: _, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        y && void 0 !== t && (h.send = _);
                    }, [h, t, y, _]));
                let v = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        v(h, !0),
                        () => {
                            (h.opened && v(h, !1), h.session?.release(m));
                        }
                    ),
                    [m, h, v],
                ),
                    (0, r.useEffect)(() => {
                        v(h, !0);
                    }, [h, t, y, v]));
            });
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => g });
            var r = i(88800),
                l = i(65724),
                a = i(61013),
                s = i(53548);
            let n = (e) => {
                    let { style: t, forwardRef: i, context: l, ...a } = e,
                        s = (null == l ? void 0 : l.listAriaLabel) || void 0,
                        n = (null == l ? void 0 : l.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: n, 'aria-label': s, style: { ...t }, ref: i, ...a });
                },
                o = (0, s.forwardRef)((e, t) => (0, r.jsx)(n, { forwardRef: t, ...e }));
            var c = i(16434),
                d = i.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: i, withFooter: a, withHeader: s, withForceScroll: n, ...o } = e;
                    return (0, r.jsx)('div', {
                        className: (0, l.$)(d().scroller, { [d().scroller_withFooter]: a, [d().scroller_withHeader]: s, [d().scroller_withForceScroll]: n }),
                        style: { ...t },
                        ref: i,
                        ...o,
                        tabIndex: -1,
                    });
                },
                p = (0, s.forwardRef)((e, t) => (0, r.jsx)(u, { forwardRef: t, ...e }));
            var m = i(11689),
                y = i(75151);
            let _ = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: l,
                            debounceDurationInMs: a = 100,
                            totalCount: n = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [p, _] = (0, s.useState)(null),
                        g = (0, s.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == l || l(e), o.length > 0 && _(e), t && i)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            l = Math.floor(e.startIndex / t);
                                        for (let e = l; e < r; e++) i(e);
                                    }
                                }, a),
                            [a, l, t, i, o],
                        );
                    (0, s.useEffect)(() => {
                        o.length > 0 && p && g(p);
                    }, o);
                    let x = (0, s.useMemo)(() => {
                        if (c)
                            return (0, m.A)((e) => {
                                c(e);
                            }, a);
                    }, [c, a]);
                    return (0, r.jsx)(y.sN, { ref: d, rangeChanged: g, totalCount: n, endReached: x, ...u });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: n,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: m,
                            listClassName: y,
                            overscan: g = 700,
                            pageSize: x = 20,
                            totalCount: h,
                            totalRequests: v,
                            debounceDurationInMs: f,
                            initialItemCount: C,
                            minInitialItemCount: L = 20,
                            handleRef: A,
                            alwaysShowScrollbar: E = !1,
                            testId: T,
                            isMobileLayout: R = !1,
                            shouldTriggerRangeChangedOn: P,
                            ...S
                        } = e,
                        [j, I] = (0, s.useState)(!1),
                        N = (0, s.useMemo)(
                            () =>
                                (0, a.A)((e) => {
                                    I(e);
                                }, 100),
                            [],
                        ),
                        k = (0, s.useMemo)(() => {
                            var e, t;
                            return R
                                ? {
                                      Scroller: p,
                                      List: null != (e = null == i ? void 0 : i.List) ? e : o,
                                      Item: null == i ? void 0 : i.Item,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: p,
                                      List: null != (t = null == i ? void 0 : i.List) ? t : o,
                                      Item: null == i ? void 0 : i.Item,
                                      Header: null == i ? void 0 : i.Header,
                                      Footer: null == i ? void 0 : i.Footer,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  };
                        }, [i, v, R]),
                        O = C ? Math.min(C, L) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, l.$)(d().root, { [d().root_scrolling]: j || E, [d().root_notScrolling]: !j && !E }, t),
                        'data-test-id': T,
                        children: [
                            R && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, r.jsx)(_, {
                                overscan: g,
                                components: k,
                                listClassName: y,
                                itemClassName: u,
                                isScrolling: N,
                                itemContent: m,
                                scrollerRef: A,
                                totalCount: h,
                                pageSize: x,
                                onPageHandler: n,
                                onRangeHandler: c,
                                debounceDurationInMs: f,
                                initialItemCount: O,
                                shouldTriggerRangeChangedOn: P,
                                ...S,
                            }),
                            R && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        82565: (e) => {
            e.exports = {
                root: 'GenrePlaylistsPage_root__WZwkl',
                scrollContainer: 'GenrePlaylistsPage_scrollContainer__N3BZw',
                important: 'GenrePlaylistsPage_important__986BX',
                shimmerScrollContainer: 'GenrePlaylistsPage_shimmerScrollContainer__3kUkA',
                footer: 'GenrePlaylistsPage_footer__aMDul',
                item: 'GenrePlaylistsPage_item__tUsqJ',
                content: 'GenrePlaylistsPage_content__2rKJY',
                shimmerTitle: 'GenrePlaylistsPage_shimmerTitle__s4_Kt',
            };
        },
        85587: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => r, n: () => l });
            var r = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                l = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        85902: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => m });
            var r = i(88800),
                l = i(96706),
                a = i(53548),
                s = i(50987),
                n = i(19388),
                o = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                p = i(30832);
            let m = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [m, y] = (0, a.useState)(!1),
                    { formatMessage: _ } = (0, s.A)();
                return (0, a.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (m) return;
                    let a = { ...(0, l.HO)(e), url: e.url, isLiked: !e.isLiked };
                    y(!0);
                    let s = await e.toggleLike();
                    (y(!1),
                        s === n.f.OK
                            ? i((0, r.jsx)(p.T, { playlist: a }), { containerId: o.u.INFO })
                            : i((0, r.jsx)(u.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t.isAuthorized, m, e, _, i]);
            };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => l, P: () => a });
            var r = i(53548);
            let l = (0, r.createContext)(null),
                a = () => (0, r.useContext)(l);
        },
        98904: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => T });
            var r = i(88800),
                l = i(65724),
                a = i(84961),
                s = i(50987),
                n = i(30282),
                o = i(94144),
                c = i(51072),
                d = i(3150);
            let u = (e) => {
                let { formatMessage: t, language: i, tld: r, year: l } = e;
                return {
                    year: l,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, r, i) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, r, i) },
                };
            };
            var p = i(62293),
                m = i(99839);
            let y = (e) => e(new Date(), (0, m.m)());
            var _ = i(51611),
                g = i(72288),
                x = i(11006),
                h = i.n(x),
                v = i(17392),
                f = i(24767),
                C = i(91292);
            let L = (e) => {
                    let { className: t, data: i } = e;
                    return (0, r.jsxs)('div', {
                        className: (0, l.$)(h().copyrights, t),
                        'data-test-id': v.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, r.jsxs)(f.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: h().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, r.jsx)(C.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, l.$)(h().copyrightLink, h().yandexMusicLink),
                                        'data-test-id': v.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(f.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, r.jsx)(C.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: h().copyrightLink,
                                'data-test-id': v.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                A = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, r.jsxs)('div', {
                        className: h().links,
                        children: [
                            (0, r.jsx)('ol', {
                                className: h().list,
                                'data-test-id': v.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: l } = e;
                                    return (0, r.jsx)(
                                        'li',
                                        {
                                            className: h().item,
                                            children: (0, r.jsx)(C.N, { target: '_blank', href: l, className: h().link, 'data-test-id': v.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, r.jsx)(f.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: h().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': v.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                E = (e) => {
                    let { className: t, data: i } = e;
                    return (0, r.jsxs)('footer', {
                        className: (0, l.$)(h().root, h().important, t),
                        'data-test-id': v.S7.FOOTER,
                        children: [(0, r.jsx)(A, { links: i.links, disclaimer: i.disclaimer }), (0, r.jsx)(L, { data: i.copyrights })],
                    });
                };
            (0, a.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, g.g)(),
                    { formatDate: l, formatMessage: a } = (0, s.A)(),
                    { language: n } = (0, _.h)(),
                    o = u({ formatMessage: a, language: n, tld: i.tld, year: y(l) });
                return (0, r.jsx)(L, { className: t, data: o });
            });
            let T = (0, a.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: a, location: m, user: x } = (0, g.g)(),
                    { formatDate: v, formatMessage: f } = (0, s.A)(),
                    { isEnabled: C } = null != (t = (0, o.P)()) ? t : {},
                    { language: L } = (0, _.h)(),
                    A = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: r, language: l, tld: a, userRegion: s, year: n } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: r, language: l, userRegion: a } = e,
                                    s = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, r, l) },
                                    n = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, r, l) },
                                    o = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, r, l) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, r, l),
                                    },
                                    p = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, r, l) },
                                    m = [s, o, u];
                                return (i && 'ru' === a && m.push(n), m.push(p), m);
                            })({ formatMessage: i, isWebApplication: r, language: l, tld: a, userRegion: s }),
                            disclaimer: (0, p.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: s,
                            }),
                            copyrights: u({ formatMessage: i, language: l, tld: a, year: n }),
                        };
                    })({
                        checkExperiment: (e, t) => a.checkExperiment(e, t),
                        formatMessage: f,
                        isWebApplication: n.$3,
                        tld: m.tld,
                        language: L,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: y(v),
                    });
                return (0, r.jsx)(E, { className: (0, l.$)({ [h().root_withOffsetForDeeplink]: C }, i), data: A });
            });
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => r });
            let r = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 1191, 3724, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 9306, 9202, 5200, 1424, 3317,
                5847, 3291, 9318, 763, 2670, 7358,
            ],
            () => e((e.s = 2180)),
        ),
            (_N_E = e.O()));
    },
]);

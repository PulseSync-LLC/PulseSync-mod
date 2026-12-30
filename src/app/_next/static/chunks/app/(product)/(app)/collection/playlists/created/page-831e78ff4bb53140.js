(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6696],
    {
        1812: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            let i = (0, r(12284).A)(Object.getPrototypeOf, Object);
        },
        3150: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => i });
            var i = (function (e) {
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
        4370: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => s });
            var i = r(67174);
            let s = {
                main: (0, i.u)('/'),
                chart: (0, i.u)('/chart'),
                chartPodcasts: (0, i.u)('/chart/podcasts'),
                collection: (0, i.u)('/collection'),
                collectionAlbums: (0, i.u)('/collection/albums'),
                collectionArtists: (0, i.u)('/collection/artists'),
                collectionClips: (0, i.u)('/collection/clips'),
                collectionDislikes: (0, i.u)('/collection/dislikes'),
                collectionKids: (0, i.u)('/collection/kids'),
                collectionKidsAlbums: (0, i.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, i.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, i.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, i.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, i.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, i.u)('/collection/multivibes'),
                collectionVibes: (0, i.u)('/collection/vibes'),
                collectionPlaylists: (0, i.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, i.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, i.u)('/collection/playlists/liked'),
                collectionShelf: (0, i.u)('/collection/shelf'),
                collectionShelfLiked: (0, i.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, i.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, i.u)('/collection/shelf/recently-played'),
                concerts: (0, i.u)('/concerts'),
                kids: (0, i.u)('/kids'),
                mixes: (0, i.u)('/mixes'),
                musicHistory: (0, i.u)('/music-history'),
                muzmarket: (0, i.u)('/muzmarket'),
                mymusic: (0, i.u)('/mymusic'),
                mymusicDownloadsTracks: (0, i.u)('/mymusic/downloads/tracks'),
                multivibe: (0, i.u)('/multivibe'),
                nonMusic: (0, i.u)('/non-music'),
                pay: (0, i.u)('/pay'),
                userSlides: (0, i.u)('/slides/user'),
                search: (0, i.u)('/search'),
                searchHistory: (0, i.u)('/search/history'),
                settings: (0, i.u)('/settings'),
                video: (0, i.u)('/video'),
            };
        },
        6322: (e, t, r) => {
            'use strict';
            r.d(t, { l: () => o });
            var i = r(88800),
                s = r(15077),
                l = r(33719);
            let o = (e) => {
                let { playlist: t, closeToast: r } = e;
                return (0, i.jsx)(l.k, {
                    closeToast: r,
                    entityVariant: s.c.PLAYLIST,
                    entityUrl: t.url,
                    coverUri: t.coverUri,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            };
        },
        7628: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => y });
            var i = r(88800),
                s = r(74648),
                l = r(58390),
                o = r(17392),
                a = r(18755),
                n = r(31006),
                c = r(24767),
                u = r(99890),
                d = r(4086),
                p = r(41928);
            let y = (e) => {
                let { size: t = 'm', variant: r = 'default', color: y = 'primary', withRipple: _ = !0, buttonText: h, isBlock: m, key: x, className: f } = e,
                    E = (0, l.useRouter)(),
                    g = (0, p.N)().get(d.QG),
                    A = (0, a.c)(() => {
                        g.authorizationUrl && ((0, u.uV)({ stage: 'attempt-start', trigger: 'user' }), E.push(g.authorizationUrl));
                    });
                return (0, i.jsx)(
                    n.t,
                    {
                        onClick: A,
                        className: f,
                        isBlock: m,
                        color: y,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: _,
                        'data-test-id': o.S7.UNAUTHORIZED_BUTTON,
                        children: h || (0, i.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, i.jsx)(s.A, { id: 'authorization.enter-button' }) }),
                    },
                    x,
                );
            };
        },
        9492: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => h });
            var i = r(88800),
                s = r(65724),
                l = r(53548),
                o = r(50987),
                a = r(74648),
                n = r(17392),
                c = r(31006),
                u = r(19696),
                d = r(24767),
                p = r(59304),
                y = r(4044),
                _ = r.n(y);
            let h = (e) => {
                let { reloadBlocks: t, closeToast: r } = e,
                    y = (0, l.useRef)(null),
                    { formatMessage: h } = (0, o.A)();
                (0, l.useEffect)(() => {
                    var e;
                    null == (e = y.current) || e.focus({ preventScroll: !0 });
                }, []);
                let m = (0, l.useMemo)(
                    () =>
                        (0, i.jsxs)('div', {
                            className: _().message,
                            'data-test-id': n.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, i.jsx)(d.t, {
                                    className: _().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, i.jsx)(a.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, i.jsx)(c.t, {
                                    ref: y,
                                    className: _().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': h({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, i.jsx)(u.t, { variant: 'reset', size: 'xxs', className: _().icon }),
                                }),
                            ],
                        }),
                    [h, t],
                );
                return (0, i.jsx)(p.$, { className: (0, s.$)(_().root, _().important), message: m, closeToast: r });
            };
        },
        9618: (e, t, r) => {
            'use strict';
            r.d(t, { q: () => l });
            var i = r(53548),
                s = r(72288);
            let l = () => {
                var e;
                let {
                        modals: { buySubscriptionModal: t },
                        user: r,
                        settings: l,
                        familyInvite: o,
                        freeAccess: a,
                    } = (0, s.g)(),
                    n = null == (e = l.browserInfo) ? void 0 : e.isTouch,
                    c = o.modal.isOpened;
                return (0, i.useMemo)(
                    () => ({
                        showBuySubscriptionModal: t.open,
                        hideBuySubscriptionModal: t.close,
                        shouldShowBuySubscriptionModal: (a.isFreeWebUser || !r.isAuthorized) && !!n && !c,
                    }),
                    [t.close, t.open, a.isFreeWebUser, n, r.isAuthorized, c],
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
        15425: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => n });
            var i = r(88800),
                s = r(74648),
                l = r(17392),
                o = r(19696),
                a = r(42551);
            let n = (e) => {
                let { onClick: t, className: r, disabled: n } = e;
                return (0, i.jsx)(a.Dr, {
                    className: r,
                    onClick: t,
                    icon: (0, i.jsx)(o.t, { variant: 'trailer', size: 'xxs' }),
                    disabled: n,
                    'data-test-id': l.S7.CONTEXT_MENU_TRAILER_BUTTON,
                    children: (0, i.jsx)(s.A, { id: 'entity-names.trailer' }),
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
        16992: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => n });
            var i = r(95958),
                s = r(3176),
                l = r(50273),
                o = r(57276);
            let a = function (e) {
                if (!(0, l.A)(e)) return !1;
                var t = (0, s.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, o.A)(e));
            };
            function n(e, t) {
                let r = ((e) => {
                        try {
                            return a(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    s = { [i.R8]: r.message };
                return ('code' in r && ('string' == typeof r.code || 'number' == typeof r.code) && (s[i.Vj] = r.code), [{ name: r.name, message: e, stack: r.stack }, s]);
            }
        },
        17017: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { Z: () => i }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(i || (i = {})));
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
        19840: (e, t, r) => {
            'use strict';
            (r.d(t, { G: () => s }), r(46606));
            var i = r(91136);
            class s extends i.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, s.prototype));
                }
            }
        },
        22505: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => U });
            var i = r(88800),
                s = r(84961),
                l = r(50987),
                o = r(30282),
                a = r(17392),
                n = r(42551),
                c = r(72288),
                u = r(46936),
                d = r(53548),
                p = r(29595),
                y = r(74965),
                _ = r(27506),
                h = r(74648),
                m = r(24767),
                x = r(59304),
                f = r(52424),
                E = r.n(f);
            let g = (e) => {
                    let { closeToast: t } = e;
                    return (0, i.jsx)(x.$, {
                        message: (0, i.jsx)(m.t, {
                            className: E().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, i.jsx)(h.A, { id: 'playlist-errors.failed-part-tracks-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                },
                A = (e) => {
                    let { closeToast: t } = e;
                    return (0, i.jsx)(x.$, {
                        message: (0, i.jsx)(m.t, {
                            className: E().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, i.jsx)(h.A, { id: 'playlist-errors.failed-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                };
            var v = r(15979),
                L = r.n(v);
            let C = (e) => {
                    let { closeToast: t } = e;
                    return (0, i.jsx)(x.$, {
                        message: (0, i.jsx)(m.t, {
                            variant: 'div',
                            size: 'm',
                            className: L().text,
                            children: (0, i.jsx)(h.A, { id: 'notifications-info.xlsx-success' }),
                        }),
                        closeToast: t,
                        coverRadius: 's',
                    });
                },
                T = () =>
                    (0, i.jsx)(x.$, {
                        message: (0, i.jsx)(m.t, {
                            variant: 'div',
                            size: 'm',
                            className: L().text,
                            children: (0, i.jsx)(h.A, { id: 'notifications-info.xlsx-loading' }),
                        }),
                        coverRadius: 's',
                    }),
                P = function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 40,
                        { fullscreenPlayer: t, playlist: r } = (0, c.g)(),
                        { notify: s, dismiss: l } = (0, y.l)(),
                        o = (0, d.useRef)(null),
                        a = t.isOpened ? p.u.FULLSCREEN_INFO : p.u.INFO;
                    return (0, d.useCallback)(async () => {
                        ((o.current = s((0, i.jsx)(T, {}), { containerId: a, autoClose: !1 })),
                            await r.editorFeature.getAllPlaylistItems({ batchSize: e }),
                            (await r.editorFeature.exportToExcel()) === _.F.OK
                                ? r.areAllTracksUploaded
                                    ? s((0, i.jsx)(C, {}), { containerId: a })
                                    : s((0, i.jsx)(g, {}), { containerId: t.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR, autoClose: !1 })
                                : s((0, i.jsx)(A, {}), { containerId: t.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR, autoClose: !1 }),
                            l({ notificationId: o.current, forceClose: !0 }));
                    }, [e, l, t.isOpened, a, s, r.areAllTracksUploaded, r.editorFeature]);
                };
            var S = r(65724),
                N = r(19696),
                R = r(74406),
                j = r.n(R);
            let k = (e) => {
                    let { text: t, onClick: r, isDisabled: s, className: l, isActive: o, 'aria-label': a } = e;
                    return (0, i.jsxs)(n.Dr, {
                        className: (0, S.$)(l, j().menuItem),
                        onClick: r,
                        disabled: s,
                        isSubMenu: !0,
                        children: [
                            (0, i.jsx)(m.t, { variant: 'div', size: 'm', lineClamp: 1, children: t }),
                            o && (0, i.jsx)(N.t, { className: j().icon, size: 'xxxs', variant: 'check', 'aria-label': a }),
                        ],
                    });
                },
                O = (0, s.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowDuplicate: t, shouldShowDuplicate: r } = e,
                        { formatMessage: s } = (0, l.A)();
                    return (0, i.jsx)(k, {
                        'aria-label': s({ id: 'entity-names.editor-feature-is-show' }),
                        text: s({ id: 'interface-actions.show-duplicates' }),
                        onClick: t,
                        isActive: r,
                    });
                }),
                I = (0, s.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowGenre: t, shouldShowGenre: r } = e,
                        { formatMessage: s } = (0, l.A)();
                    return (0, i.jsx)(k, {
                        'aria-label': s({ id: 'entity-names.editor-feature-is-show' }),
                        text: s({ id: 'interface-actions.show-genres' }),
                        onClick: t,
                        isActive: r,
                    });
                }),
                b = (0, s.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowMajor: t, shouldShowMajor: r } = e,
                        { formatMessage: s } = (0, l.A)();
                    return (0, i.jsx)(k, {
                        'aria-label': s({ id: 'entity-names.editor-feature-is-show' }),
                        text: s({ id: 'interface-actions.show-majors' }),
                        onClick: t,
                        isActive: r,
                    });
                });
            var Y = r(58390),
                D = r(18755);
            let M = (0, s.PA)((e) => {
                    let { adminUrl: t } = e;
                    (0, Y.useRouter)();
                    let r = (0, D.c)(() => {
                        window.open(t, '_blank');
                    });
                    return (0, i.jsx)(n.Dr, {
                        onClick: r,
                        isSubMenu: !0,
                        children: (0, i.jsx)(m.t, { variant: 'div', size: 'm', lineClamp: 1, children: (0, i.jsx)(h.A, { id: 'interface-actions.navigate-to-admin' }) }),
                    });
                }),
                U = (0, s.PA)((e) => {
                    let { entityVariant: t, adminUrl: r, withPlaylistPageFeatures: s, className: d, isDisabled: p } = e,
                        {
                            settings: { isMobile: y },
                        } = (0, c.g)(),
                        { formatMessage: _ } = (0, l.A)();
                    P();
                    let h = t === u.D.PLAYLIST && s,
                        m = t === u.D.PLAYLIST && s,
                        x = t === u.D.PLAYLIST && s,
                        f = t === u.D.PLAYLIST && s;
                    return (0, i.jsxs)(n.W1, {
                        label: _({ id: 'interface-actions.editorial-tools' }),
                        menuClassName: d,
                        offsetOptions: 3,
                        isMobile: y,
                        disabled: p,
                        'data-test-id': a.OA.playlist.CONTEXT_MENU_EDITOR_FEATURES_BUTTON,
                        children: [r && (0, i.jsx)(M, { adminUrl: r }), h && (0, i.jsx)(b, {}), m && (0, i.jsx)(I, {}), x && (0, i.jsx)(O, {}), f && !o.NN && 0],
                    });
                });
        },
        24460: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => p });
            var i = r(88800),
                s = r(96706),
                l = r(53548),
                o = r(50987),
                a = r(29595),
                n = r(74965),
                c = r(72288),
                u = r(66943),
                d = r(6322);
            let p = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: r } = (0, n.l)(),
                    { formatMessage: p } = (0, o.A)(),
                    [y, _] = (0, l.useState)(!1);
                return (0, l.useCallback)(async () => {
                    if (!t.isAuthorized) return void r((0, i.jsx)(u.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: a.u.ERROR });
                    if (y) return;
                    let l = { ...(0, s.HO)(e), url: e.url, isPinned: !e.isPinned };
                    _(!0);
                    let o = await e.togglePin();
                    (_(!1),
                        o
                            ? r((0, i.jsx)(d.l, { playlist: l }), { containerId: a.u.INFO })
                            : r((0, i.jsx)(u.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: a.u.ERROR }));
                }, [t.isAuthorized, y, e, r, p]);
            };
        },
        30832: (e, t, r) => {
            'use strict';
            r.d(t, { T: () => o });
            var i = r(88800),
                s = r(15077),
                l = r(42729);
            let o = (e) => {
                let { playlist: t, closeToast: r } = e;
                return (0, i.jsx)(l.O, {
                    entityVariant: s.c.PLAYLIST,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    closeToast: r,
                    coverUri: t.coverUri,
                });
            };
        },
        32780: (e, t, r) => {
            'use strict';
            r.d(t, { CollectionPlaylistsCreatedPage: () => k });
            var i = r(88800),
                s = r(65724),
                l = r(84961),
                o = r(53548),
                a = r(50987),
                n = r(74648),
                c = r(80822),
                u = r(94394),
                d = r(37848),
                p = r(31266),
                y = r(17392),
                _ = r(97674),
                h = r(69630),
                m = r(43861),
                x = r(64284),
                f = r(98427),
                E = r(46422),
                g = r(44230),
                A = r(37670),
                v = r(72288),
                L = r(54320),
                C = r(98904),
                T = r(60266),
                P = r(93317),
                S = r(37770),
                N = r(79418),
                R = r(65343),
                j = r.n(R);
            let k = (0, l.PA)(() => {
                let {
                        user: e,
                        collection: {
                            playlists: { playlistsCreated: t },
                        },
                        settings: { isMobile: r },
                    } = (0, v.g)(),
                    { formatMessage: l } = (0, a.A)(),
                    { contentScrollRef: R, setContentScrollRef: k } = (0, g.g)(),
                    O = (0, E.W)(),
                    I = (0, o.useMemo)(() => ({ Footer: () => (0, i.jsx)(T.A, { children: (0, i.jsx)(C.w, { className: j().footer }) }) }), []);
                (0, A.J)(t.isResolved);
                let b = (0, o.useCallback)(
                    (r) => {
                        e.account.data.uid && t.getData({ userId: e.account.data.uid, page: r, pageSize: 20 });
                    },
                    [t, e.account.data.uid],
                );
                ((0, L.X)(t.pagesLoader, b),
                    (0, o.useEffect)(
                        () => () => {
                            t.reset();
                        },
                        [t],
                    ),
                    e.account.data.uid && t.isNeededToLoad && (0, o.use)(t.getData({ userId: e.account.data.uid, page: 0, pageSize: 20 })));
                let Y = t.isShimmerVisible ? 20 : t.items.length;
                return (0, i.jsx)(d.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: c.AppScreen.CollectionPlaylistsScreen,
                    pageIdForFrom: f.b.OWN_PLAYLISTS,
                    children: (0, i.jsx)(h.h, {
                        scrollElement: R,
                        outerTitle: l({ id: 'entity-names.my-playlists' }),
                        children: (0, i.jsxs)('div', {
                            className: j().root,
                            'data-test-id': y.Xk.collection.COLLECTION_PLAYLISTS_CREATED_PAGE,
                            children: [
                                (0, i.jsx)(P.Y, {
                                    variant: P.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: O.canBack,
                                    children: (0, i.jsx)(_.t, {
                                        id: 'collection-playlistsCreated-header',
                                        variant: 'h2',
                                        weight: 'bold',
                                        size: 'xl',
                                        lineClamp: 1,
                                        children: (0, i.jsx)(n.A, { id: 'entity-names.my-playlists' }),
                                    }),
                                }),
                                (0, i.jsx)(p.F, {
                                    blockId: x.U.PLAYLISTS,
                                    blockType: x.U.PLAYLISTS,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: t.items.length,
                                    children: (0, i.jsx)(N.$, {
                                        className: (0, s.$)(j().scrollContainer, j().important),
                                        customComponents: I,
                                        itemContentCallback: (e) => {
                                            let r = t.items[e],
                                                s = l({ id: 'loading-messages.entity-is-loading' }, { entityName: l({ id: 'entity-names.playlist' }) });
                                            return r
                                                ? (0, i.jsx)(
                                                      u.B,
                                                      {
                                                          objectType: c.DomainObjectType.Playlist,
                                                          objectId: r.id,
                                                          objectPosX: 1,
                                                          objectPosY: e + 1,
                                                          children: (0, i.jsx)(m.B, { playlist: r, contentLinesCount: 3, playbackBlockId: '' }),
                                                      },
                                                      r.key,
                                                  )
                                                : (0, i.jsx)(S.V, { 'aria-label': s });
                                        },
                                        totalCount: Y,
                                        onGetDataByPage: b,
                                        pageSize: 20,
                                        totalRequests: t.requestsCount,
                                        listClassName: j().content,
                                        itemClassName: j().item,
                                        handleRef: k,
                                        context: { listAriaLabel: l({ id: 'collection.created-playlists-list' }) },
                                        isMobileLayout: r,
                                        useWindowScroll: r,
                                    }),
                                }),
                            ],
                        }),
                    }),
                });
            });
        },
        39079: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => a });
            var i = r(18755),
                s = r(27277),
                l = r(72288),
                o = r(9630);
            let a = (e) => {
                let { playContextParams: t, entityId: r, playbackId: a, sonataState: n } = e,
                    c = (0, o.e)(),
                    { sonataState: u } = (0, l.g)(),
                    d = n || u,
                    p = !1,
                    y = !1,
                    { contextData: _ } = t,
                    {
                        type: h,
                        meta: { id: m },
                    } = _,
                    x = d.contextId === String(m) && h === d.contextType;
                if (r) {
                    var f;
                    p = r === (null == (f = d.entityMeta) ? void 0 : f.idWithContext);
                } else p = x;
                return (
                    (y = p && d.status === s.MT.PLAYING),
                    {
                        isPlaying: y,
                        isCurrent: p,
                        togglePlay: (0, i.c)(() => {
                            var e;
                            if (!c) return Promise.resolve();
                            let i = null == (e = d.entityMeta) ? void 0 : e.idWithContext;
                            return void 0 !== r && r === i ? c.togglePause(a) : c.playContext(t, a);
                        }),
                        restartPlay: (0, i.c)(() => {
                            null == c || c.setProgress(0, a);
                        }),
                    }
                );
            };
        },
        39318: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => i });
            let i = 'onboarding-tooltip';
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
        43861: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => er });
            var i = r(88800),
                s = r(65724),
                l = r(84961),
                o = r(53548),
                a = r(50987),
                n = r(80822),
                c = r(84807),
                u = r(7600),
                d = r(52104),
                p = r(17392),
                y = r(18593),
                _ = r(18755),
                h = r(65840),
                m = r(71142),
                x = r(19696),
                f = r(15757),
                E = r(24767),
                g = r(13946),
                A = r(85902),
                v = r(24460),
                L = r(5407),
                C = r(57934),
                T = r(84384),
                P = r(4795),
                S = r(78940),
                N = r(55693),
                R = r(39079),
                j = r(72288),
                k = r(86298),
                O = r(81877),
                I = r(49738),
                b = r(91292),
                Y = r(56862),
                D = r(16704),
                M = r(56446),
                U = r(36207),
                z = r(47513),
                w = r(31266),
                K = r(94394),
                F = r(42551),
                B = r(48749),
                J = r(22505),
                q = r(95210),
                H = r(46936),
                W = r(97956),
                X = r(93091),
                G = r(27817),
                V = r(9618),
                $ = r(15425);
            // for PulseSync: BEGIN import the download icon for playlist menu actions
            var pulseSyncPlaylistDownloadIcons = x;
            // for PulseSync: END import the download icon for playlist menu actions
            // for PulseSync: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = i,
                pulseSyncMenuItems = F,
                pulseSyncMenuIcons = pulseSyncPlaylistDownloadIcons;
            // for PulseSync: END imports for native addon context menu items
            // for PulseSync: BEGIN refresh the playlist menu when native addon slots change
            const PulseSyncPlaylistMenuItems = (0, l.PA)(({ inject, items }) => {
                const [, refresh] = (0, o.useReducer)((revision) => revision + 1, 0);
                (0, o.useEffect)(() => {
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
            let Z = (0, l.PA)((e) => {
                    let { playlist: t } = e,
                        { trailer: r } = (0, j.g)(),
                        { shouldShowBuySubscriptionModal: s, showBuySubscriptionModal: l } = (0, V.q)(),
                        o = (0, L.P)(),
                        a = (0, u.S)(),
                        c = (0, _.c)(() => {
                            if (s) return void l();
                            o() || (r.openPlaylistTrailer(t.id), a({ to: n.AppScreen.TrailerScreen }));
                        });
                    return (0, i.jsx)($.N, { onClick: c, disabled: !t.isAvailable });
                }),
                Q = (0, l.PA)((e) => {
                    var t;
                    let { playlist: r, onOpenChange: s, open: l, ...o } = e,
                        {
                            experiments: c,
                            settings: { isMobile: u },
                            user: d,
                        } = (0, j.g)(),
                        y = (0, A.K)(r),
                        _ = (0, v.A)(r),
                        { formatMessage: h } = (0, a.A)(),
                        m = c.checkExperiment(W.z.WebEditorsFeatures, 'on'),
                        x = (0, B.A)({ entityVariant: H.D.PLAYLIST, urlParams: { id: r.uid, kind: r.kind } });
                    // for PulseSync: BEGIN playlist context and native addon menu item rendering
                    const pulseSyncInjectPlaylistMenuItems = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('playlistContextMenu', items, {
                            eventDetail: {
                                id: String(r.kind ?? r.id),
                                uuid: String(r.uuid ?? ''),
                                url: String(r.url ?? ''),
                                ...(r.title ? { title: String(r.title) } : {}),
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
                                            s?.(!1);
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
                        (0, q.N)(l),
                        (0, i.jsxs)(F.W1, {
                            title: r.title,
                            onOpenChange: s,
                            open: l,
                            offsetOptions: 10,
                            isMobile: u,
                            ariaLabel: h({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: p.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                            ...o,
                            // for PulseSync: BEGIN inject native addon items into the playlist context menu
                            children: pulseSyncRenderMenuItems(pulseSyncInjectPlaylistMenuItems, [
                                m && (0, i.jsx)(J.d, { entityVariant: H.D.PLAYLIST, adminUrl: r.isFavouritePlaylist ? void 0 : x }),
                                !u && (0, i.jsx)(G.L, { onClick: _, isPinned: r.isPinned }),
                                !r.isFavouritePlaylist && (0, i.jsx)(X.T, { onClick: y, isLiked: r.isLiked, disabled: !d.isAuthorized }),
                                // for PulseSync: BEGIN download-to-file action in the playlist context menu
                                (r.tracksCount ?? 1) > 0 &&
                                    (0, i.jsx)(F.Dr, {
                                        onClick: r.downloadToFile,
                                        icon: (0, i.jsx)(pulseSyncPlaylistDownloadIcons.t, { variant: 'download', size: 'xxs' }),
                                        children: 'Скачать в файл',
                                    }),
                                // for PulseSync: END download-to-file action in the playlist context menu
                                (null == (t = r.trailer) ? void 0 : t.isAvailable) &&
                                    (0, i.jsx)(w.F, {
                                        blockType: n.EntityTypes.Menu,
                                        blockId: n.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, i.jsx)(K.B, {
                                            objectType: n.DomainObjectType.Playlist,
                                            objectId: r.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, i.jsx)(Z, { playlist: r }),
                                        }),
                                    }),
                            ]),
                            // for PulseSync: END inject native addon items into the playlist context menu
                        })
                    );
                });
            var ee = r(17657),
                et = r.n(ee);
            let er = (0, l.PA)((e) => {
                let { className: t, playlist: r, children: l, contentLinesCount: w, playbackBlockId: K, customDescription: F, onCoverMouseDown: B } = e,
                    J = (0, c.D)(),
                    {
                        trailer: q,
                        user: H,
                        paywall: { modal: W },
                    } = (0, j.g)(),
                    { from: X, utmLink: G } = (0, T.f)({ blockId: K, contextId: r.uuid, contextType: y.K.Playlist }),
                    { formatMessage: V } = (0, a.A)(),
                    { sendLikeSearchFeedback: $, sendNavigateSearchFeedback: Z, sendPlaySearchFeedback: ee } = (0, N.z)(),
                    [er, ei] = (0, o.useState)(!1),
                    [es, el] = (0, o.useState)(!1),
                    [eo, ea] = (0, o.useState)(!1),
                    en = (0, z.r)(r),
                    ec = (0, A.K)(r),
                    eu = (0, v.A)(r),
                    ed = (0, u.S)(),
                    ep = (0, d.g)(),
                    ey = (0, S.Z)(r.url),
                    e_ = (0, C.F)(),
                    eh = (0, L.P)(),
                    em = (0, _.c)((e) => {
                        if ((e.stopPropagation(), eh())) return void e.preventDefault();
                        (q.setUtmLink(G), q.openPlaylistTrailer(r.id), e_(n.DomainObjectType.Playlist, r.id));
                    }),
                    [ex, ef] = (0, o.useState)(!1),
                    { isPlaying: eE, togglePlay: eg } = (0, R.D)({
                        playContextParams: { contextData: { type: y.K.Playlist, meta: { id: r.id, uuid: r.uuid }, from: X, utmLink: G }, loadContextMeta: !0 },
                    }),
                    eA = (0, _.c)(() => {
                        (ed({ to: n.AppScreen.PlaylistScreen }), null == Z || Z());
                    }),
                    ev = (0, _.c)((e) => {
                        (eA(), ey(e));
                    }),
                    eL = (0, P.N)(),
                    eC = (0, _.c)(() => {
                        if (!eh()) {
                            if (eL) return void W.open();
                            (er || eE || (ei(!0), null == ee || ee()), eg(), eE || ep());
                        }
                    }),
                    eT = (0, _.c)(() => {
                        (es || r.isLiked || (el(!0), null == $ || $()), ec());
                    }),
                    eP = (0, _.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eS = (0, _.c)((e) => {
                        (ea(e), ef(e));
                    }),
                    eN = (0, o.useMemo)(() => {
                        var e;
                        return F
                            ? (0, i.jsx)(E.t, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: F }, r.getKey('description'))
                            : (null == (e = r.artists) ? void 0 : e.length)
                              ? (0, i.jsx)(
                                    g.i,
                                    { className: et().artists, artists: r.artists, lineClamp: 1, linkClassName: et().artistLink, captionSize: 's' },
                                    r.getKey('description'),
                                )
                              : void 0;
                    }, [F, r]),
                    eR = (0, h.L)(() => {
                        if (!r.isFavouritePlaylist)
                            return (0, i.jsx)(
                                I.c,
                                {
                                    className: (0, s.$)(et().likeButton, et().control),
                                    isLiked: r.isLiked,
                                    onClick: eT,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !H.isAuthorized,
                                },
                                r.getKey('LikeButton'),
                            );
                    }),
                    ej = (0, o.useMemo)(() => {
                        var e;
                        if (null == r || null == (e = r.trailer) ? void 0 : e.isAvailable)
                            return (0, i.jsx)(
                                U.n,
                                {
                                    children: (0, i.jsx)(
                                        M.k,
                                        { className: (0, s.$)(et().trailerButton, et().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: em },
                                        r.getKey('TrailerButton'),
                                    ),
                                },
                                r.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [em, r]),
                    ek = (0, o.useMemo)(
                        () =>
                            (0, i.jsx)(
                                Y.O,
                                { onClick: eu, isPinned: r.isPinned, className: (0, s.$)(et().pinButton, et().control), withRipple: !1 },
                                r.getKey('PinButton'),
                            ),
                        [eu, r],
                    ),
                    eO = (0, o.useMemo)(
                        () =>
                            (0, i.jsx)(f.t, {
                                className: et().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': p.Kq.playlist.PLAYLIST_CARD,
                                children: (0, i.jsxs)('div', {
                                    className: et().coverBlock,
                                    onClick: ev,
                                    onMouseDown: B,
                                    children: [
                                        (0, i.jsx)(O.B, {
                                            className: et().image,
                                            src: r.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: en,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, i.jsx)(m.h, {
                                            isVisible: eo || ex,
                                            className: et().controls,
                                            playControl: (0, i.jsx)(
                                                D.D,
                                                {
                                                    className: (0, s.$)(et().playButton, et().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: eC,
                                                    isPlaying: eE,
                                                    disabled: !r.isAvailable,
                                                },
                                                r.getKey('PlayButton'),
                                            ),
                                            likeControl: eR,
                                            menuControl: (0, i.jsx)(
                                                Q,
                                                {
                                                    playlist: r,
                                                    onOpenChange: eS,
                                                    open: eo,
                                                    onClick: eP,
                                                    className: (0, s.$)(et().menuButton, et().control),
                                                    icon: (0, i.jsx)(x.t, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': p.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                r.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: ek,
                                            trailerControl: ej,
                                        }),
                                    ],
                                }),
                            }),
                        [ev, B, r, en, eo, ex, eC, eE, eR, eS, eP, ek, ej],
                    ),
                    eI = !!r.actualLikesCount && !r.isLikesCountHidden;
                return (0, i.jsxs)(m.M, {
                    ref: J,
                    'aria-label': en,
                    className: (0, s.$)(et().root, t),
                    title: (0, i.jsx)(E.t, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': p.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, i.jsx)(b.N, { className: et().titleLink, href: r.url, tabIndex: -1, onClick: eA, children: r.title }),
                    }),
                    srTitle: (0, i.jsx)(b.N, { className: et().srTitleLink, href: r.url, onClick: eA, children: r.title }),
                    contentLinesCount: w,
                    view: eO,
                    description: eN,
                    'data-test-id': p.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        eI &&
                            (0, i.jsx)(k.x, {
                                ariaLabel: V({ id: 'entity-names.likes-counter' }, { counter: r.actualLikesCount }),
                                likesCount: r.actualLikesCount,
                                isLiked: r.isLiked,
                                handleLikeClick: ec,
                            }),
                        l,
                    ],
                });
            });
        },
        46606: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { X: () => i }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(i || (i = {})));
        },
        46936: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => i });
            var i = (function (e) {
                return ((e.ALBUM = 'album'), (e.ARTIST = 'artist'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), (e.UGC_TRACK = 'ugc_track'), e);
            })({});
        },
        47513: (e, t, r) => {
            'use strict';
            r.d(t, { r: () => l });
            var i = r(53548),
                s = r(50987);
            let l = (e) => {
                let { formatMessage: t } = (0, s.A)();
                return (0, i.useMemo)(() => {
                    let r = '';
                    e.isLiked && !e.actualLikesCount
                        ? (r = t({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (r =
                              e.actualLikesCount > 0
                                  ? t({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : t({ id: 'entity-names.likes-counter-empty' }));
                    let i = t({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(i, ' ').concat(r);
                }, [t, e]);
            };
        },
        48749: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => l });
            var i = r(60208),
                s = r(46936);
            let l = (e) => {
                let t,
                    { entityVariant: r, urlParams: l } = e,
                    o = (0, i.D)();
                if (
                    l.id &&
                    (t =
                        'production' === o
                            ? ((e) => {
                                  switch (e) {
                                      case s.D.ALBUM:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLJkvqJ0/LJkvqJ1WMQ06nJD=';
                                      case s.D.PLAYLIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3OfLKyfnKA0pl92nJI3YKOfLKyfnKA0YzSwqTyiow91nJD9BzyxWzgcozD9BzgcozD=';
                                      case s.D.ARTIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLKW0nKA0C2SlqTymqRyxCGccMN==';
                                      case s.D.TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgqUWuL2f/qUWuL2gWMQ06nJD=';
                                      case s.D.UGC_TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3IaLl92nJI3YKElLJAeC3ElLJAeFJD9Bzyx';
                                  }
                              })(r)
                            : ((e) => {
                                  switch (e) {
                                      case s.D.ALBUM:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLJkvqJ0/LJkvqJ1WMQ06nJD=';
                                      case s.D.PLAYLIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3OfLKyfnKA0pl92nJI3YKOfLKyfnKA0YzSwqTyiow91nJD9BzyxWzgcozD9BzgcozD=';
                                      case s.D.ARTIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLKW0nKA0C2SlqTymqRyxCGccMN==';
                                      case s.D.TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgqUWuL2f/qUWuL2gWMQ06nJD=';
                                      case s.D.UGC_TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3IaLl92nJI3YKElLJAeC3ElLJAeFJD9Bzyx';
                                  }
                              })(r))
                )
                    return ((e, t) => {
                        let r = ''.concat(e);
                        for (let [e, i] of Object.entries(t)) r.includes(':'.concat(e)) && ((r = r.replace(':'.concat(e), i.toString())), delete t[e]);
                        return ''.concat(r).concat(
                            ((e) => {
                                let t = Object.entries(e)
                                    .map((e) => {
                                        let [t, r] = e;
                                        return ''.concat(t, '=').concat(encodeURIComponent(r));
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
                        l,
                    );
            };
        },
        49944: (e, t, r) => {
            (Promise.resolve().then(r.bind(r, 57328)), Promise.resolve().then(r.bind(r, 32780)));
        },
        51072: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => l });
            var i = r(4182),
                s = r(3150);
            let l = (e, t, r) => {
                switch (e) {
                    case s.j.YANDEX:
                        if (t === i.r.RU || t === i.r.KZ || t === i.r.KG) return 'https://ya.ru';
                        return;
                    case s.j.YANDEX_PROJECTS:
                        if (t === i.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case s.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case s.j.COPYRIGHT_HOLDER:
                        if (t === i.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(r);
                    case s.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(r);
                    case s.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case s.j.HELP:
                        if (t === i.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(r);
                    case s.j.PRIVACY_POLICY:
                        if (t === i.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(r);
                    case s.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case s.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case s.j.PAYWALL_CASHBACK_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case s.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case s.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        52424: (e) => {
            e.exports = { message: 'EditorsFeaturesFailedNotification_message__EIgMe' };
        },
        54320: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => u });
            var i = r(88800),
                s = r(53548),
                l = r(18755),
                o = r(9492),
                a = r(29595),
                n = r(74965),
                c = r(74773);
            let u = (e, t) => {
                let { notify: r, dismiss: u } = (0, n.l)(),
                    d = (0, s.useRef)(void 0),
                    p = (0, l.c)(() => {
                        var r;
                        (u({ notificationId: d.current }), (d.current = 0));
                        let i = [...(null != (r = e.lastRejectedPagesList) ? r : [])].reverse().filter((t) => {
                            var r;
                            return (null == (r = e.pageStates) ? void 0 : r[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            i.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, s.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !d.current && (d.current = r((0, i.jsx)(o.L, { reloadBlocks: p }), { containerId: a.u.ERROR, autoClose: !1 }));
                }, [u, p, r, e.rejectedPagesCount]);
            };
        },
        57276: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => u });
            var i = r(3176),
                s = r(1812),
                l = r(50273),
                o = Object.prototype,
                a = Function.prototype.toString,
                n = o.hasOwnProperty,
                c = a.call(Object);
            let u = function (e) {
                if (!(0, l.A)(e) || '[object Object]' != (0, i.A)(e)) return !1;
                var t = (0, s.A)(e);
                if (null === t) return !0;
                var r = n.call(t, 'constructor') && t.constructor;
                return 'function' == typeof r && r instanceof r && a.call(r) == c;
            };
        },
        57328: (e, t, r) => {
            'use strict';
            r.d(t, { WithAuth: () => x });
            var i = r(88800),
                s = r(84961),
                l = r(58390),
                o = r(65724),
                a = r(74648),
                n = r(17392),
                c = r(97674),
                u = r(24767),
                d = r(7628),
                p = r(42674),
                y = r.n(p);
            let _ = (0, s.PA)(() =>
                (0, i.jsxs)('div', {
                    className: y().root,
                    'data-test-id': n.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, i.jsx)(c.t, {
                            className: (0, o.$)(y().title, y().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': n.e8.login.LOGIN_TITLE,
                            children: (0, i.jsx)(a.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, i.jsx)(u.t, {
                            className: (0, o.$)(y().text, y().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': n.e8.login.LOGIN_TEXT,
                            children: (0, i.jsx)(a.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, i.jsx)(d.H, { size: 'l', className: y().button }),
                    ],
                }),
            );
            var h = r(4370),
                m = r(72288);
            let x = (0, s.PA)((e) => {
                let { children: t, withRedirectToMainPage: r } = e,
                    { user: s } = (0, m.g)();
                return s.isAuthorized ? t : (r && (0, l.redirect)(h.Z.main.href), (0, i.jsx)(_, {}));
            });
        },
        58217: (e, t, r) => {
            'use strict';
            r.d(t, { l: () => d });
            var i = r(53548),
                s = r(54020),
                l = r(18755),
                o = r(4086),
                a = r(41928),
                n = r(72288),
                c = r(85587),
                u = r(15253);
            let d = (e) => {
                let {
                        entity: t,
                        entityType: r,
                        getStorageKey: d,
                        callback: p,
                        onAfterHandled: y,
                        onBeforeHandle: _,
                        onReject: h,
                        modalBehavior: m,
                        preventDefaultWhenSafe: x,
                    } = e,
                    {
                        disclaimerModalState: f,
                        modals: { disclaimerModal: E },
                    } = (0, n.g)(),
                    g = (0, i.useRef)(String((0, s.A)())),
                    A = (0, i.useRef)(!1),
                    v = (0, i.useRef)(!1),
                    L = (0, i.useRef)(0),
                    C = (0, i.useRef)(!0),
                    T = (0, a.N)().get(o.U2),
                    P = null == t ? void 0 : t.getDisclaimerEntityRef(r),
                    S = (0, l.c)((e) => {
                        (x && (null == e || e.preventDefault()), p && p(e), y && y());
                    });
                (0, i.useEffect)(() => {
                    f.isUnsafeDisclaimerConfirmed && f.id === g.current && !A.current && (S(), (A.current = !0));
                }, [f.id, f.isUnsafeDisclaimerConfirmed, S]);
                let N = null == t ? void 0 : t.resolvedModalData,
                    R =
                        f.id === g.current &&
                        f.entityType === (null == P ? void 0 : P.entityType) &&
                        f.entityId === (null == P ? void 0 : P.entityId) &&
                        f.isNeededToLoad &&
                        !!(null == t ? void 0 : t.isLegalRejected);
                return (
                    (0, i.useEffect)(() => {
                        R && N && f.setModalData(N);
                    }, [f, R, N]),
                    (0, i.useEffect)(
                        () => (
                            (C.current = !0),
                            () => {
                                ((C.current = !1), (L.current += 1), (v.current = !1));
                            }
                        ),
                        [
                            t,
                            null == P ? void 0 : P.entityType,
                            null == P ? void 0 : P.entityId,
                            null == t ? void 0 : t.isLegalRejected,
                            null == t ? void 0 : t.isUnsafeLegal,
                        ],
                    ),
                    (0, l.c)(async (e) => {
                        if (v.current) return;
                        ((v.current = !0), (L.current += 1));
                        let i = L.current;
                        try {
                            if ((null == _ || _(e), t)) {
                                var s, l, o;
                                let a = t.getDisclaimerEntityRef(r),
                                    n = null != (s = null == d ? void 0 : d(t, a)) ? s : ''.concat(a.entityType, '_').concat(a.entityId),
                                    p = t.isLegalRejected || t.isUnsafeLegal;
                                if (t.isUnsafeLegal) {
                                    let t = T.get(u.c.ExEx);
                                    if (null == t ? void 0 : t.includes(n)) return void S(e);
                                }
                                if (p) {
                                    null == e || e.preventDefault();
                                    let r = await t.getModalDisclaimerData();
                                    if (L.current !== i || !C.current) return;
                                    (f.setType(t.isUnsafeLegal ? c.Z.UNSAFE : c.Z.REJECT),
                                        f.setDisclaimerRejectHandler(null != h ? h : null),
                                        f.setId(g.current),
                                        f.setEntityKey(n),
                                        f.setCurrentEntityRef(a.entityType, a.entityId),
                                        f.setShouldHistoryBack(!!(null == m ? void 0 : m.shouldHistoryBack)),
                                        f.setShouldCloseModalOnOutsidePress(null == (l = null == m ? void 0 : m.closeOnOutside) || l),
                                        f.setShouldCloseModalOnEscape(null == (o = null == m ? void 0 : m.closeOnEscape) || o),
                                        f.setModalData(null != r ? r : null),
                                        (A.current = !1),
                                        E.open());
                                    return;
                                }
                                (x && (null == e || e.preventDefault()), S(e));
                                return;
                            }
                            (x && (null == e || e.preventDefault()), S(e));
                        } finally {
                            L.current === i && (v.current = !1);
                        }
                    })
                );
            };
        },
        60266: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => o });
            var i = r(88800);
            r(30282);
            var s = r(11006),
                l = r.n(s);
            let o = (e) => {
                let { children: t } = e;
                return (0, i.jsx)('footer', { className: l().empty });
            };
        },
        62293: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => s });
            var i = r(97956);
            let s = (e) => {
                let { checkExperiment: t, getDisclaimerContent: r, getExplicitContent: s, userRegion: l } = e;
                return 'ru' === l && t(i.z.WebNextFooterDisclaimer, 'on') ? r() : s();
            };
        },
        65343: (e) => {
            e.exports = {
                root: 'CollectionPlaylistsCreatedPage_root__o77CF',
                scrollContainer: 'CollectionPlaylistsCreatedPage_scrollContainer__Spb2M',
                important: 'CollectionPlaylistsCreatedPage_important__DLkOq',
                content: 'CollectionPlaylistsCreatedPage_content___qalr',
                footer: 'CollectionPlaylistsCreatedPage_footer__I2jJa',
                item: 'CollectionPlaylistsCreatedPage_item__2RmBg',
            };
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function r(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function i(e) {
                var i = [];
                return (function e(s) {
                    if (null === s || 'object' != typeof s) return s;
                    if (-1 !== i.indexOf(s)) return '[Circular]';
                    if ((i.push(s), 'function' == typeof s.toJSON))
                        try {
                            var l = e(s.toJSON());
                            return (i.pop(), l);
                        } catch (e) {
                            return r(e);
                        }
                    if (Array.isArray(s)) {
                        var o = s.map(e);
                        return (i.pop(), o);
                    }
                    var a = Object.keys(s).reduce(function (i, l) {
                        return (
                            (i[l] = e(
                                (function (e, i) {
                                    if (t.call(e, i))
                                        try {
                                            return e[i];
                                        } catch (e) {
                                            return r(e);
                                        }
                                    return e[i];
                                })(s, l),
                            )),
                            i
                        );
                    }, {});
                    return (i.pop(), a);
                })(e);
            }
            ((e.exports = function (e, t, r) {
                return JSON.stringify(i(e), t, r);
            }),
                (e.exports.ensureProperties = i));
        },
        74406: (e) => {
            e.exports = { menuItem: 'ContextMenuWithCheckItem_menuItem__x6QcI', icon: 'ContextMenuWithCheckItem_icon__GowgV' };
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => m });
            var i = r(88800),
                s = r(65724),
                l = r(61013),
                o = r(53548);
            let a = (e) => {
                    let { style: t, forwardRef: r, context: s, ...l } = e,
                        o = (null == s ? void 0 : s.listAriaLabel) || void 0,
                        a = (null == s ? void 0 : s.listRole) || 'region';
                    return (0, i.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: a, 'aria-label': o, style: { ...t }, ref: r, ...l });
                },
                n = (0, o.forwardRef)((e, t) => (0, i.jsx)(a, { forwardRef: t, ...e }));
            var c = r(16434),
                u = r.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: r, withFooter: l, withHeader: o, withForceScroll: a, ...n } = e;
                    return (0, i.jsx)('div', {
                        className: (0, s.$)(u().scroller, { [u().scroller_withFooter]: l, [u().scroller_withHeader]: o, [u().scroller_withForceScroll]: a }),
                        style: { ...t },
                        ref: r,
                        ...n,
                        tabIndex: -1,
                    });
                },
                p = (0, o.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
            var y = r(11689),
                _ = r(75151);
            let h = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: s,
                            debounceDurationInMs: l = 100,
                            totalCount: a = 0,
                            shouldTriggerRangeChangedOn: n = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [p, h] = (0, o.useState)(null),
                        m = (0, o.useMemo)(
                            () =>
                                (0, y.A)((e) => {
                                    if ((null == s || s(e), n.length > 0 && h(e), t && r)) {
                                        let i = Math.floor(e.endIndex / t) + 1,
                                            s = Math.floor(e.startIndex / t);
                                        for (let e = s; e < i; e++) r(e);
                                    }
                                }, l),
                            [l, s, t, r, n],
                        );
                    (0, o.useEffect)(() => {
                        n.length > 0 && p && m(p);
                    }, n);
                    let x = (0, o.useMemo)(() => {
                        if (c)
                            return (0, y.A)((e) => {
                                c(e);
                            }, l);
                    }, [c, l]);
                    return (0, i.jsx)(_.sN, { ref: u, rangeChanged: m, totalCount: a, endReached: x, ...d });
                },
                m = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: a,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: y,
                            listClassName: _,
                            overscan: m = 700,
                            pageSize: x = 20,
                            totalCount: f,
                            totalRequests: E,
                            debounceDurationInMs: g,
                            initialItemCount: A,
                            minInitialItemCount: v = 20,
                            handleRef: L,
                            alwaysShowScrollbar: C = !1,
                            testId: T,
                            isMobileLayout: P = !1,
                            shouldTriggerRangeChangedOn: S,
                            ...N
                        } = e,
                        [R, j] = (0, o.useState)(!1),
                        k = (0, o.useMemo)(
                            () =>
                                (0, l.A)((e) => {
                                    j(e);
                                }, 100),
                            [],
                        ),
                        O = (0, o.useMemo)(() => {
                            var e, t;
                            return P
                                ? {
                                      Scroller: p,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : n,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: p,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : n,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, E, P]),
                        I = A ? Math.min(A, v) : void 0;
                    return (0, i.jsxs)('div', {
                        className: (0, s.$)(u().root, { [u().root_scrolling]: R || C, [u().root_notScrolling]: !R && !C }, t),
                        'data-test-id': T,
                        children: [
                            P && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, i.jsx)(h, {
                                overscan: m,
                                components: O,
                                listClassName: _,
                                itemClassName: d,
                                isScrolling: k,
                                itemContent: y,
                                scrollerRef: L,
                                totalCount: f,
                                pageSize: x,
                                onPageHandler: a,
                                onRangeHandler: c,
                                debounceDurationInMs: g,
                                initialItemCount: I,
                                shouldTriggerRangeChangedOn: S,
                                ...N,
                            }),
                            P && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
                };
        },
        85587: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => i, n: () => s });
            var i = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                s = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        85902: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => y });
            var i = r(88800),
                s = r(96706),
                l = r(53548),
                o = r(50987),
                a = r(19388),
                n = r(29595),
                c = r(74965),
                u = r(72288),
                d = r(66943),
                p = r(30832);
            let y = (e) => {
                let { user: t } = (0, u.g)(),
                    { notify: r } = (0, c.l)(),
                    [y, _] = (0, l.useState)(!1),
                    { formatMessage: h } = (0, o.A)();
                return (0, l.useCallback)(async () => {
                    if (!t.isAuthorized) return void r((0, i.jsx)(d.h, { error: h({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                    if (y) return;
                    let l = { ...(0, s.HO)(e), url: e.url, isLiked: !e.isLiked };
                    _(!0);
                    let o = await e.toggleLike();
                    (_(!1),
                        o === a.f.OK
                            ? r((0, i.jsx)(p.T, { playlist: l }), { containerId: n.u.INFO })
                            : r((0, i.jsx)(d.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: n.u.ERROR }));
                }, [t.isAuthorized, y, e, h, r]);
            };
        },
        89916: (e, t, r) => {
            'use strict';
            r.d(t, { GX: () => l.G, X1: () => i.X, m5: () => s.m });
            var i = r(46606),
                s = r(91136),
                l = r(19840);
            r(17017);
        },
        91136: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => s });
            class i extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: r = 'E_INTERNAL', data: s = {}, ...l } = t,
                        o = e || 'Internal error';
                    (super(o, l), (this.message = o), (this.code = r), (this.data = s), (this.stack = Error(o).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
            class s extends i {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...r } = {}) {
                    (super(e, { code: t, ...r }), Object.setPrototypeOf(this, s.prototype));
                }
            }
        },
        94144: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => s, P: () => l });
            var i = r(53548);
            let s = (0, i.createContext)(null),
                l = () => (0, i.useContext)(s);
        },
        95958: (e, t, r) => {
            'use strict';
            r.d(t, { J9: () => a, NU: () => l, R8: () => u, U_: () => s, VT: () => o, Vj: () => d, n4: () => c, uU: () => i, z9: () => n });
            var i = 'http.method',
                s = 'http.url',
                l = 'http.url.query',
                o = 'http.request.headers',
                a = 'http.response.headers',
                n = 'http.status_code',
                c = 'http.response.duration',
                u = 'exception.message',
                d = 'exception.code';
        },
        98331: (e, t, r) => {
            'use strict';
            function i({ component: e, status: t, method: r, path: i, host: s }) {
                let l = s ? `${s} ` : '';
                return `[${e}] Request ${t} ${r} ${l}${i}`;
            }
            r.d(t, { n: () => i });
        },
        98904: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => T });
            var i = r(88800),
                s = r(65724),
                l = r(84961),
                o = r(50987),
                a = r(30282),
                n = r(94144),
                c = r(51072),
                u = r(3150);
            let d = (e) => {
                let { formatMessage: t, language: r, tld: i, year: s } = e;
                return {
                    year: s,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, i, r) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, i, r) },
                };
            };
            var p = r(62293),
                y = r(99839);
            let _ = (e) => e(new Date(), (0, y.m)());
            var h = r(51611),
                m = r(72288),
                x = r(11006),
                f = r.n(x),
                E = r(17392),
                g = r(24767),
                A = r(91292);
            let v = (e) => {
                    let { className: t, data: r } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, s.$)(f().copyrights, t),
                        'data-test-id': E.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, i.jsxs)(g.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: f().text,
                                children: [
                                    '\xa9 ',
                                    r.year,
                                    ' \xa0',
                                    (0, i.jsx)(A.N, {
                                        target: '_blank',
                                        href: r.yandexMusic.url,
                                        className: (0, s.$)(f().copyrightLink, f().yandexMusicLink),
                                        'data-test-id': E.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: r.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(g.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, i.jsx)(A.N, {
                                target: '_blank',
                                href: r.yandexProjects.url,
                                className: f().copyrightLink,
                                'data-test-id': E.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: r.yandexProjects.title,
                            }),
                        ],
                    });
                },
                L = (e) => {
                    let { disclaimer: t, links: r } = e;
                    return (0, i.jsxs)('div', {
                        className: f().links,
                        children: [
                            (0, i.jsx)('ol', {
                                className: f().list,
                                'data-test-id': E.S7.FOOTER_LINKS_LIST,
                                children: r.map((e) => {
                                    let { id: t, title: r, url: s } = e;
                                    return (0, i.jsx)(
                                        'li',
                                        {
                                            className: f().item,
                                            children: (0, i.jsx)(A.N, { target: '_blank', href: s, className: f().link, 'data-test-id': E.S7.FOOTER_LINK, children: r }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, i.jsx)(g.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: f().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': E.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                C = (e) => {
                    let { className: t, data: r } = e;
                    return (0, i.jsxs)('footer', {
                        className: (0, s.$)(f().root, f().important, t),
                        'data-test-id': E.S7.FOOTER,
                        children: [(0, i.jsx)(L, { links: r.links, disclaimer: r.disclaimer }), (0, i.jsx)(v, { data: r.copyrights })],
                    });
                };
            (0, l.PA)((e) => {
                let { className: t } = e,
                    { location: r } = (0, m.g)(),
                    { formatDate: s, formatMessage: l } = (0, o.A)(),
                    { language: a } = (0, h.h)(),
                    n = d({ formatMessage: l, language: a, tld: r.tld, year: _(s) });
                return (0, i.jsx)(v, { className: t, data: n });
            });
            let T = (0, l.PA)((e) => {
                var t;
                let { className: r } = e,
                    { experiments: l, location: y, user: x } = (0, m.g)(),
                    { formatDate: E, formatMessage: g } = (0, o.A)(),
                    { isEnabled: A } = null != (t = (0, n.P)()) ? t : {},
                    { language: v } = (0, h.h)(),
                    L = ((e) => {
                        let { checkExperiment: t, formatMessage: r, isWebApplication: i, language: s, tld: l, userRegion: o, year: a } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: r, tld: i, language: s, userRegion: l } = e,
                                    o = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, i, s) },
                                    a = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, i, s) },
                                    n = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, i, s) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, i, s),
                                    },
                                    p = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, i, s) },
                                    y = [o, n, d];
                                return (r && 'ru' === l && y.push(a), y.push(p), y);
                            })({ formatMessage: r, isWebApplication: i, language: s, tld: l, userRegion: o }),
                            disclaimer: (0, p.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => r({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => r({ id: 'footer.explicit-content' }),
                                userRegion: o,
                            }),
                            copyrights: d({ formatMessage: r, language: s, tld: l, year: a }),
                        };
                    })({
                        checkExperiment: (e, t) => l.checkExperiment(e, t),
                        formatMessage: g,
                        isWebApplication: a.$3,
                        tld: y.tld,
                        language: v,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: _(E),
                    });
                return (0, i.jsx)(C, { className: (0, s.$)({ [f().root_withOffsetForDeeplink]: A }, r), data: L });
            });
        },
        98939: (e, t, r) => {
            'use strict';
            r.d(t, { dZ: () => h, Nh: () => m, xW: () => u });
            var i = r(9519),
                s = r(98331),
                l = r(95958),
                o = r(33580),
                a = r(16992),
                n = r(69629);
            function c(e, t, r) {
                let i = (function (e) {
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
                                                return [null === e ? 'null' : n(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return n(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(r);
                void 0 !== i && (e[t] = i);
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
                let r = {},
                    i = e instanceof Headers ? e.entries() : Object.entries((0, o.u4)(e) ? e : {}),
                    s = 'request' === t ? l.VT : l.J9;
                for (let [e, t] of i) {
                    let i = e.toLowerCase(),
                        l = u.includes('request.headers.'.concat(i)) || u.includes('response.headers.'.concat(i)) ? 'SECRET' : t;
                    c(r, ''.concat(s, '.').concat(i), l);
                }
                return r;
            }
            function p(e) {
                return (0, o.u4)(e) ? e : {};
            }
            function y(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function _(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class h {
                logError(e, t, r, i) {
                    var s, l, o;
                    let a = p(r.cause),
                        n = p(a.request),
                        c = p(a.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (s = n.method) ? s : c.method,
                            url: y(n.url) || y(n.requestUrl) || y(c.url),
                            headers: null != (l = n.headers) ? l : c.headers,
                            body: 'function' == typeof n.json ? void 0 : null != (o = n.json) ? o : c.json,
                        },
                        response: void 0 === a.response ? void 0 : p(a.response),
                        error: r,
                        retryCount: i,
                    });
                }
                log(e) {
                    var t, r;
                    let { level: i, status: o, request: n, error: u } = e,
                        h = y(n.url),
                        m = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(h),
                        x = (function (e, t, r) {
                            let { request: i, response: s, retryCount: o } = e,
                                a = {};
                            if (
                                (c(a, l.uU, i.method),
                                c(a, l.U_, t),
                                c(a, l.NU, (null == r ? void 0 : r.search) ? r.search.slice(1) : void 0),
                                c(a, 'http.request.body', i.body),
                                c(a, 'http.request.retries', o),
                                Object.assign(a, d(i.headers, 'request')),
                                s)
                            ) {
                                let e = p(s.timings);
                                (c(a, l.z9, _(s)), c(a, l.n4, p(e.phases).total), Object.assign(a, d(s.headers, 'response')));
                            }
                            return a;
                        })(e, h, m),
                        f = 'string' == typeof n.method && n.method ? n.method : 'unknown',
                        E = (0, s.n)({
                            component: 'Resource',
                            status: o,
                            method: f,
                            host: null != (t = null == m ? void 0 : m.origin) ? t : 'unknown',
                            path: null != (r = null == m ? void 0 : m.pathname) ? r : 'unknown',
                        });
                    if (!u) return void this.logger[i](E, x);
                    let [g, A] = (0, a.$)(E, u),
                        v = { ...x, ...A };
                    (c(v, 'exception.data', u.data), this.logger[i](g, v));
                }
                constructor(e) {
                    ((0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, i._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, i._)(this, 'afterResponseHook', (e) => {
                            let t = p(e),
                                r = _(t);
                            if (void 0 !== r && r >= 200 && r <= 299) {
                                let r = p(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: r.method, url: e.url, headers: r.headers, body: r.body }, response: t });
                            }
                            return e;
                        }),
                        (0, i._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let m = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99839: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => i });
            let i = () => ({ year: 'numeric' });
        },
        99890: (e, t, r) => {
            'use strict';
            r.d(t, { C8: () => l, UC: () => o, dM: () => a, uV: () => n });
            var i = r(89916),
                s = r(98939);
            let l = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                o = (e) => (e.uid ? 'authorized' : 'no-uid'),
                a = (e) => {
                    if (!(e instanceof i.m5) || !(0, s.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, s.Nh)(e.cause)) return;
                        let t = e.cause.response;
                        if ('object' == typeof t && null !== t) {
                            if ('statusCode' in t && 'number' == typeof t.statusCode) return t.statusCode;
                            if ('status' in t && 'number' == typeof t.status) return t.status;
                        }
                    })(e);
                    return void 0 === t ? 'transport' : 401 === t ? '401' : t >= 400 && t < 500 ? '4xx' : t >= 500 && t < 600 ? '5xx' : 'unexpected';
                },
                n = (e) => {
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
                4262, 3089, 3418, 692, 1191, 3165, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 5200, 1424, 3317, 5847, 3291, 763,
                2670, 7358,
            ],
            () => e((e.s = 49944)),
        ),
            (_N_E = e.O()));
    },
]);

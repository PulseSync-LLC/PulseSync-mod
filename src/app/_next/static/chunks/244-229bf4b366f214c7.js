(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [244],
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
            r.d(t, { l: () => n });
            var i = r(88800),
                s = r(15077),
                l = r(33719);
            let n = (e) => {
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
                n = r(17392),
                o = r(18755),
                a = r(31006),
                c = r(24767),
                u = r(99890),
                d = r(4086),
                p = r(41928);
            let y = (e) => {
                let { size: t = 'm', variant: r = 'default', color: y = 'primary', withRipple: _ = !0, buttonText: h, isBlock: m, key: x, className: E } = e,
                    f = (0, l.useRouter)(),
                    A = (0, p.N)().get(d.QG),
                    g = (0, o.c)(() => {
                        A.authorizationUrl && ((0, u.uV)({ stage: 'attempt-start', trigger: 'user' }), f.push(A.authorizationUrl));
                    });
                return (0, i.jsx)(
                    a.t,
                    {
                        onClick: g,
                        className: E,
                        isBlock: m,
                        color: y,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: _,
                        'data-test-id': n.S7.UNAUTHORIZED_BUTTON,
                        children: h || (0, i.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, i.jsx)(s.A, { id: 'authorization.enter-button' }) }),
                    },
                    x,
                );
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
                        familyInvite: n,
                        freeAccess: o,
                    } = (0, s.g)(),
                    a = null == (e = l.browserInfo) ? void 0 : e.isTouch,
                    c = n.modal.isOpened;
                return (0, i.useMemo)(
                    () => ({
                        showBuySubscriptionModal: t.open,
                        hideBuySubscriptionModal: t.close,
                        shouldShowBuySubscriptionModal: (o.isFreeWebUser || !r.isAuthorized) && !!a && !c,
                    }),
                    [t.close, t.open, o.isFreeWebUser, a, r.isAuthorized, c],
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
            r.d(t, { N: () => a });
            var i = r(88800),
                s = r(74648),
                l = r(17392),
                n = r(19696),
                o = r(42551);
            let a = (e) => {
                let { onClick: t, className: r, disabled: a } = e;
                return (0, i.jsx)(o.Dr, {
                    className: r,
                    onClick: t,
                    icon: (0, i.jsx)(n.t, { variant: 'trailer', size: 'xxs' }),
                    disabled: a,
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
            r.d(t, { $: () => a });
            var i = r(95958),
                s = r(3176),
                l = r(50273),
                n = r(57276);
            let o = function (e) {
                if (!(0, l.A)(e)) return !1;
                var t = (0, s.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, n.A)(e));
            };
            function a(e, t) {
                let r = ((e) => {
                        try {
                            return o(e) ? e : Error(String(e));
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
                n = r(30282),
                o = r(17392),
                a = r(42551),
                c = r(72288),
                u = r(46936),
                d = r(53548),
                p = r(29595),
                y = r(74965),
                _ = r(27506),
                h = r(74648),
                m = r(24767),
                x = r(59304),
                E = r(52424),
                f = r.n(E);
            let A = (e) => {
                    let { closeToast: t } = e;
                    return (0, i.jsx)(x.$, {
                        message: (0, i.jsx)(m.t, {
                            className: f().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, i.jsx)(h.A, { id: 'playlist-errors.failed-part-tracks-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                },
                g = (e) => {
                    let { closeToast: t } = e;
                    return (0, i.jsx)(x.$, {
                        message: (0, i.jsx)(m.t, {
                            className: f().message,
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
            let T = (e) => {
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
                C = () =>
                    (0, i.jsx)(x.$, {
                        message: (0, i.jsx)(m.t, {
                            variant: 'div',
                            size: 'm',
                            className: L().text,
                            children: (0, i.jsx)(h.A, { id: 'notifications-info.xlsx-loading' }),
                        }),
                        coverRadius: 's',
                    }),
                S = function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 40,
                        { fullscreenPlayer: t, playlist: r } = (0, c.g)(),
                        { notify: s, dismiss: l } = (0, y.l)(),
                        n = (0, d.useRef)(null),
                        o = t.isOpened ? p.u.FULLSCREEN_INFO : p.u.INFO;
                    return (0, d.useCallback)(async () => {
                        ((n.current = s((0, i.jsx)(C, {}), { containerId: o, autoClose: !1 })),
                            await r.editorFeature.getAllPlaylistItems({ batchSize: e }),
                            (await r.editorFeature.exportToExcel()) === _.F.OK
                                ? r.areAllTracksUploaded
                                    ? s((0, i.jsx)(T, {}), { containerId: o })
                                    : s((0, i.jsx)(A, {}), { containerId: t.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR, autoClose: !1 })
                                : s((0, i.jsx)(g, {}), { containerId: t.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR, autoClose: !1 }),
                            l({ notificationId: n.current, forceClose: !0 }));
                    }, [e, l, t.isOpened, o, s, r.areAllTracksUploaded, r.editorFeature]);
                };
            var P = r(65724),
                R = r(19696),
                N = r(74406),
                O = r.n(N);
            let k = (e) => {
                    let { text: t, onClick: r, isDisabled: s, className: l, isActive: n, 'aria-label': o } = e;
                    return (0, i.jsxs)(a.Dr, {
                        className: (0, P.$)(l, O().menuItem),
                        onClick: r,
                        disabled: s,
                        isSubMenu: !0,
                        children: [
                            (0, i.jsx)(m.t, { variant: 'div', size: 'm', lineClamp: 1, children: t }),
                            n && (0, i.jsx)(R.t, { className: O().icon, size: 'xxxs', variant: 'check', 'aria-label': o }),
                        ],
                    });
                },
                j = (0, s.PA)(() => {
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
                Y = (0, s.PA)(() => {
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
            var D = r(58390),
                b = r(18755);
            let M = (0, s.PA)((e) => {
                    let { adminUrl: t } = e;
                    (0, D.useRouter)();
                    let r = (0, b.c)(() => {
                        window.open(t, '_blank');
                    });
                    return (0, i.jsx)(a.Dr, {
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
                    S();
                    let h = t === u.D.PLAYLIST && s,
                        m = t === u.D.PLAYLIST && s,
                        x = t === u.D.PLAYLIST && s,
                        E = t === u.D.PLAYLIST && s;
                    return (0, i.jsxs)(a.W1, {
                        label: _({ id: 'interface-actions.editorial-tools' }),
                        menuClassName: d,
                        offsetOptions: 3,
                        isMobile: y,
                        disabled: p,
                        'data-test-id': o.OA.playlist.CONTEXT_MENU_EDITOR_FEATURES_BUTTON,
                        children: [r && (0, i.jsx)(M, { adminUrl: r }), h && (0, i.jsx)(Y, {}), m && (0, i.jsx)(I, {}), x && (0, i.jsx)(j, {}), E && !n.NN && 0],
                    });
                });
        },
        24460: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => p });
            var i = r(88800),
                s = r(96706),
                l = r(53548),
                n = r(50987),
                o = r(29595),
                a = r(74965),
                c = r(72288),
                u = r(66943),
                d = r(6322);
            let p = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: r } = (0, a.l)(),
                    { formatMessage: p } = (0, n.A)(),
                    [y, _] = (0, l.useState)(!1);
                return (0, l.useCallback)(async () => {
                    if (!t.isAuthorized) return void r((0, i.jsx)(u.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (y) return;
                    let l = { ...(0, s.HO)(e), url: e.url, isPinned: !e.isPinned };
                    _(!0);
                    let n = await e.togglePin();
                    (_(!1),
                        n
                            ? r((0, i.jsx)(d.l, { playlist: l }), { containerId: o.u.INFO })
                            : r((0, i.jsx)(u.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t.isAuthorized, y, e, r, p]);
            };
        },
        30832: (e, t, r) => {
            'use strict';
            r.d(t, { T: () => n });
            var i = r(88800),
                s = r(15077),
                l = r(42729);
            let n = (e) => {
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
        39079: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => o });
            var i = r(18755),
                s = r(27277),
                l = r(72288),
                n = r(9630);
            let o = (e) => {
                let { playContextParams: t, entityId: r, playbackId: o, sonataState: a } = e,
                    c = (0, n.e)(),
                    { sonataState: u } = (0, l.g)(),
                    d = a || u,
                    p = !1,
                    y = !1,
                    { contextData: _ } = t,
                    {
                        type: h,
                        meta: { id: m },
                    } = _,
                    x = d.contextId === String(m) && h === d.contextType;
                if (r) {
                    var E;
                    p = r === (null == (E = d.entityMeta) ? void 0 : E.idWithContext);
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
                            return void 0 !== r && r === i ? c.togglePause(o) : c.playContext(t, o);
                        }),
                        restartPlay: (0, i.c)(() => {
                            null == c || c.setProgress(0, o);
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
                n = r(53548),
                o = r(50987),
                a = r(80822),
                c = r(84807),
                u = r(7600),
                d = r(52104),
                p = r(17392),
                y = r(18593),
                _ = r(18755),
                h = r(65840),
                m = r(71142),
                x = r(19696),
                E = r(15757),
                f = r(24767),
                A = r(13946),
                g = r(85902),
                v = r(24460),
                L = r(5407),
                T = r(57934),
                C = r(84384),
                S = r(4795),
                P = r(78940),
                R = r(55693),
                N = r(39079),
                O = r(72288),
                k = r(86298),
                j = r(81877),
                I = r(49738),
                Y = r(91292),
                D = r(56862),
                b = r(16704),
                M = r(56446),
                U = r(36207),
                z = r(47513),
                w = r(31266),
                K = r(94394),
                F = r(42551),
                B = r(48749),
                J = r(22505),
                H = r(95210),
                W = r(46936),
                q = r(97956),
                G = r(93091),
                X = r(27817),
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
                const [, refresh] = (0, n.useReducer)((revision) => revision + 1, 0);
                (0, n.useEffect)(() => {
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
                        { trailer: r } = (0, O.g)(),
                        { shouldShowBuySubscriptionModal: s, showBuySubscriptionModal: l } = (0, V.q)(),
                        n = (0, L.P)(),
                        o = (0, u.S)(),
                        c = (0, _.c)(() => {
                            if (s) return void l();
                            n() || (r.openPlaylistTrailer(t.id), o({ to: a.AppScreen.TrailerScreen }));
                        });
                    return (0, i.jsx)($.N, { onClick: c, disabled: !t.isAvailable });
                }),
                Q = (0, l.PA)((e) => {
                    var t;
                    let { playlist: r, onOpenChange: s, open: l, ...n } = e,
                        {
                            experiments: c,
                            settings: { isMobile: u },
                            user: d,
                        } = (0, O.g)(),
                        y = (0, g.K)(r),
                        _ = (0, v.A)(r),
                        { formatMessage: h } = (0, o.A)(),
                        m = c.checkExperiment(q.z.WebEditorsFeatures, 'on'),
                        x = (0, B.A)({ entityVariant: W.D.PLAYLIST, urlParams: { id: r.uid, kind: r.kind } });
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
                        (0, H.N)(l),
                        (0, i.jsxs)(F.W1, {
                            title: r.title,
                            onOpenChange: s,
                            open: l,
                            offsetOptions: 10,
                            isMobile: u,
                            ariaLabel: h({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: p.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                            ...n,
                            // for PulseSync: BEGIN inject native addon items into the playlist context menu
                            children: pulseSyncRenderMenuItems(pulseSyncInjectPlaylistMenuItems, [
                                m && (0, i.jsx)(J.d, { entityVariant: W.D.PLAYLIST, adminUrl: r.isFavouritePlaylist ? void 0 : x }),
                                !u && (0, i.jsx)(X.L, { onClick: _, isPinned: r.isPinned }),
                                !r.isFavouritePlaylist && (0, i.jsx)(G.T, { onClick: y, isLiked: r.isLiked, disabled: !d.isAuthorized }),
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
                                        blockType: a.EntityTypes.Menu,
                                        blockId: a.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, i.jsx)(K.B, {
                                            objectType: a.DomainObjectType.Playlist,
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
                        trailer: H,
                        user: W,
                        paywall: { modal: q },
                    } = (0, O.g)(),
                    { from: G, utmLink: X } = (0, C.f)({ blockId: K, contextId: r.uuid, contextType: y.K.Playlist }),
                    { formatMessage: V } = (0, o.A)(),
                    { sendLikeSearchFeedback: $, sendNavigateSearchFeedback: Z, sendPlaySearchFeedback: ee } = (0, R.z)(),
                    [er, ei] = (0, n.useState)(!1),
                    [es, el] = (0, n.useState)(!1),
                    [en, eo] = (0, n.useState)(!1),
                    ea = (0, z.r)(r),
                    ec = (0, g.K)(r),
                    eu = (0, v.A)(r),
                    ed = (0, u.S)(),
                    ep = (0, d.g)(),
                    ey = (0, P.Z)(r.url),
                    e_ = (0, T.F)(),
                    eh = (0, L.P)(),
                    em = (0, _.c)((e) => {
                        if ((e.stopPropagation(), eh())) return void e.preventDefault();
                        (H.setUtmLink(X), H.openPlaylistTrailer(r.id), e_(a.DomainObjectType.Playlist, r.id));
                    }),
                    [ex, eE] = (0, n.useState)(!1),
                    { isPlaying: ef, togglePlay: eA } = (0, N.D)({
                        playContextParams: { contextData: { type: y.K.Playlist, meta: { id: r.id, uuid: r.uuid }, from: G, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eg = (0, _.c)(() => {
                        (ed({ to: a.AppScreen.PlaylistScreen }), null == Z || Z());
                    }),
                    ev = (0, _.c)((e) => {
                        (eg(), ey(e));
                    }),
                    eL = (0, S.N)(),
                    eT = (0, _.c)(() => {
                        if (!eh()) {
                            if (eL) return void q.open();
                            (er || ef || (ei(!0), null == ee || ee()), eA(), ef || ep());
                        }
                    }),
                    eC = (0, _.c)(() => {
                        (es || r.isLiked || (el(!0), null == $ || $()), ec());
                    }),
                    eS = (0, _.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eP = (0, _.c)((e) => {
                        (eo(e), eE(e));
                    }),
                    eR = (0, n.useMemo)(() => {
                        var e;
                        return F
                            ? (0, i.jsx)(f.t, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: F }, r.getKey('description'))
                            : (null == (e = r.artists) ? void 0 : e.length)
                              ? (0, i.jsx)(
                                    A.i,
                                    { className: et().artists, artists: r.artists, lineClamp: 1, linkClassName: et().artistLink, captionSize: 's' },
                                    r.getKey('description'),
                                )
                              : void 0;
                    }, [F, r]),
                    eN = (0, h.L)(() => {
                        if (!r.isFavouritePlaylist)
                            return (0, i.jsx)(
                                I.c,
                                {
                                    className: (0, s.$)(et().likeButton, et().control),
                                    isLiked: r.isLiked,
                                    onClick: eC,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !W.isAuthorized,
                                },
                                r.getKey('LikeButton'),
                            );
                    }),
                    eO = (0, n.useMemo)(() => {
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
                    ek = (0, n.useMemo)(
                        () =>
                            (0, i.jsx)(
                                D.O,
                                { onClick: eu, isPinned: r.isPinned, className: (0, s.$)(et().pinButton, et().control), withRipple: !1 },
                                r.getKey('PinButton'),
                            ),
                        [eu, r],
                    ),
                    ej = (0, n.useMemo)(
                        () =>
                            (0, i.jsx)(E.t, {
                                className: et().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': p.Kq.playlist.PLAYLIST_CARD,
                                children: (0, i.jsxs)('div', {
                                    className: et().coverBlock,
                                    onClick: ev,
                                    onMouseDown: B,
                                    children: [
                                        (0, i.jsx)(j.B, {
                                            className: et().image,
                                            src: r.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: ea,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, i.jsx)(m.h, {
                                            isVisible: en || ex,
                                            className: et().controls,
                                            playControl: (0, i.jsx)(
                                                b.D,
                                                {
                                                    className: (0, s.$)(et().playButton, et().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: eT,
                                                    isPlaying: ef,
                                                    disabled: !r.isAvailable,
                                                },
                                                r.getKey('PlayButton'),
                                            ),
                                            likeControl: eN,
                                            menuControl: (0, i.jsx)(
                                                Q,
                                                {
                                                    playlist: r,
                                                    onOpenChange: eP,
                                                    open: en,
                                                    onClick: eS,
                                                    className: (0, s.$)(et().menuButton, et().control),
                                                    icon: (0, i.jsx)(x.t, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': p.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                r.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: ek,
                                            trailerControl: eO,
                                        }),
                                    ],
                                }),
                            }),
                        [ev, B, r, ea, en, ex, eT, ef, eN, eP, eS, ek, eO],
                    ),
                    eI = !!r.actualLikesCount && !r.isLikesCountHidden;
                return (0, i.jsxs)(m.M, {
                    ref: J,
                    'aria-label': ea,
                    className: (0, s.$)(et().root, t),
                    title: (0, i.jsx)(f.t, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': p.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, i.jsx)(Y.N, { className: et().titleLink, href: r.url, tabIndex: -1, onClick: eg, children: r.title }),
                    }),
                    srTitle: (0, i.jsx)(Y.N, { className: et().srTitleLink, href: r.url, onClick: eg, children: r.title }),
                    contentLinesCount: w,
                    view: ej,
                    description: eR,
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
                    n = (0, i.D)();
                if (
                    l.id &&
                    (t =
                        'production' === n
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
        57276: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => u });
            var i = r(3176),
                s = r(1812),
                l = r(50273),
                n = Object.prototype,
                o = Function.prototype.toString,
                a = n.hasOwnProperty,
                c = o.call(Object);
            let u = function (e) {
                if (!(0, l.A)(e) || '[object Object]' != (0, i.A)(e)) return !1;
                var t = (0, s.A)(e);
                if (null === t) return !0;
                var r = a.call(t, 'constructor') && t.constructor;
                return 'function' == typeof r && r instanceof r && o.call(r) == c;
            };
        },
        57328: (e, t, r) => {
            'use strict';
            r.d(t, { WithAuth: () => x });
            var i = r(88800),
                s = r(84961),
                l = r(58390),
                n = r(65724),
                o = r(74648),
                a = r(17392),
                c = r(97674),
                u = r(24767),
                d = r(7628),
                p = r(42674),
                y = r.n(p);
            let _ = (0, s.PA)(() =>
                (0, i.jsxs)('div', {
                    className: y().root,
                    'data-test-id': a.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, i.jsx)(c.t, {
                            className: (0, n.$)(y().title, y().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': a.e8.login.LOGIN_TITLE,
                            children: (0, i.jsx)(o.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, i.jsx)(u.t, {
                            className: (0, n.$)(y().text, y().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': a.e8.login.LOGIN_TEXT,
                            children: (0, i.jsx)(o.A, { id: 'authorization.enter-text' }),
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
                n = r(4086),
                o = r(41928),
                a = r(72288),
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
                        disclaimerModalState: E,
                        modals: { disclaimerModal: f },
                    } = (0, a.g)(),
                    A = (0, i.useRef)(String((0, s.A)())),
                    g = (0, i.useRef)(!1),
                    v = (0, i.useRef)(!1),
                    L = (0, i.useRef)(0),
                    T = (0, i.useRef)(!0),
                    C = (0, o.N)().get(n.U2),
                    S = null == t ? void 0 : t.getDisclaimerEntityRef(r),
                    P = (0, l.c)((e) => {
                        (x && (null == e || e.preventDefault()), p && p(e), y && y());
                    });
                (0, i.useEffect)(() => {
                    E.isUnsafeDisclaimerConfirmed && E.id === A.current && !g.current && (P(), (g.current = !0));
                }, [E.id, E.isUnsafeDisclaimerConfirmed, P]);
                let R = null == t ? void 0 : t.resolvedModalData,
                    N =
                        E.id === A.current &&
                        E.entityType === (null == S ? void 0 : S.entityType) &&
                        E.entityId === (null == S ? void 0 : S.entityId) &&
                        E.isNeededToLoad &&
                        !!(null == t ? void 0 : t.isLegalRejected);
                return (
                    (0, i.useEffect)(() => {
                        N && R && E.setModalData(R);
                    }, [E, N, R]),
                    (0, i.useEffect)(
                        () => (
                            (T.current = !0),
                            () => {
                                ((T.current = !1), (L.current += 1), (v.current = !1));
                            }
                        ),
                        [
                            t,
                            null == S ? void 0 : S.entityType,
                            null == S ? void 0 : S.entityId,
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
                                var s, l, n;
                                let o = t.getDisclaimerEntityRef(r),
                                    a = null != (s = null == d ? void 0 : d(t, o)) ? s : ''.concat(o.entityType, '_').concat(o.entityId),
                                    p = t.isLegalRejected || t.isUnsafeLegal;
                                if (t.isUnsafeLegal) {
                                    let t = C.get(u.c.ExEx);
                                    if (null == t ? void 0 : t.includes(a)) return void P(e);
                                }
                                if (p) {
                                    null == e || e.preventDefault();
                                    let r = await t.getModalDisclaimerData();
                                    if (L.current !== i || !T.current) return;
                                    (E.setType(t.isUnsafeLegal ? c.Z.UNSAFE : c.Z.REJECT),
                                        E.setDisclaimerRejectHandler(null != h ? h : null),
                                        E.setId(A.current),
                                        E.setEntityKey(a),
                                        E.setCurrentEntityRef(o.entityType, o.entityId),
                                        E.setShouldHistoryBack(!!(null == m ? void 0 : m.shouldHistoryBack)),
                                        E.setShouldCloseModalOnOutsidePress(null == (l = null == m ? void 0 : m.closeOnOutside) || l),
                                        E.setShouldCloseModalOnEscape(null == (n = null == m ? void 0 : m.closeOnEscape) || n),
                                        E.setModalData(null != r ? r : null),
                                        (g.current = !1),
                                        f.open());
                                    return;
                                }
                                (x && (null == e || e.preventDefault()), P(e));
                                return;
                            }
                            (x && (null == e || e.preventDefault()), P(e));
                        } finally {
                            L.current === i && (v.current = !1);
                        }
                    })
                );
            };
        },
        60266: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            var i = r(88800);
            r(30282);
            var s = r(11006),
                l = r.n(s);
            let n = (e) => {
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
                        var n = s.map(e);
                        return (i.pop(), n);
                    }
                    var o = Object.keys(s).reduce(function (i, l) {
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
                    return (i.pop(), o);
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
        78614: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { S: () => i }),
                (function (e) {
                    ((e.MUSIC = 'music'), (e.CHILDREN = 'children'));
                })(i || (i = {})));
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => m });
            var i = r(88800),
                s = r(65724),
                l = r(61013),
                n = r(53548);
            let o = (e) => {
                    let { style: t, forwardRef: r, context: s, ...l } = e,
                        n = (null == s ? void 0 : s.listAriaLabel) || void 0,
                        o = (null == s ? void 0 : s.listRole) || 'region';
                    return (0, i.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: o, 'aria-label': n, style: { ...t }, ref: r, ...l });
                },
                a = (0, n.forwardRef)((e, t) => (0, i.jsx)(o, { forwardRef: t, ...e }));
            var c = r(16434),
                u = r.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: r, withFooter: l, withHeader: n, withForceScroll: o, ...a } = e;
                    return (0, i.jsx)('div', {
                        className: (0, s.$)(u().scroller, { [u().scroller_withFooter]: l, [u().scroller_withHeader]: n, [u().scroller_withForceScroll]: o }),
                        style: { ...t },
                        ref: r,
                        ...a,
                        tabIndex: -1,
                    });
                },
                p = (0, n.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
            var y = r(11689),
                _ = r(75151);
            let h = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: s,
                            debounceDurationInMs: l = 100,
                            totalCount: o = 0,
                            shouldTriggerRangeChangedOn: a = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [p, h] = (0, n.useState)(null),
                        m = (0, n.useMemo)(
                            () =>
                                (0, y.A)((e) => {
                                    if ((null == s || s(e), a.length > 0 && h(e), t && r)) {
                                        let i = Math.floor(e.endIndex / t) + 1,
                                            s = Math.floor(e.startIndex / t);
                                        for (let e = s; e < i; e++) r(e);
                                    }
                                }, l),
                            [l, s, t, r, a],
                        );
                    (0, n.useEffect)(() => {
                        a.length > 0 && p && m(p);
                    }, a);
                    let x = (0, n.useMemo)(() => {
                        if (c)
                            return (0, y.A)((e) => {
                                c(e);
                            }, l);
                    }, [c, l]);
                    return (0, i.jsx)(_.sN, { ref: u, rangeChanged: m, totalCount: o, endReached: x, ...d });
                },
                m = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: o,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: y,
                            listClassName: _,
                            overscan: m = 700,
                            pageSize: x = 20,
                            totalCount: E,
                            totalRequests: f,
                            debounceDurationInMs: A,
                            initialItemCount: g,
                            minInitialItemCount: v = 20,
                            handleRef: L,
                            alwaysShowScrollbar: T = !1,
                            testId: C,
                            isMobileLayout: S = !1,
                            shouldTriggerRangeChangedOn: P,
                            ...R
                        } = e,
                        [N, O] = (0, n.useState)(!1),
                        k = (0, n.useMemo)(
                            () =>
                                (0, l.A)((e) => {
                                    O(e);
                                }, 100),
                            [],
                        ),
                        j = (0, n.useMemo)(() => {
                            var e, t;
                            return S
                                ? {
                                      Scroller: p,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : a,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: p,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : a,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, f, S]),
                        I = g ? Math.min(g, v) : void 0;
                    return (0, i.jsxs)('div', {
                        className: (0, s.$)(u().root, { [u().root_scrolling]: N || T, [u().root_notScrolling]: !N && !T }, t),
                        'data-test-id': C,
                        children: [
                            S && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, i.jsx)(h, {
                                overscan: m,
                                components: j,
                                listClassName: _,
                                itemClassName: d,
                                isScrolling: k,
                                itemContent: y,
                                scrollerRef: L,
                                totalCount: E,
                                pageSize: x,
                                onPageHandler: o,
                                onRangeHandler: c,
                                debounceDurationInMs: A,
                                initialItemCount: I,
                                shouldTriggerRangeChangedOn: P,
                                ...R,
                            }),
                            S && (null == r ? void 0 : r.Footer) && r.Footer(),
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
                n = r(50987),
                o = r(19388),
                a = r(29595),
                c = r(74965),
                u = r(72288),
                d = r(66943),
                p = r(30832);
            let y = (e) => {
                let { user: t } = (0, u.g)(),
                    { notify: r } = (0, c.l)(),
                    [y, _] = (0, l.useState)(!1),
                    { formatMessage: h } = (0, n.A)();
                return (0, l.useCallback)(async () => {
                    if (!t.isAuthorized) return void r((0, i.jsx)(d.h, { error: h({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: a.u.ERROR });
                    if (y) return;
                    let l = { ...(0, s.HO)(e), url: e.url, isLiked: !e.isLiked };
                    _(!0);
                    let n = await e.toggleLike();
                    (_(!1),
                        n === o.f.OK
                            ? r((0, i.jsx)(p.T, { playlist: l }), { containerId: a.u.INFO })
                            : r((0, i.jsx)(d.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: a.u.ERROR }));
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
                        n = e || 'Internal error';
                    (super(n, l), (this.message = n), (this.code = r), (this.data = s), (this.stack = Error(n).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
            class s extends i {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...r } = {}) {
                    (super(e, { code: t, ...r }), Object.setPrototypeOf(this, s.prototype));
                }
            }
        },
        93230: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { x: () => i }),
                (function (e) {
                    ((e.ASC = 'asc'), (e.DESC = 'desc'));
                })(i || (i = {})));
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
            r.d(t, { J9: () => o, NU: () => l, R8: () => u, U_: () => s, VT: () => n, Vj: () => d, n4: () => c, uU: () => i, z9: () => a });
            var i = 'http.method',
                s = 'http.url',
                l = 'http.url.query',
                n = 'http.request.headers',
                o = 'http.response.headers',
                a = 'http.status_code',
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
            r.d(t, { w: () => C });
            var i = r(88800),
                s = r(65724),
                l = r(84961),
                n = r(50987),
                o = r(30282),
                a = r(94144),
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
                E = r.n(x),
                f = r(17392),
                A = r(24767),
                g = r(91292);
            let v = (e) => {
                    let { className: t, data: r } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, s.$)(E().copyrights, t),
                        'data-test-id': f.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, i.jsxs)(A.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: E().text,
                                children: [
                                    '\xa9 ',
                                    r.year,
                                    ' \xa0',
                                    (0, i.jsx)(g.N, {
                                        target: '_blank',
                                        href: r.yandexMusic.url,
                                        className: (0, s.$)(E().copyrightLink, E().yandexMusicLink),
                                        'data-test-id': f.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: r.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(A.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, i.jsx)(g.N, {
                                target: '_blank',
                                href: r.yandexProjects.url,
                                className: E().copyrightLink,
                                'data-test-id': f.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: r.yandexProjects.title,
                            }),
                        ],
                    });
                },
                L = (e) => {
                    let { disclaimer: t, links: r } = e;
                    return (0, i.jsxs)('div', {
                        className: E().links,
                        children: [
                            (0, i.jsx)('ol', {
                                className: E().list,
                                'data-test-id': f.S7.FOOTER_LINKS_LIST,
                                children: r.map((e) => {
                                    let { id: t, title: r, url: s } = e;
                                    return (0, i.jsx)(
                                        'li',
                                        {
                                            className: E().item,
                                            children: (0, i.jsx)(g.N, { target: '_blank', href: s, className: E().link, 'data-test-id': f.S7.FOOTER_LINK, children: r }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, i.jsx)(A.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: E().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': f.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                T = (e) => {
                    let { className: t, data: r } = e;
                    return (0, i.jsxs)('footer', {
                        className: (0, s.$)(E().root, E().important, t),
                        'data-test-id': f.S7.FOOTER,
                        children: [(0, i.jsx)(L, { links: r.links, disclaimer: r.disclaimer }), (0, i.jsx)(v, { data: r.copyrights })],
                    });
                };
            (0, l.PA)((e) => {
                let { className: t } = e,
                    { location: r } = (0, m.g)(),
                    { formatDate: s, formatMessage: l } = (0, n.A)(),
                    { language: o } = (0, h.h)(),
                    a = d({ formatMessage: l, language: o, tld: r.tld, year: _(s) });
                return (0, i.jsx)(v, { className: t, data: a });
            });
            let C = (0, l.PA)((e) => {
                var t;
                let { className: r } = e,
                    { experiments: l, location: y, user: x } = (0, m.g)(),
                    { formatDate: f, formatMessage: A } = (0, n.A)(),
                    { isEnabled: g } = null != (t = (0, a.P)()) ? t : {},
                    { language: v } = (0, h.h)(),
                    L = ((e) => {
                        let { checkExperiment: t, formatMessage: r, isWebApplication: i, language: s, tld: l, userRegion: n, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: r, tld: i, language: s, userRegion: l } = e,
                                    n = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, i, s) },
                                    o = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, i, s) },
                                    a = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, i, s) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, i, s),
                                    },
                                    p = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, i, s) },
                                    y = [n, a, d];
                                return (r && 'ru' === l && y.push(o), y.push(p), y);
                            })({ formatMessage: r, isWebApplication: i, language: s, tld: l, userRegion: n }),
                            disclaimer: (0, p.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => r({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => r({ id: 'footer.explicit-content' }),
                                userRegion: n,
                            }),
                            copyrights: d({ formatMessage: r, language: s, tld: l, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => l.checkExperiment(e, t),
                        formatMessage: A,
                        isWebApplication: o.$3,
                        tld: y.tld,
                        language: v,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: _(f),
                    });
                return (0, i.jsx)(T, { className: (0, s.$)({ [E().root_withOffsetForDeeplink]: g }, r), data: L });
            });
        },
        98939: (e, t, r) => {
            'use strict';
            r.d(t, { dZ: () => h, Nh: () => m, xW: () => u });
            var i = r(9519),
                s = r(98331),
                l = r(95958),
                n = r(33580),
                o = r(16992),
                a = r(69629);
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
                                                return [null === e ? 'null' : a(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return a(e);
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
                    i = e instanceof Headers ? e.entries() : Object.entries((0, n.u4)(e) ? e : {}),
                    s = 'request' === t ? l.VT : l.J9;
                for (let [e, t] of i) {
                    let i = e.toLowerCase(),
                        l = u.includes('request.headers.'.concat(i)) || u.includes('response.headers.'.concat(i)) ? 'SECRET' : t;
                    c(r, ''.concat(s, '.').concat(i), l);
                }
                return r;
            }
            function p(e) {
                return (0, n.u4)(e) ? e : {};
            }
            function y(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function _(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class h {
                logError(e, t, r, i) {
                    var s, l, n;
                    let o = p(r.cause),
                        a = p(o.request),
                        c = p(o.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (s = a.method) ? s : c.method,
                            url: y(a.url) || y(a.requestUrl) || y(c.url),
                            headers: null != (l = a.headers) ? l : c.headers,
                            body: 'function' == typeof a.json ? void 0 : null != (n = a.json) ? n : c.json,
                        },
                        response: void 0 === o.response ? void 0 : p(o.response),
                        error: r,
                        retryCount: i,
                    });
                }
                log(e) {
                    var t, r;
                    let { level: i, status: n, request: a, error: u } = e,
                        h = y(a.url),
                        m = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(h),
                        x = (function (e, t, r) {
                            let { request: i, response: s, retryCount: n } = e,
                                o = {};
                            if (
                                (c(o, l.uU, i.method),
                                c(o, l.U_, t),
                                c(o, l.NU, (null == r ? void 0 : r.search) ? r.search.slice(1) : void 0),
                                c(o, 'http.request.body', i.body),
                                c(o, 'http.request.retries', n),
                                Object.assign(o, d(i.headers, 'request')),
                                s)
                            ) {
                                let e = p(s.timings);
                                (c(o, l.z9, _(s)), c(o, l.n4, p(e.phases).total), Object.assign(o, d(s.headers, 'response')));
                            }
                            return o;
                        })(e, h, m),
                        E = 'string' == typeof a.method && a.method ? a.method : 'unknown',
                        f = (0, s.n)({
                            component: 'Resource',
                            status: n,
                            method: E,
                            host: null != (t = null == m ? void 0 : m.origin) ? t : 'unknown',
                            path: null != (r = null == m ? void 0 : m.pathname) ? r : 'unknown',
                        });
                    if (!u) return void this.logger[i](f, x);
                    let [A, g] = (0, o.$)(f, u),
                        v = { ...x, ...g };
                    (c(v, 'exception.data', u.data), this.logger[i](A, v));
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
            r.d(t, { C8: () => l, UC: () => n, dM: () => o, uV: () => a });
            var i = r(89916),
                s = r(98939);
            let l = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                n = (e) => (e.uid ? 'authorized' : 'no-uid'),
                o = (e) => {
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
                a = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
]);

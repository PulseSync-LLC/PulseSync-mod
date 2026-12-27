(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8260, 9304],
    {
        324: (e, t, n) => {
            'use strict';
            n.d(t, { X: () => r });
            var i = n(28166);
            function r(e) {
                return {
                    ios: { app_name: e.appName, app_store_id: '520797969', url: ''.concat(i.Lz, '/').concat(e.additional.url) },
                    web: { url: e.additional.fullUrl },
                };
            }
        },
        2218: (e, t, n) => {
            'use strict';
            n.d(t, { H: () => l });
            var i = n(28166),
                r = n(77863);
            let a = '@yandexmusic';
            function l(e) {
                return e.cardType === r.W.SUMMARY_LARGE_IMAGE
                    ? { card: r.W.SUMMARY_LARGE_IMAGE, site: a, title: e.title, description: e.description }
                    : {
                          card: r.W.APP,
                          site: a,
                          title: e.title,
                          app: { id: { iphone: '520797969' }, name: e.appName, url: { iphone: ''.concat(i.Lz, '/').concat(e.url) } },
                      };
            }
        },
        3017: (e, t, n) => {
            var i = { './en.json': [28606, 8606], './kk.json': [29687, 9687], './ru.json': [66400, 6400], './uz.json': [39002, 9002] };
            function r(e) {
                if (!n.o(i, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = i[e],
                    r = t[0];
                return n.e(t[1]).then(() => n.t(r, 19));
            }
            ((r.keys = () => Object.keys(i)), (r.id = 3017), (e.exports = r));
        },
        3150: (e, t, n) => {
            'use strict';
            n.d(t, { j: () => i });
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
        4370: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => r });
            var i = n(67174);
            let r = {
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
        9492: (e, t, n) => {
            'use strict';
            n.d(t, { L: () => p });
            var i = n(88800),
                r = n(65724),
                a = n(53548),
                l = n(50987),
                s = n(74648),
                o = n(17392),
                c = n(31006),
                u = n(19696),
                d = n(24767),
                m = n(59304),
                _ = n(4044),
                g = n.n(_);
            let p = (e) => {
                let { reloadBlocks: t, closeToast: n } = e,
                    _ = (0, a.useRef)(null),
                    { formatMessage: p } = (0, l.A)();
                (0, a.useEffect)(() => {
                    var e;
                    null == (e = _.current) || e.focus({ preventScroll: !0 });
                }, []);
                let h = (0, a.useMemo)(
                    () =>
                        (0, i.jsxs)('div', {
                            className: g().message,
                            'data-test-id': o.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, i.jsx)(d.t, {
                                    className: g().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, i.jsx)(s.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, i.jsx)(c.t, {
                                    ref: _,
                                    className: g().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': p({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, i.jsx)(u.t, { variant: 'reset', size: 'xxs', className: g().icon }),
                                }),
                            ],
                        }),
                    [p, t],
                );
                return (0, i.jsx)(m.$, { className: (0, r.$)(g().root, g().important), message: h, closeToast: n });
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
        14847: (e, t, n) => {
            'use strict';
            n.d(t, { SomethingWentWrong: () => w });
            var i = n(88800),
                r = n(65724),
                a = n(84961),
                l = n(53548),
                s = n(74648);
            n(30282);
            var o = n(80822),
                c = n(78126),
                u = n(17533),
                d = n(37848),
                m = n(31006),
                _ = n(19696),
                g = n(97674),
                p = n(24767),
                h = n(44230),
                x = n(4370),
                f = n(72288),
                v = n(97956),
                y = n(16689),
                A = n(74402),
                E = n(78940);
            let k = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var L = n(96856),
                S = n.n(L);
            let N = (0, a.PA)((e) => {
                let { className: t, withBackwardControl: n = !0, onBack: a } = e,
                    { slam: l } = (0, f.g)(),
                    { contentRef: o } = (0, h.g)(),
                    c = (0, E.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, r.$)(S().root, t),
                    children: [
                        n &&
                            (0, i.jsx)(y.L, {
                                withBackwardFallback: '/',
                                className: (0, r.$)(S().navigation, { [S().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: a,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, r.$)(S().content, { [S().content_shrink]: !n }),
                            children: [
                                (0, i.jsx)(A._, { className: S().image, src: k.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: S().message,
                                    children: [
                                        (0, i.jsx)(g.t, {
                                            className: S().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(s.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(p.t, {
                                            className: S().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(s.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                l.hasDownloadedTracks &&
                                    (0, i.jsx)(m.t, {
                                        className: S().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(p.t, {
                                            className: S().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(s.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var j = n(9184),
                R = n.n(j);
            let b = (0, a.PA)((e) => {
                    let { className: t, withBackwardControl: n = !0, onBack: a } = e,
                        d = (0, l.useContext)(f.P),
                        { contentRef: A } = (0, h.g)(),
                        E = null == d ? void 0 : d.experiments.checkExperiment(v.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let k = (0, u.I)(),
                        L = (0, l.useCallback)(() => {
                            (k({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [k]);
                    return E
                        ? (0, i.jsx)(N, { className: t, withBackwardControl: n, onBack: a })
                        : (0, i.jsxs)('div', {
                              className: (0, r.$)(R().root, t),
                              children: [
                                  n &&
                                      (0, i.jsx)(y.L, {
                                          withBackwardFallback: '/',
                                          className: (0, r.$)(R().navigation, { [R().navigation_desktop]: !A }),
                                          withForwardControl: !1,
                                          onBackwardClick: a,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, r.$)(R().content, { [R().content_shrink]: !n }),
                                      children: [
                                          (0, i.jsx)(_.t, { className: R().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(g.t, {
                                              className: (0, r.$)(R().title, R().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(s.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(p.t, {
                                              className: (0, r.$)(R().text, R().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(s.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(m.t, {
                                              onClick: L,
                                              className: R().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(p.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(s.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                w = (e) =>
                    (0, i.jsx)(d.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(b, { ...e }),
                    });
            w.displayName = 'SomethingWentWrong';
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
        19998: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => j });
            var i = n(88800),
                r = n(65724),
                a = n(84961),
                l = n(53548),
                s = n(74648),
                o = n(17392),
                c = n(18755),
                u = n(31006),
                d = n(97674),
                m = n(24767),
                _ = n(4086),
                g = n(41928),
                p = n(97434),
                h = n(46422),
                x = n(4370),
                f = n(78940),
                v = n(72288),
                y = n(85587),
                A = n(15253),
                E = n(90224),
                k = n(91292),
                L = n(28806),
                S = n.n(L);
            let N = {
                    [y.n.ALBUM]: (0, i.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [y.n.PODCAST]: (0, i.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [y.n.ARTIST]: (0, i.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [y.n.TRACK]: (0, i.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [y.n.AUDIOBOOK]: (0, i.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [y.n.CLIP]: (0, i.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                j = (0, a.PA)((e) => {
                    var t;
                    let { titleId: n, modalState: a, data: L, onClose: j, className: R } = e,
                        b = null != L ? L : null == a ? void 0 : a.modalData,
                        w = (null == a ? void 0 : a.type) === y.Z.CONTENT_RESTRICTION ? a.contentRestrictionMark : null,
                        C = (0, h.W)(),
                        O = (0, f.Z)(x.Z.main.href),
                        T = (0, f.Z)(x.Z.settings.href),
                        { track: I, fullscreenPlayer: P, fullscreenVideoPlayer: M } = (0, v.g)(),
                        D = (0, g.N)().get(_.U2),
                        W = (0, c.c)(() => {
                            if (j) return j();
                            (C.canBack && C.back(), O());
                        }),
                        U = !w && (null == b || null == (t = b.details) ? void 0 : t.url) && b.details.text,
                        Y = (0, c.c)(() => {
                            (null == j || j(), I.close(), P.close(), M.modal.isOpened && M.closeAndReset(), T());
                        }),
                        H = (0, c.c)(() => {
                            var e;
                            null == a || a.setConfirmUnsafeDisclaimer(!0);
                            let t = D.get(A.c.ExEx),
                                n = new Date(),
                                i = n.setMinutes(n.getMinutes() + 15),
                                r =
                                    null != (e = null == a ? void 0 : a.entityKey)
                                        ? e
                                        : ''.concat(null == a ? void 0 : a.entityType, '_').concat(null == a ? void 0 : a.entityId);
                            (t ? D.set(A.c.ExEx, [...t, r], { expires: new Date(i) }) : D.set(A.c.ExEx, [r], { expires: new Date(i) }),
                                null == j || j(),
                                (null == a ? void 0 : a.onDisclaimerConfirmHandler) && a.onDisclaimerConfirmHandler());
                        }),
                        F = (0, p.W)(a, j);
                    (0, l.useEffect)(
                        () => () => {
                            null == a || a.reset();
                        },
                        [a],
                    );
                    let z = (0, l.useMemo)(() => {
                            if (!w) return null;
                            let e = (0, i.jsx)(E.N, { variant: w, containerClassName: S().mark, className: S().markIcon });
                            return {
                                title: (0, i.jsx)(s.A, { id: 'extra-explicit.child-restriction-title' }),
                                description: (0, i.jsx)(s.A, { id: 'extra-explicit.child-restriction-description', values: { mark: e } }),
                                buttonLabel: (0, i.jsx)(s.A, { id: 'extra-explicit.child-restriction-open-settings' }),
                                onButtonClick: Y,
                            };
                        }, [w, Y]),
                        B = (0, l.useMemo)(() => {
                            if (b || z) {
                                var e, t, a, l;
                                return (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(d.t, {
                                            id: n,
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, r.$)(S().title, S().text),
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: null != (a = null == z ? void 0 : z.title) ? a : null == b ? void 0 : b.title,
                                        }),
                                        (0, i.jsx)(m.t, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: S().text,
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: null != (l = null == z ? void 0 : z.description) ? l : null == b ? void 0 : b.description,
                                        }),
                                        U &&
                                            (0, i.jsx)(k.N, {
                                                href: null == b || null == (e = b.details) ? void 0 : e.url,
                                                className: S().link,
                                                children: (0, i.jsx)(m.t, {
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'normal',
                                                    children: null == b || null == (t = b.details) ? void 0 : t.text,
                                                }),
                                            }),
                                    ],
                                });
                            }
                            return null;
                        }, [z, b, U, n]),
                        G = (0, l.useMemo)(() => {
                            var e, t;
                            return (null == a ? void 0 : a.type) === y.Z.UNSAFE
                                ? (0, i.jsxs)('div', {
                                      className: S().buttons,
                                      children: [
                                          (0, i.jsx)(u.t, {
                                              color: 'primary',
                                              onClick: F,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: S().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, i.jsx)(s.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                          }),
                                          (0, i.jsx)(u.t, {
                                              color: 'secondary',
                                              onClick: H,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: S().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                              children: a.entityType && N[a.entityType],
                                          }),
                                      ],
                                  })
                                : (0, i.jsx)('div', {
                                      className: S().buttons,
                                      children: (0, i.jsx)(u.t, {
                                          color: 'primary',
                                          onClick: null != (e = null == z ? void 0 : z.onButtonClick) ? e : W,
                                          size: 'l',
                                          radius: 'xxxl',
                                          className: S().button,
                                          'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                          children: null != (t = null == z ? void 0 : z.buttonLabel) ? t : (0, i.jsx)(s.A, { id: 'interface-actions.confirm' }),
                                      }),
                                  });
                        }, [z, H, null == a ? void 0 : a.entityType, null == a ? void 0 : a.type, W, F]);
                    return (0, i.jsx)('div', {
                        className: (0, r.$)(S().root, R),
                        'data-test-id': o.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, i.jsxs)('div', { className: S().container, children: [B, G] }),
                    });
                });
        },
        20775: (e, t, n) => {
            'use strict';
            n.d(t, { x: () => r });
            var i = n(62837);
            let r = (e, t) => !e && !!(t && (0, i.Ve)(t, i.Yw.MODAL));
        },
        21424: (e, t, n) => {
            'use strict';
            n.d(t, { k: () => i });
            let i = (e, t) => (e.langs.includes(t) ? t : e.defaultLang);
        },
        21438: (e, t, n) => {
            'use strict';
            n.d(t, { L: () => r });
            let i = /^(0|[1-9]\d*)$/;
            function r(e) {
                return void 0 !== e && !(e.length > 40) && i.test(e);
            }
        },
        27342: (e, t, n) => {
            'use strict';
            n.d(t, { _: () => r });
            var i = n(53548);
            let r = (e, t) => {
                (0, i.useEffect)(
                    () => () => {
                        window.location.pathname.includes(e.selfLink) || e.reset();
                    },
                    [e, t],
                );
            };
        },
        28806: (e) => {
            e.exports = {
                root: 'Disclaimer_root__ciLA2',
                container: 'Disclaimer_container__cB_wK',
                title: 'Disclaimer_title__I5hOj',
                text: 'Disclaimer_text__2Yo3R',
                mark: 'Disclaimer_mark__G648V',
                markIcon: 'Disclaimer_markIcon__QhhH6',
                link: 'Disclaimer_link__4UMOz',
                buttons: 'Disclaimer_buttons__mpL9o',
                button: 'Disclaimer_button__qIuMB',
                shimmer: 'Disclaimer_shimmer__Bg0HE',
            };
        },
        29201: (e, t, n) => {
            'use strict';
            n.d(t, { H: () => r });
            var i = n(56018);
            let r = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, i.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        30144: (e, t, n) => {
            'use strict';
            n.d(t, { C: () => g });
            var i = n(53548),
                r = n(58390),
                a = n(51611),
                l = n(65523);
            let s = {
                other: {
                    'apple-mobile-web-app-capable': 'yes',
                    'apple-mobile-web-app-status-bar-style': 'black',
                    'apple-mobile-web-app-title': 'Яндекс Музыка',
                    robots: 'noyaca',
                },
            };
            var o = n(46511);
            async function c() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { fullUrl: null, locale: null, url: null, tld: 'net', host: 'music.yandex.ru' },
                    t = await (0, o.W)(e.locale);
                return {
                    ...s,
                    title: t({ id: 'metadata.yandex-music-default-title' }),
                    description: t({ id: 'metadata.yandex-music-default-description' }),
                    alternates: { canonical: e.canonical },
                };
            }
            var u = n(88349),
                d = n(91241);
            let m = (e, t) => {
                    let n = window.document.querySelector('meta['.concat(e, '="').concat(t, '"]'));
                    if (n) return n;
                    let i = window.document.createElement('meta');
                    return (i.setAttribute(e, t), i);
                },
                _ = (e) => {
                    let { title: t, description: n, openGraph: i } = e;
                    if (('string' == typeof t && (window.document.title = t), 'string' == typeof n)) {
                        let e = m('name', 'description');
                        (e.setAttribute('content', n), window.document.head.appendChild(e));
                    }
                    let r = '';
                    if (i) {
                        let e = 'string' == typeof i.title ? i.title : '',
                            t = 'string' == typeof i.description ? i.description : '',
                            n = Array.isArray(i.images) ? i.images[0] : null;
                        r = n && 'object' == typeof n && 'url' in n ? String(n.url) : '';
                        let a = m('property', 'og:title'),
                            l = m('property', 'og:description'),
                            s = m('property', 'og:image');
                        (a.setAttribute('content', e),
                            l.setAttribute('content', t),
                            s.setAttribute('content', r),
                            window.document.head.appendChild(a),
                            window.document.head.appendChild(l),
                            window.document.head.appendChild(s));
                    }
                },
                g = (e) => {
                    let { language: t } = (0, a.h)(),
                        n = (0, l.U)(),
                        s = (0, r.usePathname)(),
                        o = (0, r.useSearchParams)().toString();
                    (0, i.useEffect)(() => {
                        if (!e) return;
                        let i = !0,
                            r = ((e, t) => ({ fullUrl: e.href, locale: new Intl.Locale(t), url: e.pathname, tld: (0, u.f)(e.host) || d.l, host: e.host }))(
                                window.location,
                                t,
                            ),
                            a = window.location.pathname + window.location.search,
                            l = () => i && a === window.location.pathname + window.location.search;
                        return (
                            (async () => {
                                try {
                                    let t = await e(r);
                                    if (!l() || !t) return;
                                    let n = 'string' == typeof t.title && t.title.trim() ? t.title : (await c(r)).title;
                                    l() && _({ ...t, title: n });
                                } catch (e) {
                                    if (!l()) return;
                                    n.error('[ClientMetadata] Failed to update metadata', { error: e });
                                    try {
                                        let e = await c(r);
                                        l() && _(e);
                                    } catch (e) {
                                        l() && n.error('[ClientMetadata] Failed to load fallback metadata', { error: e });
                                    }
                                }
                            })(),
                            () => {
                                i = !1;
                            }
                        );
                    }, [e, t, n, s, o]);
                };
        },
        45383: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => a });
            var i = n(67174);
            let r = {
                    'ru-ru': 'https://music.yandex.ru',
                    'ru-kz': 'https://music.yandex.kz',
                    'ru-uz': 'https://music.yandex.uz',
                    'ru-by': 'https://music.yandex.by',
                    en: 'https://music.yandex.com',
                    'x-default': 'https://music.yandex.ru',
                },
                a = function (e, t) {
                    for (var n = arguments.length, a = Array(n > 2 ? n - 2 : 0), l = 2; l < n; l++) a[l - 2] = arguments[l];
                    let [s] = a,
                        o = '/' === e ? '' : e,
                        c = (e) => ({ ...(null != s ? s : {}), options: e }),
                        u = {},
                        { href: d } = (0, i.u)(o, c({ linkType: 'canonical', host: 'https://music.yandex.'.concat(t) }));
                    for (let [e, t] of Object.entries(r)) {
                        let { href: n } = (0, i.u)(o, c({ linkType: 'alternate', host: t, lang: e }));
                        u[e] = n;
                    }
                    return { canonical: d, languages: u };
                };
        },
        46511: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => u });
            var i = n(27794),
                r = n(53548),
                a = n(72542),
                l = n(83602),
                s = n(21424),
                o = n(95330);
            let c = (0, r.cache)(async (e) => (0, o.M)(e, o.X)),
                u = async (e) => {
                    let t = (e || l.E.getDefaultLocale()).language,
                        n = (0, s.k)(a.pE[a.cy], t),
                        r = await c(n);
                    return (e, t) => {
                        let a = null == r ? void 0 : r[e.id],
                            l = '';
                        return ((Array.isArray(a) || 'string' == typeof a) && (l = new i.S(a, n).format(t)), Array.isArray(l) ? l.join('') : l);
                    };
                };
        },
        46646: (e, t, n) => {
            var i = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function r(e) {
                if (!n.o(i, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = i[e],
                    r = t[0];
                return n.e(t[1]).then(() => n.t(r, 19));
            }
            ((r.keys = () => Object.keys(i)), (r.id = 46646), (e.exports = r));
        },
        51072: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => a });
            var i = n(4182),
                r = n(3150);
            let a = (e, t, n) => {
                switch (e) {
                    case r.j.YANDEX:
                        if (t === i.r.RU || t === i.r.KZ || t === i.r.KG) return 'https://ya.ru';
                        return;
                    case r.j.YANDEX_PROJECTS:
                        if (t === i.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(n);
                    case r.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(n);
                    case r.j.COPYRIGHT_HOLDER:
                        if (t === i.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(n);
                    case r.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(n);
                    case r.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case r.j.HELP:
                        if (t === i.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(n);
                    case r.j.PRIVACY_POLICY:
                        if (t === i.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(n);
                    case r.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case r.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case r.j.PAYWALL_CASHBACK_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case r.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case r.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        51724: (e, t, n) => {
            'use strict';
            n.d(t, { f: () => i });
            let i = (e) => {
                var t, n, i, r, a, l;
                let s = null == (t = e.available) || t,
                    o = null != (n = e.disclaimers) ? n : [];
                return (
                    e.contentRestrictions &&
                        ((s = null == (a = null == (i = e.contentRestrictions) ? void 0 : i.available) || a),
                        (o = null != (l = null == (r = e.contentRestrictions) ? void 0 : r.disclaimers) ? l : [])),
                    { available: s, disclaimers: o }
                );
            };
        },
        53073: (e, t, n) => {
            'use strict';
            function i() {
                return { appId: '117328825040925' };
            }
            n.d(t, { k: () => i });
        },
        54320: (e, t, n) => {
            'use strict';
            n.d(t, { X: () => u });
            var i = n(88800),
                r = n(53548),
                a = n(18755),
                l = n(9492),
                s = n(29595),
                o = n(74965),
                c = n(74773);
            let u = (e, t) => {
                let { notify: n, dismiss: u } = (0, o.l)(),
                    d = (0, r.useRef)(void 0),
                    m = (0, a.c)(() => {
                        var n;
                        (u({ notificationId: d.current }), (d.current = 0));
                        let i = [...(null != (n = e.lastRejectedPagesList) ? n : [])].reverse().filter((t) => {
                            var n;
                            return (null == (n = e.pageStates) ? void 0 : n[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            i.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, r.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !d.current && (d.current = n((0, i.jsx)(l.L, { reloadBlocks: m }), { containerId: s.u.ERROR, autoClose: !1 }));
                }, [u, m, n, e.rejectedPagesCount]);
            };
        },
        56018: (e, t, n) => {
            'use strict';
            n.d(t, { C: () => r });
            let i = new Set(Object.values(n(6801).M)),
                r = (e) => 'string' == typeof e && i.has(e);
        },
        57297: (e, t, n) => {
            'use strict';
            n.d(t, { i: () => a });
            var i = n(33580),
                r = n(83602);
            function a(e) {
                let { ogTitle: t, ogDescription: n, fullUrl: a, locale: l, ogImage: s, siteName: o, ogType: c, customImage: u } = e,
                    d = s ? { url: (0, i.lU)(s, 1e3, !0), width: 1e3, height: 1e3 } : void 0;
                return {
                    title: t,
                    description: n,
                    url: a,
                    ...(c && { type: c }),
                    siteName: o,
                    locale: (l || r.E.getDefaultLocale()).toString().replace('-', '_'),
                    images: d || u,
                };
            }
        },
        60266: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => l });
            var i = n(88800);
            n(30282);
            var r = n(11006),
                a = n.n(r);
            let l = (e) => {
                let { children: t } = e;
                return (0, i.jsx)('footer', { className: a().empty });
            };
        },
        62293: (e, t, n) => {
            'use strict';
            n.d(t, { v: () => r });
            var i = n(97956);
            let r = (e) => {
                let { checkExperiment: t, getDisclaimerContent: n, getExplicitContent: r, userRegion: a } = e;
                return 'ru' === a && t(i.z.WebNextFooterDisclaimer, 'on') ? n() : r();
            };
        },
        63512: (e, t, n) => {
            'use strict';
            n.d(t, { G: () => l });
            var i = n(53548),
                r = n(94144),
                a = n(67174);
            let l = (e) => {
                var t;
                let { setDeeplink: n } = null != (t = (0, r.P)()) ? t : {};
                (0, i.useEffect)(() => {
                    if (e) {
                        let { href: t } = (0, a.u)('/artist/:artistId', { params: { artistId: e } });
                        null == n || n(t);
                    }
                    return () => {
                        null == n || n(null);
                    };
                }, [e, n]);
            };
        },
        65523: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => s });
            var i = n(4086),
                r = n(41928),
                a = n(44084);
            let l = new WeakMap(),
                s = () =>
                    ((e) => {
                        if (e instanceof a.r) return e;
                        let t = l.get(e);
                        if (t) return t;
                        let n = {
                            log: (t, n) => e.info(t, n),
                            trace: (t, n) => e.trace(t, n),
                            debug: (t, n) => e.debug(t, n),
                            info: (t, n) => e.info(t, n),
                            warn: (t, n) => e.warn(t, n),
                            error: (t, n) => e.error(t, n),
                            fatal: (t, n) => e.fatal(t, n),
                            child: (t) => e.child(t),
                        };
                        return (l.set(e, n), n);
                    })((0, r.N)().get(i.Zf));
        },
        72542: (e, t, n) => {
            'use strict';
            n.d(t, { Xn: () => a, cy: () => r, pE: () => i });
            let i = {
                    yandex: {
                        regions: ['RU', 'BY', 'KZ', 'UZ', 'KG'],
                        regionLangs: {
                            RU: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            BY: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            KZ: { langs: ['kk', 'en', 'ru', 'uz'], defaultLang: 'kk' },
                            UZ: { langs: ['uz', 'en', 'ru', 'kk'], defaultLang: 'uz' },
                            KG: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                        },
                        langs: ['ru', 'en', 'uz', 'kk'],
                        defaultLang: 'ru',
                    },
                    yango: {
                        regions: ['AE', 'BH', 'EG', 'IQ', 'JO', 'KW', 'OM', 'QA', 'SA'],
                        regionLangs: {
                            AE: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            BH: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            EG: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            IQ: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            JO: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            KW: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            OM: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            QA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            SA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                        },
                        langs: ['en', 'ar'],
                        defaultLang: 'en',
                    },
                },
                r = 'yandex',
                a = 'ru-RU';
        },
        77863: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => i });
            var i = (function (e) {
                return ((e.APP = 'app'), (e.SUMMARY_LARGE_IMAGE = 'summary_large_image'), e);
            })({});
        },
        79418: (e, t, n) => {
            'use strict';
            n.d(t, { $: () => h });
            var i = n(88800),
                r = n(65724),
                a = n(61013),
                l = n(53548);
            let s = (e) => {
                    let { style: t, forwardRef: n, context: r, ...a } = e,
                        l = (null == r ? void 0 : r.listAriaLabel) || void 0,
                        s = (null == r ? void 0 : r.listRole) || 'region';
                    return (0, i.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: s, 'aria-label': l, style: { ...t }, ref: n, ...a });
                },
                o = (0, l.forwardRef)((e, t) => (0, i.jsx)(s, { forwardRef: t, ...e }));
            var c = n(16434),
                u = n.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: n, withFooter: a, withHeader: l, withForceScroll: s, ...o } = e;
                    return (0, i.jsx)('div', {
                        className: (0, r.$)(u().scroller, { [u().scroller_withFooter]: a, [u().scroller_withHeader]: l, [u().scroller_withForceScroll]: s }),
                        style: { ...t },
                        ref: n,
                        ...o,
                        tabIndex: -1,
                    });
                },
                m = (0, l.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
            var _ = n(11689),
                g = n(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: n,
                            onRangeHandler: r,
                            debounceDurationInMs: a = 100,
                            totalCount: s = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [m, p] = (0, l.useState)(null),
                        h = (0, l.useMemo)(
                            () =>
                                (0, _.A)((e) => {
                                    if ((null == r || r(e), o.length > 0 && p(e), t && n)) {
                                        let i = Math.floor(e.endIndex / t) + 1,
                                            r = Math.floor(e.startIndex / t);
                                        for (let e = r; e < i; e++) n(e);
                                    }
                                }, a),
                            [a, r, t, n, o],
                        );
                    (0, l.useEffect)(() => {
                        o.length > 0 && m && h(m);
                    }, o);
                    let x = (0, l.useMemo)(() => {
                        if (c)
                            return (0, _.A)((e) => {
                                c(e);
                            }, a);
                    }, [c, a]);
                    return (0, i.jsx)(g.sN, { ref: u, rangeChanged: h, totalCount: s, endReached: x, ...d });
                },
                h = (e) => {
                    let {
                            className: t,
                            customComponents: n,
                            onGetDataByPage: s,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: _,
                            listClassName: g,
                            overscan: h = 700,
                            pageSize: x = 20,
                            totalCount: f,
                            totalRequests: v,
                            debounceDurationInMs: y,
                            initialItemCount: A,
                            minInitialItemCount: E = 20,
                            handleRef: k,
                            alwaysShowScrollbar: L = !1,
                            testId: S,
                            isMobileLayout: N = !1,
                            shouldTriggerRangeChangedOn: j,
                            ...R
                        } = e,
                        [b, w] = (0, l.useState)(!1),
                        C = (0, l.useMemo)(
                            () =>
                                (0, a.A)((e) => {
                                    w(e);
                                }, 100),
                            [],
                        ),
                        O = (0, l.useMemo)(() => {
                            var e, t;
                            return N
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == n ? void 0 : n.List) ? e : o,
                                      Item: null == n ? void 0 : n.Item,
                                      ScrollSeekPlaceholder: null == n ? void 0 : n.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == n ? void 0 : n.List) ? t : o,
                                      Item: null == n ? void 0 : n.Item,
                                      Header: null == n ? void 0 : n.Header,
                                      Footer: null == n ? void 0 : n.Footer,
                                      ScrollSeekPlaceholder: null == n ? void 0 : n.ScrollSeekPlaceholder,
                                  };
                        }, [n, v, N]),
                        T = A ? Math.min(A, E) : void 0;
                    return (0, i.jsxs)('div', {
                        className: (0, r.$)(u().root, { [u().root_scrolling]: b || L, [u().root_notScrolling]: !b && !L }, t),
                        'data-test-id': S,
                        children: [
                            N && (null == n ? void 0 : n.Header) && n.Header(),
                            (0, i.jsx)(p, {
                                overscan: h,
                                components: O,
                                listClassName: g,
                                itemClassName: d,
                                isScrolling: C,
                                itemContent: _,
                                scrollerRef: k,
                                totalCount: f,
                                pageSize: x,
                                onPageHandler: s,
                                onRangeHandler: c,
                                debounceDurationInMs: y,
                                initialItemCount: T,
                                shouldTriggerRangeChangedOn: j,
                                ...R,
                            }),
                            N && (null == n ? void 0 : n.Footer) && n.Footer(),
                        ],
                    });
                };
        },
        81685: (e, t, n) => {
            'use strict';
            n.d(t, { E: () => r });
            var i = n(29201);
            let r = (e) => {
                var t, n;
                return e
                    ? {
                          id: Number(e.id),
                          decomposed:
                              (null == (t = e.decomposed)
                                  ? void 0
                                  : t.map((e) => {
                                        var t;
                                        return {
                                            id: e.id,
                                            name: e.name,
                                            various: e.various || !1,
                                            composer: e.isComposer || !1,
                                            item: e.separator,
                                            available: null == (t = e.isAvailable) || t,
                                            disclaimers: (0, i.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '' },
                          various: e.various || !1,
                          contentRestrictions: { available: null == (n = e.isAvailable) || n, disclaimers: (0, i.H)(e.disclaimers) },
                      }
                    : { id: 0, name: '', various: !1, decomposed: [], contentRestrictions: { available: !1, disclaimers: [] } };
            };
        },
        83418: (e, t, n) => {
            'use strict';
            function i(e) {
                let { host: t, url: n } = e;
                return n || (t ? 'https://'.concat(t, '/meta/home.jpg') : '');
            }
            n.d(t, { v: () => i });
        },
        83602: (e, t, n) => {
            'use strict';
            n.d(t, { E: () => d });
            var i = n(9519),
                r = n(72542),
                a = n(21424),
                l = n(4653);
            let s = (e) => l.U.parseAcceptLanguage(null != e ? e : void 0);
            var o = n(53470);
            let c = (e) => {
                var t;
                return null != (t = { ru: o.$.RU, en: o.$.EN, uz: o.$.UZ, kk: o.$.KK }[e]) ? t : o.$.RU;
            };
            var u = n(95330);
            class d {
                static getDefaultLocale() {
                    return new Intl.Locale(r.Xn);
                }
                getLocale() {
                    let e;
                    try {
                        e = new Intl.Locale(this.serverDetectedLocale).region;
                    } catch (t) {
                        e = d.getDefaultLocale().region;
                    }
                    return new Intl.Locale(this.language, { region: e });
                }
                getDefaultLanguage() {
                    return c((0, a.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return c((0, a.k)(this.config, this.language));
                }
                setLanguage(e) {
                    var t, n, i;
                    let r = (0, a.k)(this.config, e);
                    r !== (null == (t = this.storage) ? void 0 : t.get()) &&
                        (null == (n = this.storage) || n.set(r), null == (i = this.changeLanguageHandler) || i.onChangeLanguage(r));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((e) => c((0, a.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, a.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, u.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: n, changeLanguageHandler: o, logger: c }) {
                    let u;
                    if (
                        ((0, i._)(this, 'language', void 0),
                        (0, i._)(this, 'storage', void 0),
                        (0, i._)(this, 'dictionary', void 0),
                        (0, i._)(this, 'config', void 0),
                        (0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'changeLanguageHandler', void 0),
                        (0, i._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = n),
                        (this.logger = c),
                        (this.changeLanguageHandler = o),
                        (this.serverDetectedLocale = e),
                        (this.config = r.pE[r.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var d;
                            let e;
                            u = ((e = this.config), new l.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (d = this.storage) ? void 0 : d.get()) || void 0,
                                acceptLangs: s(navigator.languages.join()),
                            });
                        }
                    } else [u] = s(e) || [];
                    this.language = (0, a.k)(this.config, u);
                }
            }
        },
        91241: (e, t, n) => {
            'use strict';
            n.d(t, { l: () => i });
            let i = 'ru';
        },
        91959: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => r });
            var i = n(58217);
            let r = (e) => {
                let { artist: t, callback: n, shouldHistoryBack: r } = e;
                return (0, i.l)({ entity: t, callback: n, modalBehavior: void 0 === r ? void 0 : { shouldHistoryBack: r }, preventDefaultWhenSafe: !0 });
            };
        },
        94144: (e, t, n) => {
            'use strict';
            n.d(t, { H: () => r, P: () => a });
            var i = n(53548);
            let r = (0, i.createContext)(null),
                a = () => (0, i.useContext)(r);
        },
        95330: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => c, X: () => o });
            var i = n(39499),
                r = n(72542);
            let a = async (e) => e.then((e) => e.default),
                l = r.pE[r.cy],
                s = l.langs.reduce((e, t) => (e.set(t, async () => a(n(3017)('./'.concat(t, '.json')))), e), new Map()),
                o = l.langs.reduce((e, t) => (e.set(t, async () => a(n(46646)('./'.concat(t, '.json')))), e), new Map()),
                c = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s,
                        n = t.get(e),
                        r = t.get('ru');
                    if (n) return n();
                    if (r) return r();
                    throw new i.t('No translations for '.concat(e, ' or ru languages'));
                };
        },
        96237: (e, t, n) => {
            'use strict';
            n.d(t, { EV: () => r, r3: () => i });
            let i = 20,
                r = 20;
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
        97434: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => s });
            var i = n(18755),
                r = n(46422),
                a = n(4370),
                l = n(85587);
            let s = (e, t) => {
                let n = (0, r.W)();
                return (0, i.c)(() => {
                    var i;
                    (null == t || t(),
                        (null == e ? void 0 : e.type) === l.Z.UNSAFE && e.shouldHistoryBack && (n.canBack ? n.back() : n.replaceState({ href: a.Z.main.href })),
                        null == e || null == (i = e.onDisclaimerRejectHandler) || i.call(e));
                });
            };
        },
        98774: (e, t, n) => {
            'use strict';
            n.d(t, { G: () => a });
            var i = n(51724),
                r = n(20775);
            let a = (e) => {
                let { available: t, disclaimers: n } = (0, i.f)(e);
                return (0, r.x)(t, n) ? { index: !1, follow: !0 } : void 0;
            };
        },
        98904: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => S });
            var i = n(88800),
                r = n(65724),
                a = n(84961),
                l = n(50987),
                s = n(30282),
                o = n(94144),
                c = n(51072),
                u = n(3150);
            let d = (e) => {
                let { formatMessage: t, language: n, tld: i, year: r } = e;
                return {
                    year: r,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, i, n) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, i, n) },
                };
            };
            var m = n(62293),
                _ = n(99839);
            let g = (e) => e(new Date(), (0, _.m)());
            var p = n(51611),
                h = n(72288),
                x = n(11006),
                f = n.n(x),
                v = n(17392),
                y = n(24767),
                A = n(91292);
            let E = (e) => {
                    let { className: t, data: n } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, r.$)(f().copyrights, t),
                        'data-test-id': v.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, i.jsxs)(y.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: f().text,
                                children: [
                                    '\xa9 ',
                                    n.year,
                                    ' \xa0',
                                    (0, i.jsx)(A.N, {
                                        target: '_blank',
                                        href: n.yandexMusic.url,
                                        className: (0, r.$)(f().copyrightLink, f().yandexMusicLink),
                                        'data-test-id': v.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: n.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(y.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, i.jsx)(A.N, {
                                target: '_blank',
                                href: n.yandexProjects.url,
                                className: f().copyrightLink,
                                'data-test-id': v.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: n.yandexProjects.title,
                            }),
                        ],
                    });
                },
                k = (e) => {
                    let { disclaimer: t, links: n } = e;
                    return (0, i.jsxs)('div', {
                        className: f().links,
                        children: [
                            (0, i.jsx)('ol', {
                                className: f().list,
                                'data-test-id': v.S7.FOOTER_LINKS_LIST,
                                children: n.map((e) => {
                                    let { id: t, title: n, url: r } = e;
                                    return (0, i.jsx)(
                                        'li',
                                        {
                                            className: f().item,
                                            children: (0, i.jsx)(A.N, { target: '_blank', href: r, className: f().link, 'data-test-id': v.S7.FOOTER_LINK, children: n }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, i.jsx)(y.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: f().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': v.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                L = (e) => {
                    let { className: t, data: n } = e;
                    return (0, i.jsxs)('footer', {
                        className: (0, r.$)(f().root, f().important, t),
                        'data-test-id': v.S7.FOOTER,
                        children: [(0, i.jsx)(k, { links: n.links, disclaimer: n.disclaimer }), (0, i.jsx)(E, { data: n.copyrights })],
                    });
                };
            (0, a.PA)((e) => {
                let { className: t } = e,
                    { location: n } = (0, h.g)(),
                    { formatDate: r, formatMessage: a } = (0, l.A)(),
                    { language: s } = (0, p.h)(),
                    o = d({ formatMessage: a, language: s, tld: n.tld, year: g(r) });
                return (0, i.jsx)(E, { className: t, data: o });
            });
            let S = (0, a.PA)((e) => {
                var t;
                let { className: n } = e,
                    { experiments: a, location: _, user: x } = (0, h.g)(),
                    { formatDate: v, formatMessage: y } = (0, l.A)(),
                    { isEnabled: A } = null != (t = (0, o.P)()) ? t : {},
                    { language: E } = (0, p.h)(),
                    k = ((e) => {
                        let { checkExperiment: t, formatMessage: n, isWebApplication: i, language: r, tld: a, userRegion: l, year: s } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: n, tld: i, language: r, userRegion: a } = e,
                                    l = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, i, r) },
                                    s = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, i, r) },
                                    o = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, i, r) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, i, r),
                                    },
                                    m = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, i, r) },
                                    _ = [l, o, d];
                                return (n && 'ru' === a && _.push(s), _.push(m), _);
                            })({ formatMessage: n, isWebApplication: i, language: r, tld: a, userRegion: l }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => n({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => n({ id: 'footer.explicit-content' }),
                                userRegion: l,
                            }),
                            copyrights: d({ formatMessage: n, language: r, tld: a, year: s }),
                        };
                    })({
                        checkExperiment: (e, t) => a.checkExperiment(e, t),
                        formatMessage: y,
                        isWebApplication: s.$3,
                        tld: _.tld,
                        language: E,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: g(v),
                    });
                return (0, i.jsx)(L, { className: (0, r.$)({ [f().root_withOffsetForDeeplink]: A }, n), data: k });
            });
        },
        99839: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => i });
            let i = () => ({ year: 'numeric' });
        },
    },
]);

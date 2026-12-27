(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3315, 9202],
    {
        408: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => c });
            var i = a(45144),
                l = a(47618),
                r = a(53548),
                s = a(49176),
                n = a(9519);
            class o extends i.uN {}
            (0, n._)(o, 'activators', [
                {
                    eventName: 'onKeyDown',
                    handler: (e) => {
                        let { nativeEvent: t } = e;
                        return (!(t.target instanceof HTMLElement) || 'button' !== t.target.tagName.toLowerCase()) && t.code === s.v.ENTER;
                    },
                },
            ]);
            let c = () => {
                let [e, t] = (0, r.useState)(null),
                    a = (0, r.useCallback)((e) => {
                        let { active: a } = e;
                        t(a.id);
                    }, []);
                return {
                    activeId: e,
                    handleDragStart: a,
                    handleDragCancel: (0, r.useCallback)(() => {
                        t(null);
                    }, []),
                    sensors: (0, i.FR)(
                        (0, i.MS)(i.cA, { activationConstraint: { distance: { y: 1 }, tolerance: 5 } }),
                        (0, i.MS)(i.IG, { activationConstraint: { delay: 250, tolerance: 5 } }),
                        (0, i.MS)(o, { coordinateGetter: l.JR, keyboardCodes: { start: [s.v.ENTER], cancel: [s.v.ESCAPE], end: [s.v.ENTER] } }),
                    ),
                };
            };
        },
        631: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => i });
            let i = (e, t, a) => {
                var i, l, r;
                let s = null != (r = null == (l = document.getElementById(t)) || null == (i = l.querySelector('iframe')) ? void 0 : i.contentWindow) ? r : null;
                return null !== s && e.source === s && ('null' === window.location.origin || e.origin === window.location.origin) && a(e.data);
            };
        },
        2520: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => s });
            var i = a(53548),
                l = a(18593),
                r = a(93039);
            let s = (e) => {
                let { playlistId: t, filter: a } = e;
                return (0, i.useMemo)(() => (t ? (0, r.t)({ contextType: l.K.Playlist, contextId: t, filter: a }) : null), [t, a]);
            };
        },
        3583: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => c });
            var i = a(12540),
                l = a(31006),
                r = a(53548),
                s = a(88800),
                n = { root: '_root_yyjb0_1', root_checked: '_root_checked_yyjb0_9', icon: '_icon_yyjb0_12', icon_checked: '_icon_checked_yyjb0_20' },
                o = (e) => {
                    let { isChecked: t } = e;
                    return (0, s.jsx)('div', { className: (0, i.t)(n.icon, { [n.icon_checked]: t }) });
                },
                c = (e) => {
                    let { className: t, isChecked: a = !1, onChange: c, 'aria-label': d, 'aria-describedby': u, ...m } = e,
                        [p, _] = (0, r.useState)(a),
                        y = (0, r.useCallback)(() => {
                            let e = !p;
                            (_(e), null == c || c(e));
                        }, [p, c]);
                    return (
                        (0, r.useEffect)(() => {
                            _(a);
                        }, [a]),
                        (0, s.jsx)(l.t, {
                            className: (0, i.t)(n.root, { [n.root_checked]: p }, t),
                            radius: 'xxxl',
                            variant: 'default',
                            icon: (0, s.jsx)(o, { isChecked: p }),
                            withRipple: !1,
                            onClick: y,
                            role: 'switch',
                            'aria-checked': p,
                            'aria-label': d,
                            'aria-describedby': u,
                            ...m,
                            color: p ? 'primary' : 'secondary',
                        })
                    );
                };
        },
        5295: (e, t, a) => {
            'use strict';
            a.d(t, { e: () => l });
            var i = a(54683);
            let l = (e, t, a) => {
                let l = null != t ? t : i.wT,
                    r = null != a ? a : i.by,
                    s = (0, i.de)((0, i.aq)(e), l, r),
                    n = Math.round(255 * s[0]),
                    o = Math.round(255 * s[1]),
                    c = Math.round(255 * s[2]);
                return 'rgb('.concat(n, ', ').concat(o, ', ').concat(c, ')');
            };
        },
        5739: (e) => {
            e.exports = {
                root: 'CommonTrack_root__i6shE',
                card: 'TrackUgcUpload_card__bidIG',
                important: 'TrackUgcUpload_important__RQkp0',
                playButton: 'TrackUgcUpload_playButton__3l2I7',
                meta: 'TrackUgcUpload_meta__aHQv9',
                title: 'TrackUgcUpload_title__Xq3UP',
                status: 'TrackUgcUpload_status__aFGvl',
                controls: 'TrackUgcUpload_controls__Ie2Ox',
            };
        },
        8357: (e) => {
            e.exports = {
                root: 'SearchPlaylistInput_root__o14iM',
                content: 'SearchPlaylistInput_content__iDyfU',
                catalog: 'SearchPlaylistInput_catalog__5r6Xm',
                catalog_withTracks: 'SearchPlaylistInput_catalog_withTracks__B2ZYF',
                track: 'SearchPlaylistInput_track__2TGLS',
                shimmerItem: 'SearchPlaylistInput_shimmerItem__V0cOt',
                emptyBlockContainer: 'SearchPlaylistInput_emptyBlockContainer__NSQKG',
                disappearingTrack: 'SearchPlaylistInput_disappearingTrack__D6ja5',
                disappearing: 'SearchPlaylistInput_disappearing__w48Cd',
                appearingTrack: 'SearchPlaylistInput_appearingTrack__CYHzN',
                appearing: 'SearchPlaylistInput_appearing__SafaE',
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
        10561: (e) => {
            e.exports = {
                root: 'PageHeaderPlaylist_root__yJBii',
                trailerControl: 'PageHeaderPlaylist_trailerControl__grrD9',
                pinControl: 'PageHeaderPlaylist_pinControl__hJOde',
                downloadControl: 'PageHeaderPlaylist_downloadControl__ijcAx',
                menuControl: 'PageHeaderPlaylist_menuControl__RGH0G',
                likeControl: 'PageHeaderPlaylist_likeControl__bCypn',
                controls: 'PageHeaderPlaylist_controls__uSwwK',
                mainControls: 'PageHeaderPlaylist_mainControls__k_S_i',
                ugcControls: 'PageHeaderPlaylist_ugcControls__9q8Ne',
            };
        },
        10829: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => v });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(53548),
                n = a(17392),
                o = a(34126),
                c = a(39079),
                d = a(72288),
                u = a(39267),
                m = a(13619),
                p = a(73805),
                _ = a(15232),
                y = a(56712),
                g = a(26243),
                h = a.n(g);
            let v = (0, r.PA)((e) => {
                var t;
                let {
                        track: a,
                        playContextParams: r,
                        className: g,
                        withDNDBlock: v,
                        isDragging: f,
                        draggingClassName: P,
                        ignoreDislikedStyles: x,
                        withSecondaryColor: A,
                        handleRemove: T,
                        withDislike: b,
                        withTrailer: k = !0,
                        beforeTitle: C,
                        removeButtonAriaLabel: S,
                        hideControls: I,
                    } = e,
                    E = (0, c.D)({ playContextParams: r, entityId: a.entityId }),
                    {
                        settings: { isMobile: N },
                    } = (0, d.g)(),
                    L = (0, o.X)(a.trackSource, { isMobile: N }),
                    j = (0, s.useCallback)(
                        (e) =>
                            (0, i.jsx)(u.q, {
                                hasContentRestrictionModalAccess: a.isAvailable && a.isRestrictedByContentSettings,
                                isAvailable: a.isAvailableForInteraction,
                                isDisliked: a.isDisliked,
                                coverUri: a.coverUri,
                                title: a.title,
                                className: h().playButtonCell,
                                ignoreDislikedStyles: x,
                                radius: 'xs',
                                ...e,
                            }),
                        [x, a.coverUri, a.isAvailable, a.isRestrictedByContentSettings, a.isAvailableForInteraction, a.isDisliked, a.title],
                    );
                return (0, i.jsx)(y.C, {
                    className: (0, l.$)(g, { [h().trackWithDots]: v, [h().important]: v }),
                    track: a,
                    beforeBlock: v ? (0, i.jsx)(m.O, { className: (0, l.$)(h().dots, P), isDragging: f }) : void 0,
                    meta: (0, i.jsx)(_.j, { withArtistLink: L, beforeTitle: C, track: a, ignoreDislikedStyles: x, withSecondaryColor: A }),
                    playButtonCellRender: j,
                    controls: (0, i.jsx)(p.Q, {
                        track: a,
                        className: h().controlsBarCell,
                        ignoreDislikedStyles: x,
                        utmLink: null == (t = r.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: A,
                        handleRemove: T,
                        withDislike: b,
                        withTrailer: k,
                        removeButtonAriaLabel: S,
                        hideControls: I,
                    }),
                    ...E,
                    'data-test-id': n.Kq.track.TRACK_PLAYLIST,
                });
            });
        },
        11940: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => n });
            var i = a(88800),
                l = a(33580);
            let r = /\[([^([\])]+)\]\(((?:https?:\/)?\/[^(()\s)]+)\)/g,
                s = /\[[^([\])]+\]\((?:https?:\/)?\/[^(()\s)]+\)/,
                n = function (e, t) {
                    let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    if (!e || !t) return [];
                    let n = (0, l.ky)(e).toString(),
                        o = [...n.matchAll(r)];
                    return n.split(s).reduce((e, l, r) => {
                        e.push(l);
                        let { 1: s, 2: n } = o[r] || [];
                        return (s && n && e.push((0, i.jsx)(t, { href: n, ...a, children: s })), e);
                    }, []);
                };
        },
        12364: (e) => {
            e.exports = { root: 'PageHeaderPlaylistBrandingLink_root__7dQVL' };
        },
        12844: (e) => {
            e.exports = {
                root: 'PlaylistPageFooter_root__h6jh8',
                carouselContainer: 'PlaylistPageFooter_carouselContainer__fIwg5',
                carouselBlock: 'PlaylistPageFooter_carouselBlock__OFRtz',
                carouselBlockHeader: 'PlaylistPageFooter_carouselBlockHeader__HbjLr',
                footer: 'PlaylistPageFooter_footer__Mqwre',
            };
        },
        14847: (e, t, a) => {
            'use strict';
            a.d(t, { SomethingWentWrong: () => N });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(53548),
                n = a(74648);
            a(30282);
            var o = a(80822),
                c = a(78126),
                d = a(17533),
                u = a(37848),
                m = a(31006),
                p = a(19696),
                _ = a(97674),
                y = a(24767),
                g = a(44230),
                h = a(4370),
                v = a(72288),
                f = a(97956),
                P = a(16689),
                x = a(74402),
                A = a(78940);
            let T = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var b = a(96856),
                k = a.n(b);
            let C = (0, r.PA)((e) => {
                let { className: t, withBackwardControl: a = !0, onBack: r } = e,
                    { slam: s } = (0, v.g)(),
                    { contentRef: o } = (0, g.g)(),
                    c = (0, A.Z)(h.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, l.$)(k().root, t),
                    children: [
                        a &&
                            (0, i.jsx)(P.L, {
                                withBackwardFallback: '/',
                                className: (0, l.$)(k().navigation, { [k().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: r,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, l.$)(k().content, { [k().content_shrink]: !a }),
                            children: [
                                (0, i.jsx)(x._, { className: k().image, src: T.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: k().message,
                                    children: [
                                        (0, i.jsx)(_.t, {
                                            className: k().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(n.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(y.t, {
                                            className: k().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(n.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                s.hasDownloadedTracks &&
                                    (0, i.jsx)(m.t, {
                                        className: k().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(y.t, {
                                            className: k().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(n.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var S = a(9184),
                I = a.n(S);
            let E = (0, r.PA)((e) => {
                    let { className: t, withBackwardControl: a = !0, onBack: r } = e,
                        u = (0, s.useContext)(v.P),
                        { contentRef: x } = (0, g.g)(),
                        A = null == u ? void 0 : u.experiments.checkExperiment(f.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let T = (0, d.I)(),
                        b = (0, s.useCallback)(() => {
                            (T({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = h.Z.main.href));
                        }, [T]);
                    return A
                        ? (0, i.jsx)(C, { className: t, withBackwardControl: a, onBack: r })
                        : (0, i.jsxs)('div', {
                              className: (0, l.$)(I().root, t),
                              children: [
                                  a &&
                                      (0, i.jsx)(P.L, {
                                          withBackwardFallback: '/',
                                          className: (0, l.$)(I().navigation, { [I().navigation_desktop]: !x }),
                                          withForwardControl: !1,
                                          onBackwardClick: r,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, l.$)(I().content, { [I().content_shrink]: !a }),
                                      children: [
                                          (0, i.jsx)(p.t, { className: I().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(_.t, {
                                              className: (0, l.$)(I().title, I().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(n.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(y.t, {
                                              className: (0, l.$)(I().text, I().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(n.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(m.t, {
                                              onClick: b,
                                              className: I().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(y.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(n.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                N = (e) =>
                    (0, i.jsx)(u.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(E, { ...e }),
                    });
            N.displayName = 'SomethingWentWrong';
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
        16948: (e) => {
            e.exports = {
                header: 'PlaylistPageHeader_header__Fgqns',
                header_branded: 'PlaylistPageHeader_header_branded__WyJ4k',
                header_brandedAxe: 'PlaylistPageHeader_header_brandedAxe__RDLB2',
                content: 'PlaylistPageHeader_content__boBkt',
                emptyPlaylist: 'PlaylistPageHeader_emptyPlaylist__oiG4B',
            };
        },
        20924: (e, t, a) => {
            'use strict';
            a.d(t, { R: () => s });
            var i = a(8655),
                l = a(69704),
                r = a(5295);
            let s = (e) => {
                let { theme: t } = (0, l.W)(),
                    a = t === i.S.Light ? 0.6 : 0.35;
                return { '--trailer-color': (0, r.e)(e, 0.8, a) };
            };
        },
        23577: (e, t, a) => {
            'use strict';
            (a.d(t, { FN: () => l, gj: () => i }), a(13687));
            let i = (e) => {
                    let { containerNodeRect: t, draggingNodeRect: a, transform: i } = e;
                    return a && t
                        ? (function (e, t, a) {
                              let i = { ...e };
                              return (
                                  t.top + e.y <= a.top ? (i.y = a.top - t.top) : t.bottom + e.y >= a.top + a.height && (i.y = a.top + a.height - t.bottom),
                                  t.left + e.x <= a.left ? (i.x = a.left - t.left) : t.right + e.x >= a.left + a.width && (i.x = a.left + a.width - t.right),
                                  i
                              );
                          })(i, a, t)
                        : i;
                },
                l = (e) => {
                    let { transform: t } = e;
                    return { ...t, x: 0 };
                };
        },
        23598: (e) => {
            e.exports = {
                brandedPlaylistBannerWrapper: 'PlaylistPageHeaderBranding_brandedPlaylistBannerWrapper__S8BTI',
                creative: 'PlaylistPageHeaderBranding_creative__5OXtq',
            };
        },
        24609: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => r, m: () => l });
            var i = a(53548);
            let l = (0, i.createContext)(null);
            function r() {
                return (0, i.useContext)(l);
            }
        },
        25300: (e) => {
            e.exports = {
                root: 'PageHeaderPlaylistMeta_root__9SHZ0',
                description: 'PageHeaderPlaylistMeta_description__edoVx',
                descriptionButton: 'PageHeaderPlaylistMeta_descriptionButton__Jkbg9',
                descriptionLink: 'PageHeaderPlaylistMeta_descriptionLink__OcY5m',
                updatedText: 'PageHeaderPlaylistMeta_updatedText__FSo_0',
                descriptionActionLink: 'PageHeaderPlaylistMeta_descriptionActionLink__aGgtK',
                addDescription: 'PageHeaderPlaylistMeta_addDescription__bFw2Y',
                textField: 'PageHeaderPlaylistMeta_textField__J5QMd',
                actionButtons: 'PageHeaderPlaylistMeta_actionButtons__EYX8Z',
                saveButton: 'PageHeaderPlaylistMeta_saveButton__rZbPS',
                cancelButton: 'PageHeaderPlaylistMeta_cancelButton__Qc5lG',
            };
        },
        26208: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => i });
            var i = (function (e) {
                return (
                    (e.VIDEO = 'VIDEO'),
                    (e.AUDIO = 'AUDIO'),
                    (e.TOP_BANNER = 'TOP_BANNER'),
                    (e.SIDE_BANNER = 'SIDE_BANNER'),
                    (e.TOUCH_BANNER = 'TOUCH_BANNER'),
                    (e.PLAYLIST_BRANDING = 'PLAYLIST_BRANDING'),
                    (e.AXE_ENTITY_BRANDING = 'AXE_ENTITY_BRANDING'),
                    (e.PLAYER_BRANDING = 'PLAYER_BRANDING'),
                    e
                );
            })({});
        },
        26243: (e) => {
            e.exports = {
                playButtonCell: 'TrackPlaylist_playButtonCell__Q6YT_',
                controlsBarCell: 'TrackPlaylist_controlsBarCell__6clda',
                dots: 'TrackPlaylist_dots__nLYej',
                trackWithDots: 'TrackPlaylist_trackWithDots__EU6LD',
                important: 'TrackPlaylist_important__n8Tjb',
            };
        },
        27794: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => f });
            var i,
                l,
                r = a(88092),
                s = a(68436);
            function n(e, t) {
                var a = t && t.cache ? t.cache : m,
                    i = t && t.serializer ? t.serializer : d;
                return (
                    t && t.strategy
                        ? t.strategy
                        : function (e, t) {
                              var a,
                                  i,
                                  l = 1 === e.length ? o : c;
                              return ((a = t.cache.create()), (i = t.serializer), l.bind(this, e, a, i));
                          }
                )(e, { cache: a, serializer: i });
            }
            function o(e, t, a, i) {
                var l = null == i || 'number' == typeof i || 'boolean' == typeof i ? i : a(i),
                    r = t.get(l);
                return (void 0 === r && ((r = e.call(this, i)), t.set(l, r)), r);
            }
            function c(e, t, a) {
                var i = Array.prototype.slice.call(arguments, 3),
                    l = a(i),
                    r = t.get(l);
                return (void 0 === r && ((r = e.apply(this, i)), t.set(l, r)), r);
            }
            var d = function () {
                return JSON.stringify(arguments);
            };
            function u() {
                this.cache = Object.create(null);
            }
            ((u.prototype.get = function (e) {
                return this.cache[e];
            }),
                (u.prototype.set = function (e, t) {
                    this.cache[e] = t;
                }));
            var m = {
                    create: function () {
                        return new u();
                    },
                },
                p = {
                    variadic: function (e, t) {
                        var a, i;
                        return ((a = t.cache.create()), (i = t.serializer), c.bind(this, e, a, i));
                    },
                    monadic: function (e, t) {
                        var a, i;
                        return ((a = t.cache.create()), (i = t.serializer), o.bind(this, e, a, i));
                    },
                };
            !(function (e) {
                ((e.MISSING_VALUE = 'MISSING_VALUE'), (e.INVALID_VALUE = 'INVALID_VALUE'), (e.MISSING_INTL_API = 'MISSING_INTL_API'));
            })(i || (i = {}));
            var _ = (function (e) {
                    function t(t, a, i) {
                        var l = e.call(this, t) || this;
                        return ((l.code = a), (l.originalMessage = i), l);
                    }
                    return (
                        (0, r.__extends)(t, e),
                        (t.prototype.toString = function () {
                            return '[formatjs Error: '.concat(this.code, '] ').concat(this.message);
                        }),
                        t
                    );
                })(Error),
                y = (function (e) {
                    function t(t, a, l, r) {
                        return (
                            e.call(
                                this,
                                'Invalid values for "'.concat(t, '": "').concat(a, '". Options are "').concat(Object.keys(l).join('", "'), '"'),
                                i.INVALID_VALUE,
                                r,
                            ) || this
                        );
                    }
                    return ((0, r.__extends)(t, e), t);
                })(_),
                g = (function (e) {
                    function t(t, a, l) {
                        return e.call(this, 'Value for "'.concat(t, '" must be of type ').concat(a), i.INVALID_VALUE, l) || this;
                    }
                    return ((0, r.__extends)(t, e), t);
                })(_),
                h = (function (e) {
                    function t(t, a) {
                        return (
                            e.call(this, 'The intl string context variable "'.concat(t, '" was not provided to the string "').concat(a, '"'), i.MISSING_VALUE, a) || this
                        );
                    }
                    return ((0, r.__extends)(t, e), t);
                })(_);
            function v(e) {
                return {
                    create: function () {
                        return {
                            get: function (t) {
                                return e[t];
                            },
                            set: function (t, a) {
                                e[t] = a;
                            },
                        };
                    },
                };
            }
            !(function (e) {
                ((e[(e.literal = 0)] = 'literal'), (e[(e.object = 1)] = 'object'));
            })(l || (l = {}));
            var f = (function () {
                function e(t, a, o, c) {
                    var d,
                        u,
                        m = this;
                    if (
                        (void 0 === a && (a = e.defaultLocale),
                        (this.formatterCache = { number: {}, dateTime: {}, pluralRules: {} }),
                        (this.format = function (e) {
                            var t = m.formatToParts(e);
                            if (1 === t.length) return t[0].value;
                            var a = t.reduce(function (e, t) {
                                return (e.length && t.type === l.literal && 'string' == typeof e[e.length - 1] ? (e[e.length - 1] += t.value) : e.push(t.value), e);
                            }, []);
                            return a.length <= 1 ? a[0] || '' : a;
                        }),
                        (this.formatToParts = function (e) {
                            return (function e(t, a, r, n, o, c, d) {
                                if (1 === t.length && (0, s.isLiteralElement)(t[0])) return [{ type: l.literal, value: t[0].value }];
                                for (var u = [], m = 0; m < t.length; m++) {
                                    var p = t[m];
                                    if ((0, s.isLiteralElement)(p)) {
                                        u.push({ type: l.literal, value: p.value });
                                        continue;
                                    }
                                    if ((0, s.isPoundElement)(p)) {
                                        'number' == typeof c && u.push({ type: l.literal, value: r.getNumberFormat(a).format(c) });
                                        continue;
                                    }
                                    var v = p.value;
                                    if (!(o && v in o)) throw new h(v, d);
                                    var f = o[v];
                                    if ((0, s.isArgumentElement)(p)) {
                                        ((f && 'string' != typeof f && 'number' != typeof f) || (f = 'string' == typeof f || 'number' == typeof f ? String(f) : ''),
                                            u.push({ type: 'string' == typeof f ? l.literal : l.object, value: f }));
                                        continue;
                                    }
                                    if ((0, s.isDateElement)(p)) {
                                        var P = 'string' == typeof p.style ? n.date[p.style] : (0, s.isDateTimeSkeleton)(p.style) ? p.style.parsedOptions : void 0;
                                        u.push({ type: l.literal, value: r.getDateTimeFormat(a, P).format(f) });
                                        continue;
                                    }
                                    if ((0, s.isTimeElement)(p)) {
                                        var P = 'string' == typeof p.style ? n.time[p.style] : (0, s.isDateTimeSkeleton)(p.style) ? p.style.parsedOptions : n.time.medium;
                                        u.push({ type: l.literal, value: r.getDateTimeFormat(a, P).format(f) });
                                        continue;
                                    }
                                    if ((0, s.isNumberElement)(p)) {
                                        var P = 'string' == typeof p.style ? n.number[p.style] : (0, s.isNumberSkeleton)(p.style) ? p.style.parsedOptions : void 0;
                                        (P && P.scale && (f *= P.scale || 1), u.push({ type: l.literal, value: r.getNumberFormat(a, P).format(f) }));
                                        continue;
                                    }
                                    if ((0, s.isTagElement)(p)) {
                                        var x = p.children,
                                            A = p.value,
                                            T = o[A];
                                        if ('function' != typeof T) throw new g(A, 'function', d);
                                        var b = T(
                                            e(x, a, r, n, o, c).map(function (e) {
                                                return e.value;
                                            }),
                                        );
                                        (Array.isArray(b) || (b = [b]),
                                            u.push.apply(
                                                u,
                                                b.map(function (e) {
                                                    return { type: 'string' == typeof e ? l.literal : l.object, value: e };
                                                }),
                                            ));
                                    }
                                    if ((0, s.isSelectElement)(p)) {
                                        var k = p.options[f] || p.options.other;
                                        if (!k) throw new y(p.value, f, Object.keys(p.options), d);
                                        u.push.apply(u, e(k.value, a, r, n, o));
                                        continue;
                                    }
                                    if ((0, s.isPluralElement)(p)) {
                                        var k = p.options['='.concat(f)];
                                        if (!k) {
                                            if (!Intl.PluralRules)
                                                throw new _(
                                                    'Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',
                                                    i.MISSING_INTL_API,
                                                    d,
                                                );
                                            var C = r.getPluralRules(a, { type: p.pluralType }).select(f - (p.offset || 0));
                                            k = p.options[C] || p.options.other;
                                        }
                                        if (!k) throw new y(p.value, f, Object.keys(p.options), d);
                                        u.push.apply(u, e(k.value, a, r, n, o, f - (p.offset || 0)));
                                        continue;
                                    }
                                }
                                return u.length < 2
                                    ? u
                                    : u.reduce(function (e, t) {
                                          var a = e[e.length - 1];
                                          return (a && a.type === l.literal && t.type === l.literal ? (a.value += t.value) : e.push(t), e);
                                      }, []);
                            })(m.ast, m.locales, m.formatters, m.formats, e, void 0, m.message);
                        }),
                        (this.resolvedOptions = function () {
                            var e;
                            return { locale: (null == (e = m.resolvedLocale) ? void 0 : e.toString()) || Intl.NumberFormat.supportedLocalesOf(m.locales)[0] };
                        }),
                        (this.getAst = function () {
                            return m.ast;
                        }),
                        (this.locales = a),
                        (this.resolvedLocale = e.resolveLocale(a)),
                        'string' == typeof t)
                    ) {
                        if (((this.message = t), !e.__parse)) throw TypeError('IntlMessageFormat.__parse must be set to process `message` of type `string`');
                        var f = c || {},
                            P = (f.formatters, (0, r.__rest)(f, ['formatters']));
                        this.ast = e.__parse(t, (0, r.__assign)((0, r.__assign)({}, P), { locale: this.resolvedLocale }));
                    } else this.ast = t;
                    if (!Array.isArray(this.ast)) throw TypeError('A message must be provided as a String or AST.');
                    ((this.formats =
                        ((d = e.formats),
                        o
                            ? Object.keys(d).reduce(
                                  function (e, t) {
                                      var a, i;
                                      return (
                                          (e[t] =
                                              ((a = d[t]),
                                              (i = o[t])
                                                  ? (0, r.__assign)(
                                                        (0, r.__assign)((0, r.__assign)({}, a || {}), i || {}),
                                                        Object.keys(a).reduce(function (e, t) {
                                                            return ((e[t] = (0, r.__assign)((0, r.__assign)({}, a[t]), i[t] || {})), e);
                                                        }, {}),
                                                    )
                                                  : a)),
                                          e
                                      );
                                  },
                                  (0, r.__assign)({}, d),
                              )
                            : d)),
                        (this.formatters =
                            (c && c.formatters) ||
                            (void 0 === (u = this.formatterCache) && (u = { number: {}, dateTime: {}, pluralRules: {} }),
                            {
                                getNumberFormat: n(
                                    function () {
                                        for (var e, t = [], a = 0; a < arguments.length; a++) t[a] = arguments[a];
                                        return new ((e = Intl.NumberFormat).bind.apply(e, (0, r.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: v(u.number), strategy: p.variadic },
                                ),
                                getDateTimeFormat: n(
                                    function () {
                                        for (var e, t = [], a = 0; a < arguments.length; a++) t[a] = arguments[a];
                                        return new ((e = Intl.DateTimeFormat).bind.apply(e, (0, r.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: v(u.dateTime), strategy: p.variadic },
                                ),
                                getPluralRules: n(
                                    function () {
                                        for (var e, t = [], a = 0; a < arguments.length; a++) t[a] = arguments[a];
                                        return new ((e = Intl.PluralRules).bind.apply(e, (0, r.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: v(u.pluralRules), strategy: p.variadic },
                                ),
                            })));
                }
                return (
                    Object.defineProperty(e, 'defaultLocale', {
                        get: function () {
                            return (e.memoizedDefaultLocale || (e.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale), e.memoizedDefaultLocale);
                        },
                        enumerable: !1,
                        configurable: !0,
                    }),
                    (e.memoizedDefaultLocale = null),
                    (e.resolveLocale = function (e) {
                        if (void 0 !== Intl.Locale) {
                            var t = Intl.NumberFormat.supportedLocalesOf(e);
                            return new Intl.Locale(t.length > 0 ? t[0] : 'string' == typeof e ? e : e[0]);
                        }
                    }),
                    (e.__parse = s.parse),
                    (e.formats = {
                        number: { integer: { maximumFractionDigits: 0 }, currency: { style: 'currency' }, percent: { style: 'percent' } },
                        date: {
                            short: { month: 'numeric', day: 'numeric', year: '2-digit' },
                            medium: { month: 'short', day: 'numeric', year: 'numeric' },
                            long: { month: 'long', day: 'numeric', year: 'numeric' },
                            full: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
                        },
                        time: {
                            short: { hour: 'numeric', minute: 'numeric' },
                            medium: { hour: 'numeric', minute: 'numeric', second: 'numeric' },
                            long: { hour: 'numeric', minute: 'numeric', second: 'numeric', timeZoneName: 'short' },
                            full: { hour: 'numeric', minute: 'numeric', second: 'numeric', timeZoneName: 'short' },
                        },
                    }),
                    e
                );
            })();
        },
        27980: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => S });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(53548),
                n = a(65840),
                o = a(32353),
                c = a(44230),
                d = a(72288),
                u = a(53132),
                m = a(76099),
                p = a(26604),
                _ = a(37862),
                y = a(87366),
                g = a(29343),
                h = a.n(g);
            let v = (e) => {
                let { filter: t, tabsState: a, value: r, isSticky: n, ...o } = e,
                    c = (0, p.k)();
                return (
                    (0, s.useEffect)(() => {
                        c({ tabId: t.id, tabPos: r + 1, isTabSelectedByDefault: t.id === _.Q.ALL });
                    }, [t.id, r, c]),
                    (0, i.jsx)(y.o, { tabIndex: n ? -1 : 0, className: (0, l.$)(h().root, { [h().root_selected]: r === a.value }), title: t.name, value: r, ...o })
                );
            };
            var f = a(46911),
                P = a.n(f);
            let x = (0, r.PA)((e) => {
                let { className: t, isActive: a = !0, shimmerClassName: r } = e;
                return (0, i.jsx)(m.wI, {
                    className: (0, l.$)(P().root, t),
                    isShimmerVisible: !0,
                    value: 0,
                    shimmer: (0, i.jsx)(m.zr, { className: (0, l.$)(P().root, r), shimmerClassName: P().shimmer, count: 3, isActive: a }),
                });
            });
            var A = a(89021),
                T = a.n(A);
            let b = { [o.u.Desktop]: { start: 40, end: 20 }, [o.u.Mobile]: { start: 40, end: 40 } },
                k = { [o.u.Desktop]: { start: 40, end: 20 }, [o.u.Mobile]: { start: 20, end: 50 } },
                C = (0, r.PA)((e) => {
                    let {
                            tabsState: t,
                            handleFilterClick: a,
                            className: r,
                            forwardRef: o,
                            carouselClassName: p,
                            shimmerClassName: _,
                            isSticky: y,
                            items: g,
                            isShimmerVisible: h,
                            isShimmerActive: f,
                            skipSearchCheck: P = !1,
                        } = e,
                        {
                            playlist: A,
                            settings: { isMobile: C },
                        } = (0, d.g)(),
                        { playlistStickyFiltersRef: S, playlistStaticFiltersRef: I, contentScrollRef: E } = (0, c.g)(),
                        N = null != g ? g : A.filters.items,
                        L = (0, n.L)(() =>
                            (0, i.jsx)(m.wI, {
                                ref: o,
                                className: (0, l.$)(T().carousel, p),
                                ...t,
                                onTabChange: a,
                                children: null == N ? void 0 : N.map((e, a) => (0, i.jsx)(v, { filter: e, tabsState: t, value: a, isSticky: y }, e.id)),
                            }),
                        ),
                        j = (0, s.useCallback)(() => {
                            I && S && (I.scrollLeft = S.scrollLeft);
                        }, [I, S]),
                        R = (0, s.useCallback)(() => {
                            I && S && (S.classList.add(T().carousel_noSmooth), (S.scrollLeft = I.scrollLeft), S.classList.remove(T().carousel_noSmooth));
                        }, [I, S]),
                        [D, w] = (0, s.useState)(!1);
                    (0, s.useEffect)(() => {
                        D && R();
                    }, [D, R]);
                    let O = (0, s.useCallback)(() => {
                        w((null == S ? void 0 : S.checkVisibility({ checkOpacity: !0 })) || !1);
                    }, [S]);
                    return (
                        (0, s.useEffect)(() => {
                            let e = new AbortController(),
                                t = { signal: e.signal };
                            return (
                                y
                                    ? (null == S || S.addEventListener('scroll', j, t), null == S || S.addEventListener('resize', j, t))
                                    : C
                                      ? (window.addEventListener('scroll', O, t), window.addEventListener('resize', O, t))
                                      : (null == E || E.addEventListener('scroll', O, t), null == E || E.addEventListener('resize', O, t)),
                                () => {
                                    e.abort();
                                }
                            );
                        }, [y, E, S, O, j, C]),
                        (null != h ? h : A.filters.isShimmerVisible)
                            ? (0, i.jsx)(x, { isActive: null == f || f, shimmerClassName: _ })
                            : N && 0 !== N.length && (P || A.search.isNeededToLoad)
                              ? (0, i.jsx)(u.F, { className: r, carouselElement: L, ref: o, scrollPadding: y ? k : b })
                              : void 0
                    );
                }),
                S = (0, s.forwardRef)((e, t) => (0, i.jsx)(C, { forwardRef: t, ...e }));
        },
        29343: (e) => {
            e.exports = { root: 'PlaylistFilter_root__AnfqR', root_selected: 'PlaylistFilter_root_selected__DxSW9' };
        },
        31059: (e) => {
            e.exports = {
                menuContent: 'ContextMenuAddTracksToPlaylistItem_menuContent__xq7AW',
                playlistList: 'ContextMenuAddTracksToPlaylistItem_playlistList__B4kxD',
                virtualPlaylistList: 'ContextMenuAddTracksToPlaylistItem_virtualPlaylistList__iC936',
                virtualPlaylistItem: 'ContextMenuAddTracksToPlaylistItem_virtualPlaylistItem__c7vyn',
                playlistItemIcon: 'ContextMenuAddTracksToPlaylistItem_playlistItemIcon__76dbD',
                playlistItemShimmer: 'ContextMenuAddTracksToPlaylistItem_playlistItemShimmer__2WkFc',
                playlistItem: 'ContextMenuAddTracksToPlaylistItem_playlistItem___kFlm',
                emptyState: 'ContextMenuAddTracksToPlaylistItem_emptyState__vrM8b',
            };
        },
        32144: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { U: () => i }),
                (function (e) {
                    ((e.UNKNOWN = 'unknown'), (e.MALE = 'male'), (e.FEMALE = 'female'));
                })(i || (i = {})));
        },
        32353: (e, t, a) => {
            'use strict';
            a.d(t, { P: () => i, u: () => l });
            var i = (function (e) {
                    return ((e[(e.Mobile = 768)] = 'Mobile'), (e[(e.Desktop = 1440)] = 'Desktop'), e);
                })({}),
                l = (function (e) {
                    return ((e.Mobile = 'Mobile'), (e.Desktop = 'Desktop'), e);
                })({});
        },
        32932: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => i });
            var i = (function (e) {
                return (
                    (e.IDLE = 'IDLE'),
                    (e.PREPARE = 'PREPARE'),
                    (e.UPLOADING = 'UPLOADING'),
                    (e.PROCESSING = 'PROCESSING'),
                    (e.RESOLVE = 'RESOLVE'),
                    (e.REJECT = 'REJECT'),
                    (e.CANCELLED = 'CANCELLED'),
                    e
                );
            })({});
        },
        34407: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => i });
            let i = 100;
        },
        37821: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => s });
            var i = a(8655),
                l = a(69704),
                r = a(5295);
            let s = (e) => {
                let { theme: t } = (0, l.W)(),
                    a = t === i.S.Light ? 0.48 : 0.4;
                return { '--cover-color': (0, r.e)(e, 0.8, a) };
            };
        },
        37862: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => i });
            var i = (function (e) {
                return ((e.ALL = 'all'), e);
            })({});
        },
        38147: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => i });
            var i = (function (e) {
                return ((e.EMPTY = 'empty'), (e.DIRECT = 'direct'), (e.CREATIVE = 'creative'), (e.BRANDING = 'branding'), e);
            })({});
        },
        39942: (e) => {
            e.exports = {
                stickyFilters: 'PlaylistPageFilters_stickyFilters__SfT9C',
                staticFilters: 'PlaylistPageFilters_staticFilters__sk7JJ',
                staticFiltersCarousel: 'PlaylistPageFilters_staticFiltersCarousel__vJQXE',
            };
        },
        40512: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => l });
            var i = a(27277);
            let l = (e) => ({ type: i.z4.Unloaded, meta: { id: e.entityId } });
        },
        41039: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { Q: () => i }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(i || (i = {})));
        },
        42065: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => im });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(53548),
                n = a(50987),
                o = a(58390),
                c = a(80822),
                d = a(78126),
                u = a(26732),
                m = a(37848),
                p = a(17392),
                _ = a(62635),
                y = a(14847),
                g = a(80527),
                h = a(92847),
                v = a(74973),
                f = a(53158),
                P = a(3685),
                x = a(69630),
                A = a(98427),
                T = a(50327),
                b = a(44230),
                k = a(37670),
                C = a(72288),
                S = a(93317),
                I = a(79418),
                E = a(30144),
                N = a(41039),
                L = a(91927),
                j = a(324),
                R = a(46511),
                D = a(57297),
                w = a(2218),
                O = a(77863),
                U = a(19049),
                B = a(45383);
            async function M(e, t) {
                var a, i, l, r, s;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let n = await (0, R.W)(t.locale),
                    o = null != (i = e.ogTitle) ? i : (0, U.Y)(e.title, 48, !1),
                    c = n({ id: 'metadata.playlist-title' }, { playlistTitle: e.title });
                return (null == (a = e.owner) ? void 0 : a.verified)
                    ? {
                          title: c,
                          description: c,
                          openGraph: (0, D.i)({
                              ogTitle: o,
                              ogDescription: (function (e) {
                                  var t;
                                  let { playlistMeta: a, messageFormatter: i } = e,
                                      l = '';
                                  return (
                                      a.ogDescription ? (l = a.ogDescription) : a.description && (l = a.description.replace(/\[(.*?)\]\(.*?\)/gi, '$1')),
                                      [
                                          (l = (0, U.Y)(l, 96, !1)),
                                          i({ id: 'metadata.playlist' }),
                                          (null != (t = a.likesCount) ? t : 0) > 0 && i({ id: 'metadata.likes-counter' }, { counter: a.likesCount }),
                                      ]
                                          .filter(Boolean)
                                          .join(' • ')
                                  );
                              })({ playlistMeta: e, messageFormatter: n }),
                              fullUrl: null != (l = t.fullUrl) ? l : '',
                              locale: t.locale,
                              ogImage: e.ogImage,
                              siteName: n({ id: 'metadata.yandex-music' }),
                              ogType: 'music.playlist',
                          }),
                          twitter: (0, w.H)({ cardType: O.W.APP, title: o, url: t.url, appName: n({ id: 'metadata.yandex-music' }) }),
                          appLinks: (0, j.X)({
                              additional: { ...t, url: null != (r = t.url) ? r : '', fullUrl: null != (s = t.fullUrl) ? s : '', host: t.host },
                              appName: n({ id: 'metadata.yandex-music' }),
                          }),
                          alternates: (0, B.S)('/playlists/:playlistUuid', t.tld, { params: { playlistUuid: e.playlistUuid } }),
                      }
                    : { title: c, robots: { index: !1, follow: !1 } };
            }
            var F = a(63449),
                Y = a(5295),
                H = a(8655),
                z = a(69704),
                W = a(94144),
                K = a(67174),
                V = a(89068),
                G = a.n(V),
                X = a(47618),
                $ = a(91370),
                q = a.n($);
            let Q = (0, r.PA)(
                (0, s.forwardRef)((e, t) => {
                    var a;
                    let { children: r, 'data-index': n, ...o } = e,
                        { playlist: c } = (0, C.g)(),
                        {
                            isDragging: d,
                            listeners: u,
                            setNodeRef: m,
                            transform: p,
                            transition: _,
                            attributes: y,
                        } = (0, X.gl)({ id: String(null == (a = c.items[n]) ? void 0 : a.key) }),
                        g = (0, s.useCallback)(
                            (e) => {
                                (m(e), 'function' == typeof t && t(e));
                            },
                            [t, m],
                        ),
                        h = { transition: _, '--translate-y': p ? ''.concat(Math.round(p.y), 'px') : void 0 };
                    return (0, i.jsx)('div', {
                        ref: g,
                        'data-index': n,
                        style: h,
                        ...o,
                        className: q().root,
                        children: (0, i.jsx)('div', { className: (0, l.$)(q().inner, { [q().dragging]: d }), ...u, ...y, children: r }),
                    });
                }),
            );
            var J = a(45144),
                Z = a(23577),
                ee = a(53405),
                et = a(408);
            let ea = (e, t) => {
                var a;
                let i = t - 1;
                if (!e.items.length || i < 0 || i > e.items.length) return '';
                let l = e.items[i];
                return (null == l || null == (a = l.data) ? void 0 : a.title) || '';
            };
            var ei = a(67318),
                el = a(62518),
                er = a(63476),
                es = a(29595),
                en = a(74965),
                eo = a(66943),
                ec = a(31266),
                ed = a(94394),
                eu = a(18593),
                em = a(54915),
                ep = a(64284),
                e_ = a(84384),
                ey = a(98644),
                eg = a(93015),
                eh = a(46900),
                ev = a.n(eh),
                ef = a(12079),
                eP = a(76843),
                ex = a(24767),
                eA = a(97956),
                eT = a(55196),
                eb = a.n(eT);
            let ek = (0, r.PA)((e) => {
                    var t, a, l, r, n;
                    let { item: o } = e,
                        { playlist: c, experiments: d } = (0, C.g)(),
                        { shouldShowMajor: u, shouldShowGenre: m, shouldShowDuplicate: p } = c.editorFeature,
                        _ = d.checkExperiment(eA.z.WebEditorsFeatures, 'on'),
                        y = p && c.editorFeature.getNumberGroupTrackDuplicated(o);
                    if (!_ || !o || (!m && !u && !y)) return null;
                    let g = [],
                        h = null == (a = o.data) || null == (t = a.major) ? void 0 : t.name,
                        v = null == (n = o.data) || null == (r = n.albums) || null == (l = r[0]) ? void 0 : l.genre;
                    if ((y && g.push('№'.concat(y)), u && h)) {
                        let e = c.editorFeature.getColorForMajor(h),
                            t = (0, i.jsx)('span', { className: eb().major, style: { '--major-color': e }, children: h });
                        g.push(t);
                    }
                    if ((m && v && g.push(v), !g.length)) return null;
                    let f = g.map((e, t, a) => (0, i.jsxs)(s.Fragment, { children: [e, t < a.length - 1 && '; '] }, t));
                    return (0, i.jsxs)(ex.t, { className: eb().root, type: 'entity', size: 'm', weight: 'medium', variant: 'span', children: ['[', f, '] \xa0'] });
                }),
                eC = (0, r.PA)((e) => {
                    let { item: t, track: a, withDNDBlock: l, isDragging: r, draggingClassName: s, from: o, utmLink: c, index: d, className: u } = e,
                        { playlist: m } = (0, C.g)(),
                        { formatMessage: p } = (0, n.A)(),
                        { removeTrackFromPlaylist: _, canRemoveTrackFromPlaylist: y } = (0, ef.s)();
                    return (0, i.jsx)(eP.K, {
                        beforeTitle: (0, i.jsx)(ek, { item: t }),
                        withPodcastName: !0,
                        withDNDBlock: l,
                        isDragging: r,
                        track: a,
                        handleRemove: y ? _ : void 0,
                        draggingClassName: s,
                        playContextParams: {
                            contextData: { type: eu.K.Playlist, meta: m.contextMeta, from: o, utmLink: c },
                            entitiesData: m.playbackEntitiesData,
                            queueParams: { index: d },
                            loadContextMeta: !0,
                        },
                        removeButtonAriaLabel: p({ id: 'playlist-actions.remove-from-playlist' }),
                        className: u,
                    });
                });
            var eS = a(10829);
            let eI = (0, r.PA)((e) => {
                    let { item: t, track: a, withDNDBlock: r, isDragging: s, draggingClassName: o, from: c, utmLink: d, index: u, className: m } = e,
                        { playlist: p } = (0, C.g)(),
                        { formatMessage: _ } = (0, n.A)(),
                        { removeTrackFromPlaylist: y, canRemoveTrackFromPlaylist: g } = (0, ef.s)();
                    return (0, i.jsx)(eS.K, {
                        beforeTitle: (0, i.jsx)(ek, { item: t }),
                        withDNDBlock: r,
                        isDragging: s,
                        track: a,
                        handleRemove: g ? y : void 0,
                        draggingClassName: o,
                        playContextParams: {
                            contextData: {
                                type: eu.K.Playlist,
                                meta: p.contextMeta,
                                from: c,
                                utmLink: d,
                                filter: p.filters.activeFilter,
                                filterName: p.filters.activeFilterName,
                                enableVariousAutoFlow: p.enableVariousAutoFlow,
                            },
                            entitiesData: p.playbackEntitiesData,
                            queueParams: { index: u },
                            loadContextMeta: !0,
                        },
                        removeButtonAriaLabel: _({ id: 'playlist-actions.remove-from-playlist' }),
                        className: (0, l.$)(m, { [ev().isDuplicate]: p.editorFeature.shouldHighlightDublicatedTrack(t) }),
                    });
                }),
                eE = (0, r.PA)((e) => {
                    var t, a, r, s;
                    let n,
                        { index: o, className: d, isDragging: u, draggingClassName: m } = e,
                        { playlist: p } = (0, C.g)(),
                        _ = (null == (t = p.meta) ? void 0 : t.uuid) || p.uuid,
                        { from: y, utmLink: g } = (0, e_.f)({ pageId: A.b.PLAYLIST, blockId: ep.U.PLAYLIST, pageEntityId: _, contextType: eu.K.Playlist, contextId: _ }),
                        h = p.isDragAndDropEnabled,
                        v = null == (a = p.items) ? void 0 : a[o];
                    return (
                        (n =
                            v && v.data && p.meta
                                ? v.data.isTrackNonMusic || (null == (r = v.data.mainAlbum) ? void 0 : r.isNonMusic)
                                    ? (0, i.jsx)(eC, {
                                          item: v,
                                          withDNDBlock: h,
                                          isDragging: u,
                                          from: y,
                                          index: o,
                                          track: v.data,
                                          utmLink: g,
                                          draggingClassName: m,
                                          className: d,
                                      })
                                    : (0, i.jsx)(eI, {
                                          item: v,
                                          from: y,
                                          index: o,
                                          track: v.data,
                                          withDNDBlock: h,
                                          isDragging: u,
                                          draggingClassName: m,
                                          className: (0, l.$)(d, { [ev().isDuplicate]: p.editorFeature.shouldHighlightDublicatedTrack(v) }),
                                      })
                                : (0, i.jsx)(eg.D, { isActive: !0, className: ev().shimmerItem, variant: ey.X.PLAYLIST })),
                        (0, i.jsx)(em.x.Provider, {
                            value: { playlist: p.meta, trackIndex: o },
                            children: (0, i.jsx)(ec.F, {
                                blockType: c.EntityTypes.Tracks,
                                blockId: c.EntityTypes.Tracks,
                                blockPosX: 1,
                                blockPosY: 2,
                                objectsCount: p.items.length,
                                children: (0, i.jsx)(ed.B, {
                                    objectType: c.DomainObjectType.Track,
                                    objectId: String(null == v || null == (s = v.data) ? void 0 : s.id),
                                    objectPosX: 1,
                                    objectPosY: o + 1,
                                    children: n,
                                }),
                            }),
                        })
                    );
                });
            var eN = a(75470),
                eL = a.n(eN);
            let ej = (0, r.PA)((e) => {
                let { children: t, playlist: a } = e,
                    { announcements: l, screenReaderInstructions: r } = ((e) => {
                        let { formatMessage: t } = (0, n.A)();
                        return {
                            screenReaderInstructions: { draggable: t({ id: 'drag-and-drop.playlist-move-instructions' }) },
                            announcements: {
                                onDragStart(a) {
                                    let { active: i } = a;
                                    return t({ id: 'drag-and-drop.playlist-on-move-start' }, { trackName: ea(e, Number(i.id)), index: i.id });
                                },
                                onDragOver(a) {
                                    let { active: i, over: l } = a,
                                        r = ea(e, Number(i.id));
                                    return l
                                        ? t({ id: 'drag-and-drop.playlist-on-move' }, { trackName: r, index: l.id })
                                        : t({ id: 'drag-and-drop.playlist-on-move-fail' }, { trackName: r });
                                },
                                onDragEnd(a) {
                                    let { active: i, over: l } = a,
                                        r = ea(e, Number(i.id));
                                    return l
                                        ? t({ id: 'drag-and-drop.playlist-on-move-end-with-index' }, { trackName: r, index: l.id })
                                        : t({ id: 'drag-and-drop.playlist-on-move-end' }, { trackName: r });
                                },
                                onDragCancel: () => t({ id: 'drag-and-drop.playlist-on-move-cancel' }),
                            },
                        };
                    })(a),
                    o = ((e) => {
                        let { notify: t } = (0, en.l)(),
                            { formatMessage: a } = (0, n.A)();
                        return (0, s.useCallback)(
                            async (l) => {
                                var r, s, n, o;
                                let { from: c, to: d } = l;
                                if (c < 0 || d < 0 || c >= e.items.length || d >= e.items.length) return;
                                let u = String(null == (r = e.items[c]) ? void 0 : r.id);
                                if (!u) return;
                                let m = (null == (s = e.items[c]) ? void 0 : s.albumId) ? Number(null == (n = e.items[c]) ? void 0 : n.albumId) : void 0;
                                e.moveTrack(c, d);
                                let p = await (null == (o = e.meta)
                                    ? void 0
                                    : o.changePlaylist((0, el.M)({ operation: er.y.MOVE, startPosition: c, endPosition: d, tracks: [{ id: u, albumId: m }] })));
                                (p && p === ei.Y.OK) ||
                                    (p === ei.Y.RELOAD ? e.refresh() : e.moveTrack(d, c),
                                    t((0, i.jsx)(eo.h, { error: a({ id: 'drag-and-drop.failed-to-move' }) }), { containerId: es.u.ERROR }));
                            },
                            [a, t, e],
                        );
                    })(a),
                    { activeId: c, handleDragStart: d, handleDragCancel: u, sensors: m } = (0, et.Y)(),
                    p = (0, s.useCallback)(
                        (e) => {
                            let { active: t, over: i } = e;
                            if (!t.id || !(null == i ? void 0 : i.id)) return;
                            let l = a.itemsKeys.indexOf(String(t.id)),
                                r = a.itemsKeys.indexOf(String(i.id));
                            Number.isInteger(l) && Number.isInteger(r) && o({ from: l, to: r });
                        },
                        [o, a.itemsKeys],
                    ),
                    _ = (0, s.useMemo)(() => a.itemsKeys.indexOf(String(c)), [c, a.itemsKeys]);
                return a.isDragAndDropEnabled
                    ? (0, i.jsxs)(J.Mp, {
                          sensors: m,
                          collisionDetection: J.fp,
                          onDragStart: d,
                          onDragEnd: p,
                          onDragCancel: u,
                          modifiers: [Z.FN, Z.gj],
                          accessibility: { announcements: l, screenReaderInstructions: r },
                          children: [
                              (0, i.jsx)('div', { className: eL().root, children: (0, i.jsx)(X.gB, { items: a.itemsKeys, strategy: X._G, children: t }) }),
                              (0, ee.createPortal)(
                                  (0, i.jsx)(J.Hd, {
                                      dropAnimation: { duration: 0 },
                                      children: c
                                          ? (0, i.jsx)('div', {
                                                className: eL().draggableItemWrapper,
                                                children: (0, i.jsx)(eE, { index: _, className: eL().noHoverItem, isDragging: !0, draggingClassName: eL().dots }),
                                            })
                                          : null,
                                  }),
                                  window.document.body,
                              ),
                          ],
                      })
                    : t;
            });
            var eR = a(65840),
                eD = a(8523),
                ew = a(50493),
                eO = a(80715),
                eU = a(86535),
                eB = a(98904),
                eM = a(60266),
                eF = a(12844),
                eY = a.n(eF);
            let eH = (0, r.PA)((e) => {
                let { playlist: t } = e,
                    { formatMessage: a } = (0, n.A)(),
                    r = (0, eR.L)(() => {
                        let e = [],
                            r = 3;
                        if (t.hasSimilarEntities) {
                            var s, n;
                            (e.push(
                                (0, i.jsx)(
                                    ec.F,
                                    {
                                        blockType: c.EntityTypes.SimilarEntities,
                                        blockId: c.EntityTypes.SimilarEntities,
                                        blockPosX: 1,
                                        blockPosY: r,
                                        objectsCount: null != (n = null == (s = t.similarEntities.data) ? void 0 : s.items.length) ? n : 0,
                                        children: (0, i.jsx)(ew.Q, {
                                            ...t.similarEntities,
                                            meta: { title: a({ id: 'page.similar-entities-block-title' }) },
                                            headingVariant: 'h2',
                                            className: eY().carouselContainer,
                                            headerClassName: (0, l.$)(eY().carouselBlock, eY().carouselBlockHeader),
                                            containerClassName: eY().carouselBlock,
                                            shouldSendAnalyticsOnLoaded: !0,
                                            isLoaded: t.similarEntities.isLoaded,
                                            setHasSentAnalyticsOnLoaded: t.similarEntities.setHasSentAnalyticsOnLoaded,
                                        }),
                                    },
                                    c.EntityTypes.SimilarEntities,
                                ),
                            ),
                                r++);
                        }
                        return (
                            t.hasSimilarPlaylists &&
                                (e.push(
                                    (0, i.jsx)(
                                        ec.F,
                                        {
                                            blockId: c.EntityTypes.SimilarPlaylists,
                                            blockType: c.EntityTypes.SimilarPlaylists,
                                            blockPosX: 1,
                                            blockPosY: r,
                                            blockIdForFrom: eU.h.PLAYLISTS_SIMILAR_PLAYLIST,
                                            objectsCount: t.similarPlaylists.length,
                                            children: (0, i.jsx)(eO.E, {
                                                headingVariant: 'h2',
                                                isShimmerVisible: t.isLoading,
                                                isShimmerActive: !0,
                                                className: eY().carouselContainer,
                                                headerClassName: (0, l.$)(eY().carouselBlockHeader, eY().carouselBlock),
                                                containerClassName: eY().carouselBlock,
                                                title: a({ id: 'entity-names.similar-playlists' }),
                                                playlists: t.similarPlaylists,
                                                shouldSendAnalyticsOnLoaded: !0,
                                            }),
                                        },
                                        c.EntityTypes.SimilarPlaylists,
                                    ),
                                ),
                                r++),
                            t.isArtistRecommendationsPromoAllowed &&
                                t.artistRecommendationsPromo &&
                                e.push(
                                    (0, i.jsx)(
                                        ec.F,
                                        {
                                            blockId: t.artistRecommendationsPromo.id,
                                            blockType: t.artistRecommendationsPromo.type,
                                            blockPosX: 1,
                                            blockPosY: r,
                                            objectsCount: t.artistRecommendationsPromo.objectsCount,
                                            children: (0, i.jsx)(eD.x, {
                                                block: t.artistRecommendationsPromo,
                                                title: a({ id: 'page.artist-recommendations-promo-title' }),
                                                impId: t.artistRecommendationsPromoImpId,
                                                getArtistRecommendationsPromo: t.getArtistRecommendationsPromo,
                                                headingVariant: 'h2',
                                                className: eY().carouselContainer,
                                                headerClassName: (0, l.$)(eY().carouselBlock, eY().carouselBlockHeader),
                                                containerClassName: eY().carouselBlock,
                                            }),
                                        },
                                        t.artistRecommendationsPromo.id,
                                    ),
                                ),
                            e
                        );
                    });
                return (0, i.jsxs)('div', {
                    className: eY().root,
                    children: [(0, i.jsx)('div', { children: r }), (0, i.jsx)(eM.A, { children: (0, i.jsx)(eB.w, { className: eY().footer }) })],
                });
            });
            var ez = a(88894);
            let eW = function (e) {
                return void 0 === e;
            };
            var eK = a(74648),
                eV = a(82499),
                eG = a(48686),
                eX = a(18755),
                e$ = a(19696),
                eq = a(34407),
                eQ = a(85902),
                eJ = a(24460),
                eZ = a(5407),
                e0 = a(9618),
                e1 = a(4795),
                e8 = a(20924),
                e4 = a(39079),
                e2 = a(27506),
                e5 = a(34303),
                e3 = a(49738),
                e9 = a(56862),
                e6 = a(16704),
                e7 = a(99409),
                te = a(93554),
                tt = a(14533),
                ta = a.n(tt),
                ti = a(31006),
                tl = a(42551),
                tr = a(99305),
                ts = a(58977),
                tn = a(4086),
                to = a(41928),
                tc = a(24609),
                td = a(79262),
                tu = a(79225),
                tm = a.n(tu);
            let tp = (0, r.PA)((e) => {
                let { trackIds: t, className: a, onRemove: r } = e,
                    { slam: o } = (0, C.g)(),
                    c = (0, tc.A)(),
                    { formatMessage: d } = (0, n.A)(),
                    u = (0, to.N)(),
                    [m, _] = (0, s.useState)(!1),
                    y = u.get(tn.vg),
                    g = o.isPlaylistDownloaded(t),
                    h = o.isPlaylistDownloading(t),
                    v = o.getPlaylistDownloadingProgress(t),
                    f = (0, eX.c)(() => {
                        if (h) {
                            null == c || c.stopDownload(t);
                            return;
                        }
                        if (g) return void _(!0);
                        (null == c || c.download(t), y.count(tr.x.MY_FAVORITES_PLAYLIST_DOWNLOAD, ts.l));
                    }),
                    P = (0, eX.c)(() => {
                        (null == c || c.delete(t), y.count(tr.x.MY_FAVORITES_PLAYLIST_DELETE, ts.l), null == r || r());
                    }),
                    x = (0, s.useMemo)(
                        () =>
                            g
                                ? (0, i.jsx)(e$.t, { variant: 'check', size: 'xxs', className: tm().downloadedIcon })
                                : h
                                  ? (0, i.jsx)(td.A, {
                                        value: null != v ? v : 0,
                                        size: 26,
                                        withCancelIcon: !0,
                                        className: tm().downloadingProgress,
                                        progressBarClassName: tm().progress,
                                        cancelIconClassName: tm().cancelIcon,
                                    })
                                  : (0, i.jsx)(e$.t, { variant: 'download', size: 'xxs' }),
                        [g, h, v],
                    ),
                    A = (0, s.useMemo)(() => (h ? d({ id: 'offline.stop-downloading' }) : d({ id: 'offline.download' })), [d, h]);
                return g
                    ? (0, i.jsx)(tl.W1, {
                          variant: 'default',
                          size: 's',
                          radius: 'xxxl',
                          icon: x,
                          offsetOptions: 10,
                          open: m,
                          onOpenChange: _,
                          wrapperClassName: a,
                          ariaLabel: d({ id: 'offline.delete-from-device' }),
                          'data-test-id': p.e8.pageHeader.PLAYLIST_HEADER_DOWNLOADED_BUTTON,
                          children: (0, i.jsx)(tl.Dr, {
                              icon: (0, i.jsx)(e$.t, { variant: 'upload', size: 'xxs' }),
                              onClick: P,
                              children: (0, i.jsx)(eK.A, { id: 'offline.delete-from-device' }),
                          }),
                      })
                    : (0, i.jsx)(ti.t, {
                          className: (0, l.$)(tm().root, { [tm().root_downloading]: h }, a),
                          variant: 'default',
                          size: 's',
                          radius: 'xxxl',
                          icon: x,
                          'aria-label': A,
                          onClick: f,
                          'data-test-id': h ? p.e8.pageHeader.PLAYLIST_HEADER_STOP_DOWNLOAD_BUTTON : p.e8.pageHeader.PLAYLIST_HEADER_DOWNLOAD_BUTTON,
                          children:
                              h &&
                              (0, i.jsx)(ex.t, {
                                  variant: 'div',
                                  className: tm().progressText,
                                  'data-test-id': p.e8.pageHeader.PLAYLIST_HEADER_DOWNLOAD_PROGRESS_TEXT,
                                  children: (0, i.jsx)(eK.A, { id: 'offline.downloading-progress', values: { value: v } }),
                              }),
                      });
            });
            var t_ = a(10561),
                ty = a.n(t_),
                tg = a(7600),
                th = a(59583),
                tv = a(12364),
                tf = a.n(tv);
            let tP = (e) => {
                let { href: t, text: a } = e,
                    l = (0, tg.S)(),
                    r = (0, eX.c)(() => {
                        l({ to: c.AppScreen.Link, deepLink: t });
                    });
                return (0, i.jsx)(th.N, {
                    className: tf().root,
                    href: t,
                    target: '_blank',
                    onClick: r,
                    children: (0, i.jsx)(ex.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', lineClamp: 1, children: a }),
                });
            };
            var tx = a(33580),
                tA = a(15757),
                tT = a(37821),
                tb = a(81877);
            let tk = ['image/png', 'image/jpeg', 'image/jpg'];
            var tC = a(91908),
                tS = a.n(tC);
            let tI = (0, r.PA)((e) => {
                let { className: t, playlist: a } = e,
                    {
                        settings: { isMobile: r },
                        playlist: { isRewind2024Playlist: o },
                        modals: { imageSliderModal: c },
                    } = (0, C.g)(),
                    d = a.coverUri,
                    u = a.canUserChange && !r,
                    { notify: m } = (0, en.l)(),
                    { formatMessage: _ } = (0, n.A)(),
                    y = (0, s.useRef)(null),
                    [g, h] = (0, s.useState)(d || ''),
                    [v, f] = (0, s.useState)(u),
                    [P, x] = (0, s.useState)(new FormData()),
                    A = (0, tx.lU)(d || '', 600, !1),
                    T = (0, tx.lU)(d || '', 300, !1),
                    [b, k] = (0, s.useState)(A),
                    [S, I] = (0, s.useState)(!1),
                    E = !!d,
                    N = (0, s.useMemo)(() => {
                        if (o && a.personalColor) return (0, tT.m)(a.personalColor);
                    }, [o, a.personalColor]);
                (0, s.useEffect)(() => {
                    v !== u && f(u);
                }, [u, v]);
                let L = (0, s.useCallback)(
                        () => m((0, i.jsx)(eo.h, { error: _({ id: 'playlist-errors.failed-to-change-poster' }) }), { containerId: es.u.ERROR }),
                        [m, _],
                    ),
                    j = (0, eX.c)(() => {
                        d && !S && c.openImages({ images: [d] });
                    }),
                    R = (0, eX.c)((e) => {
                        var t;
                        (null == e || e.stopPropagation(), null == y || null == (t = y.current) || t.click());
                    }),
                    D = (0, eX.c)((e) => {
                        (e.stopPropagation(), 'Enter' === e.key && R());
                    }),
                    w = (0, eX.c)((e) => {
                        e.stopPropagation();
                    }),
                    O = (0, eX.c)((e) => {
                        let t,
                            a = e.target,
                            i = (a.files || [])[0] || null;
                        if (((a.value = ''), !i || ((t = i.type), !tk.includes(t)) || !((e) => e > 0 && e <= 2e7)(i.size))) return void L();
                        (g && k(g), f(!1), h(URL.createObjectURL(i)));
                        let l = new FormData();
                        (l.append('image', i), x(l));
                    }),
                    U = (0, s.useCallback)(
                        async (e) => {
                            let t = e.target,
                                i = () => {
                                    (h(b), L(), f(!0));
                                };
                            if ((d && (t.currentSrc === A || t.currentSrc === T)) || !u || b === t.currentSrc) return;
                            if (
                                !((e) => {
                                    if (!e) return;
                                    let t = 2 * e.naturalHeight || e.height,
                                        a = 2 * e.naturalWidth || e.width;
                                    return t < 5e3 && a < 5e3;
                                })(t)
                            )
                                return void i();
                            I(!0);
                            let l = await a.changePlaylistCover(P);
                            (I(!1), l === e2.F.ERROR ? i() : f(!0));
                        },
                        [L, b, a, P, d, u, A, T],
                    ),
                    B = (0, s.useMemo)(() => (g ? _({ id: 'playlist-actions.change-poster' }) : _({ id: 'playlist-actions.add-poster' })), [g, _]);
                return (0, i.jsxs)(tA.t, {
                    radius: 'm',
                    className: (0, l.$)(tS().root, t, { [tS().root_hoverable]: E }),
                    children: [
                        (0, i.jsx)('div', {
                            className: tS().backCoverColor,
                            style: N,
                            children: (0, i.jsx)(ti.t, {
                                onClick: j,
                                'aria-label': _({ id: 'slider.view-cover' }),
                                tabIndex: E ? 0 : -1,
                                disabled: !E,
                                className: tS().coverButton,
                                children: (0, i.jsx)(tb.B, { fit: 'cover', src: g, size: 300, className: tS().coverImage, withAvatarReplace: !0, onLoad: U }),
                            }),
                        }),
                        v &&
                            (0, i.jsx)('div', {
                                className: (0, l.$)(tS().buttonContainer, { [tS().buttonContainer_withCursorPointer]: g }),
                                onClick: E ? j : void 0,
                                children: (0, i.jsxs)('div', {
                                    className: (0, l.$)(tS().fileUploadContainer, { [tS().fileUploadContainer_hovered]: g }),
                                    children: [
                                        (0, i.jsx)(ti.t, {
                                            className: tS().button,
                                            radius: 'xxxl',
                                            size: 'xxs',
                                            color: 'secondary',
                                            withRipple: !1,
                                            onClick: R,
                                            onKeyUp: D,
                                            'aria-label': _({ id: 'playlist-actions.add-poster' }),
                                            'data-test-id': p.e8.pageHeader.PLAYLIST_HEADER_ADD_COVER_BUTTON,
                                            children: B,
                                        }),
                                        (0, i.jsx)('form', {
                                            className: tS().formFile,
                                            encType: 'multipart/form-data',
                                            children: (0, i.jsx)('input', {
                                                ref: y,
                                                type: 'file',
                                                name: 'file',
                                                accept: 'image/jpeg, image/png, image/jpg',
                                                onChange: O,
                                                onClick: w,
                                            }),
                                        }),
                                    ],
                                }),
                            }),
                    ],
                });
            });
            var tE = a(25005),
                tN = a(62115),
                tL = a(11940),
                tj = a(91292),
                tR = a(59378),
                tD = a(25300),
                tw = a.n(tD),
                tO = a(32144),
                tU = a(32947);
            // for PulseSync: BEGIN subscribe to native playlist slot changes
            function usePulseSyncPlaylistSlot(slotName) {
                const [, setRevision] = (0, s.useState)(0);
                (0, s.useEffect)(() => {
                    const refresh = () => setRevision((revision) => revision + 1);
                    const onNativeSlotChange = (event) => {
                        if (event.detail === slotName) refresh();
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    refresh();
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, [slotName]);
            }
            // for PulseSync: END subscribe to native playlist slot changes
            let tB = (0, r.PA)((e) => {
                    // for PulseSync: BEGIN refresh header metadata when native addon slots change
                    usePulseSyncPlaylistSlot('headerInfoItems');
                    // for PulseSync: END refresh header metadata when native addon slots change
                    let { playlist: t, className: a } = e,
                        { formatMessage: l } = (0, n.A)(),
                        r = (0, s.useCallback)(
                            (e, t) => {
                                if (!t.playlistReceiver)
                                    switch (e) {
                                        case tU.r.TODAY:
                                            return l({ id: 'interface-actions.playlist-made-today' }, t);
                                        case tU.r.YESTERDAY:
                                            return l({ id: 'interface-actions.playlist-made-yesterday' }, t);
                                        case tU.r.DATE_WITH_YEAR:
                                            return l({ id: 'interface-actions.playlist-made-date-with-year' }, t);
                                        default:
                                            return l({ id: 'interface-actions.playlist-made-date' }, t);
                                    }
                                switch (e) {
                                    case tU.r.TODAY:
                                        return l({ id: 'interface-actions.playlist-made-for-today' }, t);
                                    case tU.r.YESTERDAY:
                                        return l({ id: 'interface-actions.playlist-made-for-yesterday' }, t);
                                    case tU.r.DATE_WITH_YEAR:
                                        return l({ id: 'interface-actions.playlist-made-for-date-with-year' }, t);
                                    default:
                                        return l({ id: 'interface-actions.playlist-made-for-date' }, t);
                                }
                            },
                            [l],
                        ),
                        o = (0, s.useCallback)(
                            (e, t) => {
                                if (!t.ownerName)
                                    switch (e) {
                                        case tU.r.TODAY:
                                            return l({ id: 'interface-actions.updated-anonymously-playlist-today' }, t);
                                        case tU.r.YESTERDAY:
                                            return l({ id: 'interface-actions.updated-anonymously-playlist-yesterday' }, t);
                                        case tU.r.DATE_WITH_YEAR:
                                            return l({ id: 'interface-actions.updated-anonymously-playlist-date-with-year' }, t);
                                        default:
                                            return l({ id: 'interface-actions.updated-anonymously-playlist-date' }, t);
                                    }
                                switch (e) {
                                    case tU.r.TODAY:
                                        return l({ id: 'interface-actions.updated-playlist-today' }, t);
                                    case tU.r.YESTERDAY:
                                        return l({ id: 'interface-actions.updated-playlist-yesterday' }, t);
                                    case tU.r.DATE_WITH_YEAR:
                                        return l({ id: 'interface-actions.updated-playlist-date-with-year' }, t);
                                    default:
                                        return l({ id: 'interface-actions.updated-playlist-date' }, t);
                                }
                            },
                            [l],
                        ),
                        c = (0, s.useMemo)(() => {
                            var e, a, i, l, s;
                            let n = new Date(t.modified),
                                c = (0, tU.L)(n);
                            return t.madeForUser
                                ? r(c, {
                                      playlistReceiver: (null == t || null == (l = t.madeForUser) || null == (i = l.caseForms) ? void 0 : i.genitive) || '',
                                      updateDate: n,
                                  })
                                : t.isFavouritePlaylist
                                  ? (null == (s = t.owner) ? void 0 : s.name) || ''
                                  : o(c, {
                                        updateDate: new Date(t.modified),
                                        ownerName: (null == (e = t.owner) ? void 0 : e.name) || '',
                                        gender: (null == (a = t.owner) ? void 0 : a.sex) === tO.U.FEMALE ? 'female' : 'male',
                                    });
                        }, [t, r, o]);
                    // for PulseSync: BEGIN render native addon items in playlist header metadata
                    const headerItems = window.pulsesyncApi?.injectNativeSlotItems?.('headerInfoItems', [c], {
                        eventDetail: null,
                        renderItem: ({ key, payload, position, positionIndex }) => {
                            const text = String(payload?.text ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim(),
                                label = String(payload?.label ?? text).trim();
                            if (!text && !icon) return null;
                            return (0, i.jsxs)(
                                ex.t,
                                {
                                    variant: 'span',
                                    type: 'text',
                                    size: 'm',
                                    weight: 'medium',
                                    'aria-label': label || void 0,
                                    'data-pulsesync-addon-header-item': 'meta',
                                    children: [
                                        (position > 0 || positionIndex > 0) && '\u00a0•\u00a0',
                                        icon && (0, i.jsx)(e$.t, { variant: icon, size: 'xxxs' }),
                                        text,
                                    ],
                                },
                                key,
                            );
                        },
                    }) ?? [c];
                    // for PulseSync: END render native addon items in playlist header metadata
                    return (0, i.jsx)(ex.t, {
                        variant: 'span',
                        className: a,
                        type: 'text',
                        size: 'm',
                        weight: 'medium',
                        lineClamp: 1,
                        'data-test-id': p.e8.pageHeader.PLAYLIST_HEADER_UPDATED_TEXT,
                        // for PulseSync: BEGIN inject native addon items into playlist header metadata
                        children: headerItems,
                        // for PulseSync: END inject native addon items into playlist header metadata
                    });
                }),
                tM = (0, r.PA)((e) => {
                    let { playlist: t } = e,
                        { formatMessage: a } = (0, n.A)(),
                        {
                            settings: { isMobile: r },
                        } = (0, C.g)(),
                        { notify: o } = (0, en.l)(),
                        c = t.canUserChange && !r,
                        d = !!t.description,
                        { state: u, toggleTrue: m, toggleFalse: _ } = (0, tE.e)(!1),
                        [y, g] = (0, s.useState)(t.description || ''),
                        h = (0, s.useCallback)(async () => {
                            (_(),
                                (await t.changeDescription(y)) === e2.F.ERROR &&
                                    o((0, i.jsx)(eo.h, { error: a({ id: 'playlist-errors.failed-to-change-description' }) }), { containerId: es.u.ERROR }));
                        }, [a, y, o, t, _]),
                        v = (0, s.useCallback)((e) => {
                            g(e);
                        }, []),
                        f = (0, s.useMemo)(() => (0, tL.r)(t.description, tj.N, { className: tw().descriptionLink }), [t.description]),
                        P = (0, s.useMemo)(
                            () =>
                                t.tagsString
                                    ? (0, i.jsx)(ex.t, {
                                          variant: 'span',
                                          type: 'text',
                                          size: 'm',
                                          weight: 'medium',
                                          children: (0, i.jsx)(eK.A, { id: 'entity-names.tags', values: { tags: t.tagsString } }),
                                      })
                                    : null,
                            [t.tagsString],
                        );
                    return (0, i.jsxs)('div', {
                        className: tw().root,
                        children: [
                            d &&
                                !u &&
                                (0, i.jsxs)(ex.t, {
                                    variant: 'span',
                                    className: tw().description,
                                    type: 'text',
                                    size: 'm',
                                    weight: 'medium',
                                    children: [
                                        f,
                                        c &&
                                            (0, i.jsx)(ti.t, {
                                                variant: 'text',
                                                withRipple: !1,
                                                onClick: m,
                                                className: (0, l.$)(tw().descriptionActionLink, tw().addDescription),
                                                'aria-label': a({ id: 'playlist-actions.change-description' }),
                                                color: 'primary',
                                                'data-test-id': p.e8.pageHeader.PLAYLIST_HEADER_CHANGE_DESCRIPTION_BUTTON,
                                                children: (0, i.jsx)(ex.t, {
                                                    variant: 'span',
                                                    size: 'm',
                                                    type: 'text',
                                                    className: tw().button,
                                                    children: (0, i.jsx)(eK.A, { id: 'playlist-actions.change-description-abbr' }),
                                                }),
                                            }),
                                    ],
                                }),
                            !d &&
                                c &&
                                !u &&
                                (0, i.jsx)(ti.t, {
                                    variant: 'text',
                                    withRipple: !1,
                                    onClick: m,
                                    className: tw().descriptionActionLink,
                                    'aria-label': a({ id: 'playlist-actions.add-description' }),
                                    color: 'primary',
                                    'data-test-id': p.e8.pageHeader.PLAYLIST_HEADER_ADD_DESCRIPTION_BUTTON,
                                    children: (0, i.jsxs)(ex.t, {
                                        variant: 'span',
                                        size: 'm',
                                        type: 'text',
                                        className: tw().button,
                                        children: [(0, i.jsx)(eK.A, { id: 'playlist-actions.add-description' }), '...'],
                                    }),
                                }),
                            c &&
                                u &&
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(tR.A, {
                                            text: t.description,
                                            className: tw().textField,
                                            placeholder: ''.concat(a({ id: 'playlist-actions.add-description' }), '...'),
                                            maxTextLength: tN.i,
                                            onChangeFinish: v,
                                            variant: 'textarea',
                                            withOutline: !0,
                                        }),
                                        (0, i.jsxs)('div', {
                                            className: tw().actionButtons,
                                            children: [
                                                (0, i.jsx)(ti.t, {
                                                    className: tw().saveButton,
                                                    color: 'secondary',
                                                    radius: 'xxxl',
                                                    size: 's',
                                                    'aria-label': a({ id: 'interface-actions.save' }),
                                                    onClick: h,
                                                    withHover: !0,
                                                    children: (0, i.jsx)(eK.A, { id: 'interface-actions.save' }),
                                                }),
                                                (0, i.jsx)(ti.t, {
                                                    variant: 'text',
                                                    withRipple: !1,
                                                    onClick: _,
                                                    className: tw().cancelButton,
                                                    'aria-label': a({ id: 'interface-actions.cancel' }),
                                                    color: 'primary',
                                                    children: (0, i.jsx)(ex.t, {
                                                        variant: 'span',
                                                        size: 'm',
                                                        type: 'text',
                                                        className: tw().button,
                                                        children: (0, i.jsx)(eK.A, { id: 'interface-actions.cancel' }),
                                                    }),
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            (0, i.jsx)(tB, { className: tw().updatedText, playlist: t }),
                            P,
                        ],
                    });
                });
            var tF = a(56446),
                tY = a(19038);
            let tH = (0, r.PA)((e) => {
                let { playlist: t, utmLink: a, className: l, style: r } = e,
                    { trailer: s } = (0, C.g)(),
                    { shouldShowBuySubscriptionModal: n, showBuySubscriptionModal: o } = (0, e0.q)(),
                    d = (0, eZ.P)(),
                    u = (0, tg.S)(),
                    m = (0, eX.c)(() => {
                        if (n) return void o();
                        d() || (s.setUtmLink(a), s.openPlaylistTrailer(t.id), u({ to: c.AppScreen.TrailerScreen }));
                    });
                return (0, i.jsx)(tY.L, {
                    children: (0, i.jsx)(tF.k, {
                        size: 's',
                        radius: 'xxxl',
                        iconSize: 'xxs',
                        className: l,
                        onClick: m,
                        disabled: !t.isAvailable,
                        style: r,
                        children: (0, i.jsx)(eK.A, { id: 'entity-names.trailer' }),
                    }),
                });
            });
            var tz = a(43856),
                tW = a.n(tz);
            // for PulseSync: BEGIN native pulseSyncImportModalStyles helper
            const pulseSyncImportModalStyles = {
                root: 'EditContentModal_root__spGT4',
                header: 'EditContentModal_header__F6BJQ',
                title: 'EditContentModal_title__OFu19',
                content: 'EditContentModal_content__6yEGM',
                field: 'EditContentModal_field__rexIL',
                label: 'EditContentModal_label__Cf3Kp',
                input: 'EditContentModal_input__8O8GH',
                input_error: 'EditContentModal_input_error__fxTOr',
                buttons: 'EditContentModal_buttons__bHzfS',
                button: 'EditContentModal_button__usS1Z',
            };
            // for PulseSync: END native pulseSyncImportModalStyles helper
            // for PulseSync: BEGIN playlist link import dialog
            let tK = (0, r.PA)((e) => {
                // for PulseSync: BEGIN playlist link validation and import state
                const { playlist: target } = e,
                    {
                        ugcUploadCenter,
                        playlist,
                        fullscreenPlayer,
                        settings: { isMobile },
                    } = (0, C.g)(),
                    { notify } = (0, en.l)(),
                    { formatMessage } = (0, n.A)(),
                    [open, setOpen] = (0, s.useState)(!1),
                    [link, setLink] = (0, s.useState)(''),
                    [preview, setPreview] = (0, s.useState)(null),
                    [busy, setBusy] = (0, s.useState)(!1),
                    fileInput = (0, s.useRef)(null),
                    previewRevision = (0, s.useRef)(0),
                    previewTimer = (0, s.useRef)(null),
                    activeImport = (0, s.useRef)(null),
                    url = link.trim(),
                    playlistKind = target.kind,
                    playlistUid = String(target.uid),
                    isCurrentPlaylist = () => playlist.meta?.kind === playlistKind && String(playlist.meta?.uid) === playlistUid,
                    canImport = () => !activeImport.current && isCurrentPlaylist() && target.canUserChange && ugcUploadCenter.isAvailable;
                let hostname = '';
                if (/^https?:\/\//i.test(url)) {
                    try {
                        hostname = new URL(url).hostname.toLowerCase();
                    } catch {}
                }
                const invalid = !!url && !hostname,
                    isYouTube = hostname === 'youtu.be' || hostname === 'youtube.com' || hostname.endsWith('.youtube.com'),
                    ready = !invalid && preview?.status === 'ready' && preview.url === url;
                // for PulseSync: END playlist link validation and import state
                // for PulseSync: BEGIN open and reset the playlist link import dialog
                const clearPreview = (0, s.useCallback)(() => {
                        previewRevision.current += 1;
                        clearTimeout(previewTimer.current);
                        previewTimer.current = null;
                    }, []),
                    clearPending = (0, s.useCallback)(() => {
                        clearPreview();
                        const attempt = activeImport.current;
                        activeImport.current = null;
                        attempt?.unsubscribe?.();
                    }, [clearPreview]),
                    closeDialog = (0, s.useCallback)(() => {
                        clearPending();
                        setOpen(!1);
                        setLink('');
                        setPreview(null);
                        setBusy(!1);
                    }, [clearPending]);
                (0, s.useLayoutEffect)(() => {
                    closeDialog();
                    return clearPending;
                }, [playlistKind, playlistUid, closeDialog, clearPending]);
                // for PulseSync: END open and reset the playlist link import dialog
                // for PulseSync: BEGIN upload selected files and start playlist link import with error reporting
                const selectFiles = (0, eX.c)((event) => {
                        const files = [...(event.target.files ?? [])];
                        event.target.value = '';
                        if (!files.length || !canImport()) return;
                        ugcUploadCenter.appendFiles(files, target);
                        closeDialog();
                    }),
                    reportError = (error) =>
                        notify((0, i.jsx)(eo.h, { error }), {
                            containerId: fullscreenPlayer.isOpened ? es.u.FULLSCREEN_ERROR : es.u.ERROR,
                        }),
                    // for PulseSync: BEGIN observe main-process uploads and refresh the target playlist
                    importLink = (0, eX.c)(async () => {
                        if (!ready || !canImport()) return;
                        const importer = window.playlistLinkImporter,
                            attempt = { importID: `playlist-link-import|${Date.now()}|${Math.random().toString(36).slice(2)}`, unsubscribe: null };
                        activeImport.current = attempt;
                        setBusy(!0);
                        try {
                            if (!importer?.importTrack || !importer.onProgress) throw new Error('Импорт по ссылке недоступен');
                            attempt.unsubscribe = importer.onProgress((progress) => {
                                if (
                                    activeImport.current !== attempt ||
                                    progress?.importID !== attempt.importID ||
                                    progress.playlistKind !== playlistKind ||
                                    String(progress.uid) !== playlistUid ||
                                    !isCurrentPlaylist()
                                )
                                    return;
                                if (progress.status === 'ready' && progress.trackId) {
                                    playlist.refreshImportedTrack(progress.trackId, progress.uploadTrackId);
                                } else if (['processing', 'unconfirmed'].includes(progress.status)) {
                                    playlist.refreshTracks();
                                }
                            });
                            const result = await importer.importTrack(url, attempt.importID, playlistKind, playlistUid);
                            if (activeImport.current !== attempt || result?.importID !== attempt.importID || !isCurrentPlaylist()) return;
                            playlist.refreshTracks();
                            const importedCount = Math.max(0, Number(result.importedCount) || 0),
                                failedCount = Math.max(0, Number(result.failedCount) || 0),
                                unconfirmedCount = Math.max(0, Number(result.unconfirmedCount) || 0);
                            if (failedCount > 0 || unconfirmedCount > 0) {
                                const errors = Array.isArray(result.errors) ? result.errors.filter(Boolean) : [],
                                    details = errors.slice(0, 3).map((error, index) => `${index + 1}. ${error}`);
                                if (failedCount > details.length) details.push(`Еще пропущено: ${failedCount - details.length}`);
                                const messages = [];
                                if (failedCount > 0) messages.push(`Не удалось импортировать ${failedCount} трек(ов)`, ...details);
                                if (unconfirmedCount > 0) {
                                    messages.push(
                                        `Не удалось подтвердить загрузку ${unconfirmedCount} трек(ов). Проверьте плейлист: повторная отправка не выполнялась, чтобы не создавать дубликаты.`,
                                    );
                                }
                                reportError(messages.join('\n'));
                            }
                            if (importedCount > 0 || unconfirmedCount > 0) closeDialog();
                        } catch (error) {
                            if (activeImport.current === attempt && isCurrentPlaylist()) {
                                reportError(error instanceof Error ? error.message : 'Не удалось импортировать треки по ссылке');
                            }
                        } finally {
                            if (activeImport.current === attempt) {
                                clearPending();
                                setBusy(!1);
                            }
                        }
                    });
                // for PulseSync: END observe main-process uploads and refresh the target playlist
                // for PulseSync: END upload selected files and start playlist link import with error reporting
                // for PulseSync: BEGIN prefetch playlist link metadata
                (0, s.useEffect)(() => {
                    if (!open || !url || invalid) {
                        setPreview(null);
                        return;
                    }
                    const importer = window.playlistLinkImporter;
                    if (!importer?.prefetchTrack) {
                        setPreview({ status: 'error', message: 'Проверка ссылки недоступна' });
                        return;
                    }
                    const revision = ++previewRevision.current;
                    setPreview({ status: 'loading', message: 'Проверка ссылки...' });
                    previewTimer.current = setTimeout(async () => {
                        try {
                            const result = await importer.prefetchTrack(url);
                            if (previewRevision.current !== revision) return;
                            if (!result?.isAvailable) {
                                setPreview({ status: 'error', message: result?.message || 'Загрузка по этой ссылке недоступна' });
                                return;
                            }
                            const trackCount = Math.max(1, Number(result.trackCount) || 1),
                                artist = typeof result.artist === 'string' ? result.artist.trim() : '',
                                title = typeof result.title === 'string' ? result.title.trim() : '',
                                track = artist && title ? `Будет загружен трек ${artist} - ${title}` : '',
                                playlistMessage = track ? `${trackCount} треков | ${track}` : `Будет загружено треков: ${trackCount}`,
                                message = result.isPlaylist ? playlistMessage : track || 'Будет загружен 1 трек';
                            setPreview({ status: 'ready', url, trackCount, message });
                        } catch (error) {
                            if (previewRevision.current === revision) {
                                setPreview({ status: 'error', message: error instanceof Error ? error.message : 'Не удалось проверить ссылку' });
                            }
                        } finally {
                            if (previewRevision.current === revision) previewTimer.current = null;
                        }
                    }, 400);
                    return clearPreview;
                }, [open, url, invalid, clearPreview]);
                // for PulseSync: END prefetch playlist link metadata
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        // for PulseSync: BEGIN render the playlist link import dialog trigger
                        (0, i.jsx)(ti.t, {
                            size: 's',
                            radius: 'xxxl',
                            'aria-label': formatMessage({
                                id: 'ugc.upload-track',
                            }),
                            className: tW().button,
                            // for PulseSync: BEGIN open the import dialog from the playlist upload button
                            onClick: () => setOpen(!0),
                            'data-test-id': p.e8.pageHeader.PLAYLIST_HEADER_UPLOAD_UGC_BUTTON,
                            children: formatMessage({
                                id: 'ugc.upload-track',
                            }),
                            // for PulseSync: END open the import dialog from the playlist upload button
                        }),
                        // for PulseSync: END render the playlist link import dialog trigger
                        // for PulseSync: BEGIN file-upload form inside the playlist link import dialog
                        (0, i.jsx)('form', {
                            className: tW().form,
                            encType: 'multipart/form-data',
                            children: (0, i.jsx)('input', {
                                ref: fileInput,
                                type: 'file',
                                accept: 'audio/*',
                                onChange: selectFiles,
                                multiple: !0,
                            }),
                        }),
                        // for PulseSync: END file-upload form inside the playlist link import dialog
                        // for PulseSync: BEGIN native playlist link import dialog, fields and status display
                        open
                            ? (0, i.jsx)('div', {
                                  role: 'presentation',
                                  style: {
                                      position: 'fixed',
                                      inset: 0,
                                      zIndex: 1e3,
                                      display: 'flex',
                                      alignItems: isMobile ? 'flex-end' : 'center',
                                      justifyContent: 'center',
                                      padding: isMobile ? 0 : 'var(--ym-spacer-size-l)',
                                      background: 'rgba(0, 0, 0, 0.72)',
                                  },
                                  children: (0, i.jsxs)('div', {
                                      role: 'dialog',
                                      'aria-modal': !0,
                                      'aria-label': 'Импорт треков',
                                      'data-test-id': p.e8.ugc.UGC_EDIT_MODAL,
                                      className: pulseSyncImportModalStyles.root,
                                      style: {
                                          position: 'relative',
                                          inset: 'auto',
                                          width: '100%',
                                          maxWidth: isMobile ? '100%' : '26.875rem',
                                          maxHeight: isMobile ? '100%' : 'calc(100% - var(--ym-spacer-size-l) * 2)',
                                          overflowY: 'auto',
                                          borderRadius: isMobile ? 'var(--ym-radius-size-l) var(--ym-radius-size-l) 0 0' : 'var(--ym-radius-size-l)',
                                          boxShadow: '0 1rem 4rem rgba(0, 0, 0, 0.45)',
                                      },
                                      children: [
                                          (0, i.jsxs)('div', {
                                              className: pulseSyncImportModalStyles.header,
                                              children: [
                                                  (0, i.jsx)(aN.t, {
                                                      variant: 'h4',
                                                      size: 'm',
                                                      weight: 'bold',
                                                      className: pulseSyncImportModalStyles.title,
                                                      children: 'Импорт треков',
                                                  }),
                                                  (0, i.jsx)(ti.t, {
                                                      radius: 'round',
                                                      color: 'secondary',
                                                      size: 'xxs',
                                                      icon: (0, i.jsx)(e$.t, {
                                                          variant: 'close',
                                                          size: 'xxs',
                                                      }),
                                                      onClick: closeDialog,
                                                      disabled: busy,
                                                      'aria-label': formatMessage({
                                                          id: 'ugc.close-edit-popup',
                                                      }),
                                                      'data-test-id': p.e8.ugc.UGC_EDIT_MODAL_CLOSE_BUTTON,
                                                  }),
                                              ],
                                          }),
                                          (0, i.jsxs)('div', {
                                              className: pulseSyncImportModalStyles.content,
                                              children: [
                                                  (0, i.jsxs)('div', {
                                                      className: pulseSyncImportModalStyles.field,
                                                      style: {
                                                          display: 'flex',
                                                          alignItems: 'center',
                                                          justifyContent: 'space-between',
                                                          gap: 'var(--ym-spacer-size-m)',
                                                          flexWrap: 'wrap',
                                                      },
                                                      children: [
                                                          (0, i.jsx)(ex.t, {
                                                              variant: 'div',
                                                              size: 'm',
                                                              className: pulseSyncImportModalStyles.label,
                                                              style: {
                                                                  marginBlockEnd: 0,
                                                              },
                                                              children: 'Локальные треки',
                                                          }),
                                                          (0, i.jsx)(ti.t, {
                                                              radius: 'xxxl',
                                                              color: 'secondary',
                                                              size: isMobile ? 'l' : 'm',
                                                              className: pulseSyncImportModalStyles.button,
                                                              onClick: () => fileInput.current?.click(),
                                                              disabled: busy,
                                                              children: 'Выбрать файлы',
                                                          }),
                                                      ],
                                                  }),
                                                  (0, i.jsxs)('div', {
                                                      className: pulseSyncImportModalStyles.field,
                                                      style: {
                                                          display: 'flex',
                                                          alignItems: 'center',
                                                          gap: 'var(--ym-spacer-size-s)',
                                                      },
                                                      children: [
                                                          (0, i.jsx)('div', {
                                                              style: {
                                                                  flex: 1,
                                                                  height: '1px',
                                                                  background: 'var(--ym-controls-color-secondary-default-enabled)',
                                                              },
                                                          }),
                                                          (0, i.jsx)(ex.t, {
                                                              variant: 'div',
                                                              size: 's',
                                                              style: {
                                                                  color: 'var(--ym-controls-color-secondary-text-enabled)',
                                                                  whiteSpace: 'nowrap',
                                                              },
                                                              children: 'или',
                                                          }),
                                                          (0, i.jsx)('div', {
                                                              style: {
                                                                  flex: 1,
                                                                  height: '1px',
                                                                  background: 'var(--ym-controls-color-secondary-default-enabled)',
                                                              },
                                                          }),
                                                      ],
                                                  }),
                                                  (0, i.jsxs)('div', {
                                                      className: pulseSyncImportModalStyles.field,
                                                      children: [
                                                          (0, i.jsx)(ex.t, {
                                                              variant: 'div',
                                                              size: 'm',
                                                              className: pulseSyncImportModalStyles.label,
                                                              children: 'Ссылка',
                                                          }),
                                                          (0, i.jsx)('input', {
                                                              value: link,
                                                              type: 'url',
                                                              'aria-label': 'Ссылка',
                                                              inputMode: 'url',
                                                              autoCapitalize: 'none',
                                                              autoCorrect: 'off',
                                                              spellCheck: !1,
                                                              disabled: busy,
                                                              'aria-invalid': invalid || preview?.status === 'error',
                                                              className:
                                                                  invalid || preview?.status === 'error'
                                                                      ? ''.concat(pulseSyncImportModalStyles.input, ' ').concat(pulseSyncImportModalStyles.input_error)
                                                                      : pulseSyncImportModalStyles.input,
                                                              style: {
                                                                  boxSizing: 'border-box',
                                                                  width: '100%',
                                                                  minHeight: '2.75rem',
                                                                  padding: '0 var(--ym-spacer-size-m)',
                                                                  border: 0,
                                                                  outline: 0,
                                                                  color: 'var(--ym-controls-color-primary-text-enabled)',
                                                                  font: 'inherit',
                                                              },
                                                              placeholder: 'https://...',
                                                              onChange: (event) => setLink(event.target.value),
                                                              minLength: 1,
                                                              maxLength: 2048,
                                                          }),
                                                          url && (invalid || preview) &&
                                                              (0, i.jsx)(ex.t, {
                                                                  variant: 'div',
                                                                  size: 's',
                                                                  style: {
                                                                      color:
                                                                          invalid || preview?.status === 'error'
                                                                              ? 'var(--ym-message-color-error-text-enabled)'
                                                                              : 'var(--ym-controls-color-primary-text-enabled)',
                                                                      marginBlockStart: 'var(--ym-spacer-size-xs)',
                                                                  },
                                                                  children: invalid ? 'Введите корректную http(s) ссылку' : preview.message,
                                                              }),
                                                      ],
                                                  }),
                                                  // for PulseSync: BEGIN YouTube import hint and playlist link import dialog actions
                                                  isYouTube &&
                                                      (0, i.jsx)(ex.t, {
                                                          variant: 'div',
                                                          size: 's',
                                                          style: {
                                                              color: 'var(--ym-controls-color-secondary-text-enabled)',
                                                              marginBlockStart: 'calc(var(--ym-spacer-size-s) * -1)',
                                                              marginBlockEnd: 'var(--ym-spacer-size-m)',
                                                          },
                                                          children: 'Не забудьте добавить в proxy/VPN процесс yt-dlp.exe',
                                                      }),
                                                  (0, i.jsxs)('div', {
                                                      className: pulseSyncImportModalStyles.buttons,
                                                      children: [
                                                          (0, i.jsx)(ti.t, {
                                                              radius: 'xxxl',
                                                              color: 'secondary',
                                                              size: isMobile ? 'l' : 'm',
                                                              className: pulseSyncImportModalStyles.button,
                                                              onClick: closeDialog,
                                                              disabled: busy,
                                                              children: (0, i.jsx)(eK.A, {
                                                                  id: 'interface-actions.cancel',
                                                              }),
                                                          }),
                                                          (0, i.jsx)(ti.t, {
                                                              radius: 'xxxl',
                                                              color: 'primary',
                                                              size: isMobile ? 'l' : 'm',
                                                              className: pulseSyncImportModalStyles.button,
                                                              onClick: importLink,
                                                              disabled: !ready || busy,
                                                              children: busy ? 'Импортируем...' : 'Импортировать по ссылке',
                                                          }),
                                                      ],
                                                  }),
                                                  // for PulseSync: END YouTube import hint and playlist link import dialog actions
                                              ],
                                          }),
                                      ],
                                  }),
                              })
                            : null,
                        // for PulseSync: END native playlist link import dialog, fields and status display
                    ],
                });
            });
            // for PulseSync: END playlist link import dialog
            var tV = a(40700),
                tG = a(98158),
                tX = a(48749),
                t$ = a(22505),
                tq = a(92998),
                tQ = a(31059),
                tJ = a.n(tQ),
                tZ = a(56949),
                t0 = a(1952),
                t1 = a(59304),
                t8 = a(81261),
                t4 = a.n(t8);
            let t2 = () =>
                (0, i.jsx)(t1.$, {
                    message: (0, i.jsx)(ex.t, {
                        className: t4().message,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        children: (0, i.jsx)(eK.A, { id: 'playlist-errors.failed-add-tracks-to-playlist' }),
                    }),
                });
            var t5 = a(3895),
                t3 = a.n(t5);
            let t9 = (0, r.PA)((e) => {
                    let { playlistTitle: t = '', playlistUrl: a, closeToast: l } = e,
                        { fullscreenPlayer: r } = (0, C.g)(),
                        n = (0, eX.c)(() => {
                            r.isOpened && r.close();
                        }),
                        o = (0, s.useMemo)(
                            () =>
                                (0, i.jsx)(ex.t, {
                                    className: t3().message,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    lineClamp: 1,
                                    children: (0, i.jsx)(eK.A, {
                                        id: 'notifications-info.added-tracks-to-playlist',
                                        values: {
                                            playlistName: (0, i.jsx)(tj.N, {
                                                className: t3().link,
                                                href: a,
                                                onClick: n,
                                                children: (0, i.jsxs)(ex.t, {
                                                    className: t3().playlistTitle,
                                                    variant: 'div',
                                                    type: 'controls',
                                                    size: 'm',
                                                    lineClamp: 1,
                                                    children: ['\xa0', t, '\xa0'],
                                                }),
                                            }),
                                        },
                                    }),
                                }),
                            [n, t, a],
                        );
                    return (0, i.jsx)(t1.$, { closeToast: l, message: o });
                }),
                t6 = () =>
                    (0, i.jsx)(t1.$, {
                        message: (0, i.jsx)(ex.t, {
                            className: t3().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, i.jsx)(eK.A, { id: 'notifications-info.already-added-tracks' }),
                        }),
                    }),
                t7 = (0, r.PA)((e) => {
                    let { playlistItem: t } = e,
                        {
                            contextMenuAddTracksToPlaylist: { fetchPlaylistTrackIds: a, isTracksLoading: l },
                            fullscreenPlayer: r,
                            playlist: { itemsForCopy: s },
                        } = (0, C.g)(),
                        { notify: n } = (0, en.l)(),
                        o = (0, eX.c)(async () => {
                            if (0 === s.length || l) return;
                            let e = { containerId: r.isOpened ? es.u.FULLSCREEN_INFO : es.u.INFO },
                                o = await a(t.kind);
                            if (null === o) return void n((0, i.jsx)(t2, {}), e);
                            let c = new Set(o),
                                d = s.filter((e) => !c.has(e.id));
                            return d.length
                                ? (await t.changePlaylist((0, el.M)({ operation: er.y.INSERT, position: 0, tracks: d }))) === ei.Y.OK
                                    ? void n((0, i.jsx)(t9, { playlistTitle: t.title, playlistUrl: t.url }), e)
                                    : void n((0, i.jsx)(t2, {}), e)
                                : void n((0, i.jsx)(t6, {}), e);
                        });
                    return (0, i.jsx)(tl.Dr, {
                        isBlock: !0,
                        onClick: o,
                        icon: (0, i.jsx)(e$.t, { variant: 'add', size: 'xxs', className: tJ().playlistItemIcon }),
                        className: tJ().playlistItem,
                        'data-test-id': p.OA.playlist.CONTEXT_MENU_ADD_TO_PLAYLIST_ITEM,
                        children: (0, i.jsx)(ex.t, { variant: 'div', size: 'm', lineClamp: 1, children: t.title }),
                    });
                }),
                ae = (0, r.PA)((e) => {
                    let { searchQuery: t, sourcePlaylistUuid: a } = e,
                        {
                            contextMenuAddTracksToPlaylist: { isPlaylistsLoading: l, getFilteredPlaylists: r },
                        } = (0, C.g)(),
                        n = (0, s.useRef)(null),
                        o = r(t, a),
                        c = (0, tZ.Te)({
                            count: o.length,
                            getScrollElement: () => n.current,
                            estimateSize: () => 36,
                            getItemKey: (e) => {
                                var t, a;
                                return null != (a = null == (t = o[e]) ? void 0 : t.uuid) ? a : e;
                            },
                            overscan: 2,
                        }),
                        d = c.getVirtualItems().flatMap((e) => {
                            let t = o[e.index];
                            return t ? [{ virtualItem: e, playlist: t }] : [];
                        });
                    return ((0, s.useEffect)(() => {
                        c.scrollToOffset(0);
                    }, [t, c]),
                    l)
                        ? (0, i.jsx)('div', {
                              className: tJ().playlistList,
                              'data-test-id': p.OA.playlist.CONTEXT_MENU_ADD_TO_PLAYLIST_LIST,
                              children: Array.from({ length: 10 }, (e, t) =>
                                  (0, i.jsx)(tl.Dr, { children: (0, i.jsx)(t0.W, { isActive: !0, className: tJ().playlistItemShimmer }) }, t),
                              ),
                          })
                        : o.length
                          ? (0, i.jsx)('div', {
                                ref: n,
                                className: tJ().playlistList,
                                'data-test-id': p.OA.playlist.CONTEXT_MENU_ADD_TO_PLAYLIST_LIST,
                                children: (0, i.jsx)('div', {
                                    className: tJ().virtualPlaylistList,
                                    style: { height: c.getTotalSize() },
                                    children: d.map((e) => {
                                        let { virtualItem: t, playlist: a } = e;
                                        return (0, i.jsx)(
                                            'div',
                                            {
                                                ref: c.measureElement,
                                                className: tJ().virtualPlaylistItem,
                                                'data-index': t.index,
                                                style: { transform: 'translate3d(0, '.concat(t.start, 'px, 0)') },
                                                children: (0, i.jsx)(t7, { playlistItem: a }),
                                            },
                                            t.key,
                                        );
                                    }),
                                }),
                            })
                          : (0, i.jsx)('div', {
                                className: tJ().emptyState,
                                'data-test-id': p.OA.playlist.CONTEXT_MENU_ADD_TO_PLAYLIST_EMPTY_STATE,
                                children: (0, i.jsx)(eK.A, { id: 'search-results.not-found-title' }),
                            });
                }),
                at = (0, r.PA)((e) => {
                    let { disabled: t, className: a, sourcePlaylistUuid: l } = e,
                        {
                            contextMenuAddTracksToPlaylist: { loadPlaylistsWithoutTracks: r },
                            settings: { isMobile: c },
                            user: d,
                            playlist: { items: u },
                        } = (0, C.g)(),
                        { formatMessage: m } = (0, n.A)(),
                        _ = (() => {
                            let { createPlaylist: e, fullscreenPlayer: t, playlist: a } = (0, C.g)(),
                                { notify: l } = (0, en.l)(),
                                r = (0, o.useRouter)(),
                                { formatMessage: s } = (0, n.A)();
                            return (0, eX.c)(async () => {
                                let n = a.itemsForCopy;
                                if (!(null == n ? void 0 : n.length)) return;
                                let o = { containerId: t.isOpened ? es.u.FULLSCREEN_INFO : es.u.INFO };
                                await e.create({ title: s({ id: 'entity-names.new-playlist' }), visibility: L.L.PUBLIC });
                                let c = e.meta;
                                if (!(null == c ? void 0 : c.uuid)) {
                                    (l((0, i.jsx)(t2, {}), o), e.reset());
                                    return;
                                }
                                if ((await c.changePlaylist((0, el.M)({ operation: er.y.INSERT, position: 0, tracks: n }))) === ei.Y.OK) {
                                    let { href: a } = (0, K.u)('/playlists/:playlistUuid', { params: { playlistUuid: c.uuid } });
                                    (e.reset(), t.isOpened && t.close(), r.push(a));
                                    return;
                                }
                                (e.reset(), l((0, i.jsx)(t2, {}), o));
                            });
                        })(),
                        y = t || !d.isAuthorized || !u.length,
                        g = (0, eX.c)(() => {
                            r();
                        }),
                        h = (0, s.useCallback)((e) => (0, i.jsx)(ae, { searchQuery: e, sourcePlaylistUuid: l }), [l]);
                    return (0, i.jsx)(tq.a, {
                        isMobile: c,
                        className: a,
                        listClassName: tJ().menuContent,
                        label: m({ id: 'interface-actions.add-tracks-to-playlist' }),
                        disabled: y,
                        onShow: g,
                        onCreatePlaylist: _,
                        renderPlaylists: h,
                        searchInputDataTestId: p.OA.playlist.CONTEXT_MENU_ADD_TO_PLAYLIST_SEARCH_INPUT,
                        resetSearchButtonDataTestId: p.OA.playlist.CONTEXT_MENU_ADD_TO_PLAYLIST_SEARCH_RESET_BUTTON,
                        createPlaylistButtonDataTestId: p.OA.playlist.CONTEXT_MENU_ADD_TO_PLAYLIST_CREATE_BUTTON,
                        containerDataTestId: p.OA.playlist.CONTEXT_MENU_ADD_TO_PLAYLIST,
                        'data-test-id': p.OA.playlist.CONTEXT_MENU_ADD_TO_PLAYLIST_BUTTON,
                    });
                });
            var aa = a(3583),
                ai = a(68567),
                al = a.n(ai);
            let ar = (0, r.PA)((e) => {
                let { className: t, playlist: a } = e,
                    { notify: r } = (0, en.l)(),
                    { formatMessage: o } = (0, n.A)(),
                    c = (0, s.useCallback)(async () => {
                        (await a.toggleVisibility()) === e2.F.ERROR &&
                            r((0, i.jsx)(eo.h, { error: o({ id: 'playlist-errors.failed-to-change-privacy-settings' }) }), { containerId: es.u.ERROR });
                    }, [o, r, a]);
                return (0, i.jsxs)(tl.Dr, {
                    className: (0, l.$)(al().root, t),
                    onClick: c,
                    icon: (0, i.jsx)(e$.t, { variant: 'eye_crossed', size: 'xxs' }),
                    'data-test-id': p.S7.CONTEXT_MENU_PLAYLIST_PRIVACY_BUTTON,
                    role: 'menuitemcheckbox',
                    'aria-checked': !a.isPublic,
                    isSubMenu: !0,
                    isBlock: !0,
                    children: [
                        (0, i.jsx)('span', { className: al().caption, children: (0, i.jsx)(eK.A, { id: 'playlist-actions.privacy' }) }),
                        (0, i.jsx)(aa.l, { isChecked: !a.isPublic, 'aria-label': o({ id: 'playlist-actions.privacy-label' }), tabIndex: -1 }),
                    ],
                });
            });
            var as = a(79546),
                an = a(4370),
                ao = a(95210),
                ac = a(47964),
                ad = a(9630),
                au = a(2520),
                am = a(46936),
                ap = a(98953),
                a_ = a(18130),
                ay = a(15077),
                ag = a(93091),
                ah = a(27817),
                av = a(74064),
                af = a(15425);
            let aP = (0, r.PA)((e) => {
                let { playlist: t } = e,
                    { trailer: a } = (0, C.g)(),
                    { shouldShowBuySubscriptionModal: l, showBuySubscriptionModal: r } = (0, e0.q)(),
                    s = (0, eZ.P)(),
                    n = (0, tg.S)(),
                    { utmLink: o } = (0, e_.f)({ pageId: A.b.PLAYLIST, blockId: ep.U.PLAYLIST, contextType: eu.K.Playlist, contextId: t.uuid, pageEntityId: t.uuid }),
                    d = (0, eX.c)(() => {
                        if (l) return void r();
                        s() || (a.setUtmLink(o), a.openPlaylistTrailer(t.id), n({ to: c.AppScreen.TrailerScreen }));
                    });
                return (0, i.jsx)(af.N, { onClick: d });
            });
            var ax = a(52104),
                aA = a(32721),
                aT = a(81066);
            let ab = (0, r.PA)((e) => {
                    let { disabled: t, isPlaying: a, onTogglePlay: l } = e,
                        { user: r } = (0, C.g)(),
                        { shouldShowBuySubscriptionModal: s, showBuySubscriptionModal: n } = (0, e0.q)(),
                        o = (0, eZ.P)(),
                        c = (0, ax.g)(),
                        d = (0, eX.c)(() => {
                            if (s && r.isAuthorized) return void n();
                            !o() && (a || (l(), c()));
                        });
                    return (0, i.jsx)(aT.C, { disabled: t, onClick: d, variant: aA.I.PLAYLIST });
                }),
                ak = (0, r.PA)((e) => {
                    // for PulseSync: BEGIN refresh the playlist menu when native addon slots change
                    usePulseSyncPlaylistSlot('playlistContextMenu');
                    // for PulseSync: END refresh the playlist menu when native addon slots change
                    var t, a, l;
                    let { playlist: r, onOpenChange: s, open: d, wrapperClassName: u, ...m } = e,
                        {
                            settings: { isMobile: _ },
                            playlist: {
                                filters: { activeFilter: y },
                                items: g,
                                // for PulseSync: BEGIN access playlist track IDs for download-to-file actions
                                trackIds: playlistTrackIds,
                                // for PulseSync: END access playlist track IDs for download-to-file actions
                            },
                            user: h,
                            experiments: v,
                            sonataState: { entityMeta: f },
                        } = (0, C.g)(),
                        P = (0, ad.e)(),
                        x = (0, eQ.K)(r),
                        T = v.checkExperiment(eA.z.WebEditorsFeatures, 'on'),
                        b = (0, eJ.A)(r),
                        k = ''.concat(ep.U.PLAYLIST, '-').concat(r.uid, '_').concat(r.kind),
                        S = r.canUserChange,
                        I = r.isOwnFavouritePlaylist && v.checkExperiment(eA.z.WebNextToggleFavouritePlaylistVisibility, 'on'),
                        E = (0, tV.S)(null == P ? void 0 : P.state.currentContext.value),
                        N = f && !E,
                        L = !v.checkExperiment(eA.z.WebNextProductWithoutRecommendation, 'on'),
                        j = (0, au.i)({ playlistId: r.id, filter: y }),
                        R = (0, eX.c)((e) =>
                            e.data
                                ? !e.data.isRemoved && e.data.isAvailable
                                    ? e.data.entityId
                                    : void 0
                                : null !== e.albumId
                                  ? ''.concat(e.id, ':').concat(e.albumId)
                                  : String(e.id),
                        ),
                        D = (0, tG.m)(g, as.N.NEXT, j, { entityVariant: ay.c.PLAYLIST, entityTitle: r.title, coverUri: r.coverUri }, R),
                        w = (0, tG.m)(g, as.N.LAST, j, { entityVariant: ay.c.PLAYLIST, entityTitle: r.title, coverUri: r.coverUri }, R),
                        { notify: O } = (0, en.l)(),
                        { formatMessage: U } = (0, n.A)(),
                        B = (0, o.useRouter)(),
                        { shareLink: M, pathname: F } = (0, a_.b)('/playlists/:playlistUuid', { params: { playlistUuid: r.uuid } }),
                        Y = (0, tX.A)({ entityVariant: am.D.PLAYLIST, urlParams: { id: r.uid, kind: r.kind } }),
                        { isPlaying: H, togglePlay: z } = (0, ac.B)({
                            seeds: null != (l = r.seeds) ? l : [],
                            pageIdForFrom: A.b.RADIO,
                            blockIdForFrom: k,
                            parentContextId: r.uuid,
                        }),
                        W = (0, eX.c)(async () => {
                            if ((await r.deletePlaylist()) === e2.F.ERROR)
                                return void O((0, i.jsx)(eo.h, { error: U({ id: 'playlist-errors.failed-to-remove-playlist' }) }), { containerId: es.u.ERROR });
                            B.push(an.Z.collection.href);
                        });
                    (0, ao.N)(d);
                    let K = (r.isPublic || r.isFavouritePlaylist) && r.isAvailable,
                        V = {
                            variant: ap.Y.PLAYLIST,
                            id: r.kind,
                            title: r.title,
                            path: F,
                            playlistOwnerName: null == (t = r.owner) ? void 0 : t.name,
                            playlistOwnerUid: r.uid,
                        };
                    // for PulseSync: BEGIN playlist context and native addon menu item rendering
                    const injectPlaylistMenuItems = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('playlistContextMenu', items, {
                            eventDetail: {
                                id: String(r.kind ?? r.id),
                                uuid: String(r.uuid ?? ''),
                                url: F,
                                ...(r.title ? { title: String(r.title) } : {}),
                            },
                            renderItem: ({ key, payload, activate }) => {
                                const label = String(payload?.label ?? '').trim(),
                                    icon = String(payload?.icon ?? '').trim();
                                if (!label || !icon) return null;
                                return (0, i.jsx)(
                                    tl.Dr,
                                    {
                                        icon: (0, i.jsx)(e$.t, { variant: icon, size: 'xxs' }),
                                        onClick: () => {
                                            activate();
                                            s(!1);
                                        },
                                        children: label,
                                        'data-pulsesync-addon-menu-item': '',
                                    },
                                    key,
                                );
                            },
                        }) ?? items;
                    // for PulseSync: END playlist context and native addon menu item rendering
                    return (0, i.jsxs)(tl.W1, {
                        isMobile: _,
                        offsetOptions: 10,
                        open: d,
                        onOpenChange: s,
                        ariaLabel: U({ id: 'interface-actions.context-menu' }),
                        wrapperClassName: u,
                        ...m,
                        containerDataTestId: p.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                        // for PulseSync: BEGIN inject native addon items into the playlist context menu
                        children: injectPlaylistMenuItems([
                            T && (0, i.jsx)(t$.d, { entityVariant: am.D.PLAYLIST, adminUrl: r.isFavouritePlaylist ? void 0 : Y, withPlaylistPageFeatures: !0 }),
                            (0, i.jsx)(at, { sourcePlaylistUuid: r.uuid }),
                            !_ && (0, i.jsx)(ah.L, { onClick: b, isPinned: r.isPinned }),
                            !r.isFavouritePlaylist && (0, i.jsx)(ag.T, { onClick: x, isLiked: r.isLiked, disabled: !h.isAuthorized }),
                            // for PulseSync: BEGIN download-to-file action in the playlist page menu
                            playlistTrackIds.length > 0 &&
                                (0, i.jsx)(tl.Dr, {
                                    onClick: () => window.musicDesktop?.pulsesync?.downloads?.tracks?.(playlistTrackIds, 'playlist', r.title || ''),
                                    icon: (0, i.jsx)(e$.t, { variant: 'download', size: 'xxs' }),
                                    children: 'Скачать в файл',
                                }),
                            // for PulseSync: END download-to-file action in the playlist page menu
                            (null == (a = r.trailer) ? void 0 : a.isAvailable) &&
                                (0, i.jsx)(ec.F, {
                                    blockType: c.EntityTypes.Menu,
                                    blockId: c.EntityTypes.Menu,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, i.jsx)(ed.B, {
                                        objectType: c.DomainObjectType.Playlist,
                                        objectId: r.id,
                                        objectPosX: 1,
                                        objectPosY: 1,
                                        children: (0, i.jsx)(aP, { playlist: r }),
                                    }),
                                }),
                            L &&
                                (0, i.jsx)(ed.B, {
                                    objectType: c.DomainObjectType.Wave,
                                    objectId: r.seeds[0],
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, i.jsx)(ab, { disabled: !r.isAvailable, isPlaying: H, onTogglePlay: z }),
                                }),
                            N &&
                                (0, i.jsx)(tl.Dr, {
                                    onClick: D,
                                    icon: (0, i.jsx)(e$.t, { variant: 'playNext', size: 'xxs' }),
                                    disabled: !h.isAuthorized,
                                    'data-test-id': p.Kq.playlist.PLAYLIST_CONTEXT_MENU_PLAY_NEXT_BUTTON,
                                    children: (0, i.jsx)(eK.A, { id: 'play-queue.play-next' }),
                                }),
                            N &&
                                (0, i.jsx)(tl.Dr, {
                                    onClick: w,
                                    icon: (0, i.jsx)(e$.t, { variant: 'playLast', size: 'xxs' }),
                                    disabled: !h.isAuthorized,
                                    'data-test-id': p.Kq.playlist.PLAYLIST_CONTEXT_MENU_PLAY_LAST_BUTTON,
                                    children: (0, i.jsx)(eK.A, { id: 'play-queue.play-last' }),
                                }),
                            (0, i.jsx)(av.H, { disabled: !K, shareLink: M, entityMeta: V }),
                            S &&
                                (0, i.jsx)(tl.Dr, {
                                    icon: (0, i.jsx)(e$.t, { variant: 'bucket', size: 'xxs' }),
                                    onClick: W,
                                    children: (0, i.jsx)(eK.A, { id: 'playlist-actions.remove-playlist' }),
                                }),
                            (S || I) && (0, i.jsx)(ar, { playlist: r }),
                        ]),
                        // for PulseSync: END inject native addon items into the playlist context menu
                    });
                }),
                aC = (0, r.PA)((e) => {
                    var t, a;
                    let { playlist: r, isDisabled: d, className: u, forwardRef: m } = e,
                        _ = (0, v.Q)(),
                        y = _.isEnabled ? (null == (t = _.data) ? void 0 : t.button) : void 0,
                        { shouldShowBuySubscriptionModal: g, showBuySubscriptionModal: h } = (0, e0.q)(),
                        { from: f, utmLink: P } = (0, e_.f)({
                            pageId: A.b.PLAYLIST,
                            blockId: ep.U.PLAYLIST,
                            contextType: eu.K.Playlist,
                            contextId: r.uuid,
                            pageEntityId: r.uuid,
                        }),
                        {
                            settings: { isMobile: x },
                            sonataState: T,
                            trailer: b,
                            playlist: {
                                filters: { activeFilter: k, activeFilterName: S },
                                enableVariousAutoFlow: I,
                                trackIds: E,
                                isRewind2024Playlist: N,
                                setShouldShowTrailerOnboarding: L,
                            },
                            user: j,
                            ugcUploadCenter: R,
                            paywall: { modal: D },
                        } = (0, C.g)(),
                        w = x && !j.isAuthorized,
                        O = x && !j.hasPlus && j.isAuthorized,
                        U = w || O,
                        B = (0, e1.N)(),
                        { formatMessage: M, formatNumber: F } = (0, n.A)(),
                        [Y, H] = (0, s.useState)(!1),
                        z = (0, eQ.K)(r),
                        W = (0, eJ.A)(r),
                        K = (0, eV.l)(),
                        V = !x,
                        G = (0, s.useRef)(null);
                    (0, eG.W)();
                    let X = (0, eZ.P)(),
                        { controlSize: $, iconSize: q } = (0, e7.q)(x),
                        { notify: Q } = (0, en.l)(),
                        J = r.canUserChange && !x,
                        Z = (0, o.useSearchParams)(),
                        ee = (0, s.useMemo)(() => {
                            if (N && r.personalColor) return (0, e8.R)(r.personalColor);
                        }, [N, r.personalColor]),
                        et = (0, eX.c)(() => {
                            var e;
                            null == (e = G.current) || e.focus();
                        }),
                        ea = (0, eX.c)(async (e) => {
                            (await r.changeTitle(e)) === e2.F.ERROR &&
                                Q((0, i.jsx)(eo.h, { error: M({ id: 'playlist-errors.failed-to-change-title' }) }), { containerId: es.u.ERROR });
                        }),
                        { isPlaying: ei, togglePlay: el } = (0, e4.D)({
                            playContextParams: {
                                contextData: {
                                    type: eu.K.Playlist,
                                    meta: { id: r.id, uuid: r.uuid },
                                    filter: k,
                                    filterName: S,
                                    enableVariousAutoFlow: I,
                                    from: f,
                                    utmLink: P,
                                },
                                loadContextMeta: !0,
                                entitiesData: T.unloadedEntitiesDataFromModels,
                            },
                        }),
                        [er, em] = (0, s.useState)(ei),
                        ey = (0, eX.c)(() => {
                            if (!X()) {
                                if (g) return void h();
                                if (B) return void D.open();
                                (el(), T.setPlaylistFilter(k));
                            }
                        });
                    (0, s.useEffect)(() => {
                        ei && (T.playlistFilter === k || (eW(T.playlistFilter) && eW(k))) ? em(!0) : em(!1);
                    }, [ei, T.playlistFilter, k]);
                    let eg = (0, s.useMemo)(() => {
                            if (r.actualLikesCount && r.actualLikesCount > 0)
                                return (0, i.jsx)(ex.t, {
                                    variant: 'span',
                                    type: 'controls',
                                    size: 's',
                                    weight: 'medium',
                                    children: r.actualLikesCount && F(r.actualLikesCount),
                                });
                        }, [r.actualLikesCount, F]),
                        eh = (0, s.useMemo)(
                            () =>
                                x
                                    ? (0, i.jsx)(e6.D, {
                                          ref: G,
                                          className: (0, l.$)(ta().playControl, { [ta().playControl_withLogin]: U }),
                                          color: U ? 'secondary' : 'primary',
                                          buttonVariant: 'default',
                                          iconSize: U ? q : 'xxl',
                                          size: U ? $ : void 0,
                                          isPlaying: er,
                                          variant: U ? 'default' : 'filled',
                                          onClick: ey,
                                          disabled: d,
                                          shouldSendAnalyticsOnPlayClick: !0,
                                      })
                                    : (0, i.jsx)(e6.D, {
                                          ref: G,
                                          className: ta().playControl,
                                          withRipple: !0,
                                          buttonVariant: 'default',
                                          radius: 'xxxl',
                                          size: 's',
                                          color: 'primary',
                                          iconSize: 'xxs',
                                          isPlaying: er,
                                          onClick: ey,
                                          disabled: d,
                                          shouldSendAnalyticsOnPlayClick: !0,
                                          children: (0, i.jsx)(eK.A, { id: 'player-actions.listen' }),
                                      }),
                            [d, x, ey, er, U, q, $],
                        ),
                        ev = (0, eX.c)(() => {
                            if (X()) return;
                            let e = window.location.href;
                            (b.setUtmLink(P),
                                b.openPlaylistTrailer(r.id),
                                K({
                                    pageId: c.AppScreen.Link,
                                    from: c.AppScreen.Link,
                                    deepLink: e,
                                    entityType: c.EntityTypes.Deeplink,
                                    entityId: c.EntityTypes.Deeplink,
                                    mainObjectType: c.DomainObjectType.NonApplicable,
                                    mainObjectId: '',
                                    tabId: '',
                                    tabPos: 0,
                                    isTabSelectedByDefault: !1,
                                    to: c.AppScreen.TrailerScreen,
                                }));
                        });
                    (0, s.useEffect)(() => {
                        var e;
                        (null == (e = r.trailer) ? void 0 : e.isAvailable) && 'true' === Z.get(e5.K.OPEN_TRAILER) && ev();
                    }, [N, r.personalColor, ev, Z, L, null == (a = r.trailer) ? void 0 : a.isAvailable]);
                    let ef = (0, eR.L)(() => {
                            var e;
                            return (null == (e = r.trailer) ? void 0 : e.isAvailable) && !x
                                ? (0, i.jsx)(ed.B, {
                                      objectType: c.DomainObjectType.Playlist,
                                      objectId: r.id,
                                      objectPosX: 1,
                                      objectPosY: 1,
                                      children: (0, i.jsx)(tH, { playlist: r, utmLink: P, className: ty().trailerControl, style: ee }),
                                  })
                                : null;
                        }),
                        eP = r.canUserChange && R.isAvailable,
                        eA = (0, s.useMemo)(() => {
                            if (eP) return (0, i.jsx)('div', { className: ty().ugcControls, children: (0, i.jsx)(tK, { playlist: r }) });
                        }, [r, eP]),
                        eT = (0, s.useMemo)(() => M({ id: 'entity-names.likes-count-description' }, { count: r.actualLikesCount }), [M, r.actualLikesCount]),
                        eb = (0, eR.L)(() => {
                            if (!r.isFavouritePlaylist)
                                return x
                                    ? (0, i.jsx)(e3.c, {
                                          className: ty().likeControl,
                                          isLiked: r.isLiked,
                                          onClick: z,
                                          variant: 'default',
                                          size: $,
                                          iconSize: q,
                                          iconClassName: ty().likeIcon,
                                          disabled: !j.isAuthorized,
                                      })
                                    : (0, i.jsx)(e3.c, {
                                          className: ty().likeControl,
                                          isLiked: r.isLiked,
                                          onClick: z,
                                          withRipple: !0,
                                          iconSize: q,
                                          size: $,
                                          variant: 'default',
                                          'aria-label': eT,
                                          iconClassName: ty().likeIcon,
                                          disabled: !j.isAuthorized,
                                          children: eg,
                                      });
                        }),
                        // for PulseSync: BEGIN allow track downloads outside owned or favorite playlists
                        ek = j.hasPlus && !x,
                        // for PulseSync: END allow track downloads outside owned or favorite playlists
                        eC = (0, s.useMemo)(
                            () =>
                                (0, i.jsxs)('div', {
                                    className: ty().controls,
                                    children: [
                                        (0, i.jsxs)('div', {
                                            className: ty().mainControls,
                                            children: [
                                                (0, i.jsx)(ed.B, {
                                                    objectType: c.DomainObjectType.Playlist,
                                                    objectId: String(r.uuid),
                                                    objectPosX: 1,
                                                    objectPosY: 1,
                                                    children: eh,
                                                }),
                                                y &&
                                                    (0, i.jsx)(ec.F, {
                                                        blockType: c.EntityTypes.BrandedButtons,
                                                        blockId: c.EntityTypes.BrandedButtons,
                                                        blockPosX: 1,
                                                        blockPosY: 1,
                                                        objectsCount: 1,
                                                        children: (0, i.jsx)(ed.B, {
                                                            objectType: c.DomainObjectType.Link,
                                                            objectId: y.text,
                                                            objectPosX: 1,
                                                            objectPosY: 1,
                                                            children: (0, i.jsx)(tP, { href: y.href, text: y.text }),
                                                        }),
                                                    }),
                                                ef,
                                                (0, i.jsx)(ed.B, {
                                                    objectType: c.DomainObjectType.Playlist,
                                                    objectId: String(r.uuid),
                                                    objectPosX: 1,
                                                    objectPosY: 1,
                                                    children: eb,
                                                }),
                                                V && (0, i.jsx)(e9.O, { onClick: W, isPinned: r.isPinned, className: ty().pinControl }),
                                                (0, i.jsx)(ak, {
                                                    playlist: r,
                                                    open: Y,
                                                    onOpenChange: H,
                                                    wrapperClassName: ty().menuControl,
                                                    size: $,
                                                    icon: (0, i.jsx)(e$.t, { size: q, variant: 'more' }),
                                                    'data-test-id': p.e8.pageHeader.PLAYLIST_HEADER_CONTEXT_MENU_BUTTON,
                                                }),
                                                ek && (0, i.jsx)(tp, { trackIds: E, className: ty().downloadControl, onRemove: et }),
                                            ],
                                        }),
                                        eA,
                                    ],
                                }),
                            [eh, y, ef, eb, W, r, ek, E, Y, $, q, eA, V, et],
                        );
                    return (0, i.jsx)('div', {
                        className: ty().root,
                        children: (0, i.jsx)(te.k, {
                            headingVariant: 'h1',
                            ref: m,
                            className: u,
                            controls: eC,
                            meta: (0, i.jsx)(tM, { playlist: r }),
                            entityName: M({ id: 'entity-names.playlist' }),
                            title: r.title,
                            canChangeTitle: J,
                            maxTitleLength: eq.k,
                            onTitleChange: ea,
                            cover: (0, i.jsx)(tI, { playlist: r }),
                            showMobileLoginButton: w,
                            showMobileSubscriptionButton: O,
                        }),
                    });
                }),
                aS = (0, s.forwardRef)((e, t) => (0, i.jsx)(aC, { forwardRef: t, ...e }));
            var aI = a(11689),
                aE = a(71899),
                aN = a(97674),
                aL = a(80921),
                aj = a.n(aL);
            let aR = (e) => {
                let { className: t, isEmptySearch: a } = e,
                    r = (0, s.useMemo)(
                        () =>
                            a ? (0, i.jsx)(eK.A, { id: 'search-results.not-found-title' }) : (0, i.jsx)(eK.A, { id: 'error-messages.empty-collection-playlist-title' }),
                        [a],
                    ),
                    n = (0, s.useMemo)(
                        () =>
                            a
                                ? (0, i.jsx)(eK.A, { id: 'search-results.not-found-description' })
                                : (0, i.jsx)(eK.A, { id: 'error-messages.empty-collection-playlist-description' }),
                        [a],
                    );
                return (0, i.jsxs)('div', {
                    className: (0, l.$)(aj().root, t),
                    'data-test-id': p.Kq.playlist.PLAYLIST_EMPTY_BLOCK,
                    children: [
                        (0, i.jsx)('div', {
                            className: aj().iconBackground,
                            children: (0, i.jsx)(e$.t, { variant: 'search', size: 'l', className: aj().icon, 'data-test-id': p.Kq.playlist.PLAYLIST_EMPTY_BLOCK_ICON }),
                        }),
                        (0, i.jsx)(aN.t, { variant: 'h3', size: 'xs', className: aj().title, 'data-test-id': p.Kq.playlist.PLAYLIST_EMPTY_BLOCK_TITLE, children: r }),
                        (0, i.jsx)(ex.t, { variant: 'span', size: 'l', className: aj().subtitle, 'data-test-id': p.Kq.playlist.PLAYLIST_EMPTY_BLOCK_TEXT, children: n }),
                    ],
                });
            };
            var aD = a(5279),
                aw = a(39267),
                aO = a(15232),
                aU = a(56712),
                aB = a(96827),
                aM = a.n(aB);
            let aF = (0, r.PA)((e) => {
                let { className: t, track: a, playContextParams: l, onClick: r } = e,
                    { formatMessage: o } = (0, n.A)(),
                    {
                        settings: { isMobile: c },
                    } = (0, C.g)(),
                    d = (0, e4.D)({ playContextParams: l, entityId: a.entityId }),
                    u = (0, s.useCallback)(
                        (e) =>
                            (0, i.jsx)(aw.q, {
                                hasContentRestrictionModalAccess: a.isAvailable && a.isRestrictedByContentSettings,
                                isAvailable: a.isAvailableForInteraction,
                                isDisliked: a.isDisliked,
                                coverUri: a.coverUri,
                                title: a.title,
                                className: aM().playButtonCell,
                                radius: 'xs',
                                ...e,
                            }),
                        [a],
                    ),
                    m = (0, s.useCallback)(
                        (e) => {
                            (e.stopPropagation(), null == r || r(a));
                        },
                        [a, r],
                    ),
                    _ = (0, s.useMemo)(
                        () =>
                            (0, i.jsx)('div', {
                                className: aM().controls,
                                children: (0, i.jsx)(ti.t, {
                                    className: aM().button,
                                    variant: 'text',
                                    size: 'xs',
                                    radius: 'xxxl',
                                    'aria-label': o({ id: 'interface-actions.add-track-to-playlist' }),
                                    onClick: m,
                                    icon: (0, i.jsx)(e$.t, { size: 'xxs', variant: 'add' }),
                                }),
                            }),
                        [o, m],
                    );
                return (0, i.jsx)(aU.C, {
                    className: t,
                    track: a,
                    meta: (0, i.jsx)(aO.j, { withArtistLink: !c, track: a }),
                    playButtonCellRender: u,
                    controls: a.isAvailableForInteraction ? _ : void 0,
                    ...d,
                    'data-test-id': p.Kq.track.TRACK_PLAYLIST_ADDITION,
                });
            });
            var aY = a(40512);
            let aH = (e) => {
                let { item: t, from: a, tracks: i } = e,
                    l = i
                        .map((e) => {
                            if (e) return (0, aY.$)(e);
                        })
                        .filter((e) => e);
                return {
                    contextData: { type: eu.K.Various, meta: { id: t.entityId }, from: a },
                    queueParams: { entityId: t.entityId },
                    loadContextMeta: !0,
                    entitiesData: l,
                };
            };
            var az = a(8357),
                aW = a.n(az);
            let aK = (0, r.PA)((e) => {
                var t, a, r, o, d, u, m, _;
                let { autoFocus: y, className: g } = e,
                    { formatMessage: h } = (0, n.A)(),
                    { playlist: v } = (0, C.g)(),
                    { search: f } = v,
                    P = (0, aD.R)(),
                    x = (0, s.useRef)(0),
                    T = (null == (t = v.meta) ? void 0 : t.isOwnPlaylist) ? A.b.OWN_PLAYLISTS : A.b.PLAYLIST,
                    { from: b } = (0, e_.f)({ pageId: T, blockId: ep.U.FILTERED }),
                    { from: k } = (0, e_.f)({ pageId: T, blockId: ep.U.SUGGESTED }),
                    [S, I] = (0, s.useState)(!1);
                (0, s.useEffect)(
                    () => () => {
                        window.clearTimeout(x.current);
                    },
                    [],
                );
                let E = (0, s.useMemo)(
                        () =>
                            (0, aI.A)((e) => {
                                let t = e.trim();
                                (f.setText(t),
                                    t && (null == v ? void 0 : v.meta) && (f.reset(), f.getTracks({ uid: v.meta.uid, kind: v.meta.kind })),
                                    (t && 0 !== t.length) || (S && (I(!1), v.refreshTracks()), f.setIdleState()));
                            }, 100),
                        [f, v, S],
                    ),
                    N = (0, s.useCallback)(
                        async (e) => {
                            if (v.meta) {
                                f.setAdditionTrackAnimation(e.id);
                                let t = P({ track: e, playlist: v.meta, withSuccessNotification: !1, withPageRefresh: !1 }),
                                    a = new Promise((e) => {
                                        x.current = window.setTimeout(e, 300);
                                    }),
                                    [i] = await Promise.all([t, a]);
                                i === ei.Y.OK ? (f.replaceAdditionTrackInProggress(), I(!0)) : f.resetAdditionTrackAnimation();
                            }
                        },
                        [P, v.meta, f],
                    ),
                    L = (0, s.useMemo)(() => {
                        var e;
                        return f.isLoading
                            ? (0, i.jsx)(eg.D, { isActive: !0, className: aW().shimmerItem, variant: ey.X.PLAYLIST })
                            : null == (e = f.playlistTracks)
                              ? void 0
                              : e.map((e, t) =>
                                    e
                                        ? e.isTrackNonMusic
                                            ? (0, i.jsx)(
                                                  ed.B,
                                                  {
                                                      objectType: c.DomainObjectType.Track,
                                                      objectId: String(null == e ? void 0 : e.id),
                                                      objectPosX: 1,
                                                      objectPosY: t + 1,
                                                      children: (0, i.jsx)(eP.K, {
                                                          withPodcastName: !0,
                                                          track: e,
                                                          playContextParams: aH({ item: e, from: b, tracks: f.playlistTracks }),
                                                          className: (0, l.$)(aW().track, { [aW().appearingTrack]: e.id === f.additionTrackInProggress }),
                                                      }),
                                                  },
                                                  e.id,
                                              )
                                            : (0, i.jsx)(
                                                  ed.B,
                                                  {
                                                      objectType: c.DomainObjectType.Track,
                                                      objectId: String(null == e ? void 0 : e.id),
                                                      objectPosX: 1,
                                                      objectPosY: t + 1,
                                                      children: (0, i.jsx)(eS.K, {
                                                          className: (0, l.$)(aW().track, { [aW().appearingTrack]: e.id === f.additionTrackInProggress }),
                                                          track: e,
                                                          playContextParams: aH({ item: e, from: b, tracks: f.playlistTracks }),
                                                      }),
                                                  },
                                                  e.id,
                                              )
                                        : null,
                                );
                    }, [f.isLoading, f.playlistTracks, f.additionTrackInProggress, b]),
                    j = (0, s.useMemo)(() => {
                        var e, t;
                        if (null == (e = v.meta) ? void 0 : e.canUserChange)
                            return f.isLoading
                                ? (0, i.jsx)(eg.D, { isActive: !0, className: aW().shimmerItem, variant: ey.X.PLAYLIST })
                                : null == (t = f.suggestedTracks)
                                  ? void 0
                                  : t.map((e) =>
                                        e
                                            ? (0, i.jsx)(
                                                  aF,
                                                  {
                                                      track: e,
                                                      className: (0, l.$)({ [aW().disappearingTrack]: e.id === f.additionTrackInProggress }),
                                                      playContextParams: ((e, t) => ({
                                                          contextData: { type: eu.K.Various, meta: { id: e.entityId }, from: t },
                                                          queueParams: { index: 0, entityId: e.entityId },
                                                          loadContextMeta: !0,
                                                      }))(e, k),
                                                      onClick: N,
                                                  },
                                                  e.id,
                                              )
                                            : null,
                                    );
                    }, [null == (a = v.meta) ? void 0 : a.canUserChange, f.isLoading, f.suggestedTracks, f.additionTrackInProggress, k, N]),
                    R = (0, s.useMemo)(() => {
                        var e, t, a;
                        let l = !(null == (e = f.suggestedTracks) ? void 0 : e.length) || !(null == (t = v.meta) ? void 0 : t.canUserChange);
                        return (null == (a = f.playlistTrackIds) ? void 0 : a.length) || !l || f.isLoading
                            ? null
                            : (0, i.jsx)(aR, { className: aW().emptyBlockContainer, isEmptySearch: !0 });
                    }, [
                        null == (r = f.suggestedTracks) ? void 0 : r.length,
                        null == (o = f.playlistTrackIds) ? void 0 : o.length,
                        f.isLoading,
                        null == (d = v.meta) ? void 0 : d.canUserChange,
                    ]);
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(aE.D, {
                            className: (0, l.$)(aW().root, g),
                            autoFocus: y,
                            initialValue: f.text,
                            correctedValue: null,
                            placeholder: h({ id: 'search.track-placeholder' }),
                            onChange: E,
                            resetButtonAriaLabel: h({ id: 'interface-actions.reset-search-input' }),
                            onResetClick: f.reset,
                            innerInputProps: { 'data-test-id': p.e8.searchPlaylist.SEARCH_PLAYLIST_INPUT },
                            resetButtonProps: { 'data-test-id': p.e8.searchPlaylist.SEARCH_PLAYLIST_INPUT_RESET_BUTTON },
                            searchIconProps: { 'data-test-id': p.e8.searchPlaylist.SEARCH_PLAYLIST_INPUT_ICON },
                            shouldPreventAutoFocusScroll: !0,
                        }),
                        f.text &&
                            (0, i.jsxs)('div', {
                                className: aW().content,
                                children: [
                                    R,
                                    (0, i.jsx)(ec.F, {
                                        blockType: c.EntityTypes.Tracks,
                                        blockId: c.EntityTypes.Tracks,
                                        blockPosX: 1,
                                        blockPosY: 2,
                                        objectsCount: f.playlistTracks.length,
                                        children: L,
                                    }),
                                    Number(null == (u = f.suggestedTracks) ? void 0 : u.length) > 0 &&
                                        (null == (m = v.meta) ? void 0 : m.canUserChange) &&
                                        (0, i.jsx)(
                                            aN.t,
                                            {
                                                variant: 'h3',
                                                className: (0, l.$)(aW().catalog, { [aW().catalog_withTracks]: null == (_ = f.playlistTrackIds) ? void 0 : _.length }),
                                                children: (0, i.jsx)(eK.A, { id: 'search.search-catalog' }),
                                            },
                                            'search.search-catalog-caption',
                                        ),
                                    j,
                                ],
                            }),
                    ],
                });
            });
            var aV = a(38147),
                aG = a(38528),
                aX = a(85491),
                a$ = a(63807);
            let aq = (e) => {
                let { children: t, child: a, className: l } = e,
                    { setChildElement: r, setChild: n } = (0, s.useContext)(a$.B),
                    o = (0, s.useRef)(null);
                return (
                    (0, s.useEffect)(() => {
                        ((null == o ? void 0 : o.current) && r(o), a && n(a));
                    }, [o, a, r, n]),
                    (0, s.useEffect)(
                        () => () => {
                            n(null);
                        },
                        [n],
                    ),
                    (0, i.jsx)('div', { ref: o, className: l, children: t })
                );
            };
            var aQ = a(27980),
                aJ = a(39942),
                aZ = a.n(aJ);
            let a0 = (0, r.PA)((e) => {
                var t;
                let { playlist: a } = e,
                    { setPlaylistStickyFiltersRef: l, setPlaylistStaticFiltersRef: r } = (0, b.g)(),
                    n = (0, aX.zb)(a.filters.activeFilterIndex),
                    o = (0, s.useRef)(null),
                    c = (0, aG.M)();
                (0, s.useEffect)(() => {
                    a.isResolved && a.filters.getFilters();
                }, [a, a.loadingState]);
                let d = (0, eX.c)((e) => {
                        var t;
                        if (!n.onTabChange || e === n.value) return;
                        (setTimeout(() => {
                            var t, a, i;
                            null == (i = o.current) || null == (a = i.children[e]) || null == (t = a.focus) || t.call(a);
                        }),
                            n.onTabChange(e));
                        let i = null == (t = a.filters.items) ? void 0 : t[e];
                        i && (a.filters.handleFilterClick(i), c({ tabId: i.id, tabPos: e + 1 }));
                    }),
                    u = null == (t = a.filters.items) ? void 0 : t.map((e) => ({ id: e.id, name: e.name }));
                return (0, i.jsx)(aq, {
                    child: (0, i.jsx)(aQ.A, { className: aZ().stickyFilters, tabsState: n, handleFilterClick: d, ref: l, isSticky: !0, items: u }),
                    children: (0, i.jsx)(aQ.A, {
                        className: aZ().staticFilters,
                        tabsState: n,
                        handleFilterClick: d,
                        ref: r,
                        carouselClassName: aZ().staticFiltersCarousel,
                        items: u,
                    }),
                });
            });
            var a1 = a(61166),
                a8 = a(95850);
            let a4 = (0, r.PA)((e) => {
                let { className: t, creativeClassName: a, gradientClassName: l } = e,
                    {
                        advertBanners: {
                            banners: { brandedPlaylistBanner: r },
                        },
                    } = (0, C.g)(),
                    { formatMessage: o } = (0, n.A)(),
                    c = (0, eX.c)(() => {
                        r.setType(aV.h.BRANDING);
                    });
                return (
                    (0, s.useEffect)(
                        () => () => {
                            r.reset();
                        },
                        [r],
                    ),
                    (0, i.jsxs)('div', {
                        className: t,
                        'aria-label': o({ id: 'advert.banner' }),
                        role: 'banner',
                        children: [
                            (0, i.jsx)(a8.N, {
                                className: l,
                                ownerId: a1.P,
                                containerId: g.LB,
                                params: g.w_,
                                onLoad: c,
                                onError: r.toggleHasErrorTrue,
                                onNoAds: r.toggleNoAdsTrue,
                            }),
                            (0, i.jsx)(a8.N, {
                                className: a,
                                ownerId: a1.P,
                                containerId: g.KZ,
                                params: g.RA,
                                onLoad: c,
                                onError: r.toggleHasErrorTrue,
                                onNoAds: r.toggleNoAdsTrue,
                            }),
                        ],
                    })
                );
            });
            var a2 = a(26208),
                a5 = a(23598),
                a3 = a.n(a5);
            let a9 = (0, r.PA)(() => {
                var e;
                let {
                        advert: t,
                        advertBanners: {
                            banners: { brandedPlaylistBanner: a },
                        },
                    } = (0, C.g)(),
                    r = (0, v.Q)(),
                    s = a.isVisible && r.isEnabled;
                return t.isAdvertDisabled(a2.f.PLAYLIST_BRANDING)
                    ? null
                    : (0, i.jsx)('div', {
                          className: (0, l.$)({ [a3().brandedPlaylistBannerWrapper]: s }),
                          style: null == (e = r.data) ? void 0 : e.style,
                          children: (0, i.jsx)(a4, { creativeClassName: a3().creative }),
                      });
            });
            var a6 = a(32932),
                a7 = a(8990),
                ie = a(5739),
                it = a.n(ie);
            let ia = (0, r.PA)((e) => {
                    var t;
                    let { className: a, track: r } = e,
                        { formatMessage: o } = (0, n.A)(),
                        c = null == (t = r.file) ? void 0 : t.name,
                        d = (0, s.useCallback)(() => {
                            r.abortUpload();
                        }, [r]),
                        u = (0, s.useCallback)(() => {
                            r.retryUpload();
                        }, [r]),
                        m = (0, s.useMemo)(
                            () =>
                                (0, i.jsx)(ti.t, {
                                    variant: 'text',
                                    withRipple: !1,
                                    'aria-label': o({ id: 'ugc.cancel-upload' }),
                                    color: 'primary',
                                    onClick: d,
                                    'data-test-id': p.Kq.track.UGC_TRACK_CANCEL_UPLOAD_BUTTON,
                                    children: (0, i.jsx)(ex.t, {
                                        variant: 'span',
                                        size: 'm',
                                        type: 'text',
                                        className: it().button,
                                        children: (0, i.jsx)(eK.A, { id: 'ugc.cancel-upload' }),
                                    }),
                                }),
                            [d, o],
                        ),
                        _ = (0, s.useMemo)(
                            () =>
                                (0, i.jsx)(ti.t, {
                                    variant: 'text',
                                    withRipple: !1,
                                    'aria-label': o({ id: 'ugc.repeat-upload' }),
                                    color: 'primary',
                                    onClick: u,
                                    'data-test-id': p.Kq.track.UGC_TRACK_RETRY_UPLOAD_BUTTON,
                                    children: (0, i.jsx)(ex.t, {
                                        variant: 'span',
                                        size: 'm',
                                        type: 'text',
                                        className: it().button,
                                        children: (0, i.jsx)(eK.A, { id: 'ugc.repeat-upload' }),
                                    }),
                                }),
                            [o, u],
                        ),
                        y = (0, s.useMemo)(() => {
                            switch (r.loadingState) {
                                case a6.p.IDLE:
                                case a6.p.PREPARE:
                                case a6.p.UPLOADING:
                                    return m;
                                case a6.p.REJECT:
                                    return _;
                                default:
                                    return null;
                            }
                        }, [m, _, r.loadingState]),
                        g = (0, s.useMemo)(() => {
                            switch (r.loadingState) {
                                case a6.p.IDLE:
                                case a6.p.PREPARE:
                                case a6.p.UPLOADING:
                                    return (0, i.jsx)(ex.t, {
                                        variant: 'div',
                                        size: 'm',
                                        className: it().status,
                                        'data-test-id': p.Kq.track.UGS_TRACK_UPLOADING_PENDING_STATUS_TEXT,
                                        children: (0, i.jsx)(eK.A, { id: 'ugc.track-uploading-pending-status' }),
                                    });
                                case a6.p.PROCESSING:
                                case a6.p.RESOLVE:
                                    return (0, i.jsx)(ex.t, {
                                        variant: 'div',
                                        size: 'm',
                                        className: it().status,
                                        children: (0, i.jsx)(eK.A, { id: 'ugc.track-uploading-processing-status' }),
                                    });
                                case a6.p.REJECT:
                                    return (0, i.jsx)(ex.t, {
                                        variant: 'div',
                                        size: 'm',
                                        className: it().status,
                                        'data-test-id': p.Kq.track.UGC_TRACK_UPLOADING_ERROR_STATUS_TEXT,
                                        children: (0, i.jsx)(eK.A, { id: 'ugc.track-uploading-error-status' }),
                                    });
                                default:
                                    return null;
                            }
                        }, [r.loadingState]);
                    return (0, i.jsxs)(a7.C, {
                        'aria-label': c,
                        className: (0, l.$)(it().root, it().card, it().important, a),
                        'data-test-id': p.Kq.track.UGC_TRACK,
                        children: [
                            (0, i.jsx)(aw.q, { title: c, radius: 'xs', className: it().playButton }),
                            (0, i.jsxs)('div', {
                                className: it().meta,
                                children: [
                                    (0, i.jsx)(ex.t, { variant: 'div', size: 'm', className: it().title, 'data-test-id': p.Kq.track.UGC_TRACK_TITLE, children: c }),
                                    g,
                                ],
                            }),
                            (0, i.jsx)('div', { className: it().controls, children: y }),
                        ],
                    });
                }),
                ii = (0, r.PA)((e) => {
                    var t;
                    let { className: a } = e,
                        { ugcUploadCenter: l, playlist: r } = (0, C.g)();
                    if (!(null == (t = r.meta) ? void 0 : t.kind) || !r.search.isNeededToLoad) return;
                    let s = l.getUploadingTracksByPlaylistKind(r.meta.kind);
                    if (0 !== s.length) return (0, i.jsx)('div', { className: a, children: s.map((e, t) => (0, i.jsx)(ia, { track: e }, t)) });
                });
            var il = a(16948),
                ir = a.n(il);
            let is = (0, r.PA)((e) => {
                let { playlistHeaderRef: t } = e,
                    {
                        playlist: a,
                        advertBanners: {
                            banners: { brandedEntityAxeBanner: r },
                        },
                    } = (0, C.g)(),
                    n = (0, v.Q)();
                return ((0, s.useEffect)(() => {
                    a.search.isFocused && a.search.removeFocus();
                }, [a.search.isFocused, a.search]),
                a.isLoading || !a.meta || a.isRejected)
                    ? (0, i.jsx)(ez.c, { className: ir().header })
                    : (0, i.jsxs)(ec.F, {
                          blockType: c.EntityTypes.Header,
                          blockId: c.EntityTypes.Header,
                          blockPosX: 1,
                          blockPosY: 1,
                          objectsCount: 1,
                          children: [
                              (0, i.jsx)(a9, {}),
                              (0, i.jsx)(aS, {
                                  className: (0, l.$)(ir().header, {
                                      [ir().header_branded]: n.isEnabled,
                                      [ir().header_brandedAxe]: r.isVisible && r.type === aV.h.BRANDING,
                                  }),
                                  playlist: a.meta,
                                  isDisabled: a.isDisabled,
                                  ref: t,
                              }),
                              (0, i.jsx)(aK, { autoFocus: !!(!a.items.length || a.search.isFocused) }),
                              a.isFiltersAvailable && (0, i.jsx)(a0, { playlist: a }),
                              (0, i.jsx)(ii, { className: ir().content }),
                              a.shouldShowEmptyBlock && (0, i.jsx)(aR, { className: ir().emptyPlaylist }),
                          ],
                      });
            });
            var io = a(72131),
                ic = a(24586);
            let id = (0, r.PA)((e) => {
                    var t;
                    let { user: a, playlist: l } = e,
                        { formatMessage: r } = (0, n.A)(),
                        o = (0, to.N)().get(tn.V4),
                        c = (0, io._)(o.webHost),
                        d = (0, s.useMemo)(() => {
                            let e =
                                    l.actualLikesCount > 0
                                        ? r({ id: 'entity-names.likes-counter' }, { counter: l.actualLikesCount })
                                        : r({ id: 'entity-names.likes-counter-empty' }),
                                t = ''.concat(r({ id: 'entity-names.playlist' }), ' • ').concat(e);
                            return l.description ? ''.concat(l.description, ' • ').concat(t) : t;
                        }, [r, l.actualLikesCount, l.description]);
                    if (a.isAuthorized) return null;
                    let { href: u } = (0, tx.no)('/playlists/:playlistUuid', { params: { playlistUuid: l.uuid }, options: { host: 'https://'.concat(c) } }),
                        m = {
                            '@type': 'MusicPlaylist',
                            name: l.title,
                            url: u,
                            description: d,
                            ...(l.modified && { datePublished: l.modified }),
                            ...(l.tracksCount && { numTracks: l.tracksCount }),
                            ...((null == (t = l.owner) ? void 0 : t.name) && { author: { '@type': 'Person', name: l.owner.name } }),
                        };
                    return (0, i.jsx)(ic.S, { value: m });
                }),
                iu = (0, r.PA)((e) => {
                    var t, a, r, c, m;
                    let { userId: g, kind: h, playlistUuid: f, preloadedPlaylistByUuid: A } = e,
                        {
                            user: j,
                            playlist: R,
                            settings: { isMobile: D },
                        } = (0, C.g)(),
                        { formatMessage: w } = (0, n.A)(),
                        { contentScrollRef: O, setContentScrollRef: U } = (0, b.g)(),
                        { forceUpdateRefCallback: B, offsetY: V } = (0, _.G)(O);
                    (0, d.u)();
                    let X = (0, T.y)(null == R || null == (t = R.meta) ? void 0 : t.averageColor),
                        $ = (0, s.useMemo)(() => {
                            var e;
                            return R.isRewind2024Playlist && (null == (e = R.meta) ? void 0 : e.personalColor)
                                ? ((e) => {
                                      let { theme: t } = (0, z.W)(),
                                          a = t === H.S.Light ? 0.7 : 0.36;
                                      return (0, Y.e)(e, 0.6, a);
                                  })(R.meta.personalColor)
                                : X;
                        }, [R.isRewind2024Playlist, null == (a = R.meta) ? void 0 : a.personalColor, X]),
                        { topColorStyle: q, headerStyle: J } = (0, P.Q)($, V);
                    (((e) => {
                        var t;
                        let { setDeeplink: a } = null != (t = (0, W.P)()) ? t : {};
                        (0, s.useEffect)(() => {
                            if (e) {
                                let { href: t } = (0, K.u)('/playlists/:playlistUuid', { params: { playlistUuid: e } });
                                null == a || a(t);
                            }
                            return () => {
                                null == a || a(null);
                            };
                        }, [e, a]);
                    })(f),
                        (0, k.J)(R.isResolved),
                        ((e) => {
                            let { fullscreenVideoPlayer: t } = (0, C.g)(),
                                a = null == e ? void 0 : e.meta,
                                i = null == e ? void 0 : e.isLoading,
                                l = null == e ? void 0 : e.isRejected,
                                r = (0, s.useCallback)(
                                    (t) =>
                                        l
                                            ? {}
                                            : e && a && !i
                                              ? M(
                                                    ((e) => {
                                                        var t, a, i, l, r, s, n, o, c, d, u, m, p;
                                                        let _ = e.items.map((e) => ({ id: Number(e.id), albumId: Number(e.albumId) || void 0 }));
                                                        return {
                                                            owner: null == (t = e.meta) ? void 0 : t.owner,
                                                            uid: (null == (a = e.meta) ? void 0 : a.uid) || 0,
                                                            kind: (null == (i = e.meta) ? void 0 : i.kind) || 0,
                                                            title: (null == (l = e.meta) ? void 0 : l.title) || '',
                                                            description: null == (r = e.meta) ? void 0 : r.description,
                                                            revision: (null == (s = e.meta) ? void 0 : s.revision) || 0,
                                                            snapshot: 0,
                                                            trackCount: _.length,
                                                            cover: {
                                                                uri: (null == (n = e.meta) ? void 0 : n.coverUri) || '',
                                                                prefix: '',
                                                                type: N.Q.FROM_ALBUM_COVER,
                                                                custom: !1,
                                                            },
                                                            playlistUuid: (null == (o = e.meta) ? void 0 : o.uuid) || '',
                                                            available: (null == (c = e.meta) ? void 0 : c.isAvailable) || !0,
                                                            visibility: (null == (d = e.meta) ? void 0 : d.visibility) || L.L.PUBLIC,
                                                            likesCount: null == (u = e.meta) ? void 0 : u.likesCount,
                                                            modified: (null == (m = e.meta) ? void 0 : m.modified) || '',
                                                            created: '',
                                                            isBanner: !1,
                                                            isPremiere: !1,
                                                            durationMs: 0,
                                                            collective: !1,
                                                            ogImage: (null == (p = e.meta) ? void 0 : p.coverUri) || '',
                                                            tags: [],
                                                            tracks: _,
                                                        };
                                                    })(e),
                                                    t,
                                                )
                                              : void 0,
                                    [e, a, i, l],
                                );
                            (0, E.C)(t.modal.isOpened ? null : r);
                        })(R),
                        ((e) => {
                            let t = (0, F.n)(),
                                { paywall: a } = (0, C.g)(),
                                i = t && e;
                            (0, s.useEffect)(
                                () => (
                                    i && a.openFreemiumCollectionPaywall(),
                                    () => {
                                        a.clearFreemiumCollectionBarrier();
                                    }
                                ),
                                [i, a],
                            );
                        })(R.isFavouritePlaylist),
                        (0, s.useEffect)(
                            () => () => {
                                R.reset();
                            },
                            [R, f, g, h],
                        ));
                    let Z = (0, s.useMemo)(
                            () => ({
                                Header: () => (0, i.jsx)(is, { playlistHeaderRef: B }),
                                Item: R.isDragAndDropEnabled ? Q : void 0,
                                Footer: () => (0, i.jsx)(eH, { playlist: R }),
                            }),
                            [B, R, R.isDragAndDropEnabled],
                        ),
                        ee = (0, s.useCallback)(
                            (e) => {
                                R.getTracksByRange(e);
                            },
                            [R],
                        ),
                        et = (0, s.useCallback)(
                            (e) => {
                                var t;
                                return null == (t = R.items[e]) ? void 0 : t.key;
                            },
                            [R.items],
                        ),
                        ea = (0, s.useCallback)((e) => e, []),
                        ei = (0, v.Q)();
                    if (
                        (R.isNeededToLoad &&
                            ('string' == typeof f
                                ? (0, s.use)(R.getPlaylistByUuid({ playlistUuid: f, resumeStream: !1, preloadedPlaylist: A }))
                                : 'string' == typeof g &&
                                  'string' == typeof h &&
                                  (0, s.use)(R.getPlaylistByUserIdAndKind({ userId: g, playlistKind: Number(h), resumeStream: !1 }))),
                        R.uuid &&
                            R.isResolved &&
                            R.similarEntities.isNeededToLoad &&
                            R.isSimilarEntitiesEnabled &&
                            (0, s.use)(R.getSimilarEntities({ playlistUuid: R.uuid })),
                        R.isNotFound && (0, o.notFound)(),
                        R.isRejected)
                    )
                        return (0, i.jsx)(y.SomethingWentWrong, {});
                    let el = ei.isEnabled ? S.V.BRANDED_PLAYLIST : S.V.INNER;
                    return (0, i.jsxs)(u.h, {
                        tabId: R.filters.activeFilter || '',
                        tabPos: R.filters.analyticsParamsActiveFilterIndex,
                        isTabSelectedByDefault: !1,
                        children: [
                            (0, i.jsx)(x.h, {
                                scrollElement: O,
                                children: (0, i.jsxs)('div', {
                                    className: G().wrapper,
                                    style: null == (r = ei.data) ? void 0 : r.style,
                                    children: [
                                        (0, i.jsx)(S.Y, { variant: el, style: J }),
                                        !ei.isEnabled && (0, i.jsx)('div', { className: G().averageColorBackground, style: q }),
                                        (0, i.jsx)(ej, {
                                            playlist: R,
                                            children: (0, i.jsx)(I.$, {
                                                context: {
                                                    listAriaLabel: w(
                                                        { id: 'entity-names.playlist-tracks-list' },
                                                        { playlistName: (null == (c = R.meta) ? void 0 : c.title) || '' },
                                                    ),
                                                },
                                                className: (0, l.$)(G().root, G().important),
                                                listClassName: G().content,
                                                customComponents: Z,
                                                computeItemKey: R.isDragAndDropEnabled ? et : ea,
                                                totalCount: R.virtualListItemsCount,
                                                itemContentCallback: (e) => (0, i.jsx)(eE, { index: e }),
                                                onGetDataByRange: ee,
                                                debounceDurationInMs: 300,
                                                initialItemCount: null == (m = R.items) ? void 0 : m.length,
                                                handleRef: U,
                                                shouldTriggerRangeChangedOn: [R.filters.activeFilter, R.virtualListItemsCount],
                                                testId: p.Xk.playlist.PLAYLIST_PAGE,
                                                isMobileLayout: D,
                                                useWindowScroll: D,
                                                withFooter: !0,
                                                withForceScroll: !0,
                                            }),
                                        }),
                                    ],
                                }),
                            }),
                            R.meta && (0, i.jsx)(id, { user: j, playlist: R.meta }),
                        ],
                    });
                }),
                im = (0, r.PA)((e) =>
                    (0, i.jsx)(f.A, {
                        containerId: g.LB,
                        expectedType: h.k.PLAYLIST_GRADIENT,
                        children: (0, i.jsx)(m.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: c.AppScreen.PlaylistScreen,
                            pageIdForFrom: A.b.PLAYLIST,
                            mainObjectId: null == e ? void 0 : e.playlistUuid,
                            mainObjectType: c.DomainObjectType.Playlist,
                            children: (0, i.jsx)(iu, { ...e }),
                        }),
                    }),
                );
        },
        43856: (e) => {
            e.exports = { button: 'PageHeaderPlaylistUgcUploadButton_button__mWtCr', form: 'PageHeaderPlaylistUgcUploadButton_form__V64Yu' };
        },
        45700: (e, t) => {
            'use strict';
            var a, i;
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                (t.createNumberElement =
                    t.createLiteralElement =
                    t.isDateTimeSkeleton =
                    t.isNumberSkeleton =
                    t.isTagElement =
                    t.isPoundElement =
                    t.isPluralElement =
                    t.isSelectElement =
                    t.isTimeElement =
                    t.isDateElement =
                    t.isNumberElement =
                    t.isArgumentElement =
                    t.isLiteralElement =
                    t.SKELETON_TYPE =
                    t.TYPE =
                        void 0),
                (function (e) {
                    ((e[(e.literal = 0)] = 'literal'),
                        (e[(e.argument = 1)] = 'argument'),
                        (e[(e.number = 2)] = 'number'),
                        (e[(e.date = 3)] = 'date'),
                        (e[(e.time = 4)] = 'time'),
                        (e[(e.select = 5)] = 'select'),
                        (e[(e.plural = 6)] = 'plural'),
                        (e[(e.pound = 7)] = 'pound'),
                        (e[(e.tag = 8)] = 'tag'));
                })(a || (t.TYPE = a = {})),
                (function (e) {
                    ((e[(e.number = 0)] = 'number'), (e[(e.dateTime = 1)] = 'dateTime'));
                })(i || (t.SKELETON_TYPE = i = {})),
                (t.isLiteralElement = function (e) {
                    return e.type === a.literal;
                }),
                (t.isArgumentElement = function (e) {
                    return e.type === a.argument;
                }),
                (t.isNumberElement = function (e) {
                    return e.type === a.number;
                }),
                (t.isDateElement = function (e) {
                    return e.type === a.date;
                }),
                (t.isTimeElement = function (e) {
                    return e.type === a.time;
                }),
                (t.isSelectElement = function (e) {
                    return e.type === a.select;
                }),
                (t.isPluralElement = function (e) {
                    return e.type === a.plural;
                }),
                (t.isPoundElement = function (e) {
                    return e.type === a.pound;
                }),
                (t.isTagElement = function (e) {
                    return e.type === a.tag;
                }),
                (t.isNumberSkeleton = function (e) {
                    return !!(e && 'object' == typeof e && e.type === i.number);
                }),
                (t.isDateTimeSkeleton = function (e) {
                    return !!(e && 'object' == typeof e && e.type === i.dateTime);
                }),
                (t.createLiteralElement = function (e) {
                    return { type: a.literal, value: e };
                }),
                (t.createNumberElement = function (e, t) {
                    return { type: a.number, value: e, style: t };
                }));
        },
        46900: (e) => {
            e.exports = {
                emptyBlockContainer: 'PlaylistPageItem_emptyBlockContainer__K5xRV',
                shimmerItem: 'PlaylistPageItem_shimmerItem__s_fFo',
                isDuplicate: 'PlaylistPageItem_isDuplicate__Fhcc1',
            };
        },
        46911: (e) => {
            e.exports = { root: 'PlaylistFiltersShimmer_root__Pam_a', shimmer: 'PlaylistFiltersShimmer_shimmer__Grx4y' };
        },
        49176: (e, t, a) => {
            'use strict';
            a.d(t, { v: () => i });
            var i = (function (e) {
                return ((e.SPACE = 'Space'), (e.ENTER = 'Enter'), (e.ESCAPE = 'Escape'), e);
            })({});
        },
        49518: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => m });
            var i = a(53548),
                l = a(18755);
            let r = null,
                s = [],
                n = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void s.push((e) => {
                            e.context.AdvManager.render(...t);
                        });
                    r.context.AdvManager.render(...t);
                },
                o = function () {
                    for (var e, t = arguments.length, a = Array(t), i = 0; i < t; i++) a[i] = arguments[i];
                    let [l, ...n] = a;
                    if (null === r)
                        return void s.push((e) => {
                            var t;
                            e.code.create({ cspNonce: null != (t = null == r ? void 0 : r.cspNonce) ? t : void 0, ...l }, ...n);
                        });
                    r.code.create({ cspNonce: null != (e = r.cspNonce) ? e : void 0, ...l }, ...n);
                },
                c = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void s.push((e) => {
                            e.code.reload(...t);
                        });
                    r.code.reload(...t);
                },
                d = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void s.push((e) => {
                            e.code.destroy(...t);
                        });
                    r.code.destroy(...t);
                },
                u = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void s.push((e) => {
                            e.code.initialize(...t);
                        });
                    r.code.initialize(...t);
                },
                m = () => {
                    let [e, t] = (0, i.useState)(null !== r),
                        a = (0, l.c)((a) => {
                            var i, l, n;
                            let { cspNonce: o } = a;
                            void 0 === (null == (i = window) ? void 0 : i.Ya.Context) ||
                                void 0 === (null == (l = window) ? void 0 : l.Ya.adfoxCode) ||
                                e ||
                                ((window.yaContextCb = window.yaContextCb || []),
                                (r = { context: window.Ya.Context, code: window.Ya.adfoxCode, cspNonce: o }),
                                t(!0),
                                (n = r),
                                s.forEach((e) => {
                                    e(n);
                                }),
                                (s = []));
                        });
                    return { isLoaded: e, init: a, render: n, create: o, reload: c, destroy: d, initialize: u };
                };
        },
        53132: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => v });
            var i = a(88800),
                l = a(65724),
                r = a(14231),
                s = a(84961),
                n = a(53548),
                o = a(17392),
                c = a(34431),
                d = a(70767),
                u = a(32353),
                m = a(72288),
                p = a(31764),
                _ = a(81192),
                y = a.n(_);
            let g = { [u.u.Desktop]: { start: 40, end: 20 }, [u.u.Mobile]: { start: 40, end: 40 } },
                h = (0, s.PA)((e) => {
                    let {
                            className: t,
                            carouselElement: a,
                            forwardRef: s,
                            scrollPadding: _,
                            isCarouselBetweenArrows: h = !1,
                            controlsWrapperClassName: v,
                            buttonSize: f,
                            buttonVariant: P,
                            withSecondaryColor: x,
                        } = e,
                        {
                            settings: { isMobile: A },
                        } = (0, m.g)(),
                        T = (0, d.y)(s, null),
                        { shouldBackwardButtonBeDisabled: b, shouldForwardButtonBeDisabled: k, shouldHideControls: C } = (0, c.Y)(T),
                        [S, I] = (0, n.useMemo)(() => {
                            let e = (0, r.A)(g, _);
                            return [A ? e[u.u.Mobile].start : e[u.u.Desktop].start, A ? e[u.u.Mobile].end : e[u.u.Desktop].end];
                        }, [_, A]),
                        E = (0, n.useCallback)(
                            (e) => {
                                var t;
                                let a = null == (t = T.current) ? void 0 : t.children[e],
                                    { current: i } = T;
                                if (!i || !(a instanceof HTMLElement)) return;
                                if (a.offsetLeft - i.scrollLeft < S) {
                                    i.scrollLeft = a.offsetLeft - S;
                                    return;
                                }
                                let l = i.scrollLeft + i.clientWidth - a.offsetLeft - a.offsetWidth;
                                l < I && (i.scrollLeft -= l - I);
                            },
                            [T, I, S],
                        ),
                        N = (0, n.useCallback)(
                            (e) => {
                                var t, i;
                                (E(e), null == (t = (i = a.props).onTabChange) || t.call(i, e));
                            },
                            [a, E],
                        ),
                        L = (0, n.cloneElement)(a, { forwardRef: T, className: (0, l.$)(y().wrapper, a.props.className, y().carousel, y().important), onTabChange: N });
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(
                            y().root,
                            {
                                [y().root_carouselBetweenArrows]: h,
                                [y().root_arrowLeft_hidden]: b,
                                [y().root_arrowRight_hidden]: k,
                                [y().root_arrow_hidden]: b && k && C,
                            },
                            t,
                        ),
                        'data-test-id': o.S7.CAROUSEL_WITH_ARROWS,
                        children: [
                            (0, i.jsx)('div', { className: y().list, children: L }),
                            !A &&
                                (0, i.jsx)(p.X, {
                                    className: (0, l.$)(y().buttons, v),
                                    carouselRef: T,
                                    backwardControlClassName: y().control,
                                    forwardControlClassName: y().control,
                                    withSecondaryColor: x,
                                    buttonSize: f,
                                    buttonVariant: P,
                                }),
                        ],
                    });
                }),
                v = (0, n.forwardRef)((e, t) => (0, i.jsx)(h, { forwardRef: t, ...e }));
        },
        53158: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => v });
            var i = a(88800),
                l = a(84961),
                r = a(53548),
                s = a(18755),
                n = a(631),
                o = a(38147),
                c = a(72288),
                d = a(69704),
                u = a(78101),
                m = a(8655);
            let p = (e, t) => (t === m.S.Dark ? Math.floor(0.8 * e) : Math.min(255, Math.floor(e + (255 - e) * 0.3))),
                _ = (e) => e.toString(16).padStart(2, '0');
            var y = a(82712),
                g = a(92847);
            let h = (e) =>
                    (0, y.m)(e) &&
                    (e.type === g.k.PLAYLIST_GRADIENT || e.type === g.k.AXE_GRADIENT) &&
                    'object' == typeof e.payload &&
                    null !== e.payload &&
                    !Array.isArray(e.payload) &&
                    'color' in e.payload,
                v = (0, l.PA)((e) => {
                    let { children: t, containerId: a, expectedType: l } = e,
                        {
                            advertBanners: {
                                banners: { brandedPlaylistBanner: m, brandedEntityAxeBanner: y },
                            },
                        } = (0, c.g)(),
                        { theme: v } = (0, d.W)(),
                        f = (0, r.useContext)(u.G),
                        [P, x] = (0, r.useState)(null),
                        A = (0, s.c)((e) => {
                            (0, n.f)(e, a, h) && e.data.type === l && x(e.data);
                        });
                    (0, r.useEffect)(
                        () => (
                            window.addEventListener('message', A),
                            () => {
                                window.removeEventListener('message', A);
                            }
                        ),
                        [A],
                    );
                    let T = l === g.k.PLAYLIST_GRADIENT && m.isVisible && m.type !== o.h.EMPTY,
                        b = l === g.k.AXE_GRADIENT && y.isVisible && y.type !== o.h.EMPTY,
                        k = T || b,
                        C = (0, r.useMemo)(() => {
                            if (void 0 === (null == P ? void 0 : P.payload.color)) return {};
                            let e = {
                                '--entity-branding-gradient-color-from':
                                    y.isVisible && y.type !== o.h.EMPTY && v
                                        ? ((e, t) => {
                                              let a = e.replace('#', '');
                                              if (
                                                  (3 === a.length &&
                                                      (a = a
                                                          .split('')
                                                          .map((e) => e + e)
                                                          .join('')),
                                                  6 !== a.length)
                                              )
                                                  return e;
                                              let i = parseInt(a.substring(0, 2), 16),
                                                  l = parseInt(a.substring(2, 4), 16),
                                                  r = parseInt(a.substring(4, 6), 16),
                                                  s = p(i, t),
                                                  n = p(l, t),
                                                  o = p(r, t);
                                              return '#'.concat(_(s)).concat(_(n)).concat(_(o));
                                          })(P.payload.color, v)
                                        : P.payload.color,
                                '--entity-branding-gradient-color-to': 'transparent',
                            };
                            return null === P.payload.button
                                ? e
                                : {
                                      ...e,
                                      '--entity-branding-button-background-color': P.payload.button.backgroundColor,
                                      '--entity-branding-button-text-color': P.payload.button.textColor,
                                  };
                        }, [null == P ? void 0 : P.payload.color, null == P ? void 0 : P.payload.button, v, y.isVisible, y.type]),
                        S = (0, r.useMemo)(() => (k && null !== P ? { data: { type: P.type, style: C, button: P.payload.button }, isEnabled: k } : f), [P, C, k, f]);
                    return (0, i.jsx)(u.G.Provider, { value: S, children: t });
                });
        },
        53470: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { $: () => i }),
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
                })(i || (i = {})));
        },
        55196: (e) => {
            e.exports = { root: 'PlaylistPageItemEditorialBeforeTitle_root__DcMpV', major: 'PlaylistPageItemEditorialBeforeTitle_major__lifWe' };
        },
        61166: (e, t, a) => {
            'use strict';
            a.d(t, { P: () => l, l: () => i });
            let i = 'yandex_rtb',
                l = 256152;
        },
        62115: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => i });
            let i = 1e3;
        },
        62635: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => s });
            var i = a(5332),
                l = a(88542),
                r = a(53548),
                s = (e) => {
                    let [t, a] = (0, l.d)(),
                        [s, n] = (0, r.useState)(),
                        o = (0, r.useCallback)(() => {
                            let e = t?.getBoundingClientRect();
                            e && n(e.y);
                        }, [t]);
                    return ((0, r.useLayoutEffect)(o), (0, i.L)({ onScroll: o, elementRef: e }), { forceUpdateRefCallback: a, offsetY: s });
                };
        },
        63449: (e, t, a) => {
            'use strict';
            a.d(t, { n: () => r });
            var i = a(72288),
                l = a(97956);
            let r = () => {
                var e, t, a;
                let { user: r, experiments: s, settings: n } = (0, i.g)();
                return (
                    !s.checkExperiment(l.z.WebNextDisableCollection, 'on') &&
                    !(null == (e = n.browserInfo) ? void 0 : e.isTouch) &&
                    r.isAuthorized &&
                    !r.hasPlus &&
                    (null == (a = s.getExperiment(l.z.WebNextDesktopWebFreemium)) || null == (t = a.value) ? void 0 : t.closeCollection) === 'on'
                );
            };
        },
        68436: (e, t, a) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }), (t._Parser = t.parse = void 0));
            var i = a(88092);
            ((t.parse = function () {
                throw Error("You're trying to format an uncompiled message with react-intl without parser, please import from 'react-intl' instead");
            }),
                i.__exportStar(a(45700), t),
                (t._Parser = void 0));
        },
        68567: (e) => {
            e.exports = { root: 'ContextMenuPlaylistPrivacyItem_root__kz3gc', caption: 'ContextMenuPlaylistPrivacyItem_caption__0VuXh' };
        },
        74973: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => r });
            var i = a(53548),
                l = a(78101);
            let r = () => (0, i.useContext)(l.G);
        },
        75470: (e) => {
            e.exports = {
                root: 'PlaylistPageDnDList_root__6Fryw',
                draggableItemWrapper: 'PlaylistPageDnDList_draggableItemWrapper__vvEWL',
                dots: 'PlaylistPageDnDList_dots__F4qh2',
                noHoverItem: 'PlaylistPageDnDList_noHoverItem__dbPTH',
            };
        },
        78101: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => i });
            let i = (0, a(53548).createContext)({ data: null, isEnabled: !1 });
        },
        79225: (e) => {
            e.exports = {
                cancelIcon: 'DownloadButton_cancelIcon__MR36M',
                root_downloading: 'DownloadButton_root_downloading__H8Eh7',
                root: 'DownloadButton_root__AU5eq',
                downloadingProgress: 'DownloadButton_downloadingProgress__eenjt',
                progress: 'DownloadButton_progress__MM72T',
                progressText: 'DownloadButton_progressText__aQ12B',
                downloadedIcon: 'DownloadButton_downloadedIcon__tETl2',
            };
        },
        79418: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => g });
            var i = a(88800),
                l = a(65724),
                r = a(61013),
                s = a(53548);
            let n = (e) => {
                    let { style: t, forwardRef: a, context: l, ...r } = e,
                        s = (null == l ? void 0 : l.listAriaLabel) || void 0,
                        n = (null == l ? void 0 : l.listRole) || 'region';
                    return (0, i.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: n, 'aria-label': s, style: { ...t }, ref: a, ...r });
                },
                o = (0, s.forwardRef)((e, t) => (0, i.jsx)(n, { forwardRef: t, ...e }));
            var c = a(16434),
                d = a.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: a, withFooter: r, withHeader: s, withForceScroll: n, ...o } = e;
                    return (0, i.jsx)('div', {
                        className: (0, l.$)(d().scroller, { [d().scroller_withFooter]: r, [d().scroller_withHeader]: s, [d().scroller_withForceScroll]: n }),
                        style: { ...t },
                        ref: a,
                        ...o,
                        tabIndex: -1,
                    });
                },
                m = (0, s.forwardRef)((e, t) => (0, i.jsx)(u, { forwardRef: t, ...e }));
            var p = a(11689),
                _ = a(75151);
            let y = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: a,
                            onRangeHandler: l,
                            debounceDurationInMs: r = 100,
                            totalCount: n = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [m, y] = (0, s.useState)(null),
                        g = (0, s.useMemo)(
                            () =>
                                (0, p.A)((e) => {
                                    if ((null == l || l(e), o.length > 0 && y(e), t && a)) {
                                        let i = Math.floor(e.endIndex / t) + 1,
                                            l = Math.floor(e.startIndex / t);
                                        for (let e = l; e < i; e++) a(e);
                                    }
                                }, r),
                            [r, l, t, a, o],
                        );
                    (0, s.useEffect)(() => {
                        o.length > 0 && m && g(m);
                    }, o);
                    let h = (0, s.useMemo)(() => {
                        if (c)
                            return (0, p.A)((e) => {
                                c(e);
                            }, r);
                    }, [c, r]);
                    return (0, i.jsx)(_.sN, { ref: d, rangeChanged: g, totalCount: n, endReached: h, ...u });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: a,
                            onGetDataByPage: n,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: p,
                            listClassName: _,
                            overscan: g = 700,
                            pageSize: h = 20,
                            totalCount: v,
                            totalRequests: f,
                            debounceDurationInMs: P,
                            initialItemCount: x,
                            minInitialItemCount: A = 20,
                            handleRef: T,
                            alwaysShowScrollbar: b = !1,
                            testId: k,
                            isMobileLayout: C = !1,
                            shouldTriggerRangeChangedOn: S,
                            ...I
                        } = e,
                        [E, N] = (0, s.useState)(!1),
                        L = (0, s.useMemo)(
                            () =>
                                (0, r.A)((e) => {
                                    N(e);
                                }, 100),
                            [],
                        ),
                        j = (0, s.useMemo)(() => {
                            var e, t;
                            return C
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == a ? void 0 : a.List) ? e : o,
                                      Item: null == a ? void 0 : a.Item,
                                      ScrollSeekPlaceholder: null == a ? void 0 : a.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == a ? void 0 : a.List) ? t : o,
                                      Item: null == a ? void 0 : a.Item,
                                      Header: null == a ? void 0 : a.Header,
                                      Footer: null == a ? void 0 : a.Footer,
                                      ScrollSeekPlaceholder: null == a ? void 0 : a.ScrollSeekPlaceholder,
                                  };
                        }, [a, f, C]),
                        R = x ? Math.min(x, A) : void 0;
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(d().root, { [d().root_scrolling]: E || b, [d().root_notScrolling]: !E && !b }, t),
                        'data-test-id': k,
                        children: [
                            C && (null == a ? void 0 : a.Header) && a.Header(),
                            (0, i.jsx)(y, {
                                overscan: g,
                                components: j,
                                listClassName: _,
                                itemClassName: u,
                                isScrolling: L,
                                itemContent: p,
                                scrollerRef: T,
                                totalCount: v,
                                pageSize: h,
                                onPageHandler: n,
                                onRangeHandler: c,
                                debounceDurationInMs: P,
                                initialItemCount: R,
                                shouldTriggerRangeChangedOn: S,
                                ...I,
                            }),
                            C && (null == a ? void 0 : a.Footer) && a.Footer(),
                        ],
                    });
                };
        },
        80527: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => s, E9: () => c, KZ: () => o, LB: () => n, RA: () => l, kz: () => r, r_: () => d, w_: () => i });
            let i = { pp: 'g', ps: 'clni', p2: 'jjwl', puid1: '', puid2: '', puid3: '' },
                l = { pp: 'g', ps: 'clni', p2: 'jjzh', puid1: '', puid2: '', puid3: '' },
                r = { p1: 'dkreo', p2: 'jozm', puid1: '', puid2: '', puid3: '' },
                s = { p1: 'dlnfl', p2: 'jpzb', puid1: '', puid2: '', puid3: '' },
                n = 'adfox_173998931315812570',
                o = 'adfox_174043316511852570',
                c = 'adfox_176504636866914259',
                d = 'adfox_176053846725924259';
        },
        80715: (e, t, a) => {
            'use strict';
            a.d(t, { E: () => u });
            var i = a(88800),
                l = a(53548),
                r = a(80822),
                s = a(48686),
                n = a(94394),
                o = a(47934),
                c = a(43861);
            let d = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: a,
                        isShimmerActive: l,
                        title: d,
                        description: u,
                        playlists: m,
                        containerClassName: p,
                        className: _,
                        headerClassName: y,
                        viewAllActionLink: g,
                        headingVariant: h,
                        shouldSendAnalyticsOnLoaded: v,
                        playbackBlockId: f,
                        ...P
                    } = e;
                    return (
                        (0, s.W)({ enabled: !!v && !a }),
                        (0, i.jsx)(o.O, {
                            isShimmerVisible: a,
                            isShimmerActive: l,
                            className: _,
                            headerClassName: y,
                            containerClassName: p,
                            ref: t,
                            title: d,
                            description: u,
                            viewAllActionLink: g,
                            headingVariant: h,
                            ...P,
                            children:
                                null == m
                                    ? void 0
                                    : m.map((e, t) =>
                                          (0, i.jsx)(
                                              n.B,
                                              {
                                                  objectType: r.DomainObjectType.Playlist,
                                                  objectId: e.id,
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, i.jsx)(c.B, { playlist: e, contentLinesCount: 3, playbackBlockId: f }),
                                              },
                                              e.key,
                                          ),
                                      ),
                        })
                    );
                },
                u = (0, l.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        80921: (e) => {
            e.exports = {
                root: 'EmptyPlaylistBlock_root__wpA0j',
                iconBackground: 'EmptyPlaylistBlock_iconBackground__pnUlz',
                title: 'EmptyPlaylistBlock_title__pQQLf',
                subtitle: 'EmptyPlaylistBlock_subtitle__P4Q7x',
            };
        },
        81192: (e) => {
            e.exports = {
                control: 'CarouselWithArrows_control__3uyYB',
                list: 'CarouselWithArrows_list__2f6lz',
                buttons: 'CarouselWithArrows_buttons__fW_Dp',
                root: 'CarouselWithArrows_root__RreSk',
                root_arrowLeft_hidden: 'CarouselWithArrows_root_arrowLeft_hidden__WmoMn',
                root_arrowRight_hidden: 'CarouselWithArrows_root_arrowRight_hidden__sQTGA',
                root_arrow_hidden: 'CarouselWithArrows_root_arrow_hidden__sltkz',
                control_left: 'CarouselWithArrows_control_left__GrTcO',
                control_right: 'CarouselWithArrows_control_right__Si_BV',
                root_carouselBetweenArrows: 'CarouselWithArrows_root_carouselBetweenArrows___aN_d',
                wrapper: 'CarouselWithArrows_wrapper__Kezgl',
                carousel: 'CarouselWithArrows_carousel__gm5sM',
                important: 'CarouselWithArrows_important__ZFlvq',
            };
        },
        82499: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => u });
            var i = a(53548),
                l = a(97342),
                r = a(58779),
                s = a(98504),
                n = a(21450),
                o = a(64179),
                c = a(21646),
                d = a(61647);
            let u = (0, r.n)({ event: 'Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, i.useContext)(n.I),
                    { hash: t } = (0, o.g)(),
                    { screen: a, tab: r } = (0, c.j)();
                return (0, d.c)((i) => {
                    if (!e || !a || void 0 === t) return;
                    let n = i.pageId ?? a.pageId;
                    (0, l.ID)(e, {
                        pageStyle: a.pageStyle,
                        pagePlacement: a.pagePlacement,
                        skeletonId: a.skeletonId,
                        mainObjectType: a.mainObjectType,
                        mainObjectId: a.mainObjectId,
                        ...(r ?? s.Ve),
                        ...i,
                        hash: t,
                        pageId: n,
                        from: i.from ?? a.pageId,
                    });
                });
            });
        },
        82712: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => i });
            let i = (e) => 'object' == typeof e && null !== e && !Array.isArray(e) && 'source' in e && 'adfox' === e.source && 'type' in e && 'payload' in e;
        },
        86535: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => l });
            var i = a(64284),
                l = (function (e) {
                    return (
                        (e[(e.RUP_MAIN_RADIO = ''.concat(i.U.RUP, '_').concat(i.U.MAIN, '-').concat(i.U.RADIO))] = 'RUP_MAIN_RADIO'),
                        (e[(e.DISCOGRAPHY_CAROUSEL = ''.concat(i.U.DISCOGRAPHY, '_').concat(i.U.CAROUSEL))] = 'DISCOGRAPHY_CAROUSEL'),
                        (e[(e.ALBUMS_CAROUSEL = ''.concat(i.U.ALBUMS, '_').concat(i.U.CAROUSEL))] = 'ALBUMS_CAROUSEL'),
                        (e[(e.COMPILATIONS_CAROUSEL = ''.concat(i.U.COMPILATIONS, '_').concat(i.U.CAROUSEL))] = 'COMPILATIONS_CAROUSEL'),
                        (e[(e.PLAYLISTS_CAROUSEL = ''.concat(i.U.PLAYLISTS, '_').concat(i.U.CAROUSEL))] = 'PLAYLISTS_CAROUSEL'),
                        (e[(e.ARTISTS_CAROUSEL = ''.concat(i.U.ARTISTS, '_').concat(i.U.CAROUSEL))] = 'ARTISTS_CAROUSEL'),
                        (e[(e.CLIPS_CAROUSEL = ''.concat(i.U.CLIPS, '_').concat(i.U.CAROUSEL))] = 'CLIPS_CAROUSEL'),
                        (e[(e.DISCOVERY_BLOCK = ''.concat(i.U.DISCOVERY, '_').concat(i.U.BLOCK))] = 'DISCOVERY_BLOCK'),
                        (e[(e.PLAYLISTS_SIMILAR = ''.concat(i.U.PLAYLISTS, '_').concat(i.U.SIMILAR))] = 'PLAYLISTS_SIMILAR'),
                        (e[(e.SEARCH_HISTORY = ''.concat(i.U.SEARCH, '_').concat(i.U.HISTORY))] = 'SEARCH_HISTORY'),
                        (e[(e.PLAYLISTS_SIMILAR_PLAYLIST = ''.concat(i.U.PLAYLISTS, '_').concat(i.U.SIMILAR, '_').concat(i.U.PLAYLIST))] = 'PLAYLISTS_SIMILAR_PLAYLIST'),
                        (e[(e.SEARCH_BEST_RESULTS = ''.concat(i.U.SEARCH, '_').concat(i.U.BEST_RESULTS))] = 'SEARCH_BEST_RESULTS'),
                        (e[(e.SEARCH_OPEN_BEST_RESULTS = ''.concat(i.U.SEARCH, '_').concat(i.U.OPEN_BEST_RESULTS))] = 'SEARCH_OPEN_BEST_RESULTS'),
                        e
                    );
                })({});
        },
        88333: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { _: () => i }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(i || (i = {})));
        },
        88349: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => i });
            let i = (e) => {
                let t = e?.split(':')[0];
                return (t?.includes('.') && t?.split('.').pop()) || '';
            };
        },
        89021: (e) => {
            e.exports = { carousel: 'PlaylistFilters_carousel__pO6nw', carousel_noSmooth: 'PlaylistFilters_carousel_noSmooth__cqaBs' };
        },
        89068: (e) => {
            e.exports = {
                root: 'PlaylistPage_root__ajyaP',
                important: 'PlaylistPage_important__1Xpl5',
                wrapper: 'PlaylistPage_wrapper__XLjbD',
                averageColorBackground: 'PlaylistPage_averageColorBackground__3wEkw',
                content: 'PlaylistPage_content__T7zOm',
                brandedPlaylistBannerCreative: 'PlaylistPage_brandedPlaylistBannerCreative__fr6ZP',
            };
        },
        91370: (e) => {
            e.exports = {
                root: 'PlaylistPageDnDItemWrapper_root__eBm1E',
                inner: 'PlaylistPageDnDItemWrapper_inner__UXQZf',
                dragging: 'PlaylistPageDnDItemWrapper_dragging__Pl94m',
                dragOverlay: 'PlaylistPageDnDItemWrapper_dragOverlay__tWQut',
            };
        },
        91908: (e) => {
            e.exports = {
                root: 'PageHeaderPlaylistCover_root__Vdn75',
                coverButton: 'PageHeaderPlaylistCover_coverButton__dw0rj',
                root_hoverable: 'PageHeaderPlaylistCover_root_hoverable__ZeqpX',
                coverImage: 'PageHeaderPlaylistCover_coverImage__OC58K',
                backCoverColor: 'PageHeaderPlaylistCover_backCoverColor__7z3dk',
                button: 'PageHeaderPlaylistCover_button__vCYgD',
                fileUploadContainer: 'PageHeaderPlaylistCover_fileUploadContainer___JnqP',
                fileUploadContainer_hovered: 'PageHeaderPlaylistCover_fileUploadContainer_hovered__RtD_X',
                buttonContainer: 'PageHeaderPlaylistCover_buttonContainer__OkEaT',
                buttonContainer_withCursorPointer: 'PageHeaderPlaylistCover_buttonContainer_withCursorPointer__pnzha',
                formFile: 'PageHeaderPlaylistCover_formFile__1xnry',
            };
        },
        92847: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => i });
            var i = (function (e) {
                return ((e.PLAYLIST_GRADIENT = 'branded_playlist_gradient'), (e.AXE_GRADIENT = 'branded_axe_gradient'), e);
            })({});
        },
        95850: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => p });
            var i = a(88800),
                l = a(84961),
                r = a(53548),
                s = a(58390),
                n = a(38147),
                o = a(49518),
                c = a(65523),
                d = a(72288),
                u = a(8655),
                m = a(69704);
            let p = (0, l.PA)((e) => {
                let { className: t, ownerId: a, containerId: l, params: p, onLoad: _, onRender: y, onNoAds: g, onError: h } = e,
                    { user: v } = (0, d.g)(),
                    f = (0, s.usePathname)(),
                    P = (0, s.useSearchParams)(),
                    { create: x, destroy: A, initialize: T } = (0, o.s)(),
                    { theme: b } = (0, m.W)(),
                    k = (0, c.U)(),
                    C = (0, r.useRef)(!0),
                    S = { ...p };
                return (
                    (S.puid1 = v.advertRole),
                    (0, r.useEffect)(() => {
                        x({
                            ownerId: a,
                            containerId: l,
                            params: S,
                            insertionCodeParams: { darkTheme: b === u.S.Dark, additionalClasses: b ? [b] : [] },
                            onClose: () => {
                                k.log('[AdvertBanner] Close');
                            },
                            onLoad: (e) => {
                                if ((k.log('[AdvertBanner] Load', { data: e }), void 0 === e)) {
                                    null == _ || _(n.h.EMPTY);
                                    return;
                                }
                                if ((null == e ? void 0 : e.bundleName) === 'banner.direct') {
                                    null == _ || _(n.h.DIRECT);
                                    return;
                                }
                                null == _ || _(n.h.CREATIVE);
                            },
                            onRender: () => {
                                (k.log('[AdvertBanner] Render'), null == y || y());
                            },
                            onStub: () => {
                                (k.log('[AdvertBanner] Stub'), null == g || g());
                            },
                            onError: (e) => {
                                (k.log('[AdvertBanner] Error', { error: e }), null == h || h());
                            },
                        });
                    }, []),
                    (0, r.useEffect)(() => {
                        if (C.current) {
                            C.current = !1;
                            return;
                        }
                        (k.log('[AdvertBanner] Destroy'), A(l), k.log('[AdvertBanner] Initialize'), T(l));
                    }, [f, P, l, A, T, k]),
                    (0, i.jsx)('div', { id: l, className: t, tabIndex: -1, 'aria-hidden': !0 })
                );
            });
        },
        96827: (e) => {
            e.exports = {
                playButtonCell: 'TrackPlaylistAddition_playButtonCell__Ocnhq',
                controls: 'TrackPlaylistAddition_controls__S346Y',
                button: 'TrackPlaylistAddition_button__fsY9k',
            };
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

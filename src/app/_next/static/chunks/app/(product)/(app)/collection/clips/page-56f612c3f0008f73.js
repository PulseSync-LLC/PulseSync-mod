(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6363, 9923],
    {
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
        7555: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => c });
            var i,
                s = r(53548),
                o = {
                    5881: (e, t, r) => {
                        function i() {
                            for (var e, t, r = 0, i = ''; r < arguments.length;)
                                (e = arguments[r++]) &&
                                    (t = (function e(t) {
                                        var r,
                                            i,
                                            s = '';
                                        if ('string' == typeof t || 'number' == typeof t) s += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (r = 0; r < t.length; r++) t[r] && (i = e(t[r])) && (s && (s += ' '), (s += i));
                                            else for (r in t) t[r] && (s && (s += ' '), (s += r));
                                        return s;
                                    })(e)) &&
                                    (i && (i += ' '), (i += t));
                            return i;
                        }
                        (r.r(t), r.d(t, { clsx: () => i, default: () => s }));
                        let s = i;
                    },
                    2095: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => i }));
                        let i = {
                            root: 'qaIScXjx1qyXuaIHXQIo',
                            root_radius_xs: 'wdE2qVRIlWUesuBfzCis',
                            root_radius_s: '_7gw1qGE6BeUAdSMbhRx',
                            root_radius_m: 'emVxQKB1wJc9FwuIBG8o',
                            root_radius_l: 'NFJAa_h_EAjwQVY7bU5J',
                            root_radius_xl: 'SRpgu5IgfEGM_VHllm_6',
                            root_radius_round: 'QIWoHHDozGGG5w2JYImt',
                            root_withShadow: 'gtfPudKIIbfkwmuOBzwI',
                            root_variant_default: 'ZcpulvHgF_wsgzB8Hye9',
                            root_variant_outline: 'kPFFrHHxF3SOjiETAE6Q',
                        };
                    },
                    9097: (e, t) => {
                        var r = Symbol.for('react.transitional.element');
                        function i(e, t, i) {
                            var s = null;
                            if ((void 0 !== i && (s = '' + i), void 0 !== t.key && (s = '' + t.key), 'key' in t))
                                for (var o in ((i = {}), t)) 'key' !== o && (i[o] = t[o]);
                            else i = t;
                            return { $$typeof: r, type: e, key: s, ref: void 0 !== (t = i.ref) ? t : null, props: i };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = i), (t.jsxs = i));
                    },
                    4377: (e, t, r) => {
                        e.exports = r(9097);
                    },
                    6009: function (e, t, r) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Paper = void 0));
                        let s = r(4377),
                            o = r(5881),
                            l = r(810),
                            a = i(r(2095)),
                            n = (e) => {
                                let { forwardRef: t, radius: r, variant: i = 'default', children: l, className: n, withShadow: c, style: d, ...u } = e;
                                return (0, s.jsx)('div', {
                                    className: (0, o.clsx)(
                                        a.default.root,
                                        a.default['root_radius_'.concat(r)],
                                        a.default['root_variant_'.concat(i)],
                                        { [a.default.root_withShadow]: c },
                                        n,
                                    ),
                                    style: d,
                                    ref: t,
                                    ...u,
                                    children: l,
                                });
                            };
                        t.Paper = (0, l.forwardRef)((e, t) => (0, s.jsx)(n, { forwardRef: t, ...e }));
                    },
                    810: (e) => {
                        e.exports = i || (i = r.t(s, 2));
                    },
                },
                l = {};
            function a(e) {
                var t = l[e];
                if (void 0 !== t) return t.exports;
                var r = (l[e] = { exports: {} });
                return (o[e].call(r.exports, r, r.exports, a), r.exports);
            }
            ((a.d = (e, t) => {
                for (var r in t) a.o(t, r) && !a.o(e, r) && Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
            }),
                (a.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (a.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var n = {};
            (() => {
                (Object.defineProperty(n, 'U', { value: !0 }), (n.X = void 0));
                var e = a(6009);
                Object.defineProperty(n, 'X', {
                    enumerable: !0,
                    get: function () {
                        return e.Paper;
                    },
                });
            })();
            var c = n.X;
            n.U;
        },
        7628: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => p });
            var i = r(88800),
                s = r(74648),
                o = r(58390),
                l = r(17392),
                a = r(29993),
                n = r(96817),
                c = r(29504),
                d = r(99890),
                u = r(4086),
                _ = r(41928);
            let p = (e) => {
                let { size: t = 'm', variant: r = 'default', color: p = 'primary', withRipple: m = !0, buttonText: h, isBlock: f, key: v, className: x } = e,
                    C = (0, o.useRouter)(),
                    g = (0, _.N)().get(u.QG),
                    S = (0, a.c)(() => {
                        g.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), C.push(g.authorizationUrl));
                    });
                return (0, i.jsx)(
                    n.$,
                    {
                        onClick: S,
                        className: x,
                        isBlock: f,
                        color: p,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: m,
                        'data-test-id': l.S7.UNAUTHORIZED_BUTTON,
                        children: h || (0, i.jsx)(c.HL, { variant: 'div', size: 'l', lineClamp: 1, children: (0, i.jsx)(s.A, { id: 'authorization.enter-button' }) }),
                    },
                    v,
                );
            };
        },
        7857: (e) => {
            e.exports = { root: 'ClipsCarousel_root__r1mGp', controls: 'ClipsCarousel_controls__nZB6r' };
        },
        8299: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => s });
            var i = r(58217);
            let s = (e) => {
                let { clip: t, callback: r, disclaimerRejectHandler: s } = e;
                return (0, i.l)({ entity: t, callback: r, onReject: s, modalBehavior: { closeOnOutside: !1, closeOnEscape: !1 }, preventDefaultWhenSafe: !0 });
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
        10270: (e, t, r) => {
            'use strict';
            r.d(t, { r: () => c });
            var i = r(56949),
                s = r(53548),
                o = r(29993),
                l = r(44230),
                a = r(72288);
            let n = { width: 400, height: 400 },
                c = (e) => {
                    let { count: t, getEstimateSize: r, getItemKey: c, gap: d, containerRef: u, overscan: _ = 2, useVirtualizerMeasurement: p } = e,
                        {
                            settings: { isMobile: m },
                        } = (0, a.g)(),
                        { contentScrollRef: h } = (0, l.g)(),
                        f = (0, s.useRef)(new Map()),
                        v = (0, s.useRef)(void 0),
                        x = {
                            count: t,
                            gap: d,
                            getItemKey: c,
                            estimateSize: (e) => {
                                let t = f.current.get(String(e));
                                return null != t ? t : r(e);
                            },
                            overscan: _,
                            initialRect: n,
                            isScrollingResetDelay: 50,
                            scrollMargin: ((e, t, r, i) => {
                                if (!t) return 0;
                                let s = t.getBoundingClientRect().top;
                                return e && 1 ? s + window.scrollY : !e && r ? s - (i ? r.getBoundingClientRect().top + r.clientTop : 0) + r.scrollTop : 0;
                            })(m, u, h, p),
                        },
                        C = (0, i.XW)(x),
                        g = (0, i.Te)({ ...x, getScrollElement: () => h, initialOffset: null == h ? void 0 : h.scrollTop }),
                        S = m ? C : g;
                    p &&
                        (S.shouldAdjustScrollPositionOnItemSizeChange = (e) => {
                            let { scrollElement: t } = S;
                            if (!t) return !1;
                            let r = 'scrollY' in t ? t.scrollY : t.scrollTop;
                            return e.start < r && e.end <= r;
                        });
                    let b = (0, o.c)(() => {
                        S.measure();
                    });
                    return (
                        (0, s.useEffect)(() => {
                            p ||
                                v.current ||
                                (v.current = new ResizeObserver((e) => {
                                    let t = !1;
                                    (e.forEach((e) => {
                                        let r = e.target.getAttribute('data-index');
                                        if (e.target && r) {
                                            let i = e.contentRect.height;
                                            i && i !== f.current.get(r) && (f.current.set(r, e.contentRect.height), (t = !0));
                                        }
                                    }),
                                        t && b());
                                }));
                        }, [b, p]),
                        { virtualizer: S, resizeObserver: v.current }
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
        13946: (e, t, r) => {
            'use strict';
            r.d(t, { i: () => z });
            var i = r(88800),
                s = r(65724),
                o = r(84961),
                l = r(53548),
                a = r(79070),
                n = r(17610),
                c = r(24548),
                d = r(29993),
                u = r(72288),
                _ = r(35994);
            let p = (e, t) => {
                let { withLink: r, separator: i } = t,
                    s = r && !e.various ? (0, _.R)(e.id) : null;
                return { artist: e, name: e.name, separator: i, link: s };
            };
            var m = r(21010),
                h = r.n(m),
                f = r(17392),
                v = r(29504),
                x = r(91292),
                C = r(50987),
                g = r(7356),
                S = r(67618),
                b = r(78940),
                y = r(55693),
                A = r(58217);
            let k = (0, o.PA)((e) => {
                    let { item: t, linkClassName: r, captionClassName: s, captionSize: o = 'm', allArtistsTitle: l, withCustomTooltip: a, hoverSettings: c } = e,
                        {
                            name: _,
                            link: p,
                            title: m,
                            ariaLabel: h,
                            tooltipText: k,
                            isTooltipEnabled: E,
                            handleNavigate: j,
                        } = ((e) => {
                            var t, r;
                            let { item: i, allArtistsTitle: s, withCustomTooltip: o } = e,
                                { formatMessage: l } = (0, C.A)(),
                                a = ((e, t) => {
                                    let { item: r, allArtistsTitle: i, withCustomTooltip: s } = e,
                                        o = i || r.name;
                                    return {
                                        ...r,
                                        title: s ? void 0 : o,
                                        ariaLabel: r.link ? t({ id: 'entity-names.artist-name' }, { artistName: r.name }) : void 0,
                                        tooltipText: o,
                                        isTooltipEnabled: !i && s,
                                    };
                                })({ item: i, allArtistsTitle: s, withCustomTooltip: o }, l),
                                {
                                    track: n,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                _ = (0, b.Z)(null != (r = null == (t = a.link) ? void 0 : t.href) ? r : a.artist.url),
                                { sendNavigateSearchFeedback: p } = (0, y.z)(),
                                m = (0, S.S)(),
                                h = (0, d.c)((e) => {
                                    (c && n.isOpened && n.close(), _(e));
                                }),
                                f = ((e) => {
                                    let { artist: t, callback: r } = e,
                                        { currentTrackInfo: i, fullscreenPlayer: s, fullscreenVideoPlayer: o } = (0, u.g)(),
                                        { modal: l } = i;
                                    return (0, A.l)({
                                        entity: t,
                                        callback: r,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), l.isOpened && (i.reset(), l.close()), s.isOpened && s.close());
                                        },
                                        onAfterHandled: () => {
                                            o.modal.isOpened && (o.modal.close(), o.reset());
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: a.artist, callback: h }),
                                v = (0, d.c)((e) => {
                                    (m({ to: g.AppScreen.ArtistScreen }), null == p || p(), f(e));
                                });
                            return { ...a, handleNavigate: v };
                        })({ item: t, allArtistsTitle: l, withCustomTooltip: a });
                    return p
                        ? (0, i.jsx)(x.N, {
                              ...p,
                              'aria-label': h,
                              className: r,
                              onClick: j,
                              title: m,
                              'data-test-id': f.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, i.jsx)(n.m_, {
                                  enabled: E,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: k,
                                  hoverSettings: c,
                                  children: (0, i.jsx)(v.HL, { variant: 'span', type: 'entity', size: o, weight: 'medium', className: s, children: _ }),
                              }),
                          })
                        : (0, i.jsx)(n.m_, {
                              enabled: E,
                              offsetOptions: 4,
                              placement: 'top',
                              text: k,
                              hoverSettings: c,
                              children: (0, i.jsx)(v.HL, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: o,
                                  weight: 'medium',
                                  className: s,
                                  title: m,
                                  'data-test-id': f.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: _,
                              }),
                          });
                }),
                E = (e) => {
                    let { group: t, linkClassName: r, captionClassName: s, captionSize: o, allArtistsTitle: a, withCustomTooltip: n, hoverSettings: c } = e;
                    return (0, i.jsxs)(i.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, i.jsx)(k, {
                                item: t.primary,
                                linkClassName: r,
                                captionClassName: s,
                                captionSize: o,
                                allArtistsTitle: a,
                                withCustomTooltip: n,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, i.jsxs)(
                                    l.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, i.jsx)(k, {
                                                item: e,
                                                linkClassName: r,
                                                captionClassName: s,
                                                captionSize: o,
                                                allArtistsTitle: a,
                                                withCustomTooltip: n,
                                                hoverSettings: c,
                                            }),
                                        ],
                                    },
                                    e.artist.id,
                                ),
                            ),
                        ],
                    });
                };
            var j = r(74648),
                R = r(65453);
            let L = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: r, handleOnSpoilerClick: o } = e;
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        ' ',
                        (0, i.jsx)(R.N, {
                            role: 'button',
                            href: '',
                            className: (0, s.$)(h().spoiler, r),
                            onClick: o,
                            rel: 'nofollow',
                            'data-test-id': f.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, i.jsx)(j.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var I = r(61013),
                N = r(87819),
                O = r(40634),
                T = r(48468),
                P = r.n(T);
            let w = (0, o.PA)((e) => {
                    let { label: t, artists: r, forwardRef: s } = e;
                    return (0, i.jsxs)(n.m_, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, N.safePolygon)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, i.jsx)('div', { ref: s, children: t }),
                            (0, i.jsx)(n.ZI, { className: P().tooltipContent, children: r.map((e) => (0, i.jsx)(O.V, { artist: e, className: P().artistItem }, e.id)) }),
                        ],
                    });
                }),
                M = (0, l.forwardRef)((e, t) => (0, i.jsx)(w, { forwardRef: t, ...e }));
            var D = r(19934),
                U = r(70396),
                H = r.n(U);
            let B = (0, o.PA)((e) => {
                    let { label: t, artists: r } = e,
                        { formatMessage: o } = (0, C.A)();
                    return (0, i.jsx)(D.W1, {
                        isMobile: !0,
                        className: (0, s.$)(H().root, H().important),
                        label: t,
                        ariaLabel: o({ id: 'interface-actions.context-menu-artists' }),
                        children: r.map((e) => (0, i.jsx)(O.V, { artist: e }, e.id)),
                    });
                }),
                W = (0, o.PA)((e) => {
                    let { artists: t = [], label: r, labelRef: s } = e,
                        [o, n] = (0, l.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        _ = (0, d.c)(() => {
                            let e = s.current;
                            e && n(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        p = (0, a.L)(() =>
                            (0, I.A)(() => {
                                _();
                            }, 100),
                        );
                    if (
                        ((0, l.useEffect)(
                            () => (
                                window.addEventListener('resize', p),
                                _(),
                                () => {
                                    window.removeEventListener('resize', p);
                                }
                            ),
                            [p, _],
                        ),
                        (0, l.useEffect)(() => {
                            _();
                        }, [t, _]),
                        0 !== t.length)
                    )
                        return (o || c) && (!c || 1 !== t.length) ? (c ? (0, i.jsx)(B, { artists: t, label: r }) : (0, i.jsx)(M, { artists: t, label: r })) : r;
                }),
                z = (0, o.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: r,
                            spoilerClassName: o,
                            linkClassName: _,
                            captionClassName: m,
                            captionSize: f,
                            variant: v = 'breakAll',
                            spoilerComponent: x,
                            ...C
                        } = e,
                        g = ((e) => {
                            var t, r, i;
                            let { separator: s, visibleArtistsCount: o, withLink: a, withComposer: n, artistIdWithoutLink: c, withContextMenu: _ } = e,
                                m = null != (t = e.artists) ? t : [],
                                h = null == (r = e.withAllArtistsTitle) || r,
                                f = null == (i = e.withCustomTooltip) || i,
                                v = (0, l.useRef)(null),
                                [x, C] = (0, l.useState)(!1),
                                {
                                    settings: { isMobile: g },
                                } = (0, u.g)(),
                                S = ((!g || 1 === m.length) && _) || !_,
                                b = ((e, t) => {
                                    var r, i, s;
                                    let o = null == (r = null == t ? void 0 : t.withComposer) || r,
                                        l = null == (i = null == t ? void 0 : t.withLink) || i,
                                        a = null != (s = null == t ? void 0 : t.separator) ? s : ', ',
                                        n = e
                                            .flatMap((e) => {
                                                var t;
                                                let r = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...r];
                                            })
                                            .join(a),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: r, withComposer: i } = t;
                                            return {
                                                visibleArtists: (r ? e.slice(0, r) : e).filter((e) => i || !e.isComposer),
                                                hiddenArtistsCount: r && r < e.length ? e.length - r : 0,
                                            };
                                        })(e, { withComposer: o, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, r) =>
                                            ((e, t) => {
                                                var r;
                                                let { withLink: i, separator: s, isFirst: o } = t;
                                                return {
                                                    primary: p(e, { withLink: i, separator: o ? void 0 : s }),
                                                    decomposed: (null != (r = e.decomposed) ? r : []).map((e) => {
                                                        let t = s ? e.separator : '';
                                                        return p(e, { withLink: i, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: l && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: a, isFirst: 0 === r }),
                                        ),
                                        allArtistsTitle: n,
                                        hiddenArtistsCount: d,
                                    };
                                })(m, { separator: s, visibleArtistsCount: x ? void 0 : o, withComposer: n, withLink: !!S && a, artistIdWithoutLink: c }),
                                y = h ? b.allArtistsTitle : '',
                                A = (0, d.c)((e) => {
                                    (C(!0), e.preventDefault());
                                });
                            return {
                                artists: m,
                                groups: b.groups,
                                hiddenArtistsCount: b.hiddenArtistsCount,
                                allArtistsTitle: y,
                                withCustomTooltip: f,
                                withContextMenu: _,
                                labelRef: v,
                                handleOnSpoilerClick: A,
                                isTooltipEnabled: !!y && f && !_ && !g,
                                title: !y || f || _ ? void 0 : y,
                            };
                        })(C),
                        S = (0, a.L)(() =>
                            g.hiddenArtistsCount <= 0
                                ? null
                                : (0, l.isValidElement)(x)
                                  ? x
                                  : (0, i.jsx)(L, { spoilerClassName: o, spoilerArtistsCount: g.hiddenArtistsCount, handleOnSpoilerClick: g.handleOnSpoilerClick }),
                        ),
                        b = (0, i.jsx)(n.m_, {
                            referenceRef: g.labelRef,
                            enabled: g.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: g.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, i.jsxs)('div', {
                                style: r ? { WebkitLineClamp: r } : void 0,
                                className: (0, s.$)(h().root, h()['root_variant_'.concat(v)], { [h().root_clamp]: r && r > 0, [h().ellipsis]: !r }, t),
                                title: g.title,
                                children: [
                                    g.groups.map((e) =>
                                        (0, i.jsx)(
                                            E,
                                            {
                                                group: e,
                                                linkClassName: _,
                                                captionClassName: m,
                                                captionSize: f,
                                                allArtistsTitle: g.allArtistsTitle,
                                                withCustomTooltip: g.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    S,
                                ],
                            }),
                        });
                    return g.withContextMenu ? (0, i.jsx)(W, { labelRef: g.labelRef, artists: g.artists, label: b }) : b;
                });
        },
        16717: (e, t, r) => {
            'use strict';
            r.d(t, { J: () => l });
            var i = r(4370),
                s = r(34303),
                o = r(67174);
            let l = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    { href: r } = (0, o.u)(i.Z.video.href, { query: { [s.K.IDS]: e.join(','), [s.K.ACTIVE_INDEX]: String(t) } });
                return r;
            };
        },
        16782: (e) => {
            e.exports = {
                root: 'BlockHeader_root__j3mbg',
                titleIcon: 'BlockHeader_titleIcon__GQFEK',
                start: 'BlockHeader_start__ZrGP5',
                coverContainer: 'BlockHeader_coverContainer__lATZT',
                cover: 'BlockHeader_cover__koOXq',
                textContainer: 'BlockHeader_textContainer___2wn9',
                title: 'BlockHeader_title__5xlx6',
                description: 'BlockHeader_description__hAk9D',
                description_widthLimit: 'BlockHeader_description_widthLimit__CXxK1',
                linkContainer: 'BlockHeader_linkContainer__EuW_L',
                linkText: 'BlockHeader_linkText__Or6VB',
                heading: 'BlockHeader_heading__4iqvS',
                heading_notAvailable: 'BlockHeader_heading_notAvailable__r_dm1',
                shimmerCover: 'BlockHeader_shimmerCover__m2PJl',
                textShimmerContainer: 'BlockHeader_textShimmerContainer__hT_Zo',
                shimmerTitle: 'BlockHeader_shimmerTitle__kAkgm',
                shimmerDescription: 'BlockHeader_shimmerDescription__Bya4z',
            };
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18486: (e, t, r) => {
            'use strict';
            r.d(t, { T: () => C });
            var i = r(88800),
                s = r(65724),
                o = r(53548),
                l = r(7356),
                a = r(19548),
                n = r(67618),
                c = r(17392),
                d = r(52300),
                u = r(90688),
                _ = r(7555),
                p = r(19994),
                m = r(29504),
                h = r(91292),
                f = r(16782),
                v = r.n(f);
            let x = (e) => {
                    let {
                        className: t,
                        coverUrl: r,
                        labeledForId: f,
                        subTitle: x,
                        title: C,
                        description: g,
                        viewAllActionLink: S,
                        controls: b,
                        titleSize: y = 'm',
                        coverBackgroundColor: A,
                        coverRadius: k = 's',
                        titleClassName: E,
                        titleLineClamp: j,
                        fallbackIconVariant: R,
                        available: L = !0,
                        onViewAllAction: I,
                        titleChildren: N,
                        children: O,
                        headingRef: T,
                        coverContainerClassName: P,
                        headingVariant: w = 'h3',
                        withDescriptionWidthLimit: M = !0,
                        isShimmerVisible: D,
                        isShimmerActive: U,
                        withCover: H,
                        withDescription: B,
                        forwardRef: W,
                        shimmerCoverClassName: z,
                        shouldSendAnalyticsOnLoaded: Y,
                        ...F
                    } = e;
                    (0, a.W)({ enabled: !!Y });
                    let V = (0, o.useRef)(null),
                        K = r || H,
                        q = g || B,
                        X = (0, o.useCallback)(() => {
                            V.current && 'focus' in V.current && V.current.focus();
                        }, []),
                        Z = (0, n.S)(),
                        J = (0, o.useCallback)(() => {
                            I ? I() : Z({ to: l.AppScreen.Link });
                        }, [Z, I]),
                        G = (0, o.useMemo)(
                            () =>
                                C && S && L
                                    ? (0, i.jsxs)(h.N, {
                                          className: v().title,
                                          containerClassName: v().linkContainer,
                                          textClassName: v().linkText,
                                          icon: (0, i.jsx)(d.I, { className: v().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: S,
                                          onClick: J,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, i.jsx)(m.DZ, {
                                                  id: f,
                                                  className: (0, s.$)(v().heading, E),
                                                  variant: w,
                                                  size: y,
                                                  weight: 'bold',
                                                  lineClamp: j,
                                                  ref: T,
                                                  children: C,
                                              }),
                                              N,
                                          ],
                                      })
                                    : (0, i.jsxs)('div', {
                                          className: v().title,
                                          children: [
                                              (0, i.jsx)(m.DZ, {
                                                  id: f,
                                                  className: (0, s.$)(v().heading, E, { [v().heading_notAvailable]: !L }),
                                                  variant: w,
                                                  size: y,
                                                  weight: 'bold',
                                                  lineClamp: j,
                                                  ref: T,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: C,
                                              }),
                                              N,
                                          ],
                                      }),
                            [L, J, T, w, f, C, E, j, y, S, N],
                        ),
                        $ = (0, o.useMemo)(() => (B && D ? (0, i.jsx)(p.W, { isActive: U, className: v().shimmerDescription }) : g), [B, D, g, U]),
                        Q = (0, o.useMemo)(
                            () =>
                                H && D
                                    ? (0, i.jsx)(p.W, { isActive: U, className: (0, s.$)(v().shimmerCover, z), radius: 's' })
                                    : (0, i.jsx)(u._V, {
                                          src: r,
                                          fallbackIconVariant: R,
                                          style: { backgroundColor: A },
                                          className: v().cover,
                                          ref: V,
                                          onClick: X,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [A, r, R, X, U, D, z, H],
                        );
                    return (0, i.jsxs)('div', {
                        className: (0, s.$)(v().root, t),
                        ref: W,
                        ...F,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, i.jsxs)('div', {
                                className: v().start,
                                children: [
                                    K && (0, i.jsx)(_.t, { radius: k, className: (0, s.$)(v().coverContainer, P), children: Q }),
                                    (0, i.jsxs)('div', {
                                        className: v().textContainer,
                                        children: [
                                            x,
                                            G,
                                            q &&
                                                (0, i.jsx)(m.HL, {
                                                    id: ''.concat(f, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: M ? 2 : void 0,
                                                    className: (0, s.$)(v().description, { [v().description_widthLimit]: M }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: $,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            b || O,
                        ],
                    });
                },
                C = (0, o.forwardRef)((e, t) => (0, i.jsx)(x, { forwardRef: t, ...e }));
        },
        18610: (e, t, r) => {
            'use strict';
            r.d(t, { p: () => s });
            var i = r(53548);
            let s = () =>
                (0, i.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.pushState(t, '', e);
                    }
                }, []);
        },
        19446: (e, t, r) => {
            (Promise.resolve().then(r.bind(r, 57328)), Promise.resolve().then(r.bind(r, 70938)));
        },
        20585: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => i });
            var i = (function (e) {
                return ((e.TRAILER = 'TRAILER'), (e.ADVERT = 'ADVERT'), (e.CLIP = 'CLIP'), (e.PROMO_LANDING = 'PROMO_LANDING'), e);
            })({});
        },
        21010: (e) => {
            e.exports = {
                root_clamp: 'SeparatedArtists_root_clamp__SyvjM',
                root_variant_breakAll: 'SeparatedArtists_root_variant_breakAll__34YbW',
                root_variant_breakWord: 'SeparatedArtists_root_variant_breakWord__1sziE',
                ellipsis: 'SeparatedArtists_ellipsis__0SUCv',
            };
        },
        23471: (e) => {
            e.exports = {
                root: 'CollectionClipsPageClips_root__uB8s_',
                virtualScroll: 'CollectionClipsPageClips_virtualScroll__o3uWm',
                virtualItem: 'CollectionClipsPageClips_virtualItem__UDzx8',
                virtualItemRow: 'CollectionClipsPageClips_virtualItemRow__RPIOY',
                virtualItemRow_withTopBorder: 'CollectionClipsPageClips_virtualItemRow_withTopBorder__Q6k2l',
                virtualItemRow_withBottomBorder: 'CollectionClipsPageClips_virtualItemRow_withBottomBorder__D5Dep',
                clipsWillLike: 'CollectionClipsPageClips_clipsWillLike__IhK8Q',
            };
        },
        24548: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => i });
            let i = { delay: { open: 1e3, close: 0 } };
        },
        29831: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => s });
            var i = r(48987);
            let s = (e, t) => {
                let { seconds: r, hours: s, minutes: o } = (0, i.e)(e);
                return t({ id: 'time.hours-minutes-seconds' }, { hours: s, minutes: o, seconds: r });
            };
        },
        29832: (e, t, r) => {
            'use strict';
            r.d(t, { MN: () => d, hg: () => c });
            var i,
                s = r(53548),
                o = {
                    5881: (e, t, r) => {
                        function i() {
                            for (var e, t, r = 0, i = ''; r < arguments.length;)
                                (e = arguments[r++]) &&
                                    (t = (function e(t) {
                                        var r,
                                            i,
                                            s = '';
                                        if ('string' == typeof t || 'number' == typeof t) s += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (r = 0; r < t.length; r++) t[r] && (i = e(t[r])) && (s && (s += ' '), (s += i));
                                            else for (r in t) t[r] && (s && (s += ' '), (s += r));
                                        return s;
                                    })(e)) &&
                                    (i && (i += ' '), (i += t));
                            return i;
                        }
                        (r.r(t), r.d(t, { clsx: () => i, default: () => s }));
                        let s = i;
                    },
                    8765: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => i }));
                        let i = {
                            root: 'KL50tMDvfAdw_9MzcVht',
                            bottom: 'bL0wE1Bui8zpIZbvMVL3',
                            top: 'P6gOmyFtXyetUz0dqhF3',
                            bottom_left: 'RvWjZle1erRBXzJEF9Zj',
                            bottom_right: 'bBh7lvgdfF7bqNqlK78Q',
                            label: 'FgncHYHPDU14dLddn0wF',
                            controls: 'PBhQ1krUFiAybu_BS2YE',
                            controls_radius_default: 'cSCPJSa6Lx6OnpM4ljX9',
                            controls_radius_round: 'kHUOlGxOaBwL4P3jEBXU',
                            controls_visible: 'QZC5vQL9p11QsEkdkTtZ',
                        };
                    },
                    3550: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => i }));
                        let i = {
                            root: 'laBJlJAaqEVS0i_4Ot3l',
                            titleContainer: 'LmhA6nlLyzxwYIX31gYa',
                            wrapper: 'IO4kvpDGNI2J0CHwcKSf',
                            content: 'l8SktNpJd30JWp1owp_b',
                            content_left: 'Mb33JzAWx9EjbQAeScFt',
                            description: 'kbcBH9meMfY6Du_xQNnI',
                            content_center: 'Dp41JRuLGzwV3MHBYHMC',
                            content_right: 'eOsuNCgUirwAw16iUKLu',
                            title: 'FAmeEGy52GX1k0xZuPDn',
                            content_linesCount_1: 'Cfj1Wkh1bvQMCfk1mZwK',
                            content_linesCount_2: 'lV4OXsCTURC5K1s9Q5mx',
                            content_linesCount_3: 'PVBDIXF2RTUThmbNT9sV',
                            content_linesCount_4: 'ND4XIwkIYtNoU89EOISr',
                        };
                    },
                    4353: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => i }));
                        let i = { root: 'LizdJ2L0HW7JWOvPrfly' };
                    },
                    7319: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => i }));
                        let i = { root: 'eaYyesBmJL_NbkgoYR1c', focusable: 'uL1dD5rxgI4bPmfyMMe7' };
                    },
                    1246: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => i }));
                        let i = {
                            root_controls_xxs: 'tRaaBpDMg9Qu8v6gKjtn',
                            root_entity_xxs: 'M9zvtlcpLUVn6DKdcHhj',
                            root_text_xxs: 'ln0PYYwDmFnfYxCDJsFU',
                            root_controls_xs: 'n5AeWEsJC3_AYXcbK4Lt',
                            root_entity_xs: '__hrMKGmNbw54T54IUyh',
                            root_text_xs: 'SehSa7OyRpC2nzYTVb2Q',
                            root_controls_s: '_oBLf5gprWsKjCw4Ce58',
                            root_entity_s: 'mxSPe5xpZnie9gpIqacd',
                            root_text_s: 'Ai2iRN9elHpk_u5splD6',
                            root_controls_m: 'tk7ahHRDYXJMMB879KUA',
                            root_entity_m: 'Z_WIr2W8JU4MPQek3hgR',
                            root_text_m: 'g3qWNP6xl__7qxNmtrvd',
                            root_controls_l: 'grvxapJE3vGArOKDWf6n',
                            root_entity_l: 'Esj5A1UeSi4xV4tZ839D',
                            root_text_l: 'V3WU123oO65AxsprotU9',
                            root_weight_normal: 'ZYV27jeWd30QDXu4GhaH',
                            root_weight_medium: '_3_Mxw7Si7j2g4kWjlpR',
                            root_weight_bold: 'Vi7Rd0SZWqD17F0872TB',
                        };
                    },
                    2445: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => i }));
                        let i = {
                            root_size_xs: 'qJJ288377iHlWN_RXeEE',
                            root_size_s: '_sd8Q9d_Ttn0Ufe4ISWS',
                            root_size_m: 'Ctk8dbecq31Qh7isOJPQ',
                            root_size_l: 'M_Djh6ppIkCO3A2k_BTA',
                            root_size_xl: 'dtxlzGQMPAbM2MEndXWX',
                            root_size_xxl: 'IUb9XLplTAoZqne9rNUL',
                            root_size_xxxl: 'ZYZamUwql_rfFR4RpI2B',
                            root_size_xxxxl: 'ZBZyxow5njdq8z5dnRPY',
                            root_size_xxxxxl: 'WdvQQNwdDNCdRSwRkAtT',
                            root_weight_bold: 'nSU6fV9y80WrZEfafvww',
                            root_weight_black: 'KBeGPPK4DinQzAP41Y_N',
                        };
                    },
                    61: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => i }));
                        let i = {
                            root: '_MWOVuZRvUQdXKTMcOPx',
                            root_clamp: 'LezmJlldtbHWqU7l1950',
                            root_clamp_oneline: 'oyQL2RSmoNbNQf3Vc6YI',
                            root_clamp_multiline: 'jMyoZB5J9iZbzJmWOrF0',
                        };
                    },
                    9097: (e, t) => {
                        var r = Symbol.for('react.transitional.element');
                        function i(e, t, i) {
                            var s = null;
                            if ((void 0 !== i && (s = '' + i), void 0 !== t.key && (s = '' + t.key), 'key' in t))
                                for (var o in ((i = {}), t)) 'key' !== o && (i[o] = t[o]);
                            else i = t;
                            return { $$typeof: r, type: e, key: s, ref: void 0 !== (t = i.ref) ? t : null, props: i };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = i), (t.jsxs = i));
                    },
                    4377: (e, t, r) => {
                        e.exports = r(9097);
                    },
                    7742: function (e, t, r) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.CardControls = void 0));
                        let s = r(4377),
                            o = r(5881),
                            l = r(8532),
                            a = i(r(8765));
                        t.CardControls = (e) => {
                            let {
                                    className: t,
                                    playControl: r,
                                    likeControl: i,
                                    menuControl: n,
                                    pinControl: c,
                                    trailerControl: d,
                                    isVisible: u,
                                    radius: _ = 'default',
                                    bottomContainerClassName: p,
                                    labelText: m,
                                } = e,
                                h = d || r,
                                f = n || i;
                            return (0, s.jsxs)('div', {
                                className: (0, o.clsx)(
                                    a.default.root,
                                    a.default.controls,
                                    { [a.default.controls_visible]: u },
                                    a.default['controls_radius_'.concat(_)],
                                    t,
                                ),
                                children: [
                                    (0, s.jsx)('div', { className: a.default.top, children: c }),
                                    (0, s.jsxs)('div', {
                                        className: (0, o.clsx)(a.default.bottom, p),
                                        children: [
                                            h && (0, s.jsxs)('div', { className: a.default.bottom_left, children: [d, r] }),
                                            f && (0, s.jsxs)('div', { className: a.default.bottom_right, children: [n, i] }),
                                        ],
                                    }),
                                    !!m && (0, s.jsx)(l.Label, { className: a.default.label, children: m }),
                                ],
                            });
                        };
                    },
                    7093: function (e, t, r) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.EntityCard = void 0));
                        let s = r(4377),
                            o = r(810),
                            l = r(5881),
                            a = r(8903),
                            n = r(6530),
                            c = i(r(3550)),
                            d = (e) => {
                                let {
                                    forwardRef: t,
                                    view: r,
                                    className: i,
                                    textPosition: o = 'left',
                                    contentLinesCount: d = 2,
                                    title: u,
                                    description: _,
                                    explicitMarkComponent: p,
                                    chart: m,
                                    children: h,
                                    srTitle: f,
                                    wrapperClassName: v,
                                    ...x
                                } = e;
                                return (0, s.jsxs)('div', {
                                    className: (0, l.clsx)(c.default.root, i),
                                    ref: t,
                                    ...x,
                                    children: [
                                        (0, s.jsx)(n.SROnly, { children: null != f ? f : u }),
                                        (0, s.jsx)('div', { className: c.default.viewContainer, children: r }),
                                        (0, s.jsxs)('div', {
                                            className: (0, l.clsx)(c.default.wrapper, v),
                                            children: [
                                                m,
                                                (0, s.jsxs)('div', {
                                                    className: (0, l.clsx)(
                                                        c.default.content,
                                                        c.default['content_'.concat(o)],
                                                        c.default['content_linesCount_'.concat(d)],
                                                    ),
                                                    children: [
                                                        u &&
                                                            (0, s.jsxs)('div', {
                                                                className: c.default.titleContainer,
                                                                children: [
                                                                    (0, s.jsx)(a.Caption, {
                                                                        className: c.default.title,
                                                                        variant: 'div',
                                                                        type: 'entity',
                                                                        size: 's',
                                                                        weight: 'medium',
                                                                        lineClamp: 2,
                                                                        children: u,
                                                                    }),
                                                                    p,
                                                                ],
                                                            }),
                                                        _,
                                                        h,
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                });
                            };
                        t.EntityCard = (0, o.forwardRef)((e, t) => (0, s.jsx)(d, { forwardRef: t, ...e }));
                    },
                    2018: function (e, t, r) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Label = void 0));
                        let s = r(4377),
                            o = r(5881),
                            l = r(8903),
                            a = i(r(4353));
                        t.Label = (e) => {
                            let { children: t, className: r, size: i = 's', ...n } = e;
                            return (0, s.jsx)(l.Caption, {
                                variant: 'div',
                                type: 'text',
                                size: i,
                                lineClamp: 1,
                                className: (0, o.clsx)(a.default.root, r),
                                ...n,
                                children: t,
                            });
                        };
                    },
                    8532: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Label = void 0));
                        var i = r(2018);
                        Object.defineProperty(t, 'Label', {
                            enumerable: !0,
                            get: function () {
                                return i.Label;
                            },
                        });
                    },
                    5531: function (e, t, r) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.SROnly = void 0));
                        let s = r(4377),
                            o = r(5881),
                            l = r(810),
                            a = i(r(7319));
                        t.SROnly = (e) => {
                            let { className: t, focusable: r, children: i, ...n } = e,
                                c = (0, o.clsx)(a.default.root, { [a.default.focusable]: r }, t);
                            return (0, l.isValidElement)(i)
                                ? (0, l.cloneElement)(i, { ...n, className: (0, o.clsx)(c, i.props.className) })
                                : (0, s.jsx)('span', { className: c, ...n, children: i });
                        };
                    },
                    6530: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.SROnly = void 0));
                        var i = r(5531);
                        Object.defineProperty(t, 'SROnly', {
                            enumerable: !0,
                            get: function () {
                                return i.SROnly;
                            },
                        });
                    },
                    3412: function (e, t, r) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Caption = t.CaptionComponent = void 0));
                        let s = r(4377),
                            o = r(5881),
                            l = r(810),
                            a = r(5987),
                            n = i(r(1246));
                        ((t.CaptionComponent = (e) => {
                            let { forwardRef: t, variant: r, type: i = 'text', size: l = 's', className: c, children: d, weight: u = 'medium', ..._ } = e;
                            return (0, s.jsx)(a.Typography, {
                                variant: r,
                                ref: t,
                                className: (0, o.clsx)(n.default.root, n.default['root_'.concat(i, '_').concat(l)], n.default['root_weight_'.concat(u)], c),
                                ..._,
                                children: d,
                            });
                        }),
                            (t.Caption = (0, l.forwardRef)((e, r) => (0, s.jsx)(t.CaptionComponent, { forwardRef: r, ...e }))));
                    },
                    1641: function (e, t, r) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Heading = t.HeadingComponent = void 0));
                        let s = r(4377),
                            o = r(5881),
                            l = r(810),
                            a = r(5987),
                            n = i(r(2445));
                        ((t.HeadingComponent = (e) => {
                            let { forwardRef: t, variant: r, weight: i = 'bold', size: l = 's', className: c, children: d, ...u } = e;
                            return (0, s.jsx)(a.Typography, {
                                variant: r,
                                ref: t,
                                className: (0, o.clsx)(n.default.root, n.default['root_size_'.concat(l)], n.default['root_weight_'.concat(i)], c),
                                ...u,
                                children: d,
                            });
                        }),
                            (t.Heading = (0, l.forwardRef)((e, r) => (0, s.jsx)(t.HeadingComponent, { forwardRef: r, ...e }))));
                    },
                    5987: function (e, t, r) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Typography = t.TypographyComponent = void 0));
                        let s = r(4377),
                            o = r(5881),
                            l = r(810),
                            a = i(r(61));
                        function n(e) {
                            let { forwardRef: t, style: r, className: i, children: l, variant: n, lineClamp: c, ...d } = e,
                                u = c && 'string' == typeof l ? l : void 0;
                            return (0, s.jsx)(n, {
                                style: { ...r, WebkitLineClamp: c },
                                ref: t,
                                title: u,
                                className: (0, o.clsx)(
                                    a.default.root,
                                    { [a.default.root_clamp]: c && c > 0, [a.default.root_clamp_oneline]: c && 1 === c, [a.default.root_clamp_multiline]: c && c > 1 },
                                    i,
                                ),
                                ...d,
                                children: l,
                            });
                        }
                        ((t.TypographyComponent = n), (t.Typography = (0, l.forwardRef)((e, t) => (0, s.jsx)(n, { forwardRef: t, ...e }))));
                    },
                    8903: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Heading = t.Caption = void 0));
                        var i = r(3412);
                        Object.defineProperty(t, 'Caption', {
                            enumerable: !0,
                            get: function () {
                                return i.Caption;
                            },
                        });
                        var s = r(1641);
                        Object.defineProperty(t, 'Heading', {
                            enumerable: !0,
                            get: function () {
                                return s.Heading;
                            },
                        });
                    },
                    810: (e) => {
                        e.exports = i || (i = r.t(s, 2));
                    },
                },
                l = {};
            function a(e) {
                var t = l[e];
                if (void 0 !== t) return t.exports;
                var r = (l[e] = { exports: {} });
                return (o[e].call(r.exports, r, r.exports, a), r.exports);
            }
            ((a.d = (e, t) => {
                for (var r in t) a.o(t, r) && !a.o(e, r) && Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
            }),
                (a.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (a.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var n = {};
            (() => {
                (Object.defineProperty(n, 'X$', { value: !0 }), (n.kk = n.m7 = void 0));
                var e = a(7093);
                Object.defineProperty(n, 'm7', {
                    enumerable: !0,
                    get: function () {
                        return e.EntityCard;
                    },
                });
                var t = a(7742);
                Object.defineProperty(n, 'kk', {
                    enumerable: !0,
                    get: function () {
                        return t.CardControls;
                    },
                });
            })();
            var c = n.kk,
                d = n.m7;
            n.X$;
        },
        31764: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => _ });
            var i = r(88800),
                s = r(65724),
                o = r(53548),
                l = r(17392),
                a = r(88021),
                n = r(96817),
                c = r(52300),
                d = r(89544),
                u = r.n(d);
            let _ = (e) => {
                let {
                        carouselRef: t,
                        backwardControlClassName: r,
                        forwardControlClassName: d,
                        className: _,
                        withSecondaryColor: p,
                        buttonSize: m = 'xxxs',
                        buttonVariant: h = 'outline',
                    } = e,
                    { swipeBackward: f, swipeForward: v, shouldBackwardButtonBeDisabled: x, shouldForwardButtonBeDisabled: C, shouldHideControls: g } = (0, a.Y)(t),
                    S = (0, o.useCallback)(
                        (e) => {
                            (f(), e.stopPropagation());
                        },
                        [f],
                    ),
                    b = (0, o.useCallback)(
                        (e) => {
                            (v(), e.stopPropagation());
                        },
                        [v],
                    );
                return (0, i.jsxs)('div', {
                    className: (0, s.$)(u().root, _),
                    'data-test-id': l.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, i.jsx)(n.$, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, s.$)(u().control, r, { [u().control_hidden]: g, [u().control_withSecondaryColor]: p }),
                            onClick: S,
                            size: m,
                            radius: 'round',
                            variant: h,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.I, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: x,
                            'data-test-id': l.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, i.jsx)(n.$, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, s.$)(u().control, d, { [u().control_hidden]: g, [u().control_withSecondaryColor]: p }),
                            onClick: b,
                            size: m,
                            radius: 'round',
                            variant: h,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.I, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: C,
                            'data-test-id': l.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        34303: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => i });
            var i = (function (e) {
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
        35994: (e, t, r) => {
            'use strict';
            r.d(t, { R: () => s });
            var i = r(67174);
            let s = (e) => (0, i.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, r) => {
            'use strict';
            r.d(t, { J: () => o });
            var i = r(53548);
            r(30282);
            var s = r(58390);
            let o = (e) => {
                let t = (0, s.usePathname)(),
                    [r, o] = (0, i.useState)(!1);
                ((0, i.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, i.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !r && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), o(!0));
                    }, [e, r, t]));
            };
        },
        38501: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => s });
            var i = r(72288);
            let s = () => {
                let {
                    settings: { isMobile: e },
                } = (0, i.g)();
                return !e;
            };
        },
        40634: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => C });
            var i = r(88800),
                s = r(65724),
                o = r(84961),
                l = r(53548),
                a = r(7356),
                n = r(67618),
                c = r(17392),
                d = r(29993),
                u = r(90688),
                _ = r(19934),
                p = r(7555),
                m = r(29504),
                h = r(78940),
                f = r(72288),
                v = r(80932),
                x = r.n(v);
            let C = (0, o.PA)((e) => {
                let { artist: t, className: r } = e,
                    { fullscreenPlayer: o } = (0, f.g)(),
                    v = (0, h.Z)(t.url),
                    g = (0, n.S)(),
                    S = (0, l.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, i.jsx)(C, { artist: t, className: r }, t.id)), e), []))
                        );
                    }, [t, r]),
                    b = (0, d.c)((e) => {
                        (o.isOpened && o.close(), g({ to: a.AppScreen.ArtistScreen }), v(e));
                    });
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsxs)(_.Dr, {
                            className: (0, s.$)(x().root, r),
                            onClick: b,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, i.jsx)(p.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, i.jsx)(u._V, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, i.jsx)(m.HL, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        S,
                    ],
                });
            });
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
        44318: (e, t, r) => {
            'use strict';
            r.d(t, { C: () => a });
            var i = r(29993),
                s = r(72288),
                o = r(18610),
                l = r(16717);
            let a = () => {
                let { fullscreenVideoPlayer: e } = (0, s.g)(),
                    t = (0, o.p)();
                return (0, i.c)(function (r) {
                    let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    (e.setIds(r), e.setClipIndex(i), t((0, l.J)(r, i)), e.modal.open());
                });
            };
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        48987: (e, t, r) => {
            'use strict';
            r.d(t, { e: () => i });
            let i = (e) => {
                let t = Math.round(e);
                return { hours: Math.floor(t / 3600), minutes: Math.floor((t % 3600) / 60), seconds: t % 60 };
            };
        },
        53323: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => d });
            var i,
                s = r(87819),
                o = r(53548),
                l = {
                    5881: (e, t, r) => {
                        function i() {
                            for (var e, t, r = 0, i = ''; r < arguments.length;)
                                (e = arguments[r++]) &&
                                    (t = (function e(t) {
                                        var r,
                                            i,
                                            s = '';
                                        if ('string' == typeof t || 'number' == typeof t) s += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (r = 0; r < t.length; r++) t[r] && (i = e(t[r])) && (s && (s += ' '), (s += i));
                                            else for (r in t) t[r] && (s && (s += ' '), (s += r));
                                        return s;
                                    })(e)) &&
                                    (i && (i += ' '), (i += t));
                            return i;
                        }
                        (r.r(t), r.d(t, { clsx: () => i, default: () => s }));
                        let s = i;
                    },
                    2876: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => i }));
                        let i = { root: 'IZnFMW4gXBshJODnvB1P', item: 'VJ9IexhAEuYSCyGiMfN4' };
                    },
                    9097: (e, t) => {
                        var r = Symbol.for('react.transitional.element');
                        function i(e, t, i) {
                            var s = null;
                            if ((void 0 !== i && (s = '' + i), void 0 !== t.key && (s = '' + t.key), 'key' in t))
                                for (var o in ((i = {}), t)) 'key' !== o && (i[o] = t[o]);
                            else i = t;
                            return { $$typeof: r, type: e, key: s, ref: void 0 !== (t = i.ref) ? t : null, props: i };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = i), (t.jsxs = i));
                    },
                    4377: (e, t, r) => {
                        e.exports = r(9097);
                    },
                    792: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useCallbackRef = void 0));
                        let i = r(810);
                        t.useCallbackRef = function (e) {
                            let t = (0, i.useRef)({
                                stableFn: function () {
                                    for (var e = arguments.length, r = Array(e), i = 0; i < e; i++) r[i] = arguments[i];
                                    return t.current.callback(...r);
                                },
                                callback: e,
                            });
                            return (
                                (0, i.useInsertionEffect)(() => {
                                    t.current.callback = e;
                                }),
                                t.current.stableFn
                            );
                        };
                    },
                    597: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.useIntersectionObserver = t.createIntersectionObserver = t.getElementNameByDataAttribute = t.isInViewportNow = t.defaultOptions = void 0));
                        let i = r(810),
                            { innerWidth: s = 0, innerHeight: o = 0 } = window;
                        function l(e) {
                            let { top: t, right: r, bottom: i, left: l } = e.getBoundingClientRect();
                            return ((t >= 0 && t <= o) || (i >= 0 && i <= o)) && ((l >= 0 && l <= s) || (r >= 0 && r <= s));
                        }
                        function a(e) {
                            var t, r;
                            let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 'data-intersection-property-id';
                            return null != (r = null == e || null == (t = e.getAttribute) ? void 0 : t.call(e, i)) ? r : e.attributes[0];
                        }
                        function n(e, t) {
                            let r = new IntersectionObserver((t) => {
                                t.forEach((t) => {
                                    e(t, r);
                                });
                            }, t);
                            return r;
                        }
                        ((t.defaultOptions = { threshold: 0, preflightCheck: !0 }),
                            (t.isInViewportNow = l),
                            (t.getElementNameByDataAttribute = a),
                            (t.createIntersectionObserver = n),
                            (t.useIntersectionObserver = function (e, r, s) {
                                let [{ freezeOnceVisible: o, preflightCheck: c, ...d }, u = !1] =
                                        'boolean' == typeof r || void 0 === r ? [t.defaultOptions, r] : [{ ...t.defaultOptions, ...r }, s],
                                    [_, p] = (0, i.useState)({}),
                                    m = (0, i.useRef)(new Set()),
                                    h = (0, i.useMemo)(
                                        () =>
                                            u
                                                ? null
                                                : n((e) => {
                                                      let t = a(e.target);
                                                      if (t && h) {
                                                          if (m.current.has(t)) return;
                                                          (p((r) => ({ ...r, [t]: { isIntersecting: e.isIntersecting } })),
                                                              o && e.isIntersecting && (m.current.add(t), h.unobserve(e.target)));
                                                      }
                                                  }, d),
                                        [u],
                                    );
                                return (
                                    (0, i.useLayoutEffect)(
                                        () => (
                                            h &&
                                                !u &&
                                                e.forEach((e) => {
                                                    if (e.current) {
                                                        let t = !1;
                                                        if (c && (t = l(e.current))) {
                                                            let t = a(e.current);
                                                            p((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                                        }
                                                        t || h.observe(e.current);
                                                    }
                                                }),
                                            () => {
                                                h && h.disconnect();
                                            }
                                        ),
                                        [u, h, e.length],
                                    ),
                                    _
                                );
                            }));
                    },
                    4012: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useMergeRefs = void 0));
                        var i = r(1964);
                        Object.defineProperty(t, 'useMergeRefs', {
                            enumerable: !0,
                            get: function () {
                                return i.useMergeRefs;
                            },
                        });
                    },
                    1676: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useToggle = void 0));
                        let i = r(810);
                        t.useToggle = (e) => {
                            let [t, r] = (0, i.useState)(e);
                            (0, i.useEffect)(() => {
                                r(e);
                            }, [e]);
                            let s = (0, i.useCallback)(() => {
                                    r((e) => !e);
                                }, []),
                                o = (0, i.useCallback)(() => {
                                    r(!0);
                                }, []),
                                l = (0, i.useCallback)(() => {
                                    r(!1);
                                }, []);
                            return { state: t, toggle: s, setState: r, toggleTrue: o, toggleFalse: l };
                        };
                    },
                    1258: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.AutoScrollCarousel = void 0));
                        let i = r(4377),
                            s = r(810),
                            o = r(792),
                            l = r(597),
                            a = r(4012),
                            n = r(1676),
                            c = r(7962),
                            d = r(2134),
                            u = r(7262);
                        t.AutoScrollCarousel = (e) => {
                            let {
                                    ref: t,
                                    children: r,
                                    autoplay: { enabled: _, delay: p, stopOnMouseEnter: m, stopOnFocusIn: h, stopOnInteraction: f },
                                    onPointerEnter: v,
                                    onPointerLeave: x,
                                    onPointerDown: C,
                                    onPointerUp: g,
                                    onPointerCancel: S,
                                    onFocus: b,
                                    onBlur: y,
                                    onScroll: A,
                                    onScrollEnd: k,
                                    ...E
                                } = e,
                                { state: j, toggleTrue: R, toggleFalse: L } = (0, n.useToggle)(!1),
                                { state: I, toggleTrue: N, toggleFalse: O } = (0, n.useToggle)(!1),
                                { state: T, setState: P, toggleFalse: w } = (0, n.useToggle)(!1),
                                { state: M, setState: D } = (0, n.useToggle)(!1),
                                { state: U, setState: H } = (0, n.useToggle)(!1),
                                { state: B, toggleTrue: W, toggleFalse: z } = (0, n.useToggle)(!1),
                                { state: Y, toggleTrue: F } = (0, n.useToggle)(!1),
                                { state: V, setState: K } = (0, n.useToggle)(!1),
                                q = (0, s.useRef)(null),
                                X = (0, a.useMergeRefs)([q, t]),
                                Z = (0, u.useScrollEndFallback)(z),
                                J = s.Children.count(r),
                                G = _ && J > 1 && M && U && !V && !((m && T) || (h && j) || (f && Y) || I || B),
                                $ = (0, o.useCallbackRef)((e) => {
                                    (P('mouse' === e.pointerType), null == v || v(e));
                                }),
                                Q = (0, o.useCallbackRef)((e) => {
                                    (w(), O(), null == x || x(e));
                                }),
                                ee = (0, o.useCallbackRef)((e) => {
                                    (N(), F(), null == C || C(e));
                                }),
                                et = (0, o.useCallbackRef)((e) => {
                                    (O(), null == g || g(e));
                                }),
                                er = (0, o.useCallbackRef)((e) => {
                                    (O(), null == S || S(e));
                                }),
                                ei = (0, o.useCallbackRef)((e) => {
                                    (I || R(), null == b || b(e));
                                }),
                                es = (0, o.useCallbackRef)((e) => {
                                    (e.currentTarget.contains(e.relatedTarget) || L(), null == y || y(e));
                                }),
                                eo = (0, o.useCallbackRef)((e) => {
                                    (W(), Z(e.currentTarget), null == A || A(e));
                                }),
                                el = (0, o.useCallbackRef)((e) => {
                                    (z(), null == k || k(e));
                                });
                            return (
                                (0, s.useEffect)(() => {
                                    let e = matchMedia('(prefers-reduced-motion: reduce)'),
                                        t = () => K(e.matches);
                                    return (t(), e.addEventListener('change', t), () => e.removeEventListener('change', t));
                                }, [K]),
                                (0, s.useEffect)(() => {
                                    let e = q.current;
                                    if (!e) return;
                                    let t = (0, l.createIntersectionObserver)((e) => {
                                        D(e.isIntersecting && e.intersectionRatio > 0);
                                    });
                                    return (t.observe(e), () => t.disconnect());
                                }, [q, D]),
                                (0, s.useEffect)(() => {
                                    let e = () => H('visible' === document.visibilityState);
                                    return (document.addEventListener('visibilitychange', e), e(), () => document.removeEventListener('visibilitychange', e));
                                }, [H]),
                                (0, s.useEffect)(() => {
                                    let e = q.current;
                                    if (!e || !G) return;
                                    let t = setInterval(() => {
                                        let r = (0, d.getNextCarouselScrollPosition)(e);
                                        void 0 !== r && (clearInterval(t), W(), e.scrollTo({ left: r, behavior: 'smooth' }));
                                    }, p);
                                    return () => clearInterval(t);
                                }, [q, p, G, J, W]),
                                (0, i.jsx)(c.CarouselBase, {
                                    ref: X,
                                    ...E,
                                    onPointerEnter: $,
                                    onPointerLeave: Q,
                                    onPointerDown: ee,
                                    onPointerUp: et,
                                    onPointerCancel: er,
                                    onFocus: ei,
                                    onBlur: es,
                                    onScroll: eo,
                                    onScrollEnd: el,
                                    children: r,
                                })
                            );
                        };
                    },
                    2134: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.getNextCarouselScrollPosition = void 0),
                            (t.getNextCarouselScrollPosition = (e) => {
                                let t = e.scrollWidth - e.clientWidth;
                                if (t <= 1) return;
                                let r = getComputedStyle(e),
                                    i = parseFloat(r.scrollPaddingLeft) || 0,
                                    s = parseFloat(r.scrollPaddingRight) || 0,
                                    o = e.getBoundingClientRect().left + e.clientLeft,
                                    l = 0;
                                for (let r of e.children) {
                                    let a = r.getBoundingClientRect(),
                                        n = getComputedStyle(r).scrollSnapAlign,
                                        c = a.left - o + e.scrollLeft,
                                        d = Math.max(0, Math.min(t, 'center' === n ? c + a.width / 2 - (e.clientWidth + i - s) / 2 : c - i));
                                    if (d > e.scrollLeft + 1) {
                                        l = d;
                                        break;
                                    }
                                }
                                if (!(1 >= Math.abs(l - e.scrollLeft))) return l;
                            }));
                    },
                    7262: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useScrollEndFallback = void 0));
                        let i = r(810),
                            s = r(792);
                        t.useScrollEndFallback = (e) => {
                            let t = (0, i.useRef)(void 0),
                                r = (0, s.useCallbackRef)(e);
                            return (
                                (0, i.useEffect)(() => () => clearTimeout(t.current), []),
                                (0, s.useCallbackRef)((e) => {
                                    'onscrollend' in e || (clearTimeout(t.current), (t.current = setTimeout(r, 200)));
                                })
                            );
                        };
                    },
                    4014: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Carousel = void 0));
                        let i = r(4377),
                            s = r(1258),
                            o = r(7962);
                        t.Carousel = (e) => {
                            let { autoplay: t, ...r } = e;
                            return t ? (0, i.jsx)(s.AutoScrollCarousel, { ...r, autoplay: t }) : (0, i.jsx)(o.CarouselBase, { ...r });
                        };
                    },
                    7962: function (e, t, r) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.CarouselBase = void 0));
                        let s = r(4377),
                            o = r(5881),
                            l = r(810),
                            a = i(r(2876));
                        t.CarouselBase = (e) => {
                            let { className: t, itemClassName: r, children: i, ref: n, role: c, ...d } = e;
                            return (0, s.jsx)('ol', {
                                ref: n,
                                className: (0, o.clsx)(a.default.root, t),
                                ...d,
                                role: null != c ? c : 'list',
                                children: l.Children.map(i, (e) => (0, s.jsx)('li', { className: (0, o.clsx)(a.default.item, r), children: e })),
                            });
                        };
                    },
                    1964: (e) => {
                        e.exports = s;
                    },
                    810: (e) => {
                        e.exports = i || (i = r.t(o, 2));
                    },
                },
                a = {};
            function n(e) {
                var t = a[e];
                if (void 0 !== t) return t.exports;
                var r = (a[e] = { exports: {} });
                return (l[e].call(r.exports, r, r.exports, n), r.exports);
            }
            ((n.d = (e, t) => {
                for (var r in t) n.o(t, r) && !n.o(e, r) && Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
            }),
                (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (n.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var c = {};
            (() => {
                (Object.defineProperty(c, 'X', { value: !0 }), (c.l = void 0));
                var e = n(4014);
                Object.defineProperty(c, 'l', {
                    enumerable: !0,
                    get: function () {
                        return e.Carousel;
                    },
                });
            })();
            var d = c.l;
            c.X;
        },
        54965: (e, t, r) => {
            'use strict';
            r.d(t, { E: () => s });
            let i = (e, t) => (t > 0 ? Math.floor(e / t) : 0),
                s = (e, t) => {
                    let r = i(e, 3600),
                        s = i(e - 3600 * r, 60),
                        o = e - 3600 * r - 60 * s,
                        l = i(t || e, 3600) > 0,
                        a = [s, o];
                    return (l && a.unshift(r), a.map((e) => String(e).padStart(2, '0')).join(':'));
                };
        },
        55737: (e) => {
            e.exports = {
                itemCounter_3: 'ClipsCarouselContent_itemCounter_3__c_H3V',
                item: 'ClipsCarouselContent_item__Yy7_P',
                important: 'ClipsCarouselContent_important__nZYA0',
                itemCounter_5: 'ClipsCarouselContent_itemCounter_5__QeQd_',
            };
        },
        56265: (e) => {
            e.exports = {
                root: 'CollectionClipsPageClipsWillLike_root__uS0_8',
                carouselItem: 'CollectionClipsPageClipsWillLike_carouselItem__0C0_W',
                important: 'CollectionClipsPageClipsWillLike_important__U_2ET',
                carouselBlockHeader: 'CollectionClipsPageClipsWillLike_carouselBlockHeader__wDnJp',
                carouselBlock: 'CollectionClipsPageClipsWillLike_carouselBlock__La_8Q',
            };
        },
        57072: (e, t) => {
            'use strict';
            t.f = Object.freeze({ xxxxs: 320, xxxs: 480, xxs: 768, xs: 960, s: 1060, m: 1280, l: 1366, xl: 1920, xxl: 2560, xxxl: 3840, tablet: 1024 });
        },
        57328: (e, t, r) => {
            'use strict';
            r.d(t, { WithAuth: () => h });
            var i = r(88800),
                s = r(84961),
                o = r(58390),
                l = r(65724),
                a = r(74648),
                n = r(29504),
                c = r(7628),
                d = r(42674),
                u = r.n(d);
            let _ = (0, s.PA)(() =>
                (0, i.jsxs)('div', {
                    className: u().root,
                    children: [
                        (0, i.jsx)(n.DZ, {
                            className: (0, l.$)(u().title, u().important),
                            variant: 'h3',
                            size: 'xs',
                            children: (0, i.jsx)(a.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, i.jsx)(n.HL, {
                            className: (0, l.$)(u().text, u().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            children: (0, i.jsx)(a.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, i.jsx)(c.H, { size: 'l', className: u().button }),
                    ],
                }),
            );
            var p = r(4370),
                m = r(72288);
            let h = (0, s.PA)((e) => {
                let { children: t, withRedirectToMainPage: r } = e,
                    { user: s } = (0, m.g)();
                return s.isAuthorized ? t : (r && (0, o.redirect)(p.Z.main.href), (0, i.jsx)(_, {}));
            });
        },
        60266: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => l });
            var i = r(88800);
            r(30282);
            var s = r(11006),
                o = r.n(s);
            let l = (e) => {
                let { children: t } = e;
                return (0, i.jsx)('footer', { className: o().empty });
            };
        },
        62293: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => s });
            var i = r(97956);
            let s = (e) => {
                let { checkExperiment: t, getDisclaimerContent: r, getExplicitContent: s, userRegion: o } = e;
                return 'ru' === o && t(i.z.WebNextFooterDisclaimer, 'on') ? r() : s();
            };
        },
        66363: (e, t, r) => {
            'use strict';
            r.d(t, { NS: () => o, Nh: () => s, xW: () => l });
            var i = r(9519);
            let s = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
            class o {
                getHeaders(e) {
                    return e instanceof Headers ? Object.fromEntries(e.entries()) : e;
                }
                getUrl(e) {
                    return new URL(e || 'https://unknown');
                }
                constructor(e) {
                    ((0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'beforeRequestHook', (e) => {
                            let t = this.getUrl(e.url);
                            this.logger.info('[Resource] Request started '.concat(e.method, ' ').concat(t.origin, ' ').concat(t.pathname).concat(t.search), {
                                request: { method: e.method, url: e.url, headers: this.getHeaders(e.headers), body: e.json },
                            });
                        }),
                        (0, i._)(this, 'beforeRetryHook', (e, t) => {
                            let r = e.cause;
                            if (s(r)) {
                                var i, o, l, a, n, c, d, u, _, p, m, h, f, v;
                                let s = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (i = r.request) ? void 0 : i.method) || (null == (o = r.options) ? void 0 : o.method),
                                        url: (null == (l = r.request) ? void 0 : l.url) || (null == (a = r.options) ? void 0 : a.url),
                                        headers: this.getHeaders((null == (n = r.request) ? void 0 : n.headers) || (null == (c = r.options) ? void 0 : c.headers)),
                                        body: (null == (d = r.request) ? void 0 : d.json) || (null == (u = r.options) ? void 0 : u.json),
                                        retries: t,
                                    },
                                };
                                void 0 !== r.response &&
                                    (s.response = {
                                        statusCode: r.response.statusCode,
                                        headers: this.getHeaders(r.response.headers),
                                        time: null == (v = r.response.timings) || null == (f = v.phases) ? void 0 : f.total,
                                    });
                                let x = this.getUrl((null == (_ = r.request) ? void 0 : _.url) || (null == (p = r.options) ? void 0 : p.url));
                                this.logger.warn(
                                    '[Resource] Retry request '
                                        .concat((null == (m = r.request) ? void 0 : m.method) || (null == (h = r.options) ? void 0 : h.method), ' ')
                                        .concat(x.origin, ' ')
                                        .concat(x.pathname)
                                        .concat(x.search),
                                    s,
                                );
                            } else
                                this.logger.warn('[Resource] Retry request (unknown)', {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                });
                        }),
                        (0, i._)(this, 'afterResponseHook', (e) => {
                            if ((e.statusCode || e.status) >= 200 && 299 >= (e.statusCode || e.status)) {
                                var t, r;
                                let i = this.getUrl(e.url);
                                this.logger.info(
                                    '[Resource] Request resolved '
                                        .concat(e.statusCode, ' ')
                                        .concat(e.request.method, ' ')
                                        .concat(i.origin, ' ')
                                        .concat(i.pathname)
                                        .concat(i.search),
                                    {
                                        request: { method: e.request.method, url: e.url, headers: this.getHeaders(e.request.headers), body: e.request.body },
                                        response: {
                                            statusCode: e.statusCode || e.status,
                                            headers: this.getHeaders(e.headers),
                                            time: null == (r = e.timings) || null == (t = r.phases) ? void 0 : t.total,
                                        },
                                    },
                                );
                            }
                            return e;
                        }),
                        (0, i._)(this, 'beforeErrorHook', (e) => {
                            let t = e.cause;
                            if (s(t)) {
                                var r, i, o, l, a, n, c, d, u, _, p, m, h, f;
                                let s = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (r = t.request) ? void 0 : r.method) || (null == (i = t.options) ? void 0 : i.method),
                                        url: (null == (o = t.request) ? void 0 : o.url) || (null == (l = t.options) ? void 0 : l.url),
                                        headers: this.getHeaders((null == (a = t.request) ? void 0 : a.headers) || (null == (n = t.options) ? void 0 : n.headers)),
                                        body: (null == (c = t.request) ? void 0 : c.json) || (null == (d = t.options) ? void 0 : d.json),
                                    },
                                };
                                void 0 !== t.response &&
                                    (s.response = {
                                        statusCode: t.response.statusCode || t.response.status,
                                        headers: this.getHeaders(t.response.headers),
                                        time: null == (f = t.response.timings) || null == (h = f.phases) ? void 0 : h.total,
                                    });
                                let v = this.getUrl((null == (u = t.request) ? void 0 : u.url) || (null == (_ = t.options) ? void 0 : _.url));
                                this.logger.error(
                                    '[Resource] Request failed '
                                        .concat((null == (p = t.request) ? void 0 : p.method) || (null == (m = t.options) ? void 0 : m.method), ' ')
                                        .concat(v.origin, ' ')
                                        .concat(v.pathname)
                                        .concat(v.search, ', reason: ')
                                        .concat(e.name),
                                    s,
                                );
                            } else
                                this.logger.error('[Resource] Request failed (unknown), reason: '.concat(e.name), {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                });
                            return e;
                        }),
                        (this.logger = e));
                }
            }
            (r(35412), r(69629));
            let l = [
                'request.headers.cookie',
                'request.headers.x-ya-service-ticket',
                'request.headers.x-ya-user-ticket',
                'request.headers.authorization',
                'request.headers.x-authorization',
                'request.headers.content-security-policy',
                'request.headers.x-ya-balancer-service-ticket',
                'request.headers.x-balancer-tvm-service-ticket',
                'response.headers.set-cookie',
                'response.headers.x-ya-service-ticket',
                'response.headers.x-ya-user-ticket',
                'response.headers.x-ya-balancer-service-ticket',
                'response.headers.x-balancer-tvm-service-ticket',
                'response.headers.x-authorization',
                'response.headers.content-security-policy',
            ];
        },
        68142: (e) => {
            e.exports = {
                root: 'CollectionClipsPage_root__Z1yh9',
                content: 'CollectionClipsPage_content__68gZ1',
                scrollContent: 'CollectionClipsPage_scrollContent__6F_37',
                header: 'CollectionClipsPage_header__L_hq2',
                footer: 'CollectionClipsPage_footer__0IfmB',
            };
        },
        69323: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => U });
            var i = r(88800),
                s = r(65724),
                o = r(55482),
                l = r(84961),
                a = r(53548),
                n = r(50987),
                c = r(35412),
                d = r(7356),
                u = r(67618),
                _ = r(45149),
                p = r(17392),
                m = r(18593),
                h = r(29993),
                f = r(29832),
                v = r(90688),
                x = r(7555),
                C = r(29504),
                g = r(13946),
                S = r(16717),
                b = r(44318),
                y = r(64284),
                A = r(98427),
                k = r(84384),
                E = r(54965),
                j = r(97361),
                R = r(99313),
                L = r(20585),
                I = r(39079),
                N = r(72288),
                O = r(90224),
                T = r(91292),
                P = r(16704),
                w = r(8299),
                M = r(90865),
                D = r.n(M);
            let U = (0, l.PA)((e) => {
                var t;
                let { titleClassName: r, artistLinkClassName: l, clip: M, withVideo: U = !0, artistIdWithoutLink: H, shouldOpenModalOnCardClick: B = !0 } = e,
                    { fullscreenVideoPlayer: W } = (0, N.g)(),
                    { formatMessage: z } = (0, n.A)(),
                    Y = (0, b.C)(),
                    { from: F } = (0, k.f)({ pageId: A.b.VIDEO_PLAYER, contextId: W.state.contextId, contextType: m.K.Various, blockId: y.U.CLIPS }),
                    V = (0, j.P)(null != (t = M.duration) ? t : 0),
                    K = (0, u.S)(),
                    q = (0, _.D)(),
                    X = (0, a.useRef)(null),
                    Z = U && M.previewUrl,
                    J = (0, h.c)(() => {
                        X.current && ((X.current.currentTime = 0), X.current.play());
                    }),
                    G = (0, a.useMemo)(() => (0, o.A)(J, 500), [J]),
                    $ = (0, h.c)(() => {
                        var e;
                        null == (e = X.current) || e.pause();
                    }),
                    Q = (0, a.useMemo)(() => W.ids.indexOf(M.clipId), [W, M.clipId]),
                    { isPlaying: ee, togglePlay: et } = (0, I.D)({
                        playContextParams: {
                            contextData: { type: m.K.Various, meta: { id: R.H.VARIOUS_CLIP_CONTEXT }, from: F },
                            queueParams: { index: Q },
                            entitiesData: W.entitiesData,
                            loadContextMeta: !1,
                        },
                        entityId: String(M.clipId),
                        sonataState: W.state,
                        playbackId: L.V.CLIP,
                    }),
                    er = B ? M.url : (0, S.J)(W.ids, Q),
                    ei = (0, h.c)(() => {
                        B ? (Y([M.clipId]), K({ to: d.AppScreen.VideoScreen })) : ee || et();
                    }),
                    es = (0, w.X)({ clip: M, callback: ei }),
                    eo = z({ id: 'entity-names.clip-name' }, { clipName: M.title }),
                    el = (0, a.useMemo)(
                        () =>
                            M.isAvailable
                                ? (0, i.jsxs)(x.t, {
                                      radius: 'm',
                                      className: (0, s.$)(D().view, D().cover),
                                      onMouseEnter: G,
                                      onMouseLeave: $,
                                      onClick: es,
                                      children: [
                                          Z &&
                                              (0, i.jsx)('video', {
                                                  className: D().media,
                                                  ref: X,
                                                  poster: M.thumbnail && (0, c.oZ)(M.thumbnail, 1280),
                                                  playsInline: !0,
                                                  muted: !0,
                                                  loop: !0,
                                                  'aria-hidden': !0,
                                                  children: (0, i.jsx)('source', { src: M.previewUrl, type: 'video/mp4' }),
                                              }),
                                          M.thumbnail &&
                                              (0, i.jsx)(v._V, {
                                                  className: D().image,
                                                  'aria-hidden': !0,
                                                  src: M.thumbnail,
                                                  fit: 'cover',
                                                  withAvatarReplace: !0,
                                                  size: 1280,
                                                  createUrlReplacer: c.oZ,
                                              }),
                                          void 0 !== M.duration &&
                                              (0, i.jsx)(C.HL, {
                                                  role: 'text',
                                                  'aria-label': V,
                                                  variant: 'span',
                                                  className: D().duration,
                                                  type: 'entity',
                                                  size: 'xs',
                                                  weight: 'medium',
                                                  children: (0, i.jsx)('span', { 'aria-hidden': 'true', children: (0, E.E)(M.duration, M.duration) }),
                                              }),
                                          (0, i.jsx)(P.D, { variant: 'filled', className: D().playButton, onClick: es, iconSize: 'xl' }),
                                      ],
                                  })
                                : (0, i.jsx)(x.t, {
                                      radius: 'm',
                                      className: D().unavailableCover,
                                      children: (0, i.jsx)(v.Ab, { className: D().image, iconVariant: 'unavailable', 'data-test-id': p.S7.ENTITY_COVER_FALLBACK_IMAGE }),
                                  }),
                        [V, M.isAvailable, M.thumbnail, M.previewUrl, M.duration, G, $, es, Z],
                    ),
                    ea = (0, a.useMemo)(
                        () =>
                            M.hasArtists
                                ? (0, i.jsx)(
                                      g.i,
                                      { linkClassName: (0, s.$)(D().artistLink, l), artists: M.artists, lineClamp: 1, withAllArtistsTitle: !0, artistIdWithoutLink: H },
                                      M.getKey('SeparatedArtists'),
                                  )
                                : null,
                        [H, M, l],
                    );
                return (0, i.jsx)(f.MN, {
                    ref: q,
                    className: D().root,
                    explicitMarkComponent:
                        M.explicitDisclaimer &&
                        (0, i.jsx)(O.N, { getDescriptionTexts: M.getDescriptionTexts, variant: M.explicitDisclaimer, size: 'xxs' }, M.getKey('ExplicitMarkIcon')),
                    'aria-label': eo,
                    srTitle: (0, i.jsx)(T.N, { className: D().srTitleLink, href: er, onClick: es, children: eo }),
                    title: (0, i.jsxs)(
                        C.HL,
                        {
                            className: (0, s.$)(D().title, r),
                            variant: 'div',
                            type: 'entity',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            'aria-hidden': !0,
                            children: [
                                (0, i.jsx)(T.N, {
                                    className: D().titleLink,
                                    href: er,
                                    tabIndex: -1,
                                    'aria-label': eo,
                                    onClick: es,
                                    'data-test-id': p.Kq.clip.CLIP_META_TITLE,
                                    children: M.title,
                                }),
                                M.version && (0, i.jsx)(C.HL, { className: D().version, variant: 'span', children: ' '.concat(M.version) }),
                            ],
                        },
                        M.getKey('Title'),
                    ),
                    view: el,
                    description: ea,
                    'data-test-id': p.Kq.clip.CLIP_CARD,
                });
            });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        70938: (e, t, r) => {
            'use strict';
            r.d(t, { CollectionClipsPage: () => G });
            var i = r(88800),
                s = r(84961),
                o = r(53548),
                l = r(50987),
                a = r(74648),
                n = r(58390),
                c = r(7356),
                d = r(65338),
                u = r(17392),
                _ = r(44236),
                p = r(29504),
                m = r(99279),
                h = r(69630),
                f = r(38501),
                v = r(98427),
                x = r(46422),
                C = r(44230),
                g = r(37670),
                S = r(4370),
                b = r(72288),
                y = r(86790),
                A = r(60266),
                k = r(93317),
                E = r(68142),
                j = r.n(E),
                R = r(65724),
                L = r(61013),
                I = r(29993),
                N = r(50408),
                O = r(69323),
                T = r(77605),
                P = r(10270),
                w = r(57072);
            let M = () => (window.innerWidth > w.f.xl ? 4 : window.innerWidth > 1200 ? 3 : 2);
            var D = r(19996),
                U = r(79939),
                H = r(86535),
                B = r(56265),
                W = r.n(B);
            let z = (0, s.PA)((e) => {
                var t, r;
                let { className: s } = e,
                    { formatMessage: a } = (0, l.A)(),
                    { clipsWillLike: n } = (0, b.g)().collection.clips;
                return (
                    n.isNeededToLoad && (0, o.use)(n.getData()),
                    (0, i.jsx)(D.F, {
                        blockId: H.h.CLIPS_CAROUSEL,
                        blockType: H.h.CLIPS_CAROUSEL,
                        blockPosX: 1,
                        blockPosY: 7,
                        objectsCount: null != (r = null == (t = n.clips) ? void 0 : t.length) ? r : 0,
                        children: (0, i.jsx)(U.K, {
                            className: (0, R.$)(W().root, s),
                            containerClassName: W().carouselBlock,
                            carouselItemClassName: (0, R.$)(W().carouselItem, W().important),
                            headerClassName: (0, R.$)(W().carouselBlockHeader, W().carouselBlock),
                            isShimmerVisible: n.isLoading,
                            isShimmerActive: !0,
                            title: a({ id: 'entity-names.clips-will-like' }),
                            clips: n.clips || [],
                            headingVariant: 'h2',
                            'data-test-id': u.Kq.clip.CLIPS_CAROUSEL,
                        }),
                    })
                );
            });
            var Y = r(52300),
                F = r(71811),
                V = r.n(F);
            let K = (0, s.PA)(() => {
                let {
                        collection: {
                            clips: { clipsWillLike: e },
                        },
                    } = (0, b.g)(),
                    t = !e.isEmpty && !e.isRejected;
                return (0, i.jsxs)('div', {
                    className: V().root,
                    children: [
                        (0, i.jsxs)('div', {
                            className: V().content,
                            children: [
                                (0, i.jsx)(Y.I, { className: V().icon, size: 'xl', variant: 'clip' }),
                                (0, i.jsx)(p.DZ, {
                                    className: V().title,
                                    variant: 'h3',
                                    size: 'xs',
                                    'data-test-id': u.e8.landing.COLLECTION_CLIPS_BLOCK_LIKED_EMPTY_BLOCK_TITLE,
                                    children: (0, i.jsx)(a.A, { id: 'error-messages.empty-collection-clips-title' }),
                                }),
                                (0, i.jsx)(p.HL, {
                                    className: V().text,
                                    variant: 'span',
                                    type: 'controls',
                                    size: 'l',
                                    weight: 'normal',
                                    'data-test-id': u.e8.landing.COLLECTION_CLIPS_BLOCK_LIKED_EMPTY_BLOCK_TEXT,
                                    children: (0, i.jsx)(a.A, { id: 'error-messages.empty-collection-clips-text' }),
                                }),
                            ],
                        }),
                        t && (0, i.jsx)(z, {}),
                    ],
                });
            });
            var q = r(23471),
                X = r.n(q);
            let Z = (0, s.PA)((e) => {
                    let { virtualItem: t, resizeObserver: r, columns: s } = e,
                        [a, n] = (0, N.d)(),
                        { formatMessage: c } = (0, l.A)(),
                        {
                            collection: { clips: d },
                        } = (0, b.g)();
                    (0, o.useEffect)(
                        () => (
                            a && r && r.observe(a),
                            () => {
                                a && r && r.unobserve(a);
                            }
                        ),
                        [a, r],
                    );
                    let u = d.items.slice(t.index * s, t.index * s + s),
                        _ = d.pager && d.pager.total <= s ? 0 : 1,
                        p = !d.clipsWillLike.isEmpty && !d.clipsWillLike.isRejected;
                    return (0, i.jsxs)(
                        'div',
                        {
                            ref: n,
                            'data-index': t.index,
                            className: X().virtualItem,
                            style: { transform: 'translateY('.concat(t.start, 'px)') },
                            children: [
                                (0, i.jsx)('div', {
                                    style: { gridTemplateColumns: 'repeat('.concat(s, ', minmax(0, 1fr))') },
                                    className: (0, R.$)(X().virtualItemRow, {
                                        [X().virtualItemRow_withTopBorder]: t.index === _ + 1 && p,
                                        [X().virtualItemRow_withBottomBorder]: t.index === _ && p,
                                    }),
                                    children:
                                        null == u
                                            ? void 0
                                            : u.map((e, t) => {
                                                  if (!e) {
                                                      let e = c({ id: 'loading-messages.entity-is-loading' }, { entityName: c({ id: 'entity-names.clip' }) });
                                                      return (0, i.jsx)(T.k, { 'aria-label': e }, t);
                                                  }
                                                  return (0, i.jsx)(O.F, { clip: e }, e.clipId);
                                              }),
                                }),
                                t.index === _ && p && (0, i.jsx)(z, { className: X().clipsWillLike }),
                            ],
                        },
                        t.key,
                    );
                }),
                J = (0, s.PA)((e) => {
                    var t;
                    let { contentScrollRef: r } = e,
                        {
                            collection: { clips: s },
                            user: l,
                        } = (0, b.g)(),
                        [a, n] = (0, o.useState)(M),
                        [c, d] = (0, N.d)(),
                        _ = s.pager && s.pager.total <= a ? 0 : 1,
                        { virtualizer: p, resizeObserver: h } = (0, P.r)({
                            gap: 24,
                            count: s.pager ? Math.ceil((null == (t = s.pager) ? void 0 : t.total) / a) : 5,
                            getEstimateSize: (e) => (e === _ ? 800 : 400),
                            containerRef: c,
                            useVirtualizerMeasurement: !1,
                        }),
                        f = (0, I.c)((e) => {
                            l.account.data.uid && s.getData({ userId: l.account.data.uid, page: e, pageSize: 20 });
                        }),
                        v = p.getTotalSize(),
                        x = p.getVirtualItems(),
                        C = (0, I.c)((e) => {
                            let t = Math.floor((e.startIndex * a) / 20),
                                r = Math.ceil((e.endIndex * a) / 20);
                            for (let e = t; e <= r; e++) f(e);
                        });
                    ((0, o.useEffect)(() => {
                        s.isNeededToLoad && (null == r || r.scrollTo({ top: 0, behavior: 'instant' }), s.setInitialShimmer(), f());
                    }, [s, s.isNeededToLoad, f, r]),
                        (0, o.useEffect)(() => {
                            !p.isScrolling && p.range && C(p.range);
                        }, [C, p.range, p.isScrolling]));
                    let g = (0, L.A)(() => {
                        n(M);
                    }, 100);
                    return ((0, o.useEffect)(
                        () => (
                            g(),
                            window.addEventListener('resize', g),
                            () => {
                                window.removeEventListener('resize', g);
                            }
                        ),
                        [g],
                    ),
                    s.isEmpty)
                        ? (0, i.jsx)(K, {})
                        : s.isRejected
                          ? (0, i.jsx)(m.SomethingWentWrong, {})
                          : (0, i.jsx)('div', {
                                className: X().virtualScroll,
                                style: { height: ''.concat(v, 'px') },
                                ref: d,
                                'data-test-id': u.Kq.clip.COLLECTION_LIKED_CLIPS_BLOCK,
                                children: x.map((e) => (0, i.jsx)(Z, { virtualItem: e, resizeObserver: h, columns: a }, e.index)),
                            });
                }),
                G = (0, s.PA)(() => {
                    let {
                            collection: { clips: e },
                        } = (0, b.g)(),
                        { formatMessage: t } = (0, l.A)(),
                        r = (0, x.W)(),
                        s = (0, f.d)(),
                        { contentScrollRef: E, setContentScrollRef: R } = (0, C.g)();
                    return (!s && e.isLoaded && (0, n.redirect)(S.Z.collection.href),
                    (0, g.J)(e.isResolved),
                    (0, o.useEffect)(
                        () => () => {
                            e.reset();
                        },
                        [e],
                    ),
                    e.isRejected)
                        ? (0, i.jsx)(m.SomethingWentWrong, {})
                        : (0, i.jsx)(d.a, {
                              shouldTrackIncomingDeeplink: !0,
                              pageId: c.AppScreen.OwnClips,
                              pageIdForFrom: v.b.OWN_CLIPS,
                              children: (0, i.jsxs)(h.h, {
                                  scrollElement: E,
                                  outerTitle: t({ id: 'entity-names.clips' }),
                                  children: [
                                      (0, i.jsx)(k.Y, {
                                          variant: k.V.TEXT,
                                          withForwardControl: !1,
                                          withBackwardControl: r.canBack,
                                          children: (0, i.jsx)(p.DZ, {
                                              id: 'collection-artists-header',
                                              variant: 'h1',
                                              weight: 'bold',
                                              size: 'xl',
                                              lineClamp: 1,
                                              children: (0, i.jsx)(a.A, { id: 'entity-names.clips' }),
                                          }),
                                      }),
                                      (0, i.jsxs)(_.C, {
                                          scrollableContainerRef: R,
                                          className: j().root,
                                          containerClassName: j().content,
                                          scrollContentClassName: j().scrollContent,
                                          'data-test-id': u.Xk.collection.COLLECTION_CLIPS_PAGE,
                                          children: [(0, i.jsx)(J, { contentScrollRef: E }), (0, i.jsx)(A.A, { children: (0, i.jsx)(y.w, { className: j().footer }) })],
                                      }),
                                  ],
                              }),
                          });
                });
        },
        71811: (e) => {
            e.exports = {
                root: 'CollectionClipsPageEmpty_root__P29ns',
                content: 'CollectionClipsPageEmpty_content__gIM_C',
                icon: 'CollectionClipsPageEmpty_icon__jDAZP',
                title: 'CollectionClipsPageEmpty_title__DKJ_3',
                text: 'CollectionClipsPageEmpty_text__F_Too',
            };
        },
        76827: (e) => {
            e.exports = {
                root: 'ClipCardShimmer_root__sIvNr',
                cover: 'ClipCardShimmer_cover__yA4jz',
                title: 'ClipCardShimmer_title__MCApK',
                text: 'ClipCardShimmer_text__ajZGv',
            };
        },
        77605: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => n });
            var i = r(88800),
                s = r(19994),
                o = r(64310),
                l = r(76827),
                a = r.n(l);
            let n = (e) => {
                let { isActive: t } = e;
                return (0, i.jsxs)('div', {
                    className: a().root,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    children: [
                        (0, i.jsx)(s.W, { isActive: t, className: a().cover, radius: 'l' }),
                        (0, i.jsx)(o.n, { isActive: t, className: a().title }),
                        (0, i.jsx)(o.n, { isActive: t, className: a().text }),
                    ],
                });
            };
        },
        79939: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => m });
            var i = r(88800),
                s = r(65724),
                o = r(84961),
                l = r(53548),
                a = r(35412),
                n = r(18486),
                c = r(31764),
                d = r(7857),
                u = r.n(d),
                _ = r(93671);
            let p = (0, o.PA)((e) => {
                    let {
                            clipCardTitleClassName: t,
                            clipCardArtistLinkClassName: r,
                            carouselItemClassName: o,
                            forwardRef: d,
                            isShimmerVisible: p,
                            isShimmerActive: m,
                            title: h,
                            description: f,
                            containerClassName: v,
                            headerClassName: x,
                            viewAllActionLink: C,
                            artistIdWithoutLink: g,
                            withVideo: S = !0,
                            clips: b,
                            headingVariant: y,
                            className: A,
                            shouldOpenModalOnCardClick: k = !0,
                            itemCounter: E,
                            ...j
                        } = e,
                        R = (0, l.useId)(),
                        L = (0, l.useRef)(null);
                    return (0, i.jsxs)('section', {
                        className: (0, s.$)(u().root, A),
                        ref: d,
                        ...(0, a.OZ)(j),
                        children: [
                            (0, i.jsx)(n.T, {
                                className: x,
                                labeledForId: R,
                                title: h,
                                description: f,
                                viewAllActionLink: C,
                                controls: (0, i.jsx)(c.X, { className: u().controls, carouselRef: L }),
                                headingVariant: y,
                                withDescription: !!f,
                            }),
                            (0, i.jsx)(_.t, {
                                clipCardTitleClassName: t,
                                clipCardArtistLinkClassName: r,
                                carouselItemClassName: o,
                                isShimmerVisible: p,
                                isShimmerActive: m,
                                containerClassName: v,
                                artistIdWithoutLink: g,
                                withVideo: S,
                                clips: b,
                                shouldOpenModalOnCardClick: k,
                                itemCounter: E,
                                ref: L,
                                'aria-labelledby': R,
                            }),
                        ],
                    });
                }),
                m = (0, l.forwardRef)((e, t) => (0, i.jsx)(p, { forwardRef: t, ...e }));
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        86535: (e, t, r) => {
            'use strict';
            r.d(t, { h: () => s });
            var i = r(64284),
                s = (function (e) {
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
        86790: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => k });
            var i = r(88800),
                s = r(65724),
                o = r(84961),
                l = r(50987),
                a = r(30282),
                n = r(94144),
                c = (function (e) {
                    return (
                        (e.YANDEX = 'YANDEX'),
                        (e.YANDEX_PROJECTS = 'YANDEX_PROJECTS'),
                        (e.COPYRIGHT_HOLDER = 'COPYRIGHT_HOLDER'),
                        (e.AGREEMENT = 'AGREEMENT'),
                        (e.RECOMMENDATION_RULES = 'RECOMMENDATION_RULES'),
                        (e.HELP = 'HELP'),
                        (e.PRIVACY_POLICY = 'PRIVACY_POLICY'),
                        e
                    );
                })({});
            let d = (e, t, r) => {
                    switch (e) {
                        case c.YANDEX:
                            if ('ru' === t) return 'https://ya.ru';
                            return;
                        case c.YANDEX_PROJECTS:
                            return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                        case c.COPYRIGHT_HOLDER:
                            return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(r);
                        case c.AGREEMENT:
                            return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(r);
                        case c.RECOMMENDATION_RULES:
                            return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                        case c.HELP:
                            return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(r);
                        case c.PRIVACY_POLICY:
                            return 'https://yandex.'.concat(t, '/legal/confidential/').concat(r);
                    }
                },
                u = (e) => {
                    let { formatMessage: t, language: r, tld: i, year: s } = e;
                    return {
                        year: s,
                        yandexMusic: { id: c.YANDEX, title: t({ id: 'footer.yandex-music' }), url: d(c.YANDEX, i, r) },
                        yandexProjects: { id: c.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: d(c.YANDEX_PROJECTS, i, r) },
                    };
                };
            var _ = r(62293),
                p = r(99839);
            let m = (e) => e(new Date(), (0, p.m)());
            var h = r(51611),
                f = r(72288),
                v = r(11006),
                x = r.n(v),
                C = r(17392),
                g = r(29504),
                S = r(91292);
            let b = (e) => {
                    let { className: t, data: r } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, s.$)(x().copyrights, t),
                        'data-test-id': C.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, i.jsxs)(g.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: x().text,
                                children: [
                                    '\xa9 ',
                                    r.year,
                                    ' \xa0',
                                    (0, i.jsx)(S.N, {
                                        target: '_blank',
                                        href: r.yandexMusic.url,
                                        className: (0, s.$)(x().copyrightLink, x().yandexMusicLink),
                                        'data-test-id': C.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: r.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(g.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, i.jsx)(S.N, {
                                target: '_blank',
                                href: r.yandexProjects.url,
                                className: x().copyrightLink,
                                'data-test-id': C.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: r.yandexProjects.title,
                            }),
                        ],
                    });
                },
                y = (e) => {
                    let { disclaimer: t, links: r } = e;
                    return (0, i.jsxs)('div', {
                        className: x().links,
                        children: [
                            (0, i.jsx)('ol', {
                                className: x().list,
                                'data-test-id': C.S7.FOOTER_LINKS_LIST,
                                children: r.map((e) => {
                                    let { id: t, title: r, url: s } = e;
                                    return (0, i.jsx)(
                                        'li',
                                        {
                                            className: x().item,
                                            children: (0, i.jsx)(S.N, { target: '_blank', href: s, className: x().link, 'data-test-id': C.S7.FOOTER_LINK, children: r }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, i.jsx)(g.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: x().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': C.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                A = (e) => {
                    let { className: t, data: r } = e;
                    return (0, i.jsxs)('footer', {
                        className: (0, s.$)(x().root, x().important, t),
                        'data-test-id': C.S7.FOOTER,
                        children: [(0, i.jsx)(y, { links: r.links, disclaimer: r.disclaimer }), (0, i.jsx)(b, { data: r.copyrights })],
                    });
                };
            (0, o.PA)((e) => {
                let { className: t } = e,
                    { location: r } = (0, f.g)(),
                    { formatDate: s, formatMessage: o } = (0, l.A)(),
                    { language: a } = (0, h.h)(),
                    n = u({ formatMessage: o, language: a, tld: r.tld, year: m(s) });
                return (0, i.jsx)(b, { className: t, data: n });
            });
            let k = (0, o.PA)((e) => {
                var t;
                let { className: r } = e,
                    { experiments: o, location: p, user: v } = (0, f.g)(),
                    { formatDate: C, formatMessage: g } = (0, l.A)(),
                    { isEnabled: S } = null != (t = (0, n.P)()) ? t : {},
                    { language: b } = (0, h.h)(),
                    y = ((e) => {
                        let { checkExperiment: t, formatMessage: r, isWebApplication: i, language: s, tld: o, userRegion: l, year: a } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: r, tld: i, language: s, userRegion: o } = e,
                                    l = { id: c.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: d(c.COPYRIGHT_HOLDER, i, s) },
                                    a = { id: c.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: d(c.PRIVACY_POLICY, i, s) },
                                    n = { id: c.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: d(c.AGREEMENT, i, s) },
                                    u = { id: c.RECOMMENDATION_RULES, title: t({ id: 'footer.links-recommendation-rules' }), url: d(c.RECOMMENDATION_RULES, i, s) },
                                    _ = { id: c.HELP, title: t({ id: 'footer.links-help' }), url: d(c.HELP, i, s) },
                                    p = [l, n, u];
                                return (r && 'ru' === o && p.push(a), p.push(_), p);
                            })({ formatMessage: r, isWebApplication: i, language: s, tld: o, userRegion: l }),
                            disclaimer: (0, _.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => r({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => r({ id: 'footer.explicit-content' }),
                                userRegion: l,
                            }),
                            copyrights: u({ formatMessage: r, language: s, tld: o, year: a }),
                        };
                    })({
                        checkExperiment: (e, t) => o.checkExperiment(e, t),
                        formatMessage: g,
                        isWebApplication: a.$3,
                        tld: p.tld,
                        language: b,
                        userRegion: v.account.data.userSessionRegionIso,
                        year: m(C),
                    });
                return (0, i.jsx)(A, { className: (0, s.$)({ [x().root_withOffsetForDeeplink]: S }, r), data: y });
            });
        },
        88021: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => d });
            var i,
                s = r(46257),
                o = r(53548),
                l = {
                    352: (e) => {
                        e.exports = s;
                    },
                    810: (e) => {
                        e.exports = i || (i = r.t(o, 2));
                    },
                },
                a = {};
            function n(e) {
                var t = a[e];
                if (void 0 !== t) return t.exports;
                var r = (a[e] = { exports: {} });
                return (l[e](r, r.exports, n), r.exports);
            }
            var c = {};
            ((() => {
                (Object.defineProperty(c, 'X', { value: !0 }), (c.l = void 0));
                let e = n(810),
                    t = n(352);
                c.l = (r) => {
                    let [i, s] = (0, e.useState)(!0),
                        [o, l] = (0, e.useState)(!0),
                        a = () => {
                            let e = null == r ? void 0 : r.current;
                            e && (s(0 === e.scrollLeft), l(e.scrollWidth - e.scrollLeft <= e.offsetWidth + 10));
                        };
                    ((0, e.useEffect)(() => {
                        a();
                    }, [r, a]),
                        (0, e.useEffect)(() => {
                            let e = null == r ? void 0 : r.current;
                            return (
                                null == e || e.addEventListener('scroll', a),
                                window.addEventListener('resize', a),
                                () => {
                                    (null == e || e.removeEventListener('scroll', a), window.removeEventListener('resize', a));
                                }
                            );
                        }, [r, a]));
                    let n = (0, e.useMemo)(
                        () =>
                            (0, t.throttle)(
                                () => {
                                    r && r.current && (r.current.scrollLeft += r.current.offsetWidth / 2);
                                },
                                420,
                                { trailing: !1 },
                            ),
                        [r],
                    );
                    return {
                        swipeBackward: (0, e.useMemo)(
                            () =>
                                (0, t.throttle)(
                                    () => {
                                        r && r.current && (r.current.scrollLeft -= r.current.offsetWidth / 2);
                                    },
                                    420,
                                    { trailing: !1 },
                                ),
                            [r],
                        ),
                        swipeForward: n,
                        shouldBackwardButtonBeDisabled: i,
                        shouldForwardButtonBeDisabled: o,
                        shouldHideControls: i && o,
                    };
                };
            })(),
                c.X);
            var d = c.l;
        },
        89544: (e) => {
            e.exports = {
                root: 'CarouselControls_root__E_hwc',
                control: 'CarouselControls_control__L8t4i',
                control_hidden: 'CarouselControls_control_hidden__pLrn6',
                control_withSecondaryColor: 'CarouselControls_control_withSecondaryColor__KqSEN',
            };
        },
        90224: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => h });
            var i = r(88800),
                s = r(65724),
                o = r(84961),
                l = r(53548),
                a = r(50987),
                n = r(17392),
                c = r(52300),
                d = r(62837),
                u = r(72288),
                _ = r(94398),
                p = r(17332),
                m = r.n(p);
            let h = (0, o.PA)((e) => {
                let { className: t, getDescriptionTexts: r, trackId: o, containerClassName: p, variant: h, // for PulseSync: BEGIN accept custom native disclaimer icons
                iconVariant: iconOverride
                // for PulseSync: END accept custom native disclaimer icons
                , size: f = 'xxxs', ...v } = e,
                    { formatMessage: x } = (0, a.A)(),
                    {
                        settings: { isMobile: C },
                    } = (0, u.g)(),
                    [g, S] = (0, l.useState)(null);
                (0, l.useEffect)(() => {
                    r && r().then(S);
                }, [r, o]);
                let {
                    iconVariant: b,
                    descriptionText: y,
                    isTooltipEnabled: A,
                    ariaLabel: k,
                } = ((e, t) => {
                    let { variant: r, descriptionTexts: i, isMobile: s } = e,
                        o = (null == i ? void 0 : i.join('\n')) || '';
                    return {
                        iconVariant: ((e) => {
                            switch (e) {
                                case d.JU.E:
                                    return 'explicit';
                                case d.JU.AGE_12:
                                case d.JU.AGE_16:
                                case d.JU.AGE_18:
                                    return 'adult';
                                case d.JU.EXCLAMATION:
                            }
                            return 'exclamation';
                        })(r),
                        descriptionText: o,
                        isTooltipEnabled: !!(null == i ? void 0 : i.length) && !s,
                        ariaLabel: o.length > 0 ? o : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: h, descriptionTexts: g, isMobile: C }, x);
                return (0, i.jsx)(_.k, {
                    description: y,
                    placement: 'bottom-start',
                    enabled: A,
                    children: (0, i.jsx)('span', {
                        className: p,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            h === d.JU.SUBSTITUTED
                                ? (0, i.jsxs)('svg', {
                                      className: (0, s.$)(m().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': k,
                                      style: { width: 'var(--ym-icon-size-'.concat(f, ')'), height: 'var(--ym-icon-size-'.concat(f, ')') },
                                      ...v,
                                      'data-test-id': n.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, i.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, i.jsx)('text', {
                                              x: '8',
                                              y: '9',
                                              fill: 'currentColor',
                                              fontSize: '7',
                                              fontWeight: '700',
                                              textAnchor: 'middle',
                                              dominantBaseline: 'middle',
                                              children: 'S',
                                          }),
                                      ],
                                  })
                                : (0, i.jsx)(c.I, {
                                      className: (0, s.$)(m().explicitMark, t),
                                      'aria-label': k,
                                      variant: iconOverride ? (c.resolveIcon(iconOverride)?.variant ?? 'exclamation') : b,
                                      size: iconOverride ? (c.resolveIcon(iconOverride)?.size ?? f) : f,
                                      style: iconOverride ? { width: `var(--ym-icon-size-${f})`, height: `var(--ym-icon-size-${f})` } : undefined,
                                      ...v,
                                      'data-test-id': n.S7.EXPLICIT_MARK_ICON,
                                  }),
                        // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        90865: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                view: 'ClipCard_view__MYSwA',
                playButton: 'ClipCard_playButton__0Wyss',
                duration: 'ClipCard_duration__89ZCx',
                image: 'ClipCard_image__hSUud',
                media: 'ClipCard_media__dU4RM',
                unavailableCover: 'ClipCard_unavailableCover__Zd9jl',
                cover: 'ClipCard_cover__ztEok',
                cover_withoutOffset: 'ClipCard_cover_withoutOffset__aasE2',
                root: 'ClipCard_root__kzWjg',
                srTitleLink: 'ClipCard_srTitleLink__0tQdz',
                title: 'ClipCard_title__I1s7Q',
                artistLink: 'ClipCard_artistLink__t6oPP',
                titleLink: 'ClipCard_titleLink__g3HDM',
                version: 'ClipCard_version__w9PM7',
            };
        },
        93671: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => h });
            var i = r(88800),
                s = r(65724),
                o = r(84961),
                l = r(53548),
                a = r(7356),
                n = r(23248),
                c = r(53323),
                d = r(69323),
                u = r(77605),
                _ = r(55737),
                p = r.n(_);
            let m = (0, o.PA)((e) => {
                    let {
                            forwardRef: t,
                            clipCardTitleClassName: r,
                            clipCardArtistLinkClassName: o,
                            carouselItemClassName: _,
                            isShimmerVisible: m,
                            isShimmerActive: h,
                            containerClassName: f,
                            artistIdWithoutLink: v,
                            withVideo: x = !0,
                            clips: C,
                            shouldOpenModalOnCardClick: g = !0,
                            itemCounter: S,
                        } = e,
                        b = (0, l.useId)(),
                        y = (0, l.useMemo)(() => {
                            if (m) return Array.from({ length: 5 }, (e, t) => (0, i.jsx)(u.k, { isActive: h }, t));
                            return null == C
                                ? void 0
                                : C.map((e, t) =>
                                      (0, i.jsx)(
                                          n.B,
                                          {
                                              objectType: a.DomainObjectType.Video,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              objectId: String(e.clipId),
                                              children: (0, i.jsx)(d.F, {
                                                  titleClassName: r,
                                                  artistLinkClassName: o,
                                                  clip: e,
                                                  withVideo: x,
                                                  artistIdWithoutLink: v,
                                                  shouldOpenModalOnCardClick: g,
                                              }),
                                          },
                                          e.clipId,
                                      ),
                                  );
                        }, [r, o, m, h, v, x, C, g]);
                    return (0, i.jsx)(c.F, {
                        className: (0, s.$)(p().itemCounter, { [p()['itemCounter_'.concat(S)]]: S }, f),
                        ref: t,
                        itemClassName: (0, s.$)(p().item, p().important, _),
                        'aria-labelledby': b,
                        children: y,
                    });
                }),
                h = (0, l.forwardRef)((e, t) => (0, i.jsx)(m, { forwardRef: t, ...e }));
        },
        94144: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => s, P: () => o });
            var i = r(53548);
            let s = (0, i.createContext)(null),
                o = () => (0, i.useContext)(s);
        },
        94398: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => d });
            var i = r(88800),
                s = r(17392),
                o = r(17610),
                l = r(29504),
                a = r(37438),
                n = r.n(a);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: r, title: a, placement: d = 'top', children: u } = e;
                    return (0, i.jsxs)(o.m_, {
                        enabled: r,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, i.jsx)(o.ZI, {
                                className: n().root,
                                'data-test-id': s.S7.TOOLTIP_WITH_TITLE,
                                children: (0, i.jsxs)('div', {
                                    className: n().text,
                                    children: [
                                        a && (0, i.jsx)(l.HL, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: a }),
                                        (0, i.jsx)(l.HL, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: n().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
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
        97361: (e, t, r) => {
            'use strict';
            r.d(t, { P: () => o });
            var i = r(50987),
                s = r(29831);
            let o = (e) => {
                let { formatMessage: t } = (0, i.A)();
                return (0, s.j)(e, t);
            };
        },
        99279: (e, t, r) => {
            'use strict';
            r.d(t, { SomethingWentWrong: () => L });
            var i = r(88800),
                s = r(65724),
                o = r(84961),
                l = r(53548),
                a = r(74648);
            r(30282);
            var n = r(7356),
                c = r(15816),
                d = r(94159),
                u = r(65338),
                _ = r(96817),
                p = r(52300),
                m = r(29504),
                h = r(44230),
                f = r(4370),
                v = r(72288),
                x = r(97956),
                C = r(56248),
                g = r(90688),
                S = r(78940);
            let b = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var y = r(96856),
                A = r.n(y);
            let k = (0, o.PA)((e) => {
                let { className: t, withBackwardControl: r = !0, onBack: o } = e,
                    { slam: l } = (0, v.g)(),
                    { contentRef: n } = (0, h.g)(),
                    c = (0, S.Z)(f.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, s.$)(A().root, t),
                    children: [
                        r &&
                            (0, i.jsx)(C.L, {
                                withBackwardFallback: '/',
                                className: (0, s.$)(A().navigation, { [A().navigation_desktop]: !n }),
                                withForwardControl: !1,
                                onBackwardClick: o,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, s.$)(A().content, { [A().content_shrink]: !r }),
                            children: [
                                (0, i.jsx)(g._V, { className: A().image, src: b.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: A().message,
                                    children: [
                                        (0, i.jsx)(m.DZ, {
                                            className: A().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(a.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(m.HL, {
                                            className: A().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(a.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                l.hasDownloadedTracks &&
                                    (0, i.jsx)(_.$, {
                                        className: A().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(m.HL, {
                                            className: A().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(a.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var E = r(9184),
                j = r.n(E);
            let R = (0, o.PA)((e) => {
                    let { className: t, withBackwardControl: r = !0, onBack: o } = e,
                        u = (0, l.useContext)(v.P),
                        { contentRef: g } = (0, h.g)(),
                        S = null == u ? void 0 : u.experiments.checkExperiment(x.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let b = (0, d.I)(),
                        y = (0, l.useCallback)(() => {
                            (b({
                                actionType: n.ActionType.Refresh,
                                userInteractionType: n.UserInteractionType.Tap,
                                entityType: n.EntityTypes.Error,
                                entityId: n.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = f.Z.main.href));
                        }, [b]);
                    return S
                        ? (0, i.jsx)(k, { className: t, withBackwardControl: r, onBack: o })
                        : (0, i.jsxs)('div', {
                              className: (0, s.$)(j().root, t),
                              children: [
                                  r &&
                                      (0, i.jsx)(C.L, {
                                          withBackwardFallback: '/',
                                          className: (0, s.$)(j().navigation, { [j().navigation_desktop]: !g }),
                                          withForwardControl: !1,
                                          onBackwardClick: o,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, s.$)(j().content, { [j().content_shrink]: !r }),
                                      children: [
                                          (0, i.jsx)(p.I, { className: j().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(m.DZ, {
                                              className: (0, s.$)(j().title, j().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(a.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(m.HL, {
                                              className: (0, s.$)(j().text, j().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(a.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(_.$, {
                                              onClick: y,
                                              className: j().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(m.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(a.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                L = (e) =>
                    (0, i.jsx)(u.a, {
                        pageId: n.AppScreen.ErrorScreen,
                        pageStyle: n.PageStyles.Fullscreen,
                        pagePlacement: n.PagePlacements.Fullscreen,
                        mainObjectType: n.DomainObjectType.NonApplicable,
                        mainObjectId: n.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(R, { ...e }),
                    });
            L.displayName = 'SomethingWentWrong';
        },
        99313: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => i });
            var i = (function (e) {
                return ((e.VARIOUS_CLIP_CONTEXT = 'various-clip-context'), e);
            })({});
        },
        99839: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => i });
            let i = () => ({ year: 'numeric' });
        },
        99890: (e, t, r) => {
            'use strict';
            r.d(t, { C8: () => o, UC: () => l, dM: () => a, uV: () => n });
            var i = r(89916),
                s = r(66363);
            let o = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                l = (e) => (e.uid ? 'authorized' : 'no-uid'),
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
                2828, 9904, 8546, 9967, 8809, 4988, 9541, 3266, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 2837, 5668, 4732, 9087, 1598, 1928, 943,
                900, 9934, 2470, 7670, 2671, 763, 2670, 7358,
            ],
            () => e((e.s = 19446)),
        ),
            (_N_E = e.O()));
    },
]);

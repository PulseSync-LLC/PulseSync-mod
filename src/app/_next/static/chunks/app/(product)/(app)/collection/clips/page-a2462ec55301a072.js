(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9923],
    {
        1344: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => s });
            let r = [
                    { queryKey: 'utm_campaign', resultKey: 'utmCampaign' },
                    { queryKey: 'utm_medium', resultKey: 'utmMedium' },
                    { queryKey: 'utm_source', resultKey: 'utmSource' },
                    { queryKey: 'utm_term', resultKey: 'utmTerm' },
                    { queryKey: 'yclid', resultKey: 'yclid' },
                ],
                s = (e) =>
                    r.reduce((t, i) => {
                        let { queryKey: r, resultKey: s } = i;
                        return ('string' == typeof e[r] && (t[s] = e[r]), t);
                    }, {});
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
        4370: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => s });
            var r = i(67174);
            let s = {
                main: (0, r.u)('/'),
                chart: (0, r.u)('/chart'),
                chartPodcasts: (0, r.u)('/chart/podcasts'),
                collection: (0, r.u)('/collection'),
                collectionAlbums: (0, r.u)('/collection/albums'),
                collectionArtists: (0, r.u)('/collection/artists'),
                collectionClips: (0, r.u)('/collection/clips'),
                collectionDislikes: (0, r.u)('/collection/dislikes'),
                collectionKids: (0, r.u)('/collection/kids'),
                collectionKidsAlbums: (0, r.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, r.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, r.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, r.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, r.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, r.u)('/collection/multivibes'),
                collectionVibes: (0, r.u)('/collection/vibes'),
                collectionPlaylists: (0, r.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, r.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, r.u)('/collection/playlists/liked'),
                collectionShelf: (0, r.u)('/collection/shelf'),
                collectionShelfLiked: (0, r.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, r.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, r.u)('/collection/shelf/recently-played'),
                concerts: (0, r.u)('/concerts'),
                kids: (0, r.u)('/kids'),
                mixes: (0, r.u)('/mixes'),
                musicHistory: (0, r.u)('/music-history'),
                muzmarket: (0, r.u)('/muzmarket'),
                mymusic: (0, r.u)('/mymusic'),
                mymusicDownloadsTracks: (0, r.u)('/mymusic/downloads/tracks'),
                multivibe: (0, r.u)('/multivibe'),
                nonMusic: (0, r.u)('/non-music'),
                pay: (0, r.u)('/pay'),
                userSlides: (0, r.u)('/slides/user'),
                search: (0, r.u)('/search'),
                searchHistory: (0, r.u)('/search/history'),
                settings: (0, r.u)('/settings'),
                video: (0, r.u)('/video'),
            };
        },
        7628: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => p });
            var r = i(88800),
                s = i(74648),
                l = i(58390),
                n = i(17392),
                a = i(18755),
                o = i(31006),
                c = i(24767),
                u = i(99890),
                d = i(4086),
                _ = i(41928);
            let p = (e) => {
                let { size: t = 'm', variant: i = 'default', color: p = 'primary', withRipple: m = !0, buttonText: h, isBlock: A, key: v, className: x } = e,
                    C = (0, l.useRouter)(),
                    g = (0, _.N)().get(d.QG),
                    T = (0, a.c)(() => {
                        g.authorizationUrl && ((0, u.uV)({ stage: 'attempt-start', trigger: 'user' }), C.push(g.authorizationUrl));
                    });
                return (0, r.jsx)(
                    o.t,
                    {
                        onClick: T,
                        className: x,
                        isBlock: A,
                        color: p,
                        variant: i,
                        size: t,
                        radius: 'xxxl',
                        withRipple: m,
                        'data-test-id': n.S7.UNAUTHORIZED_BUTTON,
                        children: h || (0, r.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, r.jsx)(s.A, { id: 'authorization.enter-button' }) }),
                    },
                    v,
                );
            };
        },
        8299: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => n });
            var r = i(18755),
                s = i(58217),
                l = i(72288);
            let n = (e) => {
                let { clip: t, callback: i } = e,
                    {
                        disclaimerModalState: n,
                        modals: { disclaimerModal: a },
                    } = (0, l.g)(),
                    o = (0, s.l)({ entity: t, callback: i, modalBehavior: { closeOnOutside: !1, closeOnEscape: !1 }, preventDefaultWhenSafe: !0 });
                return (0, r.c)((e) => {
                    if ((null == t ? void 0 : t.isAvailable) && t.isRestrictedByContentSettings) {
                        (null == e || e.preventDefault(), n.setContentRestriction(t.restrictedContentMark), a.open());
                        return;
                    }
                    o(e);
                });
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
        9512: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => n });
            var r = i(11689),
                s = i(53548),
                l = i(18755);
            let n = () => {
                let e = (0, s.useRef)(null),
                    t = (0, l.c)(() => {
                        e.current && ((e.current.currentTime = 0), e.current.play());
                    }),
                    i = (0, s.useMemo)(() => (0, r.A)(t, 500), [t]),
                    n = (0, l.c)(() => {
                        var t;
                        (i.cancel(), null == (t = e.current) || t.pause());
                    });
                return {
                    videoRef: (0, l.c)((t) => {
                        (t || n(), (e.current = t));
                    }),
                    handleMouseEnter: i,
                    handleMouseLeave: n,
                };
            };
        },
        9630: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => s, e: () => l });
            var r = i(53548);
            let s = (0, r.createContext)(null);
            function l() {
                return (0, r.useContext)(s);
            }
        },
        10270: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => c });
            var r = i(56949),
                s = i(53548),
                l = i(18755),
                n = i(44230),
                a = i(72288);
            let o = { width: 400, height: 400 },
                c = (e) => {
                    let { count: t, getEstimateSize: i, getItemKey: c, gap: u, containerRef: d, overscan: _ = 2, useVirtualizerMeasurement: p } = e,
                        {
                            settings: { isMobile: m },
                        } = (0, a.g)(),
                        { contentScrollRef: h } = (0, n.g)(),
                        A = (0, s.useRef)(new Map()),
                        v = (0, s.useRef)(void 0),
                        x = {
                            count: t,
                            gap: u,
                            getItemKey: c,
                            estimateSize: (e) => {
                                let t = A.current.get(String(e));
                                return null != t ? t : i(e);
                            },
                            overscan: _,
                            initialRect: o,
                            isScrollingResetDelay: 50,
                            scrollMargin: ((e, t, i, r) => {
                                if (!t) return 0;
                                let s = t.getBoundingClientRect().top;
                                return e && 1 ? s + window.scrollY : !e && i ? s - (r ? i.getBoundingClientRect().top + i.clientTop : 0) + i.scrollTop : 0;
                            })(m, d, h, p),
                        },
                        C = (0, r.XW)(x),
                        g = (0, r.Te)({ ...x, getScrollElement: () => h, initialOffset: null == h ? void 0 : h.scrollTop }),
                        T = m ? C : g;
                    p &&
                        (T.shouldAdjustScrollPositionOnItemSizeChange = (e) => {
                            let { scrollElement: t } = T;
                            if (!t) return !1;
                            let i = 'scrollY' in t ? t.scrollY : t.scrollTop;
                            return e.start < i && e.end <= i;
                        });
                    let E = (0, l.c)(() => {
                        T.measure();
                    });
                    return (
                        (0, s.useEffect)(() => {
                            p ||
                                v.current ||
                                (v.current = new ResizeObserver((e) => {
                                    let t = !1;
                                    (e.forEach((e) => {
                                        let i = e.target.getAttribute('data-index');
                                        if (e.target && i) {
                                            let r = e.contentRect.height;
                                            r && r !== A.current.get(i) && (A.current.set(i, e.contentRect.height), (t = !0));
                                        }
                                    }),
                                        t && E());
                                }));
                        }, [E, p]),
                        { virtualizer: T, resizeObserver: v.current }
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
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => B });
            var r = i(88800),
                s = i(65724),
                l = i(84961),
                n = i(53548),
                a = i(65840),
                o = i(24792),
                c = i(24548),
                u = i(18755),
                d = i(72288),
                _ = i(35994);
            let p = (e, t) => {
                let { withLink: i, separator: r } = t,
                    s = i && !e.various ? (0, _.R)(e.id) : null;
                return { artist: e, name: e.name, separator: r, link: s };
            };
            var m = i(21010),
                h = i.n(m),
                A = i(17392),
                v = i(24767),
                x = i(91292),
                C = i(50987),
                g = i(80822),
                T = i(7600),
                E = i(78940),
                S = i(55693),
                f = i(58217);
            let y = (0, l.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: s, captionSize: l = 'm', allArtistsTitle: n, withCustomTooltip: a, hoverSettings: c } = e,
                        {
                            name: _,
                            link: p,
                            title: m,
                            ariaLabel: h,
                            tooltipText: y,
                            isTooltipEnabled: I,
                            handleNavigate: R,
                        } = ((e) => {
                            var t, i;
                            let { item: r, allArtistsTitle: s, withCustomTooltip: l } = e,
                                { formatMessage: n } = (0, C.A)(),
                                a = ((e, t) => {
                                    let { item: i, allArtistsTitle: r, withCustomTooltip: s } = e,
                                        l = r || i.name;
                                    return {
                                        ...i,
                                        title: s ? void 0 : l,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: l,
                                        isTooltipEnabled: !r && s,
                                    };
                                })({ item: r, allArtistsTitle: s, withCustomTooltip: l }, n),
                                {
                                    track: o,
                                    settings: { isMobile: c },
                                } = (0, d.g)(),
                                _ = (0, E.Z)(null != (i = null == (t = a.link) ? void 0 : t.href) ? i : a.artist.url),
                                { sendNavigateSearchFeedback: p } = (0, S.z)(),
                                m = (0, T.S)(),
                                h = (0, u.c)((e) => {
                                    (c && o.isOpened && o.close(), _(e));
                                }),
                                A = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: r, fullscreenPlayer: s, fullscreenVideoPlayer: l } = (0, d.g)(),
                                        { modal: n } = r;
                                    return (0, f.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), n.isOpened && (r.reset(), n.close()), s.isOpened && s.close());
                                        },
                                        onAfterHandled: () => {
                                            l.modal.isOpened && l.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: a.artist, callback: h }),
                                v = (0, u.c)((e) => {
                                    (m({ to: g.AppScreen.ArtistScreen }), null == p || p(), A(e));
                                });
                            return { ...a, handleNavigate: v };
                        })({ item: t, allArtistsTitle: n, withCustomTooltip: a });
                    return p
                        ? (0, r.jsx)(x.N, {
                              ...p,
                              'aria-label': h,
                              className: i,
                              onClick: R,
                              title: m,
                              'data-test-id': A.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, r.jsx)(o.m, {
                                  enabled: I,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: y,
                                  hoverSettings: c,
                                  children: (0, r.jsx)(v.t, { variant: 'span', type: 'entity', size: l, weight: 'medium', className: s, children: _ }),
                              }),
                          })
                        : (0, r.jsx)(o.m, {
                              enabled: I,
                              offsetOptions: 4,
                              placement: 'top',
                              text: y,
                              hoverSettings: c,
                              children: (0, r.jsx)(v.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: l,
                                  weight: 'medium',
                                  className: s,
                                  title: m,
                                  'data-test-id': A.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: _,
                              }),
                          });
                }),
                I = (e) => {
                    let { group: t, linkClassName: i, captionClassName: s, captionSize: l, allArtistsTitle: a, withCustomTooltip: o, hoverSettings: c } = e;
                    return (0, r.jsxs)(r.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, r.jsx)(y, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: s,
                                captionSize: l,
                                allArtistsTitle: a,
                                withCustomTooltip: o,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, r.jsxs)(
                                    n.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, r.jsx)(y, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: s,
                                                captionSize: l,
                                                allArtistsTitle: a,
                                                withCustomTooltip: o,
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
            var R = i(74648),
                L = i(59583);
            let N = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: l } = e;
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        ' ',
                        (0, r.jsx)(L.N, {
                            role: 'button',
                            href: '',
                            className: (0, s.$)(h().spoiler, i),
                            onClick: l,
                            rel: 'nofollow',
                            'data-test-id': A.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, r.jsx)(R.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var O = i(61013),
                b = i(87819),
                P = i(40634),
                k = i(48468),
                j = i.n(k);
            let w = (0, l.PA)((e) => {
                    let { label: t, artists: i, forwardRef: s } = e;
                    return (0, r.jsxs)(o.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, b.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, r.jsx)('div', { ref: s, children: t }),
                            (0, r.jsx)(o.Z, { className: j().tooltipContent, children: i.map((e) => (0, r.jsx)(P.V, { artist: e, className: j().artistItem }, e.id)) }),
                        ],
                    });
                }),
                M = (0, n.forwardRef)((e, t) => (0, r.jsx)(w, { forwardRef: t, ...e }));
            var D = i(42551),
                U = i(70396),
                W = i.n(U);
            let Y = (0, l.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: l } = (0, C.A)();
                    return (0, r.jsx)(D.W1, {
                        isMobile: !0,
                        className: (0, s.$)(W().root, W().important),
                        label: t,
                        ariaLabel: l({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, r.jsx)(P.V, { artist: e }, e.id)),
                    });
                }),
                K = (0, l.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: s } = e,
                        [l, o] = (0, n.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, d.g)(),
                        _ = (0, u.c)(() => {
                            let e = s.current;
                            e && o(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        p = (0, a.L)(() =>
                            (0, O.A)(() => {
                                _();
                            }, 100),
                        );
                    if (
                        ((0, n.useEffect)(
                            () => (
                                window.addEventListener('resize', p),
                                _(),
                                () => {
                                    window.removeEventListener('resize', p);
                                }
                            ),
                            [p, _],
                        ),
                        (0, n.useEffect)(() => {
                            _();
                        }, [t, _]),
                        0 !== t.length)
                    )
                        return (l || c) && (!c || 1 !== t.length) ? (c ? (0, r.jsx)(Y, { artists: t, label: i }) : (0, r.jsx)(M, { artists: t, label: i })) : i;
                }),
                B = (0, l.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: l,
                            linkClassName: _,
                            captionClassName: m,
                            captionSize: A,
                            variant: v = 'breakAll',
                            spoilerComponent: x,
                            ...C
                        } = e,
                        g = ((e) => {
                            var t, i, r;
                            let { separator: s, visibleArtistsCount: l, withLink: a, withComposer: o, artistIdWithoutLink: c, withContextMenu: _ } = e,
                                m = null != (t = e.artists) ? t : [],
                                h = null == (i = e.withAllArtistsTitle) || i,
                                A = null == (r = e.withCustomTooltip) || r,
                                v = (0, n.useRef)(null),
                                [x, C] = (0, n.useState)(!1),
                                {
                                    settings: { isMobile: g },
                                } = (0, d.g)(),
                                T = ((!g || 1 === m.length) && _) || !_,
                                E = ((e, t) => {
                                    var i, r, s;
                                    let l = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        n = null == (r = null == t ? void 0 : t.withLink) || r,
                                        a = null != (s = null == t ? void 0 : t.separator) ? s : ', ',
                                        o = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(a),
                                        { visibleArtists: c, hiddenArtistsCount: u } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: r } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => r || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: l, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: r, separator: s, isFirst: l } = t;
                                                return {
                                                    primary: p(e, { withLink: r, separator: l ? void 0 : s }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = s ? e.separator : '';
                                                        return p(e, { withLink: r, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: n && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: a, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: o,
                                        hiddenArtistsCount: u,
                                    };
                                })(m, { separator: s, visibleArtistsCount: x ? void 0 : l, withComposer: o, withLink: !!T && a, artistIdWithoutLink: c }),
                                S = h ? E.allArtistsTitle : '',
                                f = (0, u.c)((e) => {
                                    (C(!0), e.preventDefault());
                                });
                            return {
                                artists: m,
                                groups: E.groups,
                                hiddenArtistsCount: E.hiddenArtistsCount,
                                allArtistsTitle: S,
                                withCustomTooltip: A,
                                withContextMenu: _,
                                labelRef: v,
                                handleOnSpoilerClick: f,
                                isTooltipEnabled: !!S && A && !_ && !g,
                                title: !S || A || _ ? void 0 : S,
                            };
                        })(C),
                        T = (0, a.L)(() =>
                            g.hiddenArtistsCount <= 0
                                ? null
                                : (0, n.isValidElement)(x)
                                  ? x
                                  : (0, r.jsx)(N, { spoilerClassName: l, spoilerArtistsCount: g.hiddenArtistsCount, handleOnSpoilerClick: g.handleOnSpoilerClick }),
                        ),
                        E = (0, r.jsx)(o.m, {
                            referenceRef: g.labelRef,
                            enabled: g.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: g.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, r.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, s.$)(h().root, h()['root_variant_'.concat(v)], { [h().root_clamp]: i && i > 0, [h().ellipsis]: !i }, t),
                                title: g.title,
                                children: [
                                    g.groups.map((e) =>
                                        (0, r.jsx)(
                                            I,
                                            {
                                                group: e,
                                                linkClassName: _,
                                                captionClassName: m,
                                                captionSize: A,
                                                allArtistsTitle: g.allArtistsTitle,
                                                withCustomTooltip: g.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    T,
                                ],
                            }),
                        });
                    return g.withContextMenu ? (0, r.jsx)(K, { labelRef: g.labelRef, artists: g.artists, label: E }) : E;
                });
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => O });
            var r = i(88800),
                s = i(65724),
                l = i(84961),
                n = i(53548),
                a = i(74648);
            i(30282);
            var o = i(80822),
                c = i(78126),
                u = i(17533),
                d = i(37848),
                _ = i(31006),
                p = i(19696),
                m = i(97674),
                h = i(24767),
                A = i(44230),
                v = i(4370),
                x = i(72288),
                C = i(97956),
                g = i(16689),
                T = i(74402),
                E = i(78940);
            let S = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var f = i(96856),
                y = i.n(f);
            let I = (0, l.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: l } = e,
                    { slam: n } = (0, x.g)(),
                    { contentRef: o } = (0, A.g)(),
                    c = (0, E.Z)(v.Z.mymusicDownloadsTracks.href);
                return (0, r.jsxs)('div', {
                    className: (0, s.$)(y().root, t),
                    children: [
                        i &&
                            (0, r.jsx)(g.L, {
                                withBackwardFallback: '/',
                                className: (0, s.$)(y().navigation, { [y().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: l,
                            }),
                        (0, r.jsxs)('div', {
                            className: (0, s.$)(y().content, { [y().content_shrink]: !i }),
                            children: [
                                (0, r.jsx)(T._, { className: y().image, src: S.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, r.jsxs)('div', {
                                    className: y().message,
                                    children: [
                                        (0, r.jsx)(m.t, {
                                            className: y().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, r.jsx)(a.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, r.jsx)(h.t, {
                                            className: y().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, r.jsx)(a.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                n.hasDownloadedTracks &&
                                    (0, r.jsx)(_.t, {
                                        className: y().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, r.jsx)(h.t, {
                                            className: y().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, r.jsx)(a.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var R = i(9184),
                L = i.n(R);
            let N = (0, l.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: l } = e,
                        d = (0, n.useContext)(x.P),
                        { contentRef: T } = (0, A.g)(),
                        E = null == d ? void 0 : d.experiments.checkExperiment(C.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let S = (0, u.I)(),
                        f = (0, n.useCallback)(() => {
                            (S({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = v.Z.main.href));
                        }, [S]);
                    return E
                        ? (0, r.jsx)(I, { className: t, withBackwardControl: i, onBack: l })
                        : (0, r.jsxs)('div', {
                              className: (0, s.$)(L().root, t),
                              children: [
                                  i &&
                                      (0, r.jsx)(g.L, {
                                          withBackwardFallback: '/',
                                          className: (0, s.$)(L().navigation, { [L().navigation_desktop]: !T }),
                                          withForwardControl: !1,
                                          onBackwardClick: l,
                                      }),
                                  (0, r.jsxs)('div', {
                                      className: (0, s.$)(L().content, { [L().content_shrink]: !i }),
                                      children: [
                                          (0, r.jsx)(p.t, { className: L().icon, variant: 'attention', size: 'xxl' }),
                                          (0, r.jsx)(m.t, {
                                              className: (0, s.$)(L().title, L().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, r.jsx)(a.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, r.jsxs)(h.t, {
                                              className: (0, s.$)(L().text, L().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, r.jsx)(a.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, r.jsx)(_.t, {
                                              onClick: f,
                                              className: L().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, r.jsxs)(h.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, r.jsx)(a.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                O = (e) =>
                    (0, r.jsx)(d.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, r.jsx)(N, { ...e }),
                    });
            O.displayName = 'SomethingWentWrong';
        },
        15947: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => a });
            var r = i(33580),
                s = i(28166),
                l = i(97261);
            let n = [r.cy.HTTP, r.cy.HTTPS, r.cy.MAILTO, r.cy.TEL, s.Lz],
                a = (e, t, i) => {
                    let a;
                    try {
                        a = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let o = (0, r.Rj)(e, { allowedProtocols: new Set([...n, a.protocol]), baseUrl: a.href });
                    return o.isAllowed
                        ? o.url.protocol === s.Lz
                            ? { type: l.I.DEEPLINK, href: e }
                            : '_blank' !== i && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(o.url, a)
                              ? { type: l.I.INTERNAL, href: e }
                              : { type: l.I.EXTERNAL, href: e }
                        : null;
                };
        },
        16704: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => p });
            var r = i(88800),
                s = i(84961),
                l = i(53548),
                n = i(50987),
                a = i(52104),
                o = i(17392),
                c = i(18755),
                u = i(31006),
                d = i(19696);
            let _ = (0, s.PA)((e) => {
                    let {
                            iconSize: t,
                            className: i,
                            size: s,
                            variant: l = 'default',
                            isPlaying: _ = !1,
                            onClick: p,
                            iconClassName: m,
                            disabled: h,
                            color: A,
                            buttonVariant: v = 'text',
                            children: x,
                            radius: C = 'round',
                            withHover: g,
                            withRipple: T = !1,
                            ariaDescribedBy: E,
                            forwardRef: S,
                            tabIndex: f,
                            ariaHidden: y,
                            shouldSendAnalyticsOnPlayClick: I,
                        } = e,
                        R = (0, a.g)(),
                        { formatMessage: L } = (0, n.A)(),
                        N = ''.concat(_ ? 'pause' : 'play').concat('filled' === l ? '_filled' : ''),
                        O = _ ? o.S7.PAUSE_BUTTON : o.S7.PLAY_BUTTON,
                        b = L(_ ? { id: 'player-actions.pause' } : { id: 'player-actions.play' }),
                        P = (0, c.c)((e) => {
                            (e.stopPropagation(), e.preventDefault(), null == p || p(e), I && !_ && R());
                        });
                    return (0, r.jsx)(u.t, {
                        className: i,
                        variant: v,
                        color: A,
                        radius: C,
                        size: s,
                        flexIcon: !0,
                        withRipple: T,
                        'aria-label': b,
                        onClick: P,
                        icon: (0, r.jsx)(d.t, { variant: N, size: t, className: m }),
                        disabled: h,
                        withHover: g,
                        'aria-describedby': E,
                        ref: S,
                        tabIndex: f,
                        'aria-hidden': y,
                        'data-test-id': O,
                        children: x,
                    });
                }),
                p = (0, l.forwardRef)((e, t) => (0, r.jsx)(_, { forwardRef: t, ...e }));
        },
        16717: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => n });
            var r = i(4370),
                s = i(34303),
                l = i(67174);
            let n = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    { href: i } = (0, l.u)(r.Z.video.href, { query: { [s.K.IDS]: e.join(','), [s.K.ACTIVE_INDEX]: String(t) } });
                return i;
            };
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18610: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => s });
            var r = i(53548);
            let s = () =>
                (0, r.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.pushState(t, '', e);
                    }
                }, []);
        },
        20585: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => r });
            var r = (function (e) {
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
            };
        },
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => r });
            let r = { delay: { open: 1e3, close: 0 } };
        },
        28166: (e, t, i) => {
            'use strict';
            i.d(t, { Lz: () => r, ov: () => s });
            let r = ''.concat('yandexmusic', ':'),
                s = ''.concat(r, '//');
        },
        29831: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => s });
            var r = i(48987);
            let s = (e, t) => {
                let { seconds: i, hours: s, minutes: l } = (0, r.e)(e);
                return t({ id: 'time.hours-minutes-seconds' }, { hours: s, minutes: l, seconds: i });
            };
        },
        34303: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => r });
            var r = (function (e) {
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
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => s });
            var r = i(67174);
            let s = (e) => (0, r.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => l });
            var r = i(53548);
            i(30282);
            var s = i(58390);
            let l = (e) => {
                let t = (0, s.usePathname)(),
                    [i, l] = (0, r.useState)(!1);
                ((0, r.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, r.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), l(!0));
                    }, [e, i, t]));
            };
        },
        38501: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => s });
            var r = i(72288);
            let s = () => {
                let {
                    settings: { isMobile: e },
                } = (0, r.g)();
                return !e;
            };
        },
        39079: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => a });
            var r = i(18755),
                s = i(27277),
                l = i(72288),
                n = i(9630);
            let a = (e) => {
                let { playContextParams: t, entityId: i, playbackId: a, sonataState: o } = e,
                    c = (0, n.e)(),
                    { sonataState: u } = (0, l.g)(),
                    d = o || u,
                    _ = !1,
                    p = !1,
                    { contextData: m } = t,
                    {
                        type: h,
                        meta: { id: A },
                    } = m,
                    v = d.contextId === String(A) && h === d.contextType;
                if (i) {
                    var x;
                    _ = i === (null == (x = d.entityMeta) ? void 0 : x.idWithContext);
                } else _ = v;
                return (
                    (p = _ && d.status === s.MT.PLAYING),
                    {
                        isPlaying: p,
                        isCurrent: _,
                        togglePlay: (0, r.c)(() => {
                            var e;
                            if (!c) return Promise.resolve();
                            let r = null == (e = d.entityMeta) ? void 0 : e.idWithContext;
                            return void 0 !== i && i === r ? c.togglePause(a) : c.playContext(t, a);
                        }),
                        restartPlay: (0, r.c)(() => {
                            null == c || c.setProgress(0, a);
                        }),
                    }
                );
            };
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => C });
            var r = i(88800),
                s = i(65724),
                l = i(84961),
                n = i(53548),
                a = i(80822),
                o = i(7600),
                c = i(17392),
                u = i(18755),
                d = i(74402),
                _ = i(42551),
                p = i(15757),
                m = i(24767),
                h = i(78940),
                A = i(72288),
                v = i(80932),
                x = i.n(v);
            let C = (0, l.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: l } = (0, A.g)(),
                    v = (0, h.Z)(t.url),
                    g = (0, o.S)(),
                    T = (0, n.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, r.jsx)(C, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    E = (0, u.c)((e) => {
                        (l.isOpened && l.close(), g({ to: a.AppScreen.ArtistScreen }), v(e));
                    });
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsxs)(_.Dr, {
                            className: (0, s.$)(x().root, i),
                            onClick: E,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, r.jsx)(p.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, r.jsx)(d._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, r.jsx)(m.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        T,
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
        44230: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => s, g: () => l });
            var r = i(53548);
            let s = (0, r.createContext)({
                    contentRef: null,
                    defaultLayoutRef: null,
                    contentRootRef: null,
                    contentScrollRef: null,
                    sideBannerRef: null,
                    playlistStickyFiltersRef: null,
                    playlistStaticFiltersRef: null,
                    compositePlayerBarRef: null,
                    paywallRef: null,
                    setDefaultLayoutRef: () => {},
                    setContentRef: () => {},
                    setContentRootRef: () => {},
                    setSideBannerRef: () => {},
                    setContentScrollRef: () => {},
                    setPlaylistStickyFiltersRef: () => {},
                    setPlaylistStaticFiltersRef: () => {},
                    setCompositePlayerBarRef: () => {},
                    setPaywallRef: () => {},
                }),
                l = () => (0, r.useContext)(s);
        },
        44318: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => a });
            var r = i(18755),
                s = i(72288),
                l = i(18610),
                n = i(16717);
            let a = () => {
                let { fullscreenVideoPlayer: e } = (0, s.g)(),
                    t = (0, l.p)();
                return (0, r.c)(function (i) {
                    let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    (e.setIds(i), e.setClipIndex(r), t((0, n.J)(i, r)), e.modal.open());
                });
            };
        },
        46079: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => r });
            let r = (0, i(53548).createContext)({ isPrefetchDisabled: !0, isPrefetchOnHover: !1 });
        },
        48082: (e) => {
            e.exports = { root: 'TextShimmer_root__qqWug', text: 'TextShimmer_text__z8oN9' };
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        48987: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => r });
            let r = (e) => {
                let t = Math.round(e);
                return { hours: Math.floor(t / 3600), minutes: Math.floor((t % 3600) / 60), seconds: t % 60 };
            };
        },
        51072: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => l });
            var r = i(4182),
                s = i(3150);
            let l = (e, t, i) => {
                switch (e) {
                    case s.j.YANDEX:
                        if (t === r.r.RU || t === r.r.KZ || t === r.r.KG) return 'https://ya.ru';
                        return;
                    case s.j.YANDEX_PROJECTS:
                        if (t === r.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case s.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case s.j.COPYRIGHT_HOLDER:
                        if (t === r.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                    case s.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                    case s.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case s.j.HELP:
                        if (t === r.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                    case s.j.PRIVACY_POLICY:
                        if (t === r.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    case s.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case s.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case s.j.PAYWALL_CASHBACK_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case s.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case s.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        54965: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => s });
            let r = (e, t) => (t > 0 ? Math.floor(e / t) : 0),
                s = (e, t) => {
                    let i = r(e, 3600),
                        s = r(e - 3600 * i, 60),
                        l = e - 3600 * i - 60 * s,
                        n = r(t || e, 3600) > 0,
                        a = [s, l];
                    return (n && a.unshift(i), a.map((e) => String(e).padStart(2, '0')).join(':'));
                };
        },
        55693: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => n });
            var r = i(53548),
                s = i(2111),
                l = i(91087);
            let n = () => {
                let { sendSearchFeedback: e, id: t, type: i, blockPosition: n, position: a } = (0, r.useContext)(l.N) || {};
                if (void 0 === t || void 0 === i || void 0 === n || void 0 === a) return {};
                let o = null == e ? void 0 : e.bind(null, { feedbackType: s.n.LIKE, id: t, type: i, blockPosition: n, position: a });
                return {
                    sendLikeSearchFeedback: o,
                    sendNavigateSearchFeedback: null == e ? void 0 : e.bind(null, { feedbackType: s.n.NAVIGATE, id: t, type: i, blockPosition: n, position: a }),
                    sendPlaySearchFeedback: null == e ? void 0 : e.bind(null, { feedbackType: s.n.PLAY, id: t, type: i, blockPosition: n, position: a }),
                };
            };
        },
        57328: (e, t, i) => {
            'use strict';
            i.d(t, { WithAuth: () => v });
            var r = i(88800),
                s = i(84961),
                l = i(58390),
                n = i(65724),
                a = i(74648),
                o = i(17392),
                c = i(97674),
                u = i(24767),
                d = i(7628),
                _ = i(42674),
                p = i.n(_);
            let m = (0, s.PA)(() =>
                (0, r.jsxs)('div', {
                    className: p().root,
                    'data-test-id': o.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, r.jsx)(c.t, {
                            className: (0, n.$)(p().title, p().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': o.e8.login.LOGIN_TITLE,
                            children: (0, r.jsx)(a.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, r.jsx)(u.t, {
                            className: (0, n.$)(p().text, p().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': o.e8.login.LOGIN_TEXT,
                            children: (0, r.jsx)(a.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, r.jsx)(d.H, { size: 'l', className: p().button }),
                    ],
                }),
            );
            var h = i(4370),
                A = i(72288);
            let v = (0, s.PA)((e) => {
                let { children: t, withRedirectToMainPage: i } = e,
                    { user: s } = (0, A.g)();
                return s.isAuthorized ? t : (i && (0, l.redirect)(h.Z.main.href), (0, r.jsx)(m, {}));
            });
        },
        57865: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionClipsPage: () => F });
            var r = i(88800),
                s = i(84961),
                l = i(53548),
                n = i(50987),
                a = i(74648),
                o = i(58390),
                c = i(80822),
                u = i(37848),
                d = i(17392),
                _ = i(64862),
                p = i(97674),
                m = i(14847),
                h = i(69630),
                A = i(38501),
                v = i(98427),
                x = i(46422),
                C = i(44230),
                g = i(37670),
                T = i(4370),
                E = i(72288),
                S = i(98904),
                f = i(60266),
                y = i(93317),
                I = i(68142),
                R = i.n(I),
                L = i(61013),
                N = i(18755),
                O = i(88542),
                b = i(69323),
                P = i(77605),
                k = i(10270),
                j = i(87588);
            let w = () => (window.innerWidth > j.f.xl ? 4 : window.innerWidth > 1200 ? 3 : 2);
            var M = i(19696),
                D = i(71811),
                U = i.n(D);
            let W = () =>
                (0, r.jsx)('div', {
                    className: U().root,
                    children: (0, r.jsxs)('div', {
                        className: U().content,
                        children: [
                            (0, r.jsx)(M.t, { className: U().icon, size: 'xl', variant: 'clip' }),
                            (0, r.jsx)(p.t, {
                                className: U().title,
                                variant: 'h3',
                                size: 'xs',
                                'data-test-id': d.e8.landing.COLLECTION_CLIPS_BLOCK_LIKED_EMPTY_BLOCK_TITLE,
                                children: (0, r.jsx)(a.A, { id: 'error-messages.empty-collection-clips-title' }),
                            }),
                        ],
                    }),
                });
            var Y = i(23471),
                K = i.n(Y);
            let B = (0, s.PA)((e) => {
                    let { virtualItem: t, resizeObserver: i, columns: s } = e,
                        [a, o] = (0, O.d)(),
                        { formatMessage: c } = (0, n.A)(),
                        {
                            collection: { clips: u },
                        } = (0, E.g)();
                    (0, l.useEffect)(
                        () => (
                            a && i && i.observe(a),
                            () => {
                                a && i && i.unobserve(a);
                            }
                        ),
                        [a, i],
                    );
                    let d = u.items.slice(t.index * s, t.index * s + s);
                    return (0, r.jsx)(
                        'div',
                        {
                            ref: o,
                            'data-index': t.index,
                            className: K().virtualItem,
                            style: { transform: 'translateY('.concat(t.start, 'px)') },
                            children: (0, r.jsx)('div', {
                                style: { gridTemplateColumns: 'repeat('.concat(s, ', minmax(0, 1fr))') },
                                className: K().virtualItemRow,
                                children:
                                    null == d
                                        ? void 0
                                        : d.map((e, t) => {
                                              if (!e) {
                                                  let e = c({ id: 'loading-messages.entity-is-loading' }, { entityName: c({ id: 'entity-names.clip' }) });
                                                  return (0, r.jsx)(P.k, { 'aria-label': e }, t);
                                              }
                                              return (0, r.jsx)(b.F, { clip: e }, e.clipId);
                                          }),
                            }),
                        },
                        t.key,
                    );
                }),
                z = (0, s.PA)((e) => {
                    var t;
                    let { contentScrollRef: i } = e,
                        {
                            collection: { clips: s },
                            user: n,
                        } = (0, E.g)(),
                        [a, o] = (0, l.useState)(w),
                        [c, u] = (0, O.d)(),
                        { virtualizer: _, resizeObserver: p } = (0, k.r)({
                            gap: 24,
                            count: s.pager ? Math.ceil((null == (t = s.pager) ? void 0 : t.total) / a) : 5,
                            getEstimateSize: () => 400,
                            containerRef: c,
                            useVirtualizerMeasurement: !1,
                        }),
                        h = (0, N.c)((e) => {
                            n.account.data.uid && s.getData({ userId: n.account.data.uid, page: e, pageSize: 20 });
                        }),
                        A = _.getTotalSize(),
                        v = _.getVirtualItems(),
                        x = (0, N.c)((e) => {
                            let t = Math.floor((e.startIndex * a) / 20),
                                i = Math.ceil((e.endIndex * a) / 20);
                            for (let e = t; e <= i; e++) h(e);
                        });
                    ((0, l.useEffect)(() => {
                        s.isNeededToLoad && (null == i || i.scrollTo({ top: 0, behavior: 'instant' }), s.setInitialShimmer(), h());
                    }, [s, s.isNeededToLoad, h, i]),
                        (0, l.useEffect)(() => {
                            !_.isScrolling && _.range && x(_.range);
                        }, [x, _.range, _.isScrolling]));
                    let C = (0, L.A)(() => {
                        o(w);
                    }, 100);
                    return ((0, l.useEffect)(
                        () => (
                            C(),
                            window.addEventListener('resize', C),
                            () => {
                                window.removeEventListener('resize', C);
                            }
                        ),
                        [C],
                    ),
                    s.isEmpty)
                        ? (0, r.jsx)(W, {})
                        : s.isRejected
                          ? (0, r.jsx)(m.SomethingWentWrong, {})
                          : (0, r.jsx)('div', {
                                className: K().virtualScroll,
                                style: { height: ''.concat(A, 'px') },
                                ref: u,
                                'data-test-id': d.Kq.clip.COLLECTION_LIKED_CLIPS_BLOCK,
                                children: v.map((e) => (0, r.jsx)(B, { virtualItem: e, resizeObserver: p, columns: a }, e.index)),
                            });
                }),
                F = (0, s.PA)(() => {
                    let {
                            collection: { clips: e },
                        } = (0, E.g)(),
                        { formatMessage: t } = (0, n.A)(),
                        i = (0, x.W)(),
                        s = (0, A.d)(),
                        { contentScrollRef: I, setContentScrollRef: L } = (0, C.g)();
                    return (!s && e.isLoaded && (0, o.redirect)(T.Z.collection.href),
                    (0, g.J)(e.isResolved),
                    (0, l.useEffect)(
                        () => () => {
                            e.reset();
                        },
                        [e],
                    ),
                    e.isRejected)
                        ? (0, r.jsx)(m.SomethingWentWrong, {})
                        : (0, r.jsx)(u.a, {
                              shouldTrackIncomingDeeplink: !0,
                              pageId: c.AppScreen.OwnClips,
                              pageIdForFrom: v.b.OWN_CLIPS,
                              children: (0, r.jsxs)(h.h, {
                                  scrollElement: I,
                                  outerTitle: t({ id: 'entity-names.clips' }),
                                  children: [
                                      (0, r.jsx)(y.Y, {
                                          variant: y.V.TEXT,
                                          withForwardControl: !1,
                                          withBackwardControl: i.canBack,
                                          children: (0, r.jsx)(p.t, {
                                              id: 'collection-artists-header',
                                              variant: 'h1',
                                              weight: 'bold',
                                              size: 'xl',
                                              lineClamp: 1,
                                              children: (0, r.jsx)(a.A, { id: 'entity-names.clips' }),
                                          }),
                                      }),
                                      (0, r.jsxs)(_.C, {
                                          scrollableContainerRef: L,
                                          className: R().root,
                                          containerClassName: R().content,
                                          scrollContentClassName: R().scrollContent,
                                          'data-test-id': d.Xk.collection.COLLECTION_CLIPS_PAGE,
                                          children: [(0, r.jsx)(z, { contentScrollRef: I }), (0, r.jsx)(f.A, { children: (0, r.jsx)(S.w, { className: R().footer }) })],
                                      }),
                                  ],
                              }),
                          });
                });
        },
        58217: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => d });
            var r = i(53548),
                s = i(54020),
                l = i(18755),
                n = i(4086),
                a = i(41928),
                o = i(72288),
                c = i(85587),
                u = i(15253);
            let d = (e) => {
                let {
                        entity: t,
                        entityType: i,
                        getStorageKey: d,
                        callback: _,
                        onAfterHandled: p,
                        onBeforeHandle: m,
                        onReject: h,
                        modalBehavior: A,
                        preventDefaultWhenSafe: v,
                    } = e,
                    {
                        disclaimerModalState: x,
                        modals: { disclaimerModal: C },
                    } = (0, o.g)(),
                    g = (0, r.useRef)(String((0, s.A)())),
                    T = (0, r.useRef)(!1),
                    E = (0, r.useRef)(!1),
                    S = (0, r.useRef)(0),
                    f = (0, r.useRef)(!0),
                    y = (0, a.N)().get(n.U2),
                    I = null == t ? void 0 : t.getDisclaimerEntityRef(i),
                    R = (0, l.c)((e) => {
                        (v && (null == e || e.preventDefault()), _ && _(e), p && p());
                    });
                (0, r.useEffect)(() => {
                    x.isUnsafeDisclaimerConfirmed && x.id === g.current && !T.current && (R(), (T.current = !0));
                }, [x.id, x.isUnsafeDisclaimerConfirmed, R]);
                let L = null == t ? void 0 : t.resolvedModalData,
                    N =
                        x.id === g.current &&
                        x.entityType === (null == I ? void 0 : I.entityType) &&
                        x.entityId === (null == I ? void 0 : I.entityId) &&
                        x.isNeededToLoad &&
                        !!(null == t ? void 0 : t.isLegalRejected);
                return (
                    (0, r.useEffect)(() => {
                        N && L && x.setModalData(L);
                    }, [x, N, L]),
                    (0, r.useEffect)(
                        () => (
                            (f.current = !0),
                            () => {
                                ((f.current = !1), (S.current += 1), (E.current = !1));
                            }
                        ),
                        [
                            t,
                            null == I ? void 0 : I.entityType,
                            null == I ? void 0 : I.entityId,
                            null == t ? void 0 : t.isLegalRejected,
                            null == t ? void 0 : t.isUnsafeLegal,
                        ],
                    ),
                    (0, l.c)(async (e) => {
                        if (E.current) return;
                        ((E.current = !0), (S.current += 1));
                        let r = S.current;
                        try {
                            if ((null == m || m(e), t)) {
                                var s, l, n;
                                let a = t.getDisclaimerEntityRef(i),
                                    o = null != (s = null == d ? void 0 : d(t, a)) ? s : ''.concat(a.entityType, '_').concat(a.entityId),
                                    _ = t.isLegalRejected || t.isUnsafeLegal;
                                if (t.isUnsafeLegal) {
                                    let t = y.get(u.c.ExEx);
                                    if (null == t ? void 0 : t.includes(o)) return void R(e);
                                }
                                if (_) {
                                    null == e || e.preventDefault();
                                    let i = await t.getModalDisclaimerData();
                                    if (S.current !== r || !f.current) return;
                                    (x.setType(t.isUnsafeLegal ? c.Z.UNSAFE : c.Z.REJECT),
                                        x.setDisclaimerRejectHandler(null != h ? h : null),
                                        x.setId(g.current),
                                        x.setEntityKey(o),
                                        x.setCurrentEntityRef(a.entityType, a.entityId),
                                        x.setShouldHistoryBack(!!(null == A ? void 0 : A.shouldHistoryBack)),
                                        x.setShouldCloseModalOnOutsidePress(null == (l = null == A ? void 0 : A.closeOnOutside) || l),
                                        x.setShouldCloseModalOnEscape(null == (n = null == A ? void 0 : A.closeOnEscape) || n),
                                        x.setModalData(null != i ? i : null),
                                        (T.current = !1),
                                        C.open());
                                    return;
                                }
                                (v && (null == e || e.preventDefault()), R(e));
                                return;
                            }
                            (v && (null == e || e.preventDefault()), R(e));
                        } finally {
                            S.current === r && (E.current = !1);
                        }
                    })
                );
            };
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => n });
            var r = i(88800);
            i(30282);
            var s = i(11006),
                l = i.n(s);
            let n = (e) => {
                let { children: t } = e;
                return (0, r.jsx)('footer', { className: l().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => s });
            var r = i(97956);
            let s = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: s, userRegion: l } = e;
                return 'ru' === l && t(r.z.WebNextFooterDisclaimer, 'on') ? i() : s();
            };
        },
        64284: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => r });
            var r = (function (e) {
                return (
                    (e.TRACK = 'track'),
                    (e.TRACK_LIST = 'track_list'),
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.RUP = 'rup'),
                    (e.MAIN = 'main'),
                    (e.RADIO = 'radio'),
                    (e.DISCOGRAPHY = 'discography'),
                    (e.CAROUSEL = 'carousel'),
                    (e.ALBUMS = 'albums'),
                    (e.COMPILATIONS = 'compilations'),
                    (e.PLAYLISTS = 'playlists'),
                    (e.ARTISTS = 'artists'),
                    (e.CLIPS = 'clips'),
                    (e.BLOCK = 'block'),
                    (e.DISCOVERY = 'discovery'),
                    (e.SIMILAR = 'similar'),
                    (e.SEARCH = 'search'),
                    (e.HISTORY = 'history'),
                    (e.DEFAULT = 'default'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.FILTERED = 'filtered'),
                    (e.SUGGESTED = 'suggested'),
                    (e.TRAILER = 'trailer'),
                    (e.DONATY = 'donaty'),
                    (e.BEST_RESULTS = 'best_results'),
                    (e.OPEN_BEST_RESULTS = 'open_best_results'),
                    (e.WHEEL = 'wheel'),
                    (e.Q2V = 'q2v'),
                    (e.VIBE_CONTEXT_MENU = 'context_share'),
                    (e.SHARED_VIBE = 'shared_wave'),
                    (e.WAVE_FOR_TWO = 'wave_for_two'),
                    (e.LIKED_WAVES = 'liked_waves'),
                    (e.BUY_SUBSCRIPTION_BUTTON = 'buy_subscription_button'),
                    e
                );
            })({});
        },
        64310: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => o });
            var r = i(88800),
                s = i(65724),
                l = i(1952),
                n = i(48082),
                a = i.n(n);
            let o = (e) => {
                let { className: t, textClassName: i, isActive: n } = e;
                return (0, r.jsx)('div', { className: (0, s.$)(a().root, t), children: (0, r.jsx)(l.W, { className: (0, s.$)(a().text, i), isActive: n, radius: 's' }) });
            };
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
        69323: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => W });
            var r = i(88800),
                s = i(65724),
                l = i(84961),
                n = i(53548),
                a = i(50987),
                o = i(33580),
                c = i(80822),
                u = i(7600),
                d = i(84807),
                _ = i(17392),
                p = i(18593),
                m = i(18755),
                h = i(31006),
                A = i(71142),
                v = i(74402),
                x = i(15757),
                C = i(24767),
                g = i(13946),
                T = i(16717),
                E = i(44318),
                S = i(64284),
                f = i(98427),
                y = i(84384),
                I = i(54965),
                R = i(97361),
                L = i(99313),
                N = i(20585),
                O = i(39079),
                b = i(72288),
                P = i(90224),
                k = i(91292),
                j = i(16704),
                w = i(8299),
                M = i(9512),
                D = i(90865),
                U = i.n(D);
            let W = (0, l.PA)((e) => {
                var t;
                let { titleClassName: i, artistLinkClassName: l, clip: D, withVideo: W = !0, artistIdWithoutLink: Y, shouldOpenModalOnCardClick: K = !0 } = e,
                    { fullscreenVideoPlayer: B } = (0, b.g)(),
                    { formatMessage: z } = (0, a.A)(),
                    F = (0, E.C)(),
                    { from: H } = (0, y.f)({ pageId: f.b.VIDEO_PLAYER, contextId: B.state.contextId, contextType: p.K.Various, blockId: S.U.CLIPS }),
                    G = (0, R.P)(null != (t = D.duration) ? t : 0),
                    V = (0, u.S)(),
                    q = (0, d.D)(),
                    { videoRef: X, handleMouseEnter: Z, handleMouseLeave: J } = (0, M.s)(),
                    $ = W && D.previewUrl,
                    Q = (0, n.useMemo)(() => B.ids.indexOf(D.clipId), [B, D.clipId]),
                    { isPlaying: ee, togglePlay: et } = (0, O.D)({
                        playContextParams: {
                            contextData: { type: p.K.Various, meta: { id: L.H.VARIOUS_CLIP_CONTEXT }, from: H },
                            queueParams: { index: Q },
                            entitiesData: B.entitiesData,
                            loadContextMeta: !1,
                        },
                        entityId: String(D.clipId),
                        sonataState: B.state,
                        playbackId: N.V.CLIP,
                    }),
                    ei = K ? D.url : (0, T.J)(B.ids, Q),
                    er = (0, m.c)(() => {
                        K ? (F([D.clipId]), V({ to: c.AppScreen.VideoScreen })) : ee || et();
                    }),
                    es = (0, w.X)({ clip: D, callback: er }),
                    el = z({ id: 'entity-names.clip-name' }, { clipName: D.title }),
                    en = (0, n.useId)(),
                    ea = D.isAvailable && D.isRestrictedByContentSettings,
                    eo = (0, n.useMemo)(
                        () =>
                            !D.isAvailable || ea
                                ? (0, r.jsxs)(x.t, {
                                      radius: 'm',
                                      className: U().unavailableCover,
                                      children: [
                                          (0, r.jsx)(v.A, { className: U().image, iconVariant: 'unavailable', 'data-test-id': _.S7.ENTITY_COVER_FALLBACK_IMAGE }),
                                          ea &&
                                              (0, r.jsx)(h.t, {
                                                  className: U().restrictionButton,
                                                  variant: 'text',
                                                  withRipple: !1,
                                                  'aria-label': el,
                                                  'aria-describedby': en,
                                                  'aria-haspopup': 'dialog',
                                                  onClick: es,
                                                  'data-test-id': _.S7.ENTITY_COVER_BUTTON,
                                              }),
                                      ],
                                  })
                                : (0, r.jsxs)(x.t, {
                                      radius: 'm',
                                      className: (0, s.$)(U().view, U().cover),
                                      onMouseEnter: Z,
                                      onMouseLeave: J,
                                      onClick: es,
                                      children: [
                                          $ &&
                                              (0, r.jsx)('video', {
                                                  className: U().media,
                                                  ref: X,
                                                  poster: D.thumbnail && (0, o.oZ)(D.thumbnail, 1280),
                                                  playsInline: !0,
                                                  muted: !0,
                                                  loop: !0,
                                                  'aria-hidden': !0,
                                                  children: (0, r.jsx)('source', { src: D.previewUrl, type: 'video/mp4' }),
                                              }),
                                          D.thumbnail &&
                                              (0, r.jsx)(v._, {
                                                  className: U().image,
                                                  'aria-hidden': !0,
                                                  src: D.thumbnail,
                                                  fit: 'cover',
                                                  withAvatarReplace: !0,
                                                  size: 1280,
                                                  createUrlReplacer: o.oZ,
                                              }),
                                          void 0 !== D.duration &&
                                              (0, r.jsx)(C.t, {
                                                  role: 'text',
                                                  'aria-label': G,
                                                  variant: 'span',
                                                  className: U().duration,
                                                  type: 'entity',
                                                  size: 'xs',
                                                  weight: 'medium',
                                                  children: (0, r.jsx)('span', { 'aria-hidden': 'true', children: (0, I.E)(D.duration, D.duration) }),
                                              }),
                                          (0, r.jsx)(j.D, { variant: 'filled', className: U().playButton, onClick: es, iconSize: 'xl' }),
                                      ],
                                  }),
                        [G, D.isAvailable, D.thumbnail, D.previewUrl, D.duration, el, en, Z, J, es, ea, $, X],
                    ),
                    ec = (0, n.useMemo)(
                        () =>
                            D.hasArtists
                                ? (0, r.jsx)(
                                      g.i,
                                      { linkClassName: (0, s.$)(U().artistLink, l), artists: D.artists, lineClamp: 1, withAllArtistsTitle: !0, artistIdWithoutLink: Y },
                                      D.getKey('SeparatedArtists'),
                                  )
                                : null,
                        [Y, D, l],
                    );
                return (0, r.jsx)(A.M, {
                    ref: q,
                    className: U().root,
                    explicitMarkComponent:
                        D.explicitDisclaimer &&
                        (0, r.jsx)('span', {
                            'aria-hidden': ea,
                            children: (0, r.jsx)(
                                P.N,
                                { id: en, getDescriptionTexts: D.getDescriptionTexts, variant: D.explicitDisclaimer, size: 'xxs' },
                                D.getKey('ExplicitMarkIcon'),
                            ),
                        }),
                    'aria-label': el,
                    srTitle: !ea && (0, r.jsx)(k.N, { className: U().srTitleLink, href: ei, onClick: es, children: el }),
                    title: (0, r.jsxs)(
                        C.t,
                        {
                            className: (0, s.$)(U().title, i),
                            variant: 'div',
                            type: 'entity',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            'aria-hidden': !0,
                            children: [
                                (0, r.jsx)(k.N, {
                                    className: U().titleLink,
                                    href: ei,
                                    tabIndex: -1,
                                    'aria-label': el,
                                    onClick: es,
                                    'data-test-id': _.Kq.clip.CLIP_META_TITLE,
                                    children: D.title,
                                }),
                                D.version && (0, r.jsx)(C.t, { className: U().version, variant: 'span', children: ' '.concat(D.version) }),
                            ],
                        },
                        D.getKey('Title'),
                    ),
                    view: eo,
                    description: ec,
                    'data-test-id': _.Kq.clip.CLIP_CARD,
                });
            });
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => d });
            var r = i(88800),
                s = i(61013),
                l = i(84961),
                n = i(53548),
                a = i(5332),
                o = i(72288),
                c = i(63807);
            let u = (e) => {
                    let { element: t, scrollTop: i, isMobile: r } = e,
                        s = 0.6 * t.clientHeight;
                    return i + (r ? 60 : 76) >= t.offsetTop + s;
                },
                d = (0, l.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: l = '', headerElement: d, headerThreshold: _, shouldHideHeader: p } = e,
                        [m, h] = (0, n.useState)(l),
                        [A, v] = (0, n.useState)(null),
                        [x, C] = (0, n.useState)(null),
                        [g, T] = (0, n.useState)(null),
                        [E, S] = (0, n.useState)(!1),
                        [f, y] = (0, n.useState)(!1),
                        [I, R] = (0, n.useState)(!1),
                        [L, N] = (0, n.useState)(!1),
                        {
                            settings: { isMobile: O },
                        } = (0, o.g)();
                    (0, n.useLayoutEffect)(() => {
                        h(l);
                    }, [l]);
                    let b = (0, n.useCallback)(() => {
                        let e = null != _ ? _ : 10,
                            t = d ? Number(d.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let r = (e) => {
                            (R(e > t),
                                p && N(e > 30),
                                (null == A ? void 0 : A.current) && S(u({ element: null == A ? void 0 : A.current, scrollTop: e, isMobile: O })),
                                (null == x ? void 0 : x.current) && y(u({ element: null == x ? void 0 : x.current, scrollTop: e, isMobile: O })));
                        };
                        O ? r(window.scrollY) : i && r(i.scrollTop);
                    }, [_, d, O, p, A, x, i]);
                    (0, n.useEffect)(() => {
                        O ? 0 === window.scrollY && R(!1) : (i && 0 !== i.scrollTop) || R(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, O]);
                    let P = (0, n.useMemo)(() => (O ? { onScroll: (0, s.A)(b, 200) } : { onScroll: (0, s.A)(b, 200), elementRef: i }), [b, i, O]);
                    (0, a.L)(P);
                    let k = (0, n.useMemo)(
                        () => ({
                            title: m,
                            setTitle: h,
                            titleElement: A,
                            scrollElement: O ? null : i,
                            setTitleElement: v,
                            childElement: x,
                            setChildElement: C,
                            child: g,
                            setChild: T,
                            isScrolledChild: f,
                            isScrolledTitle: E,
                            isScrolling: I,
                            isHeaderHidden: L,
                        }),
                        [m, E, A, i, I, O, g, x, f, L],
                    );
                    return (0, r.jsx)(c.B.Provider, { value: k, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        71811: (e) => {
            e.exports = {
                root: 'CollectionClipsPageEmpty_root__P29ns',
                content: 'CollectionClipsPageEmpty_content__gIM_C',
                icon: 'CollectionClipsPageEmpty_icon__jDAZP',
                title: 'CollectionClipsPageEmpty_title__DKJ_3',
            };
        },
        76812: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 57865)));
        },
        76827: (e) => {
            e.exports = {
                root: 'ClipCardShimmer_root__sIvNr',
                cover: 'ClipCardShimmer_cover__yA4jz',
                title: 'ClipCardShimmer_title__MCApK',
                text: 'ClipCardShimmer_text__ajZGv',
            };
        },
        77605: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => o });
            var r = i(88800),
                s = i(1952),
                l = i(64310),
                n = i(76827),
                a = i.n(n);
            let o = (e) => {
                let { isActive: t } = e;
                return (0, r.jsxs)('div', {
                    className: a().root,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    children: [
                        (0, r.jsx)(s.W, { isActive: t, className: a().cover, radius: 'l' }),
                        (0, r.jsx)(l.n, { isActive: t, className: a().title }),
                        (0, r.jsx)(l.n, { isActive: t, className: a().text }),
                    ],
                });
            };
        },
        78940: (e, t, i) => {
            'use strict';
            (i.d(t, { Z: () => o }), i(30282));
            var r = i(58390),
                s = i(18755),
                l = i(67174),
                n = i(15947),
                a = i(97261);
            let o = (e) => {
                let t = (0, r.useRouter)(),
                    { href: i, target: o } = (0, l.u)(e);
                return (0, s.c)((e) => {
                    let r = (0, n.U)(i, window.location.href, o);
                    if (!r) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (r.type === a.I.EXTERNAL || r.type === a.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: i } = (0, l.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, i);
                              })(r.href)
                            : t.push(r.href));
                });
            };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        84384: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => d });
            var r = i(53548);
            i(30282);
            var s = i(21646),
                l = i(58390),
                n = i(64284),
                a = i(18593),
                o = i(98427),
                c = i(1344);
            let u = [n.U.TRAILER],
                d = (e) => {
                    let t = ((e) => {
                            let t = null == e ? void 0 : e.pageId,
                                i = null == e ? void 0 : e.blockId,
                                l = null == e ? void 0 : e.pageEntityId,
                                { screen: n, block: a } = (0, s.j)(),
                                o = null == n ? void 0 : n.pageIdForFrom,
                                c = null == n ? void 0 : n.mainObjectId,
                                u = null == a ? void 0 : a.blockId;
                            return (0, r.useMemo)(() => ({ pageId: null != t ? t : o, blockId: null != i ? i : u, pageEntityId: null != l ? l : c }), [i, u, t, l, o, c]);
                        })(e),
                        i = ((e) => {
                            let { pageId: t, blockId: i } = e;
                            return (0, r.useMemo)(() => {
                                let e = ['desktop'];
                                return (t && e.push(t.toLowerCase()), i && e.push(i.toLowerCase()), e.push('default'), e.join('-'));
                            }, [i, t]);
                        })(t),
                        n = ((e) => {
                            let { pageId: t, blockId: i, pageEntityId: s, contextType: n, contextId: d, utmForPageIds: _ } = e,
                                p = (0, l.useSearchParams)();
                            return (0, r.useMemo)(
                                () =>
                                    ((e) => {
                                        let { searchParams: t, pageId: i, pageEntityId: r, utmForPageIds: s, contextId: l, contextType: n, blockId: d } = e,
                                            _ = t && Object.fromEntries(t),
                                            p = ((e) => {
                                                switch (e) {
                                                    case o.b.ALBUM:
                                                    case o.b.PROMOLANDING_ALBUM:
                                                    case o.b.AUDIOBOOK:
                                                    case o.b.PODCAST:
                                                        return a.K.Album;
                                                    case o.b.ARTIST:
                                                    case o.b.ARTIST_TRACKS:
                                                    case o.b.ARTIST_ALBUMS:
                                                    case o.b.ARTIST_DISCOGRAPHY:
                                                        return a.K.Artist;
                                                    case o.b.PLAYLIST:
                                                        return a.K.Playlist;
                                                    default:
                                                        return null;
                                                }
                                            })(i);
                                        return !p || !_ || !r || u.includes(d)
                                            ? null
                                            : (Array.isArray(s) ? s.map((e) => String(e)).includes(String(r)) : !!l && p === n && String(l) === String(r)) && _
                                              ? (0, c.Z)(_)
                                              : null;
                                    })({ searchParams: p, pageId: t, pageEntityId: s, utmForPageIds: _, contextId: d, contextType: n, blockId: i }),
                                [p, t, s, d, n, i, _],
                            );
                        })({
                            ...t,
                            contextType: null == e ? void 0 : e.contextType,
                            contextId: null == e ? void 0 : e.contextId,
                            utmForPageIds: null == e ? void 0 : e.utmForPageIds,
                        });
                    return (0, r.useMemo)(() => ({ from: i, utmLink: n || void 0 }), [i, n]);
                };
        },
        85587: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => r, n: () => s });
            var r = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                s = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => h });
            var r = i(88800),
                s = i(65724),
                l = i(84961),
                n = i(53548),
                a = i(50987),
                o = i(17392),
                c = i(19696),
                u = i(62837),
                d = i(72288),
                _ = i(94398),
                p = i(17332),
                m = i.n(p);
            let h = (0, l.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: l, containerClassName: p, variant: h,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: A = 'xxxs',
                    ...v
                } = e,
                    { formatMessage: x } = (0, a.A)(),
                    {
                        settings: { isMobile: C },
                    } = (0, d.g)(),
                    [g, T] = (0, n.useState)(null);
                (0, n.useEffect)(() => {
                    i && i().then(T);
                }, [i, l]);
                let {
                    iconVariant: E,
                    descriptionText: S,
                    isTooltipEnabled: f,
                    ariaLabel: y,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: r, isMobile: s } = e,
                        l = (null == r ? void 0 : r.join('\n')) || '';
                    return {
                        iconVariant: ((e) => {
                            switch (e) {
                                case u.JU.E:
                                    return 'explicit';
                                case u.JU.AGE_12:
                                case u.JU.AGE_16:
                                case u.JU.AGE_18:
                                    return 'adult';
                                case u.JU.EXCLAMATION:
                            }
                            return 'exclamation';
                        })(i),
                        descriptionText: l,
                        isTooltipEnabled: !!(null == r ? void 0 : r.length) && !s,
                        ariaLabel: l.length > 0 ? l : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: h, descriptionTexts: g, isMobile: C }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = h === u.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${A})`, height: `var(--ym-icon-size-${A})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, r.jsx)(_.k, {
                    description: S,
                    placement: 'bottom-start',
                    enabled: f,
                    children: (0, r.jsx)('span', {
                        className: p,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, r.jsxs)('svg', {
                                      className: (0, s.$)(m().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': y,
                                      style: iconStyle,
                                      ...v,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, r.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, r.jsx)('text', {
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
                                : (0, r.jsx)(c.t, {
                                      className: (0, s.$)(m().explicitMark, t),
                                      'aria-label': y,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : E,
                                      size: resolvedIcon ? resolvedIcon.size : A,
                                      style: iconStyle,
                                      ...v,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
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
                restrictionButton: 'ClipCard_restrictionButton__NeMzf',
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
        91087: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => r });
            let r = (0, i(53548).createContext)(null);
        },
        91292: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => p });
            var r = i(88800),
                s = i(53548),
                l = i(12389),
                n = i.n(l),
                a = i(18755),
                o = i(59583),
                c = i(46079),
                u = i(67174);
            let d = (e) => {
                    let [t, i] = (0, s.useState)(!1),
                        l = (0, a.c)(() => {
                            i(!0);
                        });
                    return (0, r.jsx)(n(), { prefetch: t, ...e, onMouseEnter: l });
                },
                _ = (e) => {
                    let { forwardedRef: t, href: i, component: l, ...a } = e,
                        { isPrefetchDisabled: _, isPrefetchOnHover: p } = (0, s.useContext)(c.j),
                        { href: m, target: h, rel: A } = (0, u.u)(null != i ? i : ''),
                        v = (0, s.isValidElement)(l)
                            ? l
                            : (function (e, t, i) {
                                  return e ? (t ? (0, r.jsx)(n(), { prefetch: !1 }) : i ? (0, r.jsx)(d, { href: e }) : (0, r.jsx)(n(), {})) : (0, r.jsx)('a', {});
                              })(i, _, p);
                    return (0, r.jsx)(o.N, { ref: t, component: v, href: i ? m : void 0, target: h, rel: A, ...a });
                },
                p = (0, s.forwardRef)((e, t) => (0, r.jsx)(_, { ...e, forwardedRef: t }));
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => s, P: () => l });
            var r = i(53548);
            let s = (0, r.createContext)(null),
                l = () => (0, r.useContext)(s);
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var r = i(88800),
                s = i(17392),
                l = i(24792),
                n = i(24767),
                a = i(37438),
                o = i.n(a);
            let c = { padding: 8 },
                u = (e) => {
                    let { description: t, enabled: i, title: a, placement: u = 'top', children: d } = e;
                    return (0, r.jsxs)(l.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: u,
                        children: [
                            d,
                            (0, r.jsx)(l.Z, {
                                className: o().root,
                                'data-test-id': s.S7.TOOLTIP_WITH_TITLE,
                                children: (0, r.jsxs)('div', {
                                    className: o().text,
                                    children: [
                                        a && (0, r.jsx)(n.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: a }),
                                        (0, r.jsx)(n.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: o().description, children: t }),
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
        97261: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => r });
            var r = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        97361: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => l });
            var r = i(50987),
                s = i(29831);
            let l = (e) => {
                let { formatMessage: t } = (0, r.A)();
                return (0, s.j)(e, t);
            };
        },
        98427: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => r });
            var r = (function (e) {
                return (
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.ARTIST_TRACKS = 'artist_tracks'),
                    (e.ARTIST_SIMILAR = 'artist_similar'),
                    (e.ARTIST_ALBUMS = 'artist_albums'),
                    (e.ARTIST_DISCOGRAPHY = 'artist_discography'),
                    (e.ARTIST_COMPILATIONS = 'artist_compilations'),
                    (e.ARTIST_CONCERTS = 'artist_concerts_screen'),
                    (e.ARTIST_CLIPS = 'artist_clips'),
                    (e.CHART = 'chart'),
                    (e.CHART_PODCASTS = 'chart_podcasts'),
                    (e.CHART_PODCASTS_CATEGORY = 'chart_podcasts_category'),
                    (e.HOME = 'home'),
                    (e.SEARCH = 'search'),
                    (e.SIDEBAR = 'sidebar'),
                    (e.OWN_COLLECTION = 'own_collection'),
                    (e.OWN_ALBUMS = 'own_albums'),
                    (e.OWN_DISLIKES = 'own_dislikes'),
                    (e.OWN_PODCASTS = 'own_podcasts'),
                    (e.OWN_ARTISTS = 'own_artists'),
                    (e.OWN_PLAYLISTS = 'own_playlists'),
                    (e.OWN_TRACKS = 'own_tracks'),
                    (e.OWN_CLIPS = 'own_clips'),
                    (e.RADIO = 'radio'),
                    (e.GENRE = 'genre'),
                    (e.GENRE_ALBUMS = 'genre_albums'),
                    (e.GENRE_ARTISTS = 'genre_artists'),
                    (e.GENRE_PLAYLISTS = 'genre_playlists'),
                    (e.TAG = 'tag'),
                    (e.POST = 'post'),
                    (e.HISTORY = 'history'),
                    (e.FAMILIAR_YOU = 'familiar_you'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.NON_MUSIC = 'non_music'),
                    (e.NON_MUSIC_CATEGORY_PLAYLISTS = 'non_music_category_playlists'),
                    (e.NON_MUSIC_ALBUMS = 'non_music_albums'),
                    (e.LANDING = 'landing'),
                    (e.ENTITIES = 'entities'),
                    (e.TRAILER = 'trailer'),
                    (e.TRACK = 'track'),
                    (e.TRACK_SCREEN = 'track_screen'),
                    (e.PLAYER = 'player'),
                    (e.KIDS = 'kids'),
                    (e.KIDS_EDITORIAL_PLAYLISTS = 'kids_editorial_playlists'),
                    (e.KIDS_EDITORIAL_ALBUMS = 'kids_editorial_albums'),
                    (e.DOWNLOADS_TRACKS = 'downloads_tracks'),
                    (e.COLLECTION_KIDS = 'collection_kids'),
                    (e.COLLECTION_KIDS_ALBUMS = 'collection_kids_albums'),
                    (e.COLLECTION_KIDS_PLAYLISTS = 'collection_kids_playlists'),
                    (e.COLLECTION_KIDS_TRACKS = 'collection_kids_tracks'),
                    (e.COLLECTION_VIBE_ROOMS = 'multivibe_screen'),
                    (e.VIDEO_PLAYER = 'video_player'),
                    (e.LABEL = 'label'),
                    (e.LABEL_ALBUMS = 'label_albums'),
                    (e.LABEL_ARTISTS = 'label_artists'),
                    (e.PAYWALL = 'paywall'),
                    (e.CONCERTS = 'concerts'),
                    (e.CONCERT_LOCATION_SELECTOR = 'concert_location_selector'),
                    (e.PROMOLANDING_ALBUM = 'promolanding_album'),
                    (e.CONCERT = 'concert_screen'),
                    (e.PAGE_NOT_FOUND_SCREEN = 'page_not_found_screen'),
                    (e.WAVE_LANDING_SCREEN = 'wave_landing_screen'),
                    (e.FACT_SCREEN = 'fact_screen'),
                    (e.LUMEN_FACT_SCREEN = 'lumen_fact_screen'),
                    (e.LUMEN_AWAKENING_SCREEN = 'lumen_awakening_screen'),
                    (e.MULTIVIBE_SENDING_INVITATION_SCREEN = 'multivibe_sending_invitation_screen'),
                    (e.MULTIVIBE_ACTION_SCREEN = 'multivibe_action_screen'),
                    (e.MULTIVIBE_LIMIT_SCREEN = 'multivibe_limit_screen'),
                    (e.MULTIVIBE_UNIFIED_SCREEN = 'multivibe_unified_screen'),
                    e
                );
            })({});
        },
        98904: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => y });
            var r = i(88800),
                s = i(65724),
                l = i(84961),
                n = i(50987),
                a = i(30282),
                o = i(94144),
                c = i(51072),
                u = i(3150);
            let d = (e) => {
                let { formatMessage: t, language: i, tld: r, year: s } = e;
                return {
                    year: s,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, r, i) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, r, i) },
                };
            };
            var _ = i(62293),
                p = i(99839);
            let m = (e) => e(new Date(), (0, p.m)());
            var h = i(51611),
                A = i(72288),
                v = i(11006),
                x = i.n(v),
                C = i(17392),
                g = i(24767),
                T = i(91292);
            let E = (e) => {
                    let { className: t, data: i } = e;
                    return (0, r.jsxs)('div', {
                        className: (0, s.$)(x().copyrights, t),
                        'data-test-id': C.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, r.jsxs)(g.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: x().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, r.jsx)(T.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, s.$)(x().copyrightLink, x().yandexMusicLink),
                                        'data-test-id': C.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(g.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, r.jsx)(T.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: x().copyrightLink,
                                'data-test-id': C.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                S = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, r.jsxs)('div', {
                        className: x().links,
                        children: [
                            (0, r.jsx)('ol', {
                                className: x().list,
                                'data-test-id': C.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: s } = e;
                                    return (0, r.jsx)(
                                        'li',
                                        {
                                            className: x().item,
                                            children: (0, r.jsx)(T.N, { target: '_blank', href: s, className: x().link, 'data-test-id': C.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, r.jsx)(g.t, {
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
                f = (e) => {
                    let { className: t, data: i } = e;
                    return (0, r.jsxs)('footer', {
                        className: (0, s.$)(x().root, x().important, t),
                        'data-test-id': C.S7.FOOTER,
                        children: [(0, r.jsx)(S, { links: i.links, disclaimer: i.disclaimer }), (0, r.jsx)(E, { data: i.copyrights })],
                    });
                };
            (0, l.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, A.g)(),
                    { formatDate: s, formatMessage: l } = (0, n.A)(),
                    { language: a } = (0, h.h)(),
                    o = d({ formatMessage: l, language: a, tld: i.tld, year: m(s) });
                return (0, r.jsx)(E, { className: t, data: o });
            });
            let y = (0, l.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: l, location: p, user: v } = (0, A.g)(),
                    { formatDate: C, formatMessage: g } = (0, n.A)(),
                    { isEnabled: T } = null != (t = (0, o.P)()) ? t : {},
                    { language: E } = (0, h.h)(),
                    S = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: r, language: s, tld: l, userRegion: n, year: a } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: r, language: s, userRegion: l } = e,
                                    n = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, r, s) },
                                    a = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, r, s) },
                                    o = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, r, s) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, r, s),
                                    },
                                    _ = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, r, s) },
                                    p = [n, o, d];
                                return (i && 'ru' === l && p.push(a), p.push(_), p);
                            })({ formatMessage: i, isWebApplication: r, language: s, tld: l, userRegion: n }),
                            disclaimer: (0, _.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: n,
                            }),
                            copyrights: d({ formatMessage: i, language: s, tld: l, year: a }),
                        };
                    })({
                        checkExperiment: (e, t) => l.checkExperiment(e, t),
                        formatMessage: g,
                        isWebApplication: a.$3,
                        tld: p.tld,
                        language: E,
                        userRegion: v.account.data.userSessionRegionIso,
                        year: m(C),
                    });
                return (0, r.jsx)(f, { className: (0, s.$)({ [x().root_withOffsetForDeeplink]: T }, i), data: S });
            });
        },
        98939: (e, t, i) => {
            'use strict';
            i.d(t, { dZ: () => h, Nh: () => A, xW: () => u });
            var r = i(9519),
                s = i(98331),
                l = i(95958),
                n = i(33580),
                a = i(16992),
                o = i(69629);
            function c(e, t, i) {
                let r = (function (e) {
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
                                                return [null === e ? 'null' : o(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return o(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(i);
                void 0 !== r && (e[t] = r);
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
                let i = {},
                    r = e instanceof Headers ? e.entries() : Object.entries((0, n.u4)(e) ? e : {}),
                    s = 'request' === t ? l.VT : l.J9;
                for (let [e, t] of r) {
                    let r = e.toLowerCase(),
                        l = u.includes('request.headers.'.concat(r)) || u.includes('response.headers.'.concat(r)) ? 'SECRET' : t;
                    c(i, ''.concat(s, '.').concat(r), l);
                }
                return i;
            }
            function _(e) {
                return (0, n.u4)(e) ? e : {};
            }
            function p(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function m(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class h {
                logError(e, t, i, r) {
                    var s, l, n;
                    let a = _(i.cause),
                        o = _(a.request),
                        c = _(a.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (s = o.method) ? s : c.method,
                            url: p(o.url) || p(o.requestUrl) || p(c.url),
                            headers: null != (l = o.headers) ? l : c.headers,
                            body: 'function' == typeof o.json ? void 0 : null != (n = o.json) ? n : c.json,
                        },
                        response: void 0 === a.response ? void 0 : _(a.response),
                        error: i,
                        retryCount: r,
                    });
                }
                log(e) {
                    var t, i;
                    let { level: r, status: n, request: o, error: u } = e,
                        h = p(o.url),
                        A = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(h),
                        v = (function (e, t, i) {
                            let { request: r, response: s, retryCount: n } = e,
                                a = {};
                            if (
                                (c(a, l.uU, r.method),
                                c(a, l.U_, t),
                                c(a, l.NU, (null == i ? void 0 : i.search) ? i.search.slice(1) : void 0),
                                c(a, 'http.request.body', r.body),
                                c(a, 'http.request.retries', n),
                                Object.assign(a, d(r.headers, 'request')),
                                s)
                            ) {
                                let e = _(s.timings);
                                (c(a, l.z9, m(s)), c(a, l.n4, _(e.phases).total), Object.assign(a, d(s.headers, 'response')));
                            }
                            return a;
                        })(e, h, A),
                        x = 'string' == typeof o.method && o.method ? o.method : 'unknown',
                        C = (0, s.n)({
                            component: 'Resource',
                            status: n,
                            method: x,
                            host: null != (t = null == A ? void 0 : A.origin) ? t : 'unknown',
                            path: null != (i = null == A ? void 0 : A.pathname) ? i : 'unknown',
                        });
                    if (!u) return void this.logger[r](C, v);
                    let [g, T] = (0, a.$)(C, u),
                        E = { ...v, ...T };
                    (c(E, 'exception.data', u.data), this.logger[r](g, E));
                }
                constructor(e) {
                    ((0, r._)(this, 'logger', void 0),
                        (0, r._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, r._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, r._)(this, 'afterResponseHook', (e) => {
                            let t = _(e),
                                i = m(t);
                            if (void 0 !== i && i >= 200 && i <= 299) {
                                let i = _(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: i.method, url: e.url, headers: i.headers, body: i.body }, response: t });
                            }
                            return e;
                        }),
                        (0, r._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let A = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99313: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => r });
            var r = (function (e) {
                return ((e.DISLIKED_TRACKS = 'disliked-tracks'), (e.VARIOUS_CLIP_CONTEXT = 'various-clip-context'), e);
            })({});
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => r });
            let r = () => ({ year: 'numeric' });
        },
        99890: (e, t, i) => {
            'use strict';
            i.d(t, { C8: () => l, UC: () => n, dM: () => a, uV: () => o });
            var r = i(89916),
                s = i(98939);
            let l = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                n = (e) => (e.uid ? 'authorized' : 'no-uid'),
                a = (e) => {
                    if (!(e instanceof r.m5) || !(0, s.Nh)(e.cause)) return 'unexpected';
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
                o = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
    (e) => {
        (e.O(0, [4262, 692, 9967, 5389, 7031, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 2837, 4985, 5200, 1424, 3317, 763, 2670, 7358], () =>
            e((e.s = 76812)),
        ),
            (_N_E = e.O()));
    },
]);

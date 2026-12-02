(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9017],
    {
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
        4370: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => l });
            var s = i(67174);
            let l = {
                main: (0, s.u)('/'),
                chart: (0, s.u)('/chart'),
                chartPodcasts: (0, s.u)('/chart/podcasts'),
                collection: (0, s.u)('/collection'),
                collectionAlbums: (0, s.u)('/collection/albums'),
                collectionArtists: (0, s.u)('/collection/artists'),
                collectionClips: (0, s.u)('/collection/clips'),
                collectionDislikes: (0, s.u)('/collection/dislikes'),
                collectionKids: (0, s.u)('/collection/kids'),
                collectionKidsAlbums: (0, s.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, s.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, s.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, s.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, s.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, s.u)('/collection/multivibes'),
                collectionVibes: (0, s.u)('/collection/vibes'),
                collectionPlaylists: (0, s.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, s.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, s.u)('/collection/playlists/liked'),
                collectionShelf: (0, s.u)('/collection/shelf'),
                collectionShelfLiked: (0, s.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, s.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, s.u)('/collection/shelf/recently-played'),
                concerts: (0, s.u)('/concerts'),
                kids: (0, s.u)('/kids'),
                mixes: (0, s.u)('/mixes'),
                musicHistory: (0, s.u)('/music-history'),
                muzmarket: (0, s.u)('/muzmarket'),
                mymusic: (0, s.u)('/mymusic'),
                mymusicDownloadsTracks: (0, s.u)('/mymusic/downloads/tracks'),
                multivibe: (0, s.u)('/multivibe'),
                nonMusic: (0, s.u)('/non-music'),
                pay: (0, s.u)('/pay'),
                userSlides: (0, s.u)('/slides/user'),
                search: (0, s.u)('/search'),
                searchHistory: (0, s.u)('/search/history'),
                settings: (0, s.u)('/settings'),
                video: (0, s.u)('/video'),
            };
        },
        6322: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => r });
            var s = i(88800),
                l = i(15077),
                n = i(33719);
            let r = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, s.jsx)(n.k, {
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
        9492: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => _ });
            var s = i(88800),
                l = i(65724),
                n = i(53548),
                r = i(50987),
                a = i(74648),
                o = i(96817),
                c = i(52300),
                d = i(29504),
                u = i(59304),
                p = i(4044),
                m = i.n(p);
            let _ = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    p = (0, n.useRef)(null),
                    { formatMessage: _ } = (0, r.A)();
                (0, n.useEffect)(() => {
                    var e;
                    null == (e = p.current) || e.focus();
                }, []);
                let h = (0, n.useMemo)(
                    () =>
                        (0, s.jsxs)('div', {
                            className: m().message,
                            children: [
                                (0, s.jsx)(d.HL, {
                                    className: m().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, s.jsx)(a.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, s.jsx)(o.$, {
                                    ref: p,
                                    className: m().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': _({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, s.jsx)(c.I, { variant: 'reset', size: 'xxs', className: m().icon }),
                                }),
                            ],
                        }),
                    [_, t],
                );
                return (0, s.jsx)(u.$, { className: (0, l.$)(m().root, m().important), message: h, closeToast: i });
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
            i.d(t, { i: () => Y });
            var s = i(88800),
                l = i(65724),
                n = i(84961),
                r = i(53548),
                a = i(79070),
                o = i(17610),
                c = i(24548),
                d = i(29993),
                u = i(72288),
                p = i(35994);
            let m = (e, t) => {
                let { withLink: i, separator: s } = t,
                    l = i && !e.various ? (0, p.R)(e.id) : null;
                return { artist: e, name: e.name, separator: s, link: l };
            };
            var _ = i(21010),
                h = i.n(_),
                g = i(17392),
                y = i(29504),
                x = i(91292),
                v = i(50987),
                k = i(7356),
                C = i(67618),
                S = i(78940),
                f = i(55693),
                j = i(58217);
            let b = (0, n.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: l, captionSize: n = 'm', allArtistsTitle: r, withCustomTooltip: a, hoverSettings: c } = e,
                        {
                            name: p,
                            link: m,
                            title: _,
                            ariaLabel: h,
                            tooltipText: b,
                            isTooltipEnabled: N,
                            handleNavigate: A,
                        } = ((e) => {
                            var t, i;
                            let { item: s, allArtistsTitle: l, withCustomTooltip: n } = e,
                                { formatMessage: r } = (0, v.A)(),
                                a = ((e, t) => {
                                    let { item: i, allArtistsTitle: s, withCustomTooltip: l } = e,
                                        n = s || i.name;
                                    return {
                                        ...i,
                                        title: l ? void 0 : n,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: n,
                                        isTooltipEnabled: !s && l,
                                    };
                                })({ item: s, allArtistsTitle: l, withCustomTooltip: n }, r),
                                {
                                    track: o,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                p = (0, S.Z)(null != (i = null == (t = a.link) ? void 0 : t.href) ? i : a.artist.url),
                                { sendNavigateSearchFeedback: m } = (0, f.z)(),
                                _ = (0, C.S)(),
                                h = (0, d.c)((e) => {
                                    (c && o.isOpened && o.close(), p(e));
                                }),
                                g = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: s, fullscreenPlayer: l, fullscreenVideoPlayer: n } = (0, u.g)(),
                                        { modal: r } = s;
                                    return (0, j.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), r.isOpened && (s.reset(), r.close()), l.isOpened && l.close());
                                        },
                                        onAfterHandled: () => {
                                            n.modal.isOpened && (n.modal.close(), n.reset());
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: a.artist, callback: h }),
                                y = (0, d.c)((e) => {
                                    (_({ to: k.AppScreen.ArtistScreen }), null == m || m(), g(e));
                                });
                            return { ...a, handleNavigate: y };
                        })({ item: t, allArtistsTitle: r, withCustomTooltip: a });
                    return m
                        ? (0, s.jsx)(x.N, {
                              ...m,
                              'aria-label': h,
                              className: i,
                              onClick: A,
                              title: _,
                              'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, s.jsx)(o.m_, {
                                  enabled: N,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: b,
                                  hoverSettings: c,
                                  children: (0, s.jsx)(y.HL, { variant: 'span', type: 'entity', size: n, weight: 'medium', className: l, children: p }),
                              }),
                          })
                        : (0, s.jsx)(o.m_, {
                              enabled: N,
                              offsetOptions: 4,
                              placement: 'top',
                              text: b,
                              hoverSettings: c,
                              children: (0, s.jsx)(y.HL, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: n,
                                  weight: 'medium',
                                  className: l,
                                  title: _,
                                  'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: p,
                              }),
                          });
                }),
                N = (e) => {
                    let { group: t, linkClassName: i, captionClassName: l, captionSize: n, allArtistsTitle: a, withCustomTooltip: o, hoverSettings: c } = e;
                    return (0, s.jsxs)(s.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, s.jsx)(b, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: l,
                                captionSize: n,
                                allArtistsTitle: a,
                                withCustomTooltip: o,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, s.jsxs)(
                                    r.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, s.jsx)(b, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: l,
                                                captionSize: n,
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
            var A = i(74648),
                P = i(65453);
            let L = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: n } = e;
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        ' ',
                        (0, s.jsx)(P.N, {
                            role: 'button',
                            href: '',
                            className: (0, l.$)(h().spoiler, i),
                            onClick: n,
                            rel: 'nofollow',
                            'data-test-id': g.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, s.jsx)(A.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var T = i(61013),
                I = i(87819),
                E = i(40634),
                O = i(48468),
                R = i.n(O);
            let w = (0, n.PA)((e) => {
                    let { label: t, artists: i, forwardRef: l } = e;
                    return (0, s.jsxs)(o.m_, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, I.safePolygon)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, s.jsx)('div', { ref: l, children: t }),
                            (0, s.jsx)(o.ZI, { className: R().tooltipContent, children: i.map((e) => (0, s.jsx)(E.V, { artist: e, className: R().artistItem }, e.id)) }),
                        ],
                    });
                }),
                M = (0, r.forwardRef)((e, t) => (0, s.jsx)(w, { forwardRef: t, ...e }));
            var D = i(19934),
                F = i(70396),
                z = i.n(F);
            let H = (0, n.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: n } = (0, v.A)();
                    return (0, s.jsx)(D.W1, {
                        isMobile: !0,
                        className: (0, l.$)(z().root, z().important),
                        label: t,
                        ariaLabel: n({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, s.jsx)(E.V, { artist: e }, e.id)),
                    });
                }),
                W = (0, n.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: l } = e,
                        [n, o] = (0, r.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        p = (0, d.c)(() => {
                            let e = l.current;
                            e && o(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        m = (0, a.L)(() =>
                            (0, T.A)(() => {
                                p();
                            }, 100),
                        );
                    if (
                        ((0, r.useEffect)(
                            () => (
                                window.addEventListener('resize', m),
                                p(),
                                () => {
                                    window.removeEventListener('resize', m);
                                }
                            ),
                            [m, p],
                        ),
                        (0, r.useEffect)(() => {
                            p();
                        }, [t, p]),
                        0 !== t.length)
                    )
                        return (n || c) && (!c || 1 !== t.length) ? (c ? (0, s.jsx)(H, { artists: t, label: i }) : (0, s.jsx)(M, { artists: t, label: i })) : i;
                }),
                Y = (0, n.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: n,
                            linkClassName: p,
                            captionClassName: _,
                            captionSize: g,
                            variant: y = 'breakAll',
                            spoilerComponent: x,
                            ...v
                        } = e,
                        k = ((e) => {
                            var t, i, s;
                            let { separator: l, visibleArtistsCount: n, withLink: a, withComposer: o, artistIdWithoutLink: c, withContextMenu: p } = e,
                                _ = null != (t = e.artists) ? t : [],
                                h = null == (i = e.withAllArtistsTitle) || i,
                                g = null == (s = e.withCustomTooltip) || s,
                                y = (0, r.useRef)(null),
                                [x, v] = (0, r.useState)(!1),
                                {
                                    settings: { isMobile: k },
                                } = (0, u.g)(),
                                C = ((!k || 1 === _.length) && p) || !p,
                                S = ((e, t) => {
                                    var i, s, l;
                                    let n = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        r = null == (s = null == t ? void 0 : t.withLink) || s,
                                        a = null != (l = null == t ? void 0 : t.separator) ? l : ', ',
                                        o = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(a),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: s } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => s || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: n, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: s, separator: l, isFirst: n } = t;
                                                return {
                                                    primary: m(e, { withLink: s, separator: n ? void 0 : l }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = l ? e.separator : '';
                                                        return m(e, { withLink: s, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: r && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: a, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: o,
                                        hiddenArtistsCount: d,
                                    };
                                })(_, { separator: l, visibleArtistsCount: x ? void 0 : n, withComposer: o, withLink: !!C && a, artistIdWithoutLink: c }),
                                f = h ? S.allArtistsTitle : '',
                                j = (0, d.c)((e) => {
                                    (v(!0), e.preventDefault());
                                });
                            return {
                                artists: _,
                                groups: S.groups,
                                hiddenArtistsCount: S.hiddenArtistsCount,
                                allArtistsTitle: f,
                                withCustomTooltip: g,
                                withContextMenu: p,
                                labelRef: y,
                                handleOnSpoilerClick: j,
                                isTooltipEnabled: !!f && g && !p && !k,
                                title: !f || g || p ? void 0 : f,
                            };
                        })(v),
                        C = (0, a.L)(() =>
                            k.hiddenArtistsCount <= 0
                                ? null
                                : (0, r.isValidElement)(x)
                                  ? x
                                  : (0, s.jsx)(L, { spoilerClassName: n, spoilerArtistsCount: k.hiddenArtistsCount, handleOnSpoilerClick: k.handleOnSpoilerClick }),
                        ),
                        S = (0, s.jsx)(o.m_, {
                            referenceRef: k.labelRef,
                            enabled: k.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: k.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, s.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, l.$)(h().root, h()['root_variant_'.concat(y)], { [h().root_clamp]: i && i > 0, [h().ellipsis]: !i }, t),
                                title: k.title,
                                children: [
                                    k.groups.map((e) =>
                                        (0, s.jsx)(
                                            N,
                                            {
                                                group: e,
                                                linkClassName: p,
                                                captionClassName: _,
                                                captionSize: g,
                                                allArtistsTitle: k.allArtistsTitle,
                                                withCustomTooltip: k.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    C,
                                ],
                            }),
                        });
                    return k.withContextMenu ? (0, s.jsx)(W, { labelRef: k.labelRef, artists: k.artists, label: S }) : S;
                });
        },
        15816: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => p });
            var s = i(53548),
                l = i(32384),
                n = i(92009),
                r = i(90796),
                a = i(6890),
                o = i(62939),
                c = i(19025),
                d = i(58096),
                u = i(84429);
            let p = (0, n.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(r.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: n } = (0, d.j)(),
                    p = (0, s.useContext)(o.k)?.session,
                    { current: m } = (0, s.useRef)(Symbol()),
                    _ = !!i,
                    h = (s) => {
                        if (!e || !p || !i?.pageId || void 0 === t || !_) return !1;
                        let r = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(n ?? a.Ve),
                        };
                        return (s ? p.open(m, () => (0, l.Fn)(e, r)) : p.close(m, () => (0, l.PO)(e, r)), !0);
                    },
                    [g, y] = (0, s.useState)(() => ({ session: p, send: h, opened: !1 })),
                    x = g;
                (g.session !== p && y((x = { session: p, send: h, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        _ && void 0 !== t && (x.send = h);
                    }, [x, t, _, h]));
                let v = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, s.useEffect)(
                    () => (
                        v(x, !0),
                        () => {
                            (x.opened && v(x, !1), x.session?.release(m));
                        }
                    ),
                    [m, x, v],
                ),
                    (0, s.useEffect)(() => {
                        v(x, !0);
                    }, [x, t, _, v]));
            });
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
        21010: (e) => {
            e.exports = {
                root_clamp: 'SeparatedArtists_root_clamp__SyvjM',
                root_variant_breakAll: 'SeparatedArtists_root_variant_breakAll__34YbW',
                root_variant_breakWord: 'SeparatedArtists_root_variant_breakWord__1sziE',
                ellipsis: 'SeparatedArtists_ellipsis__0SUCv',
            };
        },
        24460: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => p });
            var s = i(88800),
                l = i(96706),
                n = i(53548),
                r = i(50987),
                a = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(6322);
            let p = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: p } = (0, r.A)(),
                    [m, _] = (0, n.useState)(!1);
                return (0, n.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, s.jsx)(d.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: a.u.ERROR });
                    if (m) return;
                    let n = { ...(0, l.HO)(e), url: e.url, isPinned: !e.isPinned };
                    _(!0);
                    let r = await e.togglePin();
                    (_(!1),
                        r
                            ? i((0, s.jsx)(u.l, { playlist: n }), { containerId: a.u.INFO })
                            : i((0, s.jsx)(d.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: a.u.ERROR }));
                }, [t.isAuthorized, m, e, i, p]);
            };
        },
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => s });
            let s = { delay: { open: 1e3, close: 0 } };
        },
        30832: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => r });
            var s = i(88800),
                l = i(15077),
                n = i(42729);
            let r = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, s.jsx)(n.O, {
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
        32353: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => s, u: () => l });
            var s = (function (e) {
                    return ((e[(e.Mobile = 768)] = 'Mobile'), (e[(e.Desktop = 1440)] = 'Desktop'), e);
                })({}),
                l = (function (e) {
                    return ((e.Mobile = 'Mobile'), (e.Desktop = 'Desktop'), e);
                })({});
        },
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => l });
            var s = i(67174);
            let l = (e) => (0, s.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37550: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 81776));
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => v });
            var s = i(88800),
                l = i(65724),
                n = i(84961),
                r = i(53548),
                a = i(7356),
                o = i(67618),
                c = i(17392),
                d = i(29993),
                u = i(90688),
                p = i(19934),
                m = i(7555),
                _ = i(29504),
                h = i(78940),
                g = i(72288),
                y = i(80932),
                x = i.n(y);
            let v = (0, n.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: n } = (0, g.g)(),
                    y = (0, h.Z)(t.url),
                    k = (0, o.S)(),
                    C = (0, r.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, s.jsx)(v, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    S = (0, d.c)((e) => {
                        (n.isOpened && n.close(), k({ to: a.AppScreen.ArtistScreen }), y(e));
                    });
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsxs)(p.Dr, {
                            className: (0, l.$)(x().root, i),
                            onClick: S,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, s.jsx)(m.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, s.jsx)(u._V, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, s.jsx)(_.HL, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        C,
                    ],
                });
            });
        },
        41911: (e, t, i) => {
            'use strict';
            // for PulseSync: BEGIN import the download icon for playlist menu actions

            var pulseSyncPlaylistDownloadIcons = i(52300);
            // for PulseSync: END import the download icon for playlist menu actions
            i.d(t, { B: () => Q });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = i(88800),
                pulseSyncMenuItems = i(19934),
                pulseSyncMenuIcons = i(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var s = i(88800),
                l = i(65724),
                n = i(84961),
                r = i(53548),
                a = i(50987),
                o = i(7356),
                c = i(45149),
                d = i(67618),
                u = i(4638),
                p = i(17392),
                m = i(18593),
                _ = i(29993),
                h = i(79070),
                g = i(29832),
                y = i(52300),
                x = i(7555),
                v = i(29504),
                k = i(13946),
                C = i(85902),
                S = i(24460),
                f = i(5407),
                j = i(57934),
                b = i(84384),
                N = i(4795),
                A = i(78940),
                P = i(55693),
                L = i(39079),
                T = i(72288),
                I = i(86298),
                E = i(81877),
                O = i(49738),
                R = i(91292),
                w = i(56862),
                M = i(16704),
                D = i(56446),
                F = i(36207),
                z = i(47513),
                H = i(19934),
                W = i(48749),
                Y = i(22505),
                B = i(9618),
                U = i(95210),
                V = i(46936),
                K = i(97956),
                $ = i(93091),
                G = i(27817),
                q = i(15425);
            let X = (0, n.PA)((e) => {
                var t;
                let { playlist: i, onOpenChange: l, open: n, ...r } = e,
                    { shouldShowBuySubscriptionModal: c, showBuySubscriptionModal: d } = (0, B.q)(),
                    {
                        experiments: u,
                        settings: { isMobile: m },
                        trailer: h,
                        user: g,
                    } = (0, T.g)(),
                    y = (0, C.K)(i),
                    x = (0, S.A)(i),
                    v = (0, j.F)(),
                    { formatMessage: k } = (0, a.A)(),
                    b = (0, f.P)(),
                    N = u.checkExperiment(K.z.WebEditorsFeatures, 'on'),
                    A = (0, W.A)({ entityVariant: V.D.PLAYLIST, urlParams: { id: i.uid, kind: i.kind } });
                (0, U.N)(n);
                let P = (0, _.c)(() => {
                    if (c) return void d();
                    b() || (h.openPlaylistTrailer(i.id), v(o.DomainObjectType.Playlist, i.id));
                });
                // for PulseSync WebHost: BEGIN playlist context and native addon menu item rendering
                let pulseSyncInjectPlaylistMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('playlistContextMenu', items, {
                        eventDetail: {
                            id: String(i.kind ?? i.id),
                            uuid: String(i.uuid ?? ''),
                            url: String(i.url ?? ''),
                            ...(i.title
                                ? {
                                      title: String(i.title),
                                  }
                                : {}),
                        },
                        renderItem: ({ key, payload, activate }) => {
                            const label = String(payload?.label ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim();
                            if (!label || !icon) return null;
                            return (0, pulseSyncMenuJsx.jsx)(
                                pulseSyncMenuItems.Dr,
                                {
                                    icon: (0, pulseSyncMenuJsx.jsx)(pulseSyncMenuIcons.I, {
                                        variant: icon,
                                        size: 'xxs',
                                    }),
                                    onClick: () => {
                                        (activate(), l?.(!1));
                                    },
                                    children: label,
                                    'data-pulsesync-addon-menu-item': '',
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync WebHost: END playlist context and native addon menu item rendering
                return (0, s.jsxs)(H.W1, {
                    title: i.title,
                    onOpenChange: l,
                    open: n,
                    offsetOptions: 10,
                    isMobile: m,
                    ariaLabel: k({ id: 'interface-actions.context-menu' }),
                    containerDataTestId: p.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                    ...r,
                    // for PulseSync WebHost: BEGIN inject native addon items into the playlist context menu
                    children: pulseSyncInjectPlaylistMenuItems([
                        N && (0, s.jsx)(Y.d, { entityVariant: V.D.PLAYLIST, adminUrl: i.isFavouritePlaylist ? void 0 : A }),
                        !m && (0, s.jsx)(G.L, { onClick: x, isPinned: i.isPinned }),
                        !i.isFavouritePlaylist && (0, s.jsx)($.T, { onClick: y, isLiked: i.isLiked, disabled: !g.isAuthorized }),
                        // for PulseSync: BEGIN download-to-file action in the playlist context menu
                        (i.tracksCount ?? 1) > 0 &&
                            (0, s.jsx)(H.Dr, {
                                onClick: i.downloadToFile,
                                icon: (0, s.jsx)(pulseSyncPlaylistDownloadIcons.I, { variant: 'download', size: 'xxs' }),
                                children: 'Скачать в файл',
                            }),
                        // for PulseSync: END download-to-file action in the playlist context menu
                        (null == (t = i.trailer) ? void 0 : t.isAvailable) && (0, s.jsx)(q.N, { onClick: P, disabled: !i.isAvailable }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the playlist context menu
                });
            });
            var J = i(17657),
                Z = i.n(J);
            let Q = (0, n.PA)((e) => {
                let { className: t, playlist: i, children: n, contentLinesCount: H, customDescription: W, onCoverMouseDown: Y } = e,
                    B = (0, c.D)(),
                    {
                        trailer: U,
                        user: V,
                        paywall: { modal: K },
                    } = (0, T.g)(),
                    { from: $, utmLink: G } = (0, b.f)({ contextId: i.uuid, contextType: m.K.Playlist }),
                    { formatMessage: q } = (0, a.A)(),
                    { sendLikeSearchFeedback: J, sendNavigateSearchFeedback: Q, sendPlaySearchFeedback: ee } = (0, P.z)(),
                    [et, ei] = (0, r.useState)(!1),
                    [es, el] = (0, r.useState)(!1),
                    [en, er] = (0, r.useState)(!1),
                    ea = (0, z.r)(i),
                    eo = (0, C.K)(i),
                    ec = (0, S.A)(i),
                    ed = (0, d.S)(),
                    eu = (0, u.g)(),
                    ep = (0, A.Z)(i.url),
                    em = (0, j.F)(),
                    e_ = (0, f.P)(),
                    eh = (0, _.c)((e) => {
                        if ((e.stopPropagation(), e_())) return void e.preventDefault();
                        (U.setUtmLink(G), U.openPlaylistTrailer(i.id), em(o.DomainObjectType.Playlist, i.id));
                    }),
                    [eg, ey] = (0, r.useState)(!1),
                    { isPlaying: ex, togglePlay: ev } = (0, L.D)({
                        playContextParams: { contextData: { type: m.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: $, utmLink: G }, loadContextMeta: !0 },
                    }),
                    ek = (0, _.c)(() => {
                        (ed({ to: o.AppScreen.PlaylistScreen }), null == Q || Q());
                    }),
                    eC = (0, _.c)((e) => {
                        (ek(), ep(e));
                    }),
                    eS = (0, N.N)(),
                    ef = (0, _.c)(() => {
                        if (!e_()) {
                            if (eS) return void K.open();
                            (et || ex || (ei(!0), null == ee || ee()), ev(), ex || eu());
                        }
                    }),
                    ej = (0, _.c)(() => {
                        (es || i.isLiked || (el(!0), null == J || J()), eo());
                    }),
                    eb = (0, _.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eN = (0, _.c)((e) => {
                        (er(e), ey(e));
                    }),
                    eA = (0, r.useMemo)(() => {
                        var e;
                        return W
                            ? (0, s.jsx)(v.HL, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: W }, i.getKey('description'))
                            : (null == (e = i.artists) ? void 0 : e.length)
                              ? (0, s.jsx)(
                                    k.i,
                                    { className: Z().artists, artists: i.artists, lineClamp: 1, linkClassName: Z().artistLink, captionSize: 's' },
                                    i.getKey('description'),
                                )
                              : void 0;
                    }, [W, i]),
                    eP = (0, h.L)(() => {
                        if (!i.isFavouritePlaylist)
                            return (0, s.jsx)(
                                O.c,
                                {
                                    className: (0, l.$)(Z().likeButton, Z().control),
                                    isLiked: i.isLiked,
                                    onClick: ej,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !V.isAuthorized,
                                },
                                i.getKey('LikeButton'),
                            );
                    }),
                    eL = (0, r.useMemo)(() => {
                        var e;
                        if (null == i || null == (e = i.trailer) ? void 0 : e.isAvailable)
                            return (0, s.jsx)(
                                F.n,
                                {
                                    children: (0, s.jsx)(
                                        D.k,
                                        { className: (0, l.$)(Z().trailerButton, Z().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eh },
                                        i.getKey('TrailerButton'),
                                    ),
                                },
                                i.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [eh, i]),
                    eT = (0, r.useMemo)(
                        () => (0, s.jsx)(w.O, { onClick: ec, isPinned: i.isPinned, className: (0, l.$)(Z().pinButton, Z().control), withRipple: !1 }, i.getKey('PinButton')),
                        [ec, i],
                    ),
                    eI = (0, r.useMemo)(
                        () =>
                            (0, s.jsx)(x.t, {
                                className: Z().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': p.Kq.playlist.PLAYLIST_CARD,
                                children: (0, s.jsxs)('div', {
                                    className: Z().coverBlock,
                                    onClick: eC,
                                    onMouseDown: Y,
                                    children: [
                                        (0, s.jsx)(E.B, {
                                            className: Z().image,
                                            src: i.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: ea,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, s.jsx)(g.hg, {
                                            isVisible: en || eg,
                                            className: Z().controls,
                                            playControl: (0, s.jsx)(
                                                M.D,
                                                {
                                                    className: (0, l.$)(Z().playButton, Z().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: ef,
                                                    isPlaying: ex,
                                                    disabled: !i.isAvailable,
                                                },
                                                i.getKey('PlayButton'),
                                            ),
                                            likeControl: eP,
                                            menuControl: (0, s.jsx)(
                                                X,
                                                {
                                                    playlist: i,
                                                    onOpenChange: eN,
                                                    open: en,
                                                    onClick: eb,
                                                    className: (0, l.$)(Z().menuButton, Z().control),
                                                    icon: (0, s.jsx)(y.I, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': p.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                i.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eT,
                                            trailerControl: eL,
                                        }),
                                    ],
                                }),
                            }),
                        [eC, Y, i, ea, en, eg, ef, ex, eP, eN, eb, eT, eL],
                    ),
                    eE = !!i.actualLikesCount && !i.isLikesCountHidden;
                return (0, s.jsxs)(g.MN, {
                    ref: B,
                    'aria-label': ea,
                    className: (0, l.$)(Z().root, t),
                    title: (0, s.jsx)(v.HL, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': p.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, s.jsx)(R.N, { className: Z().titleLink, href: i.url, tabIndex: -1, onClick: ek, children: i.title }),
                    }),
                    srTitle: (0, s.jsx)(R.N, { className: Z().srTitleLink, href: i.url, onClick: ek, children: i.title }),
                    contentLinesCount: H,
                    view: eI,
                    description: eA,
                    'data-test-id': p.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        eE &&
                            (0, s.jsx)(I.x, {
                                ariaLabel: q({ id: 'entity-names.likes-counter' }, { counter: i.actualLikesCount }),
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                handleLikeClick: eo,
                            }),
                        n,
                    ],
                });
            });
        },
        47513: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => n });
            var s = i(53548),
                l = i(50987);
            let n = (e) => {
                let { formatMessage: t } = (0, l.A)();
                return (0, s.useMemo)(() => {
                    let i = '';
                    e.isLiked && !e.actualLikesCount
                        ? (i = t({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (i =
                              e.actualLikesCount > 0
                                  ? t({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : t({ id: 'entity-names.likes-counter-empty' }));
                    let s = t({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(s, ' ').concat(i);
                }, [t, e]);
            };
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        54320: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => d });
            var s = i(88800),
                l = i(53548),
                n = i(29993),
                r = i(9492),
                a = i(29595),
                o = i(74965),
                c = i(74773);
            let d = (e, t) => {
                let { notify: i, dismiss: d } = (0, o.l)(),
                    u = (0, l.useRef)(void 0),
                    p = (0, n.c)(() => {
                        var i;
                        (d({ notificationId: u.current }), (u.current = 0));
                        let s = [...(null != (i = e.lastRejectedPagesList) ? i : [])].reverse().filter((t) => {
                            var i;
                            return (null == (i = e.pageStates) ? void 0 : i[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            s.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, l.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !u.current && (u.current = i((0, s.jsx)(r.L, { reloadBlocks: p }), { containerId: a.u.ERROR, autoClose: !1 }));
                }, [d, p, i, e.rejectedPagesCount]);
            };
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => r });
            var s = i(88800);
            i(30282);
            var l = i(11006),
                n = i.n(l);
            let r = (e) => {
                let { children: t } = e;
                return (0, s.jsx)('footer', { className: n().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => l });
            var s = i(97956);
            let l = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: l, userRegion: n } = e;
                return 'ru' === n && t(s.z.WebNextFooterDisclaimer, 'on') ? i() : l();
            };
        },
        64167: (e) => {
            e.exports = {
                root: 'NonMusicCategoryPlaylistsPage_root__NvUH8',
                scrollContainer: 'NonMusicCategoryPlaylistsPage_scrollContainer__uUyGe',
                important: 'NonMusicCategoryPlaylistsPage_important__YBsHf',
                footer: 'NonMusicCategoryPlaylistsPage_footer__TtkEO',
                item: 'NonMusicCategoryPlaylistsPage_item__4YasT',
                content: 'NonMusicCategoryPlaylistsPage_content__GZb1j',
            };
        },
        65338: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => m });
            var s = i(88800),
                l = i(53548),
                n = i(62939),
                r = i(92009),
                a = i(67890),
                o = i(7356),
                c = i(32384),
                d = i(19025);
            let u = new WeakMap();
            class p {
                screenViewUuid;
                queue;
                consumers = new Set();
                loadedTabs = new Set();
                opened = !1;
                pendingOpen = !1;
                closed = !1;
                pendingClose = null;
                constructor(e, t) {
                    this.screenViewUuid = e;
                    let i =
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                i = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                s = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                i();
                                            } finally {
                                                ((t = !1), e.length > 0 && s());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (i(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), s());
                                },
                            };
                        })();
                    (u.set(t, i), (this.queue = i));
                }
                open(e, t) {
                    ((this.pendingClose = null),
                        this.opened ||
                            this.pendingOpen ||
                            ((this.pendingOpen = !0),
                            this.queue.open(() => {
                                try {
                                    (t(), (this.opened = !0));
                                } finally {
                                    this.pendingOpen = !1;
                                }
                            })),
                        this.consumers.add(e));
                }
                close(e, t) {
                    (this.consumers.delete(e), this.closed || this.pendingClose?.scheduled || ((this.pendingClose = { send: t, scheduled: !1 }), this.scheduleClose()));
                }
                release(e) {
                    (this.consumers.delete(e), this.scheduleClose());
                }
                loadTab(e, t) {
                    this.loadedTabs.has(e) || (t(), this.loadedTabs.add(e));
                }
                scheduleClose() {
                    let e = this.pendingClose;
                    !e ||
                        e.scheduled ||
                        this.consumers.size > 0 ||
                        ((e.scheduled = !0),
                        this.queue.defer(() => {
                            this.pendingClose !== e || this.consumers.size > 0 || ((this.pendingClose = null), e.send(), (this.closed = !0));
                        }));
                }
            }
            let m = (0, r.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...i }) => {
                    let r = (0, a.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === o.DomainObjectType.NonApplicable))))(
                            i,
                        ),
                        [m, _] = (0, l.useState)(() => {
                            let e = new p(r.createScreenSession().screenViewUuid, r);
                            return { client: r, input: i, isReady: u, scope: u ? r.createScreenScope(i, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: i, to: s }) => {
                            let { hash: n } = (0, d.g)(),
                                r = (0, l.useRef)(void 0);
                            (0, l.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === r.current) {
                                    let { href: e, search: t } = window.location;
                                    r.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let l = r.current;
                                l &&
                                    i &&
                                    n &&
                                    ((r.current = null),
                                    (0, c.ID)(e, {
                                        pageId: o.AppScreen.Link,
                                        from: o.AppScreen.Link,
                                        to: s,
                                        hash: n,
                                        deepLink: l,
                                        entityType: o.EntityTypes.Deeplink,
                                        entityId: o.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, n, i, s]);
                        })({ client: r, enabled: t, isScreenReady: u, to: i.pageId }),
                        m.client !== r || m.input.pageId !== i.pageId || m.input.skeletonId !== i.skeletonId)
                    ) {
                        let t = new p(r.createScreenSession().screenViewUuid, r),
                            l = { client: r, input: i, isReady: u, scope: u ? r.createScreenScope(i, t) : null, session: t };
                        return (_(l), (0, s.jsx)(n.k, { value: l, children: e }));
                    }
                    if (
                        m.isReady !== u ||
                        m.input.mainObjectType !== i.mainObjectType ||
                        m.input.mainObjectId !== i.mainObjectId ||
                        m.input.displayReasonId !== i.displayReasonId ||
                        m.input.pageIdForFrom !== i.pageIdForFrom ||
                        m.input.pagePlacement !== i.pagePlacement ||
                        m.input.pageStyle !== i.pageStyle
                    ) {
                        let t = { ...m, input: i, isReady: u, scope: u ? r.createScreenScope(i, m.session) : null };
                        return (_(t), (0, s.jsx)(n.k, { value: t, children: e }));
                    }
                    return (0, s.jsx)(n.k, { value: m, children: e });
                },
            );
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => g });
            var s = i(88800),
                l = i(65724),
                n = i(61013),
                r = i(53548);
            let a = (e) => {
                    let { style: t, forwardRef: i, context: l, ...n } = e,
                        r = (null == l ? void 0 : l.listAriaLabel) || void 0,
                        a = (null == l ? void 0 : l.listRole) || 'region';
                    return (0, s.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: a, 'aria-label': r, style: { ...t }, ref: i, ...n });
                },
                o = (0, r.forwardRef)((e, t) => (0, s.jsx)(a, { forwardRef: t, ...e }));
            var c = i(16434),
                d = i.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: i, withFooter: n, withHeader: r, withForceScroll: a, ...o } = e;
                    return (0, s.jsx)('div', {
                        className: (0, l.$)(d().scroller, { [d().scroller_withFooter]: n, [d().scroller_withHeader]: r, [d().scroller_withForceScroll]: a }),
                        style: { ...t },
                        ref: i,
                        ...o,
                        tabIndex: -1,
                    });
                },
                p = (0, r.forwardRef)((e, t) => (0, s.jsx)(u, { forwardRef: t, ...e }));
            var m = i(55482),
                _ = i(75151);
            let h = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: l,
                            debounceDurationInMs: n = 100,
                            totalCount: a = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [p, h] = (0, r.useState)(null),
                        g = (0, r.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == l || l(e), o.length > 0 && h(e), t && i)) {
                                        let s = Math.floor(e.endIndex / t) + 1,
                                            l = Math.floor(e.startIndex / t);
                                        for (let e = l; e < s; e++) i(e);
                                    }
                                }, n),
                            [n, l, t, i, o],
                        );
                    (0, r.useEffect)(() => {
                        o.length > 0 && p && g(p);
                    }, o);
                    let y = (0, r.useMemo)(() => {
                        if (c)
                            return (0, m.A)((e) => {
                                c(e);
                            }, n);
                    }, [c, n]);
                    return (0, s.jsx)(_.sN, { ref: d, rangeChanged: g, totalCount: a, endReached: y, ...u });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: a,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: m,
                            listClassName: _,
                            overscan: g = 700,
                            pageSize: y = 20,
                            totalCount: x,
                            totalRequests: v,
                            debounceDurationInMs: k,
                            initialItemCount: C,
                            minInitialItemCount: S = 20,
                            handleRef: f,
                            alwaysShowScrollbar: j = !1,
                            testId: b,
                            isMobileLayout: N = !1,
                            shouldTriggerRangeChangedOn: A,
                            ...P
                        } = e,
                        [L, T] = (0, r.useState)(!1),
                        I = (0, r.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    T(e);
                                }, 100),
                            [],
                        ),
                        E = (0, r.useMemo)(() => {
                            var e, t;
                            return N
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
                        }, [i, v, N]),
                        O = C ? Math.min(C, S) : void 0;
                    return (0, s.jsxs)('div', {
                        className: (0, l.$)(d().root, { [d().root_scrolling]: L || j, [d().root_notScrolling]: !L && !j }, t),
                        'data-test-id': b,
                        children: [
                            N && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, s.jsx)(h, {
                                overscan: g,
                                components: E,
                                listClassName: _,
                                itemClassName: u,
                                isScrolling: I,
                                itemContent: m,
                                scrollerRef: f,
                                totalCount: x,
                                pageSize: y,
                                onPageHandler: a,
                                onRangeHandler: c,
                                debounceDurationInMs: k,
                                initialItemCount: O,
                                shouldTriggerRangeChangedOn: A,
                                ...P,
                            }),
                            N && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        81776: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => I }));
            var s = i(88800),
                l = i(58390),
                n = i(65724),
                r = i(84961),
                a = i(53548),
                o = i(50987),
                c = i(7356),
                d = i(65338),
                u = i(17392),
                p = i(29504),
                m = i(99279),
                _ = i(69630),
                h = i(41911),
                g = i(98427),
                y = i(46422),
                x = i(32353),
                v = i(44230),
                k = i(37670),
                C = i(72288),
                S = i(54320),
                f = i(86790),
                j = i(60266),
                b = i(93317),
                N = i(37770),
                A = i(79418),
                P = i(64167),
                L = i.n(P);
            let T = (0, r.PA)((e) => {
                    var t, i, r;
                    let { categoryId: P } = e,
                        {
                            nonMusic: { categoryPlaylistsSubpage: T },
                            settings: I,
                        } = (0, C.g)(),
                        E = (0, y.W)(),
                        { contentScrollRef: O, setContentScrollRef: R } = (0, v.g)(),
                        { formatMessage: w } = (0, o.A)(),
                        M = I.layout === x.u.Mobile,
                        D = (0, a.useCallback)(
                            (e) => {
                                T.getPlaylists({ page: e, pageSize: 20 });
                            },
                            [T],
                        );
                    (T.isNotFound && (0, l.notFound)(),
                        (0, a.useEffect)(
                            () => () => {
                                T.reset();
                            },
                            [T],
                        ));
                    let F = (0, a.useMemo)(() => ({ Footer: () => (0, s.jsx)(j.A, { children: (0, s.jsx)(f.w, { className: L().footer }) }) }), []);
                    if (
                        ((0, k.J)(T.isResolved),
                        (0, S.X)(T.pagesLoader, D),
                        T.isNeededToLoad && (0, a.use)(T.getData({ categoryId: P, page: 0, pageSize: 20 })),
                        T.isSomethingWrong)
                    )
                        return (0, s.jsx)(m.SomethingWentWrong, {});
                    let z = T.isLoading ? 20 : null != (i = null == (t = T.pagesLoader.pager) ? void 0 : t.total) ? i : 0;
                    return (0, s.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: c.AppScreen.NonMusicCategoryPlaylists,
                        pageIdForFrom: g.b.NON_MUSIC_CATEGORY_PLAYLISTS,
                        children: (0, s.jsx)(_.h, {
                            scrollElement: O,
                            outerTitle: T.title,
                            children: (0, s.jsxs)('div', {
                                className: L().root,
                                'data-test-id': u.Xk.nonMusic.NON_MUSIC_CATEGORY_PLAYLISTS,
                                children: [
                                    (0, s.jsx)(b.Y, {
                                        variant: b.V.TEXT,
                                        withForwardControl: !1,
                                        withBackwardControl: E.canBack,
                                        children: (0, s.jsx)(p.DZ, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: T.title }),
                                    }),
                                    (0, s.jsx)(A.$, {
                                        context: { listAriaLabel: w({ id: 'mixes.playlists-list' }, { genreName: T.title || '' }) },
                                        className: (0, n.$)(L().scrollContainer, L().important),
                                        customComponents: F,
                                        itemContentCallback: (e) => {
                                            let t = T.playlists[e],
                                                i = w({ id: 'loading-messages.entity-is-loading' }, { entityName: w({ id: 'entity-names.playlist' }) });
                                            return t ? (0, s.jsx)(h.B, { playlist: t, contentLinesCount: 3 }, t.key) : (0, s.jsx)(N.V, { isActive: !0, 'aria-label': i });
                                        },
                                        totalCount: z,
                                        onGetDataByPage: D,
                                        pageSize: 20,
                                        totalRequests: null != (r = null == T ? void 0 : T.pagesLoader.requestsCount) ? r : 0,
                                        listClassName: L().content,
                                        itemClassName: L().item,
                                        handleRef: R,
                                        isMobileLayout: M,
                                        useWindowScroll: M,
                                    }),
                                ],
                            }),
                        }),
                    });
                }),
                I = () => {
                    let e = (0, l.useSearchParams)().get('categoryId');
                    return (e || (0, l.notFound)(), (0, s.jsx)(T, { categoryId: e }));
                };
        },
        84218: (e) => {
            e.exports = { icon: 'CardLikes_icon__l95lW', root: 'CardLikes_root__g8ala' };
        },
        85902: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => m });
            var s = i(88800),
                l = i(96706),
                n = i(53548),
                r = i(50987),
                a = i(79390),
                o = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                p = i(30832);
            let m = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [m, _] = (0, n.useState)(!1),
                    { formatMessage: h } = (0, r.A)();
                return (0, n.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, s.jsx)(u.h, { error: h({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (m) return;
                    let n = { ...(0, l.HO)(e), url: e.url, isLiked: !e.isLiked };
                    _(!0);
                    let r = await e.toggleLike();
                    (_(!1),
                        r === a.f.OK
                            ? i((0, s.jsx)(p.T, { playlist: n }), { containerId: o.u.INFO })
                            : i((0, s.jsx)(u.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t.isAuthorized, m, e, h, i]);
            };
        },
        86298: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => p });
            var s = i(88800),
                l = i(65724),
                n = i(50987),
                r = i(17392),
                a = i(96817),
                o = i(52300),
                c = i(29504),
                d = i(84218),
                u = i.n(d);
            let p = (e) => {
                let { className: t, isLiked: i, likesCount: d, handleLikeClick: p, ariaLabel: m } = e,
                    { formatNumber: _ } = (0, n.A)();
                return (0, s.jsx)(a.$, {
                    className: (0, l.$)(u().root, t),
                    onClick: p,
                    variant: 'text',
                    withRipple: !1,
                    icon: (0, s.jsx)(o.I, { variant: i ? 'likedVariant' : 'likeVariant', size: 'xxs', className: u().icon }),
                    'aria-label': m,
                    'data-test-id': r.S7.CARD_LIKES,
                    children: (0, s.jsx)(c.HL, { variant: 'div', size: 's', type: 'entity', weight: 'medium', children: _(d) }),
                });
            };
        },
        86790: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => b });
            var s = i(88800),
                l = i(65724),
                n = i(84961),
                r = i(50987),
                a = i(30282),
                o = i(94144),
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
            let d = (e, t, i) => {
                    switch (e) {
                        case c.YANDEX:
                            if ('ru' === t) return 'https://ya.ru';
                            return;
                        case c.YANDEX_PROJECTS:
                            return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                        case c.COPYRIGHT_HOLDER:
                            return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                        case c.AGREEMENT:
                            return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                        case c.RECOMMENDATION_RULES:
                            return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                        case c.HELP:
                            return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                        case c.PRIVACY_POLICY:
                            return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    }
                },
                u = (e) => {
                    let { formatMessage: t, language: i, tld: s, year: l } = e;
                    return {
                        year: l,
                        yandexMusic: { id: c.YANDEX, title: t({ id: 'footer.yandex-music' }), url: d(c.YANDEX, s, i) },
                        yandexProjects: { id: c.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: d(c.YANDEX_PROJECTS, s, i) },
                    };
                };
            var p = i(62293),
                m = i(99839);
            let _ = (e) => e(new Date(), (0, m.m)());
            var h = i(51611),
                g = i(72288),
                y = i(11006),
                x = i.n(y),
                v = i(17392),
                k = i(29504),
                C = i(91292);
            let S = (e) => {
                    let { className: t, data: i } = e;
                    return (0, s.jsxs)('div', {
                        className: (0, l.$)(x().copyrights, t),
                        'data-test-id': v.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, s.jsxs)(k.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: x().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, s.jsx)(C.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, l.$)(x().copyrightLink, x().yandexMusicLink),
                                        'data-test-id': v.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, s.jsx)(k.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, s.jsx)(C.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: x().copyrightLink,
                                'data-test-id': v.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                f = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, s.jsxs)('div', {
                        className: x().links,
                        children: [
                            (0, s.jsx)('ol', {
                                className: x().list,
                                'data-test-id': v.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: l } = e;
                                    return (0, s.jsx)(
                                        'li',
                                        {
                                            className: x().item,
                                            children: (0, s.jsx)(C.N, { target: '_blank', href: l, className: x().link, 'data-test-id': v.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, s.jsx)(k.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: x().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': v.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                j = (e) => {
                    let { className: t, data: i } = e;
                    return (0, s.jsxs)('footer', {
                        className: (0, l.$)(x().root, x().important, t),
                        'data-test-id': v.S7.FOOTER,
                        children: [(0, s.jsx)(f, { links: i.links, disclaimer: i.disclaimer }), (0, s.jsx)(S, { data: i.copyrights })],
                    });
                };
            (0, n.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, g.g)(),
                    { formatDate: l, formatMessage: n } = (0, r.A)(),
                    { language: a } = (0, h.h)(),
                    o = u({ formatMessage: n, language: a, tld: i.tld, year: _(l) });
                return (0, s.jsx)(S, { className: t, data: o });
            });
            let b = (0, n.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: n, location: m, user: y } = (0, g.g)(),
                    { formatDate: v, formatMessage: k } = (0, r.A)(),
                    { isEnabled: C } = null != (t = (0, o.P)()) ? t : {},
                    { language: S } = (0, h.h)(),
                    f = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: s, language: l, tld: n, userRegion: r, year: a } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: s, language: l, userRegion: n } = e,
                                    r = { id: c.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: d(c.COPYRIGHT_HOLDER, s, l) },
                                    a = { id: c.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: d(c.PRIVACY_POLICY, s, l) },
                                    o = { id: c.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: d(c.AGREEMENT, s, l) },
                                    u = { id: c.RECOMMENDATION_RULES, title: t({ id: 'footer.links-recommendation-rules' }), url: d(c.RECOMMENDATION_RULES, s, l) },
                                    p = { id: c.HELP, title: t({ id: 'footer.links-help' }), url: d(c.HELP, s, l) },
                                    m = [r, o, u];
                                return (i && 'ru' === n && m.push(a), m.push(p), m);
                            })({ formatMessage: i, isWebApplication: s, language: l, tld: n, userRegion: r }),
                            disclaimer: (0, p.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: r,
                            }),
                            copyrights: u({ formatMessage: i, language: l, tld: n, year: a }),
                        };
                    })({
                        checkExperiment: (e, t) => n.checkExperiment(e, t),
                        formatMessage: k,
                        isWebApplication: a.$3,
                        tld: m.tld,
                        language: S,
                        userRegion: y.account.data.userSessionRegionIso,
                        year: _(v),
                    });
                return (0, s.jsx)(j, { className: (0, l.$)({ [x().root_withOffsetForDeeplink]: C }, i), data: f });
            });
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => l, P: () => n });
            var s = i(53548);
            let l = (0, s.createContext)(null),
                n = () => (0, s.useContext)(l);
        },
        94159: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var s = i(53548),
                l = i(32384),
                n = i(92009),
                r = i(90796),
                a = i(6890),
                o = i(19025),
                c = i(58096),
                d = i(84429);
            let u = (0, n.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(r.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: n } = (0, c.j)();
                return (0, d.c)((s) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, l.rw)(e, {
                            ...s,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(n ?? a.Ve),
                        });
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
        99279: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => L });
            var s = i(88800),
                l = i(65724),
                n = i(84961),
                r = i(53548),
                a = i(74648);
            i(30282);
            var o = i(7356),
                c = i(15816),
                d = i(94159),
                u = i(65338),
                p = i(96817),
                m = i(52300),
                _ = i(29504),
                h = i(44230),
                g = i(4370),
                y = i(72288),
                x = i(97956),
                v = i(56248),
                k = i(90688),
                C = i(78940);
            let S = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var f = i(96856),
                j = i.n(f);
            let b = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                    { slam: r } = (0, y.g)(),
                    { contentRef: o } = (0, h.g)(),
                    c = (0, C.Z)(g.Z.mymusicDownloadsTracks.href);
                return (0, s.jsxs)('div', {
                    className: (0, l.$)(j().root, t),
                    children: [
                        i &&
                            (0, s.jsx)(v.L, {
                                withBackwardFallback: '/',
                                className: (0, l.$)(j().navigation, { [j().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, s.jsxs)('div', {
                            className: (0, l.$)(j().content, { [j().content_shrink]: !i }),
                            children: [
                                (0, s.jsx)(k._V, { className: j().image, src: S.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, s.jsxs)('div', {
                                    className: j().message,
                                    children: [
                                        (0, s.jsx)(_.DZ, {
                                            className: j().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, s.jsx)(a.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, s.jsx)(_.HL, {
                                            className: j().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, s.jsx)(a.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                r.hasDownloadedTracks &&
                                    (0, s.jsx)(p.$, {
                                        className: j().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, s.jsx)(_.HL, {
                                            className: j().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, s.jsx)(a.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var N = i(9184),
                A = i.n(N);
            let P = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                        u = (0, r.useContext)(y.P),
                        { contentRef: k } = (0, h.g)(),
                        C = null == u ? void 0 : u.experiments.checkExperiment(x.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let S = (0, d.I)(),
                        f = (0, r.useCallback)(() => {
                            (S({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = g.Z.main.href));
                        }, [S]);
                    return C
                        ? (0, s.jsx)(b, { className: t, withBackwardControl: i, onBack: n })
                        : (0, s.jsxs)('div', {
                              className: (0, l.$)(A().root, t),
                              children: [
                                  i &&
                                      (0, s.jsx)(v.L, {
                                          withBackwardFallback: '/',
                                          className: (0, l.$)(A().navigation, { [A().navigation_desktop]: !k }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, s.jsxs)('div', {
                                      className: (0, l.$)(A().content, { [A().content_shrink]: !i }),
                                      children: [
                                          (0, s.jsx)(m.I, { className: A().icon, variant: 'attention', size: 'xxl' }),
                                          (0, s.jsx)(_.DZ, {
                                              className: (0, l.$)(A().title, A().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, s.jsx)(a.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, s.jsxs)(_.HL, {
                                              className: (0, l.$)(A().text, A().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, s.jsx)(a.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, s.jsx)(p.$, {
                                              onClick: f,
                                              className: A().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, s.jsxs)(_.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, s.jsx)(a.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                L = (e) =>
                    (0, s.jsx)(u.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, s.jsx)(P, { ...e }),
                    });
            L.displayName = 'SomethingWentWrong';
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => s });
            let s = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 2828, 8809, 1713, 4988, 1191, 8546, 9734, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 5151, 4732, 9087, 1598, 1928, 943,
                9124, 900, 9934, 2470, 7670, 4441, 2088, 763, 2670, 7358,
            ],
            () => e((e.s = 37550)),
        ),
            (_N_E = e.O()));
    },
]);

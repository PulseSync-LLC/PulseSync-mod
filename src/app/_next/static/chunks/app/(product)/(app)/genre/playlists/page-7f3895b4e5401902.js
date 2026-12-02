(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7062],
    {
        1698: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => a });
            var l = i(88800),
                r = i(37770);
            let a = (e) => {
                let {
                    isActive: t,
                    itemClassName: i,
                    round: a,
                    centered: s,
                    withInfo: n,
                    count: o = 10,
                    shimmerClassName: d,
                    linesCount: c,
                    'aria-label': u,
                    withSubcover: m,
                } = e;
                return Array.from(Array(o).keys()).map((e) =>
                    (0, l.jsx)(
                        r.V,
                        { isActive: t, linesCount: c, className: i, round: a, centered: s, withInfo: n, withSubcover: m, 'aria-label': u, shimmerClassName: d },
                        e,
                    ),
                );
            };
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
            var l = i(88800),
                r = i(15077),
                a = i(33719);
            let s = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, l.jsx)(a.k, {
                    closeToast: i,
                    entityVariant: r.c.PLAYLIST,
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
            var l = i(88800),
                r = i(65724),
                a = i(53548),
                s = i(50987),
                n = i(74648),
                o = i(96817),
                d = i(52300),
                c = i(29504),
                u = i(59304),
                m = i(4044),
                p = i.n(m);
            let _ = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    m = (0, a.useRef)(null),
                    { formatMessage: _ } = (0, s.A)();
                (0, a.useEffect)(() => {
                    var e;
                    null == (e = m.current) || e.focus();
                }, []);
                let h = (0, a.useMemo)(
                    () =>
                        (0, l.jsxs)('div', {
                            className: p().message,
                            children: [
                                (0, l.jsx)(c.HL, {
                                    className: p().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, l.jsx)(n.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, l.jsx)(o.$, {
                                    ref: m,
                                    className: p().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': _({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, l.jsx)(d.I, { variant: 'reset', size: 'xxs', className: p().icon }),
                                }),
                            ],
                        }),
                    [_, t],
                );
                return (0, l.jsx)(u.$, { className: (0, r.$)(p().root, p().important), message: h, closeToast: i });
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
            var l = i(88800),
                r = i(65724),
                a = i(84961),
                s = i(53548),
                n = i(79070),
                o = i(17610),
                d = i(24548),
                c = i(29993),
                u = i(72288),
                m = i(35994);
            let p = (e, t) => {
                let { withLink: i, separator: l } = t,
                    r = i && !e.various ? (0, m.R)(e.id) : null;
                return { artist: e, name: e.name, separator: l, link: r };
            };
            var _ = i(21010),
                h = i.n(_),
                v = i(17392),
                g = i(29504),
                x = i(91292),
                y = i(50987),
                C = i(7356),
                k = i(67618),
                f = i(78940),
                A = i(55693),
                P = i(58217);
            let N = (0, a.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: r, captionSize: a = 'm', allArtistsTitle: s, withCustomTooltip: n, hoverSettings: d } = e,
                        {
                            name: m,
                            link: p,
                            title: _,
                            ariaLabel: h,
                            tooltipText: N,
                            isTooltipEnabled: L,
                            handleNavigate: S,
                        } = ((e) => {
                            var t, i;
                            let { item: l, allArtistsTitle: r, withCustomTooltip: a } = e,
                                { formatMessage: s } = (0, y.A)(),
                                n = ((e, t) => {
                                    let { item: i, allArtistsTitle: l, withCustomTooltip: r } = e,
                                        a = l || i.name;
                                    return {
                                        ...i,
                                        title: r ? void 0 : a,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: a,
                                        isTooltipEnabled: !l && r,
                                    };
                                })({ item: l, allArtistsTitle: r, withCustomTooltip: a }, s),
                                {
                                    track: o,
                                    settings: { isMobile: d },
                                } = (0, u.g)(),
                                m = (0, f.Z)(null != (i = null == (t = n.link) ? void 0 : t.href) ? i : n.artist.url),
                                { sendNavigateSearchFeedback: p } = (0, A.z)(),
                                _ = (0, k.S)(),
                                h = (0, c.c)((e) => {
                                    (d && o.isOpened && o.close(), m(e));
                                }),
                                v = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: l, fullscreenPlayer: r, fullscreenVideoPlayer: a } = (0, u.g)(),
                                        { modal: s } = l;
                                    return (0, P.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), s.isOpened && (l.reset(), s.close()), r.isOpened && r.close());
                                        },
                                        onAfterHandled: () => {
                                            a.modal.isOpened && (a.modal.close(), a.reset());
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: n.artist, callback: h }),
                                g = (0, c.c)((e) => {
                                    (_({ to: C.AppScreen.ArtistScreen }), null == p || p(), v(e));
                                });
                            return { ...n, handleNavigate: g };
                        })({ item: t, allArtistsTitle: s, withCustomTooltip: n });
                    return p
                        ? (0, l.jsx)(x.N, {
                              ...p,
                              'aria-label': h,
                              className: i,
                              onClick: S,
                              title: _,
                              'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, l.jsx)(o.m_, {
                                  enabled: L,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: N,
                                  hoverSettings: d,
                                  children: (0, l.jsx)(g.HL, { variant: 'span', type: 'entity', size: a, weight: 'medium', className: r, children: m }),
                              }),
                          })
                        : (0, l.jsx)(o.m_, {
                              enabled: L,
                              offsetOptions: 4,
                              placement: 'top',
                              text: N,
                              hoverSettings: d,
                              children: (0, l.jsx)(g.HL, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: a,
                                  weight: 'medium',
                                  className: r,
                                  title: _,
                                  'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: m,
                              }),
                          });
                }),
                L = (e) => {
                    let { group: t, linkClassName: i, captionClassName: r, captionSize: a, allArtistsTitle: n, withCustomTooltip: o, hoverSettings: d } = e;
                    return (0, l.jsxs)(l.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, l.jsx)(N, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: r,
                                captionSize: a,
                                allArtistsTitle: n,
                                withCustomTooltip: o,
                                hoverSettings: d,
                            }),
                            t.decomposed.map((e) =>
                                (0, l.jsxs)(
                                    s.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, l.jsx)(N, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: r,
                                                captionSize: a,
                                                allArtistsTitle: n,
                                                withCustomTooltip: o,
                                                hoverSettings: d,
                                            }),
                                        ],
                                    },
                                    e.artist.id,
                                ),
                            ),
                        ],
                    });
                };
            var S = i(74648),
                j = i(65453);
            let T = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: a } = e;
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        ' ',
                        (0, l.jsx)(j.N, {
                            role: 'button',
                            href: '',
                            className: (0, r.$)(h().spoiler, i),
                            onClick: a,
                            rel: 'nofollow',
                            'data-test-id': v.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, l.jsx)(S.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var E = i(61013),
                R = i(87819),
                b = i(40634),
                I = i(48468),
                O = i.n(I);
            let w = (0, a.PA)((e) => {
                    let { label: t, artists: i, forwardRef: r } = e;
                    return (0, l.jsxs)(o.m_, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, R.safePolygon)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, l.jsx)('div', { ref: r, children: t }),
                            (0, l.jsx)(o.ZI, { className: O().tooltipContent, children: i.map((e) => (0, l.jsx)(b.V, { artist: e, className: O().artistItem }, e.id)) }),
                        ],
                    });
                }),
                M = (0, s.forwardRef)((e, t) => (0, l.jsx)(w, { forwardRef: t, ...e }));
            var D = i(19934),
                F = i(70396),
                z = i.n(F);
            let H = (0, a.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: a } = (0, y.A)();
                    return (0, l.jsx)(D.W1, {
                        isMobile: !0,
                        className: (0, r.$)(z().root, z().important),
                        label: t,
                        ariaLabel: a({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, l.jsx)(b.V, { artist: e }, e.id)),
                    });
                }),
                Y = (0, a.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: r } = e,
                        [a, o] = (0, s.useState)(!1),
                        {
                            settings: { isMobile: d },
                        } = (0, u.g)(),
                        m = (0, c.c)(() => {
                            let e = r.current;
                            e && o(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        p = (0, n.L)(() =>
                            (0, E.A)(() => {
                                m();
                            }, 100),
                        );
                    if (
                        ((0, s.useEffect)(
                            () => (
                                window.addEventListener('resize', p),
                                m(),
                                () => {
                                    window.removeEventListener('resize', p);
                                }
                            ),
                            [p, m],
                        ),
                        (0, s.useEffect)(() => {
                            m();
                        }, [t, m]),
                        0 !== t.length)
                    )
                        return (a || d) && (!d || 1 !== t.length) ? (d ? (0, l.jsx)(H, { artists: t, label: i }) : (0, l.jsx)(M, { artists: t, label: i })) : i;
                }),
                B = (0, a.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: a,
                            linkClassName: m,
                            captionClassName: _,
                            captionSize: v,
                            variant: g = 'breakAll',
                            spoilerComponent: x,
                            ...y
                        } = e,
                        C = ((e) => {
                            var t, i, l;
                            let { separator: r, visibleArtistsCount: a, withLink: n, withComposer: o, artistIdWithoutLink: d, withContextMenu: m } = e,
                                _ = null != (t = e.artists) ? t : [],
                                h = null == (i = e.withAllArtistsTitle) || i,
                                v = null == (l = e.withCustomTooltip) || l,
                                g = (0, s.useRef)(null),
                                [x, y] = (0, s.useState)(!1),
                                {
                                    settings: { isMobile: C },
                                } = (0, u.g)(),
                                k = ((!C || 1 === _.length) && m) || !m,
                                f = ((e, t) => {
                                    var i, l, r;
                                    let a = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        s = null == (l = null == t ? void 0 : t.withLink) || l,
                                        n = null != (r = null == t ? void 0 : t.separator) ? r : ', ',
                                        o = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(n),
                                        { visibleArtists: d, hiddenArtistsCount: c } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: l } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => l || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: a, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: d.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: l, separator: r, isFirst: a } = t;
                                                return {
                                                    primary: p(e, { withLink: l, separator: a ? void 0 : r }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = r ? e.separator : '';
                                                        return p(e, { withLink: l, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: s && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: n, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: o,
                                        hiddenArtistsCount: c,
                                    };
                                })(_, { separator: r, visibleArtistsCount: x ? void 0 : a, withComposer: o, withLink: !!k && n, artistIdWithoutLink: d }),
                                A = h ? f.allArtistsTitle : '',
                                P = (0, c.c)((e) => {
                                    (y(!0), e.preventDefault());
                                });
                            return {
                                artists: _,
                                groups: f.groups,
                                hiddenArtistsCount: f.hiddenArtistsCount,
                                allArtistsTitle: A,
                                withCustomTooltip: v,
                                withContextMenu: m,
                                labelRef: g,
                                handleOnSpoilerClick: P,
                                isTooltipEnabled: !!A && v && !m && !C,
                                title: !A || v || m ? void 0 : A,
                            };
                        })(y),
                        k = (0, n.L)(() =>
                            C.hiddenArtistsCount <= 0
                                ? null
                                : (0, s.isValidElement)(x)
                                  ? x
                                  : (0, l.jsx)(T, { spoilerClassName: a, spoilerArtistsCount: C.hiddenArtistsCount, handleOnSpoilerClick: C.handleOnSpoilerClick }),
                        ),
                        f = (0, l.jsx)(o.m_, {
                            referenceRef: C.labelRef,
                            enabled: C.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: C.allArtistsTitle,
                            hoverSettings: d.V,
                            children: (0, l.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, r.$)(h().root, h()['root_variant_'.concat(g)], { [h().root_clamp]: i && i > 0, [h().ellipsis]: !i }, t),
                                title: C.title,
                                children: [
                                    C.groups.map((e) =>
                                        (0, l.jsx)(
                                            L,
                                            {
                                                group: e,
                                                linkClassName: m,
                                                captionClassName: _,
                                                captionSize: v,
                                                allArtistsTitle: C.allArtistsTitle,
                                                withCustomTooltip: C.withCustomTooltip,
                                                hoverSettings: d.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    k,
                                ],
                            }),
                        });
                    return C.withContextMenu ? (0, l.jsx)(Y, { labelRef: C.labelRef, artists: C.artists, label: f }) : f;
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
            i.d(t, { A: () => m });
            var l = i(88800),
                r = i(96706),
                a = i(53548),
                s = i(50987),
                n = i(29595),
                o = i(74965),
                d = i(72288),
                c = i(66943),
                u = i(6322);
            let m = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: m } = (0, s.A)(),
                    [p, _] = (0, a.useState)(!1);
                return (0, a.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, l.jsx)(c.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                    if (p) return;
                    let a = { ...(0, r.HO)(e), url: e.url, isPinned: !e.isPinned };
                    _(!0);
                    let s = await e.togglePin();
                    (_(!1),
                        s
                            ? i((0, l.jsx)(u.l, { playlist: a }), { containerId: n.u.INFO })
                            : i((0, l.jsx)(c.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: n.u.ERROR }));
                }, [t.isAuthorized, p, e, i, m]);
            };
        },
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => l });
            let l = { delay: { open: 1e3, close: 0 } };
        },
        25354: (e, t, i) => {
            'use strict';
            i.d(t, { El: () => n, I7: () => o, K$: () => s, cM: () => c, fZ: () => r, tA: () => a, vX: () => l, xi: () => d });
            let l = 16,
                r = 16,
                a = 315,
                s = 170,
                n = 270,
                o = 7,
                d = 30,
                c = 30;
        },
        29242: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => G }));
            var l = i(88800),
                r = i(53548),
                a = i(58390),
                s = i(65724),
                n = i(84961),
                o = i(50987),
                d = i(7356),
                c = i(65338),
                u = i(17392),
                m = i(29504),
                p = i(99279),
                _ = i(69630),
                h = i(41911),
                v = i(98427),
                g = i(46422),
                x = i(44230),
                y = i(37670),
                C = i(34961),
                k = i(53892),
                f = i(72288),
                A = i(54320),
                P = i(86790),
                N = i(60266),
                L = i(93317),
                S = i(37770),
                j = i(79418),
                T = i(25354),
                E = i(30144),
                R = i(324),
                b = i(46511),
                I = i(13012),
                O = i(57297),
                w = i(2218),
                M = i(77863),
                D = i(45383),
                F = i(40883);
            async function z(e, t) {
                let { locale: i, fullUrl: l, url: r, tld: a, host: s } = t,
                    n = await (0, b.W)(i),
                    o = e.title.fullTitle,
                    d = n({ id: 'metadata.genre-title' }, { genreTitle: o }),
                    c = (0, F.f)({ genreTitle: o, messageFormatter: n }),
                    u = new URL(''.concat('', '/meta/og-image.png'), 'https://'.concat(s)).href;
                return {
                    title: d,
                    description: c,
                    openGraph: (0, O.i)({
                        ogTitle: (0, I.N)(o),
                        ogDescription: c,
                        fullUrl: null != l ? l : '',
                        locale: i,
                        siteName: n({ id: 'metadata.yandex-music' }),
                        ogImage: u,
                    }),
                    twitter: (0, w.H)({ cardType: M.W.APP, title: d, url: null != r ? r : '', appName: n({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, R.X)({
                        additional: { tld: a, url: null != r ? r : '', fullUrl: null != l ? l : '', host: s },
                        appName: n({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, D.S)('/genre/:metatagId/playlists', t.tld, { params: { metatagId: e.id } }),
                };
            }
            var H = i(68495),
                Y = i(82565),
                B = i.n(Y);
            let U = (0, n.PA)((e) => {
                let { metatagId: t, preloadedMeta: i } = e,
                    { playlistsSubpage: n } = (0, C.s)(k.n.GENRE),
                    {
                        settings: { isMobile: R },
                    } = (0, f.g)(),
                    { formatMessage: b } = (0, o.A)(),
                    { contentScrollRef: I, setContentScrollRef: O } = (0, x.g)(),
                    w = (0, g.W)(),
                    M = (0, r.useCallback)(
                        (e) => {
                            t && n.getData({ metatagId: t, page: e, pageSize: T.cM });
                        },
                        [n, t],
                    );
                ((0, A.X)(n.pagesLoader, M),
                    (0, r.useEffect)(
                        () => () => {
                            n.reset();
                        },
                        [n],
                    ),
                    n.isNotFound && (0, a.notFound)(),
                    (0, y.J)(n.isResolved),
                    ((e) => {
                        let { fullscreenVideoPlayer: t } = (0, f.g)(),
                            i = null == e ? void 0 : e.fullTitle,
                            l = null == e ? void 0 : e.isResolved,
                            a = null == e ? void 0 : e.pagesLoader.isInitialRequestRejected,
                            s = (0, r.useCallback)(
                                (t) =>
                                    a
                                        ? {}
                                        : e && l && i
                                          ? z(
                                                ((e) => {
                                                    var t, i, l;
                                                    return {
                                                        id: '',
                                                        title: { title: '', fullTitle: e.fullTitle || '' },
                                                        playlists: e.items.map(H.J),
                                                        pager: {
                                                            page: (null == (t = e.pagesLoader.pager) ? void 0 : t.page) || 0,
                                                            perPage: (null == (i = e.pagesLoader.pager) ? void 0 : i.perPage) || 0,
                                                            total: (null == (l = e.pagesLoader.pager) ? void 0 : l.total) || 0,
                                                        },
                                                    };
                                                })(e),
                                                t,
                                            )
                                          : void 0,
                                [e, i, l, a],
                            );
                        (0, E.C)(t.modal.isOpened ? null : s);
                    })(n));
                let D = (0, r.useMemo)(() => ({ Footer: () => (0, l.jsx)(N.A, { children: (0, l.jsx)(P.w, { className: B().footer }) }) }), []);
                if ((t && n.isNeededToLoad && (0, r.use)(n.getData({ preloadedMeta: i, metatagId: t, page: 0, pageSize: T.cM })), n.isSomethingWrong))
                    return (0, l.jsx)(p.SomethingWentWrong, {});
                let F = n.isShimmerVisible ? 20 : n.totalCount;
                return (0, l.jsx)(c.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: d.AppScreen.GenrePlaylists,
                    pageIdForFrom: v.b.GENRE_PLAYLISTS,
                    children: (0, l.jsx)(_.h, {
                        scrollElement: I,
                        outerTitle: n.fullTitle,
                        children: (0, l.jsxs)('div', {
                            className: B().root,
                            'data-test-id': u.Xk.genre.GENRE_PLAYLISTS_PAGE,
                            children: [
                                (0, l.jsx)(L.Y, {
                                    variant: L.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: w.canBack,
                                    children: (0, l.jsx)(m.DZ, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: n.fullTitle }),
                                }),
                                (0, l.jsx)(j.$, {
                                    className: (0, s.$)(B().scrollContainer, B().important),
                                    customComponents: D,
                                    itemContentCallback: (e) => {
                                        let t = n.items[e],
                                            i = b({ id: 'loading-messages.entity-is-loading' }, { entityName: b({ id: 'entity-names.playlist' }) });
                                        return t ? (0, l.jsx)(h.B, { playlist: t, contentLinesCount: 3 }, t.key) : (0, l.jsx)(S.V, { 'aria-label': i });
                                    },
                                    totalCount: F,
                                    initialItemCount: F,
                                    onGetDataByPage: M,
                                    pageSize: T.cM,
                                    totalRequests: n.requestsCount,
                                    listClassName: B().content,
                                    itemClassName: B().item,
                                    handleRef: O,
                                    context: { listAriaLabel: b({ id: 'mixes.playlists-list' }, { genreName: n.fullTitle || '' }) },
                                    isMobileLayout: R,
                                    useWindowScroll: R,
                                }),
                            ],
                        }),
                    }),
                });
            });
            var V = i(19994),
                K = i(1698);
            let W = () => {
                    let e = (0, g.W)(),
                        { formatMessage: t } = (0, o.A)(),
                        i = t({ id: 'loading-messages.entity-is-loading' }, { entityName: t({ id: 'entity-names.playlist' }) });
                    return (0, l.jsx)(_.h, {
                        scrollElement: null,
                        children: (0, l.jsxs)('div', {
                            className: B().root,
                            children: [
                                (0, l.jsx)(L.Y, {
                                    variant: L.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: e.canBack,
                                    children: (0, l.jsx)(V.W, { className: B().shimmerTitle, radius: 'l' }),
                                }),
                                (0, l.jsx)('div', {
                                    className: (0, s.$)(B().scrollContainer, B().important, B().shimmerScrollContainer),
                                    children: (0, l.jsx)('div', {
                                        className: B().content,
                                        children: (0, l.jsx)(K.e, { isActive: !0, itemClassName: B().item, 'aria-label': i, count: 20 }),
                                    }),
                                }),
                            ],
                        }),
                    });
                },
                G = () => {
                    let e = (0, a.useSearchParams)().get('metatagId');
                    return (e || (0, a.notFound)(), (0, l.jsx)(r.Suspense, { fallback: (0, l.jsx)(W, {}), children: (0, l.jsx)(U, { metatagId: e }) }));
                };
        },
        30832: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => s });
            var l = i(88800),
                r = i(15077),
                a = i(42729);
            let s = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, l.jsx)(a.O, {
                    entityVariant: r.c.PLAYLIST,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    closeToast: i,
                    coverUri: t.coverUri,
                });
            };
        },
        34247: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 29242));
        },
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => r });
            var l = i(67174);
            let r = (e) => (0, l.u)('/artist/:artistId', { params: { artistId: e } });
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => y });
            var l = i(88800),
                r = i(65724),
                a = i(84961),
                s = i(53548),
                n = i(7356),
                o = i(67618),
                d = i(17392),
                c = i(29993),
                u = i(90688),
                m = i(19934),
                p = i(7555),
                _ = i(29504),
                h = i(78940),
                v = i(72288),
                g = i(80932),
                x = i.n(g);
            let y = (0, a.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: a } = (0, v.g)(),
                    g = (0, h.Z)(t.url),
                    C = (0, o.S)(),
                    k = (0, s.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, l.jsx)(y, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    f = (0, c.c)((e) => {
                        (a.isOpened && a.close(), C({ to: n.AppScreen.ArtistScreen }), g(e));
                    });
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsxs)(m.Dr, {
                            className: (0, r.$)(x().root, i),
                            onClick: f,
                            'data-test-id': d.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, l.jsx)(p.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, l.jsx)(u._V, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, l.jsx)(_.HL, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        k,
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
            var l = i(88800),
                r = i(65724),
                a = i(84961),
                s = i(53548),
                n = i(50987),
                o = i(7356),
                d = i(45149),
                c = i(67618),
                u = i(4638),
                m = i(17392),
                p = i(18593),
                _ = i(29993),
                h = i(79070),
                v = i(29832),
                g = i(52300),
                x = i(7555),
                y = i(29504),
                C = i(13946),
                k = i(85902),
                f = i(24460),
                A = i(5407),
                P = i(57934),
                N = i(84384),
                L = i(4795),
                S = i(78940),
                j = i(55693),
                T = i(39079),
                E = i(72288),
                R = i(86298),
                b = i(81877),
                I = i(49738),
                O = i(91292),
                w = i(56862),
                M = i(16704),
                D = i(56446),
                F = i(36207),
                z = i(47513),
                H = i(19934),
                Y = i(48749),
                B = i(22505),
                U = i(9618),
                V = i(95210),
                K = i(46936),
                W = i(97956),
                G = i(93091),
                X = i(27817),
                $ = i(15425);
            let q = (0, a.PA)((e) => {
                var t;
                let { playlist: i, onOpenChange: r, open: a, ...s } = e,
                    { shouldShowBuySubscriptionModal: d, showBuySubscriptionModal: c } = (0, U.q)(),
                    {
                        experiments: u,
                        settings: { isMobile: p },
                        trailer: h,
                        user: v,
                    } = (0, E.g)(),
                    g = (0, k.K)(i),
                    x = (0, f.A)(i),
                    y = (0, P.F)(),
                    { formatMessage: C } = (0, n.A)(),
                    N = (0, A.P)(),
                    L = u.checkExperiment(W.z.WebEditorsFeatures, 'on'),
                    S = (0, Y.A)({ entityVariant: K.D.PLAYLIST, urlParams: { id: i.uid, kind: i.kind } });
                (0, V.N)(a);
                let j = (0, _.c)(() => {
                    if (d) return void c();
                    N() || (h.openPlaylistTrailer(i.id), y(o.DomainObjectType.Playlist, i.id));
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
                                        (activate(), r?.(!1));
                                    },
                                    children: label,
                                    'data-pulsesync-addon-menu-item': '',
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync WebHost: END playlist context and native addon menu item rendering
                return (0, l.jsxs)(H.W1, {
                    title: i.title,
                    onOpenChange: r,
                    open: a,
                    offsetOptions: 10,
                    isMobile: p,
                    ariaLabel: C({ id: 'interface-actions.context-menu' }),
                    containerDataTestId: m.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                    ...s,
                    // for PulseSync WebHost: BEGIN inject native addon items into the playlist context menu
                    children: pulseSyncInjectPlaylistMenuItems([
                        L && (0, l.jsx)(B.d, { entityVariant: K.D.PLAYLIST, adminUrl: i.isFavouritePlaylist ? void 0 : S }),
                        !p && (0, l.jsx)(X.L, { onClick: x, isPinned: i.isPinned }),
                        !i.isFavouritePlaylist && (0, l.jsx)(G.T, { onClick: g, isLiked: i.isLiked, disabled: !v.isAuthorized }),
                        // for PulseSync: BEGIN download-to-file action in the playlist context menu
                        (i.tracksCount ?? 1) > 0 &&
                            (0, l.jsx)(H.Dr, {
                                onClick: i.downloadToFile,
                                icon: (0, l.jsx)(pulseSyncPlaylistDownloadIcons.I, { variant: 'download', size: 'xxs' }),
                                children: 'Скачать в файл',
                            }),
                        // for PulseSync: END download-to-file action in the playlist context menu
                        (null == (t = i.trailer) ? void 0 : t.isAvailable) && (0, l.jsx)($.N, { onClick: j, disabled: !i.isAvailable }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the playlist context menu
                });
            });
            var J = i(17657),
                Z = i.n(J);
            let Q = (0, a.PA)((e) => {
                let { className: t, playlist: i, children: a, contentLinesCount: H, customDescription: Y, onCoverMouseDown: B } = e,
                    U = (0, d.D)(),
                    {
                        trailer: V,
                        user: K,
                        paywall: { modal: W },
                    } = (0, E.g)(),
                    { from: G, utmLink: X } = (0, N.f)({ contextId: i.uuid, contextType: p.K.Playlist }),
                    { formatMessage: $ } = (0, n.A)(),
                    { sendLikeSearchFeedback: J, sendNavigateSearchFeedback: Q, sendPlaySearchFeedback: ee } = (0, j.z)(),
                    [et, ei] = (0, s.useState)(!1),
                    [el, er] = (0, s.useState)(!1),
                    [ea, es] = (0, s.useState)(!1),
                    en = (0, z.r)(i),
                    eo = (0, k.K)(i),
                    ed = (0, f.A)(i),
                    ec = (0, c.S)(),
                    eu = (0, u.g)(),
                    em = (0, S.Z)(i.url),
                    ep = (0, P.F)(),
                    e_ = (0, A.P)(),
                    eh = (0, _.c)((e) => {
                        if ((e.stopPropagation(), e_())) return void e.preventDefault();
                        (V.setUtmLink(X), V.openPlaylistTrailer(i.id), ep(o.DomainObjectType.Playlist, i.id));
                    }),
                    [ev, eg] = (0, s.useState)(!1),
                    { isPlaying: ex, togglePlay: ey } = (0, T.D)({
                        playContextParams: { contextData: { type: p.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: G, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eC = (0, _.c)(() => {
                        (ec({ to: o.AppScreen.PlaylistScreen }), null == Q || Q());
                    }),
                    ek = (0, _.c)((e) => {
                        (eC(), em(e));
                    }),
                    ef = (0, L.N)(),
                    eA = (0, _.c)(() => {
                        if (!e_()) {
                            if (ef) return void W.open();
                            (et || ex || (ei(!0), null == ee || ee()), ey(), ex || eu());
                        }
                    }),
                    eP = (0, _.c)(() => {
                        (el || i.isLiked || (er(!0), null == J || J()), eo());
                    }),
                    eN = (0, _.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eL = (0, _.c)((e) => {
                        (es(e), eg(e));
                    }),
                    eS = (0, s.useMemo)(() => {
                        var e;
                        return Y
                            ? (0, l.jsx)(y.HL, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: Y }, i.getKey('description'))
                            : (null == (e = i.artists) ? void 0 : e.length)
                              ? (0, l.jsx)(
                                    C.i,
                                    { className: Z().artists, artists: i.artists, lineClamp: 1, linkClassName: Z().artistLink, captionSize: 's' },
                                    i.getKey('description'),
                                )
                              : void 0;
                    }, [Y, i]),
                    ej = (0, h.L)(() => {
                        if (!i.isFavouritePlaylist)
                            return (0, l.jsx)(
                                I.c,
                                {
                                    className: (0, r.$)(Z().likeButton, Z().control),
                                    isLiked: i.isLiked,
                                    onClick: eP,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !K.isAuthorized,
                                },
                                i.getKey('LikeButton'),
                            );
                    }),
                    eT = (0, s.useMemo)(() => {
                        var e;
                        if (null == i || null == (e = i.trailer) ? void 0 : e.isAvailable)
                            return (0, l.jsx)(
                                F.n,
                                {
                                    children: (0, l.jsx)(
                                        D.k,
                                        { className: (0, r.$)(Z().trailerButton, Z().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eh },
                                        i.getKey('TrailerButton'),
                                    ),
                                },
                                i.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [eh, i]),
                    eE = (0, s.useMemo)(
                        () => (0, l.jsx)(w.O, { onClick: ed, isPinned: i.isPinned, className: (0, r.$)(Z().pinButton, Z().control), withRipple: !1 }, i.getKey('PinButton')),
                        [ed, i],
                    ),
                    eR = (0, s.useMemo)(
                        () =>
                            (0, l.jsx)(x.t, {
                                className: Z().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.playlist.PLAYLIST_CARD,
                                children: (0, l.jsxs)('div', {
                                    className: Z().coverBlock,
                                    onClick: ek,
                                    onMouseDown: B,
                                    children: [
                                        (0, l.jsx)(b.B, {
                                            className: Z().image,
                                            src: i.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: en,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, l.jsx)(v.hg, {
                                            isVisible: ea || ev,
                                            className: Z().controls,
                                            playControl: (0, l.jsx)(
                                                M.D,
                                                {
                                                    className: (0, r.$)(Z().playButton, Z().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: eA,
                                                    isPlaying: ex,
                                                    disabled: !i.isAvailable,
                                                },
                                                i.getKey('PlayButton'),
                                            ),
                                            likeControl: ej,
                                            menuControl: (0, l.jsx)(
                                                q,
                                                {
                                                    playlist: i,
                                                    onOpenChange: eL,
                                                    open: ea,
                                                    onClick: eN,
                                                    className: (0, r.$)(Z().menuButton, Z().control),
                                                    icon: (0, l.jsx)(g.I, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': m.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                i.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eE,
                                            trailerControl: eT,
                                        }),
                                    ],
                                }),
                            }),
                        [ek, B, i, en, ea, ev, eA, ex, ej, eL, eN, eE, eT],
                    ),
                    eb = !!i.actualLikesCount && !i.isLikesCountHidden;
                return (0, l.jsxs)(v.MN, {
                    ref: U,
                    'aria-label': en,
                    className: (0, r.$)(Z().root, t),
                    title: (0, l.jsx)(y.HL, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': m.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, l.jsx)(O.N, { className: Z().titleLink, href: i.url, tabIndex: -1, onClick: eC, children: i.title }),
                    }),
                    srTitle: (0, l.jsx)(O.N, { className: Z().srTitleLink, href: i.url, onClick: eC, children: i.title }),
                    contentLinesCount: H,
                    view: eR,
                    description: eS,
                    'data-test-id': m.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        eb &&
                            (0, l.jsx)(R.x, {
                                ariaLabel: $({ id: 'entity-names.likes-counter' }, { counter: i.actualLikesCount }),
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                handleLikeClick: eo,
                            }),
                        a,
                    ],
                });
            });
        },
        47513: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => a });
            var l = i(53548),
                r = i(50987);
            let a = (e) => {
                let { formatMessage: t } = (0, r.A)();
                return (0, l.useMemo)(() => {
                    let i = '';
                    e.isLiked && !e.actualLikesCount
                        ? (i = t({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (i =
                              e.actualLikesCount > 0
                                  ? t({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : t({ id: 'entity-names.likes-counter-empty' }));
                    let l = t({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(l, ' ').concat(i);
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
            i.d(t, { X: () => c });
            var l = i(88800),
                r = i(53548),
                a = i(29993),
                s = i(9492),
                n = i(29595),
                o = i(74965),
                d = i(74773);
            let c = (e, t) => {
                let { notify: i, dismiss: c } = (0, o.l)(),
                    u = (0, r.useRef)(void 0),
                    m = (0, a.c)(() => {
                        var i;
                        (c({ notificationId: u.current }), (u.current = 0));
                        let l = [...(null != (i = e.lastRejectedPagesList) ? i : [])].reverse().filter((t) => {
                            var i;
                            return (null == (i = e.pageStates) ? void 0 : i[t]) === d.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            l.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, r.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !u.current && (u.current = i((0, l.jsx)(s.L, { reloadBlocks: m }), { containerId: n.u.ERROR, autoClose: !1 }));
                }, [c, m, i, e.rejectedPagesCount]);
            };
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => s });
            var l = i(88800);
            i(30282);
            var r = i(11006),
                a = i.n(r);
            let s = (e) => {
                let { children: t } = e;
                return (0, l.jsx)('footer', { className: a().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => r });
            var l = i(97956);
            let r = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: r, userRegion: a } = e;
                return 'ru' === a && t(l.z.WebNextFooterDisclaimer, 'on') ? i() : r();
            };
        },
        68495: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => r });
            var l = i(27169);
            let r = (e) => {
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
                          cover: { uri: e.coverUri || '', type: l.Q.PIC, prefix: '', custom: !1 },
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
                          cover: { uri: '', type: l.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          tags: [],
                          likesCount: 0,
                          generatedPlaylistType: '',
                          trailer: { available: !0 },
                      };
            };
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => v });
            var l = i(88800),
                r = i(65724),
                a = i(61013),
                s = i(53548);
            let n = (e) => {
                    let { style: t, forwardRef: i, context: r, ...a } = e,
                        s = (null == r ? void 0 : r.listAriaLabel) || void 0,
                        n = (null == r ? void 0 : r.listRole) || 'region';
                    return (0, l.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: n, 'aria-label': s, style: { ...t }, ref: i, ...a });
                },
                o = (0, s.forwardRef)((e, t) => (0, l.jsx)(n, { forwardRef: t, ...e }));
            var d = i(16434),
                c = i.n(d);
            let u = (e) => {
                    let { style: t, forwardRef: i, withFooter: a, withHeader: s, withForceScroll: n, ...o } = e;
                    return (0, l.jsx)('div', {
                        className: (0, r.$)(c().scroller, { [c().scroller_withFooter]: a, [c().scroller_withHeader]: s, [c().scroller_withForceScroll]: n }),
                        style: { ...t },
                        ref: i,
                        ...o,
                        tabIndex: -1,
                    });
                },
                m = (0, s.forwardRef)((e, t) => (0, l.jsx)(u, { forwardRef: t, ...e }));
            var p = i(55482),
                _ = i(75151);
            let h = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: r,
                            debounceDurationInMs: a = 100,
                            totalCount: n = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: d,
                            virtuosoRef: c,
                            ...u
                        } = e,
                        [m, h] = (0, s.useState)(null),
                        v = (0, s.useMemo)(
                            () =>
                                (0, p.A)((e) => {
                                    if ((null == r || r(e), o.length > 0 && h(e), t && i)) {
                                        let l = Math.floor(e.endIndex / t) + 1,
                                            r = Math.floor(e.startIndex / t);
                                        for (let e = r; e < l; e++) i(e);
                                    }
                                }, a),
                            [a, r, t, i, o],
                        );
                    (0, s.useEffect)(() => {
                        o.length > 0 && m && v(m);
                    }, o);
                    let g = (0, s.useMemo)(() => {
                        if (d)
                            return (0, p.A)((e) => {
                                d(e);
                            }, a);
                    }, [d, a]);
                    return (0, l.jsx)(_.sN, { ref: c, rangeChanged: v, totalCount: n, endReached: g, ...u });
                },
                v = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: n,
                            onGetDataByRange: d,
                            itemClassName: u,
                            itemContentCallback: p,
                            listClassName: _,
                            overscan: v = 700,
                            pageSize: g = 20,
                            totalCount: x,
                            totalRequests: y,
                            debounceDurationInMs: C,
                            initialItemCount: k,
                            minInitialItemCount: f = 20,
                            handleRef: A,
                            alwaysShowScrollbar: P = !1,
                            testId: N,
                            isMobileLayout: L = !1,
                            shouldTriggerRangeChangedOn: S,
                            ...j
                        } = e,
                        [T, E] = (0, s.useState)(!1),
                        R = (0, s.useMemo)(
                            () =>
                                (0, a.A)((e) => {
                                    E(e);
                                }, 100),
                            [],
                        ),
                        b = (0, s.useMemo)(() => {
                            var e, t;
                            return L
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == i ? void 0 : i.List) ? e : o,
                                      Item: null == i ? void 0 : i.Item,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == i ? void 0 : i.List) ? t : o,
                                      Item: null == i ? void 0 : i.Item,
                                      Header: null == i ? void 0 : i.Header,
                                      Footer: null == i ? void 0 : i.Footer,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  };
                        }, [i, y, L]),
                        I = k ? Math.min(k, f) : void 0;
                    return (0, l.jsxs)('div', {
                        className: (0, r.$)(c().root, { [c().root_scrolling]: T || P, [c().root_notScrolling]: !T && !P }, t),
                        'data-test-id': N,
                        children: [
                            L && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, l.jsx)(h, {
                                overscan: v,
                                components: b,
                                listClassName: _,
                                itemClassName: u,
                                isScrolling: R,
                                itemContent: p,
                                scrollerRef: A,
                                totalCount: x,
                                pageSize: g,
                                onPageHandler: n,
                                onRangeHandler: d,
                                debounceDurationInMs: C,
                                initialItemCount: I,
                                shouldTriggerRangeChangedOn: S,
                                ...j,
                            }),
                            L && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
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
        84218: (e) => {
            e.exports = { icon: 'CardLikes_icon__l95lW', root: 'CardLikes_root__g8ala' };
        },
        85902: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => p });
            var l = i(88800),
                r = i(96706),
                a = i(53548),
                s = i(50987),
                n = i(79390),
                o = i(29595),
                d = i(74965),
                c = i(72288),
                u = i(66943),
                m = i(30832);
            let p = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, d.l)(),
                    [p, _] = (0, a.useState)(!1),
                    { formatMessage: h } = (0, s.A)();
                return (0, a.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, l.jsx)(u.h, { error: h({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (p) return;
                    let a = { ...(0, r.HO)(e), url: e.url, isLiked: !e.isLiked };
                    _(!0);
                    let s = await e.toggleLike();
                    (_(!1),
                        s === n.f.OK
                            ? i((0, l.jsx)(m.T, { playlist: a }), { containerId: o.u.INFO })
                            : i((0, l.jsx)(u.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t.isAuthorized, p, e, h, i]);
            };
        },
        86298: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => m });
            var l = i(88800),
                r = i(65724),
                a = i(50987),
                s = i(17392),
                n = i(96817),
                o = i(52300),
                d = i(29504),
                c = i(84218),
                u = i.n(c);
            let m = (e) => {
                let { className: t, isLiked: i, likesCount: c, handleLikeClick: m, ariaLabel: p } = e,
                    { formatNumber: _ } = (0, a.A)();
                return (0, l.jsx)(n.$, {
                    className: (0, r.$)(u().root, t),
                    onClick: m,
                    variant: 'text',
                    withRipple: !1,
                    icon: (0, l.jsx)(o.I, { variant: i ? 'likedVariant' : 'likeVariant', size: 'xxs', className: u().icon }),
                    'aria-label': p,
                    'data-test-id': s.S7.CARD_LIKES,
                    children: (0, l.jsx)(d.HL, { variant: 'div', size: 's', type: 'entity', weight: 'medium', children: _(c) }),
                });
            };
        },
        86790: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => N });
            var l = i(88800),
                r = i(65724),
                a = i(84961),
                s = i(50987),
                n = i(30282),
                o = i(94144),
                d = (function (e) {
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
            let c = (e, t, i) => {
                    switch (e) {
                        case d.YANDEX:
                            if ('ru' === t) return 'https://ya.ru';
                            return;
                        case d.YANDEX_PROJECTS:
                            return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                        case d.COPYRIGHT_HOLDER:
                            return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                        case d.AGREEMENT:
                            return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                        case d.RECOMMENDATION_RULES:
                            return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                        case d.HELP:
                            return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                        case d.PRIVACY_POLICY:
                            return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    }
                },
                u = (e) => {
                    let { formatMessage: t, language: i, tld: l, year: r } = e;
                    return {
                        year: r,
                        yandexMusic: { id: d.YANDEX, title: t({ id: 'footer.yandex-music' }), url: c(d.YANDEX, l, i) },
                        yandexProjects: { id: d.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: c(d.YANDEX_PROJECTS, l, i) },
                    };
                };
            var m = i(62293),
                p = i(99839);
            let _ = (e) => e(new Date(), (0, p.m)());
            var h = i(51611),
                v = i(72288),
                g = i(11006),
                x = i.n(g),
                y = i(17392),
                C = i(29504),
                k = i(91292);
            let f = (e) => {
                    let { className: t, data: i } = e;
                    return (0, l.jsxs)('div', {
                        className: (0, r.$)(x().copyrights, t),
                        'data-test-id': y.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, l.jsxs)(C.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: x().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, l.jsx)(k.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, r.$)(x().copyrightLink, x().yandexMusicLink),
                                        'data-test-id': y.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, l.jsx)(C.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, l.jsx)(k.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: x().copyrightLink,
                                'data-test-id': y.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                A = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, l.jsxs)('div', {
                        className: x().links,
                        children: [
                            (0, l.jsx)('ol', {
                                className: x().list,
                                'data-test-id': y.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: r } = e;
                                    return (0, l.jsx)(
                                        'li',
                                        {
                                            className: x().item,
                                            children: (0, l.jsx)(k.N, { target: '_blank', href: r, className: x().link, 'data-test-id': y.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, l.jsx)(C.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: x().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': y.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                P = (e) => {
                    let { className: t, data: i } = e;
                    return (0, l.jsxs)('footer', {
                        className: (0, r.$)(x().root, x().important, t),
                        'data-test-id': y.S7.FOOTER,
                        children: [(0, l.jsx)(A, { links: i.links, disclaimer: i.disclaimer }), (0, l.jsx)(f, { data: i.copyrights })],
                    });
                };
            (0, a.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, v.g)(),
                    { formatDate: r, formatMessage: a } = (0, s.A)(),
                    { language: n } = (0, h.h)(),
                    o = u({ formatMessage: a, language: n, tld: i.tld, year: _(r) });
                return (0, l.jsx)(f, { className: t, data: o });
            });
            let N = (0, a.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: a, location: p, user: g } = (0, v.g)(),
                    { formatDate: y, formatMessage: C } = (0, s.A)(),
                    { isEnabled: k } = null != (t = (0, o.P)()) ? t : {},
                    { language: f } = (0, h.h)(),
                    A = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: l, language: r, tld: a, userRegion: s, year: n } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: l, language: r, userRegion: a } = e,
                                    s = { id: d.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: c(d.COPYRIGHT_HOLDER, l, r) },
                                    n = { id: d.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: c(d.PRIVACY_POLICY, l, r) },
                                    o = { id: d.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: c(d.AGREEMENT, l, r) },
                                    u = { id: d.RECOMMENDATION_RULES, title: t({ id: 'footer.links-recommendation-rules' }), url: c(d.RECOMMENDATION_RULES, l, r) },
                                    m = { id: d.HELP, title: t({ id: 'footer.links-help' }), url: c(d.HELP, l, r) },
                                    p = [s, o, u];
                                return (i && 'ru' === a && p.push(n), p.push(m), p);
                            })({ formatMessage: i, isWebApplication: l, language: r, tld: a, userRegion: s }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: s,
                            }),
                            copyrights: u({ formatMessage: i, language: r, tld: a, year: n }),
                        };
                    })({
                        checkExperiment: (e, t) => a.checkExperiment(e, t),
                        formatMessage: C,
                        isWebApplication: n.$3,
                        tld: p.tld,
                        language: f,
                        userRegion: g.account.data.userSessionRegionIso,
                        year: _(y),
                    });
                return (0, l.jsx)(P, { className: (0, r.$)({ [x().root_withOffsetForDeeplink]: k }, i), data: A });
            });
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => r, P: () => a });
            var l = i(53548);
            let r = (0, l.createContext)(null),
                a = () => (0, l.useContext)(r);
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => l });
            let l = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 2828, 8809, 1713, 4988, 1191, 8546, 3724, 6706, 4771, 4487, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 5151, 9202, 5722, 4732, 9087,
                1598, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 2088, 1352, 763, 2670, 7358,
            ],
            () => e((e.s = 34247)),
        ),
            (_N_E = e.O()));
    },
]);

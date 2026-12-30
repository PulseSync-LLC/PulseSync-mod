(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5160],
    {
        108: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => r });
            var a = i(50987),
                n = i(64485);
            let r = (e, t) => {
                let { formatMessage: i } = (0, a.A)();
                if (e)
                    switch (t) {
                        case n._.AUDIOBOOK:
                            return i({ id: 'non-music.shelf-unsubscribe' });
                        case n._.FAIRY_TALE:
                            return i({ id: 'interface-actions.do-not-like' });
                        default:
                            return i({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case n._.AUDIOBOOK:
                        return i({ id: 'non-music.shelf-subscribe' });
                    case n._.FAIRY_TALE:
                        return i({ id: 'interface-actions.like' });
                    default:
                        return i({ id: 'interface-actions.subscribe' });
                }
            };
        },
        202: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => r });
            var a = i(39499),
                n = i(18755);
            let r = (e) => {
                let { format: t, onSuccess: i, onError: r } = e;
                return {
                    startClipboardWrite: (0, n.c)(() => {
                        let e = () => void 0,
                            n = () => void 0,
                            s = !1,
                            o = new Promise((t, i) => {
                                ((e = t), (n = i));
                            }),
                            l = (async (e) => {
                                try {
                                    (await window.navigator.clipboard.write([e]), null == i || i());
                                } catch (e) {
                                    s || null == r || r(e);
                                }
                            })(new ClipboardItem({ 'text/plain': (async () => new Blob([await o], { type: 'text/plain' }))() }));
                        return {
                            copy: (i) => (e(t(i)), l),
                            cancel: () => {
                                ((s = !0), n(new a.t('Clipboard write cancelled')));
                            },
                        };
                    }),
                };
            };
        },
        1401: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => d });
            var a = i(88800),
                n = i(19696),
                r = i(15077),
                s = i(42729),
                o = i(14307),
                l = i.n(o);
            let d = (e) => {
                let { vibe: t, closeToast: i } = e;
                return (0, a.jsx)(s.O, {
                    className: l().root,
                    closeToast: i,
                    entityVariant: r.c.VIBE,
                    customCover: (0, a.jsx)(n.t, { className: l().icon, variant: 'vibe', size: 'xxs' }),
                    collectionUrl: '/collection',
                    isLiked: t.isLiked,
                });
            };
        },
        2147: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => d });
            var a = i(88800),
                n = i(19388),
                r = i(18755),
                s = i(25555),
                o = i(72288),
                l = i(1401);
            let d = function (e) {
                let { showNotificationOnMobile: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    { user: i, paywall: d } = (0, o.g)(),
                    c = (0, s.I)({
                        action: async () => (await (null == e ? void 0 : e.toggleLike())) === n.f.OK,
                        notification: (0, a.jsx)(l.T, { vibe: { isLiked: !(null == e ? void 0 : e.isLiked) } }),
                        showNotificationOnMobile: t,
                    });
                return (0, r.c)(async () => {
                    if (e) {
                        if (i.isAuthorized && !i.hasPlus && !e.isLiked) return void d.openModal();
                        await c();
                    }
                });
            };
        },
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => r });
            var a = i(72288),
                n = i(97956);
            let r = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: r },
                    experiments: s,
                } = (0, a.g)();
                return (
                    !(null == r ? void 0 : r.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = s.getExperiment(n.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        5048: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => r });
            var a = i(64485),
                n = i(15077);
            let r = (e) => {
                switch (e) {
                    case a._.PODCAST:
                        return n.c.PODCAST;
                    case a._.AUDIOBOOK:
                        return n.c.AUDIOBOOK;
                    case a._.FAIRY_TALE:
                        return n.c.FAIRY_TALE;
                    default:
                        return n.c.ALBUM;
                }
            };
        },
        7665: (e) => {
            e.exports = { ndaLabel: 'ShareVibeMenuItem_ndaLabel__LZvFN' };
        },
        8655: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => a });
            var a = (function (e) {
                return ((e.Dark = 'dark'), (e.Light = 'light'), e);
            })({});
        },
        12342: (e) => {
            e.exports = {
                root: 'SearchHistoryPage_root__Wbvyf',
                title: 'SearchHistoryPage_title__gnJuo',
                header: 'SearchHistoryPage_header__YdTG5',
                scrollContainer: 'SearchHistoryPage_scrollContainer__ScAez',
                scrollContent: 'SearchHistoryPage_scrollContent__5AXWC',
                content: 'SearchHistoryPage_content__iPgVO',
                desktopItem: 'SearchHistoryPage_desktopItem__Xv9C_',
                items: 'SearchHistoryPage_items___okS8',
                emptyHistory: 'SearchHistoryPage_emptyHistory__gzfUu',
            };
        },
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => V });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(65840),
                l = i(24792),
                d = i(24548),
                c = i(18755),
                u = i(72288),
                m = i(35994);
            let p = (e, t) => {
                let { withLink: i, separator: a } = t,
                    n = i && !e.various ? (0, m.R)(e.id) : null;
                return { artist: e, name: e.name, separator: a, link: n };
            };
            var _ = i(21010),
                v = i.n(_),
                h = i(17392),
                g = i(24767),
                x = i(91292),
                b = i(50987),
                f = i(80822),
                A = i(7600),
                T = i(78940),
                y = i(55693),
                C = i(58217);
            let N = (0, r.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: n, captionSize: r = 'm', allArtistsTitle: s, withCustomTooltip: o, hoverSettings: d } = e,
                        {
                            name: m,
                            link: p,
                            title: _,
                            ariaLabel: v,
                            tooltipText: N,
                            isTooltipEnabled: I,
                            handleNavigate: j,
                        } = ((e) => {
                            var t, i;
                            let { item: a, allArtistsTitle: n, withCustomTooltip: r } = e,
                                { formatMessage: s } = (0, b.A)(),
                                o = ((e, t) => {
                                    let { item: i, allArtistsTitle: a, withCustomTooltip: n } = e,
                                        r = a || i.name;
                                    return {
                                        ...i,
                                        title: n ? void 0 : r,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: r,
                                        isTooltipEnabled: !a && n,
                                    };
                                })({ item: a, allArtistsTitle: n, withCustomTooltip: r }, s),
                                {
                                    track: l,
                                    settings: { isMobile: d },
                                } = (0, u.g)(),
                                m = (0, T.Z)(null != (i = null == (t = o.link) ? void 0 : t.href) ? i : o.artist.url),
                                { sendNavigateSearchFeedback: p } = (0, y.z)(),
                                _ = (0, A.S)(),
                                v = (0, c.c)((e) => {
                                    (d && l.isOpened && l.close(), m(e));
                                }),
                                h = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: a, fullscreenPlayer: n, fullscreenVideoPlayer: r } = (0, u.g)(),
                                        { modal: s } = a;
                                    return (0, C.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), s.isOpened && (a.reset(), s.close()), n.isOpened && n.close());
                                        },
                                        onAfterHandled: () => {
                                            r.modal.isOpened && r.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: o.artist, callback: v }),
                                g = (0, c.c)((e) => {
                                    (_({ to: f.AppScreen.ArtistScreen }), null == p || p(), h(e));
                                });
                            return { ...o, handleNavigate: g };
                        })({ item: t, allArtistsTitle: s, withCustomTooltip: o });
                    return p
                        ? (0, a.jsx)(x.N, {
                              ...p,
                              'aria-label': v,
                              className: i,
                              onClick: j,
                              title: _,
                              'data-test-id': h.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, a.jsx)(l.m, {
                                  enabled: I,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: N,
                                  hoverSettings: d,
                                  children: (0, a.jsx)(g.t, { variant: 'span', type: 'entity', size: r, weight: 'medium', className: n, children: m }),
                              }),
                          })
                        : (0, a.jsx)(l.m, {
                              enabled: I,
                              offsetOptions: 4,
                              placement: 'top',
                              text: N,
                              hoverSettings: d,
                              children: (0, a.jsx)(g.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: r,
                                  weight: 'medium',
                                  className: n,
                                  title: _,
                                  'data-test-id': h.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: m,
                              }),
                          });
                }),
                I = (e) => {
                    let { group: t, linkClassName: i, captionClassName: n, captionSize: r, allArtistsTitle: o, withCustomTooltip: l, hoverSettings: d } = e;
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, a.jsx)(N, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: n,
                                captionSize: r,
                                allArtistsTitle: o,
                                withCustomTooltip: l,
                                hoverSettings: d,
                            }),
                            t.decomposed.map((e) =>
                                (0, a.jsxs)(
                                    s.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, a.jsx)(N, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: n,
                                                captionSize: r,
                                                allArtistsTitle: o,
                                                withCustomTooltip: l,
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
            var j = i(74648),
                k = i(59583);
            let S = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: r } = e;
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        ' ',
                        (0, a.jsx)(k.N, {
                            role: 'button',
                            href: '',
                            className: (0, n.$)(v().spoiler, i),
                            onClick: r,
                            rel: 'nofollow',
                            'data-test-id': h.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, a.jsx)(j.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var E = i(61013),
                L = i(87819),
                O = i(40634),
                P = i(48468),
                R = i.n(P);
            let w = (0, r.PA)((e) => {
                    let { label: t, artists: i, forwardRef: n } = e;
                    return (0, a.jsxs)(l.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, L.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, a.jsx)('div', { ref: n, children: t }),
                            (0, a.jsx)(l.Z, { className: R().tooltipContent, children: i.map((e) => (0, a.jsx)(O.V, { artist: e, className: R().artistItem }, e.id)) }),
                        ],
                    });
                }),
                D = (0, s.forwardRef)((e, t) => (0, a.jsx)(w, { forwardRef: t, ...e }));
            var M = i(42551),
                B = i(70396),
                z = i.n(B);
            let U = (0, r.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: r } = (0, b.A)();
                    return (0, a.jsx)(M.W1, {
                        isMobile: !0,
                        className: (0, n.$)(z().root, z().important),
                        label: t,
                        ariaLabel: r({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, a.jsx)(O.V, { artist: e }, e.id)),
                    });
                }),
                F = (0, r.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: n } = e,
                        [r, l] = (0, s.useState)(!1),
                        {
                            settings: { isMobile: d },
                        } = (0, u.g)(),
                        m = (0, c.c)(() => {
                            let e = n.current;
                            e && l(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        p = (0, o.L)(() =>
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
                        return (r || d) && (!d || 1 !== t.length) ? (d ? (0, a.jsx)(U, { artists: t, label: i }) : (0, a.jsx)(D, { artists: t, label: i })) : i;
                }),
                V = (0, r.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: r,
                            linkClassName: m,
                            captionClassName: _,
                            captionSize: h,
                            variant: g = 'breakAll',
                            spoilerComponent: x,
                            ...b
                        } = e,
                        f = ((e) => {
                            var t, i, a;
                            let { separator: n, visibleArtistsCount: r, withLink: o, withComposer: l, artistIdWithoutLink: d, withContextMenu: m } = e,
                                _ = null != (t = e.artists) ? t : [],
                                v = null == (i = e.withAllArtistsTitle) || i,
                                h = null == (a = e.withCustomTooltip) || a,
                                g = (0, s.useRef)(null),
                                [x, b] = (0, s.useState)(!1),
                                {
                                    settings: { isMobile: f },
                                } = (0, u.g)(),
                                A = ((!f || 1 === _.length) && m) || !m,
                                T = ((e, t) => {
                                    var i, a, n;
                                    let r = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        s = null == (a = null == t ? void 0 : t.withLink) || a,
                                        o = null != (n = null == t ? void 0 : t.separator) ? n : ', ',
                                        l = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(o),
                                        { visibleArtists: d, hiddenArtistsCount: c } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: a } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => a || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: r, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: d.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: a, separator: n, isFirst: r } = t;
                                                return {
                                                    primary: p(e, { withLink: a, separator: r ? void 0 : n }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = n ? e.separator : '';
                                                        return p(e, { withLink: a, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: s && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: o, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: l,
                                        hiddenArtistsCount: c,
                                    };
                                })(_, { separator: n, visibleArtistsCount: x ? void 0 : r, withComposer: l, withLink: !!A && o, artistIdWithoutLink: d }),
                                y = v ? T.allArtistsTitle : '',
                                C = (0, c.c)((e) => {
                                    (b(!0), e.preventDefault());
                                });
                            return {
                                artists: _,
                                groups: T.groups,
                                hiddenArtistsCount: T.hiddenArtistsCount,
                                allArtistsTitle: y,
                                withCustomTooltip: h,
                                withContextMenu: m,
                                labelRef: g,
                                handleOnSpoilerClick: C,
                                isTooltipEnabled: !!y && h && !m && !f,
                                title: !y || h || m ? void 0 : y,
                            };
                        })(b),
                        A = (0, o.L)(() =>
                            f.hiddenArtistsCount <= 0
                                ? null
                                : (0, s.isValidElement)(x)
                                  ? x
                                  : (0, a.jsx)(S, { spoilerClassName: r, spoilerArtistsCount: f.hiddenArtistsCount, handleOnSpoilerClick: f.handleOnSpoilerClick }),
                        ),
                        T = (0, a.jsx)(l.m, {
                            referenceRef: f.labelRef,
                            enabled: f.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: f.allArtistsTitle,
                            hoverSettings: d.V,
                            children: (0, a.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, n.$)(v().root, v()['root_variant_'.concat(g)], { [v().root_clamp]: i && i > 0, [v().ellipsis]: !i }, t),
                                title: f.title,
                                children: [
                                    f.groups.map((e) =>
                                        (0, a.jsx)(
                                            I,
                                            {
                                                group: e,
                                                linkClassName: m,
                                                captionClassName: _,
                                                captionSize: h,
                                                allArtistsTitle: f.allArtistsTitle,
                                                withCustomTooltip: f.withCustomTooltip,
                                                hoverSettings: d.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    A,
                                ],
                            }),
                        });
                    return f.withContextMenu ? (0, a.jsx)(F, { labelRef: f.labelRef, artists: f.artists, label: T }) : T;
                });
        },
        14307: (e) => {
            e.exports = { root: 'NotificationLike_root__DM13k', icon: 'NotificationLike_icon__MLzAr' };
        },
        14329: (e) => {
            e.exports = {
                root: 'NotificationPin_root__DBEub',
                view: 'NotificationPin_view__daGc_',
                image: 'NotificationPin_image__o5F7B',
                multivibeContainer: 'NotificationPin_multivibeContainer__ZbXhn',
                multivibeCover: 'NotificationPin_multivibeCover__n_5EZ',
                multivibeAvatar: 'NotificationPin_multivibeAvatar__4P5gm',
                multivibeControl: 'NotificationPin_multivibeControl__iOOyQ',
            };
        },
        15232: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => N });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(58390),
                d = i(17392),
                c = i(65840),
                u = i(24792),
                m = i(24767),
                p = i(13946),
                _ = i(55693),
                v = i(72288),
                h = i(24548),
                g = i(85587),
                x = i(90224),
                b = i(91292),
                f = i(7608),
                A = i(6667),
                T = i(85463),
                y = i(65462),
                C = i.n(y);
            let N = (0, r.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: i,
                        track: r,
                        albumArtists: y,
                        withExplicitMark: N,
                        withSecondaryColor: I,
                        captionSize: j = 'm',
                        explicitSize: k = 'xxxs',
                        withAllArtistsTitle: S,
                        textClassName: E,
                        artistsClassName: L,
                        ignoreDislikedStyles: O,
                        withCustomTooltip: P = !0,
                        hasLineClamp: R = !0,
                        withSavingQueryParams: w,
                        beforeTitle: D,
                        withArtistLink: M,
                        variant: B,
                        withTrackLink: z,
                        afterTitle: U,
                        withContextMenuArtists: F,
                    } = e,
                    { formatMessage: V } = (0, o.A)(),
                    { sendNavigateSearchFeedback: W } = (0, _.z)(),
                    {
                        settings: { isMobile: K },
                        slam: $,
                    } = (0, v.g)(),
                    H = (0, A.$)({ withCustomTooltip: P }),
                    Y = (0, l.useSearchParams)(),
                    G = (0, f.B)(r, {
                        isMobile: K,
                        isOfflineModeEnabled: $.isOfflineModeEnabled,
                        albumArtists: y,
                        withTrackLink: z,
                        withArtistLink: M,
                        variant: B,
                        withExplicitMark: N,
                        query: w ? Object.fromEntries(Y) : void 0,
                    }),
                    {
                        displayTitle: X,
                        ariaLabel: q,
                        tooltipText: Z,
                        titleAttribute: J,
                        versionTitleAttribute: Q,
                        isTooltipEnabled: ee,
                    } = ((e, t, i, a) => {
                        var n, r;
                        let { canEnableCustomTooltip: s, isMobile: o } = i,
                            l = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, a),
                            d = t.shouldShowRemovedTitle ? l : ''.concat(l, ' ').concat(null != (n = t.version) ? n : ''),
                            c = a({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: l,
                            ariaLabel: ''.concat(c, ' ').concat(null != (r = e.version) ? r : ''),
                            tooltipText: d,
                            isTooltipEnabled: s && !o,
                            titleAttribute: !s && (t.shouldShowRemovedTitle || t.link) ? d : void 0,
                            versionTitleAttribute: s ? void 0 : t.version,
                        };
                    })(r, G, { canEnableCustomTooltip: H, isMobile: K }, V),
                    et = (0, T.O)({ track: r, onNavigate: W, withSavingQueryParams: w, entityType: g.n.TRACK }),
                    ei = (0, s.useCallback)(
                        (e) =>
                            (0, a.jsx)(u.m, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: Z,
                                hoverSettings: h.V,
                                children: (0, a.jsx)(m.t, {
                                    className: (0, n.$)(C().text, C().title),
                                    type: 'entity',
                                    size: j,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: X,
                                }),
                            }),
                        [j, X, Z, ee],
                    ),
                    ea = (0, c.L)(() =>
                        G.shouldShowRemovedTitle
                            ? (0, a.jsx)(u.m, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: Z,
                                  hoverSettings: h.V,
                                  children: (0, a.jsx)(m.t, {
                                      className: (0, n.$)(C().text, C().title),
                                      type: 'entity',
                                      size: j,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: J,
                                      children: X,
                                  }),
                              })
                            : G.link
                              ? (0, a.jsx)(b.N, {
                                    onClick: et,
                                    className: C().albumLink,
                                    href: G.link.href,
                                    'aria-label': q,
                                    title: J,
                                    'data-test-id': d.Kq.track.TRACK_TITLE,
                                    children: ei(),
                                })
                              : ei({ 'data-test-id': d.Kq.track.TRACK_TITLE }),
                    ),
                    en = (0, s.useMemo)(() => +!!R, [R]);
                return (0, a.jsx)('div', {
                    className: (0, n.$)(
                        C().root,
                        { [C().root_disabled]: !r.isAvailableForInteraction, [C().root_disliked]: r.isDisliked && !O, [C().root_withSecondaryColor]: I },
                        t,
                    ),
                    children: (0, a.jsxs)('div', {
                        className: C().metaContainer,
                        children: [
                            (0, a.jsxs)('div', {
                                className: (0, n.$)(C().titleContainer, { [C().titleContainer_withVersion]: r.version }, i),
                                children: [
                                    (0, a.jsxs)(m.t, {
                                        className: (0, n.$)(C().text, E),
                                        type: 'entity',
                                        size: j,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            D,
                                            ea,
                                            G.version &&
                                                (0, a.jsxs)(m.t, {
                                                    className: (0, n.$)(C().text, C().version),
                                                    type: 'entity',
                                                    size: j,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: Q,
                                                    'data-test-id': d.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', G.version],
                                                }),
                                        ],
                                    }),
                                    G.explicitMark &&
                                        (0, a.jsx)(x.N, {
                                            containerClassName: C().explicitMarkContainer,
                                            getDescriptionTexts: r.getDescriptionTexts,
                                            size: k,
                                            variant: G.explicitMark,
                                            className: C().explicitMark,
                                            trackId: r.id,
                                        }),
                                    U,
                                ],
                            }),
                            G.artists.length > 0 &&
                                (0, a.jsx)(p.i, {
                                    className: (0, n.$)(C().text, { [C().artists]: R }, L, E),
                                    withAllArtistsTitle: S,
                                    linkClassName: (0, n.$)(C().text, C().link),
                                    captionClassName: (0, n.$)(C().text, C().artistCaption),
                                    artists: G.artists,
                                    withLink: G.withArtistLink,
                                    lineClamp: en,
                                    captionSize: j,
                                    withContextMenu: F,
                                }),
                        ],
                    }),
                });
            });
        },
        15526: (e) => {
            e.exports = { descriptionTextItem: 'DescriptionTextsDisclaimer_descriptionTextItem__XtzRU' };
        },
        16112: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => I });
            var a = i(88800),
                n = i(96706),
                r = i(53548),
                s = i(50987),
                o = i(88572),
                l = i(29595),
                d = i(74965),
                c = i(72288),
                u = i(66943),
                m = i(65724),
                p = i(84961),
                _ = i(17392),
                v = i(65840),
                h = i(74402),
                g = i(97956),
                x = i(90420),
                b = i(15077),
                f = i(33719),
                A = i(55211),
                T = i(14329),
                y = i.n(T);
            let C = (0, p.PA)((e) => {
                let { vibe: t, closeToast: i } = e,
                    { experiments: n } = (0, c.g)(),
                    r = n.checkExperiment(g.z.WebNextWaveAgentExperiment, 'on'),
                    s = t.type === x.q7,
                    o = (0, v.L)(() => {
                        var e;
                        return r && t.agent
                            ? (0, a.jsx)(A.n, {
                                  agent: t.agent,
                                  shouldShowControl: !1,
                                  className: (0, m.$)(y().view, { [y().multivibeContainer]: s }),
                                  coverClassName: (0, m.$)({ [y().multivibeCover]: s }),
                                  entityCoverClassName: (0, m.$)({ [y().multivibeAvatar]: s }),
                                  controlClassName: (0, m.$)({ [y().multivibeControl]: s }),
                              })
                            : (0, a.jsx)(h._, {
                                  className: y().image,
                                  src: t.backgroundImageUrl,
                                  size: 100,
                                  fit: 'cover',
                                  withAvatarReplace: !0,
                                  'aria-hidden': !0,
                                  style: { backgroundColor: null == (e = t.colors) ? void 0 : e.average },
                                  withLoadingIndicator: !1,
                                  'data-test-id': _.S7.BASE_NOTIFICATION_PIN_VIBE_COVER,
                              });
                    }),
                    l = r && t.agent ? void 0 : 'round';
                return (0, a.jsx)(f.k, {
                    closeToast: i,
                    entityVariant: b.c.VIBE,
                    entityTitle: t.title,
                    entityDescription: t.getDescription(),
                    isPinned: t.isPinned,
                    customCover: o,
                    radius: l,
                    className: y().root,
                });
            });
            var N = i(93512);
            let I = (e, t) => {
                let { user: i, pinsCollection: m } = (0, c.g)(),
                    { notify: p } = (0, d.l)(),
                    { formatMessage: _ } = (0, s.A)(),
                    [v, h] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!e) return;
                    if (!i.isAuthorized) return void p((0, a.jsx)(u.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (v) return;
                    let r = { ...(0, n.HO)(e), title: null != t ? t : e.title, isPinned: !e.isPinned, getDescription: e.getDescription },
                        s = (0, n.HO)(m.get(e.pinId));
                    h(!0);
                    let d = await e.togglePin();
                    (h(!1),
                        s &&
                            s.type === o._.WAVE_ITEM &&
                            s.data.backgroundImageUrl &&
                            ((r.backgroundImageUrl = s.data.backgroundImageUrl), (r.colors = s.data.colors), (r.agent = s.data.agent)),
                        d &&
                            'object' == typeof d &&
                            'data' in d &&
                            (d.data.backgroundImageUrl && (r.backgroundImageUrl = d.data.backgroundImageUrl),
                            d.data.colors && (r.colors = { average: d.data.colors.average, waveText: d.data.colors.waveText }),
                            d.data.agent && (r.agent = (0, N.K)(d.data.agent))),
                        d
                            ? p((0, a.jsx)(C, { vibe: r }), { containerId: l.u.INFO })
                            : p((0, a.jsx)(u.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [_, p, v, m, t, i.isAuthorized, e]);
            };
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18278: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => d });
            var a = i(88800),
                n = i(53548),
                r = i(17392),
                s = i(24767),
                o = i(15526),
                l = i.n(o);
            let d = (e) => {
                let { getDescriptionTexts: t, entityId: i } = e,
                    [o, d] = (0, n.useState)(null);
                if (
                    ((0, n.useEffect)(() => {
                        t && t().then(d);
                    }, [t]),
                    o)
                )
                    return o.map((e, t) =>
                        (0, a.jsx)(
                            s.t,
                            {
                                className: l().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': r.S7.DESCRIPTION_TEXT,
                                children: e,
                            },
                            ''.concat(i, '-descpription-text-').concat(t),
                        ),
                    );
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
        21869: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => g });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(80822),
                o = i(84807),
                l = i(46640),
                d = i(18755),
                c = i(72288),
                u = i(97956),
                m = i(93091),
                p = i(27817),
                _ = i(16112),
                v = i(67453),
                h = i.n(v);
            let g = (0, r.PA)((e) => {
                let { vibe: t, onLikeClick: i, className: r, iconClassName: v } = e,
                    {
                        experiments: g,
                        user: x,
                        settings: { isMobile: b },
                    } = (0, c.g)(),
                    f = g.checkExperiment(u.z.WebNextWaveLikesAndShares, 'on'),
                    A = (0, o.D)(),
                    T = (0, l.D)(),
                    y = (0, _.A)(t),
                    C = (0, d.c)(() => {
                        (T({ actionType: t.isLiked ? s.ActionType.Unlike : s.ActionType.Like, userInteractionType: s.UserInteractionType.Tap }), i());
                    });
                return (0, a.jsxs)('div', {
                    ref: A,
                    children: [
                        !b && (0, a.jsx)(p.L, { className: r, iconClassName: v, onClick: y, isPinned: t.isPinned }),
                        f &&
                            (0, a.jsx)(m.T, {
                                className: (0, n.$)(r, { [h().root_liked]: t.isLiked }),
                                iconClassName: v,
                                onClick: C,
                                isLiked: t.isLiked,
                                disabled: !x.isAuthorized,
                            }),
                    ],
                });
            });
        },
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => a });
            let a = { delay: { open: 1e3, close: 0 } };
        },
        25555: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var a = i(88800),
                n = i(53548),
                r = i(50987),
                s = i(18755),
                o = i(66943),
                l = i(29595),
                d = i(74965),
                c = i(72288);
            let u = (e) => {
                let { action: t, notification: i, showNotificationOnMobile: u = !1 } = e,
                    {
                        user: m,
                        settings: { isMobile: p },
                    } = (0, c.g)(),
                    { formatMessage: _ } = (0, r.A)(),
                    { notify: v } = (0, d.l)(),
                    h = (0, n.useRef)(!1);
                return (0, s.c)(async () => {
                    if (!m.isAuthorized) return void v((0, a.jsx)(o.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (!h.current) {
                        h.current = !0;
                        try {
                            (await t())
                                ? (!p || u) && v(i, { containerId: l.u.INFO })
                                : v((0, a.jsx)(o.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR });
                        } finally {
                            h.current = !1;
                        }
                    }
                });
            };
        },
        27817: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => u });
            var a = i(88800),
                n = i(84961),
                r = i(53548),
                s = i(74648),
                o = i(17392),
                l = i(19696),
                d = i(42551),
                c = i(72288);
            let u = (0, n.PA)((e) => {
                let { isPinned: t, onClick: i, disabled: n, className: u, iconClassName: m } = e,
                    { user: p } = (0, c.g)(),
                    _ = t ? 'unpin' : 'pin',
                    v = t ? o.S7.CONTEXT_MENU_UNPIN_BUTTON : o.S7.CONTEXT_MENU_PIN_BUTTON,
                    h = (0, r.useMemo)(() => (t ? (0, a.jsx)(s.A, { id: 'interface-actions.unpin' }) : (0, a.jsx)(s.A, { id: 'interface-actions.pin' })), [t]);
                return (0, a.jsx)(d.Dr, {
                    className: u,
                    onClick: i,
                    icon: (0, a.jsx)(l.t, { className: m, variant: _, size: 'xxs' }),
                    'data-test-id': v,
                    disabled: n || !p.isAuthorized,
                    children: h,
                });
            });
        },
        29008: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => s, r: () => o });
            var a = i(53548),
                n = i(50987),
                r = i(64485),
                s = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let o = (e, t) => {
                let { formatMessage: i } = (0, n.A)();
                return (0, a.useMemo)(() => {
                    switch (e) {
                        case r._.SINGLE:
                            return i({ id: 'entity-names.single' });
                        case r._.PODCAST:
                            return i({ id: 'entity-names.podcast' });
                        case r._.AUDIOBOOK:
                            if ('pin' === t) return i({ id: 'entity-names.book' });
                            return i({ id: 'entity-names.audio' });
                        case r._.FAIRY_TALE:
                            return i({ id: 'entity-names.fairy-tale' });
                        default:
                            return i({ id: 'entity-names.album' });
                    }
                }, [e, i, t]);
            };
        },
        30832: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => s });
            var a = i(88800),
                n = i(15077),
                r = i(42729);
            let s = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, a.jsx)(r.O, {
                    entityVariant: n.c.PLAYLIST,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    closeToast: i,
                    coverUri: t.coverUri,
                });
            };
        },
        31510: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => a });
            let a = (e) => ({ uri: e.uri, color: e.color });
        },
        32138: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => n });
            var a = i(72288);
            let n = (e, t, i) => {
                let {
                    settings: { isMobile: n },
                } = (0, a.g)();
                return !!(n && e && (((null == t ? void 0 : t.endPositionSec) && t.endPositionSec > 0) || (null == t ? void 0 : t.hasEverFinished) || (i && i > 0)));
            };
        },
        32947: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => n, L: () => r });
            let a = (e, t) => e.getDate() === t.getDate() && e.getMonth() === t.getMonth() && e.getFullYear() === t.getFullYear();
            var n = (function (e) {
                return ((e.TODAY = 'today'), (e.YESTERDAY = 'yesterday'), (e.DATE = 'date'), (e.DATE_WITH_YEAR = 'date-with-year'), e);
            })({});
            let r = (e) => {
                let t = new Date();
                if (a(t, e)) return 'today';
                let i = new Date();
                return (i.setDate(i.getDate() - 1), a(i, e)) ? 'yesterday' : t.getFullYear() !== e.getFullYear() ? 'date-with-year' : 'date';
            };
        },
        33719: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => f });
            var a = i(88800),
                n = i(65724),
                r = i(53548),
                s = i(17392),
                o = i(74402),
                l = i(12737),
                d = i(24767),
                c = i(50987),
                u = i(74648),
                m = i(18755),
                p = i(15077),
                _ = i(72288),
                v = i(97956),
                h = i(91292),
                g = i(59304),
                x = i(95641),
                b = i.n(x);
            let f = (e) => {
                let {
                        closeToast: t,
                        className: i,
                        coverUri: x,
                        entityTitle: f,
                        entityDescription: A,
                        entityVariant: T,
                        entityUrl: y,
                        customCover: C,
                        radius: N,
                        isPinned: I,
                    } = e,
                    j = (() => {
                        let { formatMessage: e } = (0, c.A)(),
                            { experiments: t } = (0, _.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: n, values: r, entityTitle: s, entityDescription: o } = i;
                            switch (n) {
                                case p.c.ALBUM:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.album-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.AUDIOBOOK:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.FAIRY_TALE:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.PODCAST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.podcast-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.PLAYLIST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.playlist-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.ARTIST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.artist-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.VIBE:
                                    if (!t.checkExperiment(v.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, a.jsx)(u.A, { id: 'notifications-info.my-vibe-pinned-in-menu', values: r }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-pinned-in-menu' }, { entity: s }),
                                        };
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.entity-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.entity-pinned-in-menu' }, { entity: s, description: o }),
                                    };
                            }
                        });
                    })(),
                    k = (() => {
                        let { formatMessage: e } = (0, c.A)(),
                            { experiments: t } = (0, _.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: n, values: r, entityTitle: s, entityDescription: o } = i;
                            switch (n) {
                                case p.c.ALBUM:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.album-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.AUDIOBOOK:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.FAIRY_TALE:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.PODCAST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.PLAYLIST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.ARTIST:
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.artist-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.VIBE:
                                    if (!t.checkExperiment(v.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, a.jsx)(u.A, { id: 'notifications-info.my-vibe-unpinned-from-menu', values: r }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-unpinned-from-menu' }, { entity: s }),
                                        };
                                    return {
                                        caption: (0, a.jsx)(u.A, { id: 'notifications-info.entity-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.entity-unpinned-from-menu' }, { entity: s, description: o }),
                                    };
                            }
                        });
                    })(),
                    S = (0, r.useMemo)(
                        () =>
                            y
                                ? (0, a.jsx)(h.N, {
                                      className: b().link,
                                      href: y,
                                      title: f,
                                      children: (0, a.jsxs)(d.t, {
                                          className: b().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', f, '\xa0'],
                                      }),
                                  })
                                : (0, a.jsxs)(d.t, {
                                      className: b().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: f,
                                      children: ['\xa0', f, '\xa0'],
                                  }),
                        [f, y],
                    ),
                    E = (0, r.useMemo)(
                        () => C || (0, a.jsx)(o._, { className: b().image, src: x, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [x, C],
                    ),
                    L = (0, r.useMemo)(() => {
                        let e = { entity: S, description: A };
                        return I
                            ? j({ entityVariant: T, values: e, entityTitle: f, entityDescription: A })
                            : k({ entityVariant: T, values: e, entityTitle: f, entityDescription: A });
                    }, [S, A, I, k, T, f, j]);
                return (0, a.jsx)(g.$, {
                    className: (0, n.$)(b().root, { [b().root_withLongText]: T === p.c.AUDIOBOOK }, i),
                    closeToast: t,
                    cover: E,
                    message: (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(l.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': L.ariaLabel }) }),
                            (0, a.jsx)(d.t, {
                                className: b().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': s.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: L.caption,
                            }),
                        ],
                    }),
                    coverRadius: N,
                });
            };
        },
        33786: (e) => {
            e.exports = { root: 'NdaLabel_root__WeDgT', root_small: 'NdaLabel_root_small__1vy_B', text: 'NdaLabel_text__sfQ_Y' };
        },
        34970: (e) => {
            e.exports = { root: 'TextField_root__RO2Hk', root_textarea: 'TextField_root_textarea__N0PF_', root_outline: 'TextField_root_outline__8JfQF' };
        },
        35402: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => n });
            var a = i(63674);
            let n = i(6087).default.default(
                () =>
                    Promise.resolve()
                        .then(i.bind(i, 63674))
                        .then((e) => e.DotLottieWorkerReact),
                { ssr: !1 },
            );
            {
                let e = new i.U(i(72546)).href;
                (0, a.setWasmUrl)(new URL(e, window.location.href).href);
            }
        },
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => n });
            var a = i(67174);
            let n = (e) => (0, a.u)('/artist/:artistId', { params: { artistId: e } });
        },
        36303: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => r });
            var a = i(50987),
                n = i(48987);
            let r = (e, t) => {
                let { formatMessage: i } = (0, a.A)(),
                    { hours: r, minutes: s, seconds: o } = (0, n.e)(e),
                    { hours: l, minutes: d, seconds: c } = (0, n.e)(t);
                return i(
                    { id: 'non-music.non-music-progress' },
                    { progress: Math.round((e / t) * 100), beginHours: r, beginMinutes: s, beginSeconds: o, endHours: l, endMinutes: d, endSeconds: c },
                );
            };
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37717: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => v });
            var a = i(88800),
                n = i(53548),
                r = i(50987),
                s = i(74648),
                o = i(58390),
                l = i(18755),
                d = i(29595),
                c = i(74965),
                u = i(4370),
                m = i(72288),
                p = i(59304),
                _ = i(66943);
            let v = (e) => {
                let { user: t, search: i } = (0, m.g)(),
                    { formatMessage: v } = (0, r.A)(),
                    { notify: h } = (0, c.l)(),
                    g = (0, o.useRouter)();
                return (
                    (0, n.useEffect)(() => {
                        i.isEmptyHistory && g.push(u.Z.search.href);
                    }, [i.isEmptyHistory, g]),
                    (0, l.c)(() => {
                        try {
                            (t.account.data.uid && i.clearHistory({ userId: t.account.data.uid }),
                                h((0, a.jsx)(p.$, { message: (0, a.jsx)(s.A, { id: 'search.cleared-history' }) }), { containerId: d.u.INFO }),
                                e && e(),
                                g.push(u.Z.search.href));
                        } catch (e) {
                            h((0, a.jsx)(_.h, { error: v({ id: 'error-messages.error-during-action' }) }), { containerId: d.u.ERROR });
                        }
                    })
                );
            };
        },
        38514: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => n });
            var a = i(67174);
            let n = (e) => (0, a.u)('/album/:albumId', { params: { albumId: e } });
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => b });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(80822),
                l = i(7600),
                d = i(17392),
                c = i(18755),
                u = i(74402),
                m = i(42551),
                p = i(15757),
                _ = i(24767),
                v = i(78940),
                h = i(72288),
                g = i(80932),
                x = i.n(g);
            let b = (0, r.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: r } = (0, h.g)(),
                    g = (0, v.Z)(t.url),
                    f = (0, l.S)(),
                    A = (0, s.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, a.jsx)(b, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    T = (0, c.c)((e) => {
                        (r.isOpened && r.close(), f({ to: o.AppScreen.ArtistScreen }), g(e));
                    });
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsxs)(m.Dr, {
                            className: (0, n.$)(x().root, i),
                            onClick: T,
                            'data-test-id': d.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, a.jsx)(p.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, a.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, a.jsx)(_.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        A,
                    ],
                });
            });
        },
        40887: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => u });
            var a = i(88800),
                n = i(53548),
                r = i(50987),
                s = i(18755),
                o = i(29595),
                l = i(74965),
                d = i(27506),
                c = i(66943);
            let u = (e) => {
                let { room: t, onRoomSuccessExit: i } = e,
                    [u, m] = (0, n.useState)(!1),
                    { notify: p } = (0, l.l)(),
                    _ = (0, n.useRef)(!1),
                    { formatMessage: v } = (0, r.A)();
                return {
                    exitVibeRoom: (0, s.c)(async () => {
                        t &&
                            !_.current &&
                            (m(!0),
                            (_.current = !0),
                            (await t.exitRoom({ roomId: t.id })) === d.F.ERROR
                                ? p((0, a.jsx)(c.h, { error: v({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR })
                                : i(t.id),
                            m(!1),
                            (_.current = !1));
                    }),
                    isPending: u,
                };
            };
        },
        41867: (e) => {
            e.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        43966: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => d });
            var a = i(88800),
                n = i(65724),
                r = i(74648),
                s = i(24767),
                o = i(33786),
                l = i.n(o);
            let d = (e) => {
                let { className: t, size: i = 'm' } = e;
                return (0, a.jsx)('span', {
                    className: (0, n.$)(l().root, { [l().root_small]: 's' === i }, t),
                    children: (0, a.jsx)(s.t, {
                        variant: 'span',
                        size: 's' === i ? 'xs' : 'm',
                        weight: 'bold',
                        className: l().text,
                        children: (0, a.jsx)(r.A, { id: 'multivibe.nda' }),
                    }),
                });
            };
        },
        44988: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => c });
            var a = i(88800),
                n = i(84961),
                r = i(17392),
                s = i(19696),
                o = i(42551),
                l = i(108),
                d = i(72288);
            let c = (0, n.PA)((e) => {
                let { isLiked: t, onClick: i, className: n, iconClassName: c, albumType: u, disabled: m } = e,
                    { user: p } = (0, d.g)(),
                    _ = t ? 'liked' : 'like',
                    v = (0, l.$)(t, u);
                return (0, a.jsx)(o.Dr, {
                    className: n,
                    onClick: i,
                    icon: (0, a.jsx)(s.t, { className: c, variant: _, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: m || !p.isAuthorized,
                    'data-test-id': r.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: v,
                });
            });
        },
        45347: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => T });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(17392),
                l = i(99074),
                d = i(18755),
                c = i(65840),
                u = i(25005),
                m = i(74402),
                p = i(1952),
                _ = i(69704),
                v = i(35402),
                h = i(33580);
            let g = (e, t, i) => {
                let a = (a) => {
                    let n = (a + e / 30) % 12,
                        r = t * Math.min(i, 1 - i);
                    return i - r * Math.max(-1, Math.min(n - 3, 9 - n, 1));
                };
                return [a(0), a(8), a(4)];
            };
            var x = i(8655);
            let b = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
                return Math.min(i, Math.max(t, e)) / 100;
            };
            var f = i(68817),
                A = i.n(f);
            let T = (0, r.PA)((e) => {
                let { agent: t, isPlaying: i, className: r } = e,
                    [f, T] = (0, s.useState)(null),
                    { state: y, toggleTrue: C } = (0, u.e)(!1),
                    { state: N, toggleTrue: I, toggleFalse: j } = (0, u.e)(!1),
                    { theme: k } = (0, _.W)(),
                    S = (0, s.useRef)(null),
                    E = t.entityType === l.h.ARTIST,
                    L = t.entityType === l.h.ALBUM || t.entityType === l.h.TRACK || t.entityType === l.h.PLAYLIST,
                    O = t.cover.color,
                    P = t.cover.uri,
                    R = (0, d.c)(async () => {
                        if (y) {
                            if (!O) return void I();
                            if (k) {
                                j();
                                let {
                                        color: e,
                                        glow1: i,
                                        glow2: a,
                                    } = ((e) => {
                                        let { averageColor: t, theme: i, custom: a } = e,
                                            { h: n, s: r, l: s } = (0, h.g8)(t);
                                        if (a) {
                                            if (i === x.S.Dark) {
                                                let e = b(r + 5, 50, 100);
                                                return { color: g(n, e, b(s - 40, 12, 25)), glow1: g(n, e, b(s - 5, 45, 60)), glow2: g(n, e, b(s + 35, 80, 90)) };
                                            }
                                            let e = b(r - 2, 50, 100);
                                            return { color: g(n, e, b(s + 43, 80, 95)), glow1: g(n, e, b(s + 5, 45, 75)), glow2: g(n, e, b(s, 35, 55)) };
                                        }
                                        return { color: g(n, (r > 25 ? Math.min(r + 25, 60) : r) / 100, (s > 20 ? Math.min(s + 15, 60) : s) / 100) };
                                    })({ averageColor: O, theme: k, custom: !t.entityType }),
                                    n = JSON.stringify({
                                        rules: [
                                            { id: 'color', type: 'Color', value: e },
                                            { id: 'glow_1', type: 'Color', value: i },
                                            { id: 'glow_2', type: 'Color', value: a },
                                        ],
                                    });
                                (await (null == f ? void 0 : f.setThemeData(n)), I());
                            }
                        }
                    }),
                    w = (0, d.c)(() => {
                        (C(), R());
                    });
                ((0, s.useEffect)(() => {
                    i ? null == f || f.play() : null == f || f.pause();
                }, [f, i]),
                    (0, s.useEffect)(() => {
                        R();
                    }, [O, R, k, y]),
                    (0, s.useEffect)(() => {
                        if (f)
                            return (
                                f.setUseFrameInterpolation(!1),
                                f.setRenderConfig({ devicePixelRatio: 0.1 }),
                                f.addEventListener('load', w),
                                () => {
                                    f.removeEventListener('load', w);
                                }
                            );
                    }, [f, w]));
                let D = !y || !N,
                    M = (0, c.L)(() => {
                        if (!S.current) return;
                        let e = E ? 0.029 : 0.036;
                        return { '--blur-size': ''.concat(S.current.clientWidth * e, 'px') };
                    });
                return (0, a.jsxs)('div', {
                    ref: S,
                    className: (0, n.$)(A().root, r, { [A().root_loading]: D }),
                    style: M,
                    'data-test-id': D ? o.OA.vibe.VIBE_AGENT_LOADING_CARD : void 0,
                    children: [
                        (0, a.jsxs)('div', {
                            className: (0, n.$)(A().cover, { [A().cover_round]: E, [A().cover_square]: L, [A().cover_loading]: D }),
                            children: [
                                t.entityType &&
                                    P &&
                                    (0, a.jsx)(m._, { src: P, size: 200, fit: 'cover', withAvatarReplace: !0, className: A().image, withLoadingIndicator: !1 }),
                                (0, a.jsx)(v.j, { src: t.animationUri, loop: !0, dotLottieRefCallback: T, className: A().animation }),
                            ],
                        }),
                        (0, a.jsx)(p.W, { className: (0, n.$)(A().shimmer, { [A().shimmer_loading]: D }), isActive: !0, radius: E ? 'round' : 'm' }),
                    ],
                });
            });
        },
        46422: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => n, W: () => r });
            var a = i(53548);
            let n = (0, a.createContext)({
                pushState: () => {},
                replaceState: () => {},
                forward: () => {},
                back: () => {},
                canForward: !1,
                canBack: !1,
                state: null,
                length: 0,
            });
            function r() {
                return (0, a.useContext)(n);
            }
        },
        47513: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => r });
            var a = i(53548),
                n = i(50987);
            let r = (e) => {
                let { formatMessage: t } = (0, n.A)();
                return (0, a.useMemo)(() => {
                    let i = '';
                    e.isLiked && !e.actualLikesCount
                        ? (i = t({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (i =
                              e.actualLikesCount > 0
                                  ? t({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : t({ id: 'entity-names.likes-counter-empty' }));
                    let a = t({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(a, ' ').concat(i);
                }, [t, e]);
            };
        },
        48215: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => P });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(58390),
                d = i(17392),
                c = i(18755),
                u = i(65840),
                m = i(24792),
                p = i(24767),
                _ = i(66264),
                v = i(58217),
                h = i(78940),
                g = i(72288),
                x = i(24548),
                b = i(85587),
                f = i(90224),
                A = i(91292),
                T = i(32947),
                y = i(62837),
                C = i(38514),
                N = i(69553),
                I = i(6667),
                j = i(85463),
                k = i(32138),
                S = i(65462),
                E = i.n(S),
                L = i(87724),
                O = i.n(L);
            let P = (0, r.PA)((e) => {
                var t, i, r, S, L, P, R;
                let {
                        track: w,
                        className: D,
                        withPodcastName: M,
                        withDate: B,
                        withSecondaryColor: z = !1,
                        withListeningProgress: U = !1,
                        captionSize: F = 'm',
                        explicitSize: V = 'xs',
                        withExplicitMark: W,
                        titleContainerClassName: K,
                        textClassName: $,
                        playContextParams: H,
                        withTimeLeftText: Y = !0,
                        ignoreDislikedStyles: G,
                        withCustomTooltip: X = !0,
                        withSavingQueryParams: q,
                        beforeTitle: Z,
                        afterTitle: J,
                        titleLineClamp: Q = 1,
                        podcastMetaClassName: ee,
                        progressClassName: et,
                        withAlbumTitleLink: ei,
                    } = e,
                    {
                        fullscreenPlayer: ea,
                        sonataState: en,
                        slam: er,
                        settings: { isMobile: es },
                    } = (0, g.g)(),
                    { formatMessage: eo, formatDate: el } = (0, o.A)(),
                    ed = (0, I.$)({ withCustomTooltip: X }),
                    ec = (0, l.useSearchParams)(),
                    eu = (0, h.Z)(null != (P = null == (t = w.mainAlbum) ? void 0 : t.url) ? P : ''),
                    em = !!(U && H && w.shouldRememberPosition && w.streamProgress && w.durationMs),
                    ep =
                        w.id === (null == (i = en.entityMeta) ? void 0 : i.id) &&
                        (null == (S = en.entityMeta) || null == (r = S.streamProgress) ? void 0 : r.endPositionSec),
                    e_ = (0, k.d)(em, w.streamProgress, ep),
                    ev = ((e, t) => {
                        let {
                                isMobile: i,
                                isOfflineModeEnabled: a,
                                mainAlbum: n,
                                shouldHidePodcastInfo: r,
                                withPodcastName: s,
                                withDate: o,
                                withExplicitMark: l,
                                withAlbumTitleLink: d,
                                query: c,
                            } = t,
                            u = (0, N.q)(e, { isMobile: i, isOfflineModeEnabled: a, query: c }),
                            m = (null == l || l) && e.disclaimers ? (0, y.DQ)(e.disclaimers) : null,
                            p = null != s && s && !r ? n : null,
                            _ = p && (null == d || d) ? (0, C.L)(p.id) : null,
                            v = (null == o || o) && !r ? e.pubDate : void 0,
                            h = e.pubDate ? new Date(e.pubDate) : new Date(),
                            g = (0, T.L)(h),
                            x = !!(v && [T.r.TODAY, T.r.YESTERDAY].includes(g));
                        return { ...u, explicitMark: m, album: p, albumLink: _, pubDate: v, dateType: g, isSoonDate: x };
                    })(w, {
                        isMobile: es,
                        isOfflineModeEnabled: er.isOfflineModeEnabled,
                        mainAlbum: w.mainAlbum,
                        shouldHidePodcastInfo: e_,
                        withPodcastName: M,
                        withDate: B,
                        withExplicitMark: W,
                        withAlbumTitleLink: ei,
                        query: q ? Object.fromEntries(ec) : void 0,
                    }),
                    eh = ((e, t, i, a, n) => {
                        var r, s;
                        let { canEnableCustomTooltip: o, isMobile: l } = n,
                            d = t.shouldShowRemovedTitle ? i({ id: 'track-title.podcast-not-found' }) : t.title,
                            c = i({ id: 'entity-names.podcast-name' }, { podcastName: e.title }),
                            u = ''.concat(c, ' ').concat(null != (s = e.version) ? s : ''),
                            m = t.album ? i({ id: 'entity-names.podcast-name' }, { podcastName: t.album.title }) : void 0,
                            p = null;
                        if (t.pubDate)
                            switch (t.dateType) {
                                case T.r.TODAY:
                                    p = i({ id: 'interface-actions.date-today' });
                                    break;
                                case T.r.YESTERDAY:
                                    p = i({ id: 'interface-actions.date-yesterday' });
                                    break;
                                case T.r.DATE_WITH_YEAR:
                                    p = a(t.pubDate, { month: 'long', day: 'numeric', year: 'numeric' });
                                    break;
                                default:
                                    p = a(t.pubDate, { month: 'long', day: 'numeric' });
                            }
                        return {
                            displayTitle: d,
                            ariaLabel: u,
                            titleAttribute: o || t.shouldShowRemovedTitle ? void 0 : d,
                            versionTitleAttribute: o ? void 0 : t.version,
                            isTooltipEnabled: o && !l,
                            albumAriaLabel: m,
                            albumTitleAttribute: o || null == (r = t.album) ? void 0 : r.title,
                            dateText: p,
                            withSecondaryInfo: !!(t.album || t.pubDate),
                        };
                    })(w, ev, eo, el, { canEnableCustomTooltip: ed, isMobile: es }),
                    eg = (0, v.l)({ entity: null != (R = w.mainAlbum) ? R : null, entityType: b.n.PODCAST, callback: eu }),
                    ex = (0, c.c)((e) => {
                        (ea.isOpened && ea.close(), eg(e));
                    }),
                    eb = (0, j.O)({ track: w, withSavingQueryParams: q, entityType: b.n.PODCAST }),
                    ef = (0, s.useCallback)(
                        (e) =>
                            (0, a.jsx)(m.m, {
                                enabled: eh.isTooltipEnabled,
                                offsetOptions: 4,
                                placement: 'top',
                                text: eh.displayTitle,
                                hoverSettings: x.V,
                                children: (0, a.jsx)(p.t, {
                                    className: E().title,
                                    type: 'entity',
                                    size: F,
                                    variant: 'span',
                                    title: eh.titleAttribute,
                                    ...e,
                                    children: eh.displayTitle,
                                }),
                            }),
                        [eh.isTooltipEnabled, eh.titleAttribute, F, eh.displayTitle],
                    ),
                    eA = null == (L = ev.link) ? void 0 : L.href,
                    eT = (0, s.useMemo)(
                        () =>
                            ev.shouldShowRemovedTitle
                                ? (0, a.jsx)(m.m, {
                                      enabled: eh.isTooltipEnabled,
                                      offsetOptions: 4,
                                      placement: 'top',
                                      text: eh.displayTitle,
                                      hoverSettings: x.V,
                                      children: (0, a.jsx)('span', { children: eh.displayTitle }),
                                  })
                                : void 0 !== eA
                                  ? (0, a.jsx)(A.N, {
                                        onClick: eb,
                                        className: E().albumLink,
                                        href: eA,
                                        'aria-label': eh.ariaLabel,
                                        title: eh.titleAttribute,
                                        'data-test-id': d.Kq.track.TRACK_TITLE,
                                        children: ef(),
                                    })
                                  : ef({ 'data-test-id': d.Kq.track.TRACK_TITLE }),
                        [eh.isTooltipEnabled, ev.shouldShowRemovedTitle, eA, eh.displayTitle, ef, eh.titleAttribute, eb, eh.ariaLabel],
                    ),
                    ey = (0, u.L)(() => {
                        let e = ev.album;
                        if (!e) return;
                        let t = (0, a.jsx)(m.m, {
                            enabled: eh.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: e.title,
                            hoverSettings: x.V,
                            children: (0, a.jsx)(p.t, { variant: 'span', type: 'entity', size: F, className: E().albumTitle, children: e.title }),
                        });
                        return ev.albumLink
                            ? (0, a.jsx)(A.N, {
                                  'aria-label': eh.albumAriaLabel,
                                  className: E().link,
                                  href: ev.albumLink.href,
                                  title: eh.albumTitleAttribute,
                                  onClick: ex,
                                  'data-test-id': d.Kq.track.TRACK_PARENT_PODCAST_TITLE,
                                  children: t,
                              })
                            : (0, a.jsx)('span', { 'data-test-id': d.Kq.track.TRACK_PARENT_PODCAST_TITLE, children: t });
                    });
                return (0, a.jsx)('div', {
                    className: (0, n.$)(
                        E().root,
                        { [E().root_disabled]: !w.isAvailableForInteraction, [E().root_disliked]: w.isDisliked && !G, [E().root_withSecondaryColor]: z },
                        D,
                    ),
                    children: (0, a.jsxs)('div', {
                        className: (0, n.$)(E().metaContainer, O().podcastMetaContainer, ee),
                        children: [
                            em &&
                                H &&
                                w.streamProgress &&
                                (0, a.jsx)(_.B, {
                                    className: (0, n.$)(O().progress, et, {
                                        [O().progress_withPreviousInfo]: ev.album || ev.pubDate,
                                        [O().progress_disabled]: !w.isAvailableForInteraction || w.isDisliked,
                                    }),
                                    id: w.id,
                                    albumId: w.albumId,
                                    streamProgress: w.streamProgress,
                                    durationMs: w.durationMs || 0,
                                    playContextParams: H,
                                    withTimeLeftText: Y,
                                }),
                            (0, a.jsxs)('div', {
                                className: (0, n.$)(E().titleContainer, K, O().podcastTitleContainer),
                                children: [
                                    (0, a.jsxs)(p.t, {
                                        className: (0, n.$)(E().text, $),
                                        type: 'entity',
                                        size: F,
                                        variant: 'div',
                                        lineClamp: Q,
                                        children: [
                                            Z,
                                            eT,
                                            ev.version &&
                                                (0, a.jsxs)(p.t, {
                                                    className: (0, n.$)(E().text, E().version),
                                                    type: 'entity',
                                                    size: F,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: eh.versionTitleAttribute,
                                                    'data-test-id': d.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', ev.version],
                                                }),
                                        ],
                                    }),
                                    ev.explicitMark &&
                                        (0, a.jsx)(f.N, {
                                            containerClassName: E().explicitMarkContainer,
                                            getDescriptionTexts: w.getDescriptionTexts,
                                            variant: ev.explicitMark,
                                            className: E().explicitMark,
                                            size: V,
                                            trackId: w.id,
                                        }),
                                    J,
                                ],
                            }),
                            eh.withSecondaryInfo &&
                                (0, a.jsxs)(p.t, {
                                    type: 'entity',
                                    size: F,
                                    variant: 'div',
                                    lineClamp: 1,
                                    className: (0, n.$)(E().text, O().podcastName, $),
                                    children: [
                                        ey,
                                        null !== eh.dateText &&
                                            (0, a.jsx)(p.t, {
                                                variant: 'span',
                                                type: 'entity',
                                                size: F,
                                                className: (0, n.$)({
                                                    [O().dateWithName]: !!ev.album,
                                                    [O().soonDate]: ev.isSoonDate,
                                                    [O().dateDisabled]: !w.isAvailableForInteraction,
                                                    [O().dateDisliked]: w.isDisliked && !G,
                                                }),
                                                children: eh.dateText,
                                            }),
                                    ],
                                }),
                        ],
                    }),
                });
            });
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        51105: (e) => {
            e.exports = { message: 'ShareVibeSuccessNotification_message__edF4z', icon: 'ShareVibeSuccessNotification_icon__zjcuv' };
        },
        51231: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => r });
            var a = i(40753),
                n = i(31510);
            let r = (e) => {
                let t = (0, n.e)(e);
                return (0, a.wg)(t);
            };
        },
        52150: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            let a = (0, i(53548).createContext)({ pageAlbumId: void 0 });
        },
        54243: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var a = i(88800),
                n = i(4370),
                r = i(15077),
                s = i(42729);
            let o = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, a.jsx)(s.O, {
                    closeToast: i,
                    entityVariant: r.c.ARTIST,
                    entityUrl: t.url,
                    collectionUrl: n.Z.collectionArtists.href,
                    coverUri: t.coverUri,
                    entityTitle: t.name,
                    isLiked: t.isLiked,
                });
            };
        },
        55211: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => c });
            var a = i(88800),
                n = i(65724),
                r = i(99074),
                s = i(65840),
                o = i(39267),
                l = i(85925),
                d = i.n(l);
            let c = (e) => {
                let {
                        agent: t,
                        isPlaying: i,
                        isCurrent: l,
                        onPlayButtonClick: c,
                        shouldShowControl: u = !0,
                        playButtonIconSize: m,
                        alt: p,
                        className: _,
                        coverClassName: v,
                        entityCoverClassName: h,
                        controlClassName: g,
                        fallbackIconSize: x,
                    } = e,
                    b = (0, s.L)(() => {
                        if (t.entityType) return t.entityType === r.h.ARTIST ? 'round' : 'xs';
                    });
                return (0, a.jsx)(o.q, {
                    isAvailable: !0,
                    coverUri: t.cover.uri,
                    className: (0, n.$)(d().root, d()['root_radius_'.concat(b)], { [d().root_withShadow]: !!t.entityType }, _),
                    radius: b,
                    onPlayButtonClick: c,
                    isPlaying: i,
                    isCurrent: l,
                    alt: p,
                    withLoadingIndicator: !1,
                    shouldShowControl: u,
                    playButtonIconSize: m,
                    fallbackIconSize: x,
                    coverClassName: v,
                    entityCoverClassName: h,
                    controlClassName: g,
                });
            };
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var a = i(88800),
                n = i(53548),
                r = i(50987),
                s = i(17392),
                o = i(31006),
                l = i(19696),
                d = i(39318);
            let c = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: n,
                            radius: c,
                            iconSize: u,
                            disabled: m,
                            onClick: p,
                            iconClassName: _,
                            className: v,
                            forwardRef: h,
                            style: g,
                            children: x,
                        } = e,
                        { formatMessage: b } = (0, r.A)(),
                        f = b({ id: 'trailer.button-aria-label' });
                    return (0, a.jsx)(o.t, {
                        className: v,
                        color: 'secondary',
                        radius: c,
                        size: n,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': f,
                        onClick: p,
                        ref: h,
                        icon: (0, a.jsx)(l.t, { variant: 'trailer', size: u, className: _ }),
                        disabled: m,
                        'data-intersection-property-id': d.N,
                        style: g,
                        'data-test-id': s.S7.TRAILER_BUTTON,
                        children: x,
                    });
                },
                u = (0, n.forwardRef)((e, t) => (0, a.jsx)(c, { forwardRef: t, ...e }));
        },
        56475: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => m });
            var a = i(88800),
                n = i(53548),
                r = i(50987),
                s = i(18755),
                o = i(29595),
                l = i(74965),
                d = i(72288),
                c = i(27506),
                u = i(66943);
            let m = (e, t) => {
                let { multivibe: i } = (0, d.g)(),
                    [m, p] = (0, n.useState)(!1),
                    { notify: _ } = (0, l.l)(),
                    v = (0, n.useRef)(!1),
                    { formatMessage: h } = (0, r.A)();
                return {
                    editVibeRoom: (0, s.c)(async (n) => {
                        if (!e || v.current) return;
                        (p(!0), (v.current = !0));
                        let r = e.name;
                        ((await e.editRoom({ roomId: e.id, name: n })) === c.F.ERROR
                            ? _((0, a.jsx)(u.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR })
                            : (null == r ? void 0 : r.trim()) !== n.trim() && i.renameContextMenuRoom(e.id, n.trim(), t),
                            p(!1),
                            (v.current = !1));
                    }),
                    isPending: m,
                };
            };
        },
        57448: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => r });
            var a = i(4086),
                n = i(41928);
            let r = () => {
                let e = (0, n.N)(),
                    t = e.get(a.$I),
                    i = e.get(a.EN),
                    r = e.get(a.N1),
                    s = e.get(a._1),
                    o = e.get(a.V3),
                    l = e.get(a.Lb),
                    d = e.get(a.wK),
                    c = e.get(a.tz),
                    u = e.get(a.$8),
                    m = e.get(a.Oo),
                    p = e.get(a.X4),
                    _ = e.get(a.O9),
                    v = e.get(a.E),
                    h = e.get(a.wH),
                    g = e.get(a.ok),
                    x = e.get(a.X8),
                    b = e.get(a.yq),
                    f = e.get(a.NN),
                    A = e.get(a.qN),
                    T = e.get(a.ro),
                    y = e.get(a.nM),
                    C = e.get(a.Ut),
                    N = e.get(a.K1),
                    I = e.get(a.eu),
                    j = e.get(a.SD),
                    k = e.get(a.aE),
                    S = e.get(a.ki),
                    E = e.get(a.c9),
                    L = e.get(a.en),
                    O = e.get(a.jQ),
                    P = e.get(a.cZ),
                    R = e.get(a.Zl),
                    w = e.get(a.CN),
                    D = e.get(a.P1),
                    M = e.get(a.zj),
                    B = e.get(a.re),
                    z = e.get(a.JM),
                    U = e.get(a.Lk),
                    F = e.get(a.$$),
                    V = e.get(a.sv),
                    W = e.get(a.gd),
                    K = e.get(a.Ez),
                    $ = e.get(a.u2),
                    H = e.get(a.TD),
                    Y = e.get(a.dh),
                    G = e.get(a.LC),
                    X = e.get(a.PL),
                    q = e.get(a.DT);
                return {
                    accountResource: t,
                    afterTrackResource: i,
                    disclaimersResource: r,
                    usersResource: s,
                    landingResource: o,
                    landing3Resource: l,
                    landingBlocksResource: d,
                    albumResource: c,
                    libraryResource: u,
                    tracksResource: m,
                    topResource: p,
                    artistsResource: _,
                    slidesResource: v,
                    redAlertResource: h,
                    rotorResource: g,
                    waveResource: x,
                    searchResource: b,
                    searchPlaylistResource: f,
                    playlistResource: A,
                    playlistsResource: T,
                    pinResource: y,
                    metatagsResource: C,
                    tagResource: N,
                    feedResource: I,
                    wizard3Resource: j,
                    pinsResource: k,
                    musicHistoryResource: S,
                    dynamicPagesResource: E,
                    chartResource: L,
                    clipsResource: O,
                    lyricViewsResource: P,
                    nonMusicResource: R,
                    donationResource: w,
                    loaderResource: D,
                    lumenResource: M,
                    prefixlessResource: B,
                    streamsResource: z,
                    filtersResource: U,
                    ugcResource: F,
                    collectionResource: V,
                    adsResource: W,
                    personalResource: K,
                    familyResource: $,
                    childrenLandingResource: H,
                    promoResource: Y,
                    telemetryResource: G,
                    labelsResource: X,
                    concertsResource: q,
                    wordsResource: e.get(a.dA),
                    wheelResource: e.get(a.$Y),
                };
            };
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => _ });
            var a = i(53548),
                n = i(80822),
                r = i(78299),
                s = i(97342),
                o = i(98708),
                l = i(64179),
                d = i(21646),
                c = i(58779),
                u = i(98427);
            let m = {
                    [u.b.HOME]: n.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: n.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: n.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: n.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: n.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: n.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: n.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: n.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: n.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: n.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: n.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: n.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: n.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: n.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: n.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: n.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: n.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: n.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: n.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: n.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: n.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: n.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                p = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                _ = (0, c.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, o.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, l.g)(),
                        { screen: c, block: u, object: _, tab: v } = (0, d.j)(),
                        h = null == c ? void 0 : c.pageIdForFrom,
                        g = null == c ? void 0 : c.pageId,
                        { tabId: x, tabPos: b, isTabSelectedByDefault: f } = null != v ? v : {},
                        { blockId: A, blockType: T, blockPosX: y, blockPosY: C, objectsCount: N } = null != u ? u : {},
                        { objectType: I, objectId: j, objectPosX: k, objectPosY: S } = null != _ ? _ : {},
                        E = null == c ? void 0 : c.skeletonId;
                    return (0, a.useCallback)(
                        (e, a) => {
                            if (t && void 0 !== i && h)
                                if (p.some((e) => e === h)) {
                                    if (void 0 === T || void 0 === A || void 0 === I || void 0 === j) return;
                                    let e = m[h];
                                    if (!e) return;
                                    let a = {
                                        hash: i,
                                        pageId: e,
                                        tabId: x,
                                        tabPos: b,
                                        entityType: T,
                                        entityId: A,
                                        entityPosX: y,
                                        entityPosY: C,
                                        isTabSelectedByDefault: f,
                                        objectsCount: N,
                                        objectType: I,
                                        objectId: j,
                                        objectPosX: k,
                                        objectPosY: S,
                                        from: e,
                                        to: n.AppScreen.TrailerScreen,
                                    };
                                    if ((E && (a.skeletonId = E), Object.values(a).some((e) => void 0 === e))) return;
                                    (0, r.QS)(t, a);
                                } else {
                                    if (!g) return;
                                    let r = { hash: i, pageId: g, mainObjectType: e, mainObjectId: a, from: g, to: n.AppScreen.TrailerScreen };
                                    if (Object.values(r).some((e) => void 0 === e)) return;
                                    (0, s.Mu)(t, r);
                                }
                        },
                        [A, y, C, T, i, f, t, j, k, S, I, N, h, g, E, x, b],
                    );
                });
        },
        59378: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => d });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(34970),
                l = i.n(o);
            let d = (0, r.PA)((e) => {
                let {
                        className: t,
                        text: i = '',
                        maxTextLength: r,
                        minTextLength: o,
                        variant: d = 'input',
                        shouldFinishOnKeyPress: c = !1,
                        placeholder: u,
                        onChangeFinish: m,
                        withOutline: p = !1,
                        readOnly: _ = !1,
                        'aria-label': v,
                        'data-test-id': h,
                    } = e,
                    [g, x] = (0, s.useState)(i),
                    b = (0, s.useRef)(!1),
                    f = (0, s.useRef)(null),
                    A = (0, s.useCallback)((e) => {
                        x(e.target.value);
                    }, []),
                    T = (0, s.useCallback)(
                        (e) => {
                            if (c && ['Enter', 'Escape'].includes(e.key)) {
                                var t;
                                ('Escape' === e.key && (b.current = !0), null == (t = e.currentTarget) || t.blur());
                            }
                        },
                        [c],
                    ),
                    y = (0, s.useCallback)(() => {
                        let e = g.trim();
                        b.current || (o && e.length < o) ? ((b.current = !1), null == m || m(i)) : null == m || m(e);
                    }, [g, b, o, m, i]);
                ((0, s.useEffect)(() => {
                    f.current && ((f.current.selectionStart = f.current.value.length), (f.current.selectionEnd = f.current.value.length));
                }, []),
                    (0, s.useLayoutEffect)(() => {
                        let e = f.current;
                        if (e) {
                            e.style.height = '0px';
                            let t = e.scrollHeight;
                            e.style.height = ''.concat(t, 'px');
                        }
                    }, [f, g]));
                let C = (0, s.useMemo)(() => ('textarea' === d ? (e) => (0, a.jsx)('textarea', { ref: f, rows: 6, ...e }) : (e) => (0, a.jsx)('input', { ...e })), [d]);
                return (0, a.jsx)(C, {
                    className: (0, n.$)(l().root, t, { [l().root_textarea]: 'textarea' === d, [l().root_outline]: p }),
                    type: 'text',
                    value: g,
                    readOnly: _,
                    maxLength: r,
                    onBlur: y,
                    onChange: A,
                    onKeyDown: T,
                    placeholder: u,
                    'aria-label': v,
                    autoFocus: !0,
                    'data-test-id': h,
                });
            });
        },
        60208: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => r });
            var a = i(4086),
                n = i(41928);
            let r = () => (0, n.N)().get(a.SX);
        },
        60757: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => n });
            var a = i(58217);
            let n = (e) => {
                let { album: t, callback: i, shouldHistoryBack: n } = e;
                return (0, a.l)({ entity: t, callback: i, modalBehavior: void 0 === n ? void 0 : { shouldHistoryBack: n }, preventDefaultWhenSafe: !0 });
            };
        },
        64207: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => p });
            var a = i(88800),
                n = i(96706),
                r = i(53548),
                s = i(50987),
                o = i(19388),
                l = i(29595),
                d = i(74965),
                c = i(72288),
                u = i(66943),
                m = i(54243);
            let p = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, d.l)(),
                    [p, _] = (0, r.useState)(!1),
                    { formatMessage: v } = (0, s.A)();
                return (0, r.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, a.jsx)(u.h, { error: v({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (p) return;
                    let r = { ...(0, n.HO)(e), isLiked: !e.isLiked };
                    _(!0);
                    let s = await e.toggleLike();
                    (_(!1),
                        s === o.f.OK
                            ? i((0, a.jsx)(m.T, { artist: r }), { containerId: l.u.INFO })
                            : i((0, a.jsx)(u.h, { error: v({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, t.isAuthorized, p, v, i]);
            };
        },
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => o });
            var a = i(4086),
                n = i(41928),
                r = i(44084);
            let s = new WeakMap(),
                o = () =>
                    ((e) => {
                        if (e instanceof r.r) return e;
                        let t = s.get(e);
                        if (t) return t;
                        let i = {
                            log: (t, i) => e.info(t, i),
                            trace: (t, i) => e.trace(t, i),
                            debug: (t, i) => e.debug(t, i),
                            info: (t, i) => e.info(t, i),
                            warn: (t, i) => e.warn(t, i),
                            error: (t, i) => e.error(t, i),
                            fatal: (t, i) => e.fatal(t, i),
                            child: (t) => e.child(t),
                        };
                        return (s.set(e, i), i);
                    })((0, n.N)().get(a.Zf));
        },
        66264: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => x });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(74648),
                l = i(17392),
                d = i(50524),
                c = i(19696),
                u = i(24767),
                m = i(39079),
                p = i(72288),
                _ = i(36303),
                v = i(91106),
                h = i(92152),
                g = i.n(h);
            let x = (0, r.PA)((e) => {
                var t, i, r, h, x, b, f, A, T, y, C;
                let { className: N, id: I, albumId: j, streamProgress: k, durationMs: S, playContextParams: E, withTimeLeftText: L = !0, isFinishedLabelHidden: O } = e,
                    { sonataState: P, album: R } = (0, p.g)(),
                    w = Math.floor(S / 1e3),
                    D = (0, v.$)(),
                    { isPlaying: M, isCurrent: B } = (0, m.D)({ playContextParams: E, entityId: j ? ''.concat(I, ':').concat(j) : I });
                ((0, s.useEffect)(() => {
                    var e;
                    (null == R || null == (e = R.meta) ? void 0 : e.listeningFinished)
                        ? (k.updateEndPositionSec(0), k.updateEverFinished(!0))
                        : (null == R ? void 0 : R.allTracksUnfinished) && k.updateEverFinished(!1);
                }, [k, null == R ? void 0 : R.allTracksUnfinished, null == R || null == (t = R.meta) ? void 0 : t.listeningFinished]),
                    (0, s.useEffect)(() => {
                        var e, t;
                        if (B && (null == P || null == (e = P.entityMeta) ? void 0 : e.streamProgress) && k) {
                            let e = P.entityMeta.streamProgress;
                            (e.hasEverFinished !== k.hasEverFinished && k.updateEverFinished(!!e.hasEverFinished),
                                P.hasSyncedCurrentEntityProgress &&
                                    'number' == typeof e.endPositionSec &&
                                    e.endPositionSec !== k.endPositionSec &&
                                    k.updateEndPositionSec(e.endPositionSec));
                        }
                        w - ((null == k ? void 0 : k.endPositionSec) || 0) < 1 &&
                            ((null == P || null == (t = P.entityMeta) ? void 0 : t.streamProgress) &&
                                B &&
                                (P.entityMeta.streamProgress.updateEverFinished(!0), P.entityMeta.streamProgress.updateEndPositionSec(0)),
                            null == k || k.updateEverFinished(!0));
                    }, [
                        B,
                        null == P ? void 0 : P.hasSyncedCurrentEntityProgress,
                        null == P || null == (i = P.entityMeta) ? void 0 : i.streamProgress,
                        null == P || null == (h = P.entityMeta) || null == (r = h.streamProgress) ? void 0 : r.hasEverFinished,
                        null == P || null == (b = P.entityMeta) || null == (x = b.streamProgress) ? void 0 : x.endPositionSec,
                        k,
                        k.hasEverFinished,
                        k.endPositionSec,
                        w,
                    ]));
                let z = (B && (null == P || null == (A = P.entityMeta) || null == (f = A.streamProgress) ? void 0 : f.endPositionSec)) || k.endPositionSec,
                    U = (0, _.m)(null != z ? z : 0, w),
                    F = (0, s.useMemo)(() => {
                        var e, t, i;
                        if (
                            ((B && (null == P || null == (t = P.entityMeta) || null == (e = t.streamProgress) ? void 0 : e.hasEverFinished)) ||
                                (null == k ? void 0 : k.hasEverFinished) ||
                                (null == R || null == (i = R.meta) ? void 0 : i.listeningFinished)) &&
                            !O
                        )
                            return (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(u.t, {
                                        lineClamp: 1,
                                        variant: 'div',
                                        className: (0, n.$)(g().text, { [g().text_withoutTimeLeft]: !L }),
                                        'data-test-id': l.OA.track.LISTENING_PROGRESS_FINISHED_TEXT,
                                        children: (0, a.jsx)(o.A, { id: 'time.finished' }),
                                    }),
                                    (0, a.jsx)(c.t, {
                                        size: 'xxs',
                                        variant: 'check',
                                        className: g().checkIcon,
                                        'data-test-id': l.OA.track.LISTENING_PROGRESS_FINISHED_ICON,
                                    }),
                                ],
                            });
                        if (!z || 0 === z) return;
                        let r = w - z,
                            s = D(r);
                        return (0, a.jsxs)(a.Fragment, {
                            children: [
                                (0, a.jsx)(u.t, {
                                    lineClamp: 1,
                                    variant: 'div',
                                    className: (0, n.$)(g().text, { [g().text_withoutTimeLeft]: !L }),
                                    'data-test-id': l.OA.track.LISTENING_PROGRESS_TIMINGS_TEXT,
                                    children: s,
                                }),
                                r > 1 || O
                                    ? (0, a.jsx)(d.q, {
                                          'aria-valuetext': U,
                                          'aria-busy': B && M,
                                          value: z,
                                          max: w,
                                          'data-test-id': l.OA.track.LISTENING_PROGRESS_TIMINGS_PROGRESS,
                                      })
                                    : (0, a.jsx)(c.t, {
                                          size: 'xxs',
                                          variant: 'check',
                                          className: g().checkIcon,
                                          'data-test-id': l.OA.track.LISTENING_PROGRESS_TIMINGS_ICON,
                                      }),
                            ],
                        });
                    }, [
                        w,
                        null == k ? void 0 : k.hasEverFinished,
                        L,
                        D,
                        B,
                        M,
                        null == P || null == (y = P.entityMeta) || null == (T = y.streamProgress) ? void 0 : T.hasEverFinished,
                        null == R || null == (C = R.meta) ? void 0 : C.listeningFinished,
                        O,
                        z,
                        U,
                    ]);
                return (0, a.jsx)('div', { className: (0, n.$)(g().root, N), 'data-test-id': l.OA.track.LISTENING_PROGRESS, children: F });
            });
        },
        67453: (e) => {
            e.exports = { root_liked: 'VibeContextMenuContent_root_liked__chhN6' };
        },
        68817: (e) => {
            e.exports = {
                root: 'VibeCardView_root__bt_Xt',
                root_loading: 'VibeCardView_root_loading__J8fOe',
                cover: 'VibeCardView_cover__fBDH_',
                cover_round: 'VibeCardView_cover_round__LPs63',
                cover_square: 'VibeCardView_cover_square__C45qF',
                cover_loading: 'VibeCardView_cover_loading__kpdrp',
                shimmer: 'VibeCardView_shimmer__Rp6yh',
                shimmer_loading: 'VibeCardView_shimmer_loading__74dZm',
                animation: 'VibeCardView_animation__x3VEI',
                image: 'VibeCardView_image__5fXOh',
            };
        },
        69704: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => n, W: () => r });
            var a = i(53548);
            let n = (0, a.createContext)({ theme: null, setTheme: () => {} }),
                r = () => (0, a.useContext)(n);
        },
        70134: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => R });
            var a = i(88800),
                n = i(84961),
                r = i(74648),
                s = i(17392),
                o = i(19696),
                l = i(42551),
                d = i(72288),
                c = i(43966),
                u = i(53548),
                m = i(50987),
                p = i(33580),
                _ = i(80822),
                v = i(46640),
                h = i(39499),
                g = i(18755),
                x = i(4086),
                b = i(41928),
                f = i(65523),
                A = i(29595),
                T = i(74965),
                y = i(57448),
                C = i(72131),
                N = i(202),
                I = i(66943),
                j = i(24767),
                k = i(59304),
                S = i(51105),
                E = i.n(S);
            let L = (e) => {
                let { closeToast: t } = e;
                return (0, a.jsx)(k.$, {
                    closeToast: t,
                    cover: (0, a.jsx)(o.t, { className: E().icon, size: 'xs', variant: 'chain' }),
                    coverRadius: 's',
                    message: (0, a.jsx)(j.t, {
                        className: E().message,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        children: (0, a.jsx)(r.A, { id: 'shared-vibe.link-successfully-copied', values: { b: (e) => (0, a.jsx)('b', { children: e }) } }),
                    }),
                });
            };
            var O = i(7665),
                P = i.n(O);
            let R = (0, n.PA)((e) => {
                let { vibe: t, className: i, iconClassName: n } = e,
                    { sharedVibe: j } = (0, d.g)(),
                    { shareVibe: k } = ((e) => {
                        let { vibe: t } = e,
                            { user: i, paywall: n, slam: r } = (0, d.g)(),
                            { waveResource: s } = (0, y.f)(),
                            { notify: o } = (0, T.l)(),
                            { formatMessage: l } = (0, m.A)(),
                            c = (0, f.U)(),
                            j = (0, b.N)().get(x.V4),
                            k = (0, C._)(j.webHost),
                            S = (0, u.useRef)(!1),
                            E = (0, v.D)(),
                            O = (0, g.c)((e) => {
                                (e && c.error(new h.t('Failed to share a vibe', { cause: e })),
                                    o((0, a.jsx)(I.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: A.u.ERROR }));
                            }),
                            { startClipboardWrite: P } = (0, N.$)({
                                format: (e) => (0, p.no)('/myvibe/:shareId', { params: { shareId: e }, options: { host: 'https://'.concat(k) } }).href,
                                onSuccess: () => {
                                    o((0, a.jsx)(L, {}), { containerId: A.u.INFO });
                                },
                                onError: O,
                            });
                        return {
                            shareVibe: (0, g.c)(async () => {
                                let e;
                                if (!S.current) {
                                    if (!i.isAuthorized)
                                        return void o((0, a.jsx)(I.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: A.u.ERROR });
                                    if (!i.hasPlus) return void n.openModal();
                                    if (r.networkStatus.isOffline || r.isOfflineModeEnabled) return void O();
                                    ((S.current = !0), E({ actionType: _.ActionType.Share, userInteractionType: _.UserInteractionType.Tap }));
                                    try {
                                        e = P();
                                        let { shareId: i } = await s.createShare({ seeds: [...t.seeds] });
                                        await e.copy(i);
                                    } catch (t) {
                                        (null == e || e.cancel(), O(t));
                                    } finally {
                                        S.current = !1;
                                    }
                                }
                            }),
                        };
                    })({ vibe: t });
                return t.isShareEnabled
                    ? (0, a.jsxs)(l.Dr, {
                          className: i,
                          icon: (0, a.jsx)(o.t, { className: n, variant: 'share', size: 'xxs' }),
                          onClick: k,
                          'data-test-id': s.S7.CONTEXT_MENU_SHARE_BUTTON,
                          children: [(0, a.jsx)(r.A, { id: 'interface-actions.share' }), j.isNdaLabelEnabled && (0, a.jsx)(c.g, { className: P().ndaLabel, size: 's' })],
                      })
                    : null;
            });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        71344: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => v });
            var a = i(88800),
                n = i(80822),
                r = i(94394),
                s = i(39151),
                o = i(2111),
                l = i(46811),
                d = i(27639),
                c = i(4196),
                u = i(58378),
                m = i(91198),
                p = i(67665),
                _ = i(91087);
            let v = (e) => {
                let { renderVibeControls: t, item: i, index: v, pageId: h, sendSearchFeedback: g, blockPosition: x = 0, objectPosX: b, objectPosY: f } = e;
                switch (i.type) {
                    case s.n.PODCAST_EPISODE:
                        return (0, a.jsx)(
                            r.B,
                            {
                                objectType: n.DomainObjectType.PodcastEpisode,
                                objectId: i.data.id,
                                objectPosX: b,
                                objectPosY: f,
                                children: (0, a.jsx)(u.c, { pageId: h, track: i.data }),
                            },
                            i.data.id,
                        );
                    case s.n.UGC_TRACK:
                        return (0, a.jsx)(u.c, { pageId: h, track: i.data });
                    case s.n.TRACK:
                        return (0, a.jsx)(
                            r.B,
                            {
                                objectType: n.DomainObjectType.Track,
                                objectId: i.data.id,
                                objectPosX: b,
                                objectPosY: f,
                                children: (0, a.jsx)(_.N.Provider, {
                                    value: { sendSearchFeedback: g, id: i.data.entityId, type: o.o.TRACK, blockPosition: x, position: v },
                                    children: (0, a.jsx)(u.c, { pageId: h, track: i.data }),
                                }),
                            },
                            i.data.id,
                        );
                    case s.n.ARTIST:
                        return (0, a.jsx)(
                            r.B,
                            {
                                objectType: n.DomainObjectType.Artist,
                                objectId: i.data.id,
                                objectPosX: b,
                                objectPosY: f,
                                children: (0, a.jsx)(_.N.Provider, {
                                    value: { sendSearchFeedback: g, id: i.data.id, type: o.o.ARTIST, blockPosition: x, position: v },
                                    children: (0, a.jsx)(d.c, { pageId: h, artist: i.data }),
                                }),
                            },
                            i.data.id,
                        );
                    case s.n.PLAYLIST:
                        return (0, a.jsx)(
                            r.B,
                            {
                                objectType: n.DomainObjectType.Playlist,
                                objectId: i.data.id,
                                objectPosX: b,
                                objectPosY: f,
                                children: (0, a.jsx)(_.N.Provider, {
                                    value: { sendSearchFeedback: g, id: i.data.id, type: o.o.PLAYLIST, blockPosition: x, position: v },
                                    children: (0, a.jsx)(c.v, { pageId: h, playlist: i.data }),
                                }),
                            },
                            i.data.id,
                        );
                    case s.n.PODCAST:
                        return (0, a.jsx)(
                            r.B,
                            {
                                objectType: n.DomainObjectType.Podcast,
                                objectId: String(i.data.id),
                                objectPosX: b,
                                objectPosY: f,
                                children: (0, a.jsx)(
                                    _.N.Provider,
                                    {
                                        value: { sendSearchFeedback: g, id: i.data.id, type: o.o.PODCAST, blockPosition: x, position: v },
                                        children: (0, a.jsx)(l.M, { pageId: h, album: i.data }),
                                    },
                                    i.data.id,
                                ),
                            },
                            i.data.id,
                        );
                    case s.n.ALBUM:
                        return (0, a.jsx)(
                            r.B,
                            {
                                objectType: n.DomainObjectType.Album,
                                objectId: String(i.data.id),
                                objectPosX: b,
                                objectPosY: f,
                                children: (0, a.jsx)(
                                    _.N.Provider,
                                    {
                                        value: { sendSearchFeedback: g, id: i.data.id, type: o.o.ALBUM, blockPosition: x, position: v },
                                        children: (0, a.jsx)(l.M, { pageId: h, album: i.data }),
                                    },
                                    i.data.id,
                                ),
                            },
                            i.data.id,
                        );
                    case s.n.WAVE: {
                        let e = i.data;
                        return (0, a.jsx)(
                            r.B,
                            {
                                objectType: n.DomainObjectType.Wave,
                                objectId: e.stationId,
                                objectPosX: b,
                                objectPosY: f,
                                children: (0, a.jsx)(_.N.Provider, {
                                    value: { sendSearchFeedback: g, id: e.seedsId, type: o.o.WAVE, blockPosition: x, position: v },
                                    children: (0, a.jsx)(p.H, { vibe: e, controls: t(e), cover: e.cover, description: e.description, agentVariant: m.h.SMALL }),
                                }),
                            },
                            e.stationId,
                        );
                    }
                    default:
                        return null;
                }
            };
        },
        71989: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 82474));
        },
        73805: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => R });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(80822),
                d = i(17392),
                c = i(18755),
                u = i(19696),
                m = i(24792),
                p = i(24767),
                _ = i(42174),
                v = i(31006);
            let h = (e) => {
                let { className: t, variant: i = 'text', onClick: n, iconClassName: r, iconSize: l, size: c = 's', ariaLabel: m } = e,
                    { formatMessage: p } = (0, o.A)(),
                    _ = null != m ? m : p({ id: 'play-queue.delete-from-queue' }),
                    h = (0, s.useCallback)(
                        (e) => {
                            (null == n || n(), e.stopPropagation());
                        },
                        [n],
                    );
                return (0, a.jsx)(v.t, {
                    className: t,
                    withRipple: !1,
                    variant: i,
                    size: c,
                    radius: 'round',
                    'aria-label': _,
                    onClick: h,
                    icon: (0, a.jsx)(u.t, { size: l, className: r, variant: 'bucket' }),
                    'data-test-id': d.OA.track.REMOVE_BUTTON,
                });
            };
            var g = i(5407),
                x = i(57934),
                b = i(55693),
                f = i(72288),
                A = i(49738),
                T = i(56446),
                y = i(64546),
                C = i(29831),
                N = i(30123),
                I = i(54965),
                j = i(11534),
                k = i(82092),
                S = i.n(k),
                E = i(79262),
                L = i(41867),
                O = i.n(L);
            let P = (0, r.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: i } = (0, o.A)();
                    return t.isDownloaded
                        ? (0, a.jsx)(u.t, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': i({ id: 'offline.track-downloaded' }),
                              'data-test-id': d.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, a.jsx)(E.A, { value: t.downloadingProgress, size: 16, className: O().downloadingProgress, progressBarClassName: O().progress })
                          : null;
                }),
                R = (0, r.PA)((e) => {
                    var t;
                    let {
                            className: i,
                            track: r,
                            withLightning: v,
                            ignoreDislikedStyles: k,
                            onLikeClick: E,
                            onContextMenuLike: L,
                            onContextMenuDislike: O,
                            utmLink: R,
                            withSecondaryColor: w,
                            handleRemove: D,
                            withTrailer: M = !0,
                            likeIconSize: B = 'xxs',
                            removeButtonAriaLabel: z,
                            hideControls: U,
                        } = e,
                        { user: F, trailer: V } = (0, f.g)(),
                        { formatMessage: W } = (0, o.A)(),
                        { sendLikeSearchFeedback: K } = (0, b.z)(),
                        [$, H] = (0, s.useState)(!1),
                        [Y, G] = (0, s.useState)(!1),
                        X = (0, g.P)(),
                        q = (0, _.K)(r),
                        {
                            duration: Z,
                            lightning: J,
                            ugc: Q,
                        } = ((e, t, i) => {
                            var a;
                            let { withLightning: n, isUGC: r } = t,
                                s = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / N.k7);
                                              return (0, I.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== s ? { text: s, ariaLabel: (0, C.j)(Math.round((null != (a = e.durationMs) ? a : 0) / 1e3), i) } : null,
                                lightning: n ? { label: i({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: r ? { label: i({ id: 'ugc.track-description' }) } : null,
                            };
                        })(r, { withLightning: v, isUGC: r.isUGC }, W),
                        ee = (0, x.F)(),
                        et = F.hasPlus,
                        ei = !r.isRemoved && r.isAvailableForInteraction && !U,
                        ea = (0, c.c)(async () => {
                            ($ || r.isLiked || (H(!0), null == K || K()), await q(), null == E || E(r.isLiked));
                        }),
                        en = (0, c.c)((e) => {
                            e.stopPropagation();
                        }),
                        er = (0, c.c)((e) => {
                            if ((e.stopPropagation(), X())) return void e.preventDefault();
                            (V.openTrackTrailer(r.id), ee(l.DomainObjectType.Track, r.id));
                        }),
                        es = (0, s.useMemo)(() => {
                            if (ei)
                                return (0, a.jsx)('div', {
                                    onClick: en,
                                    children: (0, a.jsx)(j._, {
                                        track: r,
                                        open: Y,
                                        onOpenChange: G,
                                        placement: 'bottom',
                                        icon: (0, a.jsx)(u.t, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: R,
                                        className: (0, n.$)(S().contextMenu, { [S().contextMenu_visible]: Y }),
                                        handleRemove: D,
                                        withTrailer: M,
                                        onLikeAccepted: L,
                                        onDislikeAccepted: O,
                                        'data-test-id': d.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [en, D, Y, ei, M, r, R, L, O]);
                    return (0, a.jsxs)('div', {
                        className: (0, n.$)(S().root, S().controls, i, {
                            [S().controls_dislikedControls]: r.isDisliked,
                            [S().controls_dislikedColors]: r.isDisliked && !k,
                            [S().controls_disabled]: !r.isAvailableForInteraction,
                            [S().root_withSecondaryColor]: w,
                        }),
                        children: [
                            J && (0, a.jsx)(u.t, { 'aria-label': J.label, size: 'xxs', className: S().lightning, variant: 'lightning' }),
                            Q &&
                                (0, a.jsxs)(m.m, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, a.jsx)(u.t, {
                                            'aria-label': Q.label,
                                            size: 'xxs',
                                            className: S().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': d.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, a.jsx)(m.Z, { children: Q.label }),
                                    ],
                                }),
                            et && (0, a.jsx)('div', { className: (0, n.$)(S().item, S().downloadIcon), children: (0, a.jsx)(P, { track: r }) }),
                            D && !U && (0, a.jsx)(h, { size: 'xs', iconSize: 'xxs', className: (0, n.$)(S().item, S().removeButton), onClick: D, ariaLabel: z }),
                            ei &&
                                (0, a.jsx)(y.WithOffline, {
                                    fallback: (0, a.jsx)(A.c, {
                                        size: 'xs',
                                        iconSize: B,
                                        className: (0, n.$)(S().item, S().likeIcon),
                                        isLiked: r.isLiked,
                                        onClick: ea,
                                        disabled: !F.isAuthorized,
                                    }),
                                }),
                            (null == (t = r.trailer) ? void 0 : t.isAvailable) &&
                                r.isAvailableForInteraction &&
                                (0, a.jsx)(y.WithOffline, {
                                    fallback: (0, a.jsx)(T.k, {
                                        className: (0, n.$)(S().item, S().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: er,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, a.jsxs)('div', {
                                className: (0, n.$)(S().item, S().contextMenuWrapper),
                                children: [
                                    null !== Z &&
                                        (0, a.jsx)(p.t, {
                                            variant: 'span',
                                            className: (0, n.$)(S().duration, { [S().duration_hidden]: Y && ei }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': Z.ariaLabel,
                                            role: 'text',
                                            'data-test-id': d.Kq.track.TRACK_DURATION,
                                            children: (0, a.jsx)('span', { 'aria-hidden': 'true', children: Z.text }),
                                        }),
                                    es,
                                ],
                            }),
                        ],
                    });
                });
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        82092: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'CommonControlsBar_root__N8b0F',
                root_withSecondaryColor: 'CommonControlsBar_root_withSecondaryColor__4Y1P_',
                item: 'CommonControlsBar_item__qGErG',
                contextMenu: 'CommonControlsBar_contextMenu__EAq_c',
                contextMenu_visible: 'CommonControlsBar_contextMenu_visible__M0ry0',
                contextMenuWrapper: 'CommonControlsBar_contextMenuWrapper__XjkaL',
                lightning: 'CommonControlsBar_lightning__o7wrY',
                ugcIcon: 'CommonControlsBar_ugcIcon__OV0Cl',
                lightning_withOffset: 'CommonControlsBar_lightning_withOffset__LGvUS',
                duration: 'CommonControlsBar_duration__un38A',
                duration_hidden: 'CommonControlsBar_duration_hidden__noQ4S',
                alwaysVisibleDuration: 'CommonControlsBar_alwaysVisibleDuration__3V6gl',
                controls: 'CommonControlsBar_controls__QrogT',
                trailerIcon: 'CommonControlsBar_trailerIcon__ZHSBo',
                removeButton: 'CommonControlsBar_removeButton__35xHY',
                controls_disabled: 'CommonControlsBar_controls_disabled__0RmLo',
                explicitMark: 'CommonControlsBar_explicitMark__3I_Op',
                controls_dislikedControls: 'CommonControlsBar_controls_dislikedControls__mMjKC',
                likeIcon: 'CommonControlsBar_likeIcon__YqgZY',
                controls_dislikedColors: 'CommonControlsBar_controls_dislikedColors__h5lev',
                downloadIcon: 'CommonControlsBar_downloadIcon__2mM6m',
                popover: 'CommonControlsBar_popover__6bmNd',
            };
        },
        82474: (e, t, i) => {
            'use strict';
            i.d(t, { SearchHistoryPage: () => I });
            var a = i(88800),
                n = i(11689),
                r = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(74648),
                d = i(58390),
                c = i(17392),
                u = i(65840),
                m = i(31006),
                p = i(19696),
                _ = i(72113),
                v = i(24767),
                h = i(97674),
                g = i(71344),
                x = i(37717),
                b = i(39631),
                f = i(98427),
                A = i(46422),
                T = i(44230),
                y = i(72288),
                C = i(12342),
                N = i.n(C);
            let I = (0, r.PA)(() => {
                let e = (0, b._)(),
                    {
                        search: t,
                        user: i,
                        settings: { isMobile: r },
                    } = (0, y.g)(),
                    { setContentScrollRef: C } = (0, T.g)(),
                    { formatMessage: I } = (0, o.A)(),
                    j = (0, A.W)(),
                    k = (0, s.useRef)(!1),
                    S = (0, s.useRef)(null),
                    E = (0, x.t)(() => {
                        k.current = !0;
                    }),
                    L = t.historyPage.items.length;
                (i.isAuthorized && (0, d.notFound)(),
                    (0, s.useEffect)(() => {
                        S.current && j.canBack && S.current.focus();
                    }, [j.canBack]),
                    (0, s.useEffect)(
                        () => () => {
                            (null == k ? void 0 : k.current) ? (t.resetHistoryItems(), (k.current = !1)) : t.resetHistoryStateRequest();
                        },
                        [t],
                    ));
                let O = (0, s.useMemo)(
                        () =>
                            (0, n.A)(() => {
                                null == j || j.back();
                            }, 200),
                        [j],
                    ),
                    P = (0, u.L)(() =>
                        L
                            ? (0, a.jsx)('div', {
                                  className: N().items,
                                  children: t.historyPage.items.reduce((t, i, a) => {
                                      let n = (0, g.G)({ item: i, index: a, pageId: f.b.SEARCH, objectPosX: 1, objectPosY: t.length + 1, renderVibeControls: e });
                                      return ((0, s.isValidElement)(n) && t.push(n), t);
                                  }, []),
                              })
                            : (0, a.jsx)(v.t, {
                                  className: N().emptyHistory,
                                  variant: 'div',
                                  size: 'm',
                                  type: 'text',
                                  children: (0, a.jsx)(l.A, { id: 'search.history-empty' }),
                              }),
                    );
                return (
                    t.isHistoryReady && i.account.data.uid && (0, s.use)(t.getHistory({ userId: i.account.data.uid })),
                    (0, a.jsx)('div', {
                        className: N().root,
                        'data-test-id': c.Xk.search.SEARCH_HISTORY_PAGE,
                        children: (0, a.jsxs)(_.N, {
                            className: N().scrollContent,
                            containerClassName: N().scrollContainer,
                            ref: C,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: N().header,
                                    children: [
                                        (0, a.jsxs)('div', {
                                            className: N().title,
                                            children: [
                                                j.canBack &&
                                                    (0, a.jsx)(m.t, {
                                                        ref: S,
                                                        'aria-label': I({ id: 'navigation.go-back' }),
                                                        radius: 'round',
                                                        disabled: !j.canBack,
                                                        size: 's',
                                                        icon: (0, a.jsx)(p.t, { size: 'xxs', variant: 'arrowLeft' }),
                                                        onClick: O,
                                                    }),
                                                (0, a.jsx)(h.t, { variant: 'h2', size: r ? 'm' : 'xl', children: (0, a.jsx)(l.A, { id: 'search.history' }) }),
                                            ],
                                        }),
                                        (0, a.jsx)(m.t, {
                                            'aria-label': I({ id: 'search.clear-history' }),
                                            radius: 'xxxl',
                                            variant: 'outline',
                                            disabled: !L,
                                            size: r ? 's' : 'default',
                                            onClick: E,
                                            children: (0, a.jsx)(v.t, {
                                                variant: 'span',
                                                size: 'm',
                                                type: 'text',
                                                children: (0, a.jsx)(l.A, { id: 'search.clear-history' }),
                                            }),
                                        }),
                                    ],
                                }),
                                !t.isHistoryLoading && P,
                            ],
                        }),
                    })
                );
            });
        },
        85902: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => p });
            var a = i(88800),
                n = i(96706),
                r = i(53548),
                s = i(50987),
                o = i(19388),
                l = i(29595),
                d = i(74965),
                c = i(72288),
                u = i(66943),
                m = i(30832);
            let p = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, d.l)(),
                    [p, _] = (0, r.useState)(!1),
                    { formatMessage: v } = (0, s.A)();
                return (0, r.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, a.jsx)(u.h, { error: v({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (p) return;
                    let r = { ...(0, n.HO)(e), url: e.url, isLiked: !e.isLiked };
                    _(!0);
                    let s = await e.toggleLike();
                    (_(!1),
                        s === o.f.OK
                            ? i((0, a.jsx)(m.T, { playlist: r }), { containerId: l.u.INFO })
                            : i((0, a.jsx)(u.h, { error: v({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [t.isAuthorized, p, e, v, i]);
            };
        },
        85925: (e) => {
            e.exports = {
                root: 'VibeSmallView_root__6IYFM',
                root_radius_xs: 'VibeSmallView_root_radius_xs__hrEG3',
                root_radius_round: 'VibeSmallView_root_radius_round__t4uAR',
                root_withShadow: 'VibeSmallView_root_withShadow__HU7NP',
            };
        },
        87724: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                dateWithName: 'PodcastMeta_dateWithName__cKy0o',
                podcastMetaContainer: 'PodcastMeta_podcastMetaContainer__pFASj',
                podcastTitleContainer: 'PodcastMeta_podcastTitleContainer__p9Zja',
                podcastName: 'PodcastMeta_podcastName__iQeNK',
                progress: 'PodcastMeta_progress__5DqlO',
                progress_disabled: 'PodcastMeta_progress_disabled__KX04q',
                progress_withPreviousInfo: 'PodcastMeta_progress_withPreviousInfo__eOrCi',
                soonDate: 'PodcastMeta_soonDate__zGuG9',
                dateDisabled: 'PodcastMeta_dateDisabled__DxjtJ',
                dateDisliked: 'PodcastMeta_dateDisliked__95MlL',
            };
        },
        87762: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => r });
            var a = i(53548),
                n = i(52150);
            function r() {
                return (0, a.useContext)(n.H);
            }
        },
        89718: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => m });
            var a = i(88800),
                n = i(84961),
                r = i(74648),
                s = i(17392),
                o = i(19696),
                l = i(42551),
                d = i(81038),
                c = i(72288),
                u = i(27817);
            let m = (0, n.PA)((e) => {
                let { vibe: t, isDisabled: i, onRenameClick: n, isRenamePending: m, onPinClick: p, onExitClick: _, isExitPending: v, className: h } = e,
                    {
                        settings: { isMobile: g },
                    } = (0, c.g)();
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        !i && !g && (0, a.jsx)(u.L, { className: h, onClick: p, isPinned: null == t ? void 0 : t.isPinned }),
                        !i &&
                            !g &&
                            (0, a.jsx)(l.Dr, {
                                className: h,
                                icon: (0, a.jsx)(o.t, { variant: 'edit', size: 'xxs' }),
                                onClick: n,
                                disabled: m,
                                spinner: m ? (0, a.jsx)(d.y, { size: 'xs' }) : void 0,
                                'data-test-id': s.OA.vibe.VIBE_ROOM_CONTEXT_MENU_RENAME_BUTTON,
                                children: (0, a.jsx)(r.A, { id: 'interface-actions.rename' }),
                            }),
                        (0, a.jsx)(l.Dr, {
                            className: h,
                            icon: (0, a.jsx)(o.t, { variant: 'bucket', size: 'xxs' }),
                            onClick: _,
                            disabled: v,
                            spinner: v ? (0, a.jsx)(d.y, { size: 'xs' }) : void 0,
                            'data-test-id': s.OA.vibe.VIBE_ROOM_CONTEXT_MENU_EXIT_BUTTON,
                            children: (0, a.jsx)(r.A, { id: 'interface-actions.delete-multivibe' }),
                        }),
                    ],
                });
            });
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => v });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(17392),
                d = i(19696),
                c = i(62837),
                u = i(72288),
                m = i(94398),
                p = i(17332),
                _ = i.n(p);
            let v = (0, r.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: r, containerClassName: p, variant: v,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: h = 'xxxs',
                    ...g
                } = e,
                    { formatMessage: x } = (0, o.A)(),
                    {
                        settings: { isMobile: b },
                    } = (0, u.g)(),
                    [f, A] = (0, s.useState)(null);
                (0, s.useEffect)(() => {
                    i && i().then(A);
                }, [i, r]);
                let {
                    iconVariant: T,
                    descriptionText: y,
                    isTooltipEnabled: C,
                    ariaLabel: N,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: a, isMobile: n } = e,
                        r = (null == a ? void 0 : a.join('\n')) || '';
                    return {
                        iconVariant: ((e) => {
                            switch (e) {
                                case c.JU.E:
                                    return 'explicit';
                                case c.JU.AGE_12:
                                case c.JU.AGE_16:
                                case c.JU.AGE_18:
                                    return 'adult';
                                case c.JU.EXCLAMATION:
                            }
                            return 'exclamation';
                        })(i),
                        descriptionText: r,
                        isTooltipEnabled: !!(null == a ? void 0 : a.length) && !n,
                        ariaLabel: r.length > 0 ? r : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: v, descriptionTexts: f, isMobile: b }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = v === c.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? d.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${h})`, height: `var(--ym-icon-size-${h})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, a.jsx)(m.k, {
                    description: y,
                    placement: 'bottom-start',
                    enabled: C,
                    children: (0, a.jsx)('span', {
                        className: p,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, a.jsxs)('svg', {
                                      className: (0, n.$)(_().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': N,
                                      style: iconStyle,
                                      ...g,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, a.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, a.jsx)('text', {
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
                                : (0, a.jsx)(d.t, {
                                      className: (0, n.$)(_().explicitMark, t),
                                      'aria-label': N,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : T,
                                      size: resolvedIcon ? resolvedIcon.size : h,
                                      style: iconStyle,
                                      ...g,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        91106: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => r });
            var a = i(53548),
                n = i(50987);
            let r = () => {
                let { formatMessage: e } = (0, n.A)();
                return (0, a.useCallback)(
                    function (t) {
                        let i = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                            a = Math.floor(t / 60),
                            n = function (t) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                    a = e({ id: 'time.minutes-left' }, { minutes: t });
                                return i ? ''.concat(e({ id: 'time.left' }, { time: t }), ' ').concat(a) : a;
                            };
                        if (t < 1) return e({ id: 'time.finished' });
                        if (t < 60)
                            return (function (t) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                    a = e({ id: 'time.seconds-left' }, { seconds: t });
                                return i ? ''.concat(e({ id: 'time.left' }, { time: t }), ' ').concat(a) : a;
                            })(Math.floor(t), i);
                        if (a < 60) return n(a, i);
                        let r = Math.floor(a / 60),
                            s = a % 60,
                            o = (function (t) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                                return i ? e({ id: 'time.hours-left' }, { hours: t }) : e({ id: 'time.hours' }, { hours: t });
                            })(r, i);
                        return s > 0 ? ''.concat(o, ' ').concat(n(s)) : o;
                    },
                    [e],
                );
            };
        },
        91959: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => n });
            var a = i(58217);
            let n = (e) => {
                let { artist: t, callback: i, shouldHistoryBack: n } = e;
                return (0, a.l)({ entity: t, callback: i, modalBehavior: void 0 === n ? void 0 : { shouldHistoryBack: n }, preventDefaultWhenSafe: !0 });
            };
        },
        92152: (e) => {
            e.exports = {
                root: 'ListeningProgress_root__Rvlcn',
                text_withoutTimeLeft: 'ListeningProgress_text_withoutTimeLeft__eAmOF',
                checkIcon: 'ListeningProgress_checkIcon___yh49',
            };
        },
        92966: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => v });
            var a = i(88800),
                n = i(50987),
                r = i(18755),
                s = i(87762),
                o = i(29595),
                l = i(74965),
                d = i(72288),
                c = i(66943),
                u = i(96706),
                m = i(53548),
                p = i(19388),
                _ = i(96295);
            let v = (e) => {
                let {
                        user: t,
                        paywall: i,
                        albumCPA: { isPlusCPAEnabled: v },
                    } = (0, d.g)(),
                    { formatMessage: h } = (0, n.A)(),
                    { notify: g } = (0, l.l)(),
                    x = (() => {
                        let { notify: e } = (0, l.l)(),
                            { fullscreenPlayer: t } = (0, d.g)(),
                            [i, s] = (0, m.useState)(!1),
                            { formatMessage: v } = (0, n.A)();
                        return (0, r.c)(async (n) => {
                            let { album: r, withLink: l = !0, withNotification: d = !0 } = n;
                            if (i) return;
                            let m = { ...(0, u.HO)(r), url: r.url, isLiked: !r.isLiked };
                            s(!0);
                            let h = await r.toggleLike();
                            if ((s(!1), !d)) return;
                            let g = t.isOpened;
                            h === p.f.OK
                                ? e((0, a.jsx)(_.T, { withLink: l, album: m }), { containerId: g ? o.u.FULLSCREEN_INFO : o.u.INFO })
                                : e((0, a.jsx)(c.h, { error: v({ id: 'error-messages.error-during-action' }) }), { containerId: g ? o.u.FULLSCREEN_ERROR : o.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: b } = (0, s.T)();
                return (0, r.c)(async () => {
                    if (e)
                        return v({ pageAlbumId: b, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void i.openModal()
                            : t.isAuthorized
                              ? x({ album: e })
                              : void g((0, a.jsx)(c.h, { error: h({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                });
            };
        },
        93512: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => n });
            var a = i(51231);
            let n = (e) => {
                var t;
                if (e) return { animationUri: e.animationUri, cover: (0, a.p)(e.cover), entityType: null == (t = e.entity) ? void 0 : t.type };
            };
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => c });
            var a = i(88800),
                n = i(17392),
                r = i(24792),
                s = i(24767),
                o = i(37438),
                l = i.n(o);
            let d = { padding: 8 },
                c = (e) => {
                    let { description: t, enabled: i, title: o, placement: c = 'top', children: u } = e;
                    return (0, a.jsxs)(r.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: d,
                        flipOptions: d,
                        placement: c,
                        children: [
                            u,
                            (0, a.jsx)(r.Z, {
                                className: l().root,
                                'data-test-id': n.S7.TOOLTIP_WITH_TITLE,
                                children: (0, a.jsxs)('div', {
                                    className: l().text,
                                    children: [
                                        o && (0, a.jsx)(s.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: o }),
                                        (0, a.jsx)(s.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: l().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        95641: (e) => {
            e.exports = {
                root_withLongText: 'BaseNotificationPin_root_withLongText__BKqhi',
                title: 'BaseNotificationPin_title__46xmX',
                link: 'BaseNotificationPin_link__4EvPj',
                capitalizedEntity: 'BaseNotificationPin_capitalizedEntity__HePYm',
                text: 'BaseNotificationPin_text__LF3L_',
                image: 'BaseNotificationPin_image__O7ptT',
            };
        },
        95993: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => l });
            var a = i(53548),
                n = i(18755),
                r = i(58217),
                s = i(72288),
                o = i(85587);
            let l = (e) => {
                let { track: t, callback: i, disclaimerRejectHandler: l, trackModal: d, isCurrent: c = !1 } = e,
                    {
                        disclaimerModalState: u,
                        modals: { disclaimerModal: m },
                    } = (0, s.g)(),
                    p = (0, r.l)({ entity: d && !d.isOpened ? null : t, entityType: o.n.TRACK, callback: i, onReject: l, preventDefaultWhenSafe: !1 }),
                    _ = (0, n.c)(() => (null == d ? void 0 : d.onClose())),
                    v = m.isOpened && u.type === o.Z.REJECT && u.entityType === o.n.TRACK && u.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, a.useEffect)(() => {
                        (null == d ? void 0 : d.isOpened) && (null == t ? void 0 : t.isLegalRejected) && v && _();
                    }, [null == d ? void 0 : d.isOpened, null == t ? void 0 : t.isLegalRejected, v, _]),
                    (0, a.useEffect)(() => {
                        (null == d ? void 0 : d.isOpened) && p();
                    }, [p, null == d ? void 0 : d.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    (0, n.c)((e) => {
                        if (t && !t.isLegalRejected && t.isRestrictedByContentSettings && !c) {
                            (null == e || e.preventDefault(), u.setContentRestriction(t.restrictedContentMark), m.open());
                            return;
                        }
                        p(e);
                    })
                );
            };
        },
        96295: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var a = i(88800),
                n = i(84961),
                r = i(42729),
                s = i(5048);
            let o = (0, n.PA)((e) => {
                let { album: t, closeToast: i, withLink: n } = e,
                    o = (0, s.b)(t.type);
                return (0, a.jsx)(r.O, {
                    closeToast: i,
                    entityVariant: o,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: n,
                });
            });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 5926, 1191, 3776, 5389, 7859, 9609, 6706, 4771, 4487, 4454, 4786, 6389, 4212, 9598, 3450, 7129, 5854, 2284, 5232, 9306, 8147, 5200,
                1424, 5847, 2591, 467, 1401, 763, 2670, 7358,
            ],
            () => e((e.s = 71989)),
        ),
            (_N_E = e.O()));
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3291],
    {
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => s });
            var n = i(72288),
                a = i(97956);
            let s = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: s },
                    experiments: r,
                } = (0, n.g)();
                return (
                    !(null == s ? void 0 : s.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = r.getExperiment(a.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        9590: (e) => {
            e.exports = {
                root: 'EntityCardShimmer_root__Sh7ah',
                subcover: 'EntityCardShimmer_subcover__ESt3R',
                cover: 'EntityCardShimmer_cover__BXtjT',
                cover_round: 'EntityCardShimmer_cover_round__Ci3zW',
                cover_withSubcover: 'EntityCardShimmer_cover_withSubcover__v9l5y',
                infoContainer: 'EntityCardShimmer_infoContainer__22kYk',
                infoContainer_centered: 'EntityCardShimmer_infoContainer_centered__cxlPO',
                title: 'EntityCardShimmer_title__GQ2jX',
                title_withSubcover: 'EntityCardShimmer_title_withSubcover__lBHBC',
                content_linesCount_1: 'EntityCardShimmer_content_linesCount_1__JHlue',
                content_linesCount_2: 'EntityCardShimmer_content_linesCount_2__CMvO5',
                content_linesCount_3: 'EntityCardShimmer_content_linesCount_3__mPzav',
                content_linesCount_4: 'EntityCardShimmer_content_linesCount_4__8KtHO',
            };
        },
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => U });
            var n = i(88800),
                a = i(65724),
                s = i(84961),
                r = i(53548),
                o = i(65840),
                l = i(24792),
                c = i(24548),
                d = i(18755),
                u = i(72288),
                m = i(35994);
            let p = (e, t) => {
                let { withLink: i, separator: n } = t,
                    a = i && !e.various ? (0, m.R)(e.id) : null;
                return { artist: e, name: e.name, separator: n, link: a };
            };
            var _ = i(21010),
                f = i.n(_),
                v = i(17392),
                A = i(24767),
                S = i(91292),
                b = i(50987),
                h = i(80822),
                g = i(7600),
                C = i(78940),
                x = i(55693),
                L = i(58217);
            let N = (0, s.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: a, captionSize: s = 'm', allArtistsTitle: r, withCustomTooltip: o, hoverSettings: c } = e,
                        {
                            name: m,
                            link: p,
                            title: _,
                            ariaLabel: f,
                            tooltipText: N,
                            isTooltipEnabled: I,
                            handleNavigate: E,
                        } = ((e) => {
                            var t, i;
                            let { item: n, allArtistsTitle: a, withCustomTooltip: s } = e,
                                { formatMessage: r } = (0, b.A)(),
                                o = ((e, t) => {
                                    let { item: i, allArtistsTitle: n, withCustomTooltip: a } = e,
                                        s = n || i.name;
                                    return {
                                        ...i,
                                        title: a ? void 0 : s,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: s,
                                        isTooltipEnabled: !n && a,
                                    };
                                })({ item: n, allArtistsTitle: a, withCustomTooltip: s }, r),
                                {
                                    track: l,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                m = (0, C.Z)(null != (i = null == (t = o.link) ? void 0 : t.href) ? i : o.artist.url),
                                { sendNavigateSearchFeedback: p } = (0, x.z)(),
                                _ = (0, g.S)(),
                                f = (0, d.c)((e) => {
                                    (c && l.isOpened && l.close(), m(e));
                                }),
                                v = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: n, fullscreenPlayer: a, fullscreenVideoPlayer: s } = (0, u.g)(),
                                        { modal: r } = n;
                                    return (0, L.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), r.isOpened && (n.reset(), r.close()), a.isOpened && a.close());
                                        },
                                        onAfterHandled: () => {
                                            s.modal.isOpened && s.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: o.artist, callback: f }),
                                A = (0, d.c)((e) => {
                                    (_({ to: h.AppScreen.ArtistScreen }), null == p || p(), v(e));
                                });
                            return { ...o, handleNavigate: A };
                        })({ item: t, allArtistsTitle: r, withCustomTooltip: o });
                    return p
                        ? (0, n.jsx)(S.N, {
                              ...p,
                              'aria-label': f,
                              className: i,
                              onClick: E,
                              title: _,
                              'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, n.jsx)(l.m, {
                                  enabled: I,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: N,
                                  hoverSettings: c,
                                  children: (0, n.jsx)(A.t, { variant: 'span', type: 'entity', size: s, weight: 'medium', className: a, children: m }),
                              }),
                          })
                        : (0, n.jsx)(l.m, {
                              enabled: I,
                              offsetOptions: 4,
                              placement: 'top',
                              text: N,
                              hoverSettings: c,
                              children: (0, n.jsx)(A.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: s,
                                  weight: 'medium',
                                  className: a,
                                  title: _,
                                  'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: m,
                              }),
                          });
                }),
                I = (e) => {
                    let { group: t, linkClassName: i, captionClassName: a, captionSize: s, allArtistsTitle: o, withCustomTooltip: l, hoverSettings: c } = e;
                    return (0, n.jsxs)(n.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, n.jsx)(N, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: a,
                                captionSize: s,
                                allArtistsTitle: o,
                                withCustomTooltip: l,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, n.jsxs)(
                                    r.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, n.jsx)(N, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: a,
                                                captionSize: s,
                                                allArtistsTitle: o,
                                                withCustomTooltip: l,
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
            var E = i(74648),
                T = i(59583);
            let y = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: s } = e;
                return (0, n.jsxs)(n.Fragment, {
                    children: [
                        ' ',
                        (0, n.jsx)(T.N, {
                            role: 'button',
                            href: '',
                            className: (0, a.$)(f().spoiler, i),
                            onClick: s,
                            rel: 'nofollow',
                            'data-test-id': v.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, n.jsx)(E.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var j = i(61013),
                k = i(87819),
                P = i(40634),
                O = i(48468),
                R = i.n(O);
            let B = (0, s.PA)((e) => {
                    let { label: t, artists: i, forwardRef: a } = e;
                    return (0, n.jsxs)(l.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, k.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, n.jsx)('div', { ref: a, children: t }),
                            (0, n.jsx)(l.Z, { className: R().tooltipContent, children: i.map((e) => (0, n.jsx)(P.V, { artist: e, className: R().artistItem }, e.id)) }),
                        ],
                    });
                }),
                w = (0, r.forwardRef)((e, t) => (0, n.jsx)(B, { forwardRef: t, ...e }));
            var D = i(42551),
                M = i(70396),
                z = i.n(M);
            let W = (0, s.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: s } = (0, b.A)();
                    return (0, n.jsx)(D.W1, {
                        isMobile: !0,
                        className: (0, a.$)(z().root, z().important),
                        label: t,
                        ariaLabel: s({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, n.jsx)(P.V, { artist: e }, e.id)),
                    });
                }),
                F = (0, s.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: a } = e,
                        [s, l] = (0, r.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        m = (0, d.c)(() => {
                            let e = a.current;
                            e && l(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        p = (0, o.L)(() =>
                            (0, j.A)(() => {
                                m();
                            }, 100),
                        );
                    if (
                        ((0, r.useEffect)(
                            () => (
                                window.addEventListener('resize', p),
                                m(),
                                () => {
                                    window.removeEventListener('resize', p);
                                }
                            ),
                            [p, m],
                        ),
                        (0, r.useEffect)(() => {
                            m();
                        }, [t, m]),
                        0 !== t.length)
                    )
                        return (s || c) && (!c || 1 !== t.length) ? (c ? (0, n.jsx)(W, { artists: t, label: i }) : (0, n.jsx)(w, { artists: t, label: i })) : i;
                }),
                U = (0, s.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: s,
                            linkClassName: m,
                            captionClassName: _,
                            captionSize: v,
                            variant: A = 'breakAll',
                            spoilerComponent: S,
                            ...b
                        } = e,
                        h = ((e) => {
                            var t, i, n;
                            let { separator: a, visibleArtistsCount: s, withLink: o, withComposer: l, artistIdWithoutLink: c, withContextMenu: m } = e,
                                _ = null != (t = e.artists) ? t : [],
                                f = null == (i = e.withAllArtistsTitle) || i,
                                v = null == (n = e.withCustomTooltip) || n,
                                A = (0, r.useRef)(null),
                                [S, b] = (0, r.useState)(!1),
                                {
                                    settings: { isMobile: h },
                                } = (0, u.g)(),
                                g = ((!h || 1 === _.length) && m) || !m,
                                C = ((e, t) => {
                                    var i, n, a;
                                    let s = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        r = null == (n = null == t ? void 0 : t.withLink) || n,
                                        o = null != (a = null == t ? void 0 : t.separator) ? a : ', ',
                                        l = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(o),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: n } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => n || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: s, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: n, separator: a, isFirst: s } = t;
                                                return {
                                                    primary: p(e, { withLink: n, separator: s ? void 0 : a }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = a ? e.separator : '';
                                                        return p(e, { withLink: n, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: r && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: o, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: l,
                                        hiddenArtistsCount: d,
                                    };
                                })(_, { separator: a, visibleArtistsCount: S ? void 0 : s, withComposer: l, withLink: !!g && o, artistIdWithoutLink: c }),
                                x = f ? C.allArtistsTitle : '',
                                L = (0, d.c)((e) => {
                                    (b(!0), e.preventDefault());
                                });
                            return {
                                artists: _,
                                groups: C.groups,
                                hiddenArtistsCount: C.hiddenArtistsCount,
                                allArtistsTitle: x,
                                withCustomTooltip: v,
                                withContextMenu: m,
                                labelRef: A,
                                handleOnSpoilerClick: L,
                                isTooltipEnabled: !!x && v && !m && !h,
                                title: !x || v || m ? void 0 : x,
                            };
                        })(b),
                        g = (0, o.L)(() =>
                            h.hiddenArtistsCount <= 0
                                ? null
                                : (0, r.isValidElement)(S)
                                  ? S
                                  : (0, n.jsx)(y, { spoilerClassName: s, spoilerArtistsCount: h.hiddenArtistsCount, handleOnSpoilerClick: h.handleOnSpoilerClick }),
                        ),
                        C = (0, n.jsx)(l.m, {
                            referenceRef: h.labelRef,
                            enabled: h.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: h.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, n.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, a.$)(f().root, f()['root_variant_'.concat(A)], { [f().root_clamp]: i && i > 0, [f().ellipsis]: !i }, t),
                                title: h.title,
                                children: [
                                    h.groups.map((e) =>
                                        (0, n.jsx)(
                                            I,
                                            {
                                                group: e,
                                                linkClassName: m,
                                                captionClassName: _,
                                                captionSize: v,
                                                allArtistsTitle: h.allArtistsTitle,
                                                withCustomTooltip: h.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    g,
                                ],
                            }),
                        });
                    return h.withContextMenu ? (0, n.jsx)(F, { labelRef: h.labelRef, artists: h.artists, label: C }) : C;
                });
        },
        21010: (e) => {
            e.exports = {
                root_clamp: 'SeparatedArtists_root_clamp__SyvjM',
                root_variant_breakAll: 'SeparatedArtists_root_variant_breakAll__34YbW',
                root_variant_breakWord: 'SeparatedArtists_root_variant_breakWord__1sziE',
                ellipsis: 'SeparatedArtists_ellipsis__0SUCv',
            };
        },
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => n });
            let n = { delay: { open: 1e3, close: 0 } };
        },
        27262: (e) => {
            e.exports = {
                animation_scaled: 'PinButton_animation_scaled__Aj6LA',
                scale: 'PinButton_scale__nyvJS',
                animation_unscaled: 'PinButton_animation_unscaled__QM3sC',
                unscale: 'PinButton_unscale__a8LwS',
            };
        },
        27817: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => u });
            var n = i(88800),
                a = i(84961),
                s = i(53548),
                r = i(74648),
                o = i(17392),
                l = i(19696),
                c = i(42551),
                d = i(72288);
            let u = (0, a.PA)((e) => {
                let { isPinned: t, onClick: i, disabled: a, className: u, iconClassName: m } = e,
                    { user: p } = (0, d.g)(),
                    _ = t ? 'unpin' : 'pin',
                    f = t ? o.S7.CONTEXT_MENU_UNPIN_BUTTON : o.S7.CONTEXT_MENU_PIN_BUTTON,
                    v = (0, s.useMemo)(() => (t ? (0, n.jsx)(r.A, { id: 'interface-actions.unpin' }) : (0, n.jsx)(r.A, { id: 'interface-actions.pin' })), [t]);
                return (0, n.jsx)(c.Dr, {
                    className: u,
                    onClick: i,
                    icon: (0, n.jsx)(l.t, { className: m, variant: _, size: 'xxs' }),
                    'data-test-id': f,
                    disabled: a || !p.isAuthorized,
                    children: v,
                });
            });
        },
        33719: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => h });
            var n = i(88800),
                a = i(65724),
                s = i(53548),
                r = i(17392),
                o = i(74402),
                l = i(12737),
                c = i(24767),
                d = i(50987),
                u = i(74648),
                m = i(18755),
                p = i(15077),
                _ = i(72288),
                f = i(97956),
                v = i(91292),
                A = i(59304),
                S = i(95641),
                b = i.n(S);
            let h = (e) => {
                let {
                        closeToast: t,
                        className: i,
                        coverUri: S,
                        entityTitle: h,
                        entityDescription: g,
                        entityVariant: C,
                        entityUrl: x,
                        customCover: L,
                        radius: N,
                        isPinned: I,
                    } = e,
                    E = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, _.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: a, values: s, entityTitle: r, entityDescription: o } = i;
                            switch (a) {
                                case p.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.album-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: r }),
                                    };
                                case p.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: r }),
                                    };
                                case p.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: r }),
                                    };
                                case p.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.podcast-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: r }),
                                    };
                                case p.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.playlist-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: r }),
                                    };
                                case p.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.artist-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: r }),
                                    };
                                case p.c.VIBE:
                                    if (!t.checkExperiment(f.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, n.jsx)(u.A, { id: 'notifications-info.my-vibe-pinned-in-menu', values: s }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-pinned-in-menu' }, { entity: r }),
                                        };
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.entity-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.entity-pinned-in-menu' }, { entity: r, description: o }),
                                    };
                            }
                        });
                    })(),
                    T = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, _.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: a, values: s, entityTitle: r, entityDescription: o } = i;
                            switch (a) {
                                case p.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.album-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: r }),
                                    };
                                case p.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: r }),
                                    };
                                case p.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: r }),
                                    };
                                case p.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: r }),
                                    };
                                case p.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: r }),
                                    };
                                case p.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.artist-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: r }),
                                    };
                                case p.c.VIBE:
                                    if (!t.checkExperiment(f.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, n.jsx)(u.A, { id: 'notifications-info.my-vibe-unpinned-from-menu', values: s }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-unpinned-from-menu' }, { entity: r }),
                                        };
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.entity-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.entity-unpinned-from-menu' }, { entity: r, description: o }),
                                    };
                            }
                        });
                    })(),
                    y = (0, s.useMemo)(
                        () =>
                            x
                                ? (0, n.jsx)(v.N, {
                                      className: b().link,
                                      href: x,
                                      title: h,
                                      children: (0, n.jsxs)(c.t, {
                                          className: b().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', h, '\xa0'],
                                      }),
                                  })
                                : (0, n.jsxs)(c.t, {
                                      className: b().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: h,
                                      children: ['\xa0', h, '\xa0'],
                                  }),
                        [h, x],
                    ),
                    j = (0, s.useMemo)(
                        () => L || (0, n.jsx)(o._, { className: b().image, src: S, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [S, L],
                    ),
                    k = (0, s.useMemo)(() => {
                        let e = { entity: y, description: g };
                        return I
                            ? E({ entityVariant: C, values: e, entityTitle: h, entityDescription: g })
                            : T({ entityVariant: C, values: e, entityTitle: h, entityDescription: g });
                    }, [y, g, I, T, C, h, E]);
                return (0, n.jsx)(A.$, {
                    className: (0, a.$)(b().root, { [b().root_withLongText]: C === p.c.AUDIOBOOK }, i),
                    closeToast: t,
                    cover: j,
                    message: (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)(l.t, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': k.ariaLabel }) }),
                            (0, n.jsx)(c.t, {
                                className: b().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': r.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: k.caption,
                            }),
                        ],
                    }),
                    coverRadius: N,
                });
            };
        },
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => a });
            var n = i(67174);
            let a = (e) => (0, n.u)('/artist/:artistId', { params: { artistId: e } });
        },
        36207: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => r });
            var n = i(88800),
                a = i(50987),
                s = i(24792);
            let r = (e) => {
                let { children: t } = e,
                    { formatMessage: i } = (0, a.A)();
                return (0, n.jsx)(s.m, {
                    placement: 'top',
                    offsetOptions: 8,
                    hoverSettings: { delay: { open: 500, close: 0 } },
                    text: i({ id: 'entity-names.trailer' }),
                    isFocusEnabled: !1,
                    children: t,
                });
            };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => s });
            var n = i(53548);
            i(30282);
            var a = i(58390);
            let s = (e) => {
                let t = (0, a.usePathname)(),
                    [i, s] = (0, n.useState)(!1);
                ((0, n.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, n.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), s(!0));
                    }, [e, i, t]));
            };
        },
        37770: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => c });
            var n = i(88800),
                a = i(65724),
                s = i(17392),
                r = i(1952),
                o = i(9590),
                l = i.n(o);
            let c = (e) => {
                let {
                    isActive: t,
                    className: i,
                    shimmerClassName: o,
                    round: c,
                    'aria-label': d,
                    centered: u,
                    withInfo: m = !0,
                    linesCount: p = 3,
                    withSubcover: _,
                    radius: f = 'l',
                } = e;
                return (0, n.jsxs)('div', {
                    'aria-label': d,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, a.$)(l().root, i),
                    'data-test-id': s.S7.ENTITY_CARD_SHIMMER,
                    children: [
                        _ && (0, n.jsx)(r.W, { isActive: t, className: l().subcover, radius: 'l' }),
                        (0, n.jsx)(r.W, { isActive: t, className: (0, a.$)(l().cover, o, { [l().cover_round]: c, [l().cover_withSubcover]: _ }), radius: f }),
                        m &&
                            (0, n.jsx)('div', {
                                className: (0, a.$)(l().infoContainer, l()['content_linesCount_'.concat(p)], { [l().infoContainer_centered]: u }),
                                children: (0, n.jsx)(r.W, { isActive: t, className: (0, a.$)(l().title, { [l().title_withSubcover]: _ }), radius: 's' }),
                            }),
                    ],
                });
            };
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => b });
            var n = i(88800),
                a = i(65724),
                s = i(84961),
                r = i(53548),
                o = i(80822),
                l = i(7600),
                c = i(17392),
                d = i(18755),
                u = i(74402),
                m = i(42551),
                p = i(15757),
                _ = i(24767),
                f = i(78940),
                v = i(72288),
                A = i(80932),
                S = i.n(A);
            let b = (0, s.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: s } = (0, v.g)(),
                    A = (0, f.Z)(t.url),
                    h = (0, l.S)(),
                    g = (0, r.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, n.jsx)(b, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    C = (0, d.c)((e) => {
                        (s.isOpened && s.close(), h({ to: o.AppScreen.ArtistScreen }), A(e));
                    });
                return (0, n.jsxs)(n.Fragment, {
                    children: [
                        (0, n.jsxs)(m.Dr, {
                            className: (0, a.$)(S().root, i),
                            onClick: C,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, n.jsx)(p.t, {
                                    radius: 'round',
                                    className: S().cover,
                                    children: (0, n.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: S().image }),
                                }),
                                (0, n.jsx)(_.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        g,
                    ],
                });
            });
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var n = i(88800),
                a = i(53548),
                s = i(50987),
                r = i(17392),
                o = i(31006),
                l = i(19696),
                c = i(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: a,
                            radius: d,
                            iconSize: u,
                            disabled: m,
                            onClick: p,
                            iconClassName: _,
                            className: f,
                            forwardRef: v,
                            style: A,
                            children: S,
                        } = e,
                        { formatMessage: b } = (0, s.A)(),
                        h = b({ id: 'trailer.button-aria-label' });
                    return (0, n.jsx)(o.t, {
                        className: f,
                        color: 'secondary',
                        radius: d,
                        size: a,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': h,
                        onClick: p,
                        ref: v,
                        icon: (0, n.jsx)(l.t, { variant: 'trailer', size: u, className: _ }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: A,
                        'data-test-id': r.S7.TRAILER_BUTTON,
                        children: S,
                    });
                },
                u = (0, a.forwardRef)((e, t) => (0, n.jsx)(d, { forwardRef: t, ...e }));
        },
        56862: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => f });
            var n = i(88800),
                a = i(65724),
                s = i(84961),
                r = i(53548),
                o = i(50987),
                l = i(17392),
                c = i(10889),
                d = i(31006),
                u = i(19696),
                m = i(72288),
                p = i(27262),
                _ = i.n(p);
            let f = (0, s.PA)((e) => {
                let { isPinned: t, onClick: i, className: s, size: p = 's', iconSize: f = 'xxs', withScaleAnimation: v = !0, withRipple: A, isDisabled: S } = e,
                    { user: b } = (0, m.g)(),
                    { formatMessage: h } = (0, o.A)(),
                    { scaleAnimation: g, unscaleAnimation: C, handleAnimationEnd: x, handleClick: L } = (0, c.C)({ shouldStartFromUnscale: t, onClick: i, isEnabled: v }),
                    N = t ? 'pin_filled' : 'pin',
                    I = (0, r.useMemo)(() => (t ? h({ id: 'interface-actions.unpin' }) : h({ id: 'interface-actions.pin' })), [h, t]);
                return (0, n.jsx)(d.t, {
                    className: (0, a.$)(_().root, { [_().animation_scaled]: g, [_().animation_unscaled]: C }, s),
                    onAnimationEnd: x,
                    variant: 'default',
                    color: 'secondary',
                    onClick: L,
                    'aria-label': I,
                    'aria-pressed': t,
                    size: p,
                    withRipple: A,
                    radius: 'round',
                    disabled: S || !b.isAuthorized,
                    icon: (0, n.jsx)(u.t, { className: _().icon, variant: N, size: f }),
                    'data-test-id': l.S7.PIN_BUTTON,
                });
            });
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => _ });
            var n = i(53548),
                a = i(80822),
                s = i(78299),
                r = i(97342),
                o = i(98708),
                l = i(64179),
                c = i(21646),
                d = i(58779),
                u = i(98427);
            let m = {
                    [u.b.HOME]: a.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: a.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: a.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: a.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: a.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: a.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: a.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: a.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: a.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: a.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: a.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: a.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: a.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: a.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: a.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: a.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: a.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: a.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: a.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: a.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: a.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: a.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                p = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                _ = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, o.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, l.g)(),
                        { screen: d, block: u, object: _, tab: f } = (0, c.j)(),
                        v = null == d ? void 0 : d.pageIdForFrom,
                        A = null == d ? void 0 : d.pageId,
                        { tabId: S, tabPos: b, isTabSelectedByDefault: h } = null != f ? f : {},
                        { blockId: g, blockType: C, blockPosX: x, blockPosY: L, objectsCount: N } = null != u ? u : {},
                        { objectType: I, objectId: E, objectPosX: T, objectPosY: y } = null != _ ? _ : {},
                        j = null == d ? void 0 : d.skeletonId;
                    return (0, n.useCallback)(
                        (e, n) => {
                            if (t && void 0 !== i && v)
                                if (p.some((e) => e === v)) {
                                    if (void 0 === C || void 0 === g || void 0 === I || void 0 === E) return;
                                    let e = m[v];
                                    if (!e) return;
                                    let n = {
                                        hash: i,
                                        pageId: e,
                                        tabId: S,
                                        tabPos: b,
                                        entityType: C,
                                        entityId: g,
                                        entityPosX: x,
                                        entityPosY: L,
                                        isTabSelectedByDefault: h,
                                        objectsCount: N,
                                        objectType: I,
                                        objectId: E,
                                        objectPosX: T,
                                        objectPosY: y,
                                        from: e,
                                        to: a.AppScreen.TrailerScreen,
                                    };
                                    if ((j && (n.skeletonId = j), Object.values(n).some((e) => void 0 === e))) return;
                                    (0, s.QS)(t, n);
                                } else {
                                    if (!A) return;
                                    let s = { hash: i, pageId: A, mainObjectType: e, mainObjectId: n, from: A, to: a.AppScreen.TrailerScreen };
                                    if (Object.values(s).some((e) => void 0 === e)) return;
                                    (0, r.Mu)(t, s);
                                }
                        },
                        [g, x, L, C, i, h, t, E, T, y, I, N, v, A, j, S, b],
                    );
                });
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => u });
            var n = i(88800),
                a = i(61013),
                s = i(84961),
                r = i(53548),
                o = i(5332),
                l = i(72288),
                c = i(63807);
            let d = (e) => {
                    let { element: t, scrollTop: i, isMobile: n } = e,
                        a = 0.6 * t.clientHeight;
                    return i + (n ? 60 : 76) >= t.offsetTop + a;
                },
                u = (0, s.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: s = '', headerElement: u, headerThreshold: m, shouldHideHeader: p } = e,
                        [_, f] = (0, r.useState)(s),
                        [v, A] = (0, r.useState)(null),
                        [S, b] = (0, r.useState)(null),
                        [h, g] = (0, r.useState)(null),
                        [C, x] = (0, r.useState)(!1),
                        [L, N] = (0, r.useState)(!1),
                        [I, E] = (0, r.useState)(!1),
                        [T, y] = (0, r.useState)(!1),
                        {
                            settings: { isMobile: j },
                        } = (0, l.g)();
                    (0, r.useLayoutEffect)(() => {
                        f(s);
                    }, [s]);
                    let k = (0, r.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let n = (e) => {
                            (E(e > t),
                                p && y(e > 30),
                                (null == v ? void 0 : v.current) && x(d({ element: null == v ? void 0 : v.current, scrollTop: e, isMobile: j })),
                                (null == S ? void 0 : S.current) && N(d({ element: null == S ? void 0 : S.current, scrollTop: e, isMobile: j })));
                        };
                        j ? n(window.scrollY) : i && n(i.scrollTop);
                    }, [m, u, j, p, v, S, i]);
                    (0, r.useEffect)(() => {
                        j ? 0 === window.scrollY && E(!1) : (i && 0 !== i.scrollTop) || E(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, j]);
                    let P = (0, r.useMemo)(() => (j ? { onScroll: (0, a.A)(k, 200) } : { onScroll: (0, a.A)(k, 200), elementRef: i }), [k, i, j]);
                    (0, o.L)(P);
                    let O = (0, r.useMemo)(
                        () => ({
                            title: _,
                            setTitle: f,
                            titleElement: v,
                            scrollElement: j ? null : i,
                            setTitleElement: A,
                            childElement: S,
                            setChildElement: b,
                            child: h,
                            setChild: g,
                            isScrolledChild: L,
                            isScrolledTitle: C,
                            isScrolling: I,
                            isHeaderHidden: T,
                        }),
                        [_, C, v, i, I, j, h, S, L, T],
                    );
                    return (0, n.jsx)(c.B.Provider, { value: O, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        84218: (e) => {
            e.exports = { icon: 'CardLikes_icon__l95lW', root: 'CardLikes_root__g8ala' };
        },
        86298: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => m });
            var n = i(88800),
                a = i(65724),
                s = i(50987),
                r = i(17392),
                o = i(31006),
                l = i(19696),
                c = i(24767),
                d = i(84218),
                u = i.n(d);
            let m = (e) => {
                let { className: t, isLiked: i, likesCount: d, handleLikeClick: m, ariaLabel: p } = e,
                    { formatNumber: _ } = (0, s.A)();
                return (0, n.jsx)(o.t, {
                    className: (0, a.$)(u().root, t),
                    onClick: m,
                    variant: 'text',
                    withRipple: !1,
                    icon: (0, n.jsx)(l.t, { variant: i ? 'likedVariant' : 'likeVariant', size: 'xxs', className: u().icon }),
                    'aria-label': p,
                    'data-test-id': r.S7.CARD_LIKES,
                    children: (0, n.jsx)(c.t, { variant: 'div', size: 's', type: 'entity', weight: 'medium', children: _(d) }),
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
    },
]);

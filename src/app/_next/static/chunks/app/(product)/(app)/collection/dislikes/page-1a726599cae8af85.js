(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2232, 2837],
    {
        108: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => s });
            var n = i(50987),
                a = i(64485);
            let s = (e, t) => {
                let { formatMessage: i } = (0, n.A)();
                if (e)
                    switch (t) {
                        case a._.AUDIOBOOK:
                            return i({ id: 'non-music.shelf-unsubscribe' });
                        case a._.FAIRY_TALE:
                            return i({ id: 'interface-actions.do-not-like' });
                        default:
                            return i({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case a._.AUDIOBOOK:
                        return i({ id: 'non-music.shelf-subscribe' });
                    case a._.FAIRY_TALE:
                        return i({ id: 'interface-actions.like' });
                    default:
                        return i({ id: 'interface-actions.subscribe' });
                }
            };
        },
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
        5048: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => s });
            var n = i(64485),
                a = i(15077);
            let s = (e) => {
                switch (e) {
                    case n._.PODCAST:
                        return a.c.PODCAST;
                    case n._.AUDIOBOOK:
                        return a.c.AUDIOBOOK;
                    case n._.FAIRY_TALE:
                        return a.c.FAIRY_TALE;
                    default:
                        return a.c.ALBUM;
                }
            };
        },
        6668: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => s });
            var n = i(53548),
                a = i(18755);
            let s = () => {
                let e = (0, n.useRef)(new Map());
                return (
                    (0, n.useLayoutEffect)(
                        () => (
                            e.current.size > 0 && e.current.clear(),
                            () => {
                                e.current.clear();
                            }
                        ),
                        [],
                    ),
                    (0, a.c)((t, i) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, i), i)))
                );
            };
        },
        7628: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => _ });
            var n = i(88800),
                a = i(74648),
                s = i(58390),
                r = i(17392),
                o = i(18755),
                l = i(31006),
                c = i(24767),
                d = i(99890),
                u = i(4086),
                m = i(41928);
            let _ = (e) => {
                let { size: t = 'm', variant: i = 'default', color: _ = 'primary', withRipple: h = !0, buttonText: p, isBlock: v, key: b, className: x } = e,
                    f = (0, s.useRouter)(),
                    g = (0, m.N)().get(u.QG),
                    A = (0, o.c)(() => {
                        g.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), f.push(g.authorizationUrl));
                    });
                return (0, n.jsx)(
                    l.t,
                    {
                        onClick: A,
                        className: x,
                        isBlock: v,
                        color: _,
                        variant: i,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': r.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, n.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, n.jsx)(a.A, { id: 'authorization.enter-button' }) }),
                    },
                    b,
                );
            };
        },
        8273: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => l });
            var n = i(88800),
                a = i(65724),
                s = i(1952),
                r = i(34411),
                o = i.n(r);
            let l = (e) => {
                let { isActive: t, count: i = 2, className: r, width: l } = e;
                return (0, n.jsx)('div', {
                    className: (0, a.$)(o().root, r),
                    children: Array.from({ length: i }, (e, i) => (0, n.jsx)(s.W, { isActive: t, width: l, className: o().cover, radius: 'round' }, i)),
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
        10829: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => x });
            var n = i(88800),
                a = i(65724),
                s = i(84961),
                r = i(53548),
                o = i(17392),
                l = i(34126),
                c = i(39079),
                d = i(72288),
                u = i(39267),
                m = i(13619),
                _ = i(73805),
                h = i(15232),
                p = i(56712),
                v = i(26243),
                b = i.n(v);
            let x = (0, s.PA)((e) => {
                var t;
                let {
                        track: i,
                        playContextParams: s,
                        className: v,
                        withDNDBlock: x,
                        isDragging: f,
                        draggingClassName: g,
                        ignoreDislikedStyles: A,
                        withSecondaryColor: C,
                        handleRemove: T,
                        withDislike: S,
                        withTrailer: k = !0,
                        beforeTitle: y,
                        removeButtonAriaLabel: I,
                        hideControls: j,
                    } = e,
                    N = (0, c.D)({ playContextParams: s, entityId: i.entityId }),
                    {
                        settings: { isMobile: E },
                    } = (0, d.g)(),
                    L = (0, l.X)(i.trackSource, { isMobile: E }),
                    O = (0, r.useCallback)(
                        (e) =>
                            (0, n.jsx)(u.q, {
                                hasContentRestrictionModalAccess: i.isAvailable && i.isRestrictedByContentSettings,
                                isAvailable: i.isAvailableForInteraction,
                                isDisliked: i.isDisliked,
                                coverUri: i.coverUri,
                                title: i.title,
                                className: b().playButtonCell,
                                ignoreDislikedStyles: A,
                                radius: 'xs',
                                ...e,
                            }),
                        [A, i.coverUri, i.isAvailable, i.isRestrictedByContentSettings, i.isAvailableForInteraction, i.isDisliked, i.title],
                    );
                return (0, n.jsx)(p.C, {
                    className: (0, a.$)(v, { [b().trackWithDots]: x, [b().important]: x }),
                    track: i,
                    beforeBlock: x ? (0, n.jsx)(m.O, { className: (0, a.$)(b().dots, g), isDragging: f }) : void 0,
                    meta: (0, n.jsx)(h.j, { withArtistLink: L, beforeTitle: y, track: i, ignoreDislikedStyles: A, withSecondaryColor: C }),
                    playButtonCellRender: O,
                    controls: (0, n.jsx)(_.Q, {
                        track: i,
                        className: b().controlsBarCell,
                        ignoreDislikedStyles: A,
                        utmLink: null == (t = s.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: C,
                        handleRemove: T,
                        withDislike: S,
                        withTrailer: k,
                        removeButtonAriaLabel: I,
                        hideControls: j,
                    }),
                    ...N,
                    'data-test-id': o.Kq.track.TRACK_PLAYLIST,
                });
            });
        },
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => F });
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
            let _ = (e, t) => {
                let { withLink: i, separator: n } = t,
                    a = i && !e.various ? (0, m.R)(e.id) : null;
                return { artist: e, name: e.name, separator: n, link: a };
            };
            var h = i(21010),
                p = i.n(h),
                v = i(17392),
                b = i(24767),
                x = i(91292),
                f = i(50987),
                g = i(80822),
                A = i(7600),
                C = i(78940),
                T = i(55693),
                S = i(58217);
            let k = (0, s.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: a, captionSize: s = 'm', allArtistsTitle: r, withCustomTooltip: o, hoverSettings: c } = e,
                        {
                            name: m,
                            link: _,
                            title: h,
                            ariaLabel: p,
                            tooltipText: k,
                            isTooltipEnabled: y,
                            handleNavigate: I,
                        } = ((e) => {
                            var t, i;
                            let { item: n, allArtistsTitle: a, withCustomTooltip: s } = e,
                                { formatMessage: r } = (0, f.A)(),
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
                                { sendNavigateSearchFeedback: _ } = (0, T.z)(),
                                h = (0, A.S)(),
                                p = (0, d.c)((e) => {
                                    (c && l.isOpened && l.close(), m(e));
                                }),
                                v = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: n, fullscreenPlayer: a, fullscreenVideoPlayer: s } = (0, u.g)(),
                                        { modal: r } = n;
                                    return (0, S.l)({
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
                                })({ artist: o.artist, callback: p }),
                                b = (0, d.c)((e) => {
                                    (h({ to: g.AppScreen.ArtistScreen }), null == _ || _(), v(e));
                                });
                            return { ...o, handleNavigate: b };
                        })({ item: t, allArtistsTitle: r, withCustomTooltip: o });
                    return _
                        ? (0, n.jsx)(x.N, {
                              ..._,
                              'aria-label': p,
                              className: i,
                              onClick: I,
                              title: h,
                              'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, n.jsx)(l.m, {
                                  enabled: y,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: k,
                                  hoverSettings: c,
                                  children: (0, n.jsx)(b.t, { variant: 'span', type: 'entity', size: s, weight: 'medium', className: a, children: m }),
                              }),
                          })
                        : (0, n.jsx)(l.m, {
                              enabled: y,
                              offsetOptions: 4,
                              placement: 'top',
                              text: k,
                              hoverSettings: c,
                              children: (0, n.jsx)(b.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: s,
                                  weight: 'medium',
                                  className: a,
                                  title: h,
                                  'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: m,
                              }),
                          });
                }),
                y = (e) => {
                    let { group: t, linkClassName: i, captionClassName: a, captionSize: s, allArtistsTitle: o, withCustomTooltip: l, hoverSettings: c } = e;
                    return (0, n.jsxs)(n.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, n.jsx)(k, {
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
                                            (0, n.jsx)(k, {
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
            var I = i(74648),
                j = i(59583);
            let N = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: s } = e;
                return (0, n.jsxs)(n.Fragment, {
                    children: [
                        ' ',
                        (0, n.jsx)(j.N, {
                            role: 'button',
                            href: '',
                            className: (0, a.$)(p().spoiler, i),
                            onClick: s,
                            rel: 'nofollow',
                            'data-test-id': v.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, n.jsx)(I.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var E = i(61013),
                L = i(87819),
                O = i(40634),
                w = i(48468),
                P = i.n(w);
            let R = (0, s.PA)((e) => {
                    let { label: t, artists: i, forwardRef: a } = e;
                    return (0, n.jsxs)(l.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, L.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, n.jsx)('div', { ref: a, children: t }),
                            (0, n.jsx)(l.Z, { className: P().tooltipContent, children: i.map((e) => (0, n.jsx)(O.V, { artist: e, className: P().artistItem }, e.id)) }),
                        ],
                    });
                }),
                D = (0, r.forwardRef)((e, t) => (0, n.jsx)(R, { forwardRef: t, ...e }));
            var B = i(42551),
                M = i(70396),
                z = i.n(M);
            let U = (0, s.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: s } = (0, f.A)();
                    return (0, n.jsx)(B.W1, {
                        isMobile: !0,
                        className: (0, a.$)(z().root, z().important),
                        label: t,
                        ariaLabel: s({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, n.jsx)(O.V, { artist: e }, e.id)),
                    });
                }),
                W = (0, s.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: a } = e,
                        [s, l] = (0, r.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        m = (0, d.c)(() => {
                            let e = a.current;
                            e && l(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        _ = (0, o.L)(() =>
                            (0, E.A)(() => {
                                m();
                            }, 100),
                        );
                    if (
                        ((0, r.useEffect)(
                            () => (
                                window.addEventListener('resize', _),
                                m(),
                                () => {
                                    window.removeEventListener('resize', _);
                                }
                            ),
                            [_, m],
                        ),
                        (0, r.useEffect)(() => {
                            m();
                        }, [t, m]),
                        0 !== t.length)
                    )
                        return (s || c) && (!c || 1 !== t.length) ? (c ? (0, n.jsx)(U, { artists: t, label: i }) : (0, n.jsx)(D, { artists: t, label: i })) : i;
                }),
                F = (0, s.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: s,
                            linkClassName: m,
                            captionClassName: h,
                            captionSize: v,
                            variant: b = 'breakAll',
                            spoilerComponent: x,
                            ...f
                        } = e,
                        g = ((e) => {
                            var t, i, n;
                            let { separator: a, visibleArtistsCount: s, withLink: o, withComposer: l, artistIdWithoutLink: c, withContextMenu: m } = e,
                                h = null != (t = e.artists) ? t : [],
                                p = null == (i = e.withAllArtistsTitle) || i,
                                v = null == (n = e.withCustomTooltip) || n,
                                b = (0, r.useRef)(null),
                                [x, f] = (0, r.useState)(!1),
                                {
                                    settings: { isMobile: g },
                                } = (0, u.g)(),
                                A = ((!g || 1 === h.length) && m) || !m,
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
                                                    primary: _(e, { withLink: n, separator: s ? void 0 : a }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = a ? e.separator : '';
                                                        return _(e, { withLink: n, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: r && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: o, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: l,
                                        hiddenArtistsCount: d,
                                    };
                                })(h, { separator: a, visibleArtistsCount: x ? void 0 : s, withComposer: l, withLink: !!A && o, artistIdWithoutLink: c }),
                                T = p ? C.allArtistsTitle : '',
                                S = (0, d.c)((e) => {
                                    (f(!0), e.preventDefault());
                                });
                            return {
                                artists: h,
                                groups: C.groups,
                                hiddenArtistsCount: C.hiddenArtistsCount,
                                allArtistsTitle: T,
                                withCustomTooltip: v,
                                withContextMenu: m,
                                labelRef: b,
                                handleOnSpoilerClick: S,
                                isTooltipEnabled: !!T && v && !m && !g,
                                title: !T || v || m ? void 0 : T,
                            };
                        })(f),
                        A = (0, o.L)(() =>
                            g.hiddenArtistsCount <= 0
                                ? null
                                : (0, r.isValidElement)(x)
                                  ? x
                                  : (0, n.jsx)(N, { spoilerClassName: s, spoilerArtistsCount: g.hiddenArtistsCount, handleOnSpoilerClick: g.handleOnSpoilerClick }),
                        ),
                        C = (0, n.jsx)(l.m, {
                            referenceRef: g.labelRef,
                            enabled: g.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: g.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, n.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, a.$)(p().root, p()['root_variant_'.concat(b)], { [p().root_clamp]: i && i > 0, [p().ellipsis]: !i }, t),
                                title: g.title,
                                children: [
                                    g.groups.map((e) =>
                                        (0, n.jsx)(
                                            y,
                                            {
                                                group: e,
                                                linkClassName: m,
                                                captionClassName: h,
                                                captionSize: v,
                                                allArtistsTitle: g.allArtistsTitle,
                                                withCustomTooltip: g.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    A,
                                ],
                            }),
                        });
                    return g.withContextMenu ? (0, n.jsx)(W, { labelRef: g.labelRef, artists: g.artists, label: C }) : C;
                });
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => E });
            var n = i(88800),
                a = i(65724),
                s = i(84961),
                r = i(53548),
                o = i(74648);
            i(30282);
            var l = i(80822),
                c = i(78126),
                d = i(17533),
                u = i(37848),
                m = i(31006),
                _ = i(19696),
                h = i(97674),
                p = i(24767),
                v = i(44230),
                b = i(4370),
                x = i(72288),
                f = i(97956),
                g = i(16689),
                A = i(74402),
                C = i(78940);
            let T = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var S = i(96856),
                k = i.n(S);
            let y = (0, s.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: s } = e,
                    { slam: r } = (0, x.g)(),
                    { contentRef: l } = (0, v.g)(),
                    c = (0, C.Z)(b.Z.mymusicDownloadsTracks.href);
                return (0, n.jsxs)('div', {
                    className: (0, a.$)(k().root, t),
                    children: [
                        i &&
                            (0, n.jsx)(g.L, {
                                withBackwardFallback: '/',
                                className: (0, a.$)(k().navigation, { [k().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: s,
                            }),
                        (0, n.jsxs)('div', {
                            className: (0, a.$)(k().content, { [k().content_shrink]: !i }),
                            children: [
                                (0, n.jsx)(A._, { className: k().image, src: T.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, n.jsxs)('div', {
                                    className: k().message,
                                    children: [
                                        (0, n.jsx)(h.t, {
                                            className: k().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, n.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, n.jsx)(p.t, {
                                            className: k().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, n.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                r.hasDownloadedTracks &&
                                    (0, n.jsx)(m.t, {
                                        className: k().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, n.jsx)(p.t, {
                                            className: k().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, n.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var I = i(9184),
                j = i.n(I);
            let N = (0, s.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: s } = e,
                        u = (0, r.useContext)(x.P),
                        { contentRef: A } = (0, v.g)(),
                        C = null == u ? void 0 : u.experiments.checkExperiment(f.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let T = (0, d.I)(),
                        S = (0, r.useCallback)(() => {
                            (T({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = b.Z.main.href));
                        }, [T]);
                    return C
                        ? (0, n.jsx)(y, { className: t, withBackwardControl: i, onBack: s })
                        : (0, n.jsxs)('div', {
                              className: (0, a.$)(j().root, t),
                              children: [
                                  i &&
                                      (0, n.jsx)(g.L, {
                                          withBackwardFallback: '/',
                                          className: (0, a.$)(j().navigation, { [j().navigation_desktop]: !A }),
                                          withForwardControl: !1,
                                          onBackwardClick: s,
                                      }),
                                  (0, n.jsxs)('div', {
                                      className: (0, a.$)(j().content, { [j().content_shrink]: !i }),
                                      children: [
                                          (0, n.jsx)(_.t, { className: j().icon, variant: 'attention', size: 'xxl' }),
                                          (0, n.jsx)(h.t, {
                                              className: (0, a.$)(j().title, j().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, n.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, n.jsxs)(p.t, {
                                              className: (0, a.$)(j().text, j().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, n.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, n.jsx)(m.t, {
                                              onClick: S,
                                              className: j().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, n.jsxs)(p.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, n.jsx)(o.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                E = (e) =>
                    (0, n.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, n.jsx)(N, { ...e }),
                    });
            E.displayName = 'SomethingWentWrong';
        },
        14912: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => a });
            var n = i(53548);
            let a = () =>
                (0, n.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
        },
        14965: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => n });
            class n extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: i = 'E_INTERNAL', data: a = {}, ...s } = t,
                        r = e || 'Internal error';
                    (super(r, s), (this.message = r), (this.code = i), (this.data = a), (this.stack = Error(r).stack), Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        15232: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => k });
            var n = i(88800),
                a = i(65724),
                s = i(84961),
                r = i(53548),
                o = i(50987),
                l = i(58390),
                c = i(17392),
                d = i(65840),
                u = i(24792),
                m = i(24767),
                _ = i(13946),
                h = i(55693),
                p = i(72288),
                v = i(24548),
                b = i(85587),
                x = i(90224),
                f = i(91292),
                g = i(7608),
                A = i(6667),
                C = i(85463),
                T = i(65462),
                S = i.n(T);
            let k = (0, s.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: i,
                        track: s,
                        albumArtists: T,
                        withExplicitMark: k,
                        withSecondaryColor: y,
                        captionSize: I = 'm',
                        explicitSize: j = 'xxxs',
                        withAllArtistsTitle: N,
                        textClassName: E,
                        artistsClassName: L,
                        ignoreDislikedStyles: O,
                        withCustomTooltip: w = !0,
                        hasLineClamp: P = !0,
                        withSavingQueryParams: R,
                        beforeTitle: D,
                        withArtistLink: B,
                        variant: M,
                        withTrackLink: z,
                        afterTitle: U,
                        withContextMenuArtists: W,
                    } = e,
                    { formatMessage: F } = (0, o.A)(),
                    { sendNavigateSearchFeedback: K } = (0, h.z)(),
                    {
                        settings: { isMobile: H },
                        slam: V,
                    } = (0, p.g)(),
                    $ = (0, A.$)({ withCustomTooltip: w }),
                    q = (0, l.useSearchParams)(),
                    G = (0, g.B)(s, {
                        isMobile: H,
                        isOfflineModeEnabled: V.isOfflineModeEnabled,
                        albumArtists: T,
                        withTrackLink: z,
                        withArtistLink: B,
                        variant: M,
                        withExplicitMark: k,
                        query: R ? Object.fromEntries(q) : void 0,
                    }),
                    {
                        displayTitle: X,
                        ariaLabel: Y,
                        tooltipText: Z,
                        titleAttribute: J,
                        versionTitleAttribute: Q,
                        isTooltipEnabled: ee,
                    } = ((e, t, i, n) => {
                        var a, s;
                        let { canEnableCustomTooltip: r, isMobile: o } = i,
                            l = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, n),
                            c = t.shouldShowRemovedTitle ? l : ''.concat(l, ' ').concat(null != (a = t.version) ? a : ''),
                            d = n({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: l,
                            ariaLabel: ''.concat(d, ' ').concat(null != (s = e.version) ? s : ''),
                            tooltipText: c,
                            isTooltipEnabled: r && !o,
                            titleAttribute: !r && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: r ? void 0 : t.version,
                        };
                    })(s, G, { canEnableCustomTooltip: $, isMobile: H }, F),
                    et = (0, C.O)({ track: s, onNavigate: K, withSavingQueryParams: R, entityType: b.n.TRACK }),
                    ei = (0, r.useCallback)(
                        (e) =>
                            (0, n.jsx)(u.m, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: Z,
                                hoverSettings: v.V,
                                children: (0, n.jsx)(m.t, {
                                    className: (0, a.$)(S().text, S().title),
                                    type: 'entity',
                                    size: I,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: X,
                                }),
                            }),
                        [I, X, Z, ee],
                    ),
                    en = (0, d.L)(() =>
                        G.shouldShowRemovedTitle
                            ? (0, n.jsx)(u.m, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: Z,
                                  hoverSettings: v.V,
                                  children: (0, n.jsx)(m.t, {
                                      className: (0, a.$)(S().text, S().title),
                                      type: 'entity',
                                      size: I,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: J,
                                      children: X,
                                  }),
                              })
                            : G.link
                              ? (0, n.jsx)(f.N, {
                                    onClick: et,
                                    className: S().albumLink,
                                    href: G.link.href,
                                    'aria-label': Y,
                                    title: J,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ei(),
                                })
                              : ei({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    ea = (0, r.useMemo)(() => +!!P, [P]);
                return (0, n.jsx)('div', {
                    className: (0, a.$)(
                        S().root,
                        { [S().root_disabled]: !s.isAvailableForInteraction, [S().root_disliked]: s.isDisliked && !O, [S().root_withSecondaryColor]: y },
                        t,
                    ),
                    children: (0, n.jsxs)('div', {
                        className: S().metaContainer,
                        children: [
                            (0, n.jsxs)('div', {
                                className: (0, a.$)(S().titleContainer, { [S().titleContainer_withVersion]: s.version }, i),
                                children: [
                                    (0, n.jsxs)(m.t, {
                                        className: (0, a.$)(S().text, E),
                                        type: 'entity',
                                        size: I,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            D,
                                            en,
                                            G.version &&
                                                (0, n.jsxs)(m.t, {
                                                    className: (0, a.$)(S().text, S().version),
                                                    type: 'entity',
                                                    size: I,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: Q,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', G.version],
                                                }),
                                        ],
                                    }),
                                    G.explicitMark &&
                                        (0, n.jsx)(x.N, {
                                            containerClassName: S().explicitMarkContainer,
                                            getDescriptionTexts: s.getDescriptionTexts,
                                            size: j,
                                            variant: G.explicitMark,
                                            className: S().explicitMark,
                                            trackId: s.id,
                                        }),
                                    U,
                                ],
                            }),
                            G.artists.length > 0 &&
                                (0, n.jsx)(_.i, {
                                    className: (0, a.$)(S().text, { [S().artists]: P }, L, E),
                                    withAllArtistsTitle: N,
                                    linkClassName: (0, a.$)(S().text, S().link),
                                    captionClassName: (0, a.$)(S().text, S().artistCaption),
                                    artists: G.artists,
                                    withLink: G.withArtistLink,
                                    lineClamp: ea,
                                    captionSize: I,
                                    withContextMenu: W,
                                }),
                        ],
                    }),
                });
            });
        },
        15526: (e) => {
            e.exports = { descriptionTextItem: 'DescriptionTextsDisclaimer_descriptionTextItem__XtzRU' };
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
        16740: (e) => {
            e.exports = {
                root: 'TabShimmer_root__NGwwm',
                root_withCovers: 'TabShimmer_root_withCovers__ZPmX0',
                covers: 'TabShimmer_covers__eLlh6',
                cover: 'TabShimmer_cover__uiC2w',
                lines: 'TabShimmer_lines__fbU4_',
                title: 'TabShimmer_title__qhG5i',
                tab: 'TabShimmer_tab__3vmPr',
                subtitle: 'TabShimmer_subtitle__JuLWD',
            };
        },
        16992: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => l });
            var n = i(95958),
                a = i(3176),
                s = i(50273),
                r = i(57276);
            let o = function (e) {
                if (!(0, s.A)(e)) return !1;
                var t = (0, a.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, r.A)(e));
            };
            function l(e, t) {
                let i = ((e) => {
                        try {
                            return o(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    a = { [n.R8]: i.message };
                return ('code' in i && ('string' == typeof i.code || 'number' == typeof i.code) && (a[n.Vj] = i.code), [{ name: i.name, message: e, stack: i.stack }, a]);
            }
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        17533: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var n = i(53548),
                a = i(97342),
                s = i(58779),
                r = i(21450),
                o = i(98504),
                l = i(64179),
                c = i(21646),
                d = i(61647);
            let u = (0, s.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(r.I),
                    { hash: t } = (0, l.g)(),
                    { screen: i, tab: s } = (0, c.j)();
                return (0, d.c)((n) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, a.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(s ?? o.Ve),
                        });
                });
            });
        },
        18278: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => c });
            var n = i(88800),
                a = i(53548),
                s = i(17392),
                r = i(24767),
                o = i(15526),
                l = i.n(o);
            let c = (e) => {
                let { getDescriptionTexts: t, entityId: i } = e,
                    [o, c] = (0, a.useState)(null);
                if (
                    ((0, a.useEffect)(() => {
                        t && t().then(c);
                    }, [t]),
                    o)
                )
                    return o.map((e, t) =>
                        (0, n.jsx)(
                            r.t,
                            {
                                className: l().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': s.S7.DESCRIPTION_TEXT,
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
        21256: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => W });
            var n = i(88800),
                a = i(65724),
                s = i(84961),
                r = i(53548),
                o = i(50987),
                l = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                m = i(17392),
                _ = i(18593),
                h = i(18755),
                p = i(65840),
                v = i(71142),
                b = i(19696),
                x = i(15757),
                f = i(24767),
                g = i(91959),
                A = i(64207),
                C = i(77455),
                T = i(5407),
                S = i(57934),
                k = i(84384),
                y = i(4795),
                I = i(78940),
                j = i(55693),
                N = i(39079),
                E = i(72288),
                L = i(81877),
                O = i(49738),
                w = i(91292),
                P = i(56862),
                R = i(16704),
                D = i(56446),
                B = i(36207),
                M = i(48427),
                z = i(93434),
                U = i.n(z);
            let W = (0, s.PA)((e) => {
                let { artist: t, className: i, children: s, contentLinesCount: z, playbackBlockId: W, topTitleElement: F, bottomTitleElement: K } = e,
                    H = (0, c.D)(),
                    {
                        trailer: V,
                        user: $,
                        paywall: { modal: q },
                    } = (0, E.g)(),
                    { from: G, utmLink: X } = (0, k.f)({ blockId: W, contextId: t.id, contextType: _.K.Artist }),
                    { formatMessage: Y } = (0, o.A)(),
                    [Z, J] = (0, r.useState)(!1),
                    [Q, ee] = (0, r.useState)(!1),
                    [et, ei] = (0, r.useState)(!1),
                    { sendLikeSearchFeedback: en, sendNavigateSearchFeedback: ea, sendPlaySearchFeedback: es } = (0, j.z)(),
                    er = (0, d.S)(),
                    eo = (0, u.g)(),
                    el = (0, A.K)(t),
                    ec = (0, C.A)(t),
                    { id: ed, name: eu, coverUri: em, isLiked: e_ } = t,
                    eh = (0, I.Z)(t.url),
                    [ep, ev] = (0, r.useState)(!1),
                    eb = (0, S.F)(),
                    ex = (0, T.P)(),
                    ef = (0, h.c)((e) => {
                        if ((e.stopPropagation(), ex())) return void e.preventDefault();
                        (V.openArtistTrailer(t.id), eb(l.DomainObjectType.Artist, t.id));
                    }),
                    eg = (0, r.useMemo)(() => {
                        let e = Y({ id: 'entity-names.artist-name' }, { artistName: eu }),
                            t = e_ ? Y({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [eu, e_, Y]),
                    { isPlaying: eA, togglePlay: eC } = (0, N.D)({
                        playContextParams: { contextData: { type: _.K.Artist, meta: { id: Number(ed) }, from: G, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eT = (0, g.S)({ artist: t, callback: eh }),
                    eS = (0, g.S)({ artist: t, callback: eC }),
                    ek = (0, h.c)((e) => {
                        (null == ea || ea(), er({ to: l.AppScreen.ArtistScreen }), eT(e));
                    }),
                    ey = (0, y.N)(),
                    eI = (0, h.c)(() => {
                        if (!ex()) {
                            if (ey) return void q.open();
                            (Z || eA || (J(!0), null == es || es()), eS(), eA || eo());
                        }
                    }),
                    ej = (0, h.c)(() => {
                        (Q || e_ || (ee(!0), null == en || en()), el());
                    }),
                    eN = (0, h.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eE = (0, h.c)((e) => {
                        (ei(e), ev(e));
                    }),
                    eL = (0, r.useMemo)(
                        () =>
                            (0, n.jsx)(
                                M.g,
                                {
                                    artist: t,
                                    onOpenChange: eE,
                                    open: et,
                                    onClick: eN,
                                    className: (0, a.$)(U().menuButton, U().control),
                                    size: 's',
                                    icon: (0, n.jsx)(b.t, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': m.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                t.getKey('ArtistContextMenu'),
                            ),
                        [t, eN, eE, et],
                    ),
                    eO = (0, r.useMemo)(() => {
                        var e;
                        if (null == t || null == (e = t.trailer) ? void 0 : e.isAvailable)
                            return (0, n.jsx)(
                                B.n,
                                {
                                    children: (0, n.jsx)(D.k, {
                                        className: (0, a.$)(U().trailerButton, U().control),
                                        radius: 'round',
                                        size: 's',
                                        iconSize: 'xxs',
                                        onClick: ef,
                                    }),
                                },
                                t.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [t, ef]),
                    ew = (0, r.useMemo)(
                        () =>
                            (0, n.jsx)(
                                P.O,
                                { onClick: ec, isPinned: t.isPinned, className: (0, a.$)(U().pinButton, U().control), withRipple: !1 },
                                t.getKey('PinButton'),
                            ),
                        [t, ec],
                    ),
                    eP = (0, p.L)(() => {
                        if (t.isAvailable)
                            return (0, n.jsx)(
                                v.h,
                                {
                                    isVisible: et || ep,
                                    className: U().controls,
                                    radius: 'round',
                                    playControl: (0, n.jsx)(
                                        R.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, a.$)(U().playButton, U().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: eI,
                                            isPlaying: eA,
                                            disabled: !t.isAvailableForPlaying,
                                        },
                                        t.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, n.jsx)(
                                        O.c,
                                        {
                                            className: (0, a.$)(U().likeButton, U().control),
                                            isLiked: e_,
                                            onClick: ej,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !$.isAuthorized,
                                        },
                                        t.getKey('LikeButton'),
                                    ),
                                    menuControl: eL,
                                    pinControl: ew,
                                    trailerControl: eO,
                                },
                                t.getKey('ArtistCardControls'),
                            );
                    }),
                    eR = (0, r.useMemo)(
                        () =>
                            (0, n.jsx)(x.t, {
                                className: U().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': m.Kq.artist.ARTIST_CARD,
                                children: (0, n.jsxs)('div', {
                                    className: U().coverBlock,
                                    onClick: ek,
                                    children: [
                                        (0, n.jsx)(L.B, {
                                            className: U().image,
                                            src: em,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eg,
                                            withAvatarReplace: !0,
                                            isAvailable: t.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        eP,
                                    ],
                                }),
                            }),
                        [ek, em, eg, t.isAvailable, eP],
                    );
                return (0, n.jsx)(v.M, {
                    ref: H,
                    className: (0, a.$)(U().root, i),
                    textPosition: 'center',
                    'aria-label': eg,
                    title: (0, n.jsxs)(n.Fragment, {
                        children: [
                            F,
                            (0, n.jsx)(f.t, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, n.jsx)(w.N, {
                                    className: U().titleLink,
                                    href: t.url,
                                    tabIndex: -1,
                                    'aria-label': eg,
                                    onClick: ek,
                                    'data-test-id': m.Kq.artist.ARTIST_TITLE,
                                    children: eu,
                                }),
                            }),
                            K,
                        ],
                    }),
                    srTitle: (0, n.jsx)(w.N, { className: U().srTitleLink, href: t.url, onClick: ek, children: eg }),
                    contentLinesCount: z,
                    view: eR,
                    'data-test-id': m.Kq.artist.ARTIST_ITEM,
                    children: s,
                });
            });
        },
        23390: (e) => {
            e.exports = { root: 'CollectionDislikesPage_root__Qnohu' };
        },
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => n });
            let n = { delay: { open: 1e3, close: 0 } };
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
                    { user: _ } = (0, d.g)(),
                    h = t ? 'unpin' : 'pin',
                    p = t ? o.S7.CONTEXT_MENU_UNPIN_BUTTON : o.S7.CONTEXT_MENU_PIN_BUTTON,
                    v = (0, s.useMemo)(() => (t ? (0, n.jsx)(r.A, { id: 'interface-actions.unpin' }) : (0, n.jsx)(r.A, { id: 'interface-actions.pin' })), [t]);
                return (0, n.jsx)(c.Dr, {
                    className: u,
                    onClick: i,
                    icon: (0, n.jsx)(l.t, { className: m, variant: h, size: 'xxs' }),
                    'data-test-id': p,
                    disabled: a || !_.isAuthorized,
                    children: v,
                });
            });
        },
        33719: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => g });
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
                _ = i(15077),
                h = i(72288),
                p = i(97956),
                v = i(91292),
                b = i(59304),
                x = i(95641),
                f = i.n(x);
            let g = (e) => {
                let {
                        closeToast: t,
                        className: i,
                        coverUri: x,
                        entityTitle: g,
                        entityDescription: A,
                        entityVariant: C,
                        entityUrl: T,
                        customCover: S,
                        radius: k,
                        isPinned: y,
                    } = e,
                    I = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, h.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: a, values: s, entityTitle: r, entityDescription: o } = i;
                            switch (a) {
                                case _.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.album-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: r }),
                                    };
                                case _.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: r }),
                                    };
                                case _.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: r }),
                                    };
                                case _.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.podcast-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: r }),
                                    };
                                case _.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.playlist-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: r }),
                                    };
                                case _.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.artist-pinned-in-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: r }),
                                    };
                                case _.c.VIBE:
                                    if (!t.checkExperiment(p.z.WebNextVibeDescription, 'on'))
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
                    j = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, h.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: a, values: s, entityTitle: r, entityDescription: o } = i;
                            switch (a) {
                                case _.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.album-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: r }),
                                    };
                                case _.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: r }),
                                    };
                                case _.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: r }),
                                    };
                                case _.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: r }),
                                    };
                                case _.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: r }),
                                    };
                                case _.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.artist-unpinned-from-menu', values: s }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: r }),
                                    };
                                case _.c.VIBE:
                                    if (!t.checkExperiment(p.z.WebNextVibeDescription, 'on'))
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
                    N = (0, s.useMemo)(
                        () =>
                            T
                                ? (0, n.jsx)(v.N, {
                                      className: f().link,
                                      href: T,
                                      title: g,
                                      children: (0, n.jsxs)(c.t, {
                                          className: f().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', g, '\xa0'],
                                      }),
                                  })
                                : (0, n.jsxs)(c.t, {
                                      className: f().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: g,
                                      children: ['\xa0', g, '\xa0'],
                                  }),
                        [g, T],
                    ),
                    E = (0, s.useMemo)(
                        () => S || (0, n.jsx)(o._, { className: f().image, src: x, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [x, S],
                    ),
                    L = (0, s.useMemo)(() => {
                        let e = { entity: N, description: A };
                        return y
                            ? I({ entityVariant: C, values: e, entityTitle: g, entityDescription: A })
                            : j({ entityVariant: C, values: e, entityTitle: g, entityDescription: A });
                    }, [N, A, y, j, C, g, I]);
                return (0, n.jsx)(b.$, {
                    className: (0, a.$)(f().root, { [f().root_withLongText]: C === _.c.AUDIOBOOK }, i),
                    closeToast: t,
                    cover: E,
                    message: (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)(l.t, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': L.ariaLabel }) }),
                            (0, n.jsx)(c.t, {
                                className: f().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': r.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: L.caption,
                            }),
                        ],
                    }),
                    coverRadius: k,
                });
            };
        },
        34411: (e) => {
            e.exports = { root: 'TabCoversShimmers_root__0Uskz', cover: 'TabCoversShimmers_cover__HZu32' };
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
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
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
                    linesCount: _ = 3,
                    withSubcover: h,
                    radius: p = 'l',
                } = e;
                return (0, n.jsxs)('div', {
                    'aria-label': d,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, a.$)(l().root, i),
                    'data-test-id': s.S7.ENTITY_CARD_SHIMMER,
                    children: [
                        h && (0, n.jsx)(r.W, { isActive: t, className: l().subcover, radius: 'l' }),
                        (0, n.jsx)(r.W, { isActive: t, className: (0, a.$)(l().cover, o, { [l().cover_round]: c, [l().cover_withSubcover]: h }), radius: p }),
                        m &&
                            (0, n.jsx)('div', {
                                className: (0, a.$)(l().infoContainer, l()['content_linesCount_'.concat(_)], { [l().infoContainer_centered]: u }),
                                children: (0, n.jsx)(r.W, { isActive: t, className: (0, a.$)(l().title, { [l().title_withSubcover]: h }), radius: 's' }),
                            }),
                    ],
                });
            };
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => f });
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
                _ = i(15757),
                h = i(24767),
                p = i(78940),
                v = i(72288),
                b = i(80932),
                x = i.n(b);
            let f = (0, s.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: s } = (0, v.g)(),
                    b = (0, p.Z)(t.url),
                    g = (0, l.S)(),
                    A = (0, r.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, n.jsx)(f, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    C = (0, d.c)((e) => {
                        (s.isOpened && s.close(), g({ to: o.AppScreen.ArtistScreen }), b(e));
                    });
                return (0, n.jsxs)(n.Fragment, {
                    children: [
                        (0, n.jsxs)(m.Dr, {
                            className: (0, a.$)(x().root, i),
                            onClick: C,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, n.jsx)(_.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, n.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, n.jsx)(h.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        A,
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
        44988: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => d });
            var n = i(88800),
                a = i(84961),
                s = i(17392),
                r = i(19696),
                o = i(42551),
                l = i(108),
                c = i(72288);
            let d = (0, a.PA)((e) => {
                let { isLiked: t, onClick: i, className: a, iconClassName: d, albumType: u, disabled: m } = e,
                    { user: _ } = (0, c.g)(),
                    h = t ? 'liked' : 'like',
                    p = (0, l.$)(t, u);
                return (0, n.jsx)(o.Dr, {
                    className: a,
                    onClick: i,
                    icon: (0, n.jsx)(r.t, { className: d, variant: h, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: m || !_.isAuthorized,
                    'data-test-id': s.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: p,
                });
            });
        },
        48427: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => ee });
            var n = i(88800),
                a = i(84961),
                s = i(50987),
                r = i(80822),
                o = i(31266),
                l = i(94394),
                c = i(17392),
                d = i(18755),
                u = i(19696),
                m = i(42551),
                _ = i(96706),
                h = i(53548),
                p = i(19388),
                v = i(29595),
                b = i(74965),
                x = i(72288),
                f = i(66943),
                g = i(15757),
                A = i(12737),
                C = i(24767),
                T = i(59304),
                S = i(81877),
                k = i(85074),
                y = i.n(k);
            let I = (e) => {
                let { coverUri: t, title: i, isDisliked: a, closeToast: r } = e,
                    { formatMessage: o } = (0, s.A)(),
                    l = o(a ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, n.jsx)(T.$, {
                    closeToast: r,
                    message: (0, n.jsxs)('div', {
                        className: y().message,
                        children: [
                            (0, n.jsx)(A.t, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': l }) }),
                            (0, n.jsx)(g.t, {
                                className: y().cover,
                                radius: 'round',
                                children: (0, n.jsx)(S.B, { className: y().image, src: t, alt: i, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, n.jsx)(C.t, { className: y().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: l }),
                        ],
                    }),
                });
            };
            var j = i(64207),
                N = i(77455),
                E = i(48749),
                L = i(22505),
                O = i(64284),
                w = i(98427),
                P = i(9618),
                R = i(95210),
                D = i(47964),
                B = i(46936),
                M = i(97956),
                z = i(98953),
                U = i(32721),
                W = i(18130),
                F = i(56117),
                K = i(93091),
                H = i(27817),
                V = i(74064),
                $ = i(81066),
                q = i(64546),
                G = i(7600),
                X = i(18593),
                Y = i(5407),
                Z = i(84384),
                J = i(15425);
            let Q = (0, a.PA)((e) => {
                    let { artist: t } = e,
                        { trailer: i } = (0, x.g)(),
                        { shouldShowBuySubscriptionModal: a, showBuySubscriptionModal: s } = (0, P.q)(),
                        o = (0, Y.P)(),
                        l = (0, G.S)(),
                        { utmLink: c } = (0, Z.f)({ blockId: O.U.ARTIST, contextType: X.K.Artist, contextId: null == t ? void 0 : t.id }),
                        u = (0, d.c)(() => {
                            if (!o()) {
                                if (a) return void s();
                                (null == t ? void 0 : t.id) && (i.setUtmLink(c), i.openArtistTrailer(t.id), l({ to: r.AppScreen.TrailerScreen }));
                            }
                        });
                    return (0, n.jsx)(J.N, { onClick: u });
                }),
                ee = (0, a.PA)((e) => {
                    var t, i, a;
                    let { artist: g, onOpenChange: A, open: C, ...T } = e,
                        { shouldShowBuySubscriptionModal: S, showBuySubscriptionModal: k } = (0, P.q)(),
                        {
                            settings: { isMobile: y },
                            modals: { artistAboutModal: G },
                            user: X,
                            experiments: Y,
                        } = (0, x.g)(),
                        Z = (0, N.A)(g),
                        J = (0, j.K)(g),
                        ee = ((e) => {
                            let { user: t } = (0, x.g)(),
                                { notify: i } = (0, b.l)(),
                                [a, r] = (0, h.useState)(!1),
                                { formatMessage: o } = (0, s.A)();
                            return (0, d.c)(async () => {
                                if (!e) return;
                                if (!t.isAuthorized)
                                    return void i((0, n.jsx)(f.h, { error: o({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: v.u.ERROR });
                                if (a) return;
                                let s = { ...(0, _.HO)(e), isDisliked: !e.isDisliked };
                                r(!0);
                                let l = await e.toggleDislike();
                                (r(!1),
                                    l === p.f.OK
                                        ? i((0, n.jsx)(I, { coverUri: s.coverUri, title: s.name, isDisliked: s.isDisliked }), { containerId: v.u.INFO })
                                        : i((0, n.jsx)(f.h, { error: o({ id: 'error-messages.error-during-action' }) }), { containerId: v.u.ERROR }));
                            });
                        })(g),
                        et = ''.concat(O.U.ARTIST, '-').concat(null == g ? void 0 : g.id),
                        { formatMessage: ei } = (0, s.A)(),
                        { shareLink: en, pathname: ea } = (0, W.b)('/artist/:artistId', { params: { artistId: null != (i = null == g ? void 0 : g.id) ? i : '' } }),
                        es = (0, E.A)({ entityVariant: B.D.ARTIST, urlParams: { id: null == g ? void 0 : g.id } }),
                        { isPlaying: er, togglePlay: eo } = (0, D.B)({
                            seeds: null != (a = null == g ? void 0 : g.seeds) ? a : [],
                            pageIdForFrom: w.b.RADIO,
                            blockIdForFrom: et,
                            parentContextId: null == g ? void 0 : g.id,
                        }),
                        el = ei((null == g ? void 0 : g.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                        ec = (0, d.c)(() => {
                            if (S && X.isAuthorized) return void k();
                            er || eo();
                        }),
                        ed = (0, d.c)(() => {
                            G.open(null == g ? void 0 : g.id);
                        });
                    (0, R.N)(C);
                    let eu = { variant: z.Y.ARTIST, id: null == g ? void 0 : g.id, title: null == g ? void 0 : g.name, path: ea },
                        em = Y.checkExperiment(M.z.WebEditorsFeatures, 'on'),
                        e_ = null == g || null == (t = g.trailer) ? void 0 : t.isAvailable,
                        eh = Y.checkExperiment(M.z.WebNextArtistInfo, 'on'),
                        ep = !Y.checkExperiment(M.z.WebNextProductWithoutRecommendation, 'on');
                    return (0, n.jsxs)(m.W1, {
                        isMobile: y,
                        offsetOptions: 10,
                        open: C,
                        onOpenChange: A,
                        ariaLabel: ei({ id: 'interface-actions.context-menu' }),
                        containerDataTestId: c.Kq.artist.ARTIST_CONTEXT_MENU,
                        ...T,
                        children: [
                            em && (0, n.jsx)(q.WithOffline, { fallback: (0, n.jsx)(L.d, { entityVariant: B.D.ARTIST, adminUrl: es }) }),
                            !y && (0, n.jsx)(q.WithOffline, { fallback: (0, n.jsx)(H.L, { onClick: Z, isPinned: null == g ? void 0 : g.isPinned }) }),
                            (0, n.jsx)(q.WithOffline, {
                                fallback: (0, n.jsx)(K.T, {
                                    onClick: J,
                                    isLiked: null == g ? void 0 : g.isLiked,
                                    disabled: !X.isAuthorized || !(null == g ? void 0 : g.isAvailable),
                                }),
                            }),
                            e_ &&
                                (0, n.jsx)(q.WithOffline, {
                                    fallback: (0, n.jsx)(o.F, {
                                        blockType: r.EntityTypes.Menu,
                                        blockId: r.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, n.jsx)(l.B, {
                                            objectType: r.DomainObjectType.Artist,
                                            objectId: null == g ? void 0 : g.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, n.jsx)(Q, { artist: g }),
                                        }),
                                    }),
                                }),
                            ep &&
                                (0, n.jsx)(q.WithOffline, {
                                    fallback: (0, n.jsx)($.C, { onClick: ec, disabled: !(null == g ? void 0 : g.isAvailable), variant: U.I.ARTIST, onOpenMenuChange: A }),
                                }),
                            (0, n.jsx)(V.H, { disabled: !g, shareLink: en, entityMeta: eu }),
                            eh &&
                                (0, n.jsx)(q.WithOffline, {
                                    fallback: (0, n.jsx)(m.Dr, {
                                        onClick: ed,
                                        icon: (0, n.jsx)(u.t, { variant: 'info', size: 'xxs' }),
                                        'data-test-id': c.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                        children: el,
                                    }),
                                }),
                            (0, n.jsx)(q.WithOffline, {
                                fallback: (0, n.jsx)(F.D, {
                                    onClick: ee,
                                    isDisliked: null == g ? void 0 : g.isDisliked,
                                    disabled: !(null == g ? void 0 : g.isAvailable),
                                }),
                            }),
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
        52150: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => n });
            let n = (0, i(53548).createContext)({ pageAlbumId: void 0 });
        },
        54243: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var n = i(88800),
                a = i(4370),
                s = i(15077),
                r = i(42729);
            let o = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, n.jsx)(r.O, {
                    closeToast: i,
                    entityVariant: s.c.ARTIST,
                    entityUrl: t.url,
                    collectionUrl: a.Z.collectionArtists.href,
                    coverUri: t.coverUri,
                    entityTitle: t.name,
                    isLiked: t.isLiked,
                });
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
                            onClick: _,
                            iconClassName: h,
                            className: p,
                            forwardRef: v,
                            style: b,
                            children: x,
                        } = e,
                        { formatMessage: f } = (0, s.A)(),
                        g = f({ id: 'trailer.button-aria-label' });
                    return (0, n.jsx)(o.t, {
                        className: p,
                        color: 'secondary',
                        radius: d,
                        size: a,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': g,
                        onClick: _,
                        ref: v,
                        icon: (0, n.jsx)(l.t, { variant: 'trailer', size: u, className: h }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: b,
                        'data-test-id': r.S7.TRAILER_BUTTON,
                        children: x,
                    });
                },
                u = (0, a.forwardRef)((e, t) => (0, n.jsx)(d, { forwardRef: t, ...e }));
        },
        56862: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => p });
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
                _ = i(27262),
                h = i.n(_);
            let p = (0, s.PA)((e) => {
                let { isPinned: t, onClick: i, className: s, size: _ = 's', iconSize: p = 'xxs', withScaleAnimation: v = !0, withRipple: b, isDisabled: x } = e,
                    { user: f } = (0, m.g)(),
                    { formatMessage: g } = (0, o.A)(),
                    { scaleAnimation: A, unscaleAnimation: C, handleAnimationEnd: T, handleClick: S } = (0, c.C)({ shouldStartFromUnscale: t, onClick: i, isEnabled: v }),
                    k = t ? 'pin_filled' : 'pin',
                    y = (0, r.useMemo)(() => (t ? g({ id: 'interface-actions.unpin' }) : g({ id: 'interface-actions.pin' })), [g, t]);
                return (0, n.jsx)(d.t, {
                    className: (0, a.$)(h().root, { [h().animation_scaled]: A, [h().animation_unscaled]: C }, s),
                    onAnimationEnd: T,
                    variant: 'default',
                    color: 'secondary',
                    onClick: S,
                    'aria-label': y,
                    'aria-pressed': t,
                    size: _,
                    withRipple: b,
                    radius: 'round',
                    disabled: x || !f.isAuthorized,
                    icon: (0, n.jsx)(u.t, { className: h().icon, variant: k, size: p }),
                    'data-test-id': l.S7.PIN_BUTTON,
                });
            });
        },
        57328: (e, t, i) => {
            'use strict';
            i.d(t, { WithAuth: () => b });
            var n = i(88800),
                a = i(84961),
                s = i(58390),
                r = i(65724),
                o = i(74648),
                l = i(17392),
                c = i(97674),
                d = i(24767),
                u = i(7628),
                m = i(42674),
                _ = i.n(m);
            let h = (0, a.PA)(() =>
                (0, n.jsxs)('div', {
                    className: _().root,
                    'data-test-id': l.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, n.jsx)(c.t, {
                            className: (0, r.$)(_().title, _().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': l.e8.login.LOGIN_TITLE,
                            children: (0, n.jsx)(o.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, n.jsx)(d.t, {
                            className: (0, r.$)(_().text, _().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': l.e8.login.LOGIN_TEXT,
                            children: (0, n.jsx)(o.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, n.jsx)(u.H, { size: 'l', className: _().button }),
                    ],
                }),
            );
            var p = i(4370),
                v = i(72288);
            let b = (0, a.PA)((e) => {
                let { children: t, withRedirectToMainPage: i } = e,
                    { user: a } = (0, v.g)();
                return a.isAuthorized ? t : (i && (0, s.redirect)(p.Z.main.href), (0, n.jsx)(h, {}));
            });
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => h });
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
                _ = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                h = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, o.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, l.g)(),
                        { screen: d, block: u, object: h, tab: p } = (0, c.j)(),
                        v = null == d ? void 0 : d.pageIdForFrom,
                        b = null == d ? void 0 : d.pageId,
                        { tabId: x, tabPos: f, isTabSelectedByDefault: g } = null != p ? p : {},
                        { blockId: A, blockType: C, blockPosX: T, blockPosY: S, objectsCount: k } = null != u ? u : {},
                        { objectType: y, objectId: I, objectPosX: j, objectPosY: N } = null != h ? h : {},
                        E = null == d ? void 0 : d.skeletonId;
                    return (0, n.useCallback)(
                        (e, n) => {
                            if (t && void 0 !== i && v)
                                if (_.some((e) => e === v)) {
                                    if (void 0 === C || void 0 === A || void 0 === y || void 0 === I) return;
                                    let e = m[v];
                                    if (!e) return;
                                    let n = {
                                        hash: i,
                                        pageId: e,
                                        tabId: x,
                                        tabPos: f,
                                        entityType: C,
                                        entityId: A,
                                        entityPosX: T,
                                        entityPosY: S,
                                        isTabSelectedByDefault: g,
                                        objectsCount: k,
                                        objectType: y,
                                        objectId: I,
                                        objectPosX: j,
                                        objectPosY: N,
                                        from: e,
                                        to: a.AppScreen.TrailerScreen,
                                    };
                                    if ((E && (n.skeletonId = E), Object.values(n).some((e) => void 0 === e))) return;
                                    (0, s.QS)(t, n);
                                } else {
                                    if (!b) return;
                                    let s = { hash: i, pageId: b, mainObjectType: e, mainObjectId: n, from: b, to: a.AppScreen.TrailerScreen };
                                    if (Object.values(s).some((e) => void 0 === e)) return;
                                    (0, r.Mu)(t, s);
                                }
                        },
                        [A, T, S, C, i, g, t, I, j, N, y, k, v, b, E, x, f],
                    );
                });
        },
        58014: (e) => {
            e.exports = {
                root: 'Tab_root__LUukY',
                image: 'Tab_image__Hen3_',
                tab_size_s: 'Tab_tab_size_s__zXitP',
                tab_size_m: 'Tab_tab_size_m__c7tVg',
                tab_size_l: 'Tab_tab_size_l__goM4A',
                tab_withCovers: 'Tab_tab_withCovers__dJzMH',
                tab_withMissingCovers: 'Tab_tab_withMissingCovers__RzwR0',
                covers: 'Tab_covers__cvYeI',
                description: 'Tab_description__p1fTO',
                title: 'Tab_title__hAYZk',
                subtitle: 'Tab_subtitle__fLp9S',
                shimmerTitle: 'Tab_shimmerTitle__eQFFI',
                shimmerSubtitle: 'Tab_shimmerSubtitle__0Yf3E',
            };
        },
        62837: (e, t, i) => {
            'use strict';
            i.d(t, { AS: () => m, Yw: () => n, JU: () => a, DQ: () => p, Ve: () => v, X1: () => d });
            var n,
                a,
                s = i(43297),
                r = (function () {
                    function e(e) {
                        ((this.observableValue = (0, s.vP)(e)), (this.prevValueByListener = new Map()));
                    }
                    return (
                        Object.defineProperty(e.prototype, 'value', {
                            get: function () {
                                return this.observableValue.value;
                            },
                            set: function (e) {
                                this.observableValue.value = e;
                            },
                            enumerable: !1,
                            configurable: !0,
                        }),
                        (e.prototype.onChange = function (e, t) {
                            var i = this;
                            void 0 === t && (t = { skipFirstChange: !1 });
                            var n = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (a) {
                                    if (a !== i.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && n) {
                                            n = !1;
                                            return;
                                        }
                                        (i.prevValueByListener.set(e, a), e(a));
                                    }
                                })
                            );
                        }),
                        e
                    );
                })();
            !(function () {
                function e(e) {
                    ((this.observableValue = (0, s.EW)(e)), (this.prevValueByListener = new Map()));
                }
                (Object.defineProperty(e.prototype, 'value', {
                    get: function () {
                        return this.observableValue.value;
                    },
                    enumerable: !1,
                    configurable: !0,
                }),
                    (e.prototype.onChange = function (e, t) {
                        var i = this;
                        void 0 === t && (t = { skipFirstChange: !1 });
                        var n = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (a) {
                                if (a !== i.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && n) {
                                        n = !1;
                                        return;
                                    }
                                    (i.prevValueByListener.set(e, a), e(a));
                                }
                            })
                        );
                    }));
            })();
            var o = i(14965);
            class l extends o.t {
                name = 'DisclaimerDictionaryLoadError';
                constructor(e) {
                    (super('Failed to load disclaimer dictionary', { code: 'E_DISCLAIMER_DICTIONARY_LOAD', cause: e, data: { valueType: typeof e } }),
                        Object.setPrototypeOf(this, l.prototype));
                }
            }
            class c extends o.t {
                name = 'DisclaimerNotFoundError';
                disclaimerId;
                retryAttempted;
                constructor(e, t) {
                    (super(`Disclaimer with id "${e}" not found${t ? ' after retry' : ''}`, {
                        code: 'E_DISCLAIMER_NOT_FOUND',
                        data: { disclaimerId: e, retryAttempted: t },
                    }),
                        (this.disclaimerId = e),
                        (this.retryAttempted = t),
                        Object.setPrototypeOf(this, c.prototype));
                }
            }
            // for PulseSync: BEGIN register substituted-track badge variants
            !(function (e) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((e.MODAL = 'modal'),
                    (e.FOREIGN_AGENT = 'foreignAgent'),
                    (e.INFORMATIONAL = 'informational'),
                    (e.AGE_18 = 'age18'),
                    (e.EXPLICIT = 'explicit'),
                    (e.DESCRIPTION_TEXT = 'descriptionText'),
                    (e.AGE_12_ICON = 'age12Icon'),
                    (e.AGE_16_ICON = 'age16Icon'),
                    (e.AGE_18_ICON = 'age18Icon'),
                    (e.EXPLICIT_ICON = 'explicitIcon'),
                    (e.EXCLAMATION_ICON = 'exclamationIcon'),
                    (e.SUBSTITUTED_ICON = 'substitutedIcon'));
                // for PulseSync: END substituted-track enum extension
            })(n || (n = {}));
            // for PulseSync: END register substituted-track badge variants
            let d = (e) => {
                    let t = [];
                    for (let i of e) {
                        let [e, n] = i.split(':');
                        e && n && t.push({ type: e, id: n });
                    }
                    return t;
                },
                u = (e, t) => d(e).filter((e) => e.type === t);
            class m {
                items;
                isLoading;
                error;
                dataSource;
                itemsObservable;
                isLoadingObservable;
                errorObservable;
                loadingPromise;
                isDestroyed;
                constructor(e) {
                    ((this.dataSource = e.dataSource),
                        (this.itemsObservable = new r(null)),
                        (this.isLoadingObservable = new r(!1)),
                        (this.errorObservable = new r(null)),
                        (this.loadingPromise = null),
                        (this.isDestroyed = !1),
                        (this.items = this.itemsObservable),
                        (this.isLoading = this.isLoadingObservable),
                        (this.error = this.errorObservable));
                }
                async load() {
                    if (this.isDestroyed) return;
                    if (this.loadingPromise) return void (await this.loadingPromise);
                    ((this.isLoadingObservable.value = !0), (this.errorObservable.value = null));
                    let e = this.dataSource
                        .loadAll()
                        .then((e) => {
                            this.isDestroyed || ((this.itemsObservable.value = e), (this.isLoadingObservable.value = !1));
                        })
                        .catch((e) => {
                            let t = e instanceof Error ? e : new l(e);
                            throw (!1 === this.isDestroyed && ((this.errorObservable.value = t), (this.isLoadingObservable.value = !1)), t);
                        })
                        .finally(() => {
                            this.loadingPromise = null;
                        });
                    ((this.loadingPromise = e), await e);
                }
                async getById(e) {
                    let t = this.findItemById(e);
                    return t || (await this.load(), this.findItemById(e));
                }
                async getByIdOrThrow(e) {
                    let t = await this.getById(e);
                    if (void 0 !== t) return t;
                    throw new c(e, !0);
                }
                async resolveByType(e, t) {
                    let i = u(e, t);
                    return (await Promise.all(i.map(async (e) => await this.getById(e.id)))).filter((e) => void 0 !== e);
                }
                async resolveAll(e) {
                    let t = d(e),
                        i = await Promise.all(
                            t.map(async (e) => {
                                let t = await this.getById(e.id);
                                return void 0 === t ? null : { disclaimerItem: t, disclaimerType: e.type };
                            }),
                        ),
                        n = {};
                    for (let e of i)
                        if (e) {
                            let t = n[e.disclaimerType] ?? [];
                            (t.push(e.disclaimerItem), (n[e.disclaimerType] = t));
                        }
                    return n;
                }
                destroy() {
                    ((this.isDestroyed = !0),
                        (this.loadingPromise = null),
                        (this.itemsObservable.value = null),
                        (this.isLoadingObservable.value = !1),
                        (this.errorObservable.value = null));
                }
                findItemById(e) {
                    let t = this.itemsObservable.value;
                    if (null !== t) return t.find((t) => t.id === e);
                }
            }
            // for PulseSync: BEGIN register substituted-track badge labels
            !(function (e) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((e.E = 'e'), (e.AGE_12 = '12+'), (e.AGE_16 = '16+'), (e.AGE_18 = '18+'), (e.EXCLAMATION = '!'), (e.SUBSTITUTED = 'substituted'));
                // for PulseSync: END substituted-track enum extension
            })(a || (a = {}));
            // for PulseSync: END register substituted-track badge labels
            let _ = new Map([
                    [n.EXPLICIT_ICON, a.E],
                    [n.AGE_18_ICON, a.AGE_18],
                    [n.AGE_16_ICON, a.AGE_16],
                    [n.AGE_12_ICON, a.AGE_12],
                    [n.EXCLAMATION_ICON, a.EXCLAMATION],
                    // for PulseSync: BEGIN map the substituted-track icon to its label
                    [n.SUBSTITUTED_ICON, a.SUBSTITUTED],
                    // for PulseSync: END map the substituted-track icon to its label
                ]),
                // for PulseSync: BEGIN map substituted-track badge labels
                h = [n.EXPLICIT_ICON, n.AGE_18_ICON, n.AGE_16_ICON, n.AGE_12_ICON, n.SUBSTITUTED_ICON, n.EXCLAMATION_ICON],
                // for PulseSync: END map substituted-track badge labels
                p = (e) => {
                    let t = ((e, t) => {
                        for (let i of t) {
                            let t = u(e, i)[0];
                            if (t) return t;
                        }
                        return null;
                    })(e, h);
                    if (null === t) return null;
                    let i = _.get(t.type);
                    return void 0 !== i ? i : null;
                },
                v = (e, t) => u(e, t).length > 0;
        },
        64207: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => _ });
            var n = i(88800),
                a = i(96706),
                s = i(53548),
                r = i(50987),
                o = i(19388),
                l = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                m = i(54243);
            let _ = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [_, h] = (0, s.useState)(!1),
                    { formatMessage: p } = (0, r.A)();
                return (0, s.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, n.jsx)(u.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (_) return;
                    let s = { ...(0, a.HO)(e), isLiked: !e.isLiked };
                    h(!0);
                    let r = await e.toggleLike();
                    (h(!1),
                        r === o.f.OK
                            ? i((0, n.jsx)(m.T, { artist: s }), { containerId: l.u.INFO })
                            : i((0, n.jsx)(u.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, t.isAuthorized, _, p, i]);
            };
        },
        64247: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => r });
            var n = i(88800),
                a = i(15077),
                s = i(33719);
            let r = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, n.jsx)(s.k, {
                    closeToast: i,
                    entityVariant: a.c.ARTIST,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.name,
                    isPinned: t.isPinned,
                    radius: 'round',
                });
            };
        },
        68878: (e) => {
            e.exports = {
                root: 'CollectionDislikesPageContent_root__3AoS5',
                scrollContainer: 'CollectionDislikesPageContent_scrollContainer__px7Vr',
                important: 'CollectionDislikesPageContent_important__Oz6io',
                content: 'CollectionDislikesPageContent_content__fScA9',
                content_withGrid: 'CollectionDislikesPageContent_content_withGrid__wcx80',
                content_tracks: 'CollectionDislikesPageContent_content_tracks__Hyiz_',
                footer: 'CollectionDislikesPageContent_footer__E6nZG',
                item: 'CollectionDislikesPageContent_item__aty4k',
                tabPanel: 'CollectionDislikesPageContent_tabPanel__5L5T_',
                shimmerItem: 'CollectionDislikesPageContent_shimmerItem__FMFR5',
            };
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function i(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function n(e) {
                var n = [];
                return (function e(a) {
                    if (null === a || 'object' != typeof a) return a;
                    if (-1 !== n.indexOf(a)) return '[Circular]';
                    if ((n.push(a), 'function' == typeof a.toJSON))
                        try {
                            var s = e(a.toJSON());
                            return (n.pop(), s);
                        } catch (e) {
                            return i(e);
                        }
                    if (Array.isArray(a)) {
                        var r = a.map(e);
                        return (n.pop(), r);
                    }
                    var o = Object.keys(a).reduce(function (n, s) {
                        return (
                            (n[s] = e(
                                (function (e, n) {
                                    if (t.call(e, n))
                                        try {
                                            return e[n];
                                        } catch (e) {
                                            return i(e);
                                        }
                                    return e[n];
                                })(a, s),
                            )),
                            n
                        );
                    }, {});
                    return (n.pop(), o);
                })(e);
            }
            ((e.exports = function (e, t, i) {
                return JSON.stringify(n(e), t, i);
            }),
                (e.exports.ensureProperties = n));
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
                    let { children: t, scrollElement: i, outerTitle: s = '', headerElement: u, headerThreshold: m, shouldHideHeader: _ } = e,
                        [h, p] = (0, r.useState)(s),
                        [v, b] = (0, r.useState)(null),
                        [x, f] = (0, r.useState)(null),
                        [g, A] = (0, r.useState)(null),
                        [C, T] = (0, r.useState)(!1),
                        [S, k] = (0, r.useState)(!1),
                        [y, I] = (0, r.useState)(!1),
                        [j, N] = (0, r.useState)(!1),
                        {
                            settings: { isMobile: E },
                        } = (0, l.g)();
                    (0, r.useLayoutEffect)(() => {
                        p(s);
                    }, [s]);
                    let L = (0, r.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let n = (e) => {
                            (I(e > t),
                                _ && N(e > 30),
                                (null == v ? void 0 : v.current) && T(d({ element: null == v ? void 0 : v.current, scrollTop: e, isMobile: E })),
                                (null == x ? void 0 : x.current) && k(d({ element: null == x ? void 0 : x.current, scrollTop: e, isMobile: E })));
                        };
                        E ? n(window.scrollY) : i && n(i.scrollTop);
                    }, [m, u, E, _, v, x, i]);
                    (0, r.useEffect)(() => {
                        E ? 0 === window.scrollY && I(!1) : (i && 0 !== i.scrollTop) || I(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, E]);
                    let O = (0, r.useMemo)(() => (E ? { onScroll: (0, a.A)(L, 200) } : { onScroll: (0, a.A)(L, 200), elementRef: i }), [L, i, E]);
                    (0, o.L)(O);
                    let w = (0, r.useMemo)(
                        () => ({
                            title: h,
                            setTitle: p,
                            titleElement: v,
                            scrollElement: E ? null : i,
                            setTitleElement: b,
                            childElement: x,
                            setChildElement: f,
                            child: g,
                            setChild: A,
                            isScrolledChild: S,
                            isScrolledTitle: C,
                            isScrolling: y,
                            isHeaderHidden: j,
                        }),
                        [h, C, v, i, y, E, g, x, S, j],
                    );
                    return (0, n.jsx)(c.B.Provider, { value: w, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        72130: (e) => {
            e.exports = { root: 'TabCarousel_root__8DoRy' };
        },
        76099: (e, t, i) => {
            'use strict';
            i.d(t, { wI: () => f, zr: () => b, nR: () => x });
            var n = i(88800),
                a = i(65724),
                s = i(53548),
                r = i(17392),
                o = i(85491),
                l = i(1952),
                c = i(8273),
                d = i(16740),
                u = i.n(d);
            let m = (e) => {
                    let { isActive: t } = e;
                    return (0, n.jsxs)('div', {
                        className: (0, a.$)(u().root, u().root_withCovers),
                        children: [
                            (0, n.jsx)(c.E, { width: 36 }),
                            (0, n.jsxs)('div', {
                                className: u().lines,
                                children: [
                                    (0, n.jsx)(l.W, { isActive: t, width: 98, className: u().title }),
                                    (0, n.jsx)(l.W, { isActive: t, width: 85, className: u().subtitle }),
                                ],
                            }),
                        ],
                    });
                },
                _ = (e) => {
                    let { isActive: t, className: i } = e;
                    return (0, n.jsx)('div', { className: (0, a.$)(u().root, i), children: (0, n.jsx)(l.W, { isActive: t, width: 78, className: u().tab }) });
                };
            var h = i(72130),
                p = i.n(h);
            let v = (e) => {
                    let { isShimmerVisible: t, value: i, shimmer: s, children: r, onTabChange: l, className: c, elementId: d, forwardRef: u, ...m } = e;
                    return t && s ? s : (0, n.jsx)(o.tU, { className: (0, a.$)(p().root, c), value: i, elementId: d, onTabChange: l, ref: u, ...m, children: r });
                },
                b = (e) => {
                    let { isActive: t, className: i, shimmerClassName: s, count: r = 2 } = e;
                    return (0, n.jsx)('div', {
                        className: (0, a.$)(p().root, i),
                        children: Array.from({ length: r }, (e, i) => (0, n.jsx)(_, { isActive: t, className: s }, i)),
                    });
                },
                x = (e) => {
                    let { className: t, isActive: i, count: s = 2 } = e;
                    return (0, n.jsx)('div', { className: (0, a.$)(p().root, t), children: Array.from({ length: s }, (e, t) => (0, n.jsx)(m, { isActive: i }, t)) });
                },
                f = (0, s.forwardRef)((e, t) => {
                    let { ...i } = e;
                    return (0, n.jsx)(v, { forwardRef: t, ...i, 'data-test-id': r.S7.TAB_CAROUSEL });
                });
        },
        77455: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var n = i(88800),
                a = i(96706),
                s = i(53548),
                r = i(50987),
                o = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(64247);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, l.l)(),
                    { formatMessage: m } = (0, r.A)(),
                    [_, h] = (0, s.useState)(!1);
                return (0, s.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, n.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (_) return;
                    let s = { ...(0, a.HO)(e), isPinned: !e.isPinned };
                    h(!0);
                    let r = await e.togglePin();
                    (h(!1),
                        r
                            ? i((0, n.jsx)(u.l, { artist: s }), { containerId: o.u.INFO })
                            : i((0, n.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, t.isAuthorized, _, m, i]);
            };
        },
        77853: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionDislikesPage: () => em });
            var n = i(88800),
                a = i(84961),
                s = i(53548),
                r = i(58390),
                o = i(80822),
                l = i(37848),
                c = i(17392),
                d = i(85491),
                u = i(69630),
                m = i(98427),
                _ = i(44230),
                h = i(37670),
                p = i(72288),
                v = i(34303),
                b = (function (e) {
                    return ((e.TRACKS = 'tracks'), (e.ARTISTS = 'artists'), e);
                })({}),
                x = (function (e) {
                    return ((e[(e.TRACKS = 0)] = 'TRACKS'), (e[(e.ARTISTS = 1)] = 'ARTISTS'), e);
                })({}),
                f = i(23390),
                g = i.n(f),
                A = i(65724),
                C = i(50987),
                T = i(94394),
                S = i(31266),
                k = i(14847),
                y = i(21256),
                I = i(64284),
                j = i(98904),
                N = i(60266),
                E = i(37770),
                L = i(79418),
                O = i(74648),
                w = i(97674),
                P = i(46422),
                R = i(63807),
                D = i(16689),
                B = i(95228),
                M = i.n(B),
                z = i(87366),
                U = i(76099),
                W = i(4370),
                F = i(67174),
                K = i(14912),
                H = i(1952);
            let V = () =>
                    (0, n.jsxs)('div', {
                        className: M().tabsShimmer,
                        children: [(0, n.jsx)(H.W, { className: M().tabShimmer }), (0, n.jsx)(H.W, { className: M().tabShimmer })],
                    }),
                $ = (0, a.PA)((e) => {
                    var t, i, a, r, o, l, c, d, u, m;
                    let { tabsState: _, tabElementId: h, isStickyHeader: v = !1 } = e,
                        {
                            collection: { dislikes: f },
                        } = (0, p.g)(),
                        { formatMessage: g } = (0, C.A)(),
                        { isScrolling: A } = (0, s.useContext)(R.B),
                        T = ((e) => {
                            let t = (0, K.X)();
                            return (0, s.useCallback)(
                                (i) => {
                                    var n;
                                    switch ((null == (n = e.onTabChange) || n.call(e, i), i)) {
                                        case x.TRACKS: {
                                            let { href: e } = (0, F.u)(W.Z.collectionDislikes.href, { query: { tab: b.TRACKS } });
                                            t(e);
                                            break;
                                        }
                                        case x.ARTISTS: {
                                            let { href: e } = (0, F.u)(W.Z.collectionDislikes.href, { query: { tab: b.ARTISTS } });
                                            t(e);
                                        }
                                    }
                                },
                                [t, e],
                            );
                        })(_),
                        S = A ? -1 : 0;
                    v && (S = A ? 0 : -1);
                    let k = (0, s.useMemo)(() => {
                            var e, t;
                            return (null == (t = f.tracks) || null == (e = t.items) ? void 0 : e.length)
                                ? ''.concat(g({ id: 'entity-names.tracks' }), ' • ').concat(f.tracks.items.length)
                                : g({ id: 'entity-names.tracks' });
                        }, [null == (i = f.tracks) || null == (t = i.items) ? void 0 : t.length, g]),
                        y = (0, s.useMemo)(() => {
                            var e, t;
                            return (null == (t = f.artists) || null == (e = t.items) ? void 0 : e.length)
                                ? ''.concat(g({ id: 'entity-names.artists' }), ' • ').concat(f.artists.items.length)
                                : g({ id: 'entity-names.artists' });
                        }, [null == (r = f.artists) || null == (a = r.items) ? void 0 : a.length, g]);
                    return (0, n.jsxs)(U.wI, {
                        isShimmerVisible: f.isLoading,
                        shimmer: (0, n.jsx)(V, {}),
                        className: M().tabs,
                        elementId: h,
                        ..._,
                        onTabChange: T,
                        children: [
                            (0, n.jsx)(z.o, {
                                className: M().tab,
                                value: x.TRACKS,
                                title: k,
                                'aria-label': g(
                                    { id: 'entity-names.tracks-count' },
                                    { value: null != (u = null == (l = f.tracks) || null == (o = l.items) ? void 0 : o.length) ? u : 0 },
                                ),
                                'aria-hidden': A,
                                tabIndex: S,
                            }),
                            (0, n.jsx)(z.o, {
                                className: M().tab,
                                value: x.ARTISTS,
                                title: y,
                                'aria-label': g(
                                    { id: 'entity-names.artists-count' },
                                    { value: null != (m = null == (d = f.artists) || null == (c = d.items) ? void 0 : c.length) ? m : 0 },
                                ),
                                'aria-hidden': A,
                                tabIndex: S,
                            }),
                        ],
                    });
                }),
                q = (0, a.PA)((e) => {
                    let { tabsState: t, tabElementId: i } = e,
                        a = (0, P.W)(),
                        { isScrolling: r } = (0, s.useContext)(R.B);
                    return (0, n.jsxs)('header', {
                        className: M().root,
                        'aria-hidden': r,
                        'data-test-id': c.Xk.collection.COLLECTION_DISLIKES_PAGE_STATIC_HEADER,
                        children: [
                            (0, n.jsxs)('div', {
                                className: M().container,
                                children: [
                                    a.canBack && (0, n.jsx)(D.L, { withForwardControl: !1, withBackwardControl: a.canBack, shouldFocusOnMount: !r }),
                                    (0, n.jsx)(w.t, {
                                        variant: 'h2',
                                        weight: 'bold',
                                        size: 'xl',
                                        lineClamp: 1,
                                        className: M().title,
                                        'data-test-id': c.Xk.collection.COLLECTION_DISLIKES_PAGE_STATIC_HEADER_TITLE,
                                        children: (0, n.jsx)(O.A, { id: 'collection.my-dislikes' }),
                                    }),
                                ],
                            }),
                            (0, n.jsx)($, { tabsState: t, tabElementId: i }),
                        ],
                    });
                });
            var G = i(68878),
                X = i.n(G);
            let Y = (0, a.PA)((e) => {
                var t, i, a, r, l;
                let { forwardRef: c, tabsState: u, tabElementId: m } = e,
                    {
                        collection: { dislikes: _ },
                        settings: { isMobile: h },
                    } = (0, p.g)(),
                    { formatMessage: v } = (0, C.A)(),
                    b = _.artists.isLoading ? 10 : null != (r = null == (i = _.artists) || null == (t = i.items) ? void 0 : t.length) ? r : 0,
                    f = (0, s.useMemo)(
                        () => ({
                            Header: () => (0, n.jsx)(q, { tabsState: u, tabElementId: m }),
                            Footer: () => (0, n.jsx)(N.A, { children: (0, n.jsx)(j.w, { className: X().footer }) }),
                        }),
                        [m, u],
                    );
                return _.artists.isRejected
                    ? (0, n.jsx)(k.SomethingWentWrong, {})
                    : (0, n.jsx)('div', {
                          className: X().root,
                          children: (0, n.jsx)(d.Kp, {
                              value: u.value,
                              name: x.ARTISTS,
                              elementId: m,
                              className: X().tabPanel,
                              children: (0, n.jsx)(S.F, {
                                  blockId: I.U.ARTISTS,
                                  blockType: I.U.ARTISTS,
                                  blockPosX: 1,
                                  blockPosY: 1,
                                  objectsCount: null != (l = null == (a = _.artists.items) ? void 0 : a.length) ? l : 0,
                                  children: (0, n.jsx)(L.$, {
                                      className: (0, A.$)(X().scrollContainer, X().important),
                                      listClassName: (0, A.$)(X().content, X().content_withGrid),
                                      customComponents: f,
                                      initialItemCount: b,
                                      totalCount: b,
                                      itemContentCallback: (e) => {
                                          var t, i;
                                          let a = null == (i = _.artists) || null == (t = i.items) ? void 0 : t[e];
                                          if (!a) {
                                              let e = v({ id: 'loading-messages.entity-is-loading' }, { entityName: v({ id: 'entity-names.artist' }) });
                                              return (0, n.jsx)(E.V, { 'aria-label': e, round: !0, centered: !0 });
                                          }
                                          return (0, n.jsx)(
                                              T.B,
                                              {
                                                  objectType: o.DomainObjectType.Artist,
                                                  objectId: a.id,
                                                  objectPosX: 1,
                                                  objectPosY: e + 1,
                                                  children: (0, n.jsx)(y.a, { playbackBlockId: '', artist: a, contentLinesCount: 3, className: X().item }),
                                              },
                                              a.id,
                                          );
                                      },
                                      handleRef: c,
                                      context: { listAriaLabel: v({ id: 'entity-names.artists' }) },
                                      isMobileLayout: h,
                                      useWindowScroll: h,
                                  }),
                              }),
                          }),
                      });
            });
            var Z = i(18593),
                J = i(76843),
                Q = i(10829),
                ee = i(84384),
                et = i(99313),
                ei = i(6668),
                en = i(98644),
                ea = i(93015);
            let es = (0, a.PA)((e) => {
                var t, i, a, r, l;
                let { forwardRef: c, tabsState: u, tabElementId: m } = e,
                    { from: _ } = (0, ee.f)(),
                    {
                        collection: { dislikes: h },
                        settings: { isMobile: v },
                    } = (0, p.g)(),
                    { formatMessage: b } = (0, C.A)(),
                    f = (0, ei.w)(),
                    g = h.tracks.isLoading ? 10 : null != (r = null == (i = h.tracks) || null == (t = i.items) ? void 0 : t.length) ? r : 0,
                    y = (0, s.useCallback)(
                        (e) => {
                            var t;
                            null == (t = h.tracks) || t.getTracksByRange(e.startIndex, e.endIndex);
                        },
                        [h.tracks],
                    ),
                    E = (0, s.useMemo)(
                        () => ({
                            Header: () => (0, n.jsx)(q, { tabsState: u, tabElementId: m }),
                            Footer: () => (0, n.jsx)(N.A, { children: (0, n.jsx)(j.w, { className: X().footer }) }),
                        }),
                        [m, u],
                    );
                return h.tracks.isRejected
                    ? (0, n.jsx)(k.SomethingWentWrong, {})
                    : (0, n.jsx)('div', {
                          className: X().root,
                          children: (0, n.jsx)(d.Kp, {
                              value: u.value,
                              name: x.TRACKS,
                              elementId: m,
                              className: X().tabPanel,
                              children: (0, n.jsx)(S.F, {
                                  blockId: I.U.TRACK_LIST,
                                  blockType: I.U.TRACK_LIST,
                                  blockPosX: 1,
                                  blockPosY: 1,
                                  objectsCount: null != (l = null == (a = h.tracks.items) ? void 0 : a.length) ? l : 0,
                                  children: (0, n.jsx)(L.$, {
                                      className: (0, A.$)(X().scrollContainer, X().important),
                                      listClassName: (0, A.$)(X().content, X().content_tracks),
                                      customComponents: E,
                                      totalCount: g,
                                      itemContentCallback: (e) => {
                                          var t, i, a;
                                          let s = null == (a = h.tracks) || null == (i = a.items) || null == (t = i[e]) ? void 0 : t.data;
                                          if (!s) return (0, n.jsx)(ea.D, { isActive: !0, className: X().shimmerItem, variant: en.X.PLAYLIST });
                                          let r = f(e, {
                                              contextData: { type: Z.K.Various, meta: { id: et.H.DISLIKED_TRACKS }, from: _, playDisliked: !0 },
                                              entitiesData: h.tracks.sonataEntitiesData,
                                              queueParams: { index: e },
                                              loadContextMeta: !1,
                                          });
                                          return s.isTrackNonMusic
                                              ? (0, n.jsx)(T.B, {
                                                    objectType: s.objectType,
                                                    objectId: s.id,
                                                    objectPosX: 1,
                                                    objectPosY: e + 1,
                                                    children: (0, n.jsx)(J.K, { track: s, playContextParams: r, ignoreDislikedStyles: !0, withPodcastName: !0 }),
                                                })
                                              : (0, n.jsx)(T.B, {
                                                    objectType: o.DomainObjectType.Track,
                                                    objectId: s.id,
                                                    objectPosX: 1,
                                                    objectPosY: e + 1,
                                                    children: (0, n.jsx)(Q.K, { track: s, playContextParams: r, ignoreDislikedStyles: !0 }),
                                                });
                                      },
                                      onGetDataByRange: y,
                                      debounceDurationInMs: 300,
                                      handleRef: c,
                                      context: { listAriaLabel: b({ id: 'entity-names.tracks' }) },
                                      isMobileLayout: v,
                                      useWindowScroll: v,
                                  }),
                              }),
                          }),
                      });
            });
            var er = i(19696),
                eo = i(92518),
                el = i.n(eo);
            let ec = (0, a.PA)((e) => {
                let { tabsState: t, tabElementId: i } = e;
                return (0, n.jsxs)(n.Fragment, {
                    children: [
                        (0, n.jsx)(q, { tabsState: t, tabElementId: i }),
                        (0, n.jsxs)(d.Kp, {
                            value: t.value,
                            name: t.value,
                            elementId: i,
                            className: el().root,
                            'data-test-id': c.Xk.collection.COLLECTION_DISLIKES_PAGE_EMPTY_ROOT,
                            children: [
                                (0, n.jsx)(er.t, {
                                    className: el().icon,
                                    size: 'l',
                                    variant: 'album',
                                    'data-test-id': c.Xk.collection.COLLECTION_DISLIKES_PAGE_EMPTY_ICON,
                                }),
                                (0, n.jsx)(w.t, {
                                    className: el().title,
                                    variant: 'h3',
                                    size: 'xs',
                                    'data-test-id': c.Xk.collection.COLLECTION_DISLIKES_PAGE_EMPTY_HEAD,
                                    children: (0, n.jsx)(O.A, { id: 'entity-names.list-is-empty' }),
                                }),
                            ],
                        }),
                    ],
                });
            });
            var ed = i(93317);
            let eu = (0, a.PA)((e) => {
                    let { tabsState: t, tabElementId: i } = e,
                        { isScrolling: a } = (0, s.useContext)(R.B),
                        r = (0, P.W)();
                    return (0, n.jsx)(ed.Y, {
                        variant: ed.V.COMPOSITE,
                        staticClassName: (0, A.$)(M().staticHeader, M().important),
                        'aria-hidden': !a,
                        stickyClassName: (0, A.$)(M().stickyHeader, M().important),
                        stickyChild: (0, n.jsxs)('div', {
                            className: M().container,
                            'data-test-id': c.Xk.collection.COLLECTION_DISLIKES_PAGE_STICKY_HEADER,
                            children: [
                                r.canBack && (0, n.jsx)(D.L, { withForwardControl: !1, withBackwardControl: r.canBack, shouldFocusOnMount: !1, buttonSize: 'xs' }),
                                (0, n.jsx)($, { tabsState: t, tabElementId: i, isStickyHeader: !0 }),
                            ],
                        }),
                    });
                }),
                em = (0, a.PA)(() => {
                    let e = (0, r.useSearchParams)(),
                        {
                            user: t,
                            collection: { dislikes: i },
                            library: a,
                        } = (0, p.g)(),
                        { contentScrollRef: f, setContentScrollRef: A } = (0, _.g)(),
                        C = (0, s.useId)(),
                        T = (0, s.useMemo)(() => {
                            switch (e.get(v.K.TAB)) {
                                case b.TRACKS:
                                    break;
                                case b.ARTISTS:
                                    return x.ARTISTS;
                            }
                            return x.TRACKS;
                        }, [e]),
                        S = (0, d.zb)(T);
                    (t.account.data.uid || (0, r.notFound)(),
                        (0, h.J)(i.isResolved),
                        (0, s.useEffect)(
                            () => () => {
                                i.reset();
                            },
                            [i],
                        ));
                    let k = (0, s.useMemo)(() => {
                        switch (S.value) {
                            case x.TRACKS:
                                if (i.tracks.isEmpty) return (0, n.jsx)(ec, { tabsState: S, tabElementId: C });
                                return (0, n.jsx)(es, { forwardRef: A, tabsState: S, tabElementId: C });
                            case x.ARTISTS:
                                if (i.artists.isEmpty) return (0, n.jsx)(ec, { tabsState: S, tabElementId: C });
                                return (0, n.jsx)(Y, { forwardRef: A, tabsState: S, tabElementId: C });
                        }
                    }, [i.artists.isEmpty, i.tracks.isEmpty, A, C, S]);
                    if (i.isNeededToLoad) {
                        let e = [i.tracks.getData(), i.artists.getData(), a.getData()];
                        (0, s.use)(Promise.allSettled(e));
                    }
                    return (0, n.jsx)(l.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: o.AppScreen.CollectionTrackListScreen,
                        pageIdForFrom: m.b.OWN_DISLIKES,
                        children: (0, n.jsx)(u.h, {
                            scrollElement: f,
                            headerThreshold: 148,
                            children: (0, n.jsxs)('div', {
                                className: g().root,
                                'data-test-id': c.Xk.collection.COLLECTION_DISLIKES_PAGE,
                                children: [(0, n.jsx)(eu, { tabsState: S, tabElementId: C }), k],
                            }),
                        }),
                    });
                });
        },
        78523: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 77853)));
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => v });
            var n = i(88800),
                a = i(65724),
                s = i(61013),
                r = i(53548);
            let o = (e) => {
                    let { style: t, forwardRef: i, context: a, ...s } = e,
                        r = (null == a ? void 0 : a.listAriaLabel) || void 0,
                        o = (null == a ? void 0 : a.listRole) || 'region';
                    return (0, n.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: o, 'aria-label': r, style: { ...t }, ref: i, ...s });
                },
                l = (0, r.forwardRef)((e, t) => (0, n.jsx)(o, { forwardRef: t, ...e }));
            var c = i(16434),
                d = i.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: i, withFooter: s, withHeader: r, withForceScroll: o, ...l } = e;
                    return (0, n.jsx)('div', {
                        className: (0, a.$)(d().scroller, { [d().scroller_withFooter]: s, [d().scroller_withHeader]: r, [d().scroller_withForceScroll]: o }),
                        style: { ...t },
                        ref: i,
                        ...l,
                        tabIndex: -1,
                    });
                },
                m = (0, r.forwardRef)((e, t) => (0, n.jsx)(u, { forwardRef: t, ...e }));
            var _ = i(11689),
                h = i(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: a,
                            debounceDurationInMs: s = 100,
                            totalCount: o = 0,
                            shouldTriggerRangeChangedOn: l = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [m, p] = (0, r.useState)(null),
                        v = (0, r.useMemo)(
                            () =>
                                (0, _.A)((e) => {
                                    if ((null == a || a(e), l.length > 0 && p(e), t && i)) {
                                        let n = Math.floor(e.endIndex / t) + 1,
                                            a = Math.floor(e.startIndex / t);
                                        for (let e = a; e < n; e++) i(e);
                                    }
                                }, s),
                            [s, a, t, i, l],
                        );
                    (0, r.useEffect)(() => {
                        l.length > 0 && m && v(m);
                    }, l);
                    let b = (0, r.useMemo)(() => {
                        if (c)
                            return (0, _.A)((e) => {
                                c(e);
                            }, s);
                    }, [c, s]);
                    return (0, n.jsx)(h.sN, { ref: d, rangeChanged: v, totalCount: o, endReached: b, ...u });
                },
                v = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: o,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: _,
                            listClassName: h,
                            overscan: v = 700,
                            pageSize: b = 20,
                            totalCount: x,
                            totalRequests: f,
                            debounceDurationInMs: g,
                            initialItemCount: A,
                            minInitialItemCount: C = 20,
                            handleRef: T,
                            alwaysShowScrollbar: S = !1,
                            testId: k,
                            isMobileLayout: y = !1,
                            shouldTriggerRangeChangedOn: I,
                            ...j
                        } = e,
                        [N, E] = (0, r.useState)(!1),
                        L = (0, r.useMemo)(
                            () =>
                                (0, s.A)((e) => {
                                    E(e);
                                }, 100),
                            [],
                        ),
                        O = (0, r.useMemo)(() => {
                            var e, t;
                            return y
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == i ? void 0 : i.List) ? e : l,
                                      Item: null == i ? void 0 : i.Item,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == i ? void 0 : i.List) ? t : l,
                                      Item: null == i ? void 0 : i.Item,
                                      Header: null == i ? void 0 : i.Header,
                                      Footer: null == i ? void 0 : i.Footer,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  };
                        }, [i, f, y]),
                        w = A ? Math.min(A, C) : void 0;
                    return (0, n.jsxs)('div', {
                        className: (0, a.$)(d().root, { [d().root_scrolling]: N || S, [d().root_notScrolling]: !N && !S }, t),
                        'data-test-id': k,
                        children: [
                            y && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, n.jsx)(p, {
                                overscan: v,
                                components: O,
                                listClassName: h,
                                itemClassName: u,
                                isScrolling: L,
                                itemContent: _,
                                scrollerRef: T,
                                totalCount: x,
                                pageSize: b,
                                onPageHandler: o,
                                onRangeHandler: c,
                                debounceDurationInMs: g,
                                initialItemCount: w,
                                shouldTriggerRangeChangedOn: I,
                                ...j,
                            }),
                            y && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        85074: (e) => {
            e.exports = {
                message: 'NotificationDislike_message__RoxZH',
                text: 'NotificationDislike_text__fJHts',
                cover: 'NotificationDislike_cover__N5Oqu',
                image: 'NotificationDislike_image__jn4_4',
            };
        },
        85491: (e, t, i) => {
            'use strict';
            i.d(t, { Kp: () => p, oz: () => _, tU: () => m, zb: () => d });
            var n = i(12540),
                a = i(31006),
                s = i(53548),
                r = i(88800),
                o = { root: '_root_v06d5_1', button: '_button_v06d5_5', button_active: '_button_active_v06d5_9' },
                l = { root: '_root_r0bjp_1' },
                c = { root: '_root_p7d48_1' },
                d = (e) => {
                    let [t, i] = (0, s.useState)(e);
                    (0, s.useLayoutEffect)(() => {
                        i(e);
                    }, [e]);
                    let n = (0, s.useCallback)((e) => {
                        i(e);
                    }, []);
                    return (0, s.useMemo)(() => ({ value: t, onTabChange: n }), [t, n]);
                },
                u = (e) => {
                    let { className: t, variant: i = 'default', value: a, disabled: o, onTabChange: l, children: d, forwardRef: u, elementId: m = '', ..._ } = e;
                    return (0, r.jsx)('ol', {
                        className: (0, n.t)(c.root, c['root_variant_'.concat(i)], t),
                        ref: u,
                        role: 'tablist',
                        ..._,
                        children: d && s.Children.map(d, (e) => (0, s.cloneElement)(e, { onTabChange: l, active: e.props.value === a, disabled: o, elementId: m })),
                    });
                },
                m = (0, s.forwardRef)((e, t) => (0, r.jsx)(u, { forwardRef: t, ...e })),
                _ = (e) => {
                    let { className: t, onTabChange: i, active: l, value: c, loadingComponent: d, isLoadingInProgress: u, children: m, elementId: _ = '', ...h } = e,
                        p = (0, s.useCallback)(() => {
                            null == i || i(c);
                        }, [i, c]);
                    return u
                        ? d
                        : (0, r.jsx)('li', {
                              className: o.root,
                              children: (0, r.jsx)(a.t, {
                                  className: (0, n.t)(o.button, { [o.button_active]: l }, t),
                                  onClick: p,
                                  role: 'tab',
                                  id: ''.concat(_, '-').concat(c, '-tab'),
                                  'aria-controls': ''.concat(_, '-').concat(c, '-tabpanel'),
                                  'aria-selected': l,
                                  ...h,
                                  children: m,
                              }),
                          });
                },
                h = (e) => {
                    let { className: t, name: i, value: a, children: s, elementId: o = '', forwardRef: c, ...d } = e;
                    return (0, r.jsx)('div', {
                        className: (0, n.t)(l.root, t),
                        role: 'tabpanel',
                        hidden: a !== i,
                        id: ''.concat(o, '-').concat(a, '-tabpanel'),
                        'aria-labelledby': ''.concat(o, '-').concat(a, '-tab'),
                        ref: c,
                        ...d,
                        children: a === i && s,
                    });
                },
                p = (0, s.forwardRef)((e, t) => (0, r.jsx)(h, { forwardRef: t, ...e }));
        },
        87366: (e, t, i) => {
            'use strict';
            i.d(t, { o: () => p });
            var n = i(88800),
                a = i(65724),
                s = i(53548),
                r = i(17392),
                o = i(1952),
                l = i(85491),
                c = i(97674),
                d = i(24767),
                u = i(81877),
                m = i(8273),
                _ = i(58014),
                h = i.n(_);
            let p = (e) => {
                let {
                        className: t,
                        value: i,
                        title: _,
                        subtitle: p,
                        covers: v,
                        titleClassName: b,
                        withCovers: x,
                        withHeading: f,
                        withSubtitle: g,
                        isShimmerVisible: A,
                        ...C
                    } = e,
                    T = (0, s.useMemo)(
                        () =>
                            f
                                ? (0, n.jsx)(c.t, { className: (0, a.$)(h().title, b), variant: 'div', size: 'xs', weight: 'bold', lineClamp: 1, children: _ })
                                : (0, n.jsx)(d.t, {
                                      className: (0, a.$)(h().title, b),
                                      variant: 'div',
                                      type: 'controls',
                                      size: 'm',
                                      weight: 'bold',
                                      lineClamp: 1,
                                      children: _,
                                  }),
                        [_, b, f],
                    ),
                    S = (0, s.useMemo)(
                        () =>
                            x && !v && A
                                ? (0, n.jsx)(m.E, { width: 36, count: 1 })
                                : v
                                  ? (0, n.jsx)('span', {
                                        className: h().covers,
                                        children: v.map((e, t) => (0, n.jsx)(u.B, { className: h().image, src: e, fit: 'cover', size: 50, withAvatarReplace: !0 }, t)),
                                    })
                                  : null,
                        [v, A, x],
                    ),
                    k = (0, s.useMemo)(
                        () =>
                            g && !p && A
                                ? (0, n.jsx)(o.W, { isActive: !0, width: 84, className: h().shimmerSubtitle })
                                : p
                                  ? (0, n.jsx)(d.t, { className: h().subtitle, variant: 'div', type: 'controls', size: 's', weight: 'medium', lineClamp: 1, children: p })
                                  : null,
                        [A, p, g],
                    );
                return (0, n.jsxs)(l.oz, {
                    value: i,
                    className: (0, a.$)(
                        h().root,
                        { [h().tab_size_s]: !g && x, [h().tab_size_m]: !g && !x, [h().tab_withCovers]: x, [h().tab_withMissingCovers]: x && !v },
                        t,
                    ),
                    'data-test-id': r.S7.TAB,
                    ...C,
                    children: [S, (0, n.jsxs)('span', { className: h().description, children: [T, k] })],
                });
            };
        },
        87762: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => s });
            var n = i(53548),
                a = i(52150);
            function s() {
                return (0, n.useContext)(a.H);
            }
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => p });
            var n = i(88800),
                a = i(65724),
                s = i(84961),
                r = i(53548),
                o = i(50987),
                l = i(17392),
                c = i(19696),
                d = i(62837),
                u = i(72288),
                m = i(94398),
                _ = i(17332),
                h = i.n(_);
            let p = (0, s.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: s, containerClassName: _, variant: p,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: v = 'xxxs',
                    ...b
                } = e,
                    { formatMessage: x } = (0, o.A)(),
                    {
                        settings: { isMobile: f },
                    } = (0, u.g)(),
                    [g, A] = (0, r.useState)(null);
                (0, r.useEffect)(() => {
                    i && i().then(A);
                }, [i, s]);
                let {
                    iconVariant: C,
                    descriptionText: T,
                    isTooltipEnabled: S,
                    ariaLabel: k,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: n, isMobile: a } = e,
                        s = (null == n ? void 0 : n.join('\n')) || '';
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
                        })(i),
                        descriptionText: s,
                        isTooltipEnabled: !!(null == n ? void 0 : n.length) && !a,
                        ariaLabel: s.length > 0 ? s : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: p, descriptionTexts: g, isMobile: f }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = p === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${v})`, height: `var(--ym-icon-size-${v})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, n.jsx)(m.k, {
                    description: T,
                    placement: 'bottom-start',
                    enabled: S,
                    children: (0, n.jsx)('span', {
                        className: _,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, n.jsxs)('svg', {
                                      className: (0, a.$)(h().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': k,
                                      style: iconStyle,
                                      ...b,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, n.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, n.jsx)('text', {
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
                                : (0, n.jsx)(c.t, {
                                      className: (0, a.$)(h().explicitMark, t),
                                      'aria-label': k,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : C,
                                      size: resolvedIcon ? resolvedIcon.size : v,
                                      style: iconStyle,
                                      ...b,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        91959: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => a });
            var n = i(58217);
            let a = (e) => {
                let { artist: t, callback: i, shouldHistoryBack: a } = e;
                return (0, n.l)({ entity: t, callback: i, modalBehavior: void 0 === a ? void 0 : { shouldHistoryBack: a }, preventDefaultWhenSafe: !0 });
            };
        },
        92518: (e) => {
            e.exports = {
                root: 'CollectionDislikesPageEmpty_root__F9g35',
                icon: 'CollectionDislikesPageEmpty_icon__hbz5L',
                title: 'CollectionDislikesPageEmpty_title__AqUTM',
            };
        },
        92966: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => p });
            var n = i(88800),
                a = i(50987),
                s = i(18755),
                r = i(87762),
                o = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(96706),
                m = i(53548),
                _ = i(19388),
                h = i(96295);
            let p = (e) => {
                let {
                        user: t,
                        paywall: i,
                        albumCPA: { isPlusCPAEnabled: p },
                    } = (0, c.g)(),
                    { formatMessage: v } = (0, a.A)(),
                    { notify: b } = (0, l.l)(),
                    x = (() => {
                        let { notify: e } = (0, l.l)(),
                            { fullscreenPlayer: t } = (0, c.g)(),
                            [i, r] = (0, m.useState)(!1),
                            { formatMessage: p } = (0, a.A)();
                        return (0, s.c)(async (a) => {
                            let { album: s, withLink: l = !0, withNotification: c = !0 } = a;
                            if (i) return;
                            let m = { ...(0, u.HO)(s), url: s.url, isLiked: !s.isLiked };
                            r(!0);
                            let v = await s.toggleLike();
                            if ((r(!1), !c)) return;
                            let b = t.isOpened;
                            v === _.f.OK
                                ? e((0, n.jsx)(h.T, { withLink: l, album: m }), { containerId: b ? o.u.FULLSCREEN_INFO : o.u.INFO })
                                : e((0, n.jsx)(d.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: b ? o.u.FULLSCREEN_ERROR : o.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: f } = (0, r.T)();
                return (0, s.c)(async () => {
                    if (e)
                        return p({ pageAlbumId: f, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void i.openModal()
                            : t.isAuthorized
                              ? x({ album: e })
                              : void b((0, n.jsx)(d.h, { error: v({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                });
            };
        },
        93434: (e) => {
            e.exports = {
                controls: 'ArtistCard_controls__jsqqI',
                cover: 'ArtistCard_cover__29ShU',
                root: 'ArtistCard_root__x67BK',
                srTitleLink: 'ArtistCard_srTitleLink__jzfOW',
                coverBlock: 'ArtistCard_coverBlock__dBL4x',
                image: 'ArtistCard_image__pONJx',
                titleLink: 'ArtistCard_titleLink__G8Puz',
                playButton: 'ArtistCard_playButton__XZoTr',
                likeButton: 'ArtistCard_likeButton__LU9TL',
                menuButton: 'ArtistCard_menuButton__EynXG',
                pinButton: 'ArtistCard_pinButton__G_VOi',
                trailerButton: 'ArtistCard_trailerButton__a2NHm',
                control: 'ArtistCard_control___qv5j',
            };
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => d });
            var n = i(88800),
                a = i(17392),
                s = i(24792),
                r = i(24767),
                o = i(37438),
                l = i.n(o);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: i, title: o, placement: d = 'top', children: u } = e;
                    return (0, n.jsxs)(s.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, n.jsx)(s.Z, {
                                className: l().root,
                                'data-test-id': a.S7.TOOLTIP_WITH_TITLE,
                                children: (0, n.jsxs)('div', {
                                    className: l().text,
                                    children: [
                                        o && (0, n.jsx)(r.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: o }),
                                        (0, n.jsx)(r.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: l().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        95228: (e) => {
            e.exports = {
                root: 'CollectionDislikesPageHeader_root__lZ6LT',
                container: 'CollectionDislikesPageHeader_container__ACUbW',
                title: 'CollectionDislikesPageHeader_title__6h9Km',
                tabs: 'CollectionDislikesPageHeader_tabs__gt5AJ',
                tab: 'CollectionDislikesPageHeader_tab__bxN5I',
                tabsShimmer: 'CollectionDislikesPageHeader_tabsShimmer__akKoq',
                tabShimmer: 'CollectionDislikesPageHeader_tabShimmer__0QLuH',
                staticHeader: 'CollectionDislikesPageHeader_staticHeader__75rsF',
                important: 'CollectionDislikesPageHeader_important__5ZM6D',
                stickyHeader: 'CollectionDislikesPageHeader_stickyHeader__cAkxR',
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
        95958: (e, t, i) => {
            'use strict';
            i.d(t, { J9: () => o, NU: () => s, R8: () => d, U_: () => a, VT: () => r, Vj: () => u, n4: () => c, uU: () => n, z9: () => l });
            var n = 'http.method',
                a = 'http.url',
                s = 'http.url.query',
                r = 'http.request.headers',
                o = 'http.response.headers',
                l = 'http.status_code',
                c = 'http.response.duration',
                d = 'exception.message',
                u = 'exception.code';
        },
        96295: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var n = i(88800),
                a = i(84961),
                s = i(42729),
                r = i(5048);
            let o = (0, a.PA)((e) => {
                let { album: t, closeToast: i, withLink: a } = e,
                    o = (0, r.b)(t.type);
                return (0, n.jsx)(s.O, {
                    closeToast: i,
                    entityVariant: o,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: a,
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
        98331: (e, t, i) => {
            'use strict';
            function n({ component: e, status: t, method: i, path: n, host: a }) {
                let s = a ? `${a} ` : '';
                return `[${e}] Request ${t} ${i} ${s}${n}`;
            }
            i.d(t, { n: () => n });
        },
        98939: (e, t, i) => {
            'use strict';
            i.d(t, { dZ: () => p, Nh: () => v, xW: () => d });
            var n = i(9519),
                a = i(98331),
                s = i(95958),
                r = i(33580),
                o = i(16992),
                l = i(69629);
            function c(e, t, i) {
                let n = (function (e) {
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
                                                return [null === e ? 'null' : l(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return l(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(i);
                void 0 !== n && (e[t] = n);
            }
            let d = [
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
            function u(e, t) {
                let i = {},
                    n = e instanceof Headers ? e.entries() : Object.entries((0, r.u4)(e) ? e : {}),
                    a = 'request' === t ? s.VT : s.J9;
                for (let [e, t] of n) {
                    let n = e.toLowerCase(),
                        s = d.includes('request.headers.'.concat(n)) || d.includes('response.headers.'.concat(n)) ? 'SECRET' : t;
                    c(i, ''.concat(a, '.').concat(n), s);
                }
                return i;
            }
            function m(e) {
                return (0, r.u4)(e) ? e : {};
            }
            function _(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function h(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class p {
                logError(e, t, i, n) {
                    var a, s, r;
                    let o = m(i.cause),
                        l = m(o.request),
                        c = m(o.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (a = l.method) ? a : c.method,
                            url: _(l.url) || _(l.requestUrl) || _(c.url),
                            headers: null != (s = l.headers) ? s : c.headers,
                            body: 'function' == typeof l.json ? void 0 : null != (r = l.json) ? r : c.json,
                        },
                        response: void 0 === o.response ? void 0 : m(o.response),
                        error: i,
                        retryCount: n,
                    });
                }
                log(e) {
                    var t, i;
                    let { level: n, status: r, request: l, error: d } = e,
                        p = _(l.url),
                        v = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(p),
                        b = (function (e, t, i) {
                            let { request: n, response: a, retryCount: r } = e,
                                o = {};
                            if (
                                (c(o, s.uU, n.method),
                                c(o, s.U_, t),
                                c(o, s.NU, (null == i ? void 0 : i.search) ? i.search.slice(1) : void 0),
                                c(o, 'http.request.body', n.body),
                                c(o, 'http.request.retries', r),
                                Object.assign(o, u(n.headers, 'request')),
                                a)
                            ) {
                                let e = m(a.timings);
                                (c(o, s.z9, h(a)), c(o, s.n4, m(e.phases).total), Object.assign(o, u(a.headers, 'response')));
                            }
                            return o;
                        })(e, p, v),
                        x = 'string' == typeof l.method && l.method ? l.method : 'unknown',
                        f = (0, a.n)({
                            component: 'Resource',
                            status: r,
                            method: x,
                            host: null != (t = null == v ? void 0 : v.origin) ? t : 'unknown',
                            path: null != (i = null == v ? void 0 : v.pathname) ? i : 'unknown',
                        });
                    if (!d) return void this.logger[n](f, b);
                    let [g, A] = (0, o.$)(f, d),
                        C = { ...b, ...A };
                    (c(C, 'exception.data', d.data), this.logger[n](g, C));
                }
                constructor(e) {
                    ((0, n._)(this, 'logger', void 0),
                        (0, n._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, n._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, n._)(this, 'afterResponseHook', (e) => {
                            let t = m(e),
                                i = h(t);
                            if (void 0 !== i && i >= 200 && i <= 299) {
                                let i = m(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: i.method, url: e.url, headers: i.headers, body: i.body }, response: t });
                            }
                            return e;
                        }),
                        (0, n._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let v = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99313: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => n });
            var n = (function (e) {
                return ((e.DISLIKED_TRACKS = 'disliked-tracks'), (e.VARIOUS_CLIP_CONTEXT = 'various-clip-context'), e);
            })({});
        },
        99890: (e, t, i) => {
            'use strict';
            i.d(t, { C8: () => s, UC: () => r, dM: () => o, uV: () => l });
            var n = i(89916),
                a = i(98939);
            let s = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                r = (e) => (e.uid ? 'authorized' : 'no-uid'),
                o = (e) => {
                    if (!(e instanceof n.m5) || !(0, a.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, a.Nh)(e.cause)) return;
                        let t = e.cause.response;
                        if ('object' == typeof t && null !== t) {
                            if ('statusCode' in t && 'number' == typeof t.statusCode) return t.statusCode;
                            if ('status' in t && 'number' == typeof t.status) return t.status;
                        }
                    })(e);
                    return void 0 === t ? 'transport' : 401 === t ? '401' : t >= 400 && t < 500 ? '4xx' : t >= 500 && t < 600 ? '5xx' : 'unexpected';
                },
                l = (e) => {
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
                4262, 9087, 3089, 3418, 692, 1191, 3776, 5395, 5926, 4119, 6263, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 9638,
                5200, 1424, 3317, 5847, 2591, 467, 3563, 763, 2670, 7358,
            ],
            () => e((e.s = 78523)),
        ),
            (_N_E = e.O()));
    },
]);

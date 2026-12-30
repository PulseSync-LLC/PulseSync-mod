(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9394],
    {
        108: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => a });
            var r = i(50987),
                s = i(64485);
            let a = (e, t) => {
                let { formatMessage: i } = (0, r.A)();
                if (e)
                    switch (t) {
                        case s._.AUDIOBOOK:
                            return i({ id: 'non-music.shelf-unsubscribe' });
                        case s._.FAIRY_TALE:
                            return i({ id: 'interface-actions.do-not-like' });
                        default:
                            return i({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case s._.AUDIOBOOK:
                        return i({ id: 'non-music.shelf-subscribe' });
                    case s._.FAIRY_TALE:
                        return i({ id: 'interface-actions.like' });
                    default:
                        return i({ id: 'interface-actions.subscribe' });
                }
            };
        },
        936: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 57208)));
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
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => a });
            var r = i(72288),
                s = i(97956);
            let a = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: a },
                    experiments: n,
                } = (0, r.g)();
                return (
                    !(null == a ? void 0 : a.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = n.getExperiment(s.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        5048: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => a });
            var r = i(64485),
                s = i(15077);
            let a = (e) => {
                switch (e) {
                    case r._.PODCAST:
                        return s.c.PODCAST;
                    case r._.AUDIOBOOK:
                        return s.c.AUDIOBOOK;
                    case r._.FAIRY_TALE:
                        return s.c.FAIRY_TALE;
                    default:
                        return s.c.ALBUM;
                }
            };
        },
        6668: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => a });
            var r = i(53548),
                s = i(18755);
            let a = () => {
                let e = (0, r.useRef)(new Map());
                return (
                    (0, r.useLayoutEffect)(
                        () => (
                            e.current.size > 0 && e.current.clear(),
                            () => {
                                e.current.clear();
                            }
                        ),
                        [],
                    ),
                    (0, s.c)((t, i) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, i), i)))
                );
            };
        },
        7628: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => p });
            var r = i(88800),
                s = i(74648),
                a = i(58390),
                n = i(17392),
                l = i(18755),
                o = i(31006),
                c = i(24767),
                d = i(99890),
                u = i(4086),
                m = i(41928);
            let p = (e) => {
                let { size: t = 'm', variant: i = 'default', color: p = 'primary', withRipple: h = !0, buttonText: _, isBlock: g, key: v, className: x } = e,
                    b = (0, a.useRouter)(),
                    k = (0, m.N)().get(u.QG),
                    S = (0, l.c)(() => {
                        k.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), b.push(k.authorizationUrl));
                    });
                return (0, r.jsx)(
                    o.t,
                    {
                        onClick: S,
                        className: x,
                        isBlock: g,
                        color: p,
                        variant: i,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': n.S7.UNAUTHORIZED_BUTTON,
                        children: _ || (0, r.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, r.jsx)(s.A, { id: 'authorization.enter-button' }) }),
                    },
                    v,
                );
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
            var r = i(88800),
                s = i(65724),
                a = i(53548),
                n = i(50987),
                l = i(74648),
                o = i(17392),
                c = i(31006),
                d = i(19696),
                u = i(24767),
                m = i(59304),
                p = i(4044),
                h = i.n(p);
            let _ = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    p = (0, a.useRef)(null),
                    { formatMessage: _ } = (0, n.A)();
                (0, a.useEffect)(() => {
                    var e;
                    null == (e = p.current) || e.focus({ preventScroll: !0 });
                }, []);
                let g = (0, a.useMemo)(
                    () =>
                        (0, r.jsxs)('div', {
                            className: h().message,
                            'data-test-id': o.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, r.jsx)(u.t, {
                                    className: h().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, r.jsx)(l.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, r.jsx)(c.t, {
                                    ref: p,
                                    className: h().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': _({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, r.jsx)(d.t, { variant: 'reset', size: 'xxs', className: h().icon }),
                                }),
                            ],
                        }),
                    [_, t],
                );
                return (0, r.jsx)(m.$, { className: (0, s.$)(h().root, h().important), message: g, closeToast: i });
            };
        },
        10829: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => x });
            var r = i(88800),
                s = i(65724),
                a = i(84961),
                n = i(53548),
                l = i(17392),
                o = i(34126),
                c = i(39079),
                d = i(72288),
                u = i(39267),
                m = i(13619),
                p = i(73805),
                h = i(15232),
                _ = i(56712),
                g = i(26243),
                v = i.n(g);
            let x = (0, a.PA)((e) => {
                var t;
                let {
                        track: i,
                        playContextParams: a,
                        className: g,
                        withDNDBlock: x,
                        isDragging: b,
                        draggingClassName: k,
                        ignoreDislikedStyles: S,
                        withSecondaryColor: f,
                        handleRemove: C,
                        withDislike: A,
                        withTrailer: T = !0,
                        beforeTitle: N,
                        removeButtonAriaLabel: j,
                        hideControls: I,
                    } = e,
                    y = (0, c.D)({ playContextParams: a, entityId: i.entityId }),
                    {
                        settings: { isMobile: L },
                    } = (0, d.g)(),
                    E = (0, o.X)(i.trackSource, { isMobile: L }),
                    w = (0, n.useCallback)(
                        (e) =>
                            (0, r.jsx)(u.q, {
                                hasContentRestrictionModalAccess: i.isAvailable && i.isRestrictedByContentSettings,
                                isAvailable: i.isAvailableForInteraction,
                                isDisliked: i.isDisliked,
                                coverUri: i.coverUri,
                                title: i.title,
                                className: v().playButtonCell,
                                ignoreDislikedStyles: S,
                                radius: 'xs',
                                ...e,
                            }),
                        [S, i.coverUri, i.isAvailable, i.isRestrictedByContentSettings, i.isAvailableForInteraction, i.isDisliked, i.title],
                    );
                return (0, r.jsx)(_.C, {
                    className: (0, s.$)(g, { [v().trackWithDots]: x, [v().important]: x }),
                    track: i,
                    beforeBlock: x ? (0, r.jsx)(m.O, { className: (0, s.$)(v().dots, k), isDragging: b }) : void 0,
                    meta: (0, r.jsx)(h.j, { withArtistLink: E, beforeTitle: N, track: i, ignoreDislikedStyles: S, withSecondaryColor: f }),
                    playButtonCellRender: w,
                    controls: (0, r.jsx)(p.Q, {
                        track: i,
                        className: v().controlsBarCell,
                        ignoreDislikedStyles: S,
                        utmLink: null == (t = a.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: f,
                        handleRemove: C,
                        withDislike: A,
                        withTrailer: T,
                        removeButtonAriaLabel: j,
                        hideControls: I,
                    }),
                    ...y,
                    'data-test-id': l.Kq.track.TRACK_PLAYLIST,
                });
            });
        },
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => F });
            var r = i(88800),
                s = i(65724),
                a = i(84961),
                n = i(53548),
                l = i(65840),
                o = i(24792),
                c = i(24548),
                d = i(18755),
                u = i(72288),
                m = i(35994);
            let p = (e, t) => {
                let { withLink: i, separator: r } = t,
                    s = i && !e.various ? (0, m.R)(e.id) : null;
                return { artist: e, name: e.name, separator: r, link: s };
            };
            var h = i(21010),
                _ = i.n(h),
                g = i(17392),
                v = i(24767),
                x = i(91292),
                b = i(50987),
                k = i(80822),
                S = i(7600),
                f = i(78940),
                C = i(55693),
                A = i(58217);
            let T = (0, a.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: s, captionSize: a = 'm', allArtistsTitle: n, withCustomTooltip: l, hoverSettings: c } = e,
                        {
                            name: m,
                            link: p,
                            title: h,
                            ariaLabel: _,
                            tooltipText: T,
                            isTooltipEnabled: N,
                            handleNavigate: j,
                        } = ((e) => {
                            var t, i;
                            let { item: r, allArtistsTitle: s, withCustomTooltip: a } = e,
                                { formatMessage: n } = (0, b.A)(),
                                l = ((e, t) => {
                                    let { item: i, allArtistsTitle: r, withCustomTooltip: s } = e,
                                        a = r || i.name;
                                    return {
                                        ...i,
                                        title: s ? void 0 : a,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: a,
                                        isTooltipEnabled: !r && s,
                                    };
                                })({ item: r, allArtistsTitle: s, withCustomTooltip: a }, n),
                                {
                                    track: o,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                m = (0, f.Z)(null != (i = null == (t = l.link) ? void 0 : t.href) ? i : l.artist.url),
                                { sendNavigateSearchFeedback: p } = (0, C.z)(),
                                h = (0, S.S)(),
                                _ = (0, d.c)((e) => {
                                    (c && o.isOpened && o.close(), m(e));
                                }),
                                g = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: r, fullscreenPlayer: s, fullscreenVideoPlayer: a } = (0, u.g)(),
                                        { modal: n } = r;
                                    return (0, A.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), n.isOpened && (r.reset(), n.close()), s.isOpened && s.close());
                                        },
                                        onAfterHandled: () => {
                                            a.modal.isOpened && a.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: l.artist, callback: _ }),
                                v = (0, d.c)((e) => {
                                    (h({ to: k.AppScreen.ArtistScreen }), null == p || p(), g(e));
                                });
                            return { ...l, handleNavigate: v };
                        })({ item: t, allArtistsTitle: n, withCustomTooltip: l });
                    return p
                        ? (0, r.jsx)(x.N, {
                              ...p,
                              'aria-label': _,
                              className: i,
                              onClick: j,
                              title: h,
                              'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, r.jsx)(o.m, {
                                  enabled: N,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: T,
                                  hoverSettings: c,
                                  children: (0, r.jsx)(v.t, { variant: 'span', type: 'entity', size: a, weight: 'medium', className: s, children: m }),
                              }),
                          })
                        : (0, r.jsx)(o.m, {
                              enabled: N,
                              offsetOptions: 4,
                              placement: 'top',
                              text: T,
                              hoverSettings: c,
                              children: (0, r.jsx)(v.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: a,
                                  weight: 'medium',
                                  className: s,
                                  title: h,
                                  'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: m,
                              }),
                          });
                }),
                N = (e) => {
                    let { group: t, linkClassName: i, captionClassName: s, captionSize: a, allArtistsTitle: l, withCustomTooltip: o, hoverSettings: c } = e;
                    return (0, r.jsxs)(r.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, r.jsx)(T, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: s,
                                captionSize: a,
                                allArtistsTitle: l,
                                withCustomTooltip: o,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, r.jsxs)(
                                    n.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, r.jsx)(T, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: s,
                                                captionSize: a,
                                                allArtistsTitle: l,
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
            var j = i(74648),
                I = i(59583);
            let y = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: a } = e;
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        ' ',
                        (0, r.jsx)(I.N, {
                            role: 'button',
                            href: '',
                            className: (0, s.$)(_().spoiler, i),
                            onClick: a,
                            rel: 'nofollow',
                            'data-test-id': g.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, r.jsx)(j.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var L = i(61013),
                E = i(87819),
                w = i(40634),
                R = i(48468),
                P = i.n(R);
            let O = (0, a.PA)((e) => {
                    let { label: t, artists: i, forwardRef: s } = e;
                    return (0, r.jsxs)(o.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, E.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, r.jsx)('div', { ref: s, children: t }),
                            (0, r.jsx)(o.Z, { className: P().tooltipContent, children: i.map((e) => (0, r.jsx)(w.V, { artist: e, className: P().artistItem }, e.id)) }),
                        ],
                    });
                }),
                D = (0, n.forwardRef)((e, t) => (0, r.jsx)(O, { forwardRef: t, ...e }));
            var M = i(42551),
                B = i(70396),
                z = i.n(B);
            let U = (0, a.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: a } = (0, b.A)();
                    return (0, r.jsx)(M.W1, {
                        isMobile: !0,
                        className: (0, s.$)(z().root, z().important),
                        label: t,
                        ariaLabel: a({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, r.jsx)(w.V, { artist: e }, e.id)),
                    });
                }),
                W = (0, a.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: s } = e,
                        [a, o] = (0, n.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        m = (0, d.c)(() => {
                            let e = s.current;
                            e && o(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        p = (0, l.L)(() =>
                            (0, L.A)(() => {
                                m();
                            }, 100),
                        );
                    if (
                        ((0, n.useEffect)(
                            () => (
                                window.addEventListener('resize', p),
                                m(),
                                () => {
                                    window.removeEventListener('resize', p);
                                }
                            ),
                            [p, m],
                        ),
                        (0, n.useEffect)(() => {
                            m();
                        }, [t, m]),
                        0 !== t.length)
                    )
                        return (a || c) && (!c || 1 !== t.length) ? (c ? (0, r.jsx)(U, { artists: t, label: i }) : (0, r.jsx)(D, { artists: t, label: i })) : i;
                }),
                F = (0, a.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: a,
                            linkClassName: m,
                            captionClassName: h,
                            captionSize: g,
                            variant: v = 'breakAll',
                            spoilerComponent: x,
                            ...b
                        } = e,
                        k = ((e) => {
                            var t, i, r;
                            let { separator: s, visibleArtistsCount: a, withLink: l, withComposer: o, artistIdWithoutLink: c, withContextMenu: m } = e,
                                h = null != (t = e.artists) ? t : [],
                                _ = null == (i = e.withAllArtistsTitle) || i,
                                g = null == (r = e.withCustomTooltip) || r,
                                v = (0, n.useRef)(null),
                                [x, b] = (0, n.useState)(!1),
                                {
                                    settings: { isMobile: k },
                                } = (0, u.g)(),
                                S = ((!k || 1 === h.length) && m) || !m,
                                f = ((e, t) => {
                                    var i, r, s;
                                    let a = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        n = null == (r = null == t ? void 0 : t.withLink) || r,
                                        l = null != (s = null == t ? void 0 : t.separator) ? s : ', ',
                                        o = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(l),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: r } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => r || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: a, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: r, separator: s, isFirst: a } = t;
                                                return {
                                                    primary: p(e, { withLink: r, separator: a ? void 0 : s }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = s ? e.separator : '';
                                                        return p(e, { withLink: r, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: n && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: l, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: o,
                                        hiddenArtistsCount: d,
                                    };
                                })(h, { separator: s, visibleArtistsCount: x ? void 0 : a, withComposer: o, withLink: !!S && l, artistIdWithoutLink: c }),
                                C = _ ? f.allArtistsTitle : '',
                                A = (0, d.c)((e) => {
                                    (b(!0), e.preventDefault());
                                });
                            return {
                                artists: h,
                                groups: f.groups,
                                hiddenArtistsCount: f.hiddenArtistsCount,
                                allArtistsTitle: C,
                                withCustomTooltip: g,
                                withContextMenu: m,
                                labelRef: v,
                                handleOnSpoilerClick: A,
                                isTooltipEnabled: !!C && g && !m && !k,
                                title: !C || g || m ? void 0 : C,
                            };
                        })(b),
                        S = (0, l.L)(() =>
                            k.hiddenArtistsCount <= 0
                                ? null
                                : (0, n.isValidElement)(x)
                                  ? x
                                  : (0, r.jsx)(y, { spoilerClassName: a, spoilerArtistsCount: k.hiddenArtistsCount, handleOnSpoilerClick: k.handleOnSpoilerClick }),
                        ),
                        f = (0, r.jsx)(o.m, {
                            referenceRef: k.labelRef,
                            enabled: k.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: k.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, r.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, s.$)(_().root, _()['root_variant_'.concat(v)], { [_().root_clamp]: i && i > 0, [_().ellipsis]: !i }, t),
                                title: k.title,
                                children: [
                                    k.groups.map((e) =>
                                        (0, r.jsx)(
                                            N,
                                            {
                                                group: e,
                                                linkClassName: m,
                                                captionClassName: h,
                                                captionSize: g,
                                                allArtistsTitle: k.allArtistsTitle,
                                                withCustomTooltip: k.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    S,
                                ],
                            }),
                        });
                    return k.withContextMenu ? (0, r.jsx)(W, { labelRef: k.labelRef, artists: k.artists, label: f }) : f;
                });
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => L });
            var r = i(88800),
                s = i(65724),
                a = i(84961),
                n = i(53548),
                l = i(74648);
            i(30282);
            var o = i(80822),
                c = i(78126),
                d = i(17533),
                u = i(37848),
                m = i(31006),
                p = i(19696),
                h = i(97674),
                _ = i(24767),
                g = i(44230),
                v = i(4370),
                x = i(72288),
                b = i(97956),
                k = i(16689),
                S = i(74402),
                f = i(78940);
            let C = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var A = i(96856),
                T = i.n(A);
            let N = (0, a.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: a } = e,
                    { slam: n } = (0, x.g)(),
                    { contentRef: o } = (0, g.g)(),
                    c = (0, f.Z)(v.Z.mymusicDownloadsTracks.href);
                return (0, r.jsxs)('div', {
                    className: (0, s.$)(T().root, t),
                    children: [
                        i &&
                            (0, r.jsx)(k.L, {
                                withBackwardFallback: '/',
                                className: (0, s.$)(T().navigation, { [T().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: a,
                            }),
                        (0, r.jsxs)('div', {
                            className: (0, s.$)(T().content, { [T().content_shrink]: !i }),
                            children: [
                                (0, r.jsx)(S._, { className: T().image, src: C.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, r.jsxs)('div', {
                                    className: T().message,
                                    children: [
                                        (0, r.jsx)(h.t, {
                                            className: T().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, r.jsx)(l.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, r.jsx)(_.t, {
                                            className: T().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, r.jsx)(l.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                n.hasDownloadedTracks &&
                                    (0, r.jsx)(m.t, {
                                        className: T().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, r.jsx)(_.t, {
                                            className: T().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, r.jsx)(l.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var j = i(9184),
                I = i.n(j);
            let y = (0, a.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: a } = e,
                        u = (0, n.useContext)(x.P),
                        { contentRef: S } = (0, g.g)(),
                        f = null == u ? void 0 : u.experiments.checkExperiment(b.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let C = (0, d.I)(),
                        A = (0, n.useCallback)(() => {
                            (C({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = v.Z.main.href));
                        }, [C]);
                    return f
                        ? (0, r.jsx)(N, { className: t, withBackwardControl: i, onBack: a })
                        : (0, r.jsxs)('div', {
                              className: (0, s.$)(I().root, t),
                              children: [
                                  i &&
                                      (0, r.jsx)(k.L, {
                                          withBackwardFallback: '/',
                                          className: (0, s.$)(I().navigation, { [I().navigation_desktop]: !S }),
                                          withForwardControl: !1,
                                          onBackwardClick: a,
                                      }),
                                  (0, r.jsxs)('div', {
                                      className: (0, s.$)(I().content, { [I().content_shrink]: !i }),
                                      children: [
                                          (0, r.jsx)(p.t, { className: I().icon, variant: 'attention', size: 'xxl' }),
                                          (0, r.jsx)(h.t, {
                                              className: (0, s.$)(I().title, I().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, r.jsx)(l.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, r.jsxs)(_.t, {
                                              className: (0, s.$)(I().text, I().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, r.jsx)(l.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, r.jsx)(m.t, {
                                              onClick: A,
                                              className: I().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, r.jsxs)(_.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, r.jsx)(l.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                L = (e) =>
                    (0, r.jsx)(u.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, r.jsx)(y, { ...e }),
                    });
            L.displayName = 'SomethingWentWrong';
        },
        15232: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => T });
            var r = i(88800),
                s = i(65724),
                a = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(58390),
                c = i(17392),
                d = i(65840),
                u = i(24792),
                m = i(24767),
                p = i(13946),
                h = i(55693),
                _ = i(72288),
                g = i(24548),
                v = i(85587),
                x = i(90224),
                b = i(91292),
                k = i(7608),
                S = i(6667),
                f = i(85463),
                C = i(65462),
                A = i.n(C);
            let T = (0, a.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: i,
                        track: a,
                        albumArtists: C,
                        withExplicitMark: T,
                        withSecondaryColor: N,
                        captionSize: j = 'm',
                        explicitSize: I = 'xxxs',
                        withAllArtistsTitle: y,
                        textClassName: L,
                        artistsClassName: E,
                        ignoreDislikedStyles: w,
                        withCustomTooltip: R = !0,
                        hasLineClamp: P = !0,
                        withSavingQueryParams: O,
                        beforeTitle: D,
                        withArtistLink: M,
                        variant: B,
                        withTrackLink: z,
                        afterTitle: U,
                        withContextMenuArtists: W,
                    } = e,
                    { formatMessage: F } = (0, l.A)(),
                    { sendNavigateSearchFeedback: K } = (0, h.z)(),
                    {
                        settings: { isMobile: V },
                        slam: q,
                    } = (0, _.g)(),
                    H = (0, S.$)({ withCustomTooltip: R }),
                    $ = (0, o.useSearchParams)(),
                    Y = (0, k.B)(a, {
                        isMobile: V,
                        isOfflineModeEnabled: q.isOfflineModeEnabled,
                        albumArtists: C,
                        withTrackLink: z,
                        withArtistLink: M,
                        variant: B,
                        withExplicitMark: T,
                        query: O ? Object.fromEntries($) : void 0,
                    }),
                    {
                        displayTitle: G,
                        ariaLabel: X,
                        tooltipText: Z,
                        titleAttribute: J,
                        versionTitleAttribute: Q,
                        isTooltipEnabled: ee,
                    } = ((e, t, i, r) => {
                        var s, a;
                        let { canEnableCustomTooltip: n, isMobile: l } = i,
                            o = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, r),
                            c = t.shouldShowRemovedTitle ? o : ''.concat(o, ' ').concat(null != (s = t.version) ? s : ''),
                            d = r({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: o,
                            ariaLabel: ''.concat(d, ' ').concat(null != (a = e.version) ? a : ''),
                            tooltipText: c,
                            isTooltipEnabled: n && !l,
                            titleAttribute: !n && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: n ? void 0 : t.version,
                        };
                    })(a, Y, { canEnableCustomTooltip: H, isMobile: V }, F),
                    et = (0, f.O)({ track: a, onNavigate: K, withSavingQueryParams: O, entityType: v.n.TRACK }),
                    ei = (0, n.useCallback)(
                        (e) =>
                            (0, r.jsx)(u.m, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: Z,
                                hoverSettings: g.V,
                                children: (0, r.jsx)(m.t, {
                                    className: (0, s.$)(A().text, A().title),
                                    type: 'entity',
                                    size: j,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: G,
                                }),
                            }),
                        [j, G, Z, ee],
                    ),
                    er = (0, d.L)(() =>
                        Y.shouldShowRemovedTitle
                            ? (0, r.jsx)(u.m, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: Z,
                                  hoverSettings: g.V,
                                  children: (0, r.jsx)(m.t, {
                                      className: (0, s.$)(A().text, A().title),
                                      type: 'entity',
                                      size: j,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: J,
                                      children: G,
                                  }),
                              })
                            : Y.link
                              ? (0, r.jsx)(b.N, {
                                    onClick: et,
                                    className: A().albumLink,
                                    href: Y.link.href,
                                    'aria-label': X,
                                    title: J,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ei(),
                                })
                              : ei({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    es = (0, n.useMemo)(() => +!!P, [P]);
                return (0, r.jsx)('div', {
                    className: (0, s.$)(
                        A().root,
                        { [A().root_disabled]: !a.isAvailableForInteraction, [A().root_disliked]: a.isDisliked && !w, [A().root_withSecondaryColor]: N },
                        t,
                    ),
                    children: (0, r.jsxs)('div', {
                        className: A().metaContainer,
                        children: [
                            (0, r.jsxs)('div', {
                                className: (0, s.$)(A().titleContainer, { [A().titleContainer_withVersion]: a.version }, i),
                                children: [
                                    (0, r.jsxs)(m.t, {
                                        className: (0, s.$)(A().text, L),
                                        type: 'entity',
                                        size: j,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            D,
                                            er,
                                            Y.version &&
                                                (0, r.jsxs)(m.t, {
                                                    className: (0, s.$)(A().text, A().version),
                                                    type: 'entity',
                                                    size: j,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: Q,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', Y.version],
                                                }),
                                        ],
                                    }),
                                    Y.explicitMark &&
                                        (0, r.jsx)(x.N, {
                                            containerClassName: A().explicitMarkContainer,
                                            getDescriptionTexts: a.getDescriptionTexts,
                                            size: I,
                                            variant: Y.explicitMark,
                                            className: A().explicitMark,
                                            trackId: a.id,
                                        }),
                                    U,
                                ],
                            }),
                            Y.artists.length > 0 &&
                                (0, r.jsx)(p.i, {
                                    className: (0, s.$)(A().text, { [A().artists]: P }, E, L),
                                    withAllArtistsTitle: y,
                                    linkClassName: (0, s.$)(A().text, A().link),
                                    captionClassName: (0, s.$)(A().text, A().artistCaption),
                                    artists: Y.artists,
                                    withLink: Y.withArtistLink,
                                    lineClamp: es,
                                    captionSize: j,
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
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18278: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => c });
            var r = i(88800),
                s = i(53548),
                a = i(17392),
                n = i(24767),
                l = i(15526),
                o = i.n(l);
            let c = (e) => {
                let { getDescriptionTexts: t, entityId: i } = e,
                    [l, c] = (0, s.useState)(null);
                if (
                    ((0, s.useEffect)(() => {
                        t && t().then(c);
                    }, [t]),
                    l)
                )
                    return l.map((e, t) =>
                        (0, r.jsx)(
                            n.t,
                            {
                                className: o().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': a.S7.DESCRIPTION_TEXT,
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
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => r });
            let r = { delay: { open: 1e3, close: 0 } };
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
            i.d(t, { J: () => a });
            var r = i(53548);
            i(30282);
            var s = i(58390);
            let a = (e) => {
                let t = (0, s.usePathname)(),
                    [i, a] = (0, r.useState)(!1);
                ((0, r.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, r.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), a(!0));
                    }, [e, i, t]));
            };
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => b });
            var r = i(88800),
                s = i(65724),
                a = i(84961),
                n = i(53548),
                l = i(80822),
                o = i(7600),
                c = i(17392),
                d = i(18755),
                u = i(74402),
                m = i(42551),
                p = i(15757),
                h = i(24767),
                _ = i(78940),
                g = i(72288),
                v = i(80932),
                x = i.n(v);
            let b = (0, a.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: a } = (0, g.g)(),
                    v = (0, _.Z)(t.url),
                    k = (0, o.S)(),
                    S = (0, n.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, r.jsx)(b, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    f = (0, d.c)((e) => {
                        (a.isOpened && a.close(), k({ to: l.AppScreen.ArtistScreen }), v(e));
                    });
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsxs)(m.Dr, {
                            className: (0, s.$)(x().root, i),
                            onClick: f,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, r.jsx)(p.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, r.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, r.jsx)(h.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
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
        43032: (e) => {
            e.exports = {
                root: 'CollectionKidsTracksPage_root__8nP0n',
                scrollContainer: 'CollectionKidsTracksPage_scrollContainer__1d9Pm',
                important: 'CollectionKidsTracksPage_important__oX_Ny',
                footer: 'CollectionKidsTracksPage_footer__dujIV',
                content: 'CollectionKidsTracksPage_content__Vf43s',
            };
        },
        44988: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => d });
            var r = i(88800),
                s = i(84961),
                a = i(17392),
                n = i(19696),
                l = i(42551),
                o = i(108),
                c = i(72288);
            let d = (0, s.PA)((e) => {
                let { isLiked: t, onClick: i, className: s, iconClassName: d, albumType: u, disabled: m } = e,
                    { user: p } = (0, c.g)(),
                    h = t ? 'liked' : 'like',
                    _ = (0, o.$)(t, u);
                return (0, r.jsx)(l.Dr, {
                    className: s,
                    onClick: i,
                    icon: (0, r.jsx)(n.t, { className: d, variant: h, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: m || !p.isAuthorized,
                    'data-test-id': a.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: _,
                });
            });
        },
        45654: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => f });
            var r = i(88800),
                s = i(84961),
                a = i(74648),
                n = i(31006),
                l = i(19696),
                o = i(72113),
                c = i(97674),
                d = i(24767),
                u = i(69630),
                m = i(46422),
                p = i(44230),
                h = i(4370),
                _ = i(78940),
                g = i(72288),
                v = i(98904),
                x = i(60266),
                b = i(93317),
                k = i(92270),
                S = i.n(k);
            let f = (0, s.PA)((e) => {
                let { title: t } = e,
                    {
                        settings: { isMobile: i },
                    } = (0, g.g)(),
                    { contentScrollRef: s, setContentScrollRef: k } = (0, p.g)(),
                    f = (0, m.W)(),
                    C = (0, _.Z)(h.Z.collectionKids.href);
                return (0, r.jsxs)(u.h, {
                    scrollElement: s,
                    outerTitle: t,
                    children: [
                        (0, r.jsx)(b.Y, {
                            variant: b.V.TEXT,
                            withForwardControl: !1,
                            withBackwardControl: f.canBack,
                            children: (0, r.jsx)(c.t, { variant: 'h2', weight: 'bold', size: i ? 'm' : 'xl', lineClamp: 2, children: t }),
                        }),
                        (0, r.jsxs)(o.N, {
                            ref: k,
                            containerClassName: S().scrollableContainer,
                            className: S().root,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: S().content,
                                    children: [
                                        (0, r.jsx)('div', { className: S().icon, children: (0, r.jsx)(l.t, { variant: 'like', size: 'l' }) }),
                                        (0, r.jsx)(c.t, {
                                            className: S().title,
                                            variant: 'h3',
                                            size: 'xs',
                                            children: (0, r.jsx)(a.A, { id: 'error-messages.empty-collection-kids-sub-page-title' }),
                                        }),
                                        (0, r.jsx)(n.t, {
                                            onClick: C,
                                            className: S().button,
                                            role: 'link',
                                            color: 'secondary',
                                            size: 's',
                                            radius: 'xxxl',
                                            children: (0, r.jsx)(d.t, {
                                                type: 'controls',
                                                variant: 'span',
                                                size: 'm',
                                                children: (0, r.jsx)(a.A, { id: 'error-messages.empty-collection-kids-sub-page-link' }),
                                            }),
                                        }),
                                    ],
                                }),
                                (0, r.jsx)(x.A, { children: (0, r.jsx)(v.w, { className: S().footer }) }),
                            ],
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
            i.d(t, { H: () => r });
            let r = (0, i(53548).createContext)({ pageAlbumId: void 0 });
        },
        54320: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => d });
            var r = i(88800),
                s = i(53548),
                a = i(18755),
                n = i(9492),
                l = i(29595),
                o = i(74965),
                c = i(74773);
            let d = (e, t) => {
                let { notify: i, dismiss: d } = (0, o.l)(),
                    u = (0, s.useRef)(void 0),
                    m = (0, a.c)(() => {
                        var i;
                        (d({ notificationId: u.current }), (u.current = 0));
                        let r = [...(null != (i = e.lastRejectedPagesList) ? i : [])].reverse().filter((t) => {
                            var i;
                            return (null == (i = e.pageStates) ? void 0 : i[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            r.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, s.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !u.current && (u.current = i((0, r.jsx)(n.L, { reloadBlocks: m }), { containerId: l.u.ERROR, autoClose: !1 }));
                }, [d, m, i, e.rejectedPagesCount]);
            };
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var r = i(88800),
                s = i(53548),
                a = i(50987),
                n = i(17392),
                l = i(31006),
                o = i(19696),
                c = i(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: s,
                            radius: d,
                            iconSize: u,
                            disabled: m,
                            onClick: p,
                            iconClassName: h,
                            className: _,
                            forwardRef: g,
                            style: v,
                            children: x,
                        } = e,
                        { formatMessage: b } = (0, a.A)(),
                        k = b({ id: 'trailer.button-aria-label' });
                    return (0, r.jsx)(l.t, {
                        className: _,
                        color: 'secondary',
                        radius: d,
                        size: s,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': k,
                        onClick: p,
                        ref: g,
                        icon: (0, r.jsx)(o.t, { variant: 'trailer', size: u, className: h }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: v,
                        'data-test-id': n.S7.TRAILER_BUTTON,
                        children: x,
                    });
                },
                u = (0, s.forwardRef)((e, t) => (0, r.jsx)(d, { forwardRef: t, ...e }));
        },
        57208: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionKidsTracksPage: () => U });
            var r = i(88800),
                s = i(65724),
                a = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(74648),
                c = i(80822),
                d = i(94394),
                u = i(37848),
                m = i(31266),
                p = i(17392),
                h = i(18593),
                _ = i(80629),
                g = i(97674),
                v = i(14847),
                x = i(69630),
                b = i(76843),
                k = i(10829),
                S = i(64284),
                f = i(98427),
                C = i(84384),
                A = i(46422),
                T = i(44230),
                N = i(37670),
                j = i(6668),
                I = i(72288),
                y = i(98644),
                L = i(54320),
                E = i(98904),
                w = i(60266),
                R = i(93317),
                P = i(93015),
                O = i(79418),
                D = i(71104),
                M = i(45654),
                B = i(43032),
                z = i.n(B);
            let U = (0, a.PA)(() => {
                let {
                        collection: {
                            kids: { tracks: e },
                        },
                        settings: { isMobile: t },
                    } = (0, I.g)(),
                    { contentScrollRef: i, setContentScrollRef: a } = (0, T.g)(),
                    B = (0, A.W)(),
                    { from: U } = (0, C.f)({ pageId: f.b.COLLECTION_KIDS_TRACKS }),
                    { formatMessage: W } = (0, l.A)(),
                    F = (0, j.w)();
                ((0, n.useEffect)(
                    () => () => {
                        e.reset();
                    },
                    [e],
                ),
                    (0, N.J)(e.isResolved));
                let K = (0, n.useCallback)(
                        (e, t, i) =>
                            i
                                ? (0, r.jsx)(k.K, { track: e, playContextParams: t })
                                : (0, r.jsx)(b.K, { track: e, playContextParams: t, withPodcastName: e.isTrackPodcast }),
                        [],
                    ),
                    V = (0, n.useCallback)(
                        (t) => {
                            e.getData({ page: t, pageSize: D.c });
                        },
                        [e],
                    );
                (0, L.X)(e.pagesLoader, V);
                let q = (0, n.useMemo)(() => ({ Footer: () => (0, r.jsx)(w.A, { children: (0, r.jsx)(E.w, { className: z().footer }) }) }), []),
                    H = e.isShimmerVisible ? 20 : e.items.length;
                return (e.isNeededToLoad && (0, n.use)(e.getData({ pageSize: D.c })), e.isRejected)
                    ? (0, r.jsx)(v.SomethingWentWrong, {})
                    : e.isEmpty
                      ? (0, r.jsx)(M.i, { title: W({ id: 'kids.favourite-tracks-and-episodes' }) })
                      : (0, r.jsx)(u.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: c.AppScreen.CollectionKidsTracks,
                            pageIdForFrom: f.b.COLLECTION_KIDS_TRACKS,
                            children: (0, r.jsx)(x.h, {
                                scrollElement: i,
                                outerTitle: W({ id: 'kids.favourite-tracks-and-episodes' }),
                                children: (0, r.jsxs)('div', {
                                    className: z().root,
                                    'data-test-id': p.Xk.collection.COLLECTION_KIDS_TRACKS_PAGE,
                                    children: [
                                        (0, r.jsx)(R.Y, {
                                            variant: R.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: B.canBack,
                                            children: (0, r.jsx)(g.t, {
                                                variant: 'h2',
                                                weight: 'bold',
                                                size: t ? 'm' : 'xl',
                                                lineClamp: 2,
                                                children: (0, r.jsx)(o.A, { id: 'kids.favourite-tracks-and-episodes' }),
                                            }),
                                        }),
                                        (0, r.jsx)(m.F, {
                                            blockId: S.U.TRACK_LIST,
                                            blockType: S.U.TRACK_LIST,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: e.items.length,
                                            children: (0, r.jsx)(O.$, {
                                                className: (0, s.$)(z().scrollContainer, z().important),
                                                listClassName: z().content,
                                                customComponents: q,
                                                itemContentCallback: (t) => {
                                                    let i = e.items[t];
                                                    if (!i) return (0, r.jsx)(P.D, { isActive: !0, className: z().shimmerItem, variant: y.X.PLAYLIST });
                                                    let s = F(i.entityId, {
                                                        contextData: { type: h.K.Various, meta: { id: i.entityId }, from: U },
                                                        queueParams: { index: t },
                                                        loadContextMeta: !1,
                                                        entitiesData: e.sonataEntitiesData,
                                                    });
                                                    return (0, r.jsx)(
                                                        d.B,
                                                        {
                                                            objectType: i.objectType,
                                                            objectId: i.id,
                                                            objectPosX: 1,
                                                            objectPosY: t + 1,
                                                            children: K(i, s, i.type === _.S.MUSIC),
                                                        },
                                                        t,
                                                    );
                                                },
                                                initialItemCount: H,
                                                totalCount: H,
                                                onGetDataByPage: V,
                                                pageSize: D.c,
                                                totalRequests: e.requestsCount,
                                                handleRef: a,
                                                context: { listAriaLabel: W({ id: 'entity-names.tracks' }) },
                                                isMobileLayout: t,
                                                useWindowScroll: t,
                                            }),
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
        },
        57328: (e, t, i) => {
            'use strict';
            i.d(t, { WithAuth: () => v });
            var r = i(88800),
                s = i(84961),
                a = i(58390),
                n = i(65724),
                l = i(74648),
                o = i(17392),
                c = i(97674),
                d = i(24767),
                u = i(7628),
                m = i(42674),
                p = i.n(m);
            let h = (0, s.PA)(() =>
                (0, r.jsxs)('div', {
                    className: p().root,
                    'data-test-id': o.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, r.jsx)(c.t, {
                            className: (0, n.$)(p().title, p().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': o.e8.login.LOGIN_TITLE,
                            children: (0, r.jsx)(l.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, r.jsx)(d.t, {
                            className: (0, n.$)(p().text, p().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': o.e8.login.LOGIN_TEXT,
                            children: (0, r.jsx)(l.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, r.jsx)(u.H, { size: 'l', className: p().button }),
                    ],
                }),
            );
            var _ = i(4370),
                g = i(72288);
            let v = (0, s.PA)((e) => {
                let { children: t, withRedirectToMainPage: i } = e,
                    { user: s } = (0, g.g)();
                return s.isAuthorized ? t : (i && (0, a.redirect)(_.Z.main.href), (0, r.jsx)(h, {}));
            });
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => h });
            var r = i(53548),
                s = i(80822),
                a = i(78299),
                n = i(97342),
                l = i(98708),
                o = i(64179),
                c = i(21646),
                d = i(58779),
                u = i(98427);
            let m = {
                    [u.b.HOME]: s.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: s.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: s.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: s.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: s.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: s.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: s.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: s.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: s.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: s.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: s.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: s.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: s.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: s.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: s.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: s.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: s.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: s.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: s.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: s.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: s.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: s.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                p = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                h = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, l.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, o.g)(),
                        { screen: d, block: u, object: h, tab: _ } = (0, c.j)(),
                        g = null == d ? void 0 : d.pageIdForFrom,
                        v = null == d ? void 0 : d.pageId,
                        { tabId: x, tabPos: b, isTabSelectedByDefault: k } = null != _ ? _ : {},
                        { blockId: S, blockType: f, blockPosX: C, blockPosY: A, objectsCount: T } = null != u ? u : {},
                        { objectType: N, objectId: j, objectPosX: I, objectPosY: y } = null != h ? h : {},
                        L = null == d ? void 0 : d.skeletonId;
                    return (0, r.useCallback)(
                        (e, r) => {
                            if (t && void 0 !== i && g)
                                if (p.some((e) => e === g)) {
                                    if (void 0 === f || void 0 === S || void 0 === N || void 0 === j) return;
                                    let e = m[g];
                                    if (!e) return;
                                    let r = {
                                        hash: i,
                                        pageId: e,
                                        tabId: x,
                                        tabPos: b,
                                        entityType: f,
                                        entityId: S,
                                        entityPosX: C,
                                        entityPosY: A,
                                        isTabSelectedByDefault: k,
                                        objectsCount: T,
                                        objectType: N,
                                        objectId: j,
                                        objectPosX: I,
                                        objectPosY: y,
                                        from: e,
                                        to: s.AppScreen.TrailerScreen,
                                    };
                                    if ((L && (r.skeletonId = L), Object.values(r).some((e) => void 0 === e))) return;
                                    (0, a.QS)(t, r);
                                } else {
                                    if (!v) return;
                                    let a = { hash: i, pageId: v, mainObjectType: e, mainObjectId: r, from: v, to: s.AppScreen.TrailerScreen };
                                    if (Object.values(a).some((e) => void 0 === e)) return;
                                    (0, n.Mu)(t, a);
                                }
                        },
                        [S, C, A, f, i, k, t, j, I, y, N, T, g, v, L, x, b],
                    );
                });
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => u });
            var r = i(88800),
                s = i(61013),
                a = i(84961),
                n = i(53548),
                l = i(5332),
                o = i(72288),
                c = i(63807);
            let d = (e) => {
                    let { element: t, scrollTop: i, isMobile: r } = e,
                        s = 0.6 * t.clientHeight;
                    return i + (r ? 60 : 76) >= t.offsetTop + s;
                },
                u = (0, a.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: a = '', headerElement: u, headerThreshold: m, shouldHideHeader: p } = e,
                        [h, _] = (0, n.useState)(a),
                        [g, v] = (0, n.useState)(null),
                        [x, b] = (0, n.useState)(null),
                        [k, S] = (0, n.useState)(null),
                        [f, C] = (0, n.useState)(!1),
                        [A, T] = (0, n.useState)(!1),
                        [N, j] = (0, n.useState)(!1),
                        [I, y] = (0, n.useState)(!1),
                        {
                            settings: { isMobile: L },
                        } = (0, o.g)();
                    (0, n.useLayoutEffect)(() => {
                        _(a);
                    }, [a]);
                    let E = (0, n.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let r = (e) => {
                            (j(e > t),
                                p && y(e > 30),
                                (null == g ? void 0 : g.current) && C(d({ element: null == g ? void 0 : g.current, scrollTop: e, isMobile: L })),
                                (null == x ? void 0 : x.current) && T(d({ element: null == x ? void 0 : x.current, scrollTop: e, isMobile: L })));
                        };
                        L ? r(window.scrollY) : i && r(i.scrollTop);
                    }, [m, u, L, p, g, x, i]);
                    (0, n.useEffect)(() => {
                        L ? 0 === window.scrollY && j(!1) : (i && 0 !== i.scrollTop) || j(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, L]);
                    let w = (0, n.useMemo)(() => (L ? { onScroll: (0, s.A)(E, 200) } : { onScroll: (0, s.A)(E, 200), elementRef: i }), [E, i, L]);
                    (0, l.L)(w);
                    let R = (0, n.useMemo)(
                        () => ({
                            title: h,
                            setTitle: _,
                            titleElement: g,
                            scrollElement: L ? null : i,
                            setTitleElement: v,
                            childElement: x,
                            setChildElement: b,
                            child: k,
                            setChild: S,
                            isScrolledChild: A,
                            isScrolledTitle: f,
                            isScrolling: N,
                            isHeaderHidden: I,
                        }),
                        [h, f, g, i, N, L, k, x, A, I],
                    );
                    return (0, r.jsx)(c.B.Provider, { value: R, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        71104: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => r });
            let r = 20;
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => g });
            var r = i(88800),
                s = i(65724),
                a = i(61013),
                n = i(53548);
            let l = (e) => {
                    let { style: t, forwardRef: i, context: s, ...a } = e,
                        n = (null == s ? void 0 : s.listAriaLabel) || void 0,
                        l = (null == s ? void 0 : s.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: l, 'aria-label': n, style: { ...t }, ref: i, ...a });
                },
                o = (0, n.forwardRef)((e, t) => (0, r.jsx)(l, { forwardRef: t, ...e }));
            var c = i(16434),
                d = i.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: i, withFooter: a, withHeader: n, withForceScroll: l, ...o } = e;
                    return (0, r.jsx)('div', {
                        className: (0, s.$)(d().scroller, { [d().scroller_withFooter]: a, [d().scroller_withHeader]: n, [d().scroller_withForceScroll]: l }),
                        style: { ...t },
                        ref: i,
                        ...o,
                        tabIndex: -1,
                    });
                },
                m = (0, n.forwardRef)((e, t) => (0, r.jsx)(u, { forwardRef: t, ...e }));
            var p = i(11689),
                h = i(75151);
            let _ = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: s,
                            debounceDurationInMs: a = 100,
                            totalCount: l = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [m, _] = (0, n.useState)(null),
                        g = (0, n.useMemo)(
                            () =>
                                (0, p.A)((e) => {
                                    if ((null == s || s(e), o.length > 0 && _(e), t && i)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            s = Math.floor(e.startIndex / t);
                                        for (let e = s; e < r; e++) i(e);
                                    }
                                }, a),
                            [a, s, t, i, o],
                        );
                    (0, n.useEffect)(() => {
                        o.length > 0 && m && g(m);
                    }, o);
                    let v = (0, n.useMemo)(() => {
                        if (c)
                            return (0, p.A)((e) => {
                                c(e);
                            }, a);
                    }, [c, a]);
                    return (0, r.jsx)(h.sN, { ref: d, rangeChanged: g, totalCount: l, endReached: v, ...u });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: l,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: p,
                            listClassName: h,
                            overscan: g = 700,
                            pageSize: v = 20,
                            totalCount: x,
                            totalRequests: b,
                            debounceDurationInMs: k,
                            initialItemCount: S,
                            minInitialItemCount: f = 20,
                            handleRef: C,
                            alwaysShowScrollbar: A = !1,
                            testId: T,
                            isMobileLayout: N = !1,
                            shouldTriggerRangeChangedOn: j,
                            ...I
                        } = e,
                        [y, L] = (0, n.useState)(!1),
                        E = (0, n.useMemo)(
                            () =>
                                (0, a.A)((e) => {
                                    L(e);
                                }, 100),
                            [],
                        ),
                        w = (0, n.useMemo)(() => {
                            var e, t;
                            return N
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
                        }, [i, b, N]),
                        R = S ? Math.min(S, f) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, s.$)(d().root, { [d().root_scrolling]: y || A, [d().root_notScrolling]: !y && !A }, t),
                        'data-test-id': T,
                        children: [
                            N && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, r.jsx)(_, {
                                overscan: g,
                                components: w,
                                listClassName: h,
                                itemClassName: u,
                                isScrolling: E,
                                itemContent: p,
                                scrollerRef: C,
                                totalCount: x,
                                pageSize: v,
                                onPageHandler: l,
                                onRangeHandler: c,
                                debounceDurationInMs: k,
                                initialItemCount: R,
                                shouldTriggerRangeChangedOn: j,
                                ...I,
                            }),
                            N && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        87762: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => a });
            var r = i(53548),
                s = i(52150);
            function a() {
                return (0, r.useContext)(s.H);
            }
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => _ });
            var r = i(88800),
                s = i(65724),
                a = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(19696),
                d = i(62837),
                u = i(72288),
                m = i(94398),
                p = i(17332),
                h = i.n(p);
            let _ = (0, a.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: a, containerClassName: p, variant: _,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: g = 'xxxs',
                    ...v
                } = e,
                    { formatMessage: x } = (0, l.A)(),
                    {
                        settings: { isMobile: b },
                    } = (0, u.g)(),
                    [k, S] = (0, n.useState)(null);
                (0, n.useEffect)(() => {
                    i && i().then(S);
                }, [i, a]);
                let {
                    iconVariant: f,
                    descriptionText: C,
                    isTooltipEnabled: A,
                    ariaLabel: T,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: r, isMobile: s } = e,
                        a = (null == r ? void 0 : r.join('\n')) || '';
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
                        descriptionText: a,
                        isTooltipEnabled: !!(null == r ? void 0 : r.length) && !s,
                        ariaLabel: a.length > 0 ? a : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: _, descriptionTexts: k, isMobile: b }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = _ === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${g})`, height: `var(--ym-icon-size-${g})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, r.jsx)(m.k, {
                    description: C,
                    placement: 'bottom-start',
                    enabled: A,
                    children: (0, r.jsx)('span', {
                        className: p,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, r.jsxs)('svg', {
                                      className: (0, s.$)(h().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': T,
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
                                      className: (0, s.$)(h().explicitMark, t),
                                      'aria-label': T,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : f,
                                      size: resolvedIcon ? resolvedIcon.size : g,
                                      style: iconStyle,
                                      ...v,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        92270: (e) => {
            e.exports = {
                root: 'CollectionKidsSubPageEmpty_root__53xVY',
                scrollableContainer: 'CollectionKidsSubPageEmpty_scrollableContainer__Dh6Sp',
                content: 'CollectionKidsSubPageEmpty_content__VZZg5',
                icon: 'CollectionKidsSubPageEmpty_icon__IQAON',
                title: 'CollectionKidsSubPageEmpty_title__t9H4h',
                button: 'CollectionKidsSubPageEmpty_button__26EKY',
                footer: 'CollectionKidsSubPageEmpty_footer__XQnAw',
            };
        },
        92966: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => _ });
            var r = i(88800),
                s = i(50987),
                a = i(18755),
                n = i(87762),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(96706),
                m = i(53548),
                p = i(19388),
                h = i(96295);
            let _ = (e) => {
                let {
                        user: t,
                        paywall: i,
                        albumCPA: { isPlusCPAEnabled: _ },
                    } = (0, c.g)(),
                    { formatMessage: g } = (0, s.A)(),
                    { notify: v } = (0, o.l)(),
                    x = (() => {
                        let { notify: e } = (0, o.l)(),
                            { fullscreenPlayer: t } = (0, c.g)(),
                            [i, n] = (0, m.useState)(!1),
                            { formatMessage: _ } = (0, s.A)();
                        return (0, a.c)(async (s) => {
                            let { album: a, withLink: o = !0, withNotification: c = !0 } = s;
                            if (i) return;
                            let m = { ...(0, u.HO)(a), url: a.url, isLiked: !a.isLiked };
                            n(!0);
                            let g = await a.toggleLike();
                            if ((n(!1), !c)) return;
                            let v = t.isOpened;
                            g === p.f.OK
                                ? e((0, r.jsx)(h.T, { withLink: o, album: m }), { containerId: v ? l.u.FULLSCREEN_INFO : l.u.INFO })
                                : e((0, r.jsx)(d.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: v ? l.u.FULLSCREEN_ERROR : l.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: b } = (0, n.T)();
                return (0, a.c)(async () => {
                    if (e)
                        return _({ pageAlbumId: b, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void i.openModal()
                            : t.isAuthorized
                              ? x({ album: e })
                              : void v((0, r.jsx)(d.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                });
            };
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => d });
            var r = i(88800),
                s = i(17392),
                a = i(24792),
                n = i(24767),
                l = i(37438),
                o = i.n(l);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: i, title: l, placement: d = 'top', children: u } = e;
                    return (0, r.jsxs)(a.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, r.jsx)(a.Z, {
                                className: o().root,
                                'data-test-id': s.S7.TOOLTIP_WITH_TITLE,
                                children: (0, r.jsxs)('div', {
                                    className: o().text,
                                    children: [
                                        l && (0, r.jsx)(n.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: l }),
                                        (0, r.jsx)(n.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: o().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        96295: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => l });
            var r = i(88800),
                s = i(84961),
                a = i(42729),
                n = i(5048);
            let l = (0, s.PA)((e) => {
                let { album: t, closeToast: i, withLink: s } = e,
                    l = (0, n.b)(t.type);
                return (0, r.jsx)(a.O, {
                    closeToast: i,
                    entityVariant: l,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: s,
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
        98939: (e, t, i) => {
            'use strict';
            i.d(t, { dZ: () => _, Nh: () => g, xW: () => d });
            var r = i(9519),
                s = i(98331),
                a = i(95958),
                n = i(33580),
                l = i(16992),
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
                    r = e instanceof Headers ? e.entries() : Object.entries((0, n.u4)(e) ? e : {}),
                    s = 'request' === t ? a.VT : a.J9;
                for (let [e, t] of r) {
                    let r = e.toLowerCase(),
                        a = d.includes('request.headers.'.concat(r)) || d.includes('response.headers.'.concat(r)) ? 'SECRET' : t;
                    c(i, ''.concat(s, '.').concat(r), a);
                }
                return i;
            }
            function m(e) {
                return (0, n.u4)(e) ? e : {};
            }
            function p(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function h(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class _ {
                logError(e, t, i, r) {
                    var s, a, n;
                    let l = m(i.cause),
                        o = m(l.request),
                        c = m(l.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (s = o.method) ? s : c.method,
                            url: p(o.url) || p(o.requestUrl) || p(c.url),
                            headers: null != (a = o.headers) ? a : c.headers,
                            body: 'function' == typeof o.json ? void 0 : null != (n = o.json) ? n : c.json,
                        },
                        response: void 0 === l.response ? void 0 : m(l.response),
                        error: i,
                        retryCount: r,
                    });
                }
                log(e) {
                    var t, i;
                    let { level: r, status: n, request: o, error: d } = e,
                        _ = p(o.url),
                        g = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(_),
                        v = (function (e, t, i) {
                            let { request: r, response: s, retryCount: n } = e,
                                l = {};
                            if (
                                (c(l, a.uU, r.method),
                                c(l, a.U_, t),
                                c(l, a.NU, (null == i ? void 0 : i.search) ? i.search.slice(1) : void 0),
                                c(l, 'http.request.body', r.body),
                                c(l, 'http.request.retries', n),
                                Object.assign(l, u(r.headers, 'request')),
                                s)
                            ) {
                                let e = m(s.timings);
                                (c(l, a.z9, h(s)), c(l, a.n4, m(e.phases).total), Object.assign(l, u(s.headers, 'response')));
                            }
                            return l;
                        })(e, _, g),
                        x = 'string' == typeof o.method && o.method ? o.method : 'unknown',
                        b = (0, s.n)({
                            component: 'Resource',
                            status: n,
                            method: x,
                            host: null != (t = null == g ? void 0 : g.origin) ? t : 'unknown',
                            path: null != (i = null == g ? void 0 : g.pathname) ? i : 'unknown',
                        });
                    if (!d) return void this.logger[r](b, v);
                    let [k, S] = (0, l.$)(b, d),
                        f = { ...v, ...S };
                    (c(f, 'exception.data', d.data), this.logger[r](k, f));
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
                            let t = m(e),
                                i = h(t);
                            if (void 0 !== i && i >= 200 && i <= 299) {
                                let i = m(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: i.method, url: e.url, headers: i.headers, body: i.body }, response: t });
                            }
                            return e;
                        }),
                        (0, r._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let g = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99890: (e, t, i) => {
            'use strict';
            i.d(t, { C8: () => a, UC: () => n, dM: () => l, uV: () => o });
            var r = i(89916),
                s = i(98939);
            let a = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                n = (e) => (e.uid ? 'authorized' : 'no-uid'),
                l = (e) => {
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
        (e.O(
            0,
            [
                4262, 5926, 3776, 3089, 3418, 692, 1191, 4119, 8767, 529, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 1924, 2837, 9638, 7860,
                5200, 1424, 3317, 5847, 2591, 467, 3563, 763, 2670, 7358,
            ],
            () => e((e.s = 936)),
        ),
            (_N_E = e.O()));
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9004],
    {
        108: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => n });
            var i = r(50987),
                s = r(64485);
            let n = (e, t) => {
                let { formatMessage: r } = (0, i.A)();
                if (e)
                    switch (t) {
                        case s._.AUDIOBOOK:
                            return r({ id: 'non-music.shelf-unsubscribe' });
                        case s._.FAIRY_TALE:
                            return r({ id: 'interface-actions.do-not-like' });
                        default:
                            return r({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case s._.AUDIOBOOK:
                        return r({ id: 'non-music.shelf-subscribe' });
                    case s._.FAIRY_TALE:
                        return r({ id: 'interface-actions.like' });
                    default:
                        return r({ id: 'interface-actions.subscribe' });
                }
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
        4795: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => n });
            var i = r(72288),
                s = r(97956);
            let n = () => {
                var e, t;
                let {
                    user: r,
                    settings: { browserInfo: n },
                    experiments: a,
                } = (0, i.g)();
                return (
                    !(null == n ? void 0 : n.isTouch) &&
                    r.isAuthorized &&
                    !r.hasPlus &&
                    (null == (t = a.getExperiment(s.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        5048: (e, t, r) => {
            'use strict';
            r.d(t, { b: () => n });
            var i = r(64485),
                s = r(15077);
            let n = (e) => {
                switch (e) {
                    case i._.PODCAST:
                        return s.c.PODCAST;
                    case i._.AUDIOBOOK:
                        return s.c.AUDIOBOOK;
                    case i._.FAIRY_TALE:
                        return s.c.FAIRY_TALE;
                    default:
                        return s.c.ALBUM;
                }
            };
        },
        6668: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => n });
            var i = r(53548),
                s = r(18755);
            let n = () => {
                let e = (0, i.useRef)(new Map());
                return (
                    (0, i.useLayoutEffect)(
                        () => (
                            e.current.size > 0 && e.current.clear(),
                            () => {
                                e.current.clear();
                            }
                        ),
                        [],
                    ),
                    (0, s.c)((t, r) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, r), r)))
                );
            };
        },
        7628: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => m });
            var i = r(88800),
                s = r(74648),
                n = r(58390),
                a = r(17392),
                l = r(18755),
                o = r(31006),
                c = r(24767),
                d = r(99890),
                u = r(4086),
                p = r(41928);
            let m = (e) => {
                let { size: t = 'm', variant: r = 'default', color: m = 'primary', withRipple: h = !0, buttonText: _, isBlock: g, key: v, className: x } = e,
                    f = (0, n.useRouter)(),
                    b = (0, p.N)().get(u.QG),
                    S = (0, l.c)(() => {
                        b.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), f.push(b.authorizationUrl));
                    });
                return (0, i.jsx)(
                    o.t,
                    {
                        onClick: S,
                        className: x,
                        isBlock: g,
                        color: m,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': a.S7.UNAUTHORIZED_BUTTON,
                        children: _ || (0, i.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, i.jsx)(s.A, { id: 'authorization.enter-button' }) }),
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
        9492: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => _ });
            var i = r(88800),
                s = r(65724),
                n = r(53548),
                a = r(50987),
                l = r(74648),
                o = r(17392),
                c = r(31006),
                d = r(19696),
                u = r(24767),
                p = r(59304),
                m = r(4044),
                h = r.n(m);
            let _ = (e) => {
                let { reloadBlocks: t, closeToast: r } = e,
                    m = (0, n.useRef)(null),
                    { formatMessage: _ } = (0, a.A)();
                (0, n.useEffect)(() => {
                    var e;
                    null == (e = m.current) || e.focus({ preventScroll: !0 });
                }, []);
                let g = (0, n.useMemo)(
                    () =>
                        (0, i.jsxs)('div', {
                            className: h().message,
                            'data-test-id': o.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, i.jsx)(u.t, {
                                    className: h().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, i.jsx)(l.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, i.jsx)(c.t, {
                                    ref: m,
                                    className: h().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': _({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, i.jsx)(d.t, { variant: 'reset', size: 'xxs', className: h().icon }),
                                }),
                            ],
                        }),
                    [_, t],
                );
                return (0, i.jsx)(p.$, { className: (0, s.$)(h().root, h().important), message: g, closeToast: r });
            };
        },
        13946: (e, t, r) => {
            'use strict';
            r.d(t, { i: () => F });
            var i = r(88800),
                s = r(65724),
                n = r(84961),
                a = r(53548),
                l = r(65840),
                o = r(24792),
                c = r(24548),
                d = r(18755),
                u = r(72288),
                p = r(35994);
            let m = (e, t) => {
                let { withLink: r, separator: i } = t,
                    s = r && !e.various ? (0, p.R)(e.id) : null;
                return { artist: e, name: e.name, separator: i, link: s };
            };
            var h = r(21010),
                _ = r.n(h),
                g = r(17392),
                v = r(24767),
                x = r(91292),
                f = r(50987),
                b = r(80822),
                S = r(7600),
                A = r(78940),
                k = r(55693),
                N = r(58217);
            let I = (0, n.PA)((e) => {
                    let { item: t, linkClassName: r, captionClassName: s, captionSize: n = 'm', allArtistsTitle: a, withCustomTooltip: l, hoverSettings: c } = e,
                        {
                            name: p,
                            link: m,
                            title: h,
                            ariaLabel: _,
                            tooltipText: I,
                            isTooltipEnabled: T,
                            handleNavigate: j,
                        } = ((e) => {
                            var t, r;
                            let { item: i, allArtistsTitle: s, withCustomTooltip: n } = e,
                                { formatMessage: a } = (0, f.A)(),
                                l = ((e, t) => {
                                    let { item: r, allArtistsTitle: i, withCustomTooltip: s } = e,
                                        n = i || r.name;
                                    return {
                                        ...r,
                                        title: s ? void 0 : n,
                                        ariaLabel: r.link ? t({ id: 'entity-names.artist-name' }, { artistName: r.name }) : void 0,
                                        tooltipText: n,
                                        isTooltipEnabled: !i && s,
                                    };
                                })({ item: i, allArtistsTitle: s, withCustomTooltip: n }, a),
                                {
                                    track: o,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                p = (0, A.Z)(null != (r = null == (t = l.link) ? void 0 : t.href) ? r : l.artist.url),
                                { sendNavigateSearchFeedback: m } = (0, k.z)(),
                                h = (0, S.S)(),
                                _ = (0, d.c)((e) => {
                                    (c && o.isOpened && o.close(), p(e));
                                }),
                                g = ((e) => {
                                    let { artist: t, callback: r } = e,
                                        { currentTrackInfo: i, fullscreenPlayer: s, fullscreenVideoPlayer: n } = (0, u.g)(),
                                        { modal: a } = i;
                                    return (0, N.l)({
                                        entity: t,
                                        callback: r,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), a.isOpened && (i.reset(), a.close()), s.isOpened && s.close());
                                        },
                                        onAfterHandled: () => {
                                            n.modal.isOpened && n.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: l.artist, callback: _ }),
                                v = (0, d.c)((e) => {
                                    (h({ to: b.AppScreen.ArtistScreen }), null == m || m(), g(e));
                                });
                            return { ...l, handleNavigate: v };
                        })({ item: t, allArtistsTitle: a, withCustomTooltip: l });
                    return m
                        ? (0, i.jsx)(x.N, {
                              ...m,
                              'aria-label': _,
                              className: r,
                              onClick: j,
                              title: h,
                              'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, i.jsx)(o.m, {
                                  enabled: T,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: I,
                                  hoverSettings: c,
                                  children: (0, i.jsx)(v.t, { variant: 'span', type: 'entity', size: n, weight: 'medium', className: s, children: p }),
                              }),
                          })
                        : (0, i.jsx)(o.m, {
                              enabled: T,
                              offsetOptions: 4,
                              placement: 'top',
                              text: I,
                              hoverSettings: c,
                              children: (0, i.jsx)(v.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: n,
                                  weight: 'medium',
                                  className: s,
                                  title: h,
                                  'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: p,
                              }),
                          });
                }),
                T = (e) => {
                    let { group: t, linkClassName: r, captionClassName: s, captionSize: n, allArtistsTitle: l, withCustomTooltip: o, hoverSettings: c } = e;
                    return (0, i.jsxs)(i.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, i.jsx)(I, {
                                item: t.primary,
                                linkClassName: r,
                                captionClassName: s,
                                captionSize: n,
                                allArtistsTitle: l,
                                withCustomTooltip: o,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, i.jsxs)(
                                    a.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, i.jsx)(I, {
                                                item: e,
                                                linkClassName: r,
                                                captionClassName: s,
                                                captionSize: n,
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
            var j = r(74648),
                C = r(59583);
            let L = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: r, handleOnSpoilerClick: n } = e;
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        ' ',
                        (0, i.jsx)(C.N, {
                            role: 'button',
                            href: '',
                            className: (0, s.$)(_().spoiler, r),
                            onClick: n,
                            rel: 'nofollow',
                            'data-test-id': g.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, i.jsx)(j.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var E = r(61013),
                y = r(87819),
                R = r(40634),
                w = r(48468),
                O = r.n(w);
            let P = (0, n.PA)((e) => {
                    let { label: t, artists: r, forwardRef: s } = e;
                    return (0, i.jsxs)(o.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, y.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, i.jsx)('div', { ref: s, children: t }),
                            (0, i.jsx)(o.Z, { className: O().tooltipContent, children: r.map((e) => (0, i.jsx)(R.V, { artist: e, className: O().artistItem }, e.id)) }),
                        ],
                    });
                }),
                M = (0, a.forwardRef)((e, t) => (0, i.jsx)(P, { forwardRef: t, ...e }));
            var B = r(42551),
                D = r(70396),
                U = r.n(D);
            let z = (0, n.PA)((e) => {
                    let { label: t, artists: r } = e,
                        { formatMessage: n } = (0, f.A)();
                    return (0, i.jsx)(B.W1, {
                        isMobile: !0,
                        className: (0, s.$)(U().root, U().important),
                        label: t,
                        ariaLabel: n({ id: 'interface-actions.context-menu-artists' }),
                        children: r.map((e) => (0, i.jsx)(R.V, { artist: e }, e.id)),
                    });
                }),
                W = (0, n.PA)((e) => {
                    let { artists: t = [], label: r, labelRef: s } = e,
                        [n, o] = (0, a.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        p = (0, d.c)(() => {
                            let e = s.current;
                            e && o(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        m = (0, l.L)(() =>
                            (0, E.A)(() => {
                                p();
                            }, 100),
                        );
                    if (
                        ((0, a.useEffect)(
                            () => (
                                window.addEventListener('resize', m),
                                p(),
                                () => {
                                    window.removeEventListener('resize', m);
                                }
                            ),
                            [m, p],
                        ),
                        (0, a.useEffect)(() => {
                            p();
                        }, [t, p]),
                        0 !== t.length)
                    )
                        return (n || c) && (!c || 1 !== t.length) ? (c ? (0, i.jsx)(z, { artists: t, label: r }) : (0, i.jsx)(M, { artists: t, label: r })) : r;
                }),
                F = (0, n.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: r,
                            spoilerClassName: n,
                            linkClassName: p,
                            captionClassName: h,
                            captionSize: g,
                            variant: v = 'breakAll',
                            spoilerComponent: x,
                            ...f
                        } = e,
                        b = ((e) => {
                            var t, r, i;
                            let { separator: s, visibleArtistsCount: n, withLink: l, withComposer: o, artistIdWithoutLink: c, withContextMenu: p } = e,
                                h = null != (t = e.artists) ? t : [],
                                _ = null == (r = e.withAllArtistsTitle) || r,
                                g = null == (i = e.withCustomTooltip) || i,
                                v = (0, a.useRef)(null),
                                [x, f] = (0, a.useState)(!1),
                                {
                                    settings: { isMobile: b },
                                } = (0, u.g)(),
                                S = ((!b || 1 === h.length) && p) || !p,
                                A = ((e, t) => {
                                    var r, i, s;
                                    let n = null == (r = null == t ? void 0 : t.withComposer) || r,
                                        a = null == (i = null == t ? void 0 : t.withLink) || i,
                                        l = null != (s = null == t ? void 0 : t.separator) ? s : ', ',
                                        o = e
                                            .flatMap((e) => {
                                                var t;
                                                let r = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...r];
                                            })
                                            .join(l),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: r, withComposer: i } = t;
                                            return {
                                                visibleArtists: (r ? e.slice(0, r) : e).filter((e) => i || !e.isComposer),
                                                hiddenArtistsCount: r && r < e.length ? e.length - r : 0,
                                            };
                                        })(e, { withComposer: n, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, r) =>
                                            ((e, t) => {
                                                var r;
                                                let { withLink: i, separator: s, isFirst: n } = t;
                                                return {
                                                    primary: m(e, { withLink: i, separator: n ? void 0 : s }),
                                                    decomposed: (null != (r = e.decomposed) ? r : []).map((e) => {
                                                        let t = s ? e.separator : '';
                                                        return m(e, { withLink: i, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: a && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: l, isFirst: 0 === r }),
                                        ),
                                        allArtistsTitle: o,
                                        hiddenArtistsCount: d,
                                    };
                                })(h, { separator: s, visibleArtistsCount: x ? void 0 : n, withComposer: o, withLink: !!S && l, artistIdWithoutLink: c }),
                                k = _ ? A.allArtistsTitle : '',
                                N = (0, d.c)((e) => {
                                    (f(!0), e.preventDefault());
                                });
                            return {
                                artists: h,
                                groups: A.groups,
                                hiddenArtistsCount: A.hiddenArtistsCount,
                                allArtistsTitle: k,
                                withCustomTooltip: g,
                                withContextMenu: p,
                                labelRef: v,
                                handleOnSpoilerClick: N,
                                isTooltipEnabled: !!k && g && !p && !b,
                                title: !k || g || p ? void 0 : k,
                            };
                        })(f),
                        S = (0, l.L)(() =>
                            b.hiddenArtistsCount <= 0
                                ? null
                                : (0, a.isValidElement)(x)
                                  ? x
                                  : (0, i.jsx)(L, { spoilerClassName: n, spoilerArtistsCount: b.hiddenArtistsCount, handleOnSpoilerClick: b.handleOnSpoilerClick }),
                        ),
                        A = (0, i.jsx)(o.m, {
                            referenceRef: b.labelRef,
                            enabled: b.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: b.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, i.jsxs)('div', {
                                style: r ? { WebkitLineClamp: r } : void 0,
                                className: (0, s.$)(_().root, _()['root_variant_'.concat(v)], { [_().root_clamp]: r && r > 0, [_().ellipsis]: !r }, t),
                                title: b.title,
                                children: [
                                    b.groups.map((e) =>
                                        (0, i.jsx)(
                                            T,
                                            {
                                                group: e,
                                                linkClassName: p,
                                                captionClassName: h,
                                                captionSize: g,
                                                allArtistsTitle: b.allArtistsTitle,
                                                withCustomTooltip: b.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    S,
                                ],
                            }),
                        });
                    return b.withContextMenu ? (0, i.jsx)(W, { labelRef: b.labelRef, artists: b.artists, label: A }) : A;
                });
        },
        14847: (e, t, r) => {
            'use strict';
            r.d(t, { SomethingWentWrong: () => E });
            var i = r(88800),
                s = r(65724),
                n = r(84961),
                a = r(53548),
                l = r(74648);
            r(30282);
            var o = r(80822),
                c = r(78126),
                d = r(17533),
                u = r(37848),
                p = r(31006),
                m = r(19696),
                h = r(97674),
                _ = r(24767),
                g = r(44230),
                v = r(4370),
                x = r(72288),
                f = r(97956),
                b = r(16689),
                S = r(74402),
                A = r(78940);
            let k = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var N = r(96856),
                I = r.n(N);
            let T = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: r = !0, onBack: n } = e,
                    { slam: a } = (0, x.g)(),
                    { contentRef: o } = (0, g.g)(),
                    c = (0, A.Z)(v.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, s.$)(I().root, t),
                    children: [
                        r &&
                            (0, i.jsx)(b.L, {
                                withBackwardFallback: '/',
                                className: (0, s.$)(I().navigation, { [I().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, s.$)(I().content, { [I().content_shrink]: !r }),
                            children: [
                                (0, i.jsx)(S._, { className: I().image, src: k.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: I().message,
                                    children: [
                                        (0, i.jsx)(h.t, {
                                            className: I().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(l.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(_.t, {
                                            className: I().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(l.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                a.hasDownloadedTracks &&
                                    (0, i.jsx)(p.t, {
                                        className: I().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(_.t, {
                                            className: I().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(l.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var j = r(9184),
                C = r.n(j);
            let L = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: r = !0, onBack: n } = e,
                        u = (0, a.useContext)(x.P),
                        { contentRef: S } = (0, g.g)(),
                        A = null == u ? void 0 : u.experiments.checkExperiment(f.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let k = (0, d.I)(),
                        N = (0, a.useCallback)(() => {
                            (k({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = v.Z.main.href));
                        }, [k]);
                    return A
                        ? (0, i.jsx)(T, { className: t, withBackwardControl: r, onBack: n })
                        : (0, i.jsxs)('div', {
                              className: (0, s.$)(C().root, t),
                              children: [
                                  r &&
                                      (0, i.jsx)(b.L, {
                                          withBackwardFallback: '/',
                                          className: (0, s.$)(C().navigation, { [C().navigation_desktop]: !S }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, s.$)(C().content, { [C().content_shrink]: !r }),
                                      children: [
                                          (0, i.jsx)(m.t, { className: C().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(h.t, {
                                              className: (0, s.$)(C().title, C().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(l.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(_.t, {
                                              className: (0, s.$)(C().text, C().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(l.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(p.t, {
                                              onClick: N,
                                              className: C().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(_.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(l.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                E = (e) =>
                    (0, i.jsx)(u.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(L, { ...e }),
                    });
            E.displayName = 'SomethingWentWrong';
        },
        15526: (e) => {
            e.exports = { descriptionTextItem: 'DescriptionTextsDisclaimer_descriptionTextItem__XtzRU' };
        },
        16348: (e) => {
            e.exports = {
                root: 'CollectionShelfPageEmpty_root__KrMco',
                iconBackground: 'CollectionShelfPageEmpty_iconBackground__limUg',
                title: 'CollectionShelfPageEmpty_title__cwF4m',
                button: 'CollectionShelfPageEmpty_button___uzMX',
            };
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
        18278: (e, t, r) => {
            'use strict';
            r.d(t, { C: () => c });
            var i = r(88800),
                s = r(53548),
                n = r(17392),
                a = r(24767),
                l = r(15526),
                o = r.n(l);
            let c = (e) => {
                let { getDescriptionTexts: t, entityId: r } = e,
                    [l, c] = (0, s.useState)(null);
                if (
                    ((0, s.useEffect)(() => {
                        t && t().then(c);
                    }, [t]),
                    l)
                )
                    return l.map((e, t) =>
                        (0, i.jsx)(
                            a.t,
                            {
                                className: o().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': n.S7.DESCRIPTION_TEXT,
                                children: e,
                            },
                            ''.concat(r, '-descpription-text-').concat(t),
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
        24548: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => i });
            let i = { delay: { open: 1e3, close: 0 } };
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
            r.d(t, { J: () => n });
            var i = r(53548);
            r(30282);
            var s = r(58390);
            let n = (e) => {
                let t = (0, s.usePathname)(),
                    [r, n] = (0, i.useState)(!1);
                ((0, i.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, i.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !r && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), n(!0));
                    }, [e, r, t]));
            };
        },
        40068: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => h });
            var i = r(88800),
                s = r(84961),
                n = r(74648),
                a = r(31006),
                l = r(19696),
                o = r(97674),
                c = r(24767),
                d = r(4370),
                u = r(78940),
                p = r(16348),
                m = r.n(p);
            let h = (0, s.PA)((e) => {
                let { title: t } = e,
                    r = (0, u.Z)(d.Z.nonMusic.href);
                return (0, i.jsxs)('div', {
                    className: m().root,
                    children: [
                        (0, i.jsx)('div', { className: m().iconBackground, children: (0, i.jsx)(l.t, { variant: 'like', size: 'l' }) }),
                        (0, i.jsx)(o.t, { className: m().title, variant: 'h3', size: 'xs', children: t }),
                        (0, i.jsx)(a.t, {
                            onClick: r,
                            className: m().button,
                            role: 'link',
                            color: 'secondary',
                            size: 's',
                            radius: 'xxxl',
                            children: (0, i.jsx)(c.t, {
                                type: 'controls',
                                variant: 'span',
                                size: 'm',
                                children: (0, i.jsx)(n.A, { id: 'error-messages.empty-shelf-liked-page-link' }),
                            }),
                        }),
                    ],
                });
            });
        },
        40634: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => f });
            var i = r(88800),
                s = r(65724),
                n = r(84961),
                a = r(53548),
                l = r(80822),
                o = r(7600),
                c = r(17392),
                d = r(18755),
                u = r(74402),
                p = r(42551),
                m = r(15757),
                h = r(24767),
                _ = r(78940),
                g = r(72288),
                v = r(80932),
                x = r.n(v);
            let f = (0, n.PA)((e) => {
                let { artist: t, className: r } = e,
                    { fullscreenPlayer: n } = (0, g.g)(),
                    v = (0, _.Z)(t.url),
                    b = (0, o.S)(),
                    S = (0, a.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, i.jsx)(f, { artist: t, className: r }, t.id)), e), []))
                        );
                    }, [t, r]),
                    A = (0, d.c)((e) => {
                        (n.isOpened && n.close(), b({ to: l.AppScreen.ArtistScreen }), v(e));
                    });
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsxs)(p.Dr, {
                            className: (0, s.$)(x().root, r),
                            onClick: A,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, i.jsx)(m.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, i.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, i.jsx)(h.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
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
        44988: (e, t, r) => {
            'use strict';
            r.d(t, { U: () => d });
            var i = r(88800),
                s = r(84961),
                n = r(17392),
                a = r(19696),
                l = r(42551),
                o = r(108),
                c = r(72288);
            let d = (0, s.PA)((e) => {
                let { isLiked: t, onClick: r, className: s, iconClassName: d, albumType: u, disabled: p } = e,
                    { user: m } = (0, c.g)(),
                    h = t ? 'liked' : 'like',
                    _ = (0, o.$)(t, u);
                return (0, i.jsx)(l.Dr, {
                    className: s,
                    onClick: r,
                    icon: (0, i.jsx)(a.t, { className: d, variant: h, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: p || !m.isAuthorized,
                    'data-test-id': n.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: _,
                });
            });
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        52150: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => i });
            let i = (0, r(53548).createContext)({ pageAlbumId: void 0 });
        },
        54320: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => d });
            var i = r(88800),
                s = r(53548),
                n = r(18755),
                a = r(9492),
                l = r(29595),
                o = r(74965),
                c = r(74773);
            let d = (e, t) => {
                let { notify: r, dismiss: d } = (0, o.l)(),
                    u = (0, s.useRef)(void 0),
                    p = (0, n.c)(() => {
                        var r;
                        (d({ notificationId: u.current }), (u.current = 0));
                        let i = [...(null != (r = e.lastRejectedPagesList) ? r : [])].reverse().filter((t) => {
                            var r;
                            return (null == (r = e.pageStates) ? void 0 : r[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            i.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, s.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !u.current && (u.current = r((0, i.jsx)(a.L, { reloadBlocks: p }), { containerId: l.u.ERROR, autoClose: !1 }));
                }, [d, p, r, e.rejectedPagesCount]);
            };
        },
        56446: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => u });
            var i = r(88800),
                s = r(53548),
                n = r(50987),
                a = r(17392),
                l = r(31006),
                o = r(19696),
                c = r(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: r,
                            size: s,
                            radius: d,
                            iconSize: u,
                            disabled: p,
                            onClick: m,
                            iconClassName: h,
                            className: _,
                            forwardRef: g,
                            style: v,
                            children: x,
                        } = e,
                        { formatMessage: f } = (0, n.A)(),
                        b = f({ id: 'trailer.button-aria-label' });
                    return (0, i.jsx)(l.t, {
                        className: _,
                        color: 'secondary',
                        radius: d,
                        size: s,
                        variant: t,
                        withRipple: r,
                        flexIcon: !0,
                        'aria-label': b,
                        onClick: m,
                        ref: g,
                        icon: (0, i.jsx)(o.t, { variant: 'trailer', size: u, className: h }),
                        disabled: p,
                        'data-intersection-property-id': c.N,
                        style: v,
                        'data-test-id': a.S7.TRAILER_BUTTON,
                        children: x,
                    });
                },
                u = (0, s.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        57328: (e, t, r) => {
            'use strict';
            r.d(t, { WithAuth: () => v });
            var i = r(88800),
                s = r(84961),
                n = r(58390),
                a = r(65724),
                l = r(74648),
                o = r(17392),
                c = r(97674),
                d = r(24767),
                u = r(7628),
                p = r(42674),
                m = r.n(p);
            let h = (0, s.PA)(() =>
                (0, i.jsxs)('div', {
                    className: m().root,
                    'data-test-id': o.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, i.jsx)(c.t, {
                            className: (0, a.$)(m().title, m().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': o.e8.login.LOGIN_TITLE,
                            children: (0, i.jsx)(l.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, i.jsx)(d.t, {
                            className: (0, a.$)(m().text, m().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': o.e8.login.LOGIN_TEXT,
                            children: (0, i.jsx)(l.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, i.jsx)(u.H, { size: 'l', className: m().button }),
                    ],
                }),
            );
            var _ = r(4370),
                g = r(72288);
            let v = (0, s.PA)((e) => {
                let { children: t, withRedirectToMainPage: r } = e,
                    { user: s } = (0, g.g)();
                return s.isAuthorized ? t : (r && (0, n.redirect)(_.Z.main.href), (0, i.jsx)(h, {}));
            });
        },
        57934: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => h });
            var i = r(53548),
                s = r(80822),
                n = r(78299),
                a = r(97342),
                l = r(98708),
                o = r(64179),
                c = r(21646),
                d = r(58779),
                u = r(98427);
            let p = {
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
                m = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                h = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, l.s)()) ? void 0 : e.evgenInstance,
                        { hash: r } = (0, o.g)(),
                        { screen: d, block: u, object: h, tab: _ } = (0, c.j)(),
                        g = null == d ? void 0 : d.pageIdForFrom,
                        v = null == d ? void 0 : d.pageId,
                        { tabId: x, tabPos: f, isTabSelectedByDefault: b } = null != _ ? _ : {},
                        { blockId: S, blockType: A, blockPosX: k, blockPosY: N, objectsCount: I } = null != u ? u : {},
                        { objectType: T, objectId: j, objectPosX: C, objectPosY: L } = null != h ? h : {},
                        E = null == d ? void 0 : d.skeletonId;
                    return (0, i.useCallback)(
                        (e, i) => {
                            if (t && void 0 !== r && g)
                                if (m.some((e) => e === g)) {
                                    if (void 0 === A || void 0 === S || void 0 === T || void 0 === j) return;
                                    let e = p[g];
                                    if (!e) return;
                                    let i = {
                                        hash: r,
                                        pageId: e,
                                        tabId: x,
                                        tabPos: f,
                                        entityType: A,
                                        entityId: S,
                                        entityPosX: k,
                                        entityPosY: N,
                                        isTabSelectedByDefault: b,
                                        objectsCount: I,
                                        objectType: T,
                                        objectId: j,
                                        objectPosX: C,
                                        objectPosY: L,
                                        from: e,
                                        to: s.AppScreen.TrailerScreen,
                                    };
                                    if ((E && (i.skeletonId = E), Object.values(i).some((e) => void 0 === e))) return;
                                    (0, n.QS)(t, i);
                                } else {
                                    if (!v) return;
                                    let n = { hash: r, pageId: v, mainObjectType: e, mainObjectId: i, from: v, to: s.AppScreen.TrailerScreen };
                                    if (Object.values(n).some((e) => void 0 === e)) return;
                                    (0, a.Mu)(t, n);
                                }
                        },
                        [S, k, N, A, r, b, t, j, C, L, T, I, g, v, E, x, f],
                    );
                });
        },
        69630: (e, t, r) => {
            'use strict';
            r.d(t, { h: () => u });
            var i = r(88800),
                s = r(61013),
                n = r(84961),
                a = r(53548),
                l = r(5332),
                o = r(72288),
                c = r(63807);
            let d = (e) => {
                    let { element: t, scrollTop: r, isMobile: i } = e,
                        s = 0.6 * t.clientHeight;
                    return r + (i ? 60 : 76) >= t.offsetTop + s;
                },
                u = (0, n.PA)((e) => {
                    let { children: t, scrollElement: r, outerTitle: n = '', headerElement: u, headerThreshold: p, shouldHideHeader: m } = e,
                        [h, _] = (0, a.useState)(n),
                        [g, v] = (0, a.useState)(null),
                        [x, f] = (0, a.useState)(null),
                        [b, S] = (0, a.useState)(null),
                        [A, k] = (0, a.useState)(!1),
                        [N, I] = (0, a.useState)(!1),
                        [T, j] = (0, a.useState)(!1),
                        [C, L] = (0, a.useState)(!1),
                        {
                            settings: { isMobile: E },
                        } = (0, o.g)();
                    (0, a.useLayoutEffect)(() => {
                        _(n);
                    }, [n]);
                    let y = (0, a.useCallback)(() => {
                        let e = null != p ? p : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let i = (e) => {
                            (j(e > t),
                                m && L(e > 30),
                                (null == g ? void 0 : g.current) && k(d({ element: null == g ? void 0 : g.current, scrollTop: e, isMobile: E })),
                                (null == x ? void 0 : x.current) && I(d({ element: null == x ? void 0 : x.current, scrollTop: e, isMobile: E })));
                        };
                        E ? i(window.scrollY) : r && i(r.scrollTop);
                    }, [p, u, E, m, g, x, r]);
                    (0, a.useEffect)(() => {
                        E ? 0 === window.scrollY && j(!1) : (r && 0 !== r.scrollTop) || j(!1);
                    }, [r, null == r ? void 0 : r.scrollTop, E]);
                    let R = (0, a.useMemo)(() => (E ? { onScroll: (0, s.A)(y, 200) } : { onScroll: (0, s.A)(y, 200), elementRef: r }), [y, r, E]);
                    (0, l.L)(R);
                    let w = (0, a.useMemo)(
                        () => ({
                            title: h,
                            setTitle: _,
                            titleElement: g,
                            scrollElement: E ? null : r,
                            setTitleElement: v,
                            childElement: x,
                            setChildElement: f,
                            child: b,
                            setChild: S,
                            isScrolledChild: N,
                            isScrolledTitle: A,
                            isScrolling: T,
                            isHeaderHidden: C,
                        }),
                        [h, A, g, r, T, E, b, x, N, C],
                    );
                    return (0, i.jsx)(c.B.Provider, { value: w, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        71104: (e, t, r) => {
            'use strict';
            r.d(t, { c: () => i });
            let i = 20;
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => g });
            var i = r(88800),
                s = r(65724),
                n = r(61013),
                a = r(53548);
            let l = (e) => {
                    let { style: t, forwardRef: r, context: s, ...n } = e,
                        a = (null == s ? void 0 : s.listAriaLabel) || void 0,
                        l = (null == s ? void 0 : s.listRole) || 'region';
                    return (0, i.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: l, 'aria-label': a, style: { ...t }, ref: r, ...n });
                },
                o = (0, a.forwardRef)((e, t) => (0, i.jsx)(l, { forwardRef: t, ...e }));
            var c = r(16434),
                d = r.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: r, withFooter: n, withHeader: a, withForceScroll: l, ...o } = e;
                    return (0, i.jsx)('div', {
                        className: (0, s.$)(d().scroller, { [d().scroller_withFooter]: n, [d().scroller_withHeader]: a, [d().scroller_withForceScroll]: l }),
                        style: { ...t },
                        ref: r,
                        ...o,
                        tabIndex: -1,
                    });
                },
                p = (0, a.forwardRef)((e, t) => (0, i.jsx)(u, { forwardRef: t, ...e }));
            var m = r(11689),
                h = r(75151);
            let _ = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: s,
                            debounceDurationInMs: n = 100,
                            totalCount: l = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [p, _] = (0, a.useState)(null),
                        g = (0, a.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == s || s(e), o.length > 0 && _(e), t && r)) {
                                        let i = Math.floor(e.endIndex / t) + 1,
                                            s = Math.floor(e.startIndex / t);
                                        for (let e = s; e < i; e++) r(e);
                                    }
                                }, n),
                            [n, s, t, r, o],
                        );
                    (0, a.useEffect)(() => {
                        o.length > 0 && p && g(p);
                    }, o);
                    let v = (0, a.useMemo)(() => {
                        if (c)
                            return (0, m.A)((e) => {
                                c(e);
                            }, n);
                    }, [c, n]);
                    return (0, i.jsx)(h.sN, { ref: d, rangeChanged: g, totalCount: l, endReached: v, ...u });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: l,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: m,
                            listClassName: h,
                            overscan: g = 700,
                            pageSize: v = 20,
                            totalCount: x,
                            totalRequests: f,
                            debounceDurationInMs: b,
                            initialItemCount: S,
                            minInitialItemCount: A = 20,
                            handleRef: k,
                            alwaysShowScrollbar: N = !1,
                            testId: I,
                            isMobileLayout: T = !1,
                            shouldTriggerRangeChangedOn: j,
                            ...C
                        } = e,
                        [L, E] = (0, a.useState)(!1),
                        y = (0, a.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    E(e);
                                }, 100),
                            [],
                        ),
                        R = (0, a.useMemo)(() => {
                            var e, t;
                            return T
                                ? {
                                      Scroller: p,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : o,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: p,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : o,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, f, T]),
                        w = S ? Math.min(S, A) : void 0;
                    return (0, i.jsxs)('div', {
                        className: (0, s.$)(d().root, { [d().root_scrolling]: L || N, [d().root_notScrolling]: !L && !N }, t),
                        'data-test-id': I,
                        children: [
                            T && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, i.jsx)(_, {
                                overscan: g,
                                components: R,
                                listClassName: h,
                                itemClassName: u,
                                isScrolling: y,
                                itemContent: m,
                                scrollerRef: k,
                                totalCount: x,
                                pageSize: v,
                                onPageHandler: l,
                                onRangeHandler: c,
                                debounceDurationInMs: b,
                                initialItemCount: w,
                                shouldTriggerRangeChangedOn: j,
                                ...C,
                            }),
                            T && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
                };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        87762: (e, t, r) => {
            'use strict';
            r.d(t, { T: () => n });
            var i = r(53548),
                s = r(52150);
            function n() {
                return (0, i.useContext)(s.H);
            }
        },
        90224: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => _ });
            var i = r(88800),
                s = r(65724),
                n = r(84961),
                a = r(53548),
                l = r(50987),
                o = r(17392),
                c = r(19696),
                d = r(62837),
                u = r(72288),
                p = r(94398),
                m = r(17332),
                h = r.n(m);
            let _ = (0, n.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: r, trackId: n, containerClassName: m, variant: _,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: g = 'xxxs',
                    ...v
                } = e,
                    { formatMessage: x } = (0, l.A)(),
                    {
                        settings: { isMobile: f },
                    } = (0, u.g)(),
                    [b, S] = (0, a.useState)(null);
                (0, a.useEffect)(() => {
                    r && r().then(S);
                }, [r, n]);
                let {
                    iconVariant: A,
                    descriptionText: k,
                    isTooltipEnabled: N,
                    ariaLabel: I,
                } = ((e, t) => {
                    let { variant: r, descriptionTexts: i, isMobile: s } = e,
                        n = (null == i ? void 0 : i.join('\n')) || '';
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
                        descriptionText: n,
                        isTooltipEnabled: !!(null == i ? void 0 : i.length) && !s,
                        ariaLabel: n.length > 0 ? n : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: _, descriptionTexts: b, isMobile: f }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = _ === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${g})`, height: `var(--ym-icon-size-${g})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, i.jsx)(p.k, {
                    description: k,
                    placement: 'bottom-start',
                    enabled: N,
                    children: (0, i.jsx)('span', {
                        className: m,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, i.jsxs)('svg', {
                                      className: (0, s.$)(h().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': I,
                                      style: iconStyle,
                                      ...v,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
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
                                : (0, i.jsx)(c.t, {
                                      className: (0, s.$)(h().explicitMark, t),
                                      'aria-label': I,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : A,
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
        92966: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => _ });
            var i = r(88800),
                s = r(50987),
                n = r(18755),
                a = r(87762),
                l = r(29595),
                o = r(74965),
                c = r(72288),
                d = r(66943),
                u = r(96706),
                p = r(53548),
                m = r(19388),
                h = r(96295);
            let _ = (e) => {
                let {
                        user: t,
                        paywall: r,
                        albumCPA: { isPlusCPAEnabled: _ },
                    } = (0, c.g)(),
                    { formatMessage: g } = (0, s.A)(),
                    { notify: v } = (0, o.l)(),
                    x = (() => {
                        let { notify: e } = (0, o.l)(),
                            { fullscreenPlayer: t } = (0, c.g)(),
                            [r, a] = (0, p.useState)(!1),
                            { formatMessage: _ } = (0, s.A)();
                        return (0, n.c)(async (s) => {
                            let { album: n, withLink: o = !0, withNotification: c = !0 } = s;
                            if (r) return;
                            let p = { ...(0, u.HO)(n), url: n.url, isLiked: !n.isLiked };
                            a(!0);
                            let g = await n.toggleLike();
                            if ((a(!1), !c)) return;
                            let v = t.isOpened;
                            g === m.f.OK
                                ? e((0, i.jsx)(h.T, { withLink: o, album: p }), { containerId: v ? l.u.FULLSCREEN_INFO : l.u.INFO })
                                : e((0, i.jsx)(d.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: v ? l.u.FULLSCREEN_ERROR : l.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: f } = (0, a.T)();
                return (0, n.c)(async () => {
                    if (e)
                        return _({ pageAlbumId: f, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void r.openModal()
                            : t.isAuthorized
                              ? x({ album: e })
                              : void v((0, i.jsx)(d.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                });
            };
        },
        94398: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => d });
            var i = r(88800),
                s = r(17392),
                n = r(24792),
                a = r(24767),
                l = r(37438),
                o = r.n(l);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: r, title: l, placement: d = 'top', children: u } = e;
                    return (0, i.jsxs)(n.m, {
                        enabled: r,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, i.jsx)(n.Z, {
                                className: o().root,
                                'data-test-id': s.S7.TOOLTIP_WITH_TITLE,
                                children: (0, i.jsxs)('div', {
                                    className: o().text,
                                    children: [
                                        l && (0, i.jsx)(a.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: l }),
                                        (0, i.jsx)(a.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: o().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        96295: (e, t, r) => {
            'use strict';
            r.d(t, { T: () => l });
            var i = r(88800),
                s = r(84961),
                n = r(42729),
                a = r(5048);
            let l = (0, s.PA)((e) => {
                let { album: t, closeToast: r, withLink: s } = e,
                    l = (0, a.b)(t.type);
                return (0, i.jsx)(n.O, {
                    closeToast: r,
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
        98939: (e, t, r) => {
            'use strict';
            r.d(t, { dZ: () => _, Nh: () => g, xW: () => d });
            var i = r(9519),
                s = r(98331),
                n = r(95958),
                a = r(33580),
                l = r(16992),
                o = r(69629);
            function c(e, t, r) {
                let i = (function (e) {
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
                })(r);
                void 0 !== i && (e[t] = i);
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
                let r = {},
                    i = e instanceof Headers ? e.entries() : Object.entries((0, a.u4)(e) ? e : {}),
                    s = 'request' === t ? n.VT : n.J9;
                for (let [e, t] of i) {
                    let i = e.toLowerCase(),
                        n = d.includes('request.headers.'.concat(i)) || d.includes('response.headers.'.concat(i)) ? 'SECRET' : t;
                    c(r, ''.concat(s, '.').concat(i), n);
                }
                return r;
            }
            function p(e) {
                return (0, a.u4)(e) ? e : {};
            }
            function m(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function h(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class _ {
                logError(e, t, r, i) {
                    var s, n, a;
                    let l = p(r.cause),
                        o = p(l.request),
                        c = p(l.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (s = o.method) ? s : c.method,
                            url: m(o.url) || m(o.requestUrl) || m(c.url),
                            headers: null != (n = o.headers) ? n : c.headers,
                            body: 'function' == typeof o.json ? void 0 : null != (a = o.json) ? a : c.json,
                        },
                        response: void 0 === l.response ? void 0 : p(l.response),
                        error: r,
                        retryCount: i,
                    });
                }
                log(e) {
                    var t, r;
                    let { level: i, status: a, request: o, error: d } = e,
                        _ = m(o.url),
                        g = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(_),
                        v = (function (e, t, r) {
                            let { request: i, response: s, retryCount: a } = e,
                                l = {};
                            if (
                                (c(l, n.uU, i.method),
                                c(l, n.U_, t),
                                c(l, n.NU, (null == r ? void 0 : r.search) ? r.search.slice(1) : void 0),
                                c(l, 'http.request.body', i.body),
                                c(l, 'http.request.retries', a),
                                Object.assign(l, u(i.headers, 'request')),
                                s)
                            ) {
                                let e = p(s.timings);
                                (c(l, n.z9, h(s)), c(l, n.n4, p(e.phases).total), Object.assign(l, u(s.headers, 'response')));
                            }
                            return l;
                        })(e, _, g),
                        x = 'string' == typeof o.method && o.method ? o.method : 'unknown',
                        f = (0, s.n)({
                            component: 'Resource',
                            status: a,
                            method: x,
                            host: null != (t = null == g ? void 0 : g.origin) ? t : 'unknown',
                            path: null != (r = null == g ? void 0 : g.pathname) ? r : 'unknown',
                        });
                    if (!d) return void this.logger[i](f, v);
                    let [b, S] = (0, l.$)(f, d),
                        A = { ...v, ...S };
                    (c(A, 'exception.data', d.data), this.logger[i](b, A));
                }
                constructor(e) {
                    ((0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, i._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, i._)(this, 'afterResponseHook', (e) => {
                            let t = p(e),
                                r = h(t);
                            if (void 0 !== r && r >= 200 && r <= 299) {
                                let r = p(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: r.method, url: e.url, headers: r.headers, body: r.body }, response: t });
                            }
                            return e;
                        }),
                        (0, i._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let g = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99890: (e, t, r) => {
            'use strict';
            r.d(t, { C8: () => n, UC: () => a, dM: () => l, uV: () => o });
            var i = r(89916),
                s = r(98939);
            let n = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                a = (e) => (e.uid ? 'authorized' : 'no-uid'),
                l = (e) => {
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
                o = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
]);

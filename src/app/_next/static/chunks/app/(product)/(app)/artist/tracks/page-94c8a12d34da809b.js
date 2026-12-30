(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9304, 9689],
    {
        108: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => n });
            var a = i(50987),
                r = i(64485);
            let n = (e, t) => {
                let { formatMessage: i } = (0, a.A)();
                if (e)
                    switch (t) {
                        case r._.AUDIOBOOK:
                            return i({ id: 'non-music.shelf-unsubscribe' });
                        case r._.FAIRY_TALE:
                            return i({ id: 'interface-actions.do-not-like' });
                        default:
                            return i({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case r._.AUDIOBOOK:
                        return i({ id: 'non-music.shelf-subscribe' });
                    case r._.FAIRY_TALE:
                        return i({ id: 'interface-actions.like' });
                    default:
                        return i({ id: 'interface-actions.subscribe' });
                }
            };
        },
        324: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => r });
            var a = i(28166);
            function r(e) {
                return {
                    ios: { app_name: e.appName, app_store_id: '520797969', url: ''.concat(a.Lz, '/').concat(e.additional.url) },
                    web: { url: e.additional.fullUrl },
                };
            }
        },
        2218: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => l });
            var a = i(28166),
                r = i(77863);
            let n = '@yandexmusic';
            function l(e) {
                return e.cardType === r.W.SUMMARY_LARGE_IMAGE
                    ? { card: r.W.SUMMARY_LARGE_IMAGE, site: n, title: e.title, description: e.description }
                    : {
                          card: r.W.APP,
                          site: n,
                          title: e.title,
                          app: { id: { iphone: '520797969' }, name: e.appName, url: { iphone: ''.concat(a.Lz, '/').concat(e.url) } },
                      };
            }
        },
        3017: (e, t, i) => {
            var a = { './en.json': [28606, 8606], './kk.json': [29687, 9687], './ru.json': [66400, 6400], './uz.json': [39002, 9002] };
            function r(e) {
                if (!i.o(a, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = a[e],
                    r = t[0];
                return i.e(t[1]).then(() => i.t(r, 19));
            }
            ((r.keys = () => Object.keys(a)), (r.id = 3017), (e.exports = r));
        },
        3150: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            var a = (function (e) {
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
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => n });
            var a = i(72288),
                r = i(97956);
            let n = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: n },
                    experiments: l,
                } = (0, a.g)();
                return (
                    !(null == n ? void 0 : n.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = l.getExperiment(r.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        5048: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => n });
            var a = i(64485),
                r = i(15077);
            let n = (e) => {
                switch (e) {
                    case a._.PODCAST:
                        return r.c.PODCAST;
                    case a._.AUDIOBOOK:
                        return r.c.AUDIOBOOK;
                    case a._.FAIRY_TALE:
                        return r.c.FAIRY_TALE;
                    default:
                        return r.c.ALBUM;
                }
            };
        },
        6668: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => n });
            var a = i(53548),
                r = i(18755);
            let n = () => {
                let e = (0, a.useRef)(new Map());
                return (
                    (0, a.useLayoutEffect)(
                        () => (
                            e.current.size > 0 && e.current.clear(),
                            () => {
                                e.current.clear();
                            }
                        ),
                        [],
                    ),
                    (0, r.c)((t, i) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, i), i)))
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
        10829: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => x });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                l = i(53548),
                s = i(17392),
                o = i(34126),
                c = i(39079),
                d = i(72288),
                u = i(39267),
                m = i(13619),
                _ = i(73805),
                p = i(15232),
                g = i(56712),
                h = i(26243),
                v = i.n(h);
            let x = (0, n.PA)((e) => {
                var t;
                let {
                        track: i,
                        playContextParams: n,
                        className: h,
                        withDNDBlock: x,
                        isDragging: f,
                        draggingClassName: A,
                        ignoreDislikedStyles: k,
                        withSecondaryColor: C,
                        handleRemove: b,
                        withDislike: T,
                        withTrailer: S = !0,
                        beforeTitle: y,
                        removeButtonAriaLabel: L,
                        hideControls: N,
                    } = e,
                    j = (0, c.D)({ playContextParams: n, entityId: i.entityId }),
                    {
                        settings: { isMobile: I },
                    } = (0, d.g)(),
                    E = (0, o.X)(i.trackSource, { isMobile: I }),
                    R = (0, l.useCallback)(
                        (e) =>
                            (0, a.jsx)(u.q, {
                                hasContentRestrictionModalAccess: i.isAvailable && i.isRestrictedByContentSettings,
                                isAvailable: i.isAvailableForInteraction,
                                isDisliked: i.isDisliked,
                                coverUri: i.coverUri,
                                title: i.title,
                                className: v().playButtonCell,
                                ignoreDislikedStyles: k,
                                radius: 'xs',
                                ...e,
                            }),
                        [k, i.coverUri, i.isAvailable, i.isRestrictedByContentSettings, i.isAvailableForInteraction, i.isDisliked, i.title],
                    );
                return (0, a.jsx)(g.C, {
                    className: (0, r.$)(h, { [v().trackWithDots]: x, [v().important]: x }),
                    track: i,
                    beforeBlock: x ? (0, a.jsx)(m.O, { className: (0, r.$)(v().dots, A), isDragging: f }) : void 0,
                    meta: (0, a.jsx)(p.j, { withArtistLink: E, beforeTitle: y, track: i, ignoreDislikedStyles: k, withSecondaryColor: C }),
                    playButtonCellRender: R,
                    controls: (0, a.jsx)(_.Q, {
                        track: i,
                        className: v().controlsBarCell,
                        ignoreDislikedStyles: k,
                        utmLink: null == (t = n.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: C,
                        handleRemove: b,
                        withDislike: T,
                        withTrailer: S,
                        removeButtonAriaLabel: L,
                        hideControls: N,
                    }),
                    ...j,
                    'data-test-id': s.Kq.track.TRACK_PLAYLIST,
                });
            });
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
        11373: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 86179));
        },
        13619: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => o });
            var a = i(88800),
                r = i(65724),
                n = i(19696),
                l = i(30907),
                s = i.n(l);
            let o = (e) => {
                let { isDragging: t, className: i } = e;
                return (0, a.jsx)(n.t, { variant: 'dragDots', size: 'xxs', className: (0, r.$)(s().root, { [s().root_active]: t }, i), 'aria-hidden': !0 });
            };
        },
        13797: (e) => {
            e.exports = {
                root: 'AlbumTrackShimmer_root__fBjbK',
                infoContainer: 'AlbumTrackShimmer_infoContainer__4fdAk',
                coverContainer: 'AlbumTrackShimmer_coverContainer__frW12',
                textContainer: 'AlbumTrackShimmer_textContainer__5wNPM',
                title: 'AlbumTrackShimmer_title__HC_Pa',
                cover: 'AlbumTrackShimmer_cover__36UkV',
                action: 'AlbumTrackShimmer_action__oI5t5',
            };
        },
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => z });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                l = i(53548),
                s = i(65840),
                o = i(24792),
                c = i(24548),
                d = i(18755),
                u = i(72288),
                m = i(35994);
            let _ = (e, t) => {
                let { withLink: i, separator: a } = t,
                    r = i && !e.various ? (0, m.R)(e.id) : null;
                return { artist: e, name: e.name, separator: a, link: r };
            };
            var p = i(21010),
                g = i.n(p),
                h = i(17392),
                v = i(24767),
                x = i(91292),
                f = i(50987),
                A = i(80822),
                k = i(7600),
                C = i(78940),
                b = i(55693),
                T = i(58217);
            let S = (0, n.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: r, captionSize: n = 'm', allArtistsTitle: l, withCustomTooltip: s, hoverSettings: c } = e,
                        {
                            name: m,
                            link: _,
                            title: p,
                            ariaLabel: g,
                            tooltipText: S,
                            isTooltipEnabled: y,
                            handleNavigate: L,
                        } = ((e) => {
                            var t, i;
                            let { item: a, allArtistsTitle: r, withCustomTooltip: n } = e,
                                { formatMessage: l } = (0, f.A)(),
                                s = ((e, t) => {
                                    let { item: i, allArtistsTitle: a, withCustomTooltip: r } = e,
                                        n = a || i.name;
                                    return {
                                        ...i,
                                        title: r ? void 0 : n,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: n,
                                        isTooltipEnabled: !a && r,
                                    };
                                })({ item: a, allArtistsTitle: r, withCustomTooltip: n }, l),
                                {
                                    track: o,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                m = (0, C.Z)(null != (i = null == (t = s.link) ? void 0 : t.href) ? i : s.artist.url),
                                { sendNavigateSearchFeedback: _ } = (0, b.z)(),
                                p = (0, k.S)(),
                                g = (0, d.c)((e) => {
                                    (c && o.isOpened && o.close(), m(e));
                                }),
                                h = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: a, fullscreenPlayer: r, fullscreenVideoPlayer: n } = (0, u.g)(),
                                        { modal: l } = a;
                                    return (0, T.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), l.isOpened && (a.reset(), l.close()), r.isOpened && r.close());
                                        },
                                        onAfterHandled: () => {
                                            n.modal.isOpened && n.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: s.artist, callback: g }),
                                v = (0, d.c)((e) => {
                                    (p({ to: A.AppScreen.ArtistScreen }), null == _ || _(), h(e));
                                });
                            return { ...s, handleNavigate: v };
                        })({ item: t, allArtistsTitle: l, withCustomTooltip: s });
                    return _
                        ? (0, a.jsx)(x.N, {
                              ..._,
                              'aria-label': g,
                              className: i,
                              onClick: L,
                              title: p,
                              'data-test-id': h.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, a.jsx)(o.m, {
                                  enabled: y,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: S,
                                  hoverSettings: c,
                                  children: (0, a.jsx)(v.t, { variant: 'span', type: 'entity', size: n, weight: 'medium', className: r, children: m }),
                              }),
                          })
                        : (0, a.jsx)(o.m, {
                              enabled: y,
                              offsetOptions: 4,
                              placement: 'top',
                              text: S,
                              hoverSettings: c,
                              children: (0, a.jsx)(v.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: n,
                                  weight: 'medium',
                                  className: r,
                                  title: p,
                                  'data-test-id': h.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: m,
                              }),
                          });
                }),
                y = (e) => {
                    let { group: t, linkClassName: i, captionClassName: r, captionSize: n, allArtistsTitle: s, withCustomTooltip: o, hoverSettings: c } = e;
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, a.jsx)(S, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: r,
                                captionSize: n,
                                allArtistsTitle: s,
                                withCustomTooltip: o,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, a.jsxs)(
                                    l.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, a.jsx)(S, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: r,
                                                captionSize: n,
                                                allArtistsTitle: s,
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
            var L = i(74648),
                N = i(59583);
            let j = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: n } = e;
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        ' ',
                        (0, a.jsx)(N.N, {
                            role: 'button',
                            href: '',
                            className: (0, r.$)(g().spoiler, i),
                            onClick: n,
                            rel: 'nofollow',
                            'data-test-id': h.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, a.jsx)(L.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var I = i(61013),
                E = i(87819),
                R = i(40634),
                O = i(48468),
                w = i.n(O);
            let P = (0, n.PA)((e) => {
                    let { label: t, artists: i, forwardRef: r } = e;
                    return (0, a.jsxs)(o.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, E.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, a.jsx)('div', { ref: r, children: t }),
                            (0, a.jsx)(o.Z, { className: w().tooltipContent, children: i.map((e) => (0, a.jsx)(R.V, { artist: e, className: w().artistItem }, e.id)) }),
                        ],
                    });
                }),
                M = (0, l.forwardRef)((e, t) => (0, a.jsx)(P, { forwardRef: t, ...e }));
            var D = i(42551),
                B = i(70396),
                U = i.n(B);
            let W = (0, n.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: n } = (0, f.A)();
                    return (0, a.jsx)(D.W1, {
                        isMobile: !0,
                        className: (0, r.$)(U().root, U().important),
                        label: t,
                        ariaLabel: n({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, a.jsx)(R.V, { artist: e }, e.id)),
                    });
                }),
                F = (0, n.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: r } = e,
                        [n, o] = (0, l.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        m = (0, d.c)(() => {
                            let e = r.current;
                            e && o(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        _ = (0, s.L)(() =>
                            (0, I.A)(() => {
                                m();
                            }, 100),
                        );
                    if (
                        ((0, l.useEffect)(
                            () => (
                                window.addEventListener('resize', _),
                                m(),
                                () => {
                                    window.removeEventListener('resize', _);
                                }
                            ),
                            [_, m],
                        ),
                        (0, l.useEffect)(() => {
                            m();
                        }, [t, m]),
                        0 !== t.length)
                    )
                        return (n || c) && (!c || 1 !== t.length) ? (c ? (0, a.jsx)(W, { artists: t, label: i }) : (0, a.jsx)(M, { artists: t, label: i })) : i;
                }),
                z = (0, n.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: n,
                            linkClassName: m,
                            captionClassName: p,
                            captionSize: h,
                            variant: v = 'breakAll',
                            spoilerComponent: x,
                            ...f
                        } = e,
                        A = ((e) => {
                            var t, i, a;
                            let { separator: r, visibleArtistsCount: n, withLink: s, withComposer: o, artistIdWithoutLink: c, withContextMenu: m } = e,
                                p = null != (t = e.artists) ? t : [],
                                g = null == (i = e.withAllArtistsTitle) || i,
                                h = null == (a = e.withCustomTooltip) || a,
                                v = (0, l.useRef)(null),
                                [x, f] = (0, l.useState)(!1),
                                {
                                    settings: { isMobile: A },
                                } = (0, u.g)(),
                                k = ((!A || 1 === p.length) && m) || !m,
                                C = ((e, t) => {
                                    var i, a, r;
                                    let n = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        l = null == (a = null == t ? void 0 : t.withLink) || a,
                                        s = null != (r = null == t ? void 0 : t.separator) ? r : ', ',
                                        o = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(s),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: a } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => a || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: n, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: a, separator: r, isFirst: n } = t;
                                                return {
                                                    primary: _(e, { withLink: a, separator: n ? void 0 : r }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = r ? e.separator : '';
                                                        return _(e, { withLink: a, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: l && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: s, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: o,
                                        hiddenArtistsCount: d,
                                    };
                                })(p, { separator: r, visibleArtistsCount: x ? void 0 : n, withComposer: o, withLink: !!k && s, artistIdWithoutLink: c }),
                                b = g ? C.allArtistsTitle : '',
                                T = (0, d.c)((e) => {
                                    (f(!0), e.preventDefault());
                                });
                            return {
                                artists: p,
                                groups: C.groups,
                                hiddenArtistsCount: C.hiddenArtistsCount,
                                allArtistsTitle: b,
                                withCustomTooltip: h,
                                withContextMenu: m,
                                labelRef: v,
                                handleOnSpoilerClick: T,
                                isTooltipEnabled: !!b && h && !m && !A,
                                title: !b || h || m ? void 0 : b,
                            };
                        })(f),
                        k = (0, s.L)(() =>
                            A.hiddenArtistsCount <= 0
                                ? null
                                : (0, l.isValidElement)(x)
                                  ? x
                                  : (0, a.jsx)(j, { spoilerClassName: n, spoilerArtistsCount: A.hiddenArtistsCount, handleOnSpoilerClick: A.handleOnSpoilerClick }),
                        ),
                        C = (0, a.jsx)(o.m, {
                            referenceRef: A.labelRef,
                            enabled: A.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: A.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, a.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, r.$)(g().root, g()['root_variant_'.concat(v)], { [g().root_clamp]: i && i > 0, [g().ellipsis]: !i }, t),
                                title: A.title,
                                children: [
                                    A.groups.map((e) =>
                                        (0, a.jsx)(
                                            y,
                                            {
                                                group: e,
                                                linkClassName: m,
                                                captionClassName: p,
                                                captionSize: h,
                                                allArtistsTitle: A.allArtistsTitle,
                                                withCustomTooltip: A.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    k,
                                ],
                            }),
                        });
                    return A.withContextMenu ? (0, a.jsx)(F, { labelRef: A.labelRef, artists: A.artists, label: C }) : C;
                });
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => I });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                l = i(53548),
                s = i(74648);
            i(30282);
            var o = i(80822),
                c = i(78126),
                d = i(17533),
                u = i(37848),
                m = i(31006),
                _ = i(19696),
                p = i(97674),
                g = i(24767),
                h = i(44230),
                v = i(4370),
                x = i(72288),
                f = i(97956),
                A = i(16689),
                k = i(74402),
                C = i(78940);
            let b = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var T = i(96856),
                S = i.n(T);
            let y = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                    { slam: l } = (0, x.g)(),
                    { contentRef: o } = (0, h.g)(),
                    c = (0, C.Z)(v.Z.mymusicDownloadsTracks.href);
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(S().root, t),
                    children: [
                        i &&
                            (0, a.jsx)(A.L, {
                                withBackwardFallback: '/',
                                className: (0, r.$)(S().navigation, { [S().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, a.jsxs)('div', {
                            className: (0, r.$)(S().content, { [S().content_shrink]: !i }),
                            children: [
                                (0, a.jsx)(k._, { className: S().image, src: b.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, a.jsxs)('div', {
                                    className: S().message,
                                    children: [
                                        (0, a.jsx)(p.t, {
                                            className: S().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, a.jsx)(s.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, a.jsx)(g.t, {
                                            className: S().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, a.jsx)(s.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                l.hasDownloadedTracks &&
                                    (0, a.jsx)(m.t, {
                                        className: S().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, a.jsx)(g.t, {
                                            className: S().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, a.jsx)(s.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var L = i(9184),
                N = i.n(L);
            let j = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                        u = (0, l.useContext)(x.P),
                        { contentRef: k } = (0, h.g)(),
                        C = null == u ? void 0 : u.experiments.checkExperiment(f.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let b = (0, d.I)(),
                        T = (0, l.useCallback)(() => {
                            (b({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = v.Z.main.href));
                        }, [b]);
                    return C
                        ? (0, a.jsx)(y, { className: t, withBackwardControl: i, onBack: n })
                        : (0, a.jsxs)('div', {
                              className: (0, r.$)(N().root, t),
                              children: [
                                  i &&
                                      (0, a.jsx)(A.L, {
                                          withBackwardFallback: '/',
                                          className: (0, r.$)(N().navigation, { [N().navigation_desktop]: !k }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, a.jsxs)('div', {
                                      className: (0, r.$)(N().content, { [N().content_shrink]: !i }),
                                      children: [
                                          (0, a.jsx)(_.t, { className: N().icon, variant: 'attention', size: 'xxl' }),
                                          (0, a.jsx)(p.t, {
                                              className: (0, r.$)(N().title, N().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, a.jsx)(s.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, a.jsxs)(g.t, {
                                              className: (0, r.$)(N().text, N().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, a.jsx)(s.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, a.jsx)(m.t, {
                                              onClick: T,
                                              className: N().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, a.jsxs)(g.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, a.jsx)(s.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                I = (e) =>
                    (0, a.jsx)(u.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, a.jsx)(j, { ...e }),
                    });
            I.displayName = 'SomethingWentWrong';
        },
        15232: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => S });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                l = i(53548),
                s = i(50987),
                o = i(58390),
                c = i(17392),
                d = i(65840),
                u = i(24792),
                m = i(24767),
                _ = i(13946),
                p = i(55693),
                g = i(72288),
                h = i(24548),
                v = i(85587),
                x = i(90224),
                f = i(91292),
                A = i(7608),
                k = i(6667),
                C = i(85463),
                b = i(65462),
                T = i.n(b);
            let S = (0, n.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: i,
                        track: n,
                        albumArtists: b,
                        withExplicitMark: S,
                        withSecondaryColor: y,
                        captionSize: L = 'm',
                        explicitSize: N = 'xxxs',
                        withAllArtistsTitle: j,
                        textClassName: I,
                        artistsClassName: E,
                        ignoreDislikedStyles: R,
                        withCustomTooltip: O = !0,
                        hasLineClamp: w = !0,
                        withSavingQueryParams: P,
                        beforeTitle: M,
                        withArtistLink: D,
                        variant: B,
                        withTrackLink: U,
                        afterTitle: W,
                        withContextMenuArtists: F,
                    } = e,
                    { formatMessage: z } = (0, s.A)(),
                    { sendNavigateSearchFeedback: Y } = (0, p.z)(),
                    {
                        settings: { isMobile: K },
                        slam: H,
                    } = (0, g.g)(),
                    G = (0, k.$)({ withCustomTooltip: O }),
                    $ = (0, o.useSearchParams)(),
                    V = (0, A.B)(n, {
                        isMobile: K,
                        isOfflineModeEnabled: H.isOfflineModeEnabled,
                        albumArtists: b,
                        withTrackLink: U,
                        withArtistLink: D,
                        variant: B,
                        withExplicitMark: S,
                        query: P ? Object.fromEntries($) : void 0,
                    }),
                    {
                        displayTitle: X,
                        ariaLabel: J,
                        tooltipText: Z,
                        titleAttribute: q,
                        versionTitleAttribute: Q,
                        isTooltipEnabled: ee,
                    } = ((e, t, i, a) => {
                        var r, n;
                        let { canEnableCustomTooltip: l, isMobile: s } = i,
                            o = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, a),
                            c = t.shouldShowRemovedTitle ? o : ''.concat(o, ' ').concat(null != (r = t.version) ? r : ''),
                            d = a({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: o,
                            ariaLabel: ''.concat(d, ' ').concat(null != (n = e.version) ? n : ''),
                            tooltipText: c,
                            isTooltipEnabled: l && !s,
                            titleAttribute: !l && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: l ? void 0 : t.version,
                        };
                    })(n, V, { canEnableCustomTooltip: G, isMobile: K }, z),
                    et = (0, C.O)({ track: n, onNavigate: Y, withSavingQueryParams: P, entityType: v.n.TRACK }),
                    ei = (0, l.useCallback)(
                        (e) =>
                            (0, a.jsx)(u.m, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: Z,
                                hoverSettings: h.V,
                                children: (0, a.jsx)(m.t, {
                                    className: (0, r.$)(T().text, T().title),
                                    type: 'entity',
                                    size: L,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: X,
                                }),
                            }),
                        [L, X, Z, ee],
                    ),
                    ea = (0, d.L)(() =>
                        V.shouldShowRemovedTitle
                            ? (0, a.jsx)(u.m, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: Z,
                                  hoverSettings: h.V,
                                  children: (0, a.jsx)(m.t, {
                                      className: (0, r.$)(T().text, T().title),
                                      type: 'entity',
                                      size: L,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: q,
                                      children: X,
                                  }),
                              })
                            : V.link
                              ? (0, a.jsx)(f.N, {
                                    onClick: et,
                                    className: T().albumLink,
                                    href: V.link.href,
                                    'aria-label': J,
                                    title: q,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ei(),
                                })
                              : ei({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    er = (0, l.useMemo)(() => +!!w, [w]);
                return (0, a.jsx)('div', {
                    className: (0, r.$)(
                        T().root,
                        { [T().root_disabled]: !n.isAvailableForInteraction, [T().root_disliked]: n.isDisliked && !R, [T().root_withSecondaryColor]: y },
                        t,
                    ),
                    children: (0, a.jsxs)('div', {
                        className: T().metaContainer,
                        children: [
                            (0, a.jsxs)('div', {
                                className: (0, r.$)(T().titleContainer, { [T().titleContainer_withVersion]: n.version }, i),
                                children: [
                                    (0, a.jsxs)(m.t, {
                                        className: (0, r.$)(T().text, I),
                                        type: 'entity',
                                        size: L,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            M,
                                            ea,
                                            V.version &&
                                                (0, a.jsxs)(m.t, {
                                                    className: (0, r.$)(T().text, T().version),
                                                    type: 'entity',
                                                    size: L,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: Q,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', V.version],
                                                }),
                                        ],
                                    }),
                                    V.explicitMark &&
                                        (0, a.jsx)(x.N, {
                                            containerClassName: T().explicitMarkContainer,
                                            getDescriptionTexts: n.getDescriptionTexts,
                                            size: N,
                                            variant: V.explicitMark,
                                            className: T().explicitMark,
                                            trackId: n.id,
                                        }),
                                    W,
                                ],
                            }),
                            V.artists.length > 0 &&
                                (0, a.jsx)(_.i, {
                                    className: (0, r.$)(T().text, { [T().artists]: w }, E, I),
                                    withAllArtistsTitle: j,
                                    linkClassName: (0, r.$)(T().text, T().link),
                                    captionClassName: (0, r.$)(T().text, T().artistCaption),
                                    artists: V.artists,
                                    withLink: V.withArtistLink,
                                    lineClamp: er,
                                    captionSize: L,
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
            var a = i(88800),
                r = i(53548),
                n = i(17392),
                l = i(24767),
                s = i(15526),
                o = i.n(s);
            let c = (e) => {
                let { getDescriptionTexts: t, entityId: i } = e,
                    [s, c] = (0, r.useState)(null);
                if (
                    ((0, r.useEffect)(() => {
                        t && t().then(c);
                    }, [t]),
                    s)
                )
                    return s.map((e, t) =>
                        (0, a.jsx)(
                            l.t,
                            {
                                className: o().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': n.S7.DESCRIPTION_TEXT,
                                children: e,
                            },
                            ''.concat(i, '-descpription-text-').concat(t),
                        ),
                    );
            };
        },
        19998: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => L });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                l = i(53548),
                s = i(74648),
                o = i(17392),
                c = i(18755),
                d = i(31006),
                u = i(97674),
                m = i(24767),
                _ = i(4086),
                p = i(41928),
                g = i(97434),
                h = i(46422),
                v = i(4370),
                x = i(78940),
                f = i(72288),
                A = i(85587),
                k = i(15253),
                C = i(90224),
                b = i(91292),
                T = i(28806),
                S = i.n(T);
            let y = {
                    [A.n.ALBUM]: (0, a.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [A.n.PODCAST]: (0, a.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [A.n.ARTIST]: (0, a.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [A.n.TRACK]: (0, a.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [A.n.AUDIOBOOK]: (0, a.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [A.n.CLIP]: (0, a.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                L = (0, n.PA)((e) => {
                    var t;
                    let { titleId: i, modalState: n, data: T, onClose: L, className: N } = e,
                        j = null != T ? T : null == n ? void 0 : n.modalData,
                        I = (null == n ? void 0 : n.type) === A.Z.CONTENT_RESTRICTION ? n.contentRestrictionMark : null,
                        E = (0, h.W)(),
                        R = (0, x.Z)(v.Z.main.href),
                        O = (0, x.Z)(v.Z.settings.href),
                        { track: w, fullscreenPlayer: P, fullscreenVideoPlayer: M } = (0, f.g)(),
                        D = (0, p.N)().get(_.U2),
                        B = (0, c.c)(() => {
                            if (L) return L();
                            (E.canBack && E.back(), R());
                        }),
                        U = !I && (null == j || null == (t = j.details) ? void 0 : t.url) && j.details.text,
                        W = (0, c.c)(() => {
                            (null == L || L(), w.close(), P.close(), M.modal.isOpened && M.closeAndReset(), O());
                        }),
                        F = (0, c.c)(() => {
                            var e;
                            null == n || n.setConfirmUnsafeDisclaimer(!0);
                            let t = D.get(k.c.ExEx),
                                i = new Date(),
                                a = i.setMinutes(i.getMinutes() + 15),
                                r =
                                    null != (e = null == n ? void 0 : n.entityKey)
                                        ? e
                                        : ''.concat(null == n ? void 0 : n.entityType, '_').concat(null == n ? void 0 : n.entityId);
                            (t ? D.set(k.c.ExEx, [...t, r], { expires: new Date(a) }) : D.set(k.c.ExEx, [r], { expires: new Date(a) }),
                                null == L || L(),
                                (null == n ? void 0 : n.onDisclaimerConfirmHandler) && n.onDisclaimerConfirmHandler());
                        }),
                        z = (0, g.W)(n, L);
                    (0, l.useEffect)(
                        () => () => {
                            null == n || n.reset();
                        },
                        [n],
                    );
                    let Y = (0, l.useMemo)(() => {
                            if (!I) return null;
                            let e = (0, a.jsx)(C.N, { variant: I, containerClassName: S().mark, className: S().markIcon });
                            return {
                                title: (0, a.jsx)(s.A, { id: 'extra-explicit.child-restriction-title' }),
                                description: (0, a.jsx)(s.A, { id: 'extra-explicit.child-restriction-description', values: { mark: e } }),
                                buttonLabel: (0, a.jsx)(s.A, { id: 'extra-explicit.child-restriction-open-settings' }),
                                onButtonClick: W,
                            };
                        }, [I, W]),
                        K = (0, l.useMemo)(() => {
                            if (j || Y) {
                                var e, t, n, l;
                                return (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(u.t, {
                                            id: i,
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, r.$)(S().title, S().text),
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: null != (n = null == Y ? void 0 : Y.title) ? n : null == j ? void 0 : j.title,
                                        }),
                                        (0, a.jsx)(m.t, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: S().text,
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: null != (l = null == Y ? void 0 : Y.description) ? l : null == j ? void 0 : j.description,
                                        }),
                                        U &&
                                            (0, a.jsx)(b.N, {
                                                href: null == j || null == (e = j.details) ? void 0 : e.url,
                                                className: S().link,
                                                children: (0, a.jsx)(m.t, {
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'normal',
                                                    children: null == j || null == (t = j.details) ? void 0 : t.text,
                                                }),
                                            }),
                                    ],
                                });
                            }
                            return null;
                        }, [Y, j, U, i]),
                        H = (0, l.useMemo)(() => {
                            var e, t;
                            return (null == n ? void 0 : n.type) === A.Z.UNSAFE
                                ? (0, a.jsxs)('div', {
                                      className: S().buttons,
                                      children: [
                                          (0, a.jsx)(d.t, {
                                              color: 'primary',
                                              onClick: z,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: S().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, a.jsx)(s.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                          }),
                                          (0, a.jsx)(d.t, {
                                              color: 'secondary',
                                              onClick: F,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: S().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                              children: n.entityType && y[n.entityType],
                                          }),
                                      ],
                                  })
                                : (0, a.jsx)('div', {
                                      className: S().buttons,
                                      children: (0, a.jsx)(d.t, {
                                          color: 'primary',
                                          onClick: null != (e = null == Y ? void 0 : Y.onButtonClick) ? e : B,
                                          size: 'l',
                                          radius: 'xxxl',
                                          className: S().button,
                                          'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                          children: null != (t = null == Y ? void 0 : Y.buttonLabel) ? t : (0, a.jsx)(s.A, { id: 'interface-actions.confirm' }),
                                      }),
                                  });
                        }, [Y, F, null == n ? void 0 : n.entityType, null == n ? void 0 : n.type, B, z]);
                    return (0, a.jsx)('div', {
                        className: (0, r.$)(S().root, N),
                        'data-test-id': o.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, a.jsxs)('div', { className: S().container, children: [K, H] }),
                    });
                });
        },
        20775: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => r });
            var a = i(62837);
            let r = (e, t) => !e && !!(t && (0, a.Ve)(t, a.Yw.MODAL));
        },
        21010: (e) => {
            e.exports = {
                root_clamp: 'SeparatedArtists_root_clamp__SyvjM',
                root_variant_breakAll: 'SeparatedArtists_root_variant_breakAll__34YbW',
                root_variant_breakWord: 'SeparatedArtists_root_variant_breakWord__1sziE',
                ellipsis: 'SeparatedArtists_ellipsis__0SUCv',
            };
        },
        21424: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => a });
            let a = (e, t) => (e.langs.includes(t) ? t : e.defaultLang);
        },
        21438: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => r });
            let a = /^(0|[1-9]\d*)$/;
            function r(e) {
                return void 0 !== e && !(e.length > 40) && a.test(e);
            }
        },
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => a });
            let a = { delay: { open: 1e3, close: 0 } };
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
        26835: (e) => {
            e.exports = {
                root: 'PlaylistTrackShimmer_root__nZ9KR',
                infoContainer: 'PlaylistTrackShimmer_infoContainer__xLd7a',
                textContainer: 'PlaylistTrackShimmer_textContainer__QI5cC',
                title: 'PlaylistTrackShimmer_title__MojYd',
                cover: 'PlaylistTrackShimmer_cover__xyDhR',
                action: 'PlaylistTrackShimmer_action__tT5xx',
            };
        },
        27157: (e) => {
            e.exports = {
                root: 'CommonTrack_root__i6shE',
                root_disabled: 'CommonTrack_root_disabled__vDyCm',
                root_current: 'CommonTrack_root_current__MNrpS',
                ripple: 'CommonTrack_ripple__wnpUs',
            };
        },
        27342: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => r });
            var a = i(53548);
            let r = (e, t) => {
                (0, a.useEffect)(
                    () => () => {
                        window.location.pathname.includes(e.selfLink) || e.reset();
                    },
                    [e, t],
                );
            };
        },
        28806: (e) => {
            e.exports = {
                root: 'Disclaimer_root__ciLA2',
                container: 'Disclaimer_container__cB_wK',
                title: 'Disclaimer_title__I5hOj',
                text: 'Disclaimer_text__2Yo3R',
                mark: 'Disclaimer_mark__G648V',
                markIcon: 'Disclaimer_markIcon__QhhH6',
                link: 'Disclaimer_link__4UMOz',
                buttons: 'Disclaimer_buttons__mpL9o',
                button: 'Disclaimer_button__qIuMB',
                shimmer: 'Disclaimer_shimmer__Bg0HE',
            };
        },
        29201: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => r });
            var a = i(56018);
            let r = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, a.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        30144: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => p });
            var a = i(53548),
                r = i(58390),
                n = i(51611),
                l = i(65523);
            let s = {
                other: {
                    'apple-mobile-web-app-capable': 'yes',
                    'apple-mobile-web-app-status-bar-style': 'black',
                    'apple-mobile-web-app-title': 'Яндекс Музыка',
                    robots: 'noyaca',
                },
            };
            var o = i(46511);
            async function c() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { fullUrl: null, locale: null, url: null, tld: 'net', host: 'music.yandex.ru' },
                    t = await (0, o.W)(e.locale);
                return {
                    ...s,
                    title: t({ id: 'metadata.yandex-music-default-title' }),
                    description: t({ id: 'metadata.yandex-music-default-description' }),
                    alternates: { canonical: e.canonical },
                };
            }
            var d = i(88349),
                u = i(91241);
            let m = (e, t) => {
                    let i = window.document.querySelector('meta['.concat(e, '="').concat(t, '"]'));
                    if (i) return i;
                    let a = window.document.createElement('meta');
                    return (a.setAttribute(e, t), a);
                },
                _ = (e) => {
                    let { title: t, description: i, openGraph: a } = e;
                    if (('string' == typeof t && (window.document.title = t), 'string' == typeof i)) {
                        let e = m('name', 'description');
                        (e.setAttribute('content', i), window.document.head.appendChild(e));
                    }
                    let r = '';
                    if (a) {
                        let e = 'string' == typeof a.title ? a.title : '',
                            t = 'string' == typeof a.description ? a.description : '',
                            i = Array.isArray(a.images) ? a.images[0] : null;
                        r = i && 'object' == typeof i && 'url' in i ? String(i.url) : '';
                        let n = m('property', 'og:title'),
                            l = m('property', 'og:description'),
                            s = m('property', 'og:image');
                        (n.setAttribute('content', e),
                            l.setAttribute('content', t),
                            s.setAttribute('content', r),
                            window.document.head.appendChild(n),
                            window.document.head.appendChild(l),
                            window.document.head.appendChild(s));
                    }
                },
                p = (e) => {
                    let { language: t } = (0, n.h)(),
                        i = (0, l.U)(),
                        s = (0, r.usePathname)(),
                        o = (0, r.useSearchParams)().toString();
                    (0, a.useEffect)(() => {
                        if (!e) return;
                        let a = !0,
                            r = ((e, t) => ({ fullUrl: e.href, locale: new Intl.Locale(t), url: e.pathname, tld: (0, d.f)(e.host) || u.l, host: e.host }))(
                                window.location,
                                t,
                            ),
                            n = window.location.pathname + window.location.search,
                            l = () => a && n === window.location.pathname + window.location.search;
                        return (
                            (async () => {
                                try {
                                    let t = await e(r);
                                    if (!l() || !t) return;
                                    let i = 'string' == typeof t.title && t.title.trim() ? t.title : (await c(r)).title;
                                    l() && _({ ...t, title: i });
                                } catch (e) {
                                    if (!l()) return;
                                    i.error('[ClientMetadata] Failed to update metadata', { error: e });
                                    try {
                                        let e = await c(r);
                                        l() && _(e);
                                    } catch (e) {
                                        l() && i.error('[ClientMetadata] Failed to load fallback metadata', { error: e });
                                    }
                                }
                            })(),
                            () => {
                                a = !1;
                            }
                        );
                    }, [e, t, i, s, o]);
                };
        },
        30907: (e) => {
            e.exports = { root: 'DragAndDropIcon_root__OstQU', root_active: 'DragAndDropIcon_root_active__xOTKt' };
        },
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => r });
            var a = i(67174);
            let r = (e) => (0, a.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => n });
            var a = i(53548);
            i(30282);
            var r = i(58390);
            let n = (e) => {
                let t = (0, r.usePathname)(),
                    [i, n] = (0, a.useState)(!1);
                ((0, a.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, a.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), n(!0));
                    }, [e, i, t]));
            };
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => f });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                l = i(53548),
                s = i(80822),
                o = i(7600),
                c = i(17392),
                d = i(18755),
                u = i(74402),
                m = i(42551),
                _ = i(15757),
                p = i(24767),
                g = i(78940),
                h = i(72288),
                v = i(80932),
                x = i.n(v);
            let f = (0, n.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: n } = (0, h.g)(),
                    v = (0, g.Z)(t.url),
                    A = (0, o.S)(),
                    k = (0, l.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, a.jsx)(f, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    C = (0, d.c)((e) => {
                        (n.isOpened && n.close(), A({ to: s.AppScreen.ArtistScreen }), v(e));
                    });
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsxs)(m.Dr, {
                            className: (0, r.$)(x().root, i),
                            onClick: C,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, a.jsx)(_.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, a.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, a.jsx)(p.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        k,
                    ],
                });
            });
        },
        41867: (e) => {
            e.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        44988: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => d });
            var a = i(88800),
                r = i(84961),
                n = i(17392),
                l = i(19696),
                s = i(42551),
                o = i(108),
                c = i(72288);
            let d = (0, r.PA)((e) => {
                let { isLiked: t, onClick: i, className: r, iconClassName: d, albumType: u, disabled: m } = e,
                    { user: _ } = (0, c.g)(),
                    p = t ? 'liked' : 'like',
                    g = (0, o.$)(t, u);
                return (0, a.jsx)(s.Dr, {
                    className: r,
                    onClick: i,
                    icon: (0, a.jsx)(l.t, { className: d, variant: p, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: m || !_.isAuthorized,
                    'data-test-id': n.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: g,
                });
            });
        },
        45383: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => n });
            var a = i(67174);
            let r = {
                    'ru-ru': 'https://music.yandex.ru',
                    'ru-kz': 'https://music.yandex.kz',
                    'ru-uz': 'https://music.yandex.uz',
                    'ru-by': 'https://music.yandex.by',
                    en: 'https://music.yandex.com',
                    'x-default': 'https://music.yandex.ru',
                },
                n = function (e, t) {
                    for (var i = arguments.length, n = Array(i > 2 ? i - 2 : 0), l = 2; l < i; l++) n[l - 2] = arguments[l];
                    let [s] = n,
                        o = '/' === e ? '' : e,
                        c = (e) => ({ ...(null != s ? s : {}), options: e }),
                        d = {},
                        { href: u } = (0, a.u)(o, c({ linkType: 'canonical', host: 'https://music.yandex.'.concat(t) }));
                    for (let [e, t] of Object.entries(r)) {
                        let { href: i } = (0, a.u)(o, c({ linkType: 'alternate', host: t, lang: e }));
                        d[e] = i;
                    }
                    return { canonical: u, languages: d };
                };
        },
        46511: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => d });
            var a = i(27794),
                r = i(53548),
                n = i(72542),
                l = i(83602),
                s = i(21424),
                o = i(95330);
            let c = (0, r.cache)(async (e) => (0, o.M)(e, o.X)),
                d = async (e) => {
                    let t = (e || l.E.getDefaultLocale()).language,
                        i = (0, s.k)(n.pE[n.cy], t),
                        r = await c(i);
                    return (e, t) => {
                        let n = null == r ? void 0 : r[e.id],
                            l = '';
                        return ((Array.isArray(n) || 'string' == typeof n) && (l = new a.S(n, i).format(t)), Array.isArray(l) ? l.join('') : l);
                    };
                };
        },
        46646: (e, t, i) => {
            var a = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function r(e) {
                if (!i.o(a, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = a[e],
                    r = t[0];
                return i.e(t[1]).then(() => i.t(r, 19));
            }
            ((r.keys = () => Object.keys(a)), (r.id = 46646), (e.exports = r));
        },
        47580: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            let a = (e) => e.map((e) => e.name).join(', ');
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        51072: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => n });
            var a = i(4182),
                r = i(3150);
            let n = (e, t, i) => {
                switch (e) {
                    case r.j.YANDEX:
                        if (t === a.r.RU || t === a.r.KZ || t === a.r.KG) return 'https://ya.ru';
                        return;
                    case r.j.YANDEX_PROJECTS:
                        if (t === a.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case r.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case r.j.COPYRIGHT_HOLDER:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                    case r.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                    case r.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case r.j.HELP:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                    case r.j.PRIVACY_POLICY:
                        if (t === a.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    case r.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case r.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case r.j.PAYWALL_CASHBACK_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case r.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case r.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        51724: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => a });
            let a = (e) => {
                var t, i, a, r, n, l;
                let s = null == (t = e.available) || t,
                    o = null != (i = e.disclaimers) ? i : [];
                return (
                    e.contentRestrictions &&
                        ((s = null == (n = null == (a = e.contentRestrictions) ? void 0 : a.available) || n),
                        (o = null != (l = null == (r = e.contentRestrictions) ? void 0 : r.disclaimers) ? l : [])),
                    { available: s, disclaimers: o }
                );
            };
        },
        52150: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            let a = (0, i(53548).createContext)({ pageAlbumId: void 0 });
        },
        53073: (e, t, i) => {
            'use strict';
            function a() {
                return { appId: '117328825040925' };
            }
            i.d(t, { k: () => a });
        },
        56018: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => r });
            let a = new Set(Object.values(i(6801).M)),
                r = (e) => 'string' == typeof e && a.has(e);
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var a = i(88800),
                r = i(53548),
                n = i(50987),
                l = i(17392),
                s = i(31006),
                o = i(19696),
                c = i(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: r,
                            radius: d,
                            iconSize: u,
                            disabled: m,
                            onClick: _,
                            iconClassName: p,
                            className: g,
                            forwardRef: h,
                            style: v,
                            children: x,
                        } = e,
                        { formatMessage: f } = (0, n.A)(),
                        A = f({ id: 'trailer.button-aria-label' });
                    return (0, a.jsx)(s.t, {
                        className: g,
                        color: 'secondary',
                        radius: d,
                        size: r,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': A,
                        onClick: _,
                        ref: h,
                        icon: (0, a.jsx)(o.t, { variant: 'trailer', size: u, className: p }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: v,
                        'data-test-id': l.S7.TRAILER_BUTTON,
                        children: x,
                    });
                },
                u = (0, r.forwardRef)((e, t) => (0, a.jsx)(d, { forwardRef: t, ...e }));
        },
        56712: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => b });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                l = i(53548),
                s = i(84807),
                o = i(52104),
                c = i(18755),
                d = i(70471),
                u = i(5407),
                m = i(9618),
                _ = i(4795),
                p = i(55693),
                g = i(27277),
                h = i(72288),
                v = i(8990),
                x = i(50987),
                f = i(47580),
                A = i(95993),
                k = i(27157),
                C = i.n(k);
            let b = (0, n.PA)((e) => {
                var t;
                let {
                        className: i,
                        track: n,
                        meta: k,
                        beforeBlock: b,
                        controls: T,
                        playButtonCellRender: S,
                        withLightning: y,
                        isPlaying: L,
                        isCurrent: N,
                        togglePlay: j,
                        restartPlay: I,
                        onPlayClick: E,
                        playButtonIconSize: R,
                        skipFreemiumCloseListeningPaywall: O = !1,
                        ...w
                    } = e,
                    { shouldShowBuySubscriptionModal: P, showBuySubscriptionModal: M } = (0, m.q)(),
                    {
                        track: D,
                        fullscreenPlayer: B,
                        settings: { isMobile: U },
                        album: W,
                        albumCPA: { isPlusCPAPlayerBarEnabled: F },
                        paywall: { modal: z },
                    } = (0, h.g)(),
                    Y = (0, s.D)(),
                    K = (0, o.g)(),
                    H = (0, u.P)(),
                    G = ((e) => {
                        let { track: t, withLightning: i } = e,
                            { formatMessage: a } = (0, x.A)();
                        return ((e, t, i) => {
                            var a;
                            let { withLightning: r, isAvailable: n = e.isAvailable } = t,
                                l = (0, f.j)(null != (a = e.artists) ? a : []);
                            return n
                                ? [l, e.title, e.version, r && i({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(i({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(l, ' ')
                                      .concat(e.title);
                        })(t, { withLightning: i, isAvailable: t.isAvailableForInteraction }, a);
                    })({ withLightning: y, track: n }),
                    $ = ((e) => {
                        let { sonataState: t } = (0, h.g)(),
                            i = t.status === g.MT.LOADING_MEDIA_SOURCE || t.status === g.MT.BUFFERING;
                        if (e && t.entityMeta) {
                            let a = t.entityMeta.entityId;
                            return i && a === e;
                        }
                        return i;
                    })(n.entityId),
                    V = F(W.id, null == (t = W.meta) ? void 0 : t.isNonMusic),
                    X = n.isAvailable && P && !V,
                    J = (0, _.N)(),
                    Z = n.isAvailable && J && !V && !O,
                    q = (0, A.w)({ track: n, callback: j, isCurrent: N }),
                    Q = (0, c.c)(() => {
                        D.open({ trackId: n.id, albumId: n.albumId });
                    }),
                    ee = (0, A.w)({ track: n, callback: Q }),
                    { sendPlaySearchFeedback: et } = (0, p.z)(),
                    [ei, ea] = (0, l.useState)(!1),
                    er = (0, c.c)(() => {
                        if (!H()) {
                            if (X) return void M();
                            if (Z) return void z.open();
                            (ei || L || (ea(!0), null == et || et()), q(), L || K(), null == E || E(!L));
                        }
                    }),
                    en = (0, c.c)(() => {
                        if (L) return void I();
                        er();
                    }),
                    el = (0, c.c)((e) => {
                        if (!n.isAvailable && !n.hasModalAccess) {
                            (P && n.isAvailableOnlyForPlus && M(), J && n.isAvailableOnlyForPlus && z.open());
                            return;
                        }
                        if (X) return void M();
                        let t = !U && (2 === e.detail || (1 === e.detail && n.hasTrackLink && !B.isOpened));
                        return Z && !t
                            ? void z.open()
                            : ((0, d.P)(e, C().ripple), U)
                              ? void er()
                              : 2 === e.detail
                                ? void en()
                                : void (1 === e.detail && n.hasTrackLink && !B.isOpened && (ee(), Z && z.open()));
                    }),
                    es = null == S ? void 0 : S({ onPlayButtonClick: er, isPlaying: L, isCurrent: N, isLoading: $, playButtonIconSize: R });
                return (0, a.jsxs)(v.C, {
                    ref: Y,
                    'aria-label': G,
                    // for PulseSync: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': n.id,
                    // for PulseSync: END publish the track ID on the native track DOM element for addons
                    onClick: el,
                    className: (0, r.$)(C().root, { [C().root_disabled]: !n.isAvailableForInteraction, [C().root_current]: N && U }, i),
                    ...w,
                    children: [b, es, k, T],
                });
            });
        },
        57297: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => n });
            var a = i(33580),
                r = i(83602);
            function n(e) {
                let { ogTitle: t, ogDescription: i, fullUrl: n, locale: l, ogImage: s, siteName: o, ogType: c, customImage: d } = e,
                    u = s ? { url: (0, a.lU)(s, 1e3, !0), width: 1e3, height: 1e3 } : void 0;
                return {
                    title: t,
                    description: i,
                    url: n,
                    ...(c && { type: c }),
                    siteName: o,
                    locale: (l || r.E.getDefaultLocale()).toString().replace('-', '_'),
                    images: u || d,
                };
            }
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => p });
            var a = i(53548),
                r = i(80822),
                n = i(78299),
                l = i(97342),
                s = i(98708),
                o = i(64179),
                c = i(21646),
                d = i(58779),
                u = i(98427);
            let m = {
                    [u.b.HOME]: r.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: r.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: r.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: r.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: r.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: r.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: r.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: r.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: r.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: r.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: r.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: r.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: r.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: r.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: r.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: r.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: r.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: r.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: r.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: r.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: r.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: r.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                _ = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                p = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, s.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, o.g)(),
                        { screen: d, block: u, object: p, tab: g } = (0, c.j)(),
                        h = null == d ? void 0 : d.pageIdForFrom,
                        v = null == d ? void 0 : d.pageId,
                        { tabId: x, tabPos: f, isTabSelectedByDefault: A } = null != g ? g : {},
                        { blockId: k, blockType: C, blockPosX: b, blockPosY: T, objectsCount: S } = null != u ? u : {},
                        { objectType: y, objectId: L, objectPosX: N, objectPosY: j } = null != p ? p : {},
                        I = null == d ? void 0 : d.skeletonId;
                    return (0, a.useCallback)(
                        (e, a) => {
                            if (t && void 0 !== i && h)
                                if (_.some((e) => e === h)) {
                                    if (void 0 === C || void 0 === k || void 0 === y || void 0 === L) return;
                                    let e = m[h];
                                    if (!e) return;
                                    let a = {
                                        hash: i,
                                        pageId: e,
                                        tabId: x,
                                        tabPos: f,
                                        entityType: C,
                                        entityId: k,
                                        entityPosX: b,
                                        entityPosY: T,
                                        isTabSelectedByDefault: A,
                                        objectsCount: S,
                                        objectType: y,
                                        objectId: L,
                                        objectPosX: N,
                                        objectPosY: j,
                                        from: e,
                                        to: r.AppScreen.TrailerScreen,
                                    };
                                    if ((I && (a.skeletonId = I), Object.values(a).some((e) => void 0 === e))) return;
                                    (0, n.QS)(t, a);
                                } else {
                                    if (!v) return;
                                    let n = { hash: i, pageId: v, mainObjectType: e, mainObjectId: a, from: v, to: r.AppScreen.TrailerScreen };
                                    if (Object.values(n).some((e) => void 0 === e)) return;
                                    (0, l.Mu)(t, n);
                                }
                        },
                        [k, b, T, C, i, A, t, L, N, j, y, S, h, v, I, x, f],
                    );
                });
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => l });
            var a = i(88800);
            i(30282);
            var r = i(11006),
                n = i.n(r);
            let l = (e) => {
                let { children: t } = e;
                return (0, a.jsx)('footer', { className: n().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => r });
            var a = i(97956);
            let r = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: r, userRegion: n } = e;
                return 'ru' === n && t(a.z.WebNextFooterDisclaimer, 'on') ? i() : r();
            };
        },
        63512: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => l });
            var a = i(53548),
                r = i(94144),
                n = i(67174);
            let l = (e) => {
                var t;
                let { setDeeplink: i } = null != (t = (0, r.P)()) ? t : {};
                (0, a.useEffect)(() => {
                    if (e) {
                        let { href: t } = (0, n.u)('/artist/:artistId', { params: { artistId: e } });
                        null == i || i(t);
                    }
                    return () => {
                        null == i || i(null);
                    };
                }, [e, i]);
            };
        },
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => s });
            var a = i(4086),
                r = i(41928),
                n = i(44084);
            let l = new WeakMap(),
                s = () =>
                    ((e) => {
                        if (e instanceof n.r) return e;
                        let t = l.get(e);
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
                        return (l.set(e, i), i);
                    })((0, r.N)().get(a.Zf));
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => u });
            var a = i(88800),
                r = i(61013),
                n = i(84961),
                l = i(53548),
                s = i(5332),
                o = i(72288),
                c = i(63807);
            let d = (e) => {
                    let { element: t, scrollTop: i, isMobile: a } = e,
                        r = 0.6 * t.clientHeight;
                    return i + (a ? 60 : 76) >= t.offsetTop + r;
                },
                u = (0, n.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: n = '', headerElement: u, headerThreshold: m, shouldHideHeader: _ } = e,
                        [p, g] = (0, l.useState)(n),
                        [h, v] = (0, l.useState)(null),
                        [x, f] = (0, l.useState)(null),
                        [A, k] = (0, l.useState)(null),
                        [C, b] = (0, l.useState)(!1),
                        [T, S] = (0, l.useState)(!1),
                        [y, L] = (0, l.useState)(!1),
                        [N, j] = (0, l.useState)(!1),
                        {
                            settings: { isMobile: I },
                        } = (0, o.g)();
                    (0, l.useLayoutEffect)(() => {
                        g(n);
                    }, [n]);
                    let E = (0, l.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let a = (e) => {
                            (L(e > t),
                                _ && j(e > 30),
                                (null == h ? void 0 : h.current) && b(d({ element: null == h ? void 0 : h.current, scrollTop: e, isMobile: I })),
                                (null == x ? void 0 : x.current) && S(d({ element: null == x ? void 0 : x.current, scrollTop: e, isMobile: I })));
                        };
                        I ? a(window.scrollY) : i && a(i.scrollTop);
                    }, [m, u, I, _, h, x, i]);
                    (0, l.useEffect)(() => {
                        I ? 0 === window.scrollY && L(!1) : (i && 0 !== i.scrollTop) || L(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, I]);
                    let R = (0, l.useMemo)(() => (I ? { onScroll: (0, r.A)(E, 200) } : { onScroll: (0, r.A)(E, 200), elementRef: i }), [E, i, I]);
                    (0, s.L)(R);
                    let O = (0, l.useMemo)(
                        () => ({
                            title: p,
                            setTitle: g,
                            titleElement: h,
                            scrollElement: I ? null : i,
                            setTitleElement: v,
                            childElement: x,
                            setChildElement: f,
                            child: A,
                            setChild: k,
                            isScrolledChild: T,
                            isScrolledTitle: C,
                            isScrolling: y,
                            isHeaderHidden: N,
                        }),
                        [p, C, h, i, y, I, A, x, T, N],
                    );
                    return (0, a.jsx)(c.B.Provider, { value: O, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        72542: (e, t, i) => {
            'use strict';
            i.d(t, { Xn: () => n, cy: () => r, pE: () => a });
            let a = {
                    yandex: {
                        regions: ['RU', 'BY', 'KZ', 'UZ', 'KG'],
                        regionLangs: {
                            RU: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            BY: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            KZ: { langs: ['kk', 'en', 'ru', 'uz'], defaultLang: 'kk' },
                            UZ: { langs: ['uz', 'en', 'ru', 'kk'], defaultLang: 'uz' },
                            KG: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                        },
                        langs: ['ru', 'en', 'uz', 'kk'],
                        defaultLang: 'ru',
                    },
                    yango: {
                        regions: ['AE', 'BH', 'EG', 'IQ', 'JO', 'KW', 'OM', 'QA', 'SA'],
                        regionLangs: {
                            AE: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            BH: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            EG: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            IQ: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            JO: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            KW: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            OM: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            QA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            SA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                        },
                        langs: ['en', 'ar'],
                        defaultLang: 'en',
                    },
                },
                r = 'yandex',
                n = 'ru-RU';
        },
        73805: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => w });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                l = i(53548),
                s = i(50987),
                o = i(80822),
                c = i(17392),
                d = i(18755),
                u = i(19696),
                m = i(24792),
                _ = i(24767),
                p = i(42174),
                g = i(31006);
            let h = (e) => {
                let { className: t, variant: i = 'text', onClick: r, iconClassName: n, iconSize: o, size: d = 's', ariaLabel: m } = e,
                    { formatMessage: _ } = (0, s.A)(),
                    p = null != m ? m : _({ id: 'play-queue.delete-from-queue' }),
                    h = (0, l.useCallback)(
                        (e) => {
                            (null == r || r(), e.stopPropagation());
                        },
                        [r],
                    );
                return (0, a.jsx)(g.t, {
                    className: t,
                    withRipple: !1,
                    variant: i,
                    size: d,
                    radius: 'round',
                    'aria-label': p,
                    onClick: h,
                    icon: (0, a.jsx)(u.t, { size: o, className: n, variant: 'bucket' }),
                    'data-test-id': c.OA.track.REMOVE_BUTTON,
                });
            };
            var v = i(5407),
                x = i(57934),
                f = i(55693),
                A = i(72288),
                k = i(49738),
                C = i(56446),
                b = i(64546),
                T = i(29831),
                S = i(30123),
                y = i(54965),
                L = i(11534),
                N = i(82092),
                j = i.n(N),
                I = i(79262),
                E = i(41867),
                R = i.n(E);
            let O = (0, n.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: i } = (0, s.A)();
                    return t.isDownloaded
                        ? (0, a.jsx)(u.t, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': i({ id: 'offline.track-downloaded' }),
                              'data-test-id': c.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, a.jsx)(I.A, { value: t.downloadingProgress, size: 16, className: R().downloadingProgress, progressBarClassName: R().progress })
                          : null;
                }),
                w = (0, n.PA)((e) => {
                    var t;
                    let {
                            className: i,
                            track: n,
                            withLightning: g,
                            ignoreDislikedStyles: N,
                            onLikeClick: I,
                            onContextMenuLike: E,
                            onContextMenuDislike: R,
                            utmLink: w,
                            withSecondaryColor: P,
                            handleRemove: M,
                            withTrailer: D = !0,
                            likeIconSize: B = 'xxs',
                            removeButtonAriaLabel: U,
                            hideControls: W,
                        } = e,
                        { user: F, trailer: z } = (0, A.g)(),
                        { formatMessage: Y } = (0, s.A)(),
                        { sendLikeSearchFeedback: K } = (0, f.z)(),
                        [H, G] = (0, l.useState)(!1),
                        [$, V] = (0, l.useState)(!1),
                        X = (0, v.P)(),
                        J = (0, p.K)(n),
                        {
                            duration: Z,
                            lightning: q,
                            ugc: Q,
                        } = ((e, t, i) => {
                            var a;
                            let { withLightning: r, isUGC: n } = t,
                                l = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / S.k7);
                                              return (0, y.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== l ? { text: l, ariaLabel: (0, T.j)(Math.round((null != (a = e.durationMs) ? a : 0) / 1e3), i) } : null,
                                lightning: r ? { label: i({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: n ? { label: i({ id: 'ugc.track-description' }) } : null,
                            };
                        })(n, { withLightning: g, isUGC: n.isUGC }, Y),
                        ee = (0, x.F)(),
                        et = F.hasPlus,
                        ei = !n.isRemoved && n.isAvailableForInteraction && !W,
                        ea = (0, d.c)(async () => {
                            (H || n.isLiked || (G(!0), null == K || K()), await J(), null == I || I(n.isLiked));
                        }),
                        er = (0, d.c)((e) => {
                            e.stopPropagation();
                        }),
                        en = (0, d.c)((e) => {
                            if ((e.stopPropagation(), X())) return void e.preventDefault();
                            (z.openTrackTrailer(n.id), ee(o.DomainObjectType.Track, n.id));
                        }),
                        el = (0, l.useMemo)(() => {
                            if (ei)
                                return (0, a.jsx)('div', {
                                    onClick: er,
                                    children: (0, a.jsx)(L._, {
                                        track: n,
                                        open: $,
                                        onOpenChange: V,
                                        placement: 'bottom',
                                        icon: (0, a.jsx)(u.t, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: w,
                                        className: (0, r.$)(j().contextMenu, { [j().contextMenu_visible]: $ }),
                                        handleRemove: M,
                                        withTrailer: D,
                                        onLikeAccepted: E,
                                        onDislikeAccepted: R,
                                        'data-test-id': c.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [er, M, $, ei, D, n, w, E, R]);
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(j().root, j().controls, i, {
                            [j().controls_dislikedControls]: n.isDisliked,
                            [j().controls_dislikedColors]: n.isDisliked && !N,
                            [j().controls_disabled]: !n.isAvailableForInteraction,
                            [j().root_withSecondaryColor]: P,
                        }),
                        children: [
                            q && (0, a.jsx)(u.t, { 'aria-label': q.label, size: 'xxs', className: j().lightning, variant: 'lightning' }),
                            Q &&
                                (0, a.jsxs)(m.m, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, a.jsx)(u.t, {
                                            'aria-label': Q.label,
                                            size: 'xxs',
                                            className: j().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': c.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, a.jsx)(m.Z, { children: Q.label }),
                                    ],
                                }),
                            et && (0, a.jsx)('div', { className: (0, r.$)(j().item, j().downloadIcon), children: (0, a.jsx)(O, { track: n }) }),
                            M && !W && (0, a.jsx)(h, { size: 'xs', iconSize: 'xxs', className: (0, r.$)(j().item, j().removeButton), onClick: M, ariaLabel: U }),
                            ei &&
                                (0, a.jsx)(b.WithOffline, {
                                    fallback: (0, a.jsx)(k.c, {
                                        size: 'xs',
                                        iconSize: B,
                                        className: (0, r.$)(j().item, j().likeIcon),
                                        isLiked: n.isLiked,
                                        onClick: ea,
                                        disabled: !F.isAuthorized,
                                    }),
                                }),
                            (null == (t = n.trailer) ? void 0 : t.isAvailable) &&
                                n.isAvailableForInteraction &&
                                (0, a.jsx)(b.WithOffline, {
                                    fallback: (0, a.jsx)(C.k, {
                                        className: (0, r.$)(j().item, j().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: en,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, a.jsxs)('div', {
                                className: (0, r.$)(j().item, j().contextMenuWrapper),
                                children: [
                                    null !== Z &&
                                        (0, a.jsx)(_.t, {
                                            variant: 'span',
                                            className: (0, r.$)(j().duration, { [j().duration_hidden]: $ && ei }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': Z.ariaLabel,
                                            role: 'text',
                                            'data-test-id': c.Kq.track.TRACK_DURATION,
                                            children: (0, a.jsx)('span', { 'aria-hidden': 'true', children: Z.text }),
                                        }),
                                    el,
                                ],
                            }),
                        ],
                    });
                });
        },
        77863: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => a });
            var a = (function (e) {
                return ((e.APP = 'app'), (e.SUMMARY_LARGE_IMAGE = 'summary_large_image'), e);
            })({});
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => h });
            var a = i(88800),
                r = i(65724),
                n = i(61013),
                l = i(53548);
            let s = (e) => {
                    let { style: t, forwardRef: i, context: r, ...n } = e,
                        l = (null == r ? void 0 : r.listAriaLabel) || void 0,
                        s = (null == r ? void 0 : r.listRole) || 'region';
                    return (0, a.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: s, 'aria-label': l, style: { ...t }, ref: i, ...n });
                },
                o = (0, l.forwardRef)((e, t) => (0, a.jsx)(s, { forwardRef: t, ...e }));
            var c = i(16434),
                d = i.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: i, withFooter: n, withHeader: l, withForceScroll: s, ...o } = e;
                    return (0, a.jsx)('div', {
                        className: (0, r.$)(d().scroller, { [d().scroller_withFooter]: n, [d().scroller_withHeader]: l, [d().scroller_withForceScroll]: s }),
                        style: { ...t },
                        ref: i,
                        ...o,
                        tabIndex: -1,
                    });
                },
                m = (0, l.forwardRef)((e, t) => (0, a.jsx)(u, { forwardRef: t, ...e }));
            var _ = i(11689),
                p = i(75151);
            let g = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: r,
                            debounceDurationInMs: n = 100,
                            totalCount: s = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [m, g] = (0, l.useState)(null),
                        h = (0, l.useMemo)(
                            () =>
                                (0, _.A)((e) => {
                                    if ((null == r || r(e), o.length > 0 && g(e), t && i)) {
                                        let a = Math.floor(e.endIndex / t) + 1,
                                            r = Math.floor(e.startIndex / t);
                                        for (let e = r; e < a; e++) i(e);
                                    }
                                }, n),
                            [n, r, t, i, o],
                        );
                    (0, l.useEffect)(() => {
                        o.length > 0 && m && h(m);
                    }, o);
                    let v = (0, l.useMemo)(() => {
                        if (c)
                            return (0, _.A)((e) => {
                                c(e);
                            }, n);
                    }, [c, n]);
                    return (0, a.jsx)(p.sN, { ref: d, rangeChanged: h, totalCount: s, endReached: v, ...u });
                },
                h = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: s,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: _,
                            listClassName: p,
                            overscan: h = 700,
                            pageSize: v = 20,
                            totalCount: x,
                            totalRequests: f,
                            debounceDurationInMs: A,
                            initialItemCount: k,
                            minInitialItemCount: C = 20,
                            handleRef: b,
                            alwaysShowScrollbar: T = !1,
                            testId: S,
                            isMobileLayout: y = !1,
                            shouldTriggerRangeChangedOn: L,
                            ...N
                        } = e,
                        [j, I] = (0, l.useState)(!1),
                        E = (0, l.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    I(e);
                                }, 100),
                            [],
                        ),
                        R = (0, l.useMemo)(() => {
                            var e, t;
                            return y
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
                        }, [i, f, y]),
                        O = k ? Math.min(k, C) : void 0;
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(d().root, { [d().root_scrolling]: j || T, [d().root_notScrolling]: !j && !T }, t),
                        'data-test-id': S,
                        children: [
                            y && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, a.jsx)(g, {
                                overscan: h,
                                components: R,
                                listClassName: p,
                                itemClassName: u,
                                isScrolling: E,
                                itemContent: _,
                                scrollerRef: b,
                                totalCount: x,
                                pageSize: v,
                                onPageHandler: s,
                                onRangeHandler: c,
                                debounceDurationInMs: A,
                                initialItemCount: O,
                                shouldTriggerRangeChangedOn: L,
                                ...N,
                            }),
                            y && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        81685: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => r });
            var a = i(29201);
            let r = (e) => {
                var t, i;
                return e
                    ? {
                          id: Number(e.id),
                          decomposed:
                              (null == (t = e.decomposed)
                                  ? void 0
                                  : t.map((e) => {
                                        var t;
                                        return {
                                            id: e.id,
                                            name: e.name,
                                            various: e.various || !1,
                                            composer: e.isComposer || !1,
                                            item: e.separator,
                                            available: null == (t = e.isAvailable) || t,
                                            disclaimers: (0, a.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '' },
                          various: e.various || !1,
                          contentRestrictions: { available: null == (i = e.isAvailable) || i, disclaimers: (0, a.H)(e.disclaimers) },
                      }
                    : { id: 0, name: '', various: !1, decomposed: [], contentRestrictions: { available: !1, disclaimers: [] } };
            };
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
        83418: (e, t, i) => {
            'use strict';
            function a(e) {
                let { host: t, url: i } = e;
                return i || (t ? 'https://'.concat(t, '/meta/home.jpg') : '');
            }
            i.d(t, { v: () => a });
        },
        83602: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => u });
            var a = i(9519),
                r = i(72542),
                n = i(21424),
                l = i(4653);
            let s = (e) => l.U.parseAcceptLanguage(null != e ? e : void 0);
            var o = i(53470);
            let c = (e) => {
                var t;
                return null != (t = { ru: o.$.RU, en: o.$.EN, uz: o.$.UZ, kk: o.$.KK }[e]) ? t : o.$.RU;
            };
            var d = i(95330);
            class u {
                static getDefaultLocale() {
                    return new Intl.Locale(r.Xn);
                }
                getLocale() {
                    let e;
                    try {
                        e = new Intl.Locale(this.serverDetectedLocale).region;
                    } catch (t) {
                        e = u.getDefaultLocale().region;
                    }
                    return new Intl.Locale(this.language, { region: e });
                }
                getDefaultLanguage() {
                    return c((0, n.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return c((0, n.k)(this.config, this.language));
                }
                setLanguage(e) {
                    var t, i, a;
                    let r = (0, n.k)(this.config, e);
                    r !== (null == (t = this.storage) ? void 0 : t.get()) &&
                        (null == (i = this.storage) || i.set(r), null == (a = this.changeLanguageHandler) || a.onChangeLanguage(r));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((e) => c((0, n.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, n.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, d.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: i, changeLanguageHandler: o, logger: c }) {
                    let d;
                    if (
                        ((0, a._)(this, 'language', void 0),
                        (0, a._)(this, 'storage', void 0),
                        (0, a._)(this, 'dictionary', void 0),
                        (0, a._)(this, 'config', void 0),
                        (0, a._)(this, 'logger', void 0),
                        (0, a._)(this, 'changeLanguageHandler', void 0),
                        (0, a._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = i),
                        (this.logger = c),
                        (this.changeLanguageHandler = o),
                        (this.serverDetectedLocale = e),
                        (this.config = r.pE[r.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var u;
                            let e;
                            d = ((e = this.config), new l.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (u = this.storage) ? void 0 : u.get()) || void 0,
                                acceptLangs: s(navigator.languages.join()),
                            });
                        }
                    } else [d] = s(e) || [];
                    this.language = (0, n.k)(this.config, d);
                }
            }
        },
        85967: (e) => {
            e.exports = {
                root: 'ArtistTracksPage_root__ad3rI',
                footer: 'ArtistTracksPage_footer__KN2i_',
                scrollContainer: 'ArtistTracksPage_scrollContainer__9iO2g',
                important: 'ArtistTracksPage_important__iulth',
                content: 'ArtistTracksPage_content__6LJJd',
                shimmerItem: 'ArtistTracksPage_shimmerItem__136_r',
            };
        },
        86179: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => et }));
            var a = i(88800),
                r = i(58390),
                n = i(65724),
                l = i(84961),
                s = i(53548),
                o = i(50987),
                c = i(74648),
                d = i(80822),
                u = i(94394),
                m = i(37848),
                _ = i(31266),
                p = i(17392),
                g = i(18593),
                h = i(18755),
                v = i(97674),
                x = i(14847),
                f = i(69630),
                A = i(10829),
                k = i(91959),
                C = i(64284),
                b = i(98427),
                T = i(84384),
                S = i(46422),
                y = i(44230),
                L = i(37670),
                N = i(6668),
                j = i(72288),
                I = i(98644),
                E = i(19998),
                R = i(98904),
                O = i(60266),
                w = i(93317),
                P = i(93015),
                M = i(79418),
                D = i(81685),
                B = i(30144),
                U = i(324),
                W = i(53073),
                F = i(83418),
                z = i(46511),
                Y = i(57297),
                K = i(2218),
                H = i(77863),
                G = i(45383),
                $ = i(98774);
            async function V(e, t) {
                var i, a, r;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let n = await (0, z.W)(t.locale),
                    l = n({ id: 'metadata.artist-tracks-title' }, { artistName: e.artist.name }),
                    s = n({ id: 'metadata.artist-tracks-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, $.G)(e.artist),
                    title: l,
                    description: s,
                    openGraph: (0, Y.i)({
                        ogTitle: l,
                        ogDescription: s,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, F.v)({ host: t.host }),
                        siteName: n({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, K.H)({ cardType: H.W.SUMMARY_LARGE_IMAGE, title: l, description: s }),
                    facebook: (0, W.k)(),
                    appLinks: (0, U.X)({
                        additional: { ...t, url: null != (a = t.url) ? a : '', fullUrl: null != (r = t.fullUrl) ? r : '', host: t.host },
                        appName: n({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, G.S)('/artist/:artistId/tracks', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            var X = i(27342),
                J = i(63512),
                Z = i(85967),
                q = i.n(Z);
            let Q = (0, l.PA)((e) => {
                var t, i, l, U, W, F, z, Y;
                let { artistId: K, preloadedArtist: H } = e,
                    {
                        artist: G,
                        sonataState: $,
                        settings: { isMobile: Z },
                    } = (0, j.g)(),
                    { formatMessage: Q } = (0, o.A)(),
                    { from: ee, utmLink: et } = (0, T.f)({ pageId: b.b.ARTIST_TRACKS, pageEntityId: K, contextType: g.K.Artist, contextId: K }),
                    { contentScrollRef: ei, setContentScrollRef: ea } = (0, y.g)(),
                    er = (0, S.W)(),
                    en = (0, N.w)(),
                    el = (0, k.S)({ artist: null == (t = G.meta) ? void 0 : t.artist, shouldHistoryBack: !0 });
                ((0, J.G)(K),
                    (0, s.useEffect)(() => {
                        var e;
                        (null == (e = G.meta) ? void 0 : e.artist.isUnsafeLegal) && el();
                    }, [null == (i = G.meta) ? void 0 : i.artist.isUnsafeLegal, el]),
                    (0, X._)(G, K),
                    (0, s.useEffect)(
                        () => () => {
                            G.fullTracksListSubpage.reset();
                        },
                        [G],
                    ),
                    G.fullTracksListSubpage.isNotFound && (0, r.notFound)(),
                    (0, L.J)(G.fullTracksListSubpage.isResolved));
                let es = (0, s.useMemo)(() => ({ Footer: () => (0, a.jsx)(O.A, { children: (0, a.jsx)(R.w, { className: q().footer }) }) }), []),
                    eo = (0, h.c)((e) => {
                        let t = [];
                        for (let a = e.startIndex; a <= e.endIndex; a++) {
                            var i;
                            let e = null == (i = G.fullTracksListSubpage.ids) ? void 0 : i[a];
                            !G.fullTracksListSubpage.getTrackByIndex(a) && e && t.push(e);
                        }
                        t.length && G.fullTracksListSubpage.getTracks({ trackIds: t });
                    }),
                    ec = [];
                return (G.fullTracksListSubpage.isNeededToLoad && ec.push(G.fullTracksListSubpage.getTracksIds({ artistId: K })),
                G.infoLoadingState.isNeededToLoad && ec.push(G.getInfo({ artistId: K, preloadedArtist: H })),
                ((e) => {
                    var t;
                    let { fullscreenVideoPlayer: i } = (0, j.g)(),
                        a = null == e || null == (t = e.meta) ? void 0 : t.artist,
                        r = null == e ? void 0 : e.infoLoadingState.isLoading,
                        n = null == e ? void 0 : e.infoLoadingState.isRejected,
                        l = (0, s.useCallback)((e) => (n ? {} : a && !r ? V({ artist: (0, D.E)(a) }, e) : void 0), [a, r, n]);
                    (0, B.C)(i.modal.isOpened ? null : l);
                })(G),
                ec.length && (0, s.use)(Promise.allSettled(ec)),
                G.fullTracksListSubpage.isRejected && !G.fullTracksListSubpage.isNotFound)
                    ? (0, a.jsx)(x.SomethingWentWrong, {})
                    : (null == (l = G.meta) ? void 0 : l.artist.isLegalRejected)
                      ? (0, a.jsx)(E.M, { data: G.meta.artist.resolvedModalData })
                      : (0, a.jsx)(m.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: d.AppScreen.ArtistScreen,
                            pageIdForFrom: b.b.ARTIST_TRACKS,
                            mainObjectId: K,
                            mainObjectType: d.DomainObjectType.Artist,
                            children: (0, a.jsx)(f.h, {
                                scrollElement: ei,
                                outerTitle: Q({ id: 'page.artist-tracks-header' }, { artistName: G.commonSubPage.artistName }),
                                children: (0, a.jsxs)('div', {
                                    className: q().root,
                                    'data-test-id': p.Xk.artist.ARTIST_TRACKS_PAGE,
                                    children: [
                                        (0, a.jsx)(w.Y, {
                                            variant: w.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: er.canBack,
                                            children: (0, a.jsx)(v.t, {
                                                variant: 'h1',
                                                weight: 'bold',
                                                size: 'xl',
                                                lineClamp: 1,
                                                children: (0, a.jsx)(c.A, {
                                                    id: 'page.artist-tracks-header',
                                                    values: { artistName: null == (U = G.meta) ? void 0 : U.artist.name },
                                                }),
                                            }),
                                        }),
                                        (0, a.jsx)(_.F, {
                                            blockId: C.U.TRACK_LIST,
                                            blockType: C.U.TRACK_LIST,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: null != (z = null == (W = G.fullTracksListSubpage.ids) ? void 0 : W.length) ? z : 0,
                                            children: (0, a.jsx)(M.$, {
                                                className: (0, n.$)(q().scrollContainer, q().important),
                                                customComponents: es,
                                                itemContentCallback: (e) => {
                                                    let t = G.fullTracksListSubpage.getTrackByIndex(e),
                                                        i = Q({ id: 'loading-messages.entity-is-loading' }, { entityName: Q({ id: 'search-filters.track' }) });
                                                    return t
                                                        ? (0, a.jsx)(
                                                              u.B,
                                                              {
                                                                  objectType: d.DomainObjectType.Track,
                                                                  objectId: t.id,
                                                                  objectPosX: 1,
                                                                  objectPosY: e + 1,
                                                                  children: (0, a.jsx)(A.K, {
                                                                      track: t,
                                                                      playContextParams: en(e, {
                                                                          contextData: { type: g.K.Artist, meta: { id: Number(K) }, from: ee, utmLink: et },
                                                                          queueParams: { index: e, entityId: t.id },
                                                                          loadContextMeta: !0,
                                                                          entitiesData: $.unloadedEntitiesDataFromModels,
                                                                      }),
                                                                  }),
                                                              },
                                                              t.id,
                                                          )
                                                        : (0, a.jsx)(P.D, { isActive: !0, 'aria-label': i, variant: I.X.PLAYLIST, className: q().shimmerItem });
                                                },
                                                totalCount: null != (Y = null == (F = G.fullTracksListSubpage.ids) ? void 0 : F.length) ? Y : 0,
                                                onGetDataByRange: eo,
                                                pageSize: 20,
                                                listClassName: q().content,
                                                itemClassName: q().item,
                                                totalRequests: G.fullTracksListSubpage.tracks.size,
                                                handleRef: ea,
                                                context: { listAriaLabel: Q({ id: 'entity-names.artist-tracks-list' }) },
                                                isMobileLayout: Z,
                                                useWindowScroll: Z,
                                            }),
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
            var ee = i(21438);
            let et = () => {
                let e = (0, r.useSearchParams)().get('artistId');
                return ((e && (0, ee.L)(e)) || (0, r.notFound)(), (0, a.jsx)(Q, { artistId: e }));
            };
        },
        87762: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => n });
            var a = i(53548),
                r = i(52150);
            function n() {
                return (0, a.useContext)(r.H);
            }
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => g });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                l = i(53548),
                s = i(50987),
                o = i(17392),
                c = i(19696),
                d = i(62837),
                u = i(72288),
                m = i(94398),
                _ = i(17332),
                p = i.n(_);
            let g = (0, n.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: n, containerClassName: _, variant: g,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: h = 'xxxs',
                    ...v
                } = e,
                    { formatMessage: x } = (0, s.A)(),
                    {
                        settings: { isMobile: f },
                    } = (0, u.g)(),
                    [A, k] = (0, l.useState)(null);
                (0, l.useEffect)(() => {
                    i && i().then(k);
                }, [i, n]);
                let {
                    iconVariant: C,
                    descriptionText: b,
                    isTooltipEnabled: T,
                    ariaLabel: S,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: a, isMobile: r } = e,
                        n = (null == a ? void 0 : a.join('\n')) || '';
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
                        descriptionText: n,
                        isTooltipEnabled: !!(null == a ? void 0 : a.length) && !r,
                        ariaLabel: n.length > 0 ? n : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: g, descriptionTexts: A, isMobile: f }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = g === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${h})`, height: `var(--ym-icon-size-${h})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, a.jsx)(m.k, {
                    description: b,
                    placement: 'bottom-start',
                    enabled: T,
                    children: (0, a.jsx)('span', {
                        className: _,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, a.jsxs)('svg', {
                                      className: (0, r.$)(p().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': S,
                                      style: iconStyle,
                                      ...v,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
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
                                : (0, a.jsx)(c.t, {
                                      className: (0, r.$)(p().explicitMark, t),
                                      'aria-label': S,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : C,
                                      size: resolvedIcon ? resolvedIcon.size : h,
                                      style: iconStyle,
                                      ...v,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        91241: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => a });
            let a = 'ru';
        },
        91959: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => r });
            var a = i(58217);
            let r = (e) => {
                let { artist: t, callback: i, shouldHistoryBack: r } = e;
                return (0, a.l)({ entity: t, callback: i, modalBehavior: void 0 === r ? void 0 : { shouldHistoryBack: r }, preventDefaultWhenSafe: !0 });
            };
        },
        92966: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => g });
            var a = i(88800),
                r = i(50987),
                n = i(18755),
                l = i(87762),
                s = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(96706),
                m = i(53548),
                _ = i(19388),
                p = i(96295);
            let g = (e) => {
                let {
                        user: t,
                        paywall: i,
                        albumCPA: { isPlusCPAEnabled: g },
                    } = (0, c.g)(),
                    { formatMessage: h } = (0, r.A)(),
                    { notify: v } = (0, o.l)(),
                    x = (() => {
                        let { notify: e } = (0, o.l)(),
                            { fullscreenPlayer: t } = (0, c.g)(),
                            [i, l] = (0, m.useState)(!1),
                            { formatMessage: g } = (0, r.A)();
                        return (0, n.c)(async (r) => {
                            let { album: n, withLink: o = !0, withNotification: c = !0 } = r;
                            if (i) return;
                            let m = { ...(0, u.HO)(n), url: n.url, isLiked: !n.isLiked };
                            l(!0);
                            let h = await n.toggleLike();
                            if ((l(!1), !c)) return;
                            let v = t.isOpened;
                            h === _.f.OK
                                ? e((0, a.jsx)(p.T, { withLink: o, album: m }), { containerId: v ? s.u.FULLSCREEN_INFO : s.u.INFO })
                                : e((0, a.jsx)(d.h, { error: g({ id: 'error-messages.error-during-action' }) }), { containerId: v ? s.u.FULLSCREEN_ERROR : s.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: f } = (0, l.T)();
                return (0, n.c)(async () => {
                    if (e)
                        return g({ pageAlbumId: f, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void i.openModal()
                            : t.isAuthorized
                              ? x({ album: e })
                              : void v((0, a.jsx)(d.h, { error: h({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: s.u.ERROR });
                });
            };
        },
        93015: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => g });
            var a = i(88800),
                r = i(98644),
                n = i(65724),
                l = i(53548),
                s = i(50987),
                o = i(1952),
                c = i(13797),
                d = i.n(c);
            let u = (e) => {
                let { isActive: t, className: i } = e,
                    { formatMessage: r } = (0, s.A)(),
                    c = (0, l.useMemo)(() => r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.track' }) }), [r]);
                return (0, a.jsxs)('div', {
                    'aria-label': c,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, n.$)(d().root, i),
                    children: [
                        (0, a.jsxs)('div', {
                            className: d().infoContainer,
                            children: [
                                (0, a.jsx)('div', { className: d().coverContainer, children: (0, a.jsx)(o.W, { isActive: t, className: d().cover, radius: 'round' }) }),
                                (0, a.jsx)('div', { className: d().textContainer, children: (0, a.jsx)(o.W, { isActive: t, className: d().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, a.jsx)(o.W, { isActive: t, className: d().action, radius: 'l' }),
                    ],
                });
            };
            var m = i(26835),
                _ = i.n(m);
            let p = (e) => {
                    let { isActive: t, className: i } = e,
                        { formatMessage: r } = (0, s.A)(),
                        c = (0, l.useMemo)(() => r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.track' }) }), [r]);
                    return (0, a.jsxs)('div', {
                        'aria-label': c,
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        className: (0, n.$)(_().root, i),
                        children: [
                            (0, a.jsxs)('div', {
                                className: _().infoContainer,
                                children: [
                                    (0, a.jsx)(o.W, { isActive: t, className: _().cover, radius: 's' }),
                                    (0, a.jsx)('div', { className: _().textContainer, children: (0, a.jsx)(o.W, { isActive: t, className: _().title, radius: 'l' }) }),
                                ],
                            }),
                            (0, a.jsx)(o.W, { isActive: t, className: _().action, radius: 'l' }),
                        ],
                    });
                },
                g = (e) => {
                    let { isActive: t, variant: i, className: n } = e;
                    switch (i) {
                        case r.X.PLAYLIST:
                            return (0, a.jsx)(p, { isActive: t, className: n });
                        case r.X.ALBUM:
                            return (0, a.jsx)(u, { isActive: t, className: n });
                    }
                };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => r, P: () => n });
            var a = i(53548);
            let r = (0, a.createContext)(null),
                n = () => (0, a.useContext)(r);
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => d });
            var a = i(88800),
                r = i(17392),
                n = i(24792),
                l = i(24767),
                s = i(37438),
                o = i.n(s);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: i, title: s, placement: d = 'top', children: u } = e;
                    return (0, a.jsxs)(n.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, a.jsx)(n.Z, {
                                className: o().root,
                                'data-test-id': r.S7.TOOLTIP_WITH_TITLE,
                                children: (0, a.jsxs)('div', {
                                    className: o().text,
                                    children: [
                                        s && (0, a.jsx)(l.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: s }),
                                        (0, a.jsx)(l.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: o().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        95330: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => c, X: () => o });
            var a = i(39499),
                r = i(72542);
            let n = async (e) => e.then((e) => e.default),
                l = r.pE[r.cy],
                s = l.langs.reduce((e, t) => (e.set(t, async () => n(i(3017)('./'.concat(t, '.json')))), e), new Map()),
                o = l.langs.reduce((e, t) => (e.set(t, async () => n(i(46646)('./'.concat(t, '.json')))), e), new Map()),
                c = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s,
                        i = t.get(e),
                        r = t.get('ru');
                    if (i) return i();
                    if (r) return r();
                    throw new a.t('No translations for '.concat(e, ' or ru languages'));
                };
        },
        95993: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => o });
            var a = i(53548),
                r = i(18755),
                n = i(58217),
                l = i(72288),
                s = i(85587);
            let o = (e) => {
                let { track: t, callback: i, disclaimerRejectHandler: o, trackModal: c, isCurrent: d = !1 } = e,
                    {
                        disclaimerModalState: u,
                        modals: { disclaimerModal: m },
                    } = (0, l.g)(),
                    _ = (0, n.l)({ entity: c && !c.isOpened ? null : t, entityType: s.n.TRACK, callback: i, onReject: o, preventDefaultWhenSafe: !1 }),
                    p = (0, r.c)(() => (null == c ? void 0 : c.onClose())),
                    g = m.isOpened && u.type === s.Z.REJECT && u.entityType === s.n.TRACK && u.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, a.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && (null == t ? void 0 : t.isLegalRejected) && g && p();
                    }, [null == c ? void 0 : c.isOpened, null == t ? void 0 : t.isLegalRejected, g, p]),
                    (0, a.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && _();
                    }, [_, null == c ? void 0 : c.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    (0, r.c)((e) => {
                        if (t && !t.isLegalRejected && t.isRestrictedByContentSettings && !d) {
                            (null == e || e.preventDefault(), u.setContentRestriction(t.restrictedContentMark), m.open());
                            return;
                        }
                        _(e);
                    })
                );
            };
        },
        96295: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => s });
            var a = i(88800),
                r = i(84961),
                n = i(42729),
                l = i(5048);
            let s = (0, r.PA)((e) => {
                let { album: t, closeToast: i, withLink: r } = e,
                    s = (0, l.b)(t.type);
                return (0, a.jsx)(n.O, {
                    closeToast: i,
                    entityVariant: s,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: r,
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
        97434: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => s });
            var a = i(18755),
                r = i(46422),
                n = i(4370),
                l = i(85587);
            let s = (e, t) => {
                let i = (0, r.W)();
                return (0, a.c)(() => {
                    var a;
                    (null == t || t(),
                        (null == e ? void 0 : e.type) === l.Z.UNSAFE && e.shouldHistoryBack && (i.canBack ? i.back() : i.replaceState({ href: n.Z.main.href })),
                        null == e || null == (a = e.onDisclaimerRejectHandler) || a.call(e));
                });
            };
        },
        98774: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => n });
            var a = i(51724),
                r = i(20775);
            let n = (e) => {
                let { available: t, disclaimers: i } = (0, a.f)(e);
                return (0, r.x)(t, i) ? { index: !1, follow: !0 } : void 0;
            };
        },
        98904: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => S });
            var a = i(88800),
                r = i(65724),
                n = i(84961),
                l = i(50987),
                s = i(30282),
                o = i(94144),
                c = i(51072),
                d = i(3150);
            let u = (e) => {
                let { formatMessage: t, language: i, tld: a, year: r } = e;
                return {
                    year: r,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, a, i) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, a, i) },
                };
            };
            var m = i(62293),
                _ = i(99839);
            let p = (e) => e(new Date(), (0, _.m)());
            var g = i(51611),
                h = i(72288),
                v = i(11006),
                x = i.n(v),
                f = i(17392),
                A = i(24767),
                k = i(91292);
            let C = (e) => {
                    let { className: t, data: i } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(x().copyrights, t),
                        'data-test-id': f.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, a.jsxs)(A.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: x().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, a.jsx)(k.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, r.$)(x().copyrightLink, x().yandexMusicLink),
                                        'data-test-id': f.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, a.jsx)(A.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, a.jsx)(k.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: x().copyrightLink,
                                'data-test-id': f.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                b = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, a.jsxs)('div', {
                        className: x().links,
                        children: [
                            (0, a.jsx)('ol', {
                                className: x().list,
                                'data-test-id': f.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: r } = e;
                                    return (0, a.jsx)(
                                        'li',
                                        {
                                            className: x().item,
                                            children: (0, a.jsx)(k.N, { target: '_blank', href: r, className: x().link, 'data-test-id': f.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, a.jsx)(A.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: x().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': f.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                T = (e) => {
                    let { className: t, data: i } = e;
                    return (0, a.jsxs)('footer', {
                        className: (0, r.$)(x().root, x().important, t),
                        'data-test-id': f.S7.FOOTER,
                        children: [(0, a.jsx)(b, { links: i.links, disclaimer: i.disclaimer }), (0, a.jsx)(C, { data: i.copyrights })],
                    });
                };
            (0, n.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, h.g)(),
                    { formatDate: r, formatMessage: n } = (0, l.A)(),
                    { language: s } = (0, g.h)(),
                    o = u({ formatMessage: n, language: s, tld: i.tld, year: p(r) });
                return (0, a.jsx)(C, { className: t, data: o });
            });
            let S = (0, n.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: n, location: _, user: v } = (0, h.g)(),
                    { formatDate: f, formatMessage: A } = (0, l.A)(),
                    { isEnabled: k } = null != (t = (0, o.P)()) ? t : {},
                    { language: C } = (0, g.h)(),
                    b = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: a, language: r, tld: n, userRegion: l, year: s } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: a, language: r, userRegion: n } = e,
                                    l = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, a, r) },
                                    s = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, a, r) },
                                    o = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, a, r) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, a, r),
                                    },
                                    m = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, a, r) },
                                    _ = [l, o, u];
                                return (i && 'ru' === n && _.push(s), _.push(m), _);
                            })({ formatMessage: i, isWebApplication: a, language: r, tld: n, userRegion: l }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: l,
                            }),
                            copyrights: u({ formatMessage: i, language: r, tld: n, year: s }),
                        };
                    })({
                        checkExperiment: (e, t) => n.checkExperiment(e, t),
                        formatMessage: A,
                        isWebApplication: s.$3,
                        tld: _.tld,
                        language: C,
                        userRegion: v.account.data.userSessionRegionIso,
                        year: p(f),
                    });
                return (0, a.jsx)(T, { className: (0, r.$)({ [x().root_withOffsetForDeeplink]: k }, i), data: b });
            });
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => a });
            let a = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 5926, 3776, 3089, 3418, 692, 1191, 4119, 9326, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 1924, 9306, 2837, 5925, 5200,
                1424, 3317, 5847, 2591, 467, 763, 2670, 7358,
            ],
            () => e((e.s = 11373)),
        ),
            (_N_E = e.O()));
    },
]);

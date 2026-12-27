(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [621],
    {
        1344: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => a });
            let s = [
                    { queryKey: 'utm_campaign', resultKey: 'utmCampaign' },
                    { queryKey: 'utm_medium', resultKey: 'utmMedium' },
                    { queryKey: 'utm_source', resultKey: 'utmSource' },
                    { queryKey: 'utm_term', resultKey: 'utmTerm' },
                    { queryKey: 'yclid', resultKey: 'yclid' },
                ],
                a = (e) =>
                    s.reduce((t, i) => {
                        let { queryKey: s, resultKey: a } = i;
                        return ('string' == typeof e[s] && (t[a] = e[s]), t);
                    }, {});
        },
        8299: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => r });
            var s = i(18755),
                a = i(58217),
                l = i(72288);
            let r = (e) => {
                let { clip: t, callback: i } = e,
                    {
                        disclaimerModalState: r,
                        modals: { disclaimerModal: n },
                    } = (0, l.g)(),
                    o = (0, a.l)({ entity: t, callback: i, modalBehavior: { closeOnOutside: !1, closeOnEscape: !1 }, preventDefaultWhenSafe: !0 });
                return (0, s.c)((e) => {
                    if ((null == t ? void 0 : t.isAvailable) && t.isRestrictedByContentSettings) {
                        (null == e || e.preventDefault(), r.setContentRestriction(t.restrictedContentMark), n.open());
                        return;
                    }
                    o(e);
                });
            };
        },
        9512: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => r });
            var s = i(11689),
                a = i(53548),
                l = i(18755);
            let r = () => {
                let e = (0, a.useRef)(null),
                    t = (0, l.c)(() => {
                        e.current && ((e.current.currentTime = 0), e.current.play());
                    }),
                    i = (0, a.useMemo)(() => (0, s.A)(t, 500), [t]),
                    r = (0, l.c)(() => {
                        var t;
                        (i.cancel(), null == (t = e.current) || t.pause());
                    });
                return {
                    videoRef: (0, l.c)((t) => {
                        (t || r(), (e.current = t));
                    }),
                    handleMouseEnter: i,
                    handleMouseLeave: r,
                };
            };
        },
        9630: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => a, e: () => l });
            var s = i(53548);
            let a = (0, s.createContext)(null);
            function l() {
                return (0, s.useContext)(a);
            }
        },
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => W });
            var s = i(88800),
                a = i(65724),
                l = i(84961),
                r = i(53548),
                n = i(65840),
                o = i(24792),
                c = i(24548),
                u = i(18755),
                d = i(72288),
                p = i(35994);
            let _ = (e, t) => {
                let { withLink: i, separator: s } = t,
                    a = i && !e.various ? (0, p.R)(e.id) : null;
                return { artist: e, name: e.name, separator: s, link: a };
            };
            var m = i(21010),
                A = i.n(m),
                C = i(17392),
                T = i(24767),
                S = i(91292),
                I = i(50987),
                v = i(80822),
                E = i(7600),
                R = i(78940),
                N = i(55693),
                h = i(58217);
            let f = (0, l.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: a, captionSize: l = 'm', allArtistsTitle: r, withCustomTooltip: n, hoverSettings: c } = e,
                        {
                            name: p,
                            link: _,
                            title: m,
                            ariaLabel: A,
                            tooltipText: f,
                            isTooltipEnabled: g,
                            handleNavigate: L,
                        } = ((e) => {
                            var t, i;
                            let { item: s, allArtistsTitle: a, withCustomTooltip: l } = e,
                                { formatMessage: r } = (0, I.A)(),
                                n = ((e, t) => {
                                    let { item: i, allArtistsTitle: s, withCustomTooltip: a } = e,
                                        l = s || i.name;
                                    return {
                                        ...i,
                                        title: a ? void 0 : l,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: l,
                                        isTooltipEnabled: !s && a,
                                    };
                                })({ item: s, allArtistsTitle: a, withCustomTooltip: l }, r),
                                {
                                    track: o,
                                    settings: { isMobile: c },
                                } = (0, d.g)(),
                                p = (0, R.Z)(null != (i = null == (t = n.link) ? void 0 : t.href) ? i : n.artist.url),
                                { sendNavigateSearchFeedback: _ } = (0, N.z)(),
                                m = (0, E.S)(),
                                A = (0, u.c)((e) => {
                                    (c && o.isOpened && o.close(), p(e));
                                }),
                                C = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: s, fullscreenPlayer: a, fullscreenVideoPlayer: l } = (0, d.g)(),
                                        { modal: r } = s;
                                    return (0, h.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), r.isOpened && (s.reset(), r.close()), a.isOpened && a.close());
                                        },
                                        onAfterHandled: () => {
                                            l.modal.isOpened && l.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: n.artist, callback: A }),
                                T = (0, u.c)((e) => {
                                    (m({ to: v.AppScreen.ArtistScreen }), null == _ || _(), C(e));
                                });
                            return { ...n, handleNavigate: T };
                        })({ item: t, allArtistsTitle: r, withCustomTooltip: n });
                    return _
                        ? (0, s.jsx)(S.N, {
                              ..._,
                              'aria-label': A,
                              className: i,
                              onClick: L,
                              title: m,
                              'data-test-id': C.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, s.jsx)(o.m, {
                                  enabled: g,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: f,
                                  hoverSettings: c,
                                  children: (0, s.jsx)(T.t, { variant: 'span', type: 'entity', size: l, weight: 'medium', className: a, children: p }),
                              }),
                          })
                        : (0, s.jsx)(o.m, {
                              enabled: g,
                              offsetOptions: 4,
                              placement: 'top',
                              text: f,
                              hoverSettings: c,
                              children: (0, s.jsx)(T.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: l,
                                  weight: 'medium',
                                  className: a,
                                  title: m,
                                  'data-test-id': C.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: p,
                              }),
                          });
                }),
                g = (e) => {
                    let { group: t, linkClassName: i, captionClassName: a, captionSize: l, allArtistsTitle: n, withCustomTooltip: o, hoverSettings: c } = e;
                    return (0, s.jsxs)(s.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, s.jsx)(f, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: a,
                                captionSize: l,
                                allArtistsTitle: n,
                                withCustomTooltip: o,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, s.jsxs)(
                                    r.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, s.jsx)(f, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: a,
                                                captionSize: l,
                                                allArtistsTitle: n,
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
                O = i(59583);
            let x = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: l } = e;
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        ' ',
                        (0, s.jsx)(O.N, {
                            role: 'button',
                            href: '',
                            className: (0, a.$)(A().spoiler, i),
                            onClick: l,
                            rel: 'nofollow',
                            'data-test-id': C.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, s.jsx)(L.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var b = i(61013),
                y = i(87819),
                P = i(40634),
                k = i(48468),
                D = i.n(k);
            let j = (0, l.PA)((e) => {
                    let { label: t, artists: i, forwardRef: a } = e;
                    return (0, s.jsxs)(o.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, y.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, s.jsx)('div', { ref: a, children: t }),
                            (0, s.jsx)(o.Z, { className: D().tooltipContent, children: i.map((e) => (0, s.jsx)(P.V, { artist: e, className: D().artistItem }, e.id)) }),
                        ],
                    });
                }),
                M = (0, r.forwardRef)((e, t) => (0, s.jsx)(j, { forwardRef: t, ...e }));
            var w = i(42551),
                U = i(70396),
                B = i.n(U);
            let F = (0, l.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: l } = (0, I.A)();
                    return (0, s.jsx)(w.W1, {
                        isMobile: !0,
                        className: (0, a.$)(B().root, B().important),
                        label: t,
                        ariaLabel: l({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, s.jsx)(P.V, { artist: e }, e.id)),
                    });
                }),
                K = (0, l.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: a } = e,
                        [l, o] = (0, r.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, d.g)(),
                        p = (0, u.c)(() => {
                            let e = a.current;
                            e && o(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        _ = (0, n.L)(() =>
                            (0, b.A)(() => {
                                p();
                            }, 100),
                        );
                    if (
                        ((0, r.useEffect)(
                            () => (
                                window.addEventListener('resize', _),
                                p(),
                                () => {
                                    window.removeEventListener('resize', _);
                                }
                            ),
                            [_, p],
                        ),
                        (0, r.useEffect)(() => {
                            p();
                        }, [t, p]),
                        0 !== t.length)
                    )
                        return (l || c) && (!c || 1 !== t.length) ? (c ? (0, s.jsx)(F, { artists: t, label: i }) : (0, s.jsx)(M, { artists: t, label: i })) : i;
                }),
                W = (0, l.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: l,
                            linkClassName: p,
                            captionClassName: m,
                            captionSize: C,
                            variant: T = 'breakAll',
                            spoilerComponent: S,
                            ...I
                        } = e,
                        v = ((e) => {
                            var t, i, s;
                            let { separator: a, visibleArtistsCount: l, withLink: n, withComposer: o, artistIdWithoutLink: c, withContextMenu: p } = e,
                                m = null != (t = e.artists) ? t : [],
                                A = null == (i = e.withAllArtistsTitle) || i,
                                C = null == (s = e.withCustomTooltip) || s,
                                T = (0, r.useRef)(null),
                                [S, I] = (0, r.useState)(!1),
                                {
                                    settings: { isMobile: v },
                                } = (0, d.g)(),
                                E = ((!v || 1 === m.length) && p) || !p,
                                R = ((e, t) => {
                                    var i, s, a;
                                    let l = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        r = null == (s = null == t ? void 0 : t.withLink) || s,
                                        n = null != (a = null == t ? void 0 : t.separator) ? a : ', ',
                                        o = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(n),
                                        { visibleArtists: c, hiddenArtistsCount: u } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: s } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => s || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: l, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: s, separator: a, isFirst: l } = t;
                                                return {
                                                    primary: _(e, { withLink: s, separator: l ? void 0 : a }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = a ? e.separator : '';
                                                        return _(e, { withLink: s, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: r && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: n, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: o,
                                        hiddenArtistsCount: u,
                                    };
                                })(m, { separator: a, visibleArtistsCount: S ? void 0 : l, withComposer: o, withLink: !!E && n, artistIdWithoutLink: c }),
                                N = A ? R.allArtistsTitle : '',
                                h = (0, u.c)((e) => {
                                    (I(!0), e.preventDefault());
                                });
                            return {
                                artists: m,
                                groups: R.groups,
                                hiddenArtistsCount: R.hiddenArtistsCount,
                                allArtistsTitle: N,
                                withCustomTooltip: C,
                                withContextMenu: p,
                                labelRef: T,
                                handleOnSpoilerClick: h,
                                isTooltipEnabled: !!N && C && !p && !v,
                                title: !N || C || p ? void 0 : N,
                            };
                        })(I),
                        E = (0, n.L)(() =>
                            v.hiddenArtistsCount <= 0
                                ? null
                                : (0, r.isValidElement)(S)
                                  ? S
                                  : (0, s.jsx)(x, { spoilerClassName: l, spoilerArtistsCount: v.hiddenArtistsCount, handleOnSpoilerClick: v.handleOnSpoilerClick }),
                        ),
                        R = (0, s.jsx)(o.m, {
                            referenceRef: v.labelRef,
                            enabled: v.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: v.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, s.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, a.$)(A().root, A()['root_variant_'.concat(T)], { [A().root_clamp]: i && i > 0, [A().ellipsis]: !i }, t),
                                title: v.title,
                                children: [
                                    v.groups.map((e) =>
                                        (0, s.jsx)(
                                            g,
                                            {
                                                group: e,
                                                linkClassName: p,
                                                captionClassName: m,
                                                captionSize: C,
                                                allArtistsTitle: v.allArtistsTitle,
                                                withCustomTooltip: v.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    E,
                                ],
                            }),
                        });
                    return v.withContextMenu ? (0, s.jsx)(K, { labelRef: v.labelRef, artists: v.artists, label: R }) : R;
                });
        },
        15947: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => n });
            var s = i(33580),
                a = i(28166),
                l = i(97261);
            let r = [s.cy.HTTP, s.cy.HTTPS, s.cy.MAILTO, s.cy.TEL, a.Lz],
                n = (e, t, i) => {
                    let n;
                    try {
                        n = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let o = (0, s.Rj)(e, { allowedProtocols: new Set([...r, n.protocol]), baseUrl: n.href });
                    return o.isAllowed
                        ? o.url.protocol === a.Lz
                            ? { type: l.I.DEEPLINK, href: e }
                            : '_blank' !== i && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(o.url, n)
                              ? { type: l.I.INTERNAL, href: e }
                              : { type: l.I.EXTERNAL, href: e }
                        : null;
                };
        },
        16704: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => _ });
            var s = i(88800),
                a = i(84961),
                l = i(53548),
                r = i(50987),
                n = i(52104),
                o = i(17392),
                c = i(18755),
                u = i(31006),
                d = i(19696);
            let p = (0, a.PA)((e) => {
                    let {
                            iconSize: t,
                            className: i,
                            size: a,
                            variant: l = 'default',
                            isPlaying: p = !1,
                            onClick: _,
                            iconClassName: m,
                            disabled: A,
                            color: C,
                            buttonVariant: T = 'text',
                            children: S,
                            radius: I = 'round',
                            withHover: v,
                            withRipple: E = !1,
                            ariaDescribedBy: R,
                            forwardRef: N,
                            tabIndex: h,
                            ariaHidden: f,
                            shouldSendAnalyticsOnPlayClick: g,
                        } = e,
                        L = (0, n.g)(),
                        { formatMessage: O } = (0, r.A)(),
                        x = ''.concat(p ? 'pause' : 'play').concat('filled' === l ? '_filled' : ''),
                        b = p ? o.S7.PAUSE_BUTTON : o.S7.PLAY_BUTTON,
                        y = O(p ? { id: 'player-actions.pause' } : { id: 'player-actions.play' }),
                        P = (0, c.c)((e) => {
                            (e.stopPropagation(), e.preventDefault(), null == _ || _(e), g && !p && L());
                        });
                    return (0, s.jsx)(u.t, {
                        className: i,
                        variant: T,
                        color: C,
                        radius: I,
                        size: a,
                        flexIcon: !0,
                        withRipple: E,
                        'aria-label': y,
                        onClick: P,
                        icon: (0, s.jsx)(d.t, { variant: x, size: t, className: m }),
                        disabled: A,
                        withHover: v,
                        'aria-describedby': R,
                        ref: N,
                        tabIndex: h,
                        'aria-hidden': f,
                        'data-test-id': b,
                        children: S,
                    });
                }),
                _ = (0, l.forwardRef)((e, t) => (0, s.jsx)(p, { forwardRef: t, ...e }));
        },
        16717: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => r });
            var s = i(4370),
                a = i(34303),
                l = i(67174);
            let r = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    { href: i } = (0, l.u)(s.Z.video.href, { query: { [a.K.IDS]: e.join(','), [a.K.ACTIVE_INDEX]: String(t) } });
                return i;
            };
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18610: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => a });
            var s = i(53548);
            let a = () =>
                (0, s.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.pushState(t, '', e);
                    }
                }, []);
        },
        20585: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => s });
            var s = (function (e) {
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
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => s });
            let s = { delay: { open: 1e3, close: 0 } };
        },
        28166: (e, t, i) => {
            'use strict';
            i.d(t, { Lz: () => s, ov: () => a });
            let s = ''.concat('yandexmusic', ':'),
                a = ''.concat(s, '//');
        },
        29595: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => s });
            var s = (function (e) {
                return (
                    (e.INFO = 'INFO'),
                    (e.WEB_VIEW_INFO = 'WEB_VIEW_INFO'),
                    (e.ERROR = 'ERROR'),
                    (e.IMPORTANT = 'IMPORTANT'),
                    (e.PRODUCT_WITHOUT_RECOMMENDATION = 'PRODUCT_WITHOUT_RECOMMENDATION'),
                    (e.FULLSCREEN_INFO = 'FULLSCREEN_INFO'),
                    (e.FULLSCREEN_ERROR = 'FULLSCREEN_ERROR'),
                    (e.AD_INFO = 'AD_INFO'),
                    e
                );
            })({});
        },
        29831: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            var s = i(48987);
            let a = (e, t) => {
                let { seconds: i, hours: a, minutes: l } = (0, s.e)(e);
                return t({ id: 'time.hours-minutes-seconds' }, { hours: a, minutes: l, seconds: i });
            };
        },
        34303: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => s });
            var s = (function (e) {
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
            i.d(t, { R: () => a });
            var s = i(67174);
            let a = (e) => (0, s.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => l });
            var s = i(53548);
            i(30282);
            var a = i(58390);
            let l = (e) => {
                let t = (0, a.usePathname)(),
                    [i, l] = (0, s.useState)(!1);
                ((0, s.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, s.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), l(!0));
                    }, [e, i, t]));
            };
        },
        38501: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => a });
            var s = i(72288);
            let a = () => {
                let {
                    settings: { isMobile: e },
                } = (0, s.g)();
                return !e;
            };
        },
        39079: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => n });
            var s = i(18755),
                a = i(27277),
                l = i(72288),
                r = i(9630);
            let n = (e) => {
                let { playContextParams: t, entityId: i, playbackId: n, sonataState: o } = e,
                    c = (0, r.e)(),
                    { sonataState: u } = (0, l.g)(),
                    d = o || u,
                    p = !1,
                    _ = !1,
                    { contextData: m } = t,
                    {
                        type: A,
                        meta: { id: C },
                    } = m,
                    T = d.contextId === String(C) && A === d.contextType;
                if (i) {
                    var S;
                    p = i === (null == (S = d.entityMeta) ? void 0 : S.idWithContext);
                } else p = T;
                return (
                    (_ = p && d.status === a.MT.PLAYING),
                    {
                        isPlaying: _,
                        isCurrent: p,
                        togglePlay: (0, s.c)(() => {
                            var e;
                            if (!c) return Promise.resolve();
                            let s = null == (e = d.entityMeta) ? void 0 : e.idWithContext;
                            return void 0 !== i && i === s ? c.togglePause(n) : c.playContext(t, n);
                        }),
                        restartPlay: (0, s.c)(() => {
                            null == c || c.setProgress(0, n);
                        }),
                    }
                );
            };
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => I });
            var s = i(88800),
                a = i(65724),
                l = i(84961),
                r = i(53548),
                n = i(80822),
                o = i(7600),
                c = i(17392),
                u = i(18755),
                d = i(74402),
                p = i(42551),
                _ = i(15757),
                m = i(24767),
                A = i(78940),
                C = i(72288),
                T = i(80932),
                S = i.n(T);
            let I = (0, l.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: l } = (0, C.g)(),
                    T = (0, A.Z)(t.url),
                    v = (0, o.S)(),
                    E = (0, r.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, s.jsx)(I, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    R = (0, u.c)((e) => {
                        (l.isOpened && l.close(), v({ to: n.AppScreen.ArtistScreen }), T(e));
                    });
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsxs)(p.Dr, {
                            className: (0, a.$)(S().root, i),
                            onClick: R,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, s.jsx)(_.t, {
                                    radius: 'round',
                                    className: S().cover,
                                    children: (0, s.jsx)(d._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: S().image }),
                                }),
                                (0, s.jsx)(m.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        E,
                    ],
                });
            });
        },
        44230: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => a, g: () => l });
            var s = i(53548);
            let a = (0, s.createContext)({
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
                l = () => (0, s.useContext)(a);
        },
        44318: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => n });
            var s = i(18755),
                a = i(72288),
                l = i(18610),
                r = i(16717);
            let n = () => {
                let { fullscreenVideoPlayer: e } = (0, a.g)(),
                    t = (0, l.p)();
                return (0, s.c)(function (i) {
                    let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    (e.setIds(i), e.setClipIndex(s), t((0, r.J)(i, s)), e.modal.open());
                });
            };
        },
        46079: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => s });
            let s = (0, i(53548).createContext)({ isPrefetchDisabled: !0, isPrefetchOnHover: !1 });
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
            i.d(t, { e: () => s });
            let s = (e) => {
                let t = Math.round(e);
                return { hours: Math.floor(t / 3600), minutes: Math.floor((t % 3600) / 60), seconds: t % 60 };
            };
        },
        52949: (e) => {
            e.exports = {
                root: 'ArtistClipsPage_root__3efVS',
                scrollContainer: 'ArtistClipsPage_scrollContainer___2pJZ',
                important: 'ArtistClipsPage_important__UBPcN',
                footer: 'ArtistClipsPage_footer__mhu_A',
                item: 'ArtistClipsPage_item__fonRp',
                content: 'ArtistClipsPage_content__GFs51',
            };
        },
        53580: (e) => {
            e.exports = {
                root: 'BaseNotification_root__FwcCd',
                message: 'BaseNotification_message__hjf_Z',
                message_withCover: 'BaseNotification_message_withCover__AoMQT',
                cover: 'BaseNotification_cover__vpBEb',
                controls: 'BaseNotification_controls__wl3PO',
                icon: 'BaseNotification_icon__WfvV3',
                button: 'BaseNotification_button__Ovwwo',
            };
        },
        54965: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => a });
            let s = (e, t) => (t > 0 ? Math.floor(e / t) : 0),
                a = (e, t) => {
                    let i = s(e, 3600),
                        a = s(e - 3600 * i, 60),
                        l = e - 3600 * i - 60 * a,
                        r = s(t || e, 3600) > 0,
                        n = [a, l];
                    return (r && n.unshift(i), n.map((e) => String(e).padStart(2, '0')).join(':'));
                };
        },
        55693: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => r });
            var s = i(53548),
                a = i(2111),
                l = i(91087);
            let r = () => {
                let { sendSearchFeedback: e, id: t, type: i, blockPosition: r, position: n } = (0, s.useContext)(l.N) || {};
                if (void 0 === t || void 0 === i || void 0 === r || void 0 === n) return {};
                let o = null == e ? void 0 : e.bind(null, { feedbackType: a.n.LIKE, id: t, type: i, blockPosition: r, position: n });
                return {
                    sendLikeSearchFeedback: o,
                    sendNavigateSearchFeedback: null == e ? void 0 : e.bind(null, { feedbackType: a.n.NAVIGATE, id: t, type: i, blockPosition: r, position: n }),
                    sendPlaySearchFeedback: null == e ? void 0 : e.bind(null, { feedbackType: a.n.PLAY, id: t, type: i, blockPosition: r, position: n }),
                };
            };
        },
        58217: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => d });
            var s = i(53548),
                a = i(54020),
                l = i(18755),
                r = i(4086),
                n = i(41928),
                o = i(72288),
                c = i(85587),
                u = i(15253);
            let d = (e) => {
                let {
                        entity: t,
                        entityType: i,
                        getStorageKey: d,
                        callback: p,
                        onAfterHandled: _,
                        onBeforeHandle: m,
                        onReject: A,
                        modalBehavior: C,
                        preventDefaultWhenSafe: T,
                    } = e,
                    {
                        disclaimerModalState: S,
                        modals: { disclaimerModal: I },
                    } = (0, o.g)(),
                    v = (0, s.useRef)(String((0, a.A)())),
                    E = (0, s.useRef)(!1),
                    R = (0, s.useRef)(!1),
                    N = (0, s.useRef)(0),
                    h = (0, s.useRef)(!0),
                    f = (0, n.N)().get(r.U2),
                    g = null == t ? void 0 : t.getDisclaimerEntityRef(i),
                    L = (0, l.c)((e) => {
                        (T && (null == e || e.preventDefault()), p && p(e), _ && _());
                    });
                (0, s.useEffect)(() => {
                    S.isUnsafeDisclaimerConfirmed && S.id === v.current && !E.current && (L(), (E.current = !0));
                }, [S.id, S.isUnsafeDisclaimerConfirmed, L]);
                let O = null == t ? void 0 : t.resolvedModalData,
                    x =
                        S.id === v.current &&
                        S.entityType === (null == g ? void 0 : g.entityType) &&
                        S.entityId === (null == g ? void 0 : g.entityId) &&
                        S.isNeededToLoad &&
                        !!(null == t ? void 0 : t.isLegalRejected);
                return (
                    (0, s.useEffect)(() => {
                        x && O && S.setModalData(O);
                    }, [S, x, O]),
                    (0, s.useEffect)(
                        () => (
                            (h.current = !0),
                            () => {
                                ((h.current = !1), (N.current += 1), (R.current = !1));
                            }
                        ),
                        [
                            t,
                            null == g ? void 0 : g.entityType,
                            null == g ? void 0 : g.entityId,
                            null == t ? void 0 : t.isLegalRejected,
                            null == t ? void 0 : t.isUnsafeLegal,
                        ],
                    ),
                    (0, l.c)(async (e) => {
                        if (R.current) return;
                        ((R.current = !0), (N.current += 1));
                        let s = N.current;
                        try {
                            if ((null == m || m(e), t)) {
                                var a, l, r;
                                let n = t.getDisclaimerEntityRef(i),
                                    o = null != (a = null == d ? void 0 : d(t, n)) ? a : ''.concat(n.entityType, '_').concat(n.entityId),
                                    p = t.isLegalRejected || t.isUnsafeLegal;
                                if (t.isUnsafeLegal) {
                                    let t = f.get(u.c.ExEx);
                                    if (null == t ? void 0 : t.includes(o)) return void L(e);
                                }
                                if (p) {
                                    null == e || e.preventDefault();
                                    let i = await t.getModalDisclaimerData();
                                    if (N.current !== s || !h.current) return;
                                    (S.setType(t.isUnsafeLegal ? c.Z.UNSAFE : c.Z.REJECT),
                                        S.setDisclaimerRejectHandler(null != A ? A : null),
                                        S.setId(v.current),
                                        S.setEntityKey(o),
                                        S.setCurrentEntityRef(n.entityType, n.entityId),
                                        S.setShouldHistoryBack(!!(null == C ? void 0 : C.shouldHistoryBack)),
                                        S.setShouldCloseModalOnOutsidePress(null == (l = null == C ? void 0 : C.closeOnOutside) || l),
                                        S.setShouldCloseModalOnEscape(null == (r = null == C ? void 0 : C.closeOnEscape) || r),
                                        S.setModalData(null != i ? i : null),
                                        (E.current = !1),
                                        I.open());
                                    return;
                                }
                                (T && (null == e || e.preventDefault()), L(e));
                                return;
                            }
                            (T && (null == e || e.preventDefault()), L(e));
                        } finally {
                            N.current === s && (R.current = !1);
                        }
                    })
                );
            };
        },
        59304: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => p });
            var s = i(88800),
                a = i(65724),
                l = i(53548),
                r = i(17392),
                n = i(31006),
                o = i(19696),
                c = i(15757),
                u = i(53580),
                d = i.n(u);
            let p = (e) => {
                // for PulseSync: BEGIN accept custom children in native notifications
                let {
                    message: t,
                    closeToast: i,
                    cover: u,
                    coverRadius: p,
                    className: _,
                    coverClassName: m,
                    closeButton: A,
                    withDefaultCloseButton: C = !0,
                    children: pulseSyncChildren,
                } = e;
                // for PulseSync: END accept custom children in native notifications
                return (0, s.jsxs)(c.t, {
                    radius: 'xl',
                    className: (0, a.$)(d().root, _),
                    'data-test-id': r.S7.NOTIFICATION,
                    children: [
                        (0, s.jsxs)('div', {
                            className: (0, a.$)(d().message, { [d().message_withCover]: (0, l.isValidElement)(u) }),
                            'data-test-id': r.S7.NOTIFICATION_TEXT,
                            children: [
                                (0, l.isValidElement)(u) &&
                                    (0, s.jsx)(c.t, {
                                        className: (0, a.$)(d().cover, m),
                                        radius: p,
                                        'data-test-id': r.S7.NOTIFICATION_COVER,
                                        'aria-hidden': !0,
                                        children: u,
                                    }),
                                t,
                                // for PulseSync: BEGIN render custom children in native notifications
                                ...(pulseSyncChildren ? pulseSyncChildren : []),
                                // for PulseSync: END render custom children in native notifications
                            ],
                        }),
                        i &&
                            C &&
                            (0, s.jsx)('div', {
                                className: d().controls,
                                children: (0, s.jsx)(n.t, {
                                    variant: 'text',
                                    color: 'secondary',
                                    withRipple: !1,
                                    onClick: i,
                                    className: d().button,
                                    icon: (0, s.jsx)(o.t, { className: d().icon, size: 'xs', variant: 'close' }),
                                    'aria-hidden': !0,
                                    'data-test-id': r.S7.NOTIFICATION_CLOSE_BUTTON,
                                }),
                            }),
                        A,
                    ],
                });
            };
        },
        59553: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 64420));
        },
        64284: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => s });
            var s = (function (e) {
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
            var s = i(88800),
                a = i(65724),
                l = i(1952),
                r = i(48082),
                n = i.n(r);
            let o = (e) => {
                let { className: t, textClassName: i, isActive: r } = e;
                return (0, s.jsx)('div', { className: (0, a.$)(n().root, t), children: (0, s.jsx)(l.W, { className: (0, a.$)(n().text, i), isActive: r, radius: 's' }) });
            };
        },
        64420: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => J }));
            var s = i(88800),
                a = i(58390),
                l = i(65724),
                r = i(84961),
                n = i(53548),
                o = i(50987),
                c = i(80822),
                u = i(37848),
                d = i(17392),
                p = i(18755),
                _ = i(97674),
                m = i(14847),
                A = i(96237),
                C = i(69323),
                T = i(77605),
                S = i(69630),
                I = i(91959),
                v = i(38501),
                E = i(98427),
                R = i(46422),
                N = i(44230),
                h = i(37670),
                f = i(72288),
                g = i(54320),
                L = i(19998),
                O = i(98904),
                x = i(60266),
                b = i(93317),
                y = i(79418),
                P = i(81685),
                k = i(30144),
                D = i(324),
                j = i(53073),
                M = i(83418),
                w = i(46511),
                U = i(57297),
                B = i(2218),
                F = i(77863),
                K = i(45383),
                W = i(98774);
            async function V(e, t) {
                var i, s, a;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let l = await (0, w.W)(t.locale),
                    r = l({ id: 'metadata.artist-clips-title' }, { artistName: e.artist.name }),
                    n = l({ id: 'metadata.artist-clips-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, W.G)(e.artist),
                    title: r,
                    description: n,
                    openGraph: (0, U.i)({
                        ogTitle: r,
                        ogDescription: n,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, M.v)({ host: t.host }),
                        siteName: l({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, B.H)({ cardType: F.W.SUMMARY_LARGE_IMAGE, title: r, description: n }),
                    facebook: (0, j.k)(),
                    appLinks: (0, D.X)({
                        additional: { ...t, url: null != (s = t.url) ? s : '', fullUrl: null != (a = t.fullUrl) ? a : '', host: t.host },
                        appName: l({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, K.S)('/artist/:artistId/videos', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            var Y = i(27342),
                H = i(63512),
                G = i(52949),
                z = i.n(G);
            let X = (0, r.PA)((e) => {
                var t, i;
                let { artistId: r, preloadedArtist: D, preloadedClips: j } = e,
                    {
                        artist: M,
                        settings: { isMobile: w },
                    } = (0, f.g)(),
                    { formatMessage: U } = (0, o.A)(),
                    { contentScrollRef: B, setContentScrollRef: F } = (0, N.g)(),
                    K = (0, R.W)(),
                    W = (0, v.d)();
                (0, I.S)({ artist: null == (t = M.meta) ? void 0 : t.artist, shouldHistoryBack: !0 });
                let G = (0, p.c)((e) => {
                    M.clipsSubpage.getData({ artistId: r, page: e, pageSize: A.EV });
                });
                ((0, g.X)(M.clipsSubpage.pagesLoader, G),
                    (0, H.G)(r),
                    (0, Y._)(M, r),
                    (0, n.useEffect)(
                        () => () => {
                            M.clipsSubpage.reset();
                        },
                        [M, M.clipsSubpage],
                    ),
                    (0, h.J)(M.clipsSubpage.isResolved),
                    ((e) => {
                        var t;
                        let { fullscreenVideoPlayer: i } = (0, f.g)(),
                            s = null == e || null == (t = e.meta) ? void 0 : t.artist,
                            a = null == e ? void 0 : e.infoLoadingState.isLoading,
                            l = null == e ? void 0 : e.infoLoadingState.isRejected,
                            r = (0, n.useCallback)((e) => (l ? {} : s && !a ? V({ artist: (0, P.E)(s) }, e) : void 0), [s, a, l]);
                        (0, k.C)(i.modal.isOpened ? null : r);
                    })(M));
                let X = M.clipsSubpage.isShimmerVisible ? 20 : M.clipsSubpage.items.length,
                    Z = (0, n.useMemo)(() => ({ Footer: () => (0, s.jsx)(x.A, { children: (0, s.jsx)(O.w, { className: z().footer }) }) }), []),
                    J = (0, n.useMemo)(() => U({ id: 'page.artist-clips-header' }, { artistName: M.commonSubPage.artistName }), [M.commonSubPage.artistName, U]),
                    $ = [];
                return (M.clipsSubpage.isNeededToLoad && $.push(M.clipsSubpage.getData({ artistId: r, page: 0, pageSize: A.EV, preloadedClips: j })),
                M.infoLoadingState.isNeededToLoad && $.push(M.getInfo({ artistId: r, preloadedArtist: D })),
                $.length && (0, n.use)(Promise.allSettled($)),
                (M.clipsSubpage.isNotFound || !W) && (0, a.notFound)(),
                null == (i = M.meta) ? void 0 : i.artist.isLegalRejected)
                    ? (0, s.jsx)(L.M, { data: M.meta.artist.resolvedModalData })
                    : M.clipsSubpage.isRejected
                      ? (0, s.jsx)(m.SomethingWentWrong, {})
                      : (0, s.jsx)(u.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: c.AppScreen.ArtistClips,
                            pageIdForFrom: E.b.ARTIST_CLIPS,
                            mainObjectId: r,
                            mainObjectType: c.DomainObjectType.Artist,
                            children: (0, s.jsx)(S.h, {
                                scrollElement: B,
                                outerTitle: J,
                                children: (0, s.jsxs)('div', {
                                    className: z().root,
                                    'data-test-id': d.Xk.artist.ARTIST_CLIPS_PAGE,
                                    children: [
                                        (0, s.jsx)(b.Y, {
                                            variant: b.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: K.canBack,
                                            children: (0, s.jsx)(_.t, { variant: 'h1', weight: 'bold', size: 'xl', lineClamp: 1, children: J }),
                                        }),
                                        (0, s.jsx)(y.$, {
                                            className: (0, l.$)(z().scrollContainer, z().important),
                                            listClassName: z().content,
                                            itemClassName: z().item,
                                            customComponents: Z,
                                            itemContentCallback: (e) => {
                                                let t = M.clipsSubpage.items[e];
                                                return t ? (0, s.jsx)(C.F, { clip: t }, t.clipId) : (0, s.jsx)(T.k, { isActive: !0 });
                                            },
                                            totalCount: X,
                                            onGetDataByPage: G,
                                            pageSize: A.EV,
                                            totalRequests: M.clipsSubpage.requestsCount,
                                            handleRef: F,
                                            context: { listAriaLabel: U({ id: 'entity-names.artist-clips-list' }) },
                                            isMobileLayout: w,
                                            useWindowScroll: w,
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
            var Z = i(21438);
            let J = () => {
                let e = (0, a.useSearchParams)().get('artistId');
                return ((e && (0, Z.L)(e)) || (0, a.notFound)(), (0, s.jsx)(X, { artistId: e }));
            };
        },
        69323: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => B });
            var s = i(88800),
                a = i(65724),
                l = i(84961),
                r = i(53548),
                n = i(50987),
                o = i(33580),
                c = i(80822),
                u = i(7600),
                d = i(84807),
                p = i(17392),
                _ = i(18593),
                m = i(18755),
                A = i(31006),
                C = i(71142),
                T = i(74402),
                S = i(15757),
                I = i(24767),
                v = i(13946),
                E = i(16717),
                R = i(44318),
                N = i(64284),
                h = i(98427),
                f = i(84384),
                g = i(54965),
                L = i(97361),
                O = i(99313),
                x = i(20585),
                b = i(39079),
                y = i(72288),
                P = i(90224),
                k = i(91292),
                D = i(16704),
                j = i(8299),
                M = i(9512),
                w = i(90865),
                U = i.n(w);
            let B = (0, l.PA)((e) => {
                var t;
                let { titleClassName: i, artistLinkClassName: l, clip: w, withVideo: B = !0, artistIdWithoutLink: F, shouldOpenModalOnCardClick: K = !0 } = e,
                    { fullscreenVideoPlayer: W } = (0, y.g)(),
                    { formatMessage: V } = (0, n.A)(),
                    Y = (0, R.C)(),
                    { from: H } = (0, f.f)({ pageId: h.b.VIDEO_PLAYER, contextId: W.state.contextId, contextType: _.K.Various, blockId: N.U.CLIPS }),
                    G = (0, L.P)(null != (t = w.duration) ? t : 0),
                    z = (0, u.S)(),
                    X = (0, d.D)(),
                    { videoRef: Z, handleMouseEnter: J, handleMouseLeave: $ } = (0, M.s)(),
                    q = B && w.previewUrl,
                    Q = (0, r.useMemo)(() => W.ids.indexOf(w.clipId), [W, w.clipId]),
                    { isPlaying: ee, togglePlay: et } = (0, b.D)({
                        playContextParams: {
                            contextData: { type: _.K.Various, meta: { id: O.H.VARIOUS_CLIP_CONTEXT }, from: H },
                            queueParams: { index: Q },
                            entitiesData: W.entitiesData,
                            loadContextMeta: !1,
                        },
                        entityId: String(w.clipId),
                        sonataState: W.state,
                        playbackId: x.V.CLIP,
                    }),
                    ei = K ? w.url : (0, E.J)(W.ids, Q),
                    es = (0, m.c)(() => {
                        K ? (Y([w.clipId]), z({ to: c.AppScreen.VideoScreen })) : ee || et();
                    }),
                    ea = (0, j.X)({ clip: w, callback: es }),
                    el = V({ id: 'entity-names.clip-name' }, { clipName: w.title }),
                    er = (0, r.useId)(),
                    en = w.isAvailable && w.isRestrictedByContentSettings,
                    eo = (0, r.useMemo)(
                        () =>
                            !w.isAvailable || en
                                ? (0, s.jsxs)(S.t, {
                                      radius: 'm',
                                      className: U().unavailableCover,
                                      children: [
                                          (0, s.jsx)(T.A, { className: U().image, iconVariant: 'unavailable', 'data-test-id': p.S7.ENTITY_COVER_FALLBACK_IMAGE }),
                                          en &&
                                              (0, s.jsx)(A.t, {
                                                  className: U().restrictionButton,
                                                  variant: 'text',
                                                  withRipple: !1,
                                                  'aria-label': el,
                                                  'aria-describedby': er,
                                                  'aria-haspopup': 'dialog',
                                                  onClick: ea,
                                                  'data-test-id': p.S7.ENTITY_COVER_BUTTON,
                                              }),
                                      ],
                                  })
                                : (0, s.jsxs)(S.t, {
                                      radius: 'm',
                                      className: (0, a.$)(U().view, U().cover),
                                      onMouseEnter: J,
                                      onMouseLeave: $,
                                      onClick: ea,
                                      children: [
                                          q &&
                                              (0, s.jsx)('video', {
                                                  className: U().media,
                                                  ref: Z,
                                                  poster: w.thumbnail && (0, o.oZ)(w.thumbnail, 1280),
                                                  playsInline: !0,
                                                  muted: !0,
                                                  loop: !0,
                                                  'aria-hidden': !0,
                                                  children: (0, s.jsx)('source', { src: w.previewUrl, type: 'video/mp4' }),
                                              }),
                                          w.thumbnail &&
                                              (0, s.jsx)(T._, {
                                                  className: U().image,
                                                  'aria-hidden': !0,
                                                  src: w.thumbnail,
                                                  fit: 'cover',
                                                  withAvatarReplace: !0,
                                                  size: 1280,
                                                  createUrlReplacer: o.oZ,
                                              }),
                                          void 0 !== w.duration &&
                                              (0, s.jsx)(I.t, {
                                                  role: 'text',
                                                  'aria-label': G,
                                                  variant: 'span',
                                                  className: U().duration,
                                                  type: 'entity',
                                                  size: 'xs',
                                                  weight: 'medium',
                                                  children: (0, s.jsx)('span', { 'aria-hidden': 'true', children: (0, g.E)(w.duration, w.duration) }),
                                              }),
                                          (0, s.jsx)(D.D, { variant: 'filled', className: U().playButton, onClick: ea, iconSize: 'xl' }),
                                      ],
                                  }),
                        [G, w.isAvailable, w.thumbnail, w.previewUrl, w.duration, el, er, J, $, ea, en, q, Z],
                    ),
                    ec = (0, r.useMemo)(
                        () =>
                            w.hasArtists
                                ? (0, s.jsx)(
                                      v.i,
                                      { linkClassName: (0, a.$)(U().artistLink, l), artists: w.artists, lineClamp: 1, withAllArtistsTitle: !0, artistIdWithoutLink: F },
                                      w.getKey('SeparatedArtists'),
                                  )
                                : null,
                        [F, w, l],
                    );
                return (0, s.jsx)(C.M, {
                    ref: X,
                    className: U().root,
                    explicitMarkComponent:
                        w.explicitDisclaimer &&
                        (0, s.jsx)('span', {
                            'aria-hidden': en,
                            children: (0, s.jsx)(
                                P.N,
                                { id: er, getDescriptionTexts: w.getDescriptionTexts, variant: w.explicitDisclaimer, size: 'xxs' },
                                w.getKey('ExplicitMarkIcon'),
                            ),
                        }),
                    'aria-label': el,
                    srTitle: !en && (0, s.jsx)(k.N, { className: U().srTitleLink, href: ei, onClick: ea, children: el }),
                    title: (0, s.jsxs)(
                        I.t,
                        {
                            className: (0, a.$)(U().title, i),
                            variant: 'div',
                            type: 'entity',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            'aria-hidden': !0,
                            children: [
                                (0, s.jsx)(k.N, {
                                    className: U().titleLink,
                                    href: ei,
                                    tabIndex: -1,
                                    'aria-label': el,
                                    onClick: ea,
                                    'data-test-id': p.Kq.clip.CLIP_META_TITLE,
                                    children: w.title,
                                }),
                                w.version && (0, s.jsx)(I.t, { className: U().version, variant: 'span', children: ' '.concat(w.version) }),
                            ],
                        },
                        w.getKey('Title'),
                    ),
                    view: eo,
                    description: ec,
                    'data-test-id': p.Kq.clip.CLIP_CARD,
                });
            });
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => d });
            var s = i(88800),
                a = i(61013),
                l = i(84961),
                r = i(53548),
                n = i(5332),
                o = i(72288),
                c = i(63807);
            let u = (e) => {
                    let { element: t, scrollTop: i, isMobile: s } = e,
                        a = 0.6 * t.clientHeight;
                    return i + (s ? 60 : 76) >= t.offsetTop + a;
                },
                d = (0, l.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: l = '', headerElement: d, headerThreshold: p, shouldHideHeader: _ } = e,
                        [m, A] = (0, r.useState)(l),
                        [C, T] = (0, r.useState)(null),
                        [S, I] = (0, r.useState)(null),
                        [v, E] = (0, r.useState)(null),
                        [R, N] = (0, r.useState)(!1),
                        [h, f] = (0, r.useState)(!1),
                        [g, L] = (0, r.useState)(!1),
                        [O, x] = (0, r.useState)(!1),
                        {
                            settings: { isMobile: b },
                        } = (0, o.g)();
                    (0, r.useLayoutEffect)(() => {
                        A(l);
                    }, [l]);
                    let y = (0, r.useCallback)(() => {
                        let e = null != p ? p : 10,
                            t = d ? Number(d.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let s = (e) => {
                            (L(e > t),
                                _ && x(e > 30),
                                (null == C ? void 0 : C.current) && N(u({ element: null == C ? void 0 : C.current, scrollTop: e, isMobile: b })),
                                (null == S ? void 0 : S.current) && f(u({ element: null == S ? void 0 : S.current, scrollTop: e, isMobile: b })));
                        };
                        b ? s(window.scrollY) : i && s(i.scrollTop);
                    }, [p, d, b, _, C, S, i]);
                    (0, r.useEffect)(() => {
                        b ? 0 === window.scrollY && L(!1) : (i && 0 !== i.scrollTop) || L(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, b]);
                    let P = (0, r.useMemo)(() => (b ? { onScroll: (0, a.A)(y, 200) } : { onScroll: (0, a.A)(y, 200), elementRef: i }), [y, i, b]);
                    (0, n.L)(P);
                    let k = (0, r.useMemo)(
                        () => ({
                            title: m,
                            setTitle: A,
                            titleElement: C,
                            scrollElement: b ? null : i,
                            setTitleElement: T,
                            childElement: S,
                            setChildElement: I,
                            child: v,
                            setChild: E,
                            isScrolledChild: h,
                            isScrolledTitle: R,
                            isScrolling: g,
                            isHeaderHidden: O,
                        }),
                        [m, R, C, i, g, b, v, S, h, O],
                    );
                    return (0, s.jsx)(c.B.Provider, { value: k, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        74965: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => n });
            var s = i(53548),
                a = i(95232),
                l = i(29595);
            let r = {
                    [l.u.INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [l.u.WEB_VIEW_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [l.u.ERROR]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !1 },
                    [l.u.AD_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [l.u.FULLSCREEN_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [l.u.FULLSCREEN_ERROR]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [l.u.IMPORTANT]: { closeOnClick: !1, draggable: !1, single: !1, important: !0 },
                    [l.u.PRODUCT_WITHOUT_RECOMMENDATION]: { closeOnClick: !1, draggable: !1, single: !1, important: !0 },
                },
                n = () => ({
                    notify: (0, s.useCallback)((e, t) => {
                        let { containerId: i, ...s } = t;
                        return (0, a.E)({ message: e, options: { ...r[i], containerId: i, ...s } });
                    }, []),
                    dismiss: a.X,
                });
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
            var s = i(88800),
                a = i(1952),
                l = i(64310),
                r = i(76827),
                n = i.n(r);
            let o = (e) => {
                let { isActive: t } = e;
                return (0, s.jsxs)('div', {
                    className: n().root,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    children: [
                        (0, s.jsx)(a.W, { isActive: t, className: n().cover, radius: 'l' }),
                        (0, s.jsx)(l.n, { isActive: t, className: n().title }),
                        (0, s.jsx)(l.n, { isActive: t, className: n().text }),
                    ],
                });
            };
        },
        78940: (e, t, i) => {
            'use strict';
            (i.d(t, { Z: () => o }), i(30282));
            var s = i(58390),
                a = i(18755),
                l = i(67174),
                r = i(15947),
                n = i(97261);
            let o = (e) => {
                let t = (0, s.useRouter)(),
                    { href: i, target: o } = (0, l.u)(e);
                return (0, a.c)((e) => {
                    let s = (0, r.U)(i, window.location.href, o);
                    if (!s) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (s.type === n.I.EXTERNAL || s.type === n.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: i } = (0, l.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, i);
                              })(s.href)
                            : t.push(s.href));
                });
            };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        84384: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => d });
            var s = i(53548);
            i(30282);
            var a = i(21646),
                l = i(58390),
                r = i(64284),
                n = i(18593),
                o = i(98427),
                c = i(1344);
            let u = [r.U.TRAILER],
                d = (e) => {
                    let t = ((e) => {
                            let t = null == e ? void 0 : e.pageId,
                                i = null == e ? void 0 : e.blockId,
                                l = null == e ? void 0 : e.pageEntityId,
                                { screen: r, block: n } = (0, a.j)(),
                                o = null == r ? void 0 : r.pageIdForFrom,
                                c = null == r ? void 0 : r.mainObjectId,
                                u = null == n ? void 0 : n.blockId;
                            return (0, s.useMemo)(() => ({ pageId: null != t ? t : o, blockId: null != i ? i : u, pageEntityId: null != l ? l : c }), [i, u, t, l, o, c]);
                        })(e),
                        i = ((e) => {
                            let { pageId: t, blockId: i } = e;
                            return (0, s.useMemo)(() => {
                                let e = ['desktop'];
                                return (t && e.push(t.toLowerCase()), i && e.push(i.toLowerCase()), e.push('default'), e.join('-'));
                            }, [i, t]);
                        })(t),
                        r = ((e) => {
                            let { pageId: t, blockId: i, pageEntityId: a, contextType: r, contextId: d, utmForPageIds: p } = e,
                                _ = (0, l.useSearchParams)();
                            return (0, s.useMemo)(
                                () =>
                                    ((e) => {
                                        let { searchParams: t, pageId: i, pageEntityId: s, utmForPageIds: a, contextId: l, contextType: r, blockId: d } = e,
                                            p = t && Object.fromEntries(t),
                                            _ = ((e) => {
                                                switch (e) {
                                                    case o.b.ALBUM:
                                                    case o.b.PROMOLANDING_ALBUM:
                                                    case o.b.AUDIOBOOK:
                                                    case o.b.PODCAST:
                                                        return n.K.Album;
                                                    case o.b.ARTIST:
                                                    case o.b.ARTIST_TRACKS:
                                                    case o.b.ARTIST_ALBUMS:
                                                    case o.b.ARTIST_DISCOGRAPHY:
                                                        return n.K.Artist;
                                                    case o.b.PLAYLIST:
                                                        return n.K.Playlist;
                                                    default:
                                                        return null;
                                                }
                                            })(i);
                                        return !_ || !p || !s || u.includes(d)
                                            ? null
                                            : (Array.isArray(a) ? a.map((e) => String(e)).includes(String(s)) : !!l && _ === r && String(l) === String(s)) && p
                                              ? (0, c.Z)(p)
                                              : null;
                                    })({ searchParams: _, pageId: t, pageEntityId: a, utmForPageIds: p, contextId: d, contextType: r, blockId: i }),
                                [_, t, a, d, r, i, p],
                            );
                        })({
                            ...t,
                            contextType: null == e ? void 0 : e.contextType,
                            contextId: null == e ? void 0 : e.contextId,
                            utmForPageIds: null == e ? void 0 : e.utmForPageIds,
                        });
                    return (0, s.useMemo)(() => ({ from: i, utmLink: r || void 0 }), [i, r]);
                };
        },
        85587: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => s, n: () => a });
            var s = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                a = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => A });
            var s = i(88800),
                a = i(65724),
                l = i(84961),
                r = i(53548),
                n = i(50987),
                o = i(17392),
                c = i(19696),
                u = i(62837),
                d = i(72288),
                p = i(94398),
                _ = i(17332),
                m = i.n(_);
            let A = (0, l.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: l, containerClassName: _, variant: A,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: C = 'xxxs',
                    ...T
                } = e,
                    { formatMessage: S } = (0, n.A)(),
                    {
                        settings: { isMobile: I },
                    } = (0, d.g)(),
                    [v, E] = (0, r.useState)(null);
                (0, r.useEffect)(() => {
                    i && i().then(E);
                }, [i, l]);
                let {
                    iconVariant: R,
                    descriptionText: N,
                    isTooltipEnabled: h,
                    ariaLabel: f,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: s, isMobile: a } = e,
                        l = (null == s ? void 0 : s.join('\n')) || '';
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
                        isTooltipEnabled: !!(null == s ? void 0 : s.length) && !a,
                        ariaLabel: l.length > 0 ? l : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: A, descriptionTexts: v, isMobile: I }, S);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = A === u.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${C})`, height: `var(--ym-icon-size-${C})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, s.jsx)(p.k, {
                    description: N,
                    placement: 'bottom-start',
                    enabled: h,
                    children: (0, s.jsx)('span', {
                        className: _,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, s.jsxs)('svg', {
                                      className: (0, a.$)(m().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': f,
                                      style: iconStyle,
                                      ...T,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, s.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, s.jsx)('text', {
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
                                : (0, s.jsx)(c.t, {
                                      className: (0, a.$)(m().explicitMark, t),
                                      'aria-label': f,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : R,
                                      size: resolvedIcon ? resolvedIcon.size : C,
                                      style: iconStyle,
                                      ...T,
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
            i.d(t, { N: () => s });
            let s = (0, i(53548).createContext)(null);
        },
        91292: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => _ });
            var s = i(88800),
                a = i(53548),
                l = i(12389),
                r = i.n(l),
                n = i(18755),
                o = i(59583),
                c = i(46079),
                u = i(67174);
            let d = (e) => {
                    let [t, i] = (0, a.useState)(!1),
                        l = (0, n.c)(() => {
                            i(!0);
                        });
                    return (0, s.jsx)(r(), { prefetch: t, ...e, onMouseEnter: l });
                },
                p = (e) => {
                    let { forwardedRef: t, href: i, component: l, ...n } = e,
                        { isPrefetchDisabled: p, isPrefetchOnHover: _ } = (0, a.useContext)(c.j),
                        { href: m, target: A, rel: C } = (0, u.u)(null != i ? i : ''),
                        T = (0, a.isValidElement)(l)
                            ? l
                            : (function (e, t, i) {
                                  return e ? (t ? (0, s.jsx)(r(), { prefetch: !1 }) : i ? (0, s.jsx)(d, { href: e }) : (0, s.jsx)(r(), {})) : (0, s.jsx)('a', {});
                              })(i, p, _);
                    return (0, s.jsx)(o.N, { ref: t, component: T, href: i ? m : void 0, target: A, rel: C, ...n });
                },
                _ = (0, a.forwardRef)((e, t) => (0, s.jsx)(p, { ...e, forwardedRef: t }));
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var s = i(88800),
                a = i(17392),
                l = i(24792),
                r = i(24767),
                n = i(37438),
                o = i.n(n);
            let c = { padding: 8 },
                u = (e) => {
                    let { description: t, enabled: i, title: n, placement: u = 'top', children: d } = e;
                    return (0, s.jsxs)(l.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: u,
                        children: [
                            d,
                            (0, s.jsx)(l.Z, {
                                className: o().root,
                                'data-test-id': a.S7.TOOLTIP_WITH_TITLE,
                                children: (0, s.jsxs)('div', {
                                    className: o().text,
                                    children: [
                                        n && (0, s.jsx)(r.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: n }),
                                        (0, s.jsx)(r.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: o().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        97261: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => s });
            var s = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        97361: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => l });
            var s = i(50987),
                a = i(29831);
            let l = (e) => {
                let { formatMessage: t } = (0, s.A)();
                return (0, a.j)(e, t);
            };
        },
        98427: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => s });
            var s = (function (e) {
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
        99313: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => s });
            var s = (function (e) {
                return ((e.DISLIKED_TRACKS = 'disliked-tracks'), (e.VARIOUS_CLIP_CONTEXT = 'various-clip-context'), e);
            })({});
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 692, 5389, 3089, 3776, 6220, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 1924, 9306, 2837, 9202, 7762, 5200, 1424, 3317,
                8260, 763, 2670, 7358,
            ],
            () => e((e.s = 59553)),
        ),
            (_N_E = e.O()));
    },
]);

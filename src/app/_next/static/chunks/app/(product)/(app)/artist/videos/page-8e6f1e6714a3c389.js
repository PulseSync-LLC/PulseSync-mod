(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [621],
    {
        8299: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => a });
            var r = i(58217);
            let a = (e) => {
                let { clip: t, callback: i, disclaimerRejectHandler: a } = e;
                return (0, r.l)({ entity: t, callback: i, onReject: a, modalBehavior: { closeOnOutside: !1, closeOnEscape: !1 }, preventDefaultWhenSafe: !0 });
            };
        },
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => H });
            var r = i(88800),
                a = i(65724),
                s = i(84961),
                l = i(53548),
                o = i(79070),
                n = i(17610),
                d = i(24548),
                c = i(29993),
                u = i(72288),
                p = i(35994);
            let _ = (e, t) => {
                let { withLink: i, separator: r } = t,
                    a = i && !e.various ? (0, p.R)(e.id) : null;
                return { artist: e, name: e.name, separator: r, link: a };
            };
            var m = i(21010),
                f = i.n(m),
                v = i(17392),
                h = i(29504),
                x = i(91292),
                C = i(50987),
                g = i(7356),
                b = i(67618),
                A = i(78940),
                j = i(55693),
                S = i(58217);
            let y = (0, s.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: a, captionSize: s = 'm', allArtistsTitle: l, withCustomTooltip: o, hoverSettings: d } = e,
                        {
                            name: p,
                            link: _,
                            title: m,
                            ariaLabel: f,
                            tooltipText: y,
                            isTooltipEnabled: N,
                            handleNavigate: T,
                        } = ((e) => {
                            var t, i;
                            let { item: r, allArtistsTitle: a, withCustomTooltip: s } = e,
                                { formatMessage: l } = (0, C.A)(),
                                o = ((e, t) => {
                                    let { item: i, allArtistsTitle: r, withCustomTooltip: a } = e,
                                        s = r || i.name;
                                    return {
                                        ...i,
                                        title: a ? void 0 : s,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: s,
                                        isTooltipEnabled: !r && a,
                                    };
                                })({ item: r, allArtistsTitle: a, withCustomTooltip: s }, l),
                                {
                                    track: n,
                                    settings: { isMobile: d },
                                } = (0, u.g)(),
                                p = (0, A.Z)(null != (i = null == (t = o.link) ? void 0 : t.href) ? i : o.artist.url),
                                { sendNavigateSearchFeedback: _ } = (0, j.z)(),
                                m = (0, b.S)(),
                                f = (0, c.c)((e) => {
                                    (d && n.isOpened && n.close(), p(e));
                                }),
                                v = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: r, fullscreenPlayer: a, fullscreenVideoPlayer: s } = (0, u.g)(),
                                        { modal: l } = r;
                                    return (0, S.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), l.isOpened && (r.reset(), l.close()), a.isOpened && a.close());
                                        },
                                        onAfterHandled: () => {
                                            s.modal.isOpened && (s.modal.close(), s.reset());
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: o.artist, callback: f }),
                                h = (0, c.c)((e) => {
                                    (m({ to: g.AppScreen.ArtistScreen }), null == _ || _(), v(e));
                                });
                            return { ...o, handleNavigate: h };
                        })({ item: t, allArtistsTitle: l, withCustomTooltip: o });
                    return _
                        ? (0, r.jsx)(x.N, {
                              ..._,
                              'aria-label': f,
                              className: i,
                              onClick: T,
                              title: m,
                              'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, r.jsx)(n.m_, {
                                  enabled: N,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: y,
                                  hoverSettings: d,
                                  children: (0, r.jsx)(h.HL, { variant: 'span', type: 'entity', size: s, weight: 'medium', className: a, children: p }),
                              }),
                          })
                        : (0, r.jsx)(n.m_, {
                              enabled: N,
                              offsetOptions: 4,
                              placement: 'top',
                              text: y,
                              hoverSettings: d,
                              children: (0, r.jsx)(h.HL, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: s,
                                  weight: 'medium',
                                  className: a,
                                  title: m,
                                  'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: p,
                              }),
                          });
                }),
                N = (e) => {
                    let { group: t, linkClassName: i, captionClassName: a, captionSize: s, allArtistsTitle: o, withCustomTooltip: n, hoverSettings: d } = e;
                    return (0, r.jsxs)(r.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, r.jsx)(y, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: a,
                                captionSize: s,
                                allArtistsTitle: o,
                                withCustomTooltip: n,
                                hoverSettings: d,
                            }),
                            t.decomposed.map((e) =>
                                (0, r.jsxs)(
                                    l.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, r.jsx)(y, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: a,
                                                captionSize: s,
                                                allArtistsTitle: o,
                                                withCustomTooltip: n,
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
            var T = i(74648),
                I = i(65453);
            let w = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: s } = e;
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        ' ',
                        (0, r.jsx)(I.N, {
                            role: 'button',
                            href: '',
                            className: (0, a.$)(f().spoiler, i),
                            onClick: s,
                            rel: 'nofollow',
                            'data-test-id': v.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, r.jsx)(T.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var L = i(61013),
                k = i(87819),
                E = i(40634),
                P = i(48468),
                R = i.n(P);
            let M = (0, s.PA)((e) => {
                    let { label: t, artists: i, forwardRef: a } = e;
                    return (0, r.jsxs)(n.m_, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, k.safePolygon)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, r.jsx)('div', { ref: a, children: t }),
                            (0, r.jsx)(n.ZI, { className: R().tooltipContent, children: i.map((e) => (0, r.jsx)(E.V, { artist: e, className: R().artistItem }, e.id)) }),
                        ],
                    });
                }),
                O = (0, l.forwardRef)((e, t) => (0, r.jsx)(M, { forwardRef: t, ...e }));
            var D = i(19934),
                W = i(70396),
                z = i.n(W);
            let U = (0, s.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: s } = (0, C.A)();
                    return (0, r.jsx)(D.W1, {
                        isMobile: !0,
                        className: (0, a.$)(z().root, z().important),
                        label: t,
                        ariaLabel: s({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, r.jsx)(E.V, { artist: e }, e.id)),
                    });
                }),
                V = (0, s.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: a } = e,
                        [s, n] = (0, l.useState)(!1),
                        {
                            settings: { isMobile: d },
                        } = (0, u.g)(),
                        p = (0, c.c)(() => {
                            let e = a.current;
                            e && n(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        _ = (0, o.L)(() =>
                            (0, L.A)(() => {
                                p();
                            }, 100),
                        );
                    if (
                        ((0, l.useEffect)(
                            () => (
                                window.addEventListener('resize', _),
                                p(),
                                () => {
                                    window.removeEventListener('resize', _);
                                }
                            ),
                            [_, p],
                        ),
                        (0, l.useEffect)(() => {
                            p();
                        }, [t, p]),
                        0 !== t.length)
                    )
                        return (s || d) && (!d || 1 !== t.length) ? (d ? (0, r.jsx)(U, { artists: t, label: i }) : (0, r.jsx)(O, { artists: t, label: i })) : i;
                }),
                H = (0, s.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: s,
                            linkClassName: p,
                            captionClassName: m,
                            captionSize: v,
                            variant: h = 'breakAll',
                            spoilerComponent: x,
                            ...C
                        } = e,
                        g = ((e) => {
                            var t, i, r;
                            let { separator: a, visibleArtistsCount: s, withLink: o, withComposer: n, artistIdWithoutLink: d, withContextMenu: p } = e,
                                m = null != (t = e.artists) ? t : [],
                                f = null == (i = e.withAllArtistsTitle) || i,
                                v = null == (r = e.withCustomTooltip) || r,
                                h = (0, l.useRef)(null),
                                [x, C] = (0, l.useState)(!1),
                                {
                                    settings: { isMobile: g },
                                } = (0, u.g)(),
                                b = ((!g || 1 === m.length) && p) || !p,
                                A = ((e, t) => {
                                    var i, r, a;
                                    let s = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        l = null == (r = null == t ? void 0 : t.withLink) || r,
                                        o = null != (a = null == t ? void 0 : t.separator) ? a : ', ',
                                        n = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(o),
                                        { visibleArtists: d, hiddenArtistsCount: c } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: r } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => r || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: s, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: d.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: r, separator: a, isFirst: s } = t;
                                                return {
                                                    primary: _(e, { withLink: r, separator: s ? void 0 : a }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = a ? e.separator : '';
                                                        return _(e, { withLink: r, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: l && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: o, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: n,
                                        hiddenArtistsCount: c,
                                    };
                                })(m, { separator: a, visibleArtistsCount: x ? void 0 : s, withComposer: n, withLink: !!b && o, artistIdWithoutLink: d }),
                                j = f ? A.allArtistsTitle : '',
                                S = (0, c.c)((e) => {
                                    (C(!0), e.preventDefault());
                                });
                            return {
                                artists: m,
                                groups: A.groups,
                                hiddenArtistsCount: A.hiddenArtistsCount,
                                allArtistsTitle: j,
                                withCustomTooltip: v,
                                withContextMenu: p,
                                labelRef: h,
                                handleOnSpoilerClick: S,
                                isTooltipEnabled: !!j && v && !p && !g,
                                title: !j || v || p ? void 0 : j,
                            };
                        })(C),
                        b = (0, o.L)(() =>
                            g.hiddenArtistsCount <= 0
                                ? null
                                : (0, l.isValidElement)(x)
                                  ? x
                                  : (0, r.jsx)(w, { spoilerClassName: s, spoilerArtistsCount: g.hiddenArtistsCount, handleOnSpoilerClick: g.handleOnSpoilerClick }),
                        ),
                        A = (0, r.jsx)(n.m_, {
                            referenceRef: g.labelRef,
                            enabled: g.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: g.allArtistsTitle,
                            hoverSettings: d.V,
                            children: (0, r.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, a.$)(f().root, f()['root_variant_'.concat(h)], { [f().root_clamp]: i && i > 0, [f().ellipsis]: !i }, t),
                                title: g.title,
                                children: [
                                    g.groups.map((e) =>
                                        (0, r.jsx)(
                                            N,
                                            {
                                                group: e,
                                                linkClassName: p,
                                                captionClassName: m,
                                                captionSize: v,
                                                allArtistsTitle: g.allArtistsTitle,
                                                withCustomTooltip: g.withCustomTooltip,
                                                hoverSettings: d.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    b,
                                ],
                            }),
                        });
                    return g.withContextMenu ? (0, r.jsx)(V, { labelRef: g.labelRef, artists: g.artists, label: A }) : A;
                });
        },
        16717: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => l });
            var r = i(4370),
                a = i(34303),
                s = i(67174);
            let l = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    { href: i } = (0, s.u)(r.Z.video.href, { query: { [a.K.IDS]: e.join(','), [a.K.ACTIVE_INDEX]: String(t) } });
                return i;
            };
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18610: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => a });
            var r = i(53548);
            let a = () =>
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
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => r });
            let r = { delay: { open: 1e3, close: 0 } };
        },
        29831: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            var r = i(48987);
            let a = (e, t) => {
                let { seconds: i, hours: a, minutes: s } = (0, r.e)(e);
                return t({ id: 'time.hours-minutes-seconds' }, { hours: a, minutes: s, seconds: i });
            };
        },
        29832: (e, t, i) => {
            'use strict';
            i.d(t, { MN: () => c, hg: () => d });
            var r,
                a = i(53548),
                s = {
                    5881: (e, t, i) => {
                        function r() {
                            for (var e, t, i = 0, r = ''; i < arguments.length;)
                                (e = arguments[i++]) &&
                                    (t = (function e(t) {
                                        var i,
                                            r,
                                            a = '';
                                        if ('string' == typeof t || 'number' == typeof t) a += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (i = 0; i < t.length; i++) t[i] && (r = e(t[i])) && (a && (a += ' '), (a += r));
                                            else for (i in t) t[i] && (a && (a += ' '), (a += i));
                                        return a;
                                    })(e)) &&
                                    (r && (r += ' '), (r += t));
                            return r;
                        }
                        (i.r(t), i.d(t, { clsx: () => r, default: () => a }));
                        let a = r;
                    },
                    8765: (e, t, i) => {
                        (i.r(t), i.d(t, { default: () => r }));
                        let r = {
                            root: 'KL50tMDvfAdw_9MzcVht',
                            bottom: 'bL0wE1Bui8zpIZbvMVL3',
                            top: 'P6gOmyFtXyetUz0dqhF3',
                            bottom_left: 'RvWjZle1erRBXzJEF9Zj',
                            bottom_right: 'bBh7lvgdfF7bqNqlK78Q',
                            label: 'FgncHYHPDU14dLddn0wF',
                            controls: 'PBhQ1krUFiAybu_BS2YE',
                            controls_radius_default: 'cSCPJSa6Lx6OnpM4ljX9',
                            controls_radius_round: 'kHUOlGxOaBwL4P3jEBXU',
                            controls_visible: 'QZC5vQL9p11QsEkdkTtZ',
                        };
                    },
                    3550: (e, t, i) => {
                        (i.r(t), i.d(t, { default: () => r }));
                        let r = {
                            root: 'laBJlJAaqEVS0i_4Ot3l',
                            titleContainer: 'LmhA6nlLyzxwYIX31gYa',
                            wrapper: 'IO4kvpDGNI2J0CHwcKSf',
                            content: 'l8SktNpJd30JWp1owp_b',
                            content_left: 'Mb33JzAWx9EjbQAeScFt',
                            description: 'kbcBH9meMfY6Du_xQNnI',
                            content_center: 'Dp41JRuLGzwV3MHBYHMC',
                            content_right: 'eOsuNCgUirwAw16iUKLu',
                            title: 'FAmeEGy52GX1k0xZuPDn',
                            content_linesCount_1: 'Cfj1Wkh1bvQMCfk1mZwK',
                            content_linesCount_2: 'lV4OXsCTURC5K1s9Q5mx',
                            content_linesCount_3: 'PVBDIXF2RTUThmbNT9sV',
                            content_linesCount_4: 'ND4XIwkIYtNoU89EOISr',
                        };
                    },
                    4353: (e, t, i) => {
                        (i.r(t), i.d(t, { default: () => r }));
                        let r = { root: 'LizdJ2L0HW7JWOvPrfly' };
                    },
                    7319: (e, t, i) => {
                        (i.r(t), i.d(t, { default: () => r }));
                        let r = { root: 'eaYyesBmJL_NbkgoYR1c', focusable: 'uL1dD5rxgI4bPmfyMMe7' };
                    },
                    1246: (e, t, i) => {
                        (i.r(t), i.d(t, { default: () => r }));
                        let r = {
                            root_controls_xxs: 'tRaaBpDMg9Qu8v6gKjtn',
                            root_entity_xxs: 'M9zvtlcpLUVn6DKdcHhj',
                            root_text_xxs: 'ln0PYYwDmFnfYxCDJsFU',
                            root_controls_xs: 'n5AeWEsJC3_AYXcbK4Lt',
                            root_entity_xs: '__hrMKGmNbw54T54IUyh',
                            root_text_xs: 'SehSa7OyRpC2nzYTVb2Q',
                            root_controls_s: '_oBLf5gprWsKjCw4Ce58',
                            root_entity_s: 'mxSPe5xpZnie9gpIqacd',
                            root_text_s: 'Ai2iRN9elHpk_u5splD6',
                            root_controls_m: 'tk7ahHRDYXJMMB879KUA',
                            root_entity_m: 'Z_WIr2W8JU4MPQek3hgR',
                            root_text_m: 'g3qWNP6xl__7qxNmtrvd',
                            root_controls_l: 'grvxapJE3vGArOKDWf6n',
                            root_entity_l: 'Esj5A1UeSi4xV4tZ839D',
                            root_text_l: 'V3WU123oO65AxsprotU9',
                            root_weight_normal: 'ZYV27jeWd30QDXu4GhaH',
                            root_weight_medium: '_3_Mxw7Si7j2g4kWjlpR',
                            root_weight_bold: 'Vi7Rd0SZWqD17F0872TB',
                        };
                    },
                    2445: (e, t, i) => {
                        (i.r(t), i.d(t, { default: () => r }));
                        let r = {
                            root_size_xs: 'qJJ288377iHlWN_RXeEE',
                            root_size_s: '_sd8Q9d_Ttn0Ufe4ISWS',
                            root_size_m: 'Ctk8dbecq31Qh7isOJPQ',
                            root_size_l: 'M_Djh6ppIkCO3A2k_BTA',
                            root_size_xl: 'dtxlzGQMPAbM2MEndXWX',
                            root_size_xxl: 'IUb9XLplTAoZqne9rNUL',
                            root_size_xxxl: 'ZYZamUwql_rfFR4RpI2B',
                            root_size_xxxxl: 'ZBZyxow5njdq8z5dnRPY',
                            root_size_xxxxxl: 'WdvQQNwdDNCdRSwRkAtT',
                            root_weight_bold: 'nSU6fV9y80WrZEfafvww',
                            root_weight_black: 'KBeGPPK4DinQzAP41Y_N',
                        };
                    },
                    61: (e, t, i) => {
                        (i.r(t), i.d(t, { default: () => r }));
                        let r = {
                            root: '_MWOVuZRvUQdXKTMcOPx',
                            root_clamp: 'LezmJlldtbHWqU7l1950',
                            root_clamp_oneline: 'oyQL2RSmoNbNQf3Vc6YI',
                            root_clamp_multiline: 'jMyoZB5J9iZbzJmWOrF0',
                        };
                    },
                    9097: (e, t) => {
                        var i = Symbol.for('react.transitional.element');
                        function r(e, t, r) {
                            var a = null;
                            if ((void 0 !== r && (a = '' + r), void 0 !== t.key && (a = '' + t.key), 'key' in t))
                                for (var s in ((r = {}), t)) 'key' !== s && (r[s] = t[s]);
                            else r = t;
                            return { $$typeof: i, type: e, key: a, ref: void 0 !== (t = r.ref) ? t : null, props: r };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = r), (t.jsxs = r));
                    },
                    4377: (e, t, i) => {
                        e.exports = i(9097);
                    },
                    7742: function (e, t, i) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.CardControls = void 0));
                        let a = i(4377),
                            s = i(5881),
                            l = i(8532),
                            o = r(i(8765));
                        t.CardControls = (e) => {
                            let {
                                    className: t,
                                    playControl: i,
                                    likeControl: r,
                                    menuControl: n,
                                    pinControl: d,
                                    trailerControl: c,
                                    isVisible: u,
                                    radius: p = 'default',
                                    bottomContainerClassName: _,
                                    labelText: m,
                                } = e,
                                f = c || i,
                                v = n || r;
                            return (0, a.jsxs)('div', {
                                className: (0, s.clsx)(
                                    o.default.root,
                                    o.default.controls,
                                    { [o.default.controls_visible]: u },
                                    o.default['controls_radius_'.concat(p)],
                                    t,
                                ),
                                children: [
                                    (0, a.jsx)('div', { className: o.default.top, children: d }),
                                    (0, a.jsxs)('div', {
                                        className: (0, s.clsx)(o.default.bottom, _),
                                        children: [
                                            f && (0, a.jsxs)('div', { className: o.default.bottom_left, children: [c, i] }),
                                            v && (0, a.jsxs)('div', { className: o.default.bottom_right, children: [n, r] }),
                                        ],
                                    }),
                                    !!m && (0, a.jsx)(l.Label, { className: o.default.label, children: m }),
                                ],
                            });
                        };
                    },
                    7093: function (e, t, i) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.EntityCard = void 0));
                        let a = i(4377),
                            s = i(810),
                            l = i(5881),
                            o = i(8903),
                            n = i(6530),
                            d = r(i(3550)),
                            c = (e) => {
                                let {
                                    forwardRef: t,
                                    view: i,
                                    className: r,
                                    textPosition: s = 'left',
                                    contentLinesCount: c = 2,
                                    title: u,
                                    description: p,
                                    explicitMarkComponent: _,
                                    chart: m,
                                    children: f,
                                    srTitle: v,
                                    wrapperClassName: h,
                                    ...x
                                } = e;
                                return (0, a.jsxs)('div', {
                                    className: (0, l.clsx)(d.default.root, r),
                                    ref: t,
                                    ...x,
                                    children: [
                                        (0, a.jsx)(n.SROnly, { children: null != v ? v : u }),
                                        (0, a.jsx)('div', { className: d.default.viewContainer, children: i }),
                                        (0, a.jsxs)('div', {
                                            className: (0, l.clsx)(d.default.wrapper, h),
                                            children: [
                                                m,
                                                (0, a.jsxs)('div', {
                                                    className: (0, l.clsx)(
                                                        d.default.content,
                                                        d.default['content_'.concat(s)],
                                                        d.default['content_linesCount_'.concat(c)],
                                                    ),
                                                    children: [
                                                        u &&
                                                            (0, a.jsxs)('div', {
                                                                className: d.default.titleContainer,
                                                                children: [
                                                                    (0, a.jsx)(o.Caption, {
                                                                        className: d.default.title,
                                                                        variant: 'div',
                                                                        type: 'entity',
                                                                        size: 's',
                                                                        weight: 'medium',
                                                                        lineClamp: 2,
                                                                        children: u,
                                                                    }),
                                                                    _,
                                                                ],
                                                            }),
                                                        p,
                                                        f,
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                });
                            };
                        t.EntityCard = (0, s.forwardRef)((e, t) => (0, a.jsx)(c, { forwardRef: t, ...e }));
                    },
                    2018: function (e, t, i) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Label = void 0));
                        let a = i(4377),
                            s = i(5881),
                            l = i(8903),
                            o = r(i(4353));
                        t.Label = (e) => {
                            let { children: t, className: i, size: r = 's', ...n } = e;
                            return (0, a.jsx)(l.Caption, {
                                variant: 'div',
                                type: 'text',
                                size: r,
                                lineClamp: 1,
                                className: (0, s.clsx)(o.default.root, i),
                                ...n,
                                children: t,
                            });
                        };
                    },
                    8532: (e, t, i) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Label = void 0));
                        var r = i(2018);
                        Object.defineProperty(t, 'Label', {
                            enumerable: !0,
                            get: function () {
                                return r.Label;
                            },
                        });
                    },
                    5531: function (e, t, i) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.SROnly = void 0));
                        let a = i(4377),
                            s = i(5881),
                            l = i(810),
                            o = r(i(7319));
                        t.SROnly = (e) => {
                            let { className: t, focusable: i, children: r, ...n } = e,
                                d = (0, s.clsx)(o.default.root, { [o.default.focusable]: i }, t);
                            return (0, l.isValidElement)(r)
                                ? (0, l.cloneElement)(r, { ...n, className: (0, s.clsx)(d, r.props.className) })
                                : (0, a.jsx)('span', { className: d, ...n, children: r });
                        };
                    },
                    6530: (e, t, i) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.SROnly = void 0));
                        var r = i(5531);
                        Object.defineProperty(t, 'SROnly', {
                            enumerable: !0,
                            get: function () {
                                return r.SROnly;
                            },
                        });
                    },
                    3412: function (e, t, i) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Caption = t.CaptionComponent = void 0));
                        let a = i(4377),
                            s = i(5881),
                            l = i(810),
                            o = i(5987),
                            n = r(i(1246));
                        ((t.CaptionComponent = (e) => {
                            let { forwardRef: t, variant: i, type: r = 'text', size: l = 's', className: d, children: c, weight: u = 'medium', ...p } = e;
                            return (0, a.jsx)(o.Typography, {
                                variant: i,
                                ref: t,
                                className: (0, s.clsx)(n.default.root, n.default['root_'.concat(r, '_').concat(l)], n.default['root_weight_'.concat(u)], d),
                                ...p,
                                children: c,
                            });
                        }),
                            (t.Caption = (0, l.forwardRef)((e, i) => (0, a.jsx)(t.CaptionComponent, { forwardRef: i, ...e }))));
                    },
                    1641: function (e, t, i) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Heading = t.HeadingComponent = void 0));
                        let a = i(4377),
                            s = i(5881),
                            l = i(810),
                            o = i(5987),
                            n = r(i(2445));
                        ((t.HeadingComponent = (e) => {
                            let { forwardRef: t, variant: i, weight: r = 'bold', size: l = 's', className: d, children: c, ...u } = e;
                            return (0, a.jsx)(o.Typography, {
                                variant: i,
                                ref: t,
                                className: (0, s.clsx)(n.default.root, n.default['root_size_'.concat(l)], n.default['root_weight_'.concat(r)], d),
                                ...u,
                                children: c,
                            });
                        }),
                            (t.Heading = (0, l.forwardRef)((e, i) => (0, a.jsx)(t.HeadingComponent, { forwardRef: i, ...e }))));
                    },
                    5987: function (e, t, i) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Typography = t.TypographyComponent = void 0));
                        let a = i(4377),
                            s = i(5881),
                            l = i(810),
                            o = r(i(61));
                        function n(e) {
                            let { forwardRef: t, style: i, className: r, children: l, variant: n, lineClamp: d, ...c } = e,
                                u = d && 'string' == typeof l ? l : void 0;
                            return (0, a.jsx)(n, {
                                style: { ...i, WebkitLineClamp: d },
                                ref: t,
                                title: u,
                                className: (0, s.clsx)(
                                    o.default.root,
                                    { [o.default.root_clamp]: d && d > 0, [o.default.root_clamp_oneline]: d && 1 === d, [o.default.root_clamp_multiline]: d && d > 1 },
                                    r,
                                ),
                                ...c,
                                children: l,
                            });
                        }
                        ((t.TypographyComponent = n), (t.Typography = (0, l.forwardRef)((e, t) => (0, a.jsx)(n, { forwardRef: t, ...e }))));
                    },
                    8903: (e, t, i) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Heading = t.Caption = void 0));
                        var r = i(3412);
                        Object.defineProperty(t, 'Caption', {
                            enumerable: !0,
                            get: function () {
                                return r.Caption;
                            },
                        });
                        var a = i(1641);
                        Object.defineProperty(t, 'Heading', {
                            enumerable: !0,
                            get: function () {
                                return a.Heading;
                            },
                        });
                    },
                    810: (e) => {
                        e.exports = r || (r = i.t(a, 2));
                    },
                },
                l = {};
            function o(e) {
                var t = l[e];
                if (void 0 !== t) return t.exports;
                var i = (l[e] = { exports: {} });
                return (s[e].call(i.exports, i, i.exports, o), i.exports);
            }
            ((o.d = (e, t) => {
                for (var i in t) o.o(t, i) && !o.o(e, i) && Object.defineProperty(e, i, { enumerable: !0, get: t[i] });
            }),
                (o.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (o.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var n = {};
            (() => {
                (Object.defineProperty(n, 'X$', { value: !0 }), (n.kk = n.m7 = void 0));
                var e = o(7093);
                Object.defineProperty(n, 'm7', {
                    enumerable: !0,
                    get: function () {
                        return e.EntityCard;
                    },
                });
                var t = o(7742);
                Object.defineProperty(n, 'kk', {
                    enumerable: !0,
                    get: function () {
                        return t.CardControls;
                    },
                });
            })();
            var d = n.kk,
                c = n.m7;
            n.X$;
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
            i.d(t, { R: () => a });
            var r = i(67174);
            let a = (e) => (0, r.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => s });
            var r = i(53548);
            i(30282);
            var a = i(58390);
            let s = (e) => {
                let t = (0, a.usePathname)(),
                    [i, s] = (0, r.useState)(!1);
                ((0, r.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, r.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), s(!0));
                    }, [e, i, t]));
            };
        },
        38501: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => a });
            var r = i(72288);
            let a = () => {
                let {
                    settings: { isMobile: e },
                } = (0, r.g)();
                return !e;
            };
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => C });
            var r = i(88800),
                a = i(65724),
                s = i(84961),
                l = i(53548),
                o = i(7356),
                n = i(67618),
                d = i(17392),
                c = i(29993),
                u = i(90688),
                p = i(19934),
                _ = i(7555),
                m = i(29504),
                f = i(78940),
                v = i(72288),
                h = i(80932),
                x = i.n(h);
            let C = (0, s.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: s } = (0, v.g)(),
                    h = (0, f.Z)(t.url),
                    g = (0, n.S)(),
                    b = (0, l.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, r.jsx)(C, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    A = (0, c.c)((e) => {
                        (s.isOpened && s.close(), g({ to: o.AppScreen.ArtistScreen }), h(e));
                    });
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsxs)(p.Dr, {
                            className: (0, a.$)(x().root, i),
                            onClick: A,
                            'data-test-id': d.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, r.jsx)(_.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, r.jsx)(u._V, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, r.jsx)(m.HL, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        b,
                    ],
                });
            });
        },
        44318: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => o });
            var r = i(29993),
                a = i(72288),
                s = i(18610),
                l = i(16717);
            let o = () => {
                let { fullscreenVideoPlayer: e } = (0, a.g)(),
                    t = (0, s.p)();
                return (0, r.c)(function (i) {
                    let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    (e.setIds(i), e.setClipIndex(r), t((0, l.J)(i, r)), e.modal.open());
                });
            };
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
        54965: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => a });
            let r = (e, t) => (t > 0 ? Math.floor(e / t) : 0),
                a = (e, t) => {
                    let i = r(e, 3600),
                        a = r(e - 3600 * i, 60),
                        s = e - 3600 * i - 60 * a,
                        l = r(t || e, 3600) > 0,
                        o = [a, s];
                    return (l && o.unshift(i), o.map((e) => String(e).padStart(2, '0')).join(':'));
                };
        },
        64310: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => n });
            var r = i(88800),
                a = i(65724),
                s = i(19994),
                l = i(48082),
                o = i.n(l);
            let n = (e) => {
                let { className: t, textClassName: i, isActive: l } = e;
                return (0, r.jsx)('div', { className: (0, a.$)(o().root, t), children: (0, r.jsx)(s.W, { className: (0, a.$)(o().text, i), isActive: l, radius: 's' }) });
            };
        },
        64420: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => G }));
            var r = i(88800),
                a = i(58390),
                s = i(65724),
                l = i(84961),
                o = i(53548),
                n = i(50987),
                d = i(7356),
                c = i(65338),
                u = i(17392),
                p = i(29993),
                _ = i(29504),
                m = i(99279),
                f = i(96237),
                v = i(69323),
                h = i(77605),
                x = i(69630),
                C = i(91959),
                g = i(38501),
                b = i(98427),
                A = i(46422),
                j = i(44230),
                S = i(37670),
                y = i(72288),
                N = i(54320),
                T = i(19998),
                I = i(86790),
                w = i(60266),
                L = i(93317),
                k = i(79418),
                E = i(81685),
                P = i(30144),
                R = i(324),
                M = i(53073),
                O = i(83418),
                D = i(46511),
                W = i(57297),
                z = i(2218),
                U = i(77863),
                V = i(45383),
                H = i(98774);
            async function B(e, t) {
                var i, r, a;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let s = await (0, D.W)(t.locale),
                    l = s({ id: 'metadata.artist-clips-title' }, { artistName: e.artist.name }),
                    o = s({ id: 'metadata.artist-clips-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, H.G)(e.artist),
                    title: l,
                    description: o,
                    openGraph: (0, W.i)({
                        ogTitle: l,
                        ogDescription: o,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, O.v)({ host: t.host }),
                        siteName: s({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, z.H)({ cardType: U.W.SUMMARY_LARGE_IMAGE, title: l, description: o }),
                    facebook: (0, M.k)(),
                    appLinks: (0, R.X)({
                        additional: { ...t, url: null != (r = t.url) ? r : '', fullUrl: null != (a = t.fullUrl) ? a : '', host: t.host },
                        appName: s({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, V.S)('/artist/:artistId/videos', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            var F = i(27342),
                J = i(63512),
                Y = i(52949),
                K = i.n(Y);
            let Z = (0, l.PA)((e) => {
                var t, i;
                let { artistId: l, preloadedArtist: R, preloadedClips: M } = e,
                    {
                        artist: O,
                        settings: { isMobile: D },
                    } = (0, y.g)(),
                    { formatMessage: W } = (0, n.A)(),
                    { contentScrollRef: z, setContentScrollRef: U } = (0, j.g)(),
                    V = (0, A.W)(),
                    H = (0, g.d)();
                (0, C.S)({ artist: null == (t = O.meta) ? void 0 : t.artist, shouldHistoryBack: !0 });
                let Y = (0, p.c)((e) => {
                    O.clipsSubpage.getData({ artistId: l, page: e, pageSize: f.EV });
                });
                ((0, N.X)(O.clipsSubpage.pagesLoader, Y),
                    (0, J.G)(l),
                    (0, F._)(O, l),
                    (0, o.useEffect)(
                        () => () => {
                            O.clipsSubpage.reset();
                        },
                        [O, O.clipsSubpage],
                    ),
                    (0, S.J)(O.clipsSubpage.isResolved),
                    ((e) => {
                        var t;
                        let { fullscreenVideoPlayer: i } = (0, y.g)(),
                            r = null == e || null == (t = e.meta) ? void 0 : t.artist,
                            a = null == e ? void 0 : e.infoLoadingState.isLoading,
                            s = null == e ? void 0 : e.infoLoadingState.isRejected,
                            l = (0, o.useCallback)((e) => (s ? {} : r && !a ? B({ artist: (0, E.E)(r) }, e) : void 0), [r, a, s]);
                        (0, P.C)(i.modal.isOpened ? null : l);
                    })(O));
                let Z = O.clipsSubpage.isShimmerVisible ? 20 : O.clipsSubpage.items.length,
                    X = (0, o.useMemo)(() => ({ Footer: () => (0, r.jsx)(w.A, { children: (0, r.jsx)(I.w, { className: K().footer }) }) }), []),
                    G = (0, o.useMemo)(() => W({ id: 'page.artist-clips-header' }, { artistName: O.commonSubPage.artistName }), [O.commonSubPage.artistName, W]),
                    Q = [];
                return (O.clipsSubpage.isNeededToLoad && Q.push(O.clipsSubpage.getData({ artistId: l, page: 0, pageSize: f.EV, preloadedClips: M })),
                O.infoLoadingState.isNeededToLoad && Q.push(O.getInfo({ artistId: l, preloadedArtist: R })),
                Q.length && (0, o.use)(Promise.allSettled(Q)),
                (O.clipsSubpage.isNotFound || !H) && (0, a.notFound)(),
                null == (i = O.meta) ? void 0 : i.artist.isLegalRejected)
                    ? (0, r.jsx)(T.M, { data: O.meta.artist.resolvedModalData })
                    : O.clipsSubpage.isRejected
                      ? (0, r.jsx)(m.SomethingWentWrong, {})
                      : (0, r.jsx)(c.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: d.AppScreen.ArtistClips,
                            pageIdForFrom: b.b.ARTIST_CLIPS,
                            mainObjectId: l,
                            mainObjectType: d.DomainObjectType.Artist,
                            children: (0, r.jsx)(x.h, {
                                scrollElement: z,
                                outerTitle: G,
                                children: (0, r.jsxs)('div', {
                                    className: K().root,
                                    'data-test-id': u.Xk.artist.ARTIST_CLIPS_PAGE,
                                    children: [
                                        (0, r.jsx)(L.Y, {
                                            variant: L.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: V.canBack,
                                            children: (0, r.jsx)(_.DZ, { variant: 'h1', weight: 'bold', size: 'xl', lineClamp: 1, children: G }),
                                        }),
                                        (0, r.jsx)(k.$, {
                                            className: (0, s.$)(K().scrollContainer, K().important),
                                            listClassName: K().content,
                                            itemClassName: K().item,
                                            customComponents: X,
                                            itemContentCallback: (e) => {
                                                let t = O.clipsSubpage.items[e];
                                                return t ? (0, r.jsx)(v.F, { clip: t }, t.clipId) : (0, r.jsx)(h.k, { isActive: !0 });
                                            },
                                            totalCount: Z,
                                            onGetDataByPage: Y,
                                            pageSize: f.EV,
                                            totalRequests: O.clipsSubpage.requestsCount,
                                            handleRef: U,
                                            context: { listAriaLabel: W({ id: 'entity-names.artist-clips-list' }) },
                                            isMobileLayout: D,
                                            useWindowScroll: D,
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
            var X = i(21438);
            let G = () => {
                let e = (0, a.useSearchParams)().get('artistId');
                return ((e && (0, X.L)(e)) || (0, a.notFound)(), (0, r.jsx)(Z, { artistId: e }));
            };
        },
        69323: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => W });
            var r = i(88800),
                a = i(65724),
                s = i(55482),
                l = i(84961),
                o = i(53548),
                n = i(50987),
                d = i(35412),
                c = i(7356),
                u = i(67618),
                p = i(45149),
                _ = i(17392),
                m = i(18593),
                f = i(29993),
                v = i(29832),
                h = i(90688),
                x = i(7555),
                C = i(29504),
                g = i(13946),
                b = i(16717),
                A = i(44318),
                j = i(64284),
                S = i(98427),
                y = i(84384),
                N = i(54965),
                T = i(97361),
                I = i(99313),
                w = i(20585),
                L = i(39079),
                k = i(72288),
                E = i(90224),
                P = i(91292),
                R = i(16704),
                M = i(8299),
                O = i(90865),
                D = i.n(O);
            let W = (0, l.PA)((e) => {
                var t;
                let { titleClassName: i, artistLinkClassName: l, clip: O, withVideo: W = !0, artistIdWithoutLink: z, shouldOpenModalOnCardClick: U = !0 } = e,
                    { fullscreenVideoPlayer: V } = (0, k.g)(),
                    { formatMessage: H } = (0, n.A)(),
                    B = (0, A.C)(),
                    { from: F } = (0, y.f)({ pageId: S.b.VIDEO_PLAYER, contextId: V.state.contextId, contextType: m.K.Various, blockId: j.U.CLIPS }),
                    J = (0, T.P)(null != (t = O.duration) ? t : 0),
                    Y = (0, u.S)(),
                    K = (0, p.D)(),
                    Z = (0, o.useRef)(null),
                    X = W && O.previewUrl,
                    G = (0, f.c)(() => {
                        Z.current && ((Z.current.currentTime = 0), Z.current.play());
                    }),
                    Q = (0, o.useMemo)(() => (0, s.A)(G, 500), [G]),
                    q = (0, f.c)(() => {
                        var e;
                        null == (e = Z.current) || e.pause();
                    }),
                    $ = (0, o.useMemo)(() => V.ids.indexOf(O.clipId), [V, O.clipId]),
                    { isPlaying: ee, togglePlay: et } = (0, L.D)({
                        playContextParams: {
                            contextData: { type: m.K.Various, meta: { id: I.H.VARIOUS_CLIP_CONTEXT }, from: F },
                            queueParams: { index: $ },
                            entitiesData: V.entitiesData,
                            loadContextMeta: !1,
                        },
                        entityId: String(O.clipId),
                        sonataState: V.state,
                        playbackId: w.V.CLIP,
                    }),
                    ei = U ? O.url : (0, b.J)(V.ids, $),
                    er = (0, f.c)(() => {
                        U ? (B([O.clipId]), Y({ to: c.AppScreen.VideoScreen })) : ee || et();
                    }),
                    ea = (0, M.X)({ clip: O, callback: er }),
                    es = H({ id: 'entity-names.clip-name' }, { clipName: O.title }),
                    el = (0, o.useMemo)(
                        () =>
                            O.isAvailable
                                ? (0, r.jsxs)(x.t, {
                                      radius: 'm',
                                      className: (0, a.$)(D().view, D().cover),
                                      onMouseEnter: Q,
                                      onMouseLeave: q,
                                      onClick: ea,
                                      children: [
                                          X &&
                                              (0, r.jsx)('video', {
                                                  className: D().media,
                                                  ref: Z,
                                                  poster: O.thumbnail && (0, d.oZ)(O.thumbnail, 1280),
                                                  playsInline: !0,
                                                  muted: !0,
                                                  loop: !0,
                                                  'aria-hidden': !0,
                                                  children: (0, r.jsx)('source', { src: O.previewUrl, type: 'video/mp4' }),
                                              }),
                                          O.thumbnail &&
                                              (0, r.jsx)(h._V, {
                                                  className: D().image,
                                                  'aria-hidden': !0,
                                                  src: O.thumbnail,
                                                  fit: 'cover',
                                                  withAvatarReplace: !0,
                                                  size: 1280,
                                                  createUrlReplacer: d.oZ,
                                              }),
                                          void 0 !== O.duration &&
                                              (0, r.jsx)(C.HL, {
                                                  role: 'text',
                                                  'aria-label': J,
                                                  variant: 'span',
                                                  className: D().duration,
                                                  type: 'entity',
                                                  size: 'xs',
                                                  weight: 'medium',
                                                  children: (0, r.jsx)('span', { 'aria-hidden': 'true', children: (0, N.E)(O.duration, O.duration) }),
                                              }),
                                          (0, r.jsx)(R.D, { variant: 'filled', className: D().playButton, onClick: ea, iconSize: 'xl' }),
                                      ],
                                  })
                                : (0, r.jsx)(x.t, {
                                      radius: 'm',
                                      className: D().unavailableCover,
                                      children: (0, r.jsx)(h.Ab, { className: D().image, iconVariant: 'unavailable', 'data-test-id': _.S7.ENTITY_COVER_FALLBACK_IMAGE }),
                                  }),
                        [J, O.isAvailable, O.thumbnail, O.previewUrl, O.duration, Q, q, ea, X],
                    ),
                    eo = (0, o.useMemo)(
                        () =>
                            O.hasArtists
                                ? (0, r.jsx)(
                                      g.i,
                                      { linkClassName: (0, a.$)(D().artistLink, l), artists: O.artists, lineClamp: 1, withAllArtistsTitle: !0, artistIdWithoutLink: z },
                                      O.getKey('SeparatedArtists'),
                                  )
                                : null,
                        [z, O, l],
                    );
                return (0, r.jsx)(v.MN, {
                    ref: K,
                    className: D().root,
                    explicitMarkComponent:
                        O.explicitDisclaimer &&
                        (0, r.jsx)(E.N, { getDescriptionTexts: O.getDescriptionTexts, variant: O.explicitDisclaimer, size: 'xxs' }, O.getKey('ExplicitMarkIcon')),
                    'aria-label': es,
                    srTitle: (0, r.jsx)(P.N, { className: D().srTitleLink, href: ei, onClick: ea, children: es }),
                    title: (0, r.jsxs)(
                        C.HL,
                        {
                            className: (0, a.$)(D().title, i),
                            variant: 'div',
                            type: 'entity',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            'aria-hidden': !0,
                            children: [
                                (0, r.jsx)(P.N, {
                                    className: D().titleLink,
                                    href: ei,
                                    tabIndex: -1,
                                    'aria-label': es,
                                    onClick: ea,
                                    'data-test-id': _.Kq.clip.CLIP_META_TITLE,
                                    children: O.title,
                                }),
                                O.version && (0, r.jsx)(C.HL, { className: D().version, variant: 'span', children: ' '.concat(O.version) }),
                            ],
                        },
                        O.getKey('Title'),
                    ),
                    view: el,
                    description: eo,
                    'data-test-id': _.Kq.clip.CLIP_CARD,
                });
            });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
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
            i.d(t, { k: () => n });
            var r = i(88800),
                a = i(19994),
                s = i(64310),
                l = i(76827),
                o = i.n(l);
            let n = (e) => {
                let { isActive: t } = e;
                return (0, r.jsxs)('div', {
                    className: o().root,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    children: [
                        (0, r.jsx)(a.W, { isActive: t, className: o().cover, radius: 'l' }),
                        (0, r.jsx)(s.n, { isActive: t, className: o().title }),
                        (0, r.jsx)(s.n, { isActive: t, className: o().text }),
                    ],
                });
            };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => f });
            var r = i(88800),
                a = i(65724),
                s = i(84961),
                l = i(53548),
                o = i(50987),
                n = i(17392),
                d = i(52300),
                c = i(62837),
                u = i(72288),
                p = i(94398),
                _ = i(17332),
                m = i.n(_);
            let f = (0, s.PA)((e) => {
                let { className: t, getDescriptionTexts: i, trackId: s, containerClassName: _, variant: f, // for PulseSync: BEGIN accept custom native disclaimer icons
                iconVariant: iconOverride
                // for PulseSync: END accept custom native disclaimer icons
                , size: v = 'xxxs', ...h } = e,
                    { formatMessage: x } = (0, o.A)(),
                    {
                        settings: { isMobile: C },
                    } = (0, u.g)(),
                    [g, b] = (0, l.useState)(null);
                (0, l.useEffect)(() => {
                    i && i().then(b);
                }, [i, s]);
                let {
                    iconVariant: A,
                    descriptionText: j,
                    isTooltipEnabled: S,
                    ariaLabel: y,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: r, isMobile: a } = e,
                        s = (null == r ? void 0 : r.join('\n')) || '';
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
                        descriptionText: s,
                        isTooltipEnabled: !!(null == r ? void 0 : r.length) && !a,
                        ariaLabel: s.length > 0 ? s : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: f, descriptionTexts: g, isMobile: C }, x);
                return (0, r.jsx)(p.k, {
                    description: j,
                    placement: 'bottom-start',
                    enabled: S,
                    children: (0, r.jsx)('span', {
                        className: _,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            f === c.JU.SUBSTITUTED
                                ? (0, r.jsxs)('svg', {
                                      className: (0, a.$)(m().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': y,
                                      style: { width: 'var(--ym-icon-size-'.concat(v, ')'), height: 'var(--ym-icon-size-'.concat(v, ')') },
                                      ...h,
                                      'data-test-id': n.S7.EXPLICIT_MARK_ICON,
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
                                : (0, r.jsx)(d.I, {
                                      className: (0, a.$)(m().explicitMark, t),
                                      'aria-label': y,
                                      variant: iconOverride ? (d.resolveIcon(iconOverride)?.variant ?? 'exclamation') : A,
                                      size: iconOverride ? (d.resolveIcon(iconOverride)?.size ?? v) : v,
                                      style: iconOverride ? { width: `var(--ym-icon-size-${v})`, height: `var(--ym-icon-size-${v})` } : undefined,
                                      ...h,
                                      'data-test-id': n.S7.EXPLICIT_MARK_ICON,
                                  }),
                        // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        90842: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 64420));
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
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => c });
            var r = i(88800),
                a = i(17392),
                s = i(17610),
                l = i(29504),
                o = i(37438),
                n = i.n(o);
            let d = { padding: 8 },
                c = (e) => {
                    let { description: t, enabled: i, title: o, placement: c = 'top', children: u } = e;
                    return (0, r.jsxs)(s.m_, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: d,
                        flipOptions: d,
                        placement: c,
                        children: [
                            u,
                            (0, r.jsx)(s.ZI, {
                                className: n().root,
                                'data-test-id': a.S7.TOOLTIP_WITH_TITLE,
                                children: (0, r.jsxs)('div', {
                                    className: n().text,
                                    children: [
                                        o && (0, r.jsx)(l.HL, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: o }),
                                        (0, r.jsx)(l.HL, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: n().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        97361: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => s });
            var r = i(50987),
                a = i(29831);
            let s = (e) => {
                let { formatMessage: t } = (0, r.A)();
                return (0, a.j)(e, t);
            };
        },
        99313: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => r });
            var r = (function (e) {
                return ((e.VARIOUS_CLIP_CONTEXT = 'various-clip-context'), e);
            })({});
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 2828, 8809, 4988, 9541, 8546, 6220, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 5151, 2837, 9202, 8373, 4732, 9087, 1598, 1928,
                943, 9124, 900, 9934, 2470, 7670, 3878, 763, 2670, 7358,
            ],
            () => e((e.s = 90842)),
        ),
            (_N_E = e.O()));
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7010],
    {
        3125: (e) => {
            e.exports = { popover: 'AlbumDonationMenu_popover__Fswfa' };
        },
        5925: (e) => {
            e.exports = {
                root: 'CommonAlbumPage_root__E8c_3',
                content: 'CommonAlbumPage_content__vRSnu',
                scrollContent: 'CommonAlbumPage_scrollContent__0XS83',
                header: 'CommonAlbumPage_header__jS_be',
                text: 'CommonAlbumPage_text__kqBSb',
                footerContainer: 'CommonAlbumPage_footerContainer__JvjKN',
                footer: 'CommonAlbumPage_footer__dBXP4',
                averageColorBackground: 'CommonAlbumPage_averageColorBackground__hs1_3',
                virtualScroll: 'CommonAlbumPage_virtualScroll__Sc_gs',
                virtualItem: 'CommonAlbumPage_virtualItem__yhvPB',
                label: 'CommonAlbumPage_label__TErtx',
                labelLinkContainer: 'CommonAlbumPage_labelLinkContainer__fk6OB',
                labelLink: 'CommonAlbumPage_labelLink__v4EnM',
                important: 'CommonAlbumPage_important__GXaZH',
            };
        },
        6668: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => s });
            var i = a(53548),
                l = a(18755);
            let s = () => {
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
                    (0, l.c)((t, a) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, a), a)))
                );
            };
        },
        7628: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => b });
            var i = a(88800),
                l = a(74648),
                s = a(58390),
                r = a(17392),
                o = a(18755),
                n = a(31006),
                d = a(24767),
                c = a(99890),
                u = a(4086),
                m = a(41928);
            let b = (e) => {
                let { size: t = 'm', variant: a = 'default', color: b = 'primary', withRipple: p = !0, buttonText: v, isBlock: h, key: x, className: _ } = e,
                    j = (0, s.useRouter)(),
                    A = (0, m.N)().get(u.QG),
                    g = (0, o.c)(() => {
                        A.authorizationUrl && ((0, c.uV)({ stage: 'attempt-start', trigger: 'user' }), j.push(A.authorizationUrl));
                    });
                return (0, i.jsx)(
                    n.t,
                    {
                        onClick: g,
                        className: _,
                        isBlock: h,
                        color: b,
                        variant: a,
                        size: t,
                        radius: 'xxxl',
                        withRipple: p,
                        'data-test-id': r.S7.UNAUTHORIZED_BUTTON,
                        children: v || (0, i.jsx)(d.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, i.jsx)(l.A, { id: 'authorization.enter-button' }) }),
                    },
                    x,
                );
            };
        },
        10270: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => d });
            var i = a(56949),
                l = a(53548),
                s = a(18755),
                r = a(44230),
                o = a(72288);
            let n = { width: 400, height: 400 },
                d = (e) => {
                    let { count: t, getEstimateSize: a, getItemKey: d, gap: c, containerRef: u, overscan: m = 2, useVirtualizerMeasurement: b } = e,
                        {
                            settings: { isMobile: p },
                        } = (0, o.g)(),
                        { contentScrollRef: v } = (0, r.g)(),
                        h = (0, l.useRef)(new Map()),
                        x = (0, l.useRef)(void 0),
                        _ = {
                            count: t,
                            gap: c,
                            getItemKey: d,
                            estimateSize: (e) => {
                                let t = h.current.get(String(e));
                                return null != t ? t : a(e);
                            },
                            overscan: m,
                            initialRect: n,
                            isScrollingResetDelay: 50,
                            scrollMargin: ((e, t, a, i) => {
                                if (!t) return 0;
                                let l = t.getBoundingClientRect().top;
                                return e && 1 ? l + window.scrollY : !e && a ? l - (i ? a.getBoundingClientRect().top + a.clientTop : 0) + a.scrollTop : 0;
                            })(p, u, v, b),
                        },
                        j = (0, i.XW)(_),
                        A = (0, i.Te)({ ..._, getScrollElement: () => v, initialOffset: null == v ? void 0 : v.scrollTop }),
                        g = p ? j : A;
                    b &&
                        (g.shouldAdjustScrollPositionOnItemSizeChange = (e) => {
                            let { scrollElement: t } = g;
                            if (!t) return !1;
                            let a = 'scrollY' in t ? t.scrollY : t.scrollTop;
                            return e.start < a && e.end <= a;
                        });
                    let y = (0, s.c)(() => {
                        g.measure();
                    });
                    return (
                        (0, l.useEffect)(() => {
                            b ||
                                x.current ||
                                (x.current = new ResizeObserver((e) => {
                                    let t = !1;
                                    (e.forEach((e) => {
                                        let a = e.target.getAttribute('data-index');
                                        if (e.target && a) {
                                            let i = e.contentRect.height;
                                            i && i !== h.current.get(a) && (h.current.set(a, e.contentRect.height), (t = !0));
                                        }
                                    }),
                                        t && y());
                                }));
                        }, [y, b]),
                        { virtualizer: g, resizeObserver: x.current }
                    );
                };
        },
        10325: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => l });
            var i = a(43522);
            let l = (e) => {
                var t, a;
                return null != (a = null == (t = (0, i.j)()) ? void 0 : t.get(e)) ? a : null;
            };
        },
        12533: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => i });
            let i = (e, t) => {
                let [a, i] = e.split('?'),
                    l = new URLSearchParams(i || '');
                for (let [e, a] of new URLSearchParams(t).entries()) l.set(e, a);
                let s = l.toString();
                return ''.concat(a).concat(s ? '?'.concat(s) : '');
            };
        },
        13012: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => l });
            var i = a(19049);
            function l(e, t) {
                var a;
                return (0, i.Y)(e, null != (a = null == t ? void 0 : t.maxLength) ? a : 48, !!(null == t ? void 0 : t.truncateByLastSpace));
            }
        },
        14347: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => v });
            var i = a(88800),
                l = a(84961),
                s = a(53548),
                r = a(17392),
                o = a(39079),
                n = a(98644),
                d = a(73805),
                c = a(15232),
                u = a(99479),
                m = a(56712),
                b = a(33133),
                p = a.n(b);
            let v = (0, l.PA)((e) => {
                let { track: t, albumArtists: a, position: l, playContextParams: b, withLightning: v } = e,
                    h = (0, o.D)({ playContextParams: b, entityId: t.entityId }),
                    x = (0, s.useCallback)((e) => (0, i.jsx)(u.G, { track: t, position: l, className: p().playButtonCell, ...e }), [t, l]);
                return (0, i.jsx)(m.C, {
                    track: t,
                    withLightning: v,
                    meta: (0, i.jsx)(c.j, { variant: n.X.ALBUM, albumArtists: a, track: t, withSavingQueryParams: !0 }),
                    playButtonCellRender: x,
                    controls: (0, i.jsx)(d.Q, { withLightning: v, track: t, className: p().controlsBarCell, utmLink: b.contextData.utmLink }),
                    ...h,
                    'data-test-id': r.Kq.track.TRACK_ALBUM,
                });
            });
        },
        14912: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => l });
            var i = a(53548);
            let l = () =>
                (0, i.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
        },
        19998: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => N });
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                r = a(53548),
                o = a(74648),
                n = a(17392),
                d = a(18755),
                c = a(31006),
                u = a(97674),
                m = a(24767),
                b = a(4086),
                p = a(41928),
                v = a(97434),
                h = a(46422),
                x = a(4370),
                _ = a(78940),
                j = a(72288),
                A = a(85587),
                g = a(15253),
                y = a(90224),
                f = a(91292),
                k = a(28806),
                C = a.n(k);
            let T = {
                    [A.n.ALBUM]: (0, i.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [A.n.PODCAST]: (0, i.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [A.n.ARTIST]: (0, i.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [A.n.TRACK]: (0, i.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [A.n.AUDIOBOOK]: (0, i.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [A.n.CLIP]: (0, i.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                N = (0, s.PA)((e) => {
                    var t;
                    let { titleId: a, modalState: s, data: k, onClose: N, className: P } = e,
                        I = null != k ? k : null == s ? void 0 : s.modalData,
                        L = (null == s ? void 0 : s.type) === A.Z.CONTENT_RESTRICTION ? s.contentRestrictionMark : null,
                        S = (0, h.W)(),
                        B = (0, _.Z)(x.Z.main.href),
                        E = (0, _.Z)(x.Z.settings.href),
                        { track: O, fullscreenPlayer: w, fullscreenVideoPlayer: R } = (0, j.g)(),
                        M = (0, p.N)().get(b.U2),
                        D = (0, d.c)(() => {
                            if (N) return N();
                            (S.canBack && S.back(), B());
                        }),
                        U = !L && (null == I || null == (t = I.details) ? void 0 : t.url) && I.details.text,
                        z = (0, d.c)(() => {
                            (null == N || N(), O.close(), w.close(), R.modal.isOpened && R.closeAndReset(), E());
                        }),
                        H = (0, d.c)(() => {
                            var e;
                            null == s || s.setConfirmUnsafeDisclaimer(!0);
                            let t = M.get(g.c.ExEx),
                                a = new Date(),
                                i = a.setMinutes(a.getMinutes() + 15),
                                l =
                                    null != (e = null == s ? void 0 : s.entityKey)
                                        ? e
                                        : ''.concat(null == s ? void 0 : s.entityType, '_').concat(null == s ? void 0 : s.entityId);
                            (t ? M.set(g.c.ExEx, [...t, l], { expires: new Date(i) }) : M.set(g.c.ExEx, [l], { expires: new Date(i) }),
                                null == N || N(),
                                (null == s ? void 0 : s.onDisclaimerConfirmHandler) && s.onDisclaimerConfirmHandler());
                        }),
                        X = (0, v.W)(s, N);
                    (0, r.useEffect)(
                        () => () => {
                            null == s || s.reset();
                        },
                        [s],
                    );
                    let V = (0, r.useMemo)(() => {
                            if (!L) return null;
                            let e = (0, i.jsx)(y.N, { variant: L, containerClassName: C().mark, className: C().markIcon });
                            return {
                                title: (0, i.jsx)(o.A, { id: 'extra-explicit.child-restriction-title' }),
                                description: (0, i.jsx)(o.A, { id: 'extra-explicit.child-restriction-description', values: { mark: e } }),
                                buttonLabel: (0, i.jsx)(o.A, { id: 'extra-explicit.child-restriction-open-settings' }),
                                onButtonClick: z,
                            };
                        }, [L, z]),
                        F = (0, r.useMemo)(() => {
                            if (I || V) {
                                var e, t, s, r;
                                return (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(u.t, {
                                            id: a,
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, l.$)(C().title, C().text),
                                            'data-test-id': n.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: null != (s = null == V ? void 0 : V.title) ? s : null == I ? void 0 : I.title,
                                        }),
                                        (0, i.jsx)(m.t, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: C().text,
                                            'data-test-id': n.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: null != (r = null == V ? void 0 : V.description) ? r : null == I ? void 0 : I.description,
                                        }),
                                        U &&
                                            (0, i.jsx)(f.N, {
                                                href: null == I || null == (e = I.details) ? void 0 : e.url,
                                                className: C().link,
                                                children: (0, i.jsx)(m.t, {
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'normal',
                                                    children: null == I || null == (t = I.details) ? void 0 : t.text,
                                                }),
                                            }),
                                    ],
                                });
                            }
                            return null;
                        }, [V, I, U, a]),
                        K = (0, r.useMemo)(() => {
                            var e, t;
                            return (null == s ? void 0 : s.type) === A.Z.UNSAFE
                                ? (0, i.jsxs)('div', {
                                      className: C().buttons,
                                      children: [
                                          (0, i.jsx)(c.t, {
                                              color: 'primary',
                                              onClick: X,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: C().button,
                                              'data-test-id': n.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, i.jsx)(o.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                          }),
                                          (0, i.jsx)(c.t, {
                                              color: 'secondary',
                                              onClick: H,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: C().button,
                                              'data-test-id': n.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                              children: s.entityType && T[s.entityType],
                                          }),
                                      ],
                                  })
                                : (0, i.jsx)('div', {
                                      className: C().buttons,
                                      children: (0, i.jsx)(c.t, {
                                          color: 'primary',
                                          onClick: null != (e = null == V ? void 0 : V.onButtonClick) ? e : D,
                                          size: 'l',
                                          radius: 'xxxl',
                                          className: C().button,
                                          'data-test-id': n.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                          children: null != (t = null == V ? void 0 : V.buttonLabel) ? t : (0, i.jsx)(o.A, { id: 'interface-actions.confirm' }),
                                      }),
                                  });
                        }, [V, H, null == s ? void 0 : s.entityType, null == s ? void 0 : s.type, D, X]);
                    return (0, i.jsx)('div', {
                        className: (0, l.$)(C().root, P),
                        'data-test-id': n.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, i.jsxs)('div', { className: C().container, children: [F, K] }),
                    });
                });
        },
        20012: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => i });
            var i = (function (e) {
                return ((e.TRACK = 'track'), (e.TEXT = 'text'), e);
            })({});
        },
        20775: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => l });
            var i = a(62837);
            let l = (e, t) => !e && !!(t && (0, i.Ve)(t, i.Yw.MODAL));
        },
        21438: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => l });
            let i = /^(0|[1-9]\d*)$/;
            function l(e) {
                return void 0 !== e && !(e.length > 40) && i.test(e);
            }
        },
        22126: (e) => {
            e.exports = {
                menuControl: 'PageHeaderAlbumControls_menuControl__wlqyr',
                likeControl: 'PageHeaderAlbumControls_likeControl__eohAO',
                pinOrDonationControl: 'PageHeaderAlbumControls_pinOrDonationControl__3aFUW',
                trailerControl: 'PageHeaderAlbumControls_trailerControl___HcW0',
            };
        },
        23717: (e) => {
            e.exports = {
                root: 'DonationCarousel_root__Uejjw',
                controls: 'DonationCarousel_controls__anVvP',
                item: 'DonationCarousel_item__89_B6',
                important: 'DonationCarousel_important__Y52Es',
            };
        },
        27076: (e) => {
            e.exports = {
                root: 'Offline_root__IxjsY',
                container: 'Offline_container__2V5Vo',
                icon: 'Offline_icon__jDmpJ',
                title: 'Offline_title__Y2CtW',
                text: 'Offline_text__Nhult',
                buttons: 'Offline_buttons__ZOFI7',
                button: 'Offline_button__QSA_j',
            };
        },
        27395: (e, t, a) => {
            'use strict';
            a.d(t, { Rk: () => o, VN: () => s, nd: () => r, vY: () => l });
            var i = a(70025);
            let l = 10,
                s = 1,
                r = [i.O.ABOUT, i.O.TRACKS],
                o = 5;
        },
        27533: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => i });
            let i = (e) => {
                let t = Math.floor(e / 1e3),
                    a = Math.floor(t / 3600),
                    i = Math.floor((t % 3600) / 60),
                    l = t % 60,
                    s = 'PT';
                return (a > 0 && (s += ''.concat(a, 'H')), i > 0 && (s += ''.concat(i, 'M')), (l > 0 || 'PT' === s) && (s += ''.concat(l, 'S')), s);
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
        29201: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => l });
            var i = a(56018);
            let l = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, i.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        31532: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => i });
            let i = (e) => {
                var t;
                if (null == e ? void 0 : e.isForeignAgent) return null == (t = e.resolvedForeignAgentData) ? void 0 : t.title;
            };
        },
        31946: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => l });
            var i = a(67174);
            let l = (e) => (0, i.u)('/label/:labelId', { params: { labelId: e } });
        },
        33133: (e) => {
            e.exports = { playButtonCell: 'TrackAlbum_playButtonCell__pLJte', controlsBarCell: 'TrackAlbum_controlsBarCell__XUUCc' };
        },
        36232: (e) => {
            e.exports = {
                root_hoverable: 'PageHeaderCover_root_hoverable__WF_BH',
                coverImage: 'PageHeaderCover_coverImage__i0wBv',
                coverImage_hoverable: 'PageHeaderCover_coverImage_hoverable__9XZK7',
                coverButton: 'PageHeaderCover_coverButton__3zeub',
                coverButton_hoverable: 'PageHeaderCover_coverButton_hoverable__hS1Gq',
                plusBadge: 'PageHeaderCover_plusBadge__O09t4',
            };
        },
        38628: (e) => {
            e.exports = {
                tabCarousel: 'NonMusicContent_tabCarousel__EBHWC',
                tab: 'NonMusicContent_tab__LIh_U',
                contentAbout: 'NonMusicContent_contentAbout__BMIP5',
                infoBlock: 'NonMusicContent_infoBlock__IyjXA',
                infoTitle: 'NonMusicContent_infoTitle__Wf9EC',
                lastEpisodes: 'NonMusicContent_lastEpisodes__Xa8Xp',
                label: 'NonMusicContent_label__9GlIS',
            };
        },
        41578: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => c });
            var i = a(53548),
                l = a(58390),
                s = a(8655),
                r = a(69704),
                o = a(12533),
                n = a(34303);
            let d = { [s.S.Light]: 'yandex_music', [s.S.Dark]: 'yandex_music_dark' },
                c = () => {
                    let e = (0, l.useSearchParams)(),
                        { theme: t } = (0, r.W)();
                    return (0, i.useCallback)(
                        (a) => {
                            if (!t) return a;
                            let i = new URLSearchParams(e);
                            i.set('wl', d[t]);
                            let l = e.get(n.K.UTM_CAMPAIGN);
                            return (l && i.set('meta', 'campaignid_'.concat(l)), (0, o.C)(a, i));
                        },
                        [t, e],
                    );
                };
        },
        44440: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => i });
            let i = (e, t) => {
                let a = new URL(window.location.href),
                    i = a.searchParams;
                return (i.set(e, t), (a.search = i.toString()), a.toString());
            };
        },
        46474: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => c });
            var i = a(53548),
                l = a(18755),
                s = a(72288);
            a(97956);
            var r = a(34303),
                o = a(67174),
                n = (a(10325), a(43522)),
                d = (a(44440), a(14912));
            let c = () => {
                let {
                        experiments: e,
                        user: {
                            account: {
                                data: { hasPlus: t },
                            },
                        },
                    } = (0, s.g)(),
                    a = (0, d.X)(),
                    c = (0, i.useCallback)(() => {}, [!1]),
                    u = (0, l.c)((e, t) => {}),
                    m = (0, l.c)(() => {
                        let e = (0, n.j)();
                        if (null === e) return;
                        e.delete(r.K.CLID);
                        let t = new URL(window.location.href);
                        ((t.search = e.toString()), a(t.toString()));
                    }),
                    b = (0, l.c)((e, t) => {
                        if (!e || !t) return;
                        let a = c();
                        if (!a) return;
                        let { parsedClid: i } = a;
                        return t === i.albumId && e.clid === i.cpa.clid && e.artistId === i.cpa.artistId;
                    }),
                    p = (0, l.c)((e) => {
                        let t = c();
                        return (null == t ? void 0 : t.parsedClid.albumId) === e;
                    }),
                    v = (0, l.c)((e, t) => {
                        let a = c();
                        if (!a || a.parsedClid.albumId !== e) return t;
                        let { href: i } = (0, o.u)(t, { query: { [r.K.CLID]: a.queryClid } });
                        return i;
                    });
                return {
                    isCPAEnabled: !1,
                    getClidFromQuery: c,
                    setClidToQuery: u,
                    deleteClidFromQuery: m,
                    checkIsValidClid: b,
                    getAlbumUrlWithSavedClid: v,
                    checkIsCurrentAlbumPage: p,
                };
            };
        },
        47958: (e) => {
            e.exports = { root: 'PageHeaderAlbumActionButton_root__P_wcL' };
        },
        48082: (e) => {
            e.exports = { root: 'TextShimmer_root__qqWug', text: 'TextShimmer_text__z8oN9' };
        },
        52589: (e) => {
            e.exports = {
                meta: 'PageHeaderNonMusic_meta__9DQPy',
                infoNote: 'PageHeaderNonMusic_infoNote__7xbV5',
                infoNoteIcon: 'PageHeaderNonMusic_infoNoteIcon__VDK7_',
                infoNoteText: 'PageHeaderNonMusic_infoNoteText__DCQq8',
                plusPaywallButton: 'PageHeaderNonMusic_plusPaywallButton__O7Tx_',
                controls_withPaywallButton: 'PageHeaderNonMusic_controls_withPaywallButton__Csp5U',
                booksLogo: 'PageHeaderNonMusic_booksLogo__4_TgU',
                controlsBlock: 'PageHeaderNonMusic_controlsBlock__jta99',
                controlsBlock_withPaywallButton: 'PageHeaderNonMusic_controlsBlock_withPaywallButton__vngBY',
            };
        },
        52632: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => d });
            var i = a(88800),
                l = a(65724),
                s = a(1952),
                r = a(90285),
                o = a.n(r);
            let n = (e) => {
                    let { isActive: t } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(o().shimmer, o().donation),
                        children: [
                            (0, i.jsx)(s.W, { isActive: t, radius: 'round', className: o().shimmerCover }),
                            (0, i.jsxs)('div', {
                                className: o().shimmerContainer,
                                children: [
                                    (0, i.jsxs)('div', {
                                        className: o().shimmerText,
                                        children: [
                                            (0, i.jsx)(s.W, { isActive: t, radius: 'xxxl', className: o().shimmerArtist }),
                                            (0, i.jsx)(s.W, { isActive: t, radius: 'xxxl', className: o().shimmerGoal }),
                                        ],
                                    }),
                                    (0, i.jsx)(s.W, { isActive: t, radius: 'xxxl', className: o().shimmerButton }),
                                ],
                            }),
                        ],
                    });
                },
                d = (e) => Array.from({ length: 10 }, (t, a) => (0, i.jsx)(n, { isActive: e }, a));
        },
        53643: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => o });
            var i = a(53470),
                l = a(84188),
                s = a(72288),
                r = a(51611);
            let o = () => {
                let { language: e } = (0, r.h)(),
                    {
                        user: {
                            account: {
                                data: { userSessionRegionIso: t },
                            },
                        },
                    } = (0, s.g)();
                return 'kz' === t ? (e === i.$.RU || e === i.$.KK ? l.Sz.RU : l.Sz.EN) : 'uz' === t ? l.Sz.EN : e === i.$.RU ? l.Sz.RU : l.Sz.EN;
            };
        },
        56018: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => l });
            let i = new Set(Object.values(a(6801).M)),
                l = (e) => 'string' == typeof e && i.has(e);
        },
        58933: (e) => {
            e.exports = { root: 'Shimmer_root__NvUMY' };
        },
        59918: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => s });
            var i = a(41039),
                l = a(29201);
            let s = (e) => {
                var t, a, s, r, o;
                return e
                    ? {
                          id: e.id,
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
                                            disclaimers: (0, l.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '', type: i.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          derivedColors: { accent: '', average: e.averageColor || '', miniPlayer: '', waveText: '' },
                          available: e.isAvailable,
                          disclaimers: (0, l.H)(e.disclaimers),
                          counts: {
                              directAlbums: (null == (a = e.counts) ? void 0 : a.albums) || 0,
                              alsoAlbums: (null == (s = e.counts) ? void 0 : s.compilations) || 0,
                              tracks: (null == (r = e.counts) ? void 0 : r.tracks) || 0,
                              alsoTracks: 0,
                          },
                          trailer: { available: !!(null == (o = e.trailer) ? void 0 : o.isAvailable) },
                          hasPromotions: !1,
                          genres: [],
                          links: [],
                          ticketsAvailable: !1,
                          ratings: { week: 0, month: 0, day: 0 },
                          composer: e.isComposer || !1,
                          various: e.various || !1,
                      }
                    : {
                          id: '',
                          name: '',
                          various: !1,
                          composer: !1,
                          decomposed: [],
                          ogImage: '',
                          hasPromotions: !1,
                          genres: [],
                          ticketsAvailable: !1,
                          links: [],
                          ratings: { week: 0, month: 0, day: 0 },
                          counts: { directAlbums: 0, alsoAlbums: 0, tracks: 0, alsoTracks: 0 },
                          available: !1,
                          disclaimers: [],
                      };
            };
        },
        60902: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => m });
            var i = a(88800),
                l = a(65724),
                s = a(17392),
                r = a(31006),
                o = a(19696),
                n = a(15757),
                d = a(81877),
                c = a(36232),
                u = a.n(c);
            let m = (e) => {
                let { coverVariant: t, coverUri: a, isAvailable: c, className: m, withPlusBadge: b, onClick: p, 'aria-label': v, customCover: h, buttonClassName: x } = e;
                return (0, i.jsxs)(n.t, {
                    radius: 'round' === t ? 'round' : 'm',
                    className: (0, l.$)(u().root, m, { [u().root_hoverable]: !!p }),
                    children: [
                        (0, i.jsx)(r.t, {
                            className: (0, l.$)(u().coverButton, x),
                            onClick: p,
                            'aria-label': v,
                            tabIndex: p ? 0 : -1,
                            disabled: !p,
                            'data-test-id': s.S7.ENTITY_COVER_BUTTON,
                            children: h || (0, i.jsx)(d.B, { fit: 'cover', src: a, size: 300, className: u().coverImage, withAvatarReplace: !0, isAvailable: c }),
                        }),
                        b && (0, i.jsx)(o.t, { variant: 'plusBadge', className: u().plusBadge }),
                    ],
                });
            };
        },
        64160: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => aU });
            // for PulseSync: BEGIN imports for native addon header metadata items
            var pulseSyncHeaderReact = a(53548),
                pulseSyncHeaderJsx = a(88800),
                pulseSyncHeaderText = a(24767),
                pulseSyncHeaderIcon = a(19696),
                pulseSyncHeaderClassNames = a(65724);
            // for PulseSync: END imports for native addon header metadata items
            var i = a(88800),
                l = a(84961),
                s = a(53548),
                r = a(58390),
                o = a(80822),
                n = a(78126),
                d = a(37848),
                c = a(17392),
                u = a(65840),
                m = a(64862),
                b = a(74648),
                p = a(18755),
                v = a(31006),
                h = a(19696),
                x = a(24767),
                _ = a(97674),
                j = a(4370),
                A = a(78940),
                g = a(72288),
                y = a(27076),
                f = a.n(y);
            let k = (0, l.PA)(() => {
                let { slam: e } = (0, g.g)(),
                    t = (0, A.Z)(j.Z.mymusicDownloadsTracks.href),
                    a = (0, A.Z)(j.Z.settings.href),
                    l = (0, p.c)(() => {
                        window.location.href = j.Z.main.href;
                    }),
                    r = (0, s.useMemo)(
                        () =>
                            e.isOfflineModeEnabled ? (0, i.jsx)(b.A, { id: 'offline.offline-mode-enabled' }) : (0, i.jsx)(b.A, { id: 'offline.no-internet-connection' }),
                        [e.isOfflineModeEnabled],
                    ),
                    o = (0, s.useMemo)(
                        () =>
                            e.isOfflineModeEnabled
                                ? (0, i.jsx)(v.t, {
                                      onClick: a,
                                      className: f().button,
                                      color: 'secondary',
                                      size: 'l',
                                      radius: 'xxxl',
                                      children: (0, i.jsx)(x.t, {
                                          type: 'controls',
                                          variant: 'span',
                                          size: 'm',
                                          children: (0, i.jsx)(b.A, { id: 'offline.disable-offline-mode' }),
                                      }),
                                  })
                                : (0, i.jsx)(v.t, {
                                      onClick: l,
                                      className: f().button,
                                      color: 'secondary',
                                      size: 'l',
                                      radius: 'xxxl',
                                      children: (0, i.jsx)(x.t, {
                                          type: 'controls',
                                          variant: 'span',
                                          size: 'm',
                                          children: (0, i.jsx)(b.A, { id: 'page-error.restart-app-button' }),
                                      }),
                                  }),
                        [l, a, e.isOfflineModeEnabled],
                    );
                return (0, i.jsx)('div', {
                    className: f().root,
                    children: (0, i.jsxs)('div', {
                        className: f().container,
                        children: [
                            (0, i.jsx)(h.t, { className: f().icon, variant: 'offline', size: 'xxl' }),
                            (0, i.jsx)(_.t, { className: f().title, variant: 'div', size: 'xs', children: r }),
                            (0, i.jsx)(x.t, {
                                className: f().text,
                                variant: 'span',
                                type: 'text',
                                size: 'l',
                                weight: 'normal',
                                children: (0, i.jsx)(b.A, { id: 'offline.listen-downloaded-content' }),
                            }),
                            (0, i.jsxs)('div', {
                                className: f().buttons,
                                children: [
                                    o,
                                    (0, i.jsx)(v.t, {
                                        color: 'primary',
                                        onClick: t,
                                        role: 'link',
                                        size: 'l',
                                        radius: 'xxxl',
                                        className: f().button,
                                        children: (0, i.jsx)(b.A, { id: 'interface-actions.go-to-collection' }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                });
            });
            var C = a(34303),
                T = a(3685),
                N = a(69630),
                P = a(67174),
                I = a(60757),
                L = a(98427),
                S = a(50327),
                B = a(52150);
            let E = (e) => {
                let { pageAlbumId: t, children: a } = e,
                    l = (0, s.useMemo)(() => ({ pageAlbumId: t }), [t]);
                return (0, i.jsx)(B.H.Provider, { value: l, children: a });
            };
            var O = a(46474),
                w = a(44230),
                R = a(37670),
                M = a(19998),
                D = a(93317),
                U = a(70278),
                z = a(30144),
                H = a(20775),
                X = a(324),
                V = a(46511),
                F = a(97826),
                K = a(13012),
                Y = a(57297),
                q = a(2218),
                W = a(77863),
                $ = a(45383),
                G = a(64485),
                Z = a(47580);
            function Q(e) {
                let { type: t, genre: a } = e;
                return [G._.AUDIOBOOK, G._.FAIRY_TALE].includes(null != t ? t : '') || ['audiobooksinenglish', 'fiction'].includes(null != a ? a : '');
            }
            function J(e) {
                return { minutes: Math.floor((e / 60) % 60), hours: Math.floor(e / 60 / 60) };
            }
            var ee = a(19049);
            function et(e) {
                let { albumType: t, messageFormatter: a } = e;
                switch (t) {
                    case G._.SINGLE:
                        return a({ id: 'metadata.single' });
                    case G._.PODCAST:
                        return a({ id: 'metadata.podcast' });
                    case G._.AUDIOBOOK:
                        return a({ id: 'metadata.audiobook' });
                    case G._.FAIRY_TALE:
                        return a({ id: 'metadata.fairy-tale' });
                    default:
                        return a({ id: 'metadata.album' });
                }
            }
            async function ea(e, t) {
                var a, i, l, s;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let r = await (0, V.W)(t.locale),
                    o = (0, K.N)(e.title);
                return {
                    robots: (0, H.x)(!!e.available, e.disclaimers) ? { index: !1, follow: !0 } : void 0,
                    title:
                        null != (a = t.disclaimerTitle)
                            ? a
                            : (function (e) {
                                  let { albumMeta: t, messageFormatter: a } = e,
                                      i = (0, Z.j)(t.artists);
                                  return Q({ type: t.type, genre: t.genre })
                                      ? i
                                          ? a(
                                                { id: 'metadata.audiobook-title-with-artists' },
                                                { albumTitle: t.title, artistsNames: i, artistsNamesCount: t.artists.length },
                                            )
                                          : a({ id: 'metadata.audiobook-title-without-artists' }, { albumTitle: t.title })
                                      : t.type === G._.PODCAST
                                        ? a({ id: 'metadata.podcast-title' }, { albumTitle: t.title })
                                        : i
                                          ? a({ id: 'metadata.album-title-with-artists' }, { albumTitle: t.title, artistsNames: i })
                                          : a({ id: 'metadata.album-title-without-artists' }, { albumTitle: t.title });
                              })({ albumMeta: e, messageFormatter: r }),
                    description: (function (e) {
                        let { albumMeta: t, messageFormatter: a } = e,
                            i = (0, Z.j)(t.artists);
                        return Q({ type: t.type, genre: t.genre })
                            ? i
                                ? a({ id: 'metadata.audiobook-title-with-artists' }, { albumTitle: t.title, artistsNames: i, artistsNamesCount: t.artists.length })
                                : a({ id: 'metadata.audiobook-title-without-artists' }, { albumTitle: t.title })
                            : t.type === G._.PODCAST
                              ? a({ id: 'metadata.podcast-title' }, { albumTitle: t.title })
                              : i
                                ? a({ id: 'metadata.album-title-with-artists' }, { albumTitle: t.title, artistsNames: i })
                                : a({ id: 'metadata.album-title-without-artists' }, { albumTitle: t.title });
                    })({ albumMeta: e, messageFormatter: r }),
                    openGraph: (0, Y.i)({
                        ogTitle: o,
                        ogDescription: (function (e) {
                            var t, a, i;
                            let { albumMeta: l, messageFormatter: s } = e,
                                r = (0, ee.Y)((0, Z.j)(l.artists), 96, !1);
                            if (Q({ type: l.type, genre: l.genre })) {
                                let { hours: e, minutes: a } = J(null != (t = l.durationSec) ? t : 0),
                                    i = s({ id: 'metadata.hours-and-minutes' }, { hours: e, minutes: a });
                                return [r, et({ albumType: l.type, messageFormatter: s }), i].join(' • ');
                            }
                            return l.type === G._.PODCAST
                                ? [
                                      (0, ee.Y)(null != (a = l.description) ? a : '', 96, !1),
                                      et({ albumType: l.type, messageFormatter: s }),
                                      s({ id: 'metadata.subscribers' }, { subscribers: null != (i = l.likesCount) ? i : 0 }),
                                  ].join(' • ')
                                : [r, et({ albumType: l.type, messageFormatter: s }), l.year].join(' • ');
                        })({ albumMeta: e, messageFormatter: r }),
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        ogImage: e.ogImage,
                        siteName: r({ id: 'metadata.yandex-music' }),
                        ogType: 'music.album',
                    }),
                    twitter: (0, q.H)({ cardType: W.W.APP, title: o, url: t.url, appName: r({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, X.X)({
                        additional: { ...t, url: null != (l = t.url) ? l : '', fullUrl: null != (s = t.fullUrl) ? s : '', host: t.host },
                        appName: r({ id: 'metadata.yandex-music' }),
                    }),
                    other: { 'music:musician': (0, F.x)(e.artists, t.host) },
                    alternates: (0, $.S)('/album/:albumId', t.tld, { params: { albumId: e.id } }),
                };
            }
            var ei = a(50987),
                el = a(29595),
                es = a(74965),
                er = a(66943),
                eo = a(94144),
                en = a(33580),
                ed = a(27533),
                ec = a(24586);
            let eu = (0, l.PA)((e) => {
                var t, a, l, s, r, o, n, d, c, u, m, b, p, v;
                let { user: h, album: x } = e;
                return h.isAuthorized
                    ? null
                    : (0, i.jsx)(ec.S, {
                          value: {
                              '@type': 'MusicAlbum',
                              name: null != (u = null == (t = x.meta) ? void 0 : t.title) ? u : void 0,
                              description: null != (m = x.description) ? m : void 0,
                              url: null != (b = null == (a = x.meta) ? void 0 : a.url) ? b : void 0,
                              image: (null == (l = x.meta) ? void 0 : l.coverUri) ? (0, en.lU)(null == (s = x.meta) ? void 0 : s.coverUri, 'orig') : void 0,
                              genre: null != (p = null == (r = x.meta) ? void 0 : r.genre) ? p : void 0,
                              datePublished: null != (v = null == (n = x.meta) || null == (o = n.year) ? void 0 : o.toString()) ? v : void 0,
                              tracks:
                                  null == (d = x.tracks)
                                      ? void 0
                                      : d
                                            .map((e) => e.data)
                                            .filter((e) => !!(null == e ? void 0 : e.url))
                                            .map((e) => {
                                                var t;
                                                return { '@type': 'MusicRecording', name: e.title, duration: (0, ed.F)(null != (t = e.durationMs) ? t : 0), url: e.url };
                                            }),
                              potentialAction: {
                                  '@type': 'ListenAction',
                                  expectsAcceptanceOf: {
                                      '@type': 'Offer',
                                      category: 'free',
                                      target: { '@type': 'EntryPoint', actionPlatform: null == (c = x.meta) ? void 0 : c.url },
                                  },
                              },
                          },
                      });
            });
            var em = a(5925),
                eb = a.n(em),
                ep = a(65724),
                ev = a(31266),
                eh = a(94394),
                ex = a(26732),
                e_ = a(18593),
                ej = a(27277),
                eA = a(8523),
                eg = a(50493),
                ey = a(88894),
                ef = a(48686),
                ek = a(29008),
                eC = a(5407),
                eT = a(64284),
                eN = a(84384),
                eP = a(9618),
                eI = a(4795),
                eL = a(53643),
                eS = a(39079),
                eB = a(16704),
                eE = a(72858),
                eO = a.n(eE);
            let ew = (e) => {
                let { className: t, albumType: a } = e,
                    {
                        settings: { isMobile: l },
                        paywall: r,
                    } = (0, g.g)(),
                    { formatMessage: o } = (0, ei.A)(),
                    n = (0, s.useCallback)(
                        (e) => {
                            (r.openModal(), e.stopPropagation());
                        },
                        [r],
                    ),
                    d = (0, s.useMemo)(() => {
                        switch (a) {
                            case G._.SINGLE:
                                return o({ id: 'payment.single-offer-button-title' });
                            case G._.PODCAST:
                                return o({ id: 'payment.podcast-offer-button-title' });
                            case G._.AUDIOBOOK:
                                return o({ id: 'payment.books-offer-button-title' });
                            case G._.FAIRY_TALE:
                                return o({ id: 'payment.fairy-tale-offer-button-title' });
                            default:
                                return o({ id: 'payment.album-offer-button-title' });
                        }
                    }, [a, o]);
                return l
                    ? (0, i.jsxs)(v.t, {
                          onClick: n,
                          className: (0, ep.$)(eO().root, t),
                          color: 'plus',
                          size: 'l',
                          radius: 'xxxl',
                          children: [
                              (0, i.jsx)(x.t, { className: eO().title, weight: 'bold', variant: 'div', size: 'l', children: d }),
                              (0, i.jsx)(x.t, {
                                  className: eO().subtitle,
                                  weight: 'normal',
                                  variant: 'div',
                                  size: 'xs',
                                  children: (0, i.jsx)(b.A, { id: 'payment.yandex-plus-offer-button' }),
                              }),
                          ],
                      })
                    : (0, i.jsxs)(v.t, {
                          onClick: n,
                          className: (0, ep.$)(eO().root, t),
                          color: 'plus',
                          size: 'l',
                          radius: 'xxxl',
                          'data-test-id': c.S7.PLUS_PAYWALL_BUTTON,
                          children: [
                              (0, i.jsx)(x.t, { className: eO().title, weight: 'bold', variant: 'div', size: 'm', children: d }),
                              (0, i.jsx)(x.t, {
                                  className: eO().subtitle,
                                  weight: 'normal',
                                  variant: 'div',
                                  size: 'xs',
                                  children: (0, i.jsx)(b.A, { id: 'payment.yandex-plus-offer-button' }),
                              }),
                          ],
                      });
            };
            var eR = a(99409),
                eM = a(91292),
                eD = a(47958),
                eU = a.n(eD);
            let ez = (0, l.PA)((e) => {
                let { button: t } = e,
                    a = { '--action-button-color-background': t.color };
                return (0, i.jsx)(eM.N, {
                    href: t.url,
                    className: eU().root,
                    style: a,
                    'data-test-id': c.e8.pageHeader.ALBUM_ACTION_BUTTON,
                    children: (0, i.jsx)(x.t, { variant: 'span', size: 's', weight: 'medium', lineClamp: 1, children: t.text }),
                });
            });
            var eH = a(7600),
                eX = a(41918),
                eV = a(60756),
                eF = a(92966),
                eK = a(56651),
                eY = a(87762),
                eq = a(49738),
                eW = a(56862),
                e$ = a(56446),
                eG = a(19038),
                eZ = a(22126),
                eQ = a.n(eZ);
            let eJ = (0, l.PA)((e) => {
                var t;
                let { album: a, likeButtonAriaLabel: l, withLikeButton: r = !0, donationButton: n, contextMenuChildren: d } = e,
                    {
                        user: m,
                        settings: { isMobile: v },
                        trailer: _,
                        albumCPA: { isPlusCPAEnabled: j, isPlusCPAPlayerBarEnabled: A },
                    } = (0, g.g)(),
                    { shouldShowBuySubscriptionModal: y, showBuySubscriptionModal: f } = (0, eP.q)(),
                    [k, C] = (0, s.useState)(!1),
                    T = (0, eF.K)(a),
                    N = (0, eK.A)(a),
                    { formatNumber: P } = (0, ei.A)(),
                    I = (0, eH.S)(),
                    { utmLink: L } = (0, eN.f)({ contextId: a.id, contextType: e_.K.Album }),
                    S = (0, eC.P)(),
                    { controlSize: B, iconSize: E } = (0, eR.q)(v),
                    { pageAlbumId: O } = (0, eY.T)(),
                    w = j({ pageAlbumId: O, albumId: a.id, isNonMusic: a.isNonMusic }),
                    R = A(a.id, a.isNonMusic),
                    M = !w && !m.isAuthorized,
                    D = (0, p.c)(() => {
                        if (y && !R) return void f();
                        S() || (_.setUtmLink(L), _.openAlbumTrailer(a.id), I({ to: o.AppScreen.TrailerScreen }));
                    }),
                    U = (0, s.useMemo)(() => {
                        var e;
                        return (null == (e = a.trailer) ? void 0 : e.isAvailable) && !v
                            ? (0, i.jsx)(eG.L, {
                                  children: (0, i.jsx)(e$.k, {
                                      size: 's',
                                      radius: 'xxxl',
                                      iconSize: 'xxs',
                                      className: eQ().trailerControl,
                                      disabled: !a.isAvailable,
                                      onClick: D,
                                      children: (0, i.jsx)(b.A, { id: 'entity-names.trailer' }),
                                  }),
                              })
                            : null;
                    }, [null == (t = a.trailer) ? void 0 : t.isAvailable, a.isAvailable, D, v]),
                    z = (0, u.L)(() => {
                        if (!v) return (0, s.isValidElement)(n) ? n : (0, i.jsx)(eW.O, { size: B, iconSize: E, onClick: N, isPinned: a.isPinned });
                    }),
                    H = (0, u.L)(() => {
                        if (a.actualLikesCount && 0 !== a.actualLikesCount && !v)
                            return (0, i.jsx)(x.t, {
                                variant: 'span',
                                type: 'controls',
                                size: 's',
                                weight: 'medium',
                                children: a.actualLikesCount && P(a.actualLikesCount),
                            });
                    }),
                    X = (0, u.L)(() => {
                        if (r)
                            return (0, i.jsx)(eh.B, {
                                objectType: a.mainObjectType,
                                objectId: String(a.id),
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, i.jsx)(eq.c, {
                                    className: eQ().likeControl,
                                    isLiked: a.isLiked,
                                    onClick: T,
                                    variant: 'default',
                                    size: B,
                                    iconSize: E,
                                    withRipple: !v,
                                    disabled: M,
                                    'aria-label': l,
                                    children: H,
                                }),
                            });
                    });
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        U,
                        X,
                        (0, s.isValidElement)(z) && (0, i.jsx)('div', { className: eQ().pinOrDonationControl, children: z }),
                        (0, i.jsx)(eV.x, {
                            album: a,
                            open: k,
                            onOpenChange: C,
                            wrapperClassName: eQ().menuControl,
                            size: B,
                            icon: (0, i.jsx)(h.t, { size: E, variant: 'more' }),
                            variant: eX.z.PAGE,
                            'data-test-id': c.e8.pageHeader.ALBUM_HEADER_CONTEXT_MENU_BUTTON,
                            children: d,
                        }),
                    ],
                });
            });
            var e0 = a(15757),
                e1 = a(13946),
                e8 = a(81877);
            let e4 = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                    t = e.filter((e) => !e.isComposer),
                    a = t.filter((e) => !e.various),
                    i = e.filter((e) => e.isComposer && !e.various),
                    l = [];
                return (a.length > 0 ? (l = a) : t.length > 0 && (l = t), l.concat(i));
            };
            var e7 = a(86854),
                e2 = a.n(e7);
            let e5 = (0, l.PA)((e) => {
                // for PulseSync: BEGIN refresh header metadata when native addon slots change
                let [, pulseSyncSetHeaderSlotRevision] = (0, pulseSyncHeaderReact.useState)(0);
                (0, pulseSyncHeaderReact.useEffect)(() => {
                    const onNativeSlotChange = (e) => {
                        if (e.detail === 'headerInfoItems') pulseSyncSetHeaderSlotRevision((e) => e + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    pulseSyncSetHeaderSlotRevision((e) => e + 1);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                // for PulseSync: END refresh header metadata when native addon slots change
                var t, a, l;
                let { album: r, withArtistLink: o = !0 } = e,
                    {
                        settings: { isMobile: n },
                    } = (0, g.g)(),
                    d = (0, s.useMemo)(() => e4(r.artists), [r.artists]),
                    u = (null == d ? void 0 : d.length) === 1 && !(null == (t = d[0]) ? void 0 : t.decomposed) && !(null == (a = d[0]) ? void 0 : a.various);
                // for PulseSync: BEGIN render native addon items in album header metadata
                const pulseSyncInjectHeaderAlbumItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('headerInfoItems', items, {
                        eventDetail: null,
                        renderItem: ({ key, payload, position }) => {
                            const text = String(payload?.text ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim(),
                                label = String(payload?.label ?? text).trim(),
                                variant = 'block' === payload?.display ? 'div' : 'span';
                            if (!text && !icon) return null;
                            return (0, pulseSyncHeaderJsx.jsxs)(
                                pulseSyncHeaderText.t,
                                {
                                    variant,
                                    type: 'text',
                                    size: 'm',
                                    weight: 'medium',
                                    className: (0, pulseSyncHeaderClassNames.$)(e2().year, {
                                        [e2().year_dot]: position > 0,
                                    }),
                                    ...(label
                                        ? {
                                              'aria-label': label,
                                          }
                                        : {}),
                                    'data-pulsesync-addon-header-item': 'meta',
                                    children: [
                                        icon &&
                                            (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderIcon.t, {
                                                variant: icon,
                                                size: 'xxxs',
                                            }),
                                        text,
                                    ],
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync: END render native addon items in album header metadata
                return (0, i.jsx)(eh.B, {
                    objectType: r.mainObjectType,
                    objectId: String(r.id),
                    objectPosX: 1,
                    objectPosY: 1,
                    children: (0, i.jsxs)('div', {
                        className: e2().meta,
                        // for PulseSync: BEGIN inject native addon items into album header metadata
                        children: pulseSyncInjectHeaderAlbumItems(
                            // for PulseSync: BEGIN drop empty header metadata items before addon injection
                            [
                                (0, pulseSyncHeaderJsx.jsxs)(pulseSyncHeaderJsx.Fragment, {
                                    children: [
                                        u &&
                                            (0, i.jsx)(e0.t, {
                                                radius: 'round',
                                                className: e2().artistCover,
                                                children: (0, i.jsx)(e8.B, { src: null == (l = d[0]) ? void 0 : l.coverUri, size: 30, withAvatarReplace: !0 }),
                                            }),
                                        (0, i.jsx)(e1.i, {
                                            artists: d,
                                            lineClamp: n ? 1 : void 0,
                                            className: e2().artists,
                                            spoilerClassName: e2().artistsSpoiler,
                                            visibleArtistsCount: n ? void 0 : 2,
                                            linkClassName: e2().artistLink,
                                            captionClassName: e2().artistLabel,
                                            variant: n ? 'breakAll' : 'breakWord',
                                            withLink: o,
                                        }),
                                    ],
                                }),
                                r.year &&
                                    (0, i.jsx)(x.t, {
                                        variant: 'div',
                                        type: 'text',
                                        size: 'm',
                                        weight: 'medium',
                                        className: (0, ep.$)(e2().year, { [e2().year_dot]: d.length > 0 }),
                                        'data-test-id': c.e8.pageHeader.ALBUM_RELEASE_DATE,
                                        children: r.year,
                                    }),
                            ].filter(Boolean),
                            // for PulseSync: END drop empty header metadata items before addon injection
                        ),
                        // for PulseSync: END inject native addon items into album header metadata
                    }),
                });
            });
            var e9 = a(93554),
                e3 = a(60902),
                e6 = a(14533),
                te = a.n(e6),
                tt = a(91147),
                ta = a.n(tt);
            let ti = (0, l.PA)((e) => {
                    let { album: t, donationButton: a, contextMenuChildren: l, className: r, 'aria-labelledby': n, forwardRef: d, onVersionClick: c } = e,
                        { formatMessage: m } = (0, ei.A)(),
                        { shouldShowBuySubscriptionModal: v, showBuySubscriptionModal: x } = (0, eP.q)();
                    (0, ef.W)();
                    let { from: _, utmLink: j } = (0, eN.f)({ pageId: L.b.ALBUM, blockId: eT.U.ALBUM, contextType: e_.K.Album, contextId: t.id }),
                        A = (0, eC.P)(),
                        {
                            user: y,
                            settings: { isMobile: f },
                            sonataState: k,
                            track: { isTrackPage: C },
                            modals: { imageSliderModal: T },
                            albumCPA: { isPlusCPAPlayerBarEnabled: N },
                            paywall: { modal: P },
                        } = (0, g.g)(),
                        { iconSize: I, controlSize: S } = (0, eR.q)(f),
                        B = f && !y.isAuthorized && t.isAvailable,
                        E = f && !y.hasPlus && y.isAuthorized && t.isAvailable,
                        O = B || E,
                        w = (0, eI.N)(),
                        R = !y.hasPlus && t.isAvailableOnlyForPlus,
                        M = t.isCoverRestrictedByContentSettings,
                        D = !!t.coverUri && !M,
                        U = N(t.id, t.isNonMusic),
                        z = (0, ek.r)(t.type),
                        H = (0, eL.j)(),
                        X = (0, s.useMemo)(() => {
                            if (t.shouldShowBooksBadge) return (0, i.jsx)(h.t, { variant: 'yandexBooks'.concat(H), className: ta().booksLogo });
                        }, [t.shouldShowBooksBadge, H]),
                        { isPlaying: V, togglePlay: F } = (0, eS.D)({
                            playContextParams: {
                                contextData: { type: e_.K.Album, meta: { id: t.id }, from: _, utmLink: j },
                                loadContextMeta: !0,
                                entitiesData: k.unloadedEntitiesDataFromModels,
                            },
                        }),
                        K = (0, p.c)(() => {
                            t.coverUri && T.openImages({ images: [t.coverUri] });
                        }),
                        Y = (0, p.c)(() => {
                            if (!A()) {
                                if (v && !U) return void x();
                                if (w && !U) return void P.open();
                                F();
                            }
                        }),
                        q = (0, s.useMemo)(
                            () =>
                                R
                                    ? (0, i.jsx)(ew, { className: ta().plusPaywallButton, albumType: t.type })
                                    : f
                                      ? (0, i.jsx)(eB.D, {
                                            className: (0, ep.$)(te().playControl, { [te().playControl_withLogin]: O }),
                                            buttonVariant: 'default',
                                            iconSize: O ? I : 'xxl',
                                            size: O ? S : void 0,
                                            isPlaying: V,
                                            onClick: Y,
                                            variant: O ? 'default' : 'filled',
                                            disabled: !t.isAvailable,
                                            shouldSendAnalyticsOnPlayClick: !0,
                                        })
                                      : (0, i.jsx)(eB.D, {
                                            className: te().playControl,
                                            withRipple: !0,
                                            buttonVariant: 'default',
                                            radius: 'xxxl',
                                            size: 's',
                                            color: 'primary',
                                            iconSize: 'xxs',
                                            isPlaying: V,
                                            onClick: Y,
                                            disabled: !t.isAvailable,
                                            shouldSendAnalyticsOnPlayClick: !0,
                                            children: (0, i.jsx)(b.A, { id: 'player-actions.listen' }),
                                        }),
                            [R, f, V, Y, t.isAvailable, t.type, O, I, S],
                        ),
                        { actionButton: W } = t,
                        $ = (0, u.L)(() =>
                            (0, i.jsxs)('div', {
                                className: (0, ep.$)(te().controls, {
                                    [te().controls_withActionButton]: null == W ? void 0 : W.url,
                                    [te().controls_withPaywallButton]: R,
                                }),
                                children: [
                                    (0, i.jsx)(eh.B, { objectType: o.DomainObjectType.Album, objectId: String(t.id), objectPosX: 1, objectPosY: 1, children: q }),
                                    (null == W ? void 0 : W.url) && (0, i.jsx)(ez, { button: W }),
                                    (0, i.jsx)(eh.B, {
                                        objectType: o.DomainObjectType.Album,
                                        objectId: String(t.id),
                                        objectPosX: 1,
                                        objectPosY: 1,
                                        children: (0, i.jsx)(eJ, { donationButton: a, album: t, withLikeButton: !R, contextMenuChildren: l }),
                                    }),
                                ],
                            }),
                        );
                    return (0, i.jsx)(e9.k, {
                        ref: d,
                        headingVariant: C ? 'div' : 'h1',
                        className: r,
                        controls: $,
                        meta: (0, i.jsx)(e5, { album: t }),
                        entityName: z,
                        entityNameIcon: X,
                        title: t.title,
                        cover: (0, i.jsx)(e3.I, {
                            coverVariant: 'square',
                            coverUri: t.coverUri,
                            isAvailable: t.isAvailable && !M,
                            withPlusBadge: t.isAvailableOnlyForPlus,
                            onClick: D ? K : void 0,
                            'aria-label': D ? m({ id: 'slider.view-cover' }) : void 0,
                        }),
                        'aria-labelledby': n,
                        version: t.version,
                        onVersionClick: c,
                        showMobileLoginButton: B,
                        showMobileSubscriptionButton: E,
                    });
                }),
                tl = (0, s.forwardRef)((e, t) => (0, i.jsx)(ti, { forwardRef: t, ...e }));
            var ts = a(74929),
                tr = a(41578),
                to = a(14347),
                tn = a(20012),
                td = a(6668),
                tc = a(97956),
                tu = a(98904),
                tm = a(60266),
                tb = a(80629),
                tp = a(74773);
            let tv = (e) => {
                let { album: t } = e;
                return (0, s.useCallback)(
                    (e) => {
                        let a = [];
                        for (let i = e.startIndex; i <= e.endIndex; i++) {
                            let e = t.items[i];
                            (null == e ? void 0 : e.type) === tb.S.TRACK && (null == e ? void 0 : e.loadingState) === tp.G.IDLE && a.push(e.id);
                        }
                        a.length && t.getTracks({ trackIds: a });
                    },
                    [t],
                );
            };
            var th = a(98644),
                tx = a(64310),
                t_ = a(93015),
                tj = (function (e) {
                    return ((e.TRACK = 'TRACK'), (e.TEXT = 'TEXT'), e);
                })({}),
                tA = a(58933),
                tg = a.n(tA);
            let ty = (e) => {
                let { shimmerVariant: t, trackVariant: a = th.X.ALBUM } = e;
                switch (t) {
                    case tj.TRACK:
                        return (0, i.jsx)(t_.D, { isActive: !0, className: (0, ep.$)({ [tg().root]: a === th.X.ALBUM }), variant: a });
                    case tj.TEXT:
                        return (0, i.jsx)(tx.n, { className: tg().root });
                }
            };
            var tf = a(83357),
                tk = a.n(tf);
            let tC = (e) => {
                    let { text: t } = e;
                    return (0, i.jsx)('div', {
                        className: tk().root,
                        children: (0, i.jsx)(_.t, { variant: 'h2', className: eb().text, 'data-test-id': c.e8.album.ALBUM_VOLUME_TITLE, children: t }),
                    });
                },
                tT = (e) => !!e && 'object' == typeof e && (('type' in e && e.type === tn.r.TEXT) || ('id' in e && 'positionInContext' in e)),
                tN = (e) => {
                    let { element: t, isNonMusic: a, album: l } = e,
                        { formatMessage: s } = (0, ei.A)();
                    return (e) => {
                        var r;
                        let o = null == l || null == (r = l.items) ? void 0 : r[e],
                            n = ((e, t, a) => {
                                let { hasAlbum: i, isAlbumRejected: l, isNonMusic: s } = e;
                                return a && i && !l
                                    ? a.type === tn.r.TEXT
                                        ? a.data || a.loadingState === tp.G.REJECT
                                            ? s
                                                ? { kind: 'season', number: a.data, text: t({ id: 'entity-names.season-number' }, { number: a.data }) }
                                                : { kind: 'disk', number: a.data, text: t({ id: 'entity-names.disk-number' }, { number: a.data }) }
                                            : null
                                        : a.data
                                          ? { kind: 'track', track: a.data, withLightning: a.isBest && !a.data.isRemoved }
                                          : null
                                    : null;
                            })({ hasAlbum: !!l.meta, isAlbumRejected: l.isRejected, isNonMusic: !!a }, s, tT(o) ? o : void 0);
                        if (o && (null == n ? void 0 : n.kind) === 'track') return t(o, e, n.withLightning);
                        if ((null == n ? void 0 : n.kind) === 'season' || (null == n ? void 0 : n.kind) === 'disk') return (0, i.jsx)(tC, { text: n.text });
                        if (!o || !l.meta || l.isRejected || !tT(o)) return (0, i.jsx)(ty, { shimmerVariant: tj.TRACK, trackVariant: th.X.ALBUM });
                        if (!o.data && !o.isRejected)
                            switch (o.type) {
                                case tn.r.TEXT:
                                    return (0, i.jsx)(ty, { shimmerVariant: tj.TEXT });
                                case tb.S.TRACK:
                                    return (0, i.jsx)(ty, { shimmerVariant: tj.TRACK, trackVariant: th.X.ALBUM });
                                default:
                                    if (a) return (0, i.jsx)(ty, { shimmerVariant: tj.TRACK, trackVariant: th.X.PLAYLIST });
                            }
                    };
                };
            var tP = a(84807),
                tI = a(71227);
            let tL = (0, l.PA)((e) => {
                let { url: t } = e,
                    a = (0, eH.S)(),
                    l = (0, tP.D)(),
                    s = (0, A.Z)(t),
                    r = (0, p.c)((e) => {
                        (a({ to: o.AppScreen.Link, deepLink: t }), s(e));
                    });
                return (0, i.jsx)(tI.v, { onClick: r, ref: l });
            });
            var tS = a(77783),
                tB = a(52632),
                tE = a(72503),
                tO = a(91959);
            let tw = (0, l.PA)((e) => {
                    let { donation: t } = e,
                        a = (0, eH.S)(),
                        l = (0, tr.Q)()(t.url),
                        s = (0, tP.D)(),
                        r = (0, A.Z)(l),
                        n = (0, A.Z)(t.artist.url),
                        d = (0, p.c)((e) => {
                            (a({ to: o.AppScreen.ArtistScreen }), n(e));
                        }),
                        c = (0, p.c)(() => {
                            (a({ to: o.AppScreen.Link, deepLink: l }), r());
                        }),
                        u = (0, tO.S)({ artist: t.artist, callback: d });
                    return (0, i.jsx)(tE.X, { ref: s, artist: t.artist, goal: t.goal, onNavigateToArtist: u, onNavigateToDonation: c });
                }),
                tR = (0, l.PA)((e) => {
                    var t, a;
                    let { className: l, headerClassName: r, containerClassName: n, headingVariant: d } = e,
                        { formatMessage: c } = (0, ei.A)(),
                        { album: u } = (0, g.g)(),
                        m = (0, s.useMemo)(() => {
                            var e, t;
                            return (null == (e = u.donations) ? void 0 : e.isLoading) || !(null == (t = u.donations) ? void 0 : t.items)
                                ? (0, tB.k)(!0)
                                : u.donations.items.map((e, t) =>
                                      (0, i.jsx)(
                                          eh.B,
                                          {
                                              objectType: o.DomainObjectType.Donation,
                                              objectId: e.artist.id,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, i.jsx)(tw, { donation: e }, e.artist.id),
                                          },
                                          e.artist.id,
                                      ),
                                  );
                        }, [null == (t = u.donations) ? void 0 : t.isLoading, null == (a = u.donations) ? void 0 : a.items]);
                    return (0, i.jsx)(tS.x, {
                        className: l,
                        headerClassName: r,
                        containerClassName: n,
                        title: c({ id: 'donation.support-text' }),
                        headingVariant: d,
                        children: m,
                    });
                });
            var tM = a(42551),
                tD = a(3125),
                tU = a.n(tD),
                tz = a(46640),
                tH = a(74402),
                tX = a(72074),
                tV = a.n(tX);
            let tF = (0, l.PA)((e) => {
                    let { donation: t } = e,
                        a = (0, tr.Q)()(t.url),
                        l = (0, A.Z)(a),
                        s = (0, tz.D)(),
                        r = (0, tP.D)(),
                        n = (0, p.c)(() => {
                            (s({ actionType: o.UserInteractionType.Tap, userInteractionType: o.UserInteractionType.Tap }), l());
                        });
                    return (0, i.jsxs)(
                        tM.Dr,
                        {
                            ref: r,
                            className: tV().root,
                            isBlock: !0,
                            onClick: n,
                            children: [
                                (0, i.jsx)(e0.t, {
                                    radius: 'round',
                                    className: tV().cover,
                                    children: (0, i.jsx)(tH._, { withAvatarReplace: !0, src: t.artist.coverUri, size: 100, fit: 'contain', className: tV().image }),
                                }),
                                (0, i.jsx)(x.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.artist.name }),
                            ],
                        },
                        a,
                    );
                }),
                tK = (0, l.PA)((e) => {
                    let { donations: t } = e;
                    return (
                        (0, n.u)(),
                        null == t
                            ? void 0
                            : t.map((e, t) =>
                                  (0, i.jsx)(
                                      eh.B,
                                      {
                                          objectType: o.DomainObjectType.Donation,
                                          objectId: e.artist.id,
                                          objectPosX: 1,
                                          objectPosY: t + 1,
                                          children: (0, i.jsx)(tF, { donation: e }),
                                      },
                                      e.artist.id,
                                  ),
                              )
                    );
                }),
                tY = (0, l.PA)(() => {
                    let {
                            settings: { isMobile: e },
                            album: { donations: t, meta: a },
                        } = (0, g.g)(),
                        { formatMessage: l } = (0, ei.A)(),
                        [r, n] = (0, s.useState)(!1),
                        c = null == a ? void 0 : a.id;
                    return (0, i.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !1,
                        pageId: o.AppScreen.AlbumScreen,
                        pageStyle: o.PageStyles.ContextMenu,
                        pagePlacement: o.PagePlacements.Hover,
                        mainObjectType: o.DomainObjectType.Album,
                        mainObjectId: null == c ? void 0 : c.toString(),
                        children: (0, i.jsx)(tM.W1, {
                            ariaLabel: l({ id: 'donation.button-text' }),
                            size: 's',
                            variant: 'default',
                            radius: 'round',
                            color: 'secondary',
                            icon: (0, i.jsx)(h.t, { size: 'xxs', variant: 'ruble' }),
                            onOpenChange: n,
                            open: r,
                            isMobile: e,
                            placement: 'bottom',
                            offsetOptions: 8,
                            listClassName: tU().popover,
                            children: (0, i.jsx)(tK, { donations: null == t ? void 0 : t.items }),
                        }),
                    });
                });
            var tq = a(88542),
                tW = a(10270);
            let t$ = (0, l.PA)((e) => {
                    let { item: t, itemContentCallback: a, resizeObserver: l, scrollMargin: r } = e,
                        [o, n] = (0, tq.d)();
                    (0, s.useEffect)(
                        () => (
                            o && l && l.observe(o),
                            () => {
                                o && l && l.unobserve(o);
                            }
                        ),
                        [o, l],
                    );
                    let d = { transform: 'translate3d(0, '.concat(t.start - r, 'px, 0)') };
                    return (0, i.jsx)('div', { 'data-index': t.index, className: eb().virtualItem, ref: n, style: d, children: a(t.index) }, t.key);
                }),
                tG = (0, l.PA)((e) => {
                    let { count: t, getDataByRange: a, itemContentCallback: l, role: r = 'region', ariaLabel: o } = e;
                    (0, ef.W)();
                    let [n, d] = (0, tq.d)(),
                        { virtualizer: u, resizeObserver: m } = (0, tW.r)({ count: t, getEstimateSize: () => 56, containerRef: n, useVirtualizerMeasurement: !1 });
                    (0, s.useEffect)(() => {
                        !u.isScrolling && u.range && a(u.range);
                    }, [a, u.isScrolling, u.range]);
                    let b = u.getTotalSize(),
                        p = u.getVirtualItems();
                    return (0, i.jsx)('div', {
                        className: eb().virtualScroll,
                        style: { height: ''.concat(b, 'px') },
                        ref: d,
                        role: r,
                        'aria-label': o,
                        'data-test-id': c.S7.TRACK_LIST,
                        children: p.map((e) => (0, i.jsx)(t$, { item: e, itemContentCallback: l, resizeObserver: m, scrollMargin: u.options.scrollMargin }, e.key)),
                    });
                }),
                tZ = (e, t) => ({
                    title: e.isPublisher ? t({ id: 'page.album-publisher-title' }, { count: e.count }) : t({ id: 'page.album-label-title' }, { count: e.count }),
                    items: e.items,
                    count: e.count,
                });
            var tQ = a(77560);
            let tJ = (e) => {
                    let { url: t, name: a } = e,
                        l = (0, eH.S)(),
                        s = (0, tP.D)(),
                        r = (0, p.c)(() => {
                            l({ to: o.AppScreen.LabelScreen, deepLink: t });
                        });
                    return (0, i.jsx)('span', {
                        ref: s,
                        className: eb().labelLinkContainer,
                        children: (0, i.jsx)(eM.N, {
                            role: 'link',
                            'aria-label': a,
                            href: t,
                            className: (0, ep.$)(eb().labelLink, eb().important),
                            onClick: r,
                            'data-test-id': c.Xk.album.ALBUM_LABEL_LINK,
                            children: (0, i.jsx)(x.t, { variant: 'span', children: a }),
                        }),
                    });
                },
                t0 = (0, l.PA)((e) => {
                    var t;
                    let { album: a, size: l, weight: s, className: r } = e,
                        { formatMessage: n } = (0, ei.A)();
                    (0, ef.W)();
                    let { items: d, title: c } = tZ((0, tQ.p)({ labels: a.labels, type: null == (t = a.meta) ? void 0 : t.type }), n);
                    return (0, i.jsxs)('div', {
                        className: (0, ep.$)(eb().label, r),
                        children: [
                            (0, i.jsx)(x.t, { variant: 'span', size: l, weight: s, children: c }),
                            '\xa0',
                            (0, i.jsx)(x.t, {
                                variant: 'span',
                                size: l,
                                weight: s,
                                lineClamp: 1,
                                children:
                                    null == d
                                        ? void 0
                                        : d.map((e, t) => {
                                              let { id: a, name: l, link: s } = e;
                                              return (0, i.jsx)(
                                                  eh.B,
                                                  {
                                                      objectType: o.DomainObjectType.Link,
                                                      objectId: s.href,
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, i.jsx)(tJ, { url: s.href, name: l }),
                                                  },
                                                  a,
                                              );
                                          }),
                            }),
                        ],
                    });
                });
            var t1 = a(40700),
                t8 = a(98158),
                t4 = a(79546),
                t7 = a(9630),
                t2 = a(93039),
                t5 = a(15077);
            let t9 = (0, l.PA)((e) => {
                var t;
                let { albumId: a, albumTitle: l, albumCoverUri: r } = e,
                    {
                        user: o,
                        album: n,
                        sonataState: { entityMeta: d },
                    } = (0, g.g)(),
                    u = (0, t7.e)(),
                    m = (0, t1.S)(null == u ? void 0 : u.state.currentContext.value),
                    v = ((e) =>
                        (0, p.c)((t) =>
                            t.data
                                ? !t.data.isRemoved && t.data.isAvailable
                                    ? t.data.entityId
                                    : void 0
                                : 'number' == typeof e
                                  ? ''.concat(t.id, ':').concat(e)
                                  : void 0,
                        ))(null == (t = n.meta) ? void 0 : t.id),
                    x = (0, s.useMemo)(() => (0, t2.t)({ contextType: e_.K.Album, contextId: String(a) }), [a]),
                    _ = (0, t8.m)(n.tracks, t4.N.NEXT, x, { entityVariant: t5.c.ALBUM, entityTitle: l, coverUri: r }, v),
                    j = (0, t8.m)(n.tracks, t4.N.LAST, x, { entityVariant: t5.c.ALBUM, entityTitle: l, coverUri: r }, v);
                return d && !m
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(tM.Dr, {
                                  onClick: _,
                                  icon: (0, i.jsx)(h.t, { variant: 'playNext', size: 'xxs' }),
                                  disabled: !o.isAuthorized,
                                  'data-test-id': c.Kq.album.ALBUM_CONTEXT_MENU_PLAY_NEXT_BUTTON,
                                  children: (0, i.jsx)(b.A, { id: 'play-queue.play-next' }),
                              }),
                              (0, i.jsx)(tM.Dr, {
                                  onClick: j,
                                  icon: (0, i.jsx)(h.t, { variant: 'playLast', size: 'xxs' }),
                                  disabled: !o.isAuthorized,
                                  'data-test-id': c.Kq.album.ALBUM_CONTEXT_MENU_PLAY_LAST_BUTTON,
                                  children: (0, i.jsx)(b.A, { id: 'play-queue.play-last' }),
                              }),
                          ],
                      })
                    : null;
            });
            var t3 = a(69750),
                t6 = a.n(t3);
            let ae = (0, l.PA)(() => {
                var e, t, a, l, r, n;
                let d = (0, s.useRef)(null),
                    m = (0, s.useRef)(0),
                    b = (0, td.w)(),
                    { notify: p } = (0, es.l)(),
                    v = (0, tr.Q)(),
                    {
                        album: h,
                        albumCPA: x,
                        experiments: _,
                        sonataState: j,
                        settings: { isMobile: A },
                        track: { isTrackPage: y },
                    } = (0, g.g)(),
                    { from: f, utmLink: k } = (0, eN.f)({ pageId: L.b.ALBUM, blockId: eT.U.ALBUM, contextType: e_.K.Album, contextId: h.id }),
                    { formatMessage: C } = (0, ei.A)(),
                    [T, N] = (0, s.useState)(!1),
                    P = tv({ album: h }),
                    I = y ? 'div' : 'h2',
                    S = h.items.length || 10,
                    { isCPAEnabled: B } = (0, O.I)(),
                    E = !B || (B && !x.cpa),
                    w = _.checkExperiment(tc.z.WebNextAlbumDonationButton, 'on') && h.hasDonations,
                    R = w && A,
                    { showBuySubscriptionModal: M } = (0, eP.q)(),
                    D = x.isPlusCPAPlayerBarEnabled(h.id, null == (e = h.meta) ? void 0 : e.isNonMusic) && A;
                ((0, s.useEffect)(
                    () => () => {
                        m.current = 0;
                    },
                    [h],
                ),
                    (0, s.useEffect)(() => {
                        D && j.status === ej.MT.ENDED && M();
                    }, [j.status, M, D]),
                    (0, s.useEffect)(() => {
                        var e, t;
                        if ((null == (e = h.otherArtistAlbums) ? void 0 : e.isRejected) || (null == (t = h.latestGenreAlbums) ? void 0 : t.isRejected)) {
                            if (!m || m.current > 0) return;
                            (p((0, i.jsx)(er.h, { error: C({ id: 'album-errors.error-during-loading-similar-albums' }) }), { containerId: el.u.ERROR }), m.current++);
                        }
                    }, [null == (t = h.latestGenreAlbums) ? void 0 : t.isRejected, null == (a = h.otherArtistAlbums) ? void 0 : a.isRejected, C, p]),
                    (0, s.useEffect)(() => {
                        h.isResolved && h.hasOtherAlbumVersions && N(!0);
                    }, [h.hasOtherAlbumVersions, h.isResolved]));
                let U = (0, s.useCallback)(() => {
                        let e = d.current;
                        null == e || e.scrollIntoView({ behavior: 'smooth' });
                    }, []),
                    z = (0, u.L)(() => {
                        var e, t, a;
                        if (!w || !(null == (e = h.donations) ? void 0 : e.items)) return;
                        if (Number(null == (a = h.meta) || null == (t = a.artists) ? void 0 : t.length) > 1)
                            return (0, i.jsx)(ev.F, {
                                blockType: o.EntityTypes.Donations,
                                blockId: eT.U.DONATY,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: h.donations.items.length,
                                children: (0, i.jsx)(tY, {}),
                            });
                        let [l] = h.donations.items;
                        if (l)
                            return (0, i.jsx)(ev.F, {
                                blockType: o.EntityTypes.Donations,
                                blockId: eT.U.DONATY,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, i.jsx)(eh.B, {
                                    objectType: o.DomainObjectType.Donation,
                                    objectId: l.artist.id,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, i.jsx)(tL, { url: v(l.url) }),
                                }),
                            });
                    }),
                    H = (0, s.useMemo)(
                        () =>
                            h.isLoading || !h.meta || h.isRejected
                                ? (0, i.jsx)(ey.c, { className: eb().header, isActive: !0 })
                                : (0, i.jsx)(tl, {
                                      album: h.meta,
                                      donationButton: z,
                                      className: eb().header,
                                      onVersionClick: T ? U : void 0,
                                      contextMenuChildren: (0, i.jsx)(t9, { albumId: h.meta.id, albumTitle: h.meta.title, albumCoverUri: h.meta.coverUri }),
                                  }),
                        [h.isLoading, h.meta, h.isRejected, z, T, U],
                    ),
                    X = tN({
                        element: (e, t, a) => {
                            var l;
                            if (e.data && e.type !== tn.r.TEXT)
                                return (0, i.jsx)(eh.B, {
                                    objectType: o.DomainObjectType.Track,
                                    objectId: String(e.data.id),
                                    objectPosX: 1,
                                    objectPosY: t + 1,
                                    children: (0, i.jsx)(to.F, {
                                        withLightning: a,
                                        track: e.data,
                                        position: e.position,
                                        albumArtists: null == h || null == (l = h.meta) ? void 0 : l.artists,
                                        playContextParams: b(t, {
                                            contextData: { type: e_.K.Album, meta: h.contextMeta, from: f, utmLink: k },
                                            queueParams: { index: e.positionInContext, entityId: e.data.id },
                                            loadContextMeta: !0,
                                            entitiesData: j.unloadedEntitiesDataFromModels,
                                        }),
                                    }),
                                });
                        },
                        album: h,
                    }),
                    V = (0, u.L)(() => {
                        var e, t, a, l, s, r, n, u, m, b, p, v;
                        let x = [],
                            _ = 4;
                        return (
                            R &&
                                (null == (e = h.donations) ? void 0 : e.items) &&
                                (x.push(
                                    (0, i.jsx)(
                                        ev.F,
                                        {
                                            blockType: o.EntityTypes.Donations,
                                            blockId: eT.U.DONATY,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: h.donations.items.length,
                                            children: (0, i.jsx)(tR, {
                                                headingVariant: I,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, ep.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                            }),
                                        },
                                        o.EntityTypes.Donations,
                                    ),
                                ),
                                _++),
                            h.hasSimilarEntities &&
                                (x.push(
                                    (0, i.jsx)(
                                        ev.F,
                                        {
                                            blockType: o.EntityTypes.SimilarEntities,
                                            blockId: o.EntityTypes.SimilarEntities,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: null != (l = null == (a = h.similarEntities.data) ? void 0 : a.items.length) ? l : 0,
                                            children: (0, i.jsx)(eg.Q, {
                                                ...h.similarEntities,
                                                meta: { title: C({ id: 'page.similar-entities-block-title' }) },
                                                headingVariant: I,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, ep.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                                shouldSendAnalyticsOnLoaded: !0,
                                                setHasSentAnalyticsOnLoaded: h.similarEntities.setHasSentAnalyticsOnLoaded,
                                            }),
                                        },
                                        o.EntityTypes.SimilarEntities,
                                    ),
                                ),
                                _++),
                            h.hasOtherAlbumVersions &&
                                (null == (t = h.otherAlbumVersions) ? void 0 : t.length) &&
                                (x.push(
                                    (0, i.jsx)(
                                        ev.F,
                                        {
                                            blockType: o.EntityTypes.OtherAlbumVersions,
                                            blockId: o.EntityTypes.OtherAlbumVersions,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: null != (r = null == (s = h.otherAlbumVersions) ? void 0 : s.length) ? r : 0,
                                            children: (0, i.jsx)(ts.p, {
                                                isShimmerVisible: h.isLoading,
                                                isShimmerActive: !0,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, ep.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                                title: C({ id: 'entity-names.other-album-versions' }),
                                                albums: h.otherAlbumVersions,
                                                headingRef: d,
                                                headingVariant: I,
                                                shouldSendAnalyticsOnLoaded: !0,
                                                'data-test-id': c.Xk.album.OTHER_VERSIONS_CAROUSEL,
                                            }),
                                        },
                                        o.EntityTypes.OtherAlbumVersions,
                                    ),
                                ),
                                _++),
                            h.hasLatestGenreAlbums &&
                                E &&
                                (x.push(
                                    (0, i.jsx)(
                                        ev.F,
                                        {
                                            blockType: o.EntityTypes.GenreAlbums,
                                            blockId: o.EntityTypes.GenreAlbums,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: null != (m = null == (n = h.latestGenreAlbums) ? void 0 : n.items.length) ? m : 0,
                                            children: (0, i.jsx)(ts.p, {
                                                isShimmerVisible: h.isLatestGenreAlbumsLoading,
                                                isShimmerActive: !0,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, ep.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                                title: C({ id: 'entity-names.new-albums-in-genre' }),
                                                albums: null == (u = h.latestGenreAlbums) ? void 0 : u.items,
                                                headingVariant: I,
                                                shouldSendAnalyticsOnLoaded: !0,
                                                'data-test-id': c.Xk.album.GENRE_ALBUMS_CAROUSEL,
                                            }),
                                        },
                                        o.EntityTypes.GenreAlbums,
                                    ),
                                ),
                                _++),
                            h.hasOtherArtistAlbums &&
                                (x.push(
                                    (0, i.jsx)(
                                        ev.F,
                                        {
                                            blockType: o.EntityTypes.OtherAlbums,
                                            blockId: o.EntityTypes.OtherAlbums,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: null != (v = null == (b = h.otherArtistAlbums) ? void 0 : b.items.length) ? v : 0,
                                            children: (0, i.jsx)(ts.p, {
                                                isShimmerVisible: h.isOtherArtistAlbumsLoading,
                                                isShimmerActive: !0,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, ep.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                                title: C({ id: 'entity-names.other-albums-of-artist' }),
                                                albums: null == (p = h.otherArtistAlbums) ? void 0 : p.items,
                                                headingVariant: I,
                                                shouldSendAnalyticsOnLoaded: !0,
                                                'data-test-id': c.Xk.album.OTHER_ARTIST_ALBUMS_CAROUSEL,
                                            }),
                                        },
                                        o.EntityTypes.OtherAlbums,
                                    ),
                                ),
                                _++),
                            h.isArtistRecommendationsPromoAllowed &&
                                h.artistRecommendationsPromo &&
                                x.push(
                                    (0, i.jsx)(
                                        ev.F,
                                        {
                                            blockId: h.artistRecommendationsPromo.id,
                                            blockType: h.artistRecommendationsPromo.type,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: h.artistRecommendationsPromo.objectsCount,
                                            children: (0, i.jsx)(eA.x, {
                                                block: h.artistRecommendationsPromo,
                                                title: C({ id: 'page.artist-recommendations-promo-more-music-title' }),
                                                impId: h.artistRecommendationsPromoImpId,
                                                getArtistRecommendationsPromo: h.getArtistRecommendationsPromo,
                                                headingVariant: I,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, ep.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                            }),
                                        },
                                        h.artistRecommendationsPromo.id,
                                    ),
                                ),
                            x
                        );
                    });
                return (
                    h.id && h.isResolved && h.similarEntities.isNeededToLoad && h.isSimilarEntitiesEnabled && (0, s.use)(h.getSimilarEntities({ albumId: h.id })),
                    (0, i.jsxs)(ex.h, {
                        tabId: '',
                        tabPos: 0,
                        isTabSelectedByDefault: !1,
                        children: [
                            (0, i.jsx)(ev.F, {
                                blockType: o.EntityTypes.Header,
                                blockId: o.EntityTypes.Header,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: H,
                            }),
                            (0, i.jsx)(ev.F, {
                                blockType: o.EntityTypes.Tracks,
                                blockId: o.EntityTypes.Tracks,
                                blockPosX: 1,
                                blockPosY: 2,
                                objectsCount: S,
                                children: (0, i.jsx)(tG, {
                                    count: S,
                                    itemContentCallback: X,
                                    getDataByRange: P,
                                    ariaLabel: C({ id: 'entity-names.albums-tracks-list' }, { albumName: (null == (l = h.meta) ? void 0 : l.title) || '' }),
                                }),
                            }),
                            h.hasLabel &&
                                (0, i.jsx)(ev.F, {
                                    blockType: o.EntityTypes.Labels,
                                    blockId: o.EntityTypes.Labels,
                                    blockPosX: 1,
                                    blockPosY: 3,
                                    objectsCount: null != (n = null == (r = h.labels) ? void 0 : r.length) ? n : 0,
                                    children: (0, i.jsx)(t0, { album: h, size: 's', weight: 'normal', className: t6().label }),
                                }),
                            (0, i.jsxs)('div', {
                                className: eb().footerContainer,
                                children: [
                                    (0, i.jsxs)('div', { className: t6().carouselBlocks, children: [V, ' '] }),
                                    (0, i.jsx)(tm.A, { children: (0, i.jsx)(tu.w, { className: eb().footer }) }),
                                ],
                            }),
                        ],
                    })
                );
            });
            var at = a(85491),
                aa = a(27395),
                ai = a(62837),
                al = a(81828),
                as = a(70025);
            let ar = (e) => {
                var t;
                let a = null != (t = aa.nd.find((t) => t === e)) ? t : as.O.ABOUT;
                return { tab: a, index: aa.nd.indexOf(a) };
            };
            var ao = a(44440),
                an = a(14912),
                ad = a(38628),
                ac = a.n(ad);
            let au = (e) => {
                    let { title: t, description: a } = e;
                    return (0, i.jsxs)('div', {
                        className: ac().infoBlock,
                        children: [
                            (0, i.jsx)(x.t, { variant: 'span', type: 'entity', size: 'm', className: ac().infoTitle, children: t }),
                            (0, i.jsx)(x.t, { variant: 'span', type: 'entity', size: 'm', children: a }),
                        ],
                    });
                },
                am = (e) => {
                    let { album: t, content: a } = e;
                    if (!a) return null;
                    switch (a.kind) {
                        case 'labels':
                            return (0, i.jsx)(t0, { album: t, size: 'm', weight: 'medium', className: ac().label });
                        case 'text':
                            return (0, i.jsx)(au, { title: a.title, description: a.names });
                    }
                },
                ab = (e) => {
                    let { album: t, about: a, tabValue: l, tabElementId: s } = e,
                        { index: r } = ar(as.O.ABOUT);
                    return (0, i.jsx)(at.Kp, {
                        name: r,
                        value: l,
                        elementId: s,
                        children: (0, i.jsxs)('div', {
                            className: ac().contentAbout,
                            children: [
                                null !== a.description &&
                                    (0, i.jsx)(x.t, {
                                        variant: 'div',
                                        type: 'entity',
                                        size: 'm',
                                        className: eb().text,
                                        children: (0, i.jsx)('span', { dangerouslySetInnerHTML: { __html: a.description } }),
                                    }),
                                a.hasInfo &&
                                    (0, i.jsxs)('div', {
                                        className: eb().text,
                                        children: [
                                            a.readers && (0, i.jsx)(au, { title: a.readersTitle, description: a.readers }),
                                            a.withDuration && (0, i.jsx)(au, { title: a.durationTitle, description: a.durationText }),
                                            (0, i.jsx)(am, { album: t, content: a.publisher }),
                                            a.isExplicit && (0, i.jsx)(au, { title: a.ageLimitTitle, description: a.ageLimit }),
                                        ],
                                    }),
                            ],
                        }),
                    });
                };
            var ap = a(76843),
                av = a(18486),
                ah = a(72086),
                ax = a.n(ah);
            let a_ = (0, l.PA)((e) => {
                let { className: t, headingVariant: a = 'h2', title: l, ariaLabel: r } = e;
                (0, ef.W)();
                let { album: n, sonataState: d } = (0, g.g)(),
                    { from: c, utmLink: u } = (0, eN.f)({ pageId: L.b.PODCAST, blockId: eT.U.PODCAST, contextId: n.id, contextType: e_.K.Album }),
                    m = (0, s.useMemo)(
                        () =>
                            n.lastEpisodes.map((e, t) => {
                                let a = ((e, t) => (t && e.data ? e.data : null))(e, n.isResolved);
                                return a
                                    ? (0, i.jsx)(
                                          eh.B,
                                          {
                                              objectType: o.DomainObjectType.PodcastEpisode,
                                              objectId: String(a.id),
                                              objectPosX: 1,
                                              objectPosY: t + 1,
                                              children: (0, i.jsx)(ap.K, {
                                                  track: a,
                                                  playContextParams: {
                                                      contextData: { type: e_.K.Album, meta: n.contextMeta, from: c, utmLink: u },
                                                      queueParams: { index: e.positionInContext, entityId: a.id },
                                                      loadContextMeta: !0,
                                                      entitiesData: d.unloadedEntitiesDataFromModels,
                                                  },
                                              }),
                                          },
                                          a.id,
                                      )
                                    : (0, i.jsx)(t_.D, { isActive: !0, className: ax().shimmerItem, variant: th.X.ALBUM }, t);
                            }),
                        [n.lastEpisodes, n.isResolved, n.contextMeta, c, u, d.unloadedEntitiesDataFromModels],
                    );
                return (0, i.jsxs)('div', {
                    className: (0, ep.$)(t, ax().root),
                    children: [
                        (0, i.jsx)(av.T, { headingVariant: a, className: ax().blockHeader, title: l }),
                        (0, i.jsx)('div', { role: 'list', 'aria-label': r, tabIndex: 0, children: m }),
                    ],
                });
            });
            var aj = a(10079),
                aA = a(47934),
                ag = a(85178),
                ay = a.n(ag);
            let af = {
                    'authors-books': c.e8.album.AUTHORS_BOOKS,
                    'category-albums': c.e8.album.CATEGORY_ALBUMS,
                    'labels-albums': c.e8.album.LABELS_ALBUMS,
                    'similar-albums': c.e8.album.SIMILAR_ALBUMS,
                },
                ak = (0, l.PA)((e) => {
                    var t, a;
                    let { isShimmerVisible: l, isShimmerActive: s, className: r, headingVariant: n = 'h2' } = e,
                        { album: d } = (0, g.g)();
                    return (
                        (0, ef.W)(),
                        (0, i.jsx)('div', {
                            className: (0, ep.$)(r, ay().root),
                            children:
                                null == (a = d.relatedContent) || null == (t = a.items)
                                    ? void 0
                                    : t.map((e, t) => {
                                          let a = af[e.type] || '';
                                          return (0, i.jsx)(
                                              aA.O,
                                              {
                                                  headingVariant: n,
                                                  title: e.title,
                                                  isShimmerVisible: l,
                                                  isShimmerActive: s,
                                                  className: (0, ep.$)(ay().root, r),
                                                  containerClassName: ay().carousel,
                                                  headerClassName: ay().header,
                                                  'data-test-id': a,
                                                  children: e.albums.map((e, t) =>
                                                      (0, i.jsx)(
                                                          eh.B,
                                                          {
                                                              objectType: o.DomainObjectType.Podcast,
                                                              objectId: String(e.id),
                                                              objectPosX: t + 1,
                                                              objectPosY: 1,
                                                              children: (0, i.jsx)(aj.a, { album: e, contentLinesCount: 3, withLikesCount: !0, withAddition: !1 }),
                                                          },
                                                          e.id,
                                                      ),
                                                  ),
                                              },
                                              ''.concat(e.type).concat(t),
                                          );
                                      }),
                        })
                    );
                }),
                aC = (0, l.PA)((e) => {
                    var t, a, l;
                    let { content: s } = e,
                        { album: r } = (0, g.g)(),
                        n = s.isAbout && r.relatedContent && r.relatedContent.items && r.relatedContent.items.length > 0;
                    return (0, i.jsxs)('div', {
                        className: eb().footerContainer,
                        children: [
                            s.withLastEpisodes &&
                                (0, i.jsx)(ev.F, {
                                    blockType: o.EntityTypes.LatestEpisodes,
                                    blockId: o.EntityTypes.LatestEpisodes,
                                    blockPosX: 1,
                                    blockPosY: 2,
                                    objectsCount: r.lastEpisodes.length,
                                    children: (0, i.jsx)(a_, { className: ac().lastEpisodes, title: s.lastEpisodesTitle, ariaLabel: s.lastEpisodesListLabel }),
                                }),
                            n &&
                                (0, i.jsx)(ev.F, {
                                    blockType: o.EntityTypes.Podcasts,
                                    blockId: o.EntityTypes.Podcasts,
                                    blockPosX: 1,
                                    blockPosY: 3,
                                    objectsCount: null != (l = null == (a = r.relatedContent) || null == (t = a.items) ? void 0 : t.length) ? l : 0,
                                    children: (0, i.jsx)(ak, { isShimmerVisible: r.isRelatedContentLoading, isShimmerActive: !0 }),
                                }),
                            (0, i.jsx)(tm.A, { children: (0, i.jsx)(tu.w, { className: eb().footer }) }),
                        ],
                    });
                });
            var aT = a(31532),
                aN = a(108),
                aP = a(52589),
                aI = a.n(aP);
            let aL = (0, l.PA)((e) => {
                    let { album: t, contextMenuChildren: a, className: l, 'aria-labelledby': r, forwardRef: o, onVersionClick: n } = e,
                        { formatMessage: d } = (0, ei.A)(),
                        { shouldShowBuySubscriptionModal: m, showBuySubscriptionModal: v } = (0, eP.q)();
                    (0, ef.W)();
                    let { from: x, utmLink: _ } = (0, eN.f)({ pageId: L.b.ALBUM, blockId: eT.U.ALBUM, contextType: e_.K.Album, contextId: t.id }),
                        {
                            user: j,
                            settings: { isMobile: A },
                            sonataState: y,
                            modals: { imageSliderModal: f },
                            paywall: { modal: k },
                        } = (0, g.g)(),
                        C = (0, eC.P)(),
                        { iconSize: T, controlSize: N } = (0, eR.q)(A),
                        P = A && !j.isAuthorized && t.isAvailable,
                        I = A && !j.hasPlus && j.isAuthorized && t.isAvailable,
                        S = P || I,
                        B = (0, eI.N)(),
                        E = (0, aN.$)(t.isLiked, t.type),
                        O = (0, ek.r)(t.type),
                        w = (0, eL.j)(),
                        R = t.isCoverRestrictedByContentSettings,
                        M = (t.isAvailable || t.isAudiobook) && !R,
                        D = !!t.coverUri && !R,
                        U = (0, s.useMemo)(() => {
                            if (t.shouldShowBooksBadge) return (0, i.jsx)(h.t, { variant: 'yandexBooks'.concat(w), className: aI().booksLogo });
                        }, [t.shouldShowBooksBadge, w]),
                        z = !j.hasPlus && t.isAvailableOnlyForPlus,
                        H = (0, aT.c)(t.isPodcast ? t : null),
                        { isPlaying: X, togglePlay: V } = (0, eS.D)({
                            playContextParams: {
                                contextData: { type: e_.K.Album, meta: { id: t.id }, from: x, utmLink: _ },
                                loadContextMeta: !0,
                                entitiesData: y.unloadedEntitiesDataFromModels,
                            },
                        }),
                        F = (0, p.c)(() => {
                            t.coverUri && f.openImages({ images: [t.coverUri] });
                        }),
                        K = (0, p.c)(() => {
                            if (!C()) {
                                if (m) return void v();
                                if (B) return void k.open();
                                V();
                            }
                        }),
                        Y = (0, s.useMemo)(
                            () =>
                                z
                                    ? (0, i.jsx)(ew, { className: aI().plusPaywallButton, albumType: t.type })
                                    : A
                                      ? (0, i.jsx)(eB.D, {
                                            className: (0, ep.$)(te().playControl, { [te().playControl_withLogin]: S }),
                                            buttonVariant: 'default',
                                            iconSize: S ? T : 'xxl',
                                            size: S ? N : void 0,
                                            isPlaying: X,
                                            onClick: K,
                                            variant: S ? 'default' : 'filled',
                                            disabled: !t.isAvailable,
                                            shouldSendAnalyticsOnPlayClick: !0,
                                        })
                                      : (0, i.jsx)(eB.D, {
                                            className: te().playControl,
                                            withRipple: !0,
                                            buttonVariant: 'default',
                                            radius: 'xxxl',
                                            size: 's',
                                            color: 'primary',
                                            iconSize: 'xxs',
                                            isPlaying: X,
                                            onClick: K,
                                            disabled: !t.isAvailable,
                                            shouldSendAnalyticsOnPlayClick: !0,
                                            children: (0, i.jsx)(b.A, { id: 'player-actions.listen' }),
                                        }),
                            [z, A, X, K, t.isAvailable, t.type, S, T, N],
                        ),
                        { actionButton: q } = t,
                        W = (0, u.L)(() =>
                            (0, i.jsx)('div', {
                                className: (0, ep.$)(aI().controlsBlock, { [aI().controlsBlock_withPaywallButton]: z }),
                                children: (0, i.jsxs)('div', {
                                    className: (0, ep.$)(te().controls, {
                                        [te().controls_withActionButton]: null == q ? void 0 : q.url,
                                        [te().controls_withPaywallButton]: z,
                                        [aI().controls_withPaywallButton]: z,
                                    }),
                                    'data-test-id': c.e8.pageHeader.NON_MUSIC_PAGE_HEADER_CONTROLS,
                                    children: [
                                        (0, i.jsx)(eh.B, { objectType: t.mainObjectType, objectId: String(t.id), objectPosX: 1, objectPosY: 1, children: Y }),
                                        (null == q ? void 0 : q.url) && (0, i.jsx)(ez, { button: q }),
                                        (0, i.jsx)(eh.B, {
                                            objectType: t.mainObjectType,
                                            objectId: String(t.id),
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, i.jsx)(eJ, { album: t, likeButtonAriaLabel: E, withLikeButton: !z, contextMenuChildren: a }),
                                        }),
                                    ],
                                }),
                            }),
                        ),
                        $ = (0, s.useMemo)(() => (0, i.jsx)('div', { className: aI().meta, children: (0, i.jsx)(e5, { album: t }) }), [t]);
                    return (0, i.jsx)(e9.k, {
                        ref: o,
                        headingVariant: 'h1',
                        className: l,
                        controls: W,
                        meta: $,
                        entityName: O,
                        entityNameIcon: U,
                        title: t.title,
                        cover: (0, i.jsx)(e3.I, {
                            coverVariant: 'square',
                            coverUri: t.coverUri,
                            isAvailable: M,
                            withPlusBadge: t.isAvailableOnlyForPlus,
                            onClick: D ? F : void 0,
                            'aria-label': D ? d({ id: 'slider.view-cover' }) : void 0,
                        }),
                        'aria-labelledby': r,
                        version: t.version,
                        onVersionClick: n,
                        disclaimerLabel: H,
                        showMobileLoginButton: P,
                        showMobileSubscriptionButton: I,
                    });
                }),
                aS = (0, s.forwardRef)((e, t) => (0, i.jsx)(aL, { forwardRef: t, ...e }));
            var aB = a(87366),
                aE = a(76099);
            let aO = (0, l.PA)((e) => {
                let { tabsState: t, tabsTexts: a, onTabChange: l, children: r } = e,
                    { album: o } = (0, g.g)(),
                    n = (0, s.useRef)(null);
                return o.isLoading || !o.meta || o.isRejected
                    ? (0, i.jsx)(ey.c, { className: eb().header, isActive: !0 })
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(aS, {
                                  album: o.meta,
                                  className: eb().header,
                                  contextMenuChildren: (0, i.jsx)(t9, { albumId: o.meta.id, albumTitle: o.meta.title, albumCoverUri: o.meta.coverUri }),
                              }),
                              (0, i.jsx)(aE.wI, {
                                  className: ac().tabCarousel,
                                  ...t,
                                  onTabChange: l,
                                  ref: n,
                                  children: aa.nd.map((e, t) => (0, i.jsx)(aB.o, { className: ac().tab, title: a[e], value: t }, e)),
                              }),
                              r,
                          ],
                      });
            });
            var aw = a(65912);
            let aR = (0, l.PA)((e) => {
                    var t;
                    let { content: a, from: l, utmLink: s, getStorePlayContextParams: r } = e,
                        { album: n, sonataState: d } = (0, g.g)(),
                        { formatMessage: c } = (0, ei.A)(),
                        u = tv({ album: n }),
                        m = tN({
                            element: (e, t) => {
                                if (e.data && e.type !== tn.r.TEXT)
                                    return (0, i.jsx)(eh.B, {
                                        objectType: o.DomainObjectType.Track,
                                        objectId: String(e.data.id),
                                        objectPosX: 1,
                                        objectPosY: t + 1,
                                        children: (0, i.jsx)(ap.K, {
                                            track: e.data,
                                            viewType: aw.D.ALBUM,
                                            position: e.position,
                                            playContextParams: r(t, {
                                                contextData: { type: e_.K.Album, meta: n.contextMeta, from: l, utmLink: s },
                                                queueParams: { index: e.positionInContext, entityId: e.data.id },
                                                loadContextMeta: !0,
                                                entitiesData: d.unloadedEntitiesDataFromModels,
                                            }),
                                        }),
                                    });
                            },
                            isNonMusic: !0,
                            album: n,
                        }),
                        b = a.isAbout ? 0 : n.items.length || 10,
                        p = ((e) => {
                            let { content: t, title: a, formatMessage: i } = e;
                            if (t.withTrackList)
                                return i('audiobook' === t.listType ? { id: 'non-music.audiobook-list' } : { id: 'podcast.episodes-list' }, { albumName: a || '' });
                        })({ content: a, title: null == (t = n.meta) ? void 0 : t.title, formatMessage: c });
                    return a.withTrackList
                        ? (0, i.jsx)(ev.F, {
                              blockType: o.EntityTypes.Episodes,
                              blockId: o.EntityTypes.Episodes,
                              blockPosX: 1,
                              blockPosY: 2,
                              objectsCount: b,
                              children: (0, i.jsx)(tG, { count: b, getDataByRange: u, itemContentCallback: m, role: 'tabpanel', ariaLabel: p }),
                          })
                        : null;
                }),
                aM = (0, l.PA)(() => {
                    var e, t, a, l, n, d;
                    let c = (0, td.w)(),
                        { album: u } = (0, g.g)(),
                        m = (null == (e = u.meta) ? void 0 : e.isAudiobook) ? L.b.AUDIOBOOK : L.b.PODCAST,
                        b = (null == (t = u.meta) ? void 0 : t.isAudiobook) ? eT.U.AUDIOBOOK : eT.U.PODCAST,
                        { from: p, utmLink: v } = (0, eN.f)({ pageId: m, blockId: b, contextType: e_.K.Album, contextId: u.id }),
                        h = (0, s.useId)(),
                        { formatMessage: x } = (0, ei.A)(),
                        _ = (0, r.useSearchParams)(),
                        j = (0, an.X)(),
                        A = (0, s.useMemo)(() => {
                            let { index: e } = ar(_.get(C.K.ACTIVE_TAB));
                            return e;
                        }, [_]),
                        y = (0, at.zb)(A),
                        [f, k] = (0, s.useState)(aa.nd[y.value]),
                        T = (0, s.useMemo)(() => {
                            var e, t;
                            return ((e) => {
                                let { isFairyTale: t, isAudiobook: a, tracksCount: i, formatMessage: l } = e;
                                return t
                                    ? { about: l({ id: 'non-music.fairytale-tab-about' }), 'track-list': l({ id: 'non-music.audiobook-tab-tracks' }) }
                                    : a
                                      ? { about: l({ id: 'non-music.audiobook-tab-about' }), 'track-list': l({ id: 'non-music.audiobook-tab-tracks' }) }
                                      : { about: l({ id: 'podcast.tab-about' }), 'track-list': l({ id: 'podcast.tab-tracks' }, { value: i }) };
                            })({
                                isFairyTale: null == (e = u.meta) ? void 0 : e.isFairyTale,
                                isAudiobook: null == (t = u.meta) ? void 0 : t.isAudiobook,
                                tracksCount: u.tracks.length,
                                formatMessage: x,
                            });
                        }, [null == (a = u.meta) ? void 0 : a.isAudiobook, null == (l = u.meta) ? void 0 : l.isFairyTale, u.tracks.length, x]),
                        N = (0, s.useMemo)(
                            () => (e) => {
                                var t;
                                if (!y.onTabChange || e === y.value) return;
                                y.onTabChange(e);
                                let a = null != (t = aa.nd[e]) ? t : as.O.ABOUT;
                                k(a);
                                let i = (0, ao.b)(C.K.ACTIVE_TAB, a);
                                i && j(i);
                            },
                            [y, j],
                        ),
                        P = ((e) => {
                            let { formatMessage: t } = (0, ei.A)();
                            return ((e, t) => {
                                let { minutes: a, hours: i } = J(e),
                                    l = '';
                                return (
                                    i > 0 && (l += t({ id: 'time.hours' }, { hours: i })),
                                    a > 0 && ((l += l.length > 0 ? ' ' : ''), (l += t({ id: 'time.minutes-left' }, { minutes: a }))),
                                    l
                                );
                            })(e, t);
                        })((null == (n = u.meta) ? void 0 : n.durationSec) || 0),
                        I = (0, s.useMemo)(() => {
                            let e = ((e, t) => {
                                var a, i, l;
                                let { album: s, description: r, labels: o, contentWarning: n, durationText: d } = e,
                                    c = (0, tQ.p)({ labels: o, type: null == s ? void 0 : s.type }),
                                    u = (0, al.A)(n),
                                    m = !!(null == s ? void 0 : s.durationSec),
                                    b = ''.concat(t(Number(c.count) > 1 ? { id: 'podcast.publishers-title' } : { id: 'podcast.publisher-title' }), ':');
                                return {
                                    description: r ? (0, en.ky)(r) : null,
                                    hasInfo: !!((null == s || null == (a = s.artists) ? void 0 : a.length) || m || (null == o ? void 0 : o.length) || u),
                                    readers: null == s || null == (i = s.artists) ? void 0 : i.map((e) => e.name).join(', '),
                                    withDuration: m,
                                    isExplicit: u,
                                    readersTitle: ''.concat(
                                        t(
                                            Number(null == s || null == (l = s.artists) ? void 0 : l.length) > 1
                                                ? { id: 'non-music.audiobook-artists' }
                                                : { id: 'non-music.audiobook-artist' },
                                        ),
                                        ':',
                                    ),
                                    durationTitle: ''.concat(t({ id: 'time.duration' }), ':'),
                                    ageLimitTitle: ''.concat(t({ id: 'podcast.age-limit' }), ':'),
                                    ageLimit: ai.JU.AGE_18,
                                    durationText: d,
                                    publisher: ((e, t) => {
                                        let { labels: a, title: i } = e;
                                        return a.hasLabels ? { kind: 'labels', labels: tZ(a, t) } : a.names ? { kind: 'text', title: i, names: a.names } : null;
                                    })({ labels: c, title: b }, t),
                                };
                            })({ album: u.meta, description: u.description, labels: u.labels, contentWarning: u.contentWarning, durationText: P }, x);
                            return (0, i.jsx)(ab, { album: u, about: e, tabValue: y.value, tabElementId: h });
                        }, [u, x, P, y.value, h]);
                    (0, s.useEffect)(() => {
                        u.isResolved && (u.loadLastEpisodes(), u.getRelatedContent());
                    }, [u, u.isResolved, u.loadLastEpisodes, u.getRelatedContent]);
                    let S = ((e, t) => {
                        let { type: a, activeTab: i, lastEpisodesCount: l } = e,
                            s = i === as.O.ABOUT,
                            r = i === as.O.TRACKS,
                            o = a === G._.AUDIOBOOK ? 'audiobook' : 'podcast';
                        return {
                            isAbout: s,
                            withTrackList: r,
                            withLastEpisodes: s && a === G._.PODCAST && l > 0,
                            listType: r ? o : null,
                            lastEpisodesTitle: t({ id: 'entity-names.podcast-last-episodes' }),
                            lastEpisodesListLabel: t({ id: 'podcast.last-episodes-list' }),
                        };
                    })({ type: null == (d = u.meta) ? void 0 : d.type, activeTab: f, lastEpisodesCount: u.lastEpisodes.length }, x);
                    return (0, i.jsxs)(ex.h, {
                        tabId: null != f ? f : as.O.ABOUT,
                        tabPos: y.value + 1,
                        isTabSelectedByDefault: !1,
                        children: [
                            (0, i.jsx)(ev.F, {
                                blockType: o.EntityTypes.Header,
                                blockId: o.EntityTypes.Header,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, i.jsx)(aO, { tabsState: y, tabsTexts: T, onTabChange: N, children: I }),
                            }),
                            (0, i.jsx)(aR, { content: S, from: p, utmLink: v, getStorePlayContextParams: c }),
                            (0, i.jsx)(aC, { content: S }),
                        ],
                    });
                }),
                aD = (0, l.PA)((e) => {
                    var t, a, l, o, d, b, p, v, h, x;
                    let { albumId: _, trackId: j, preloadedAlbum: A, preloadedCpa: y, isTrackLegalRejected: f } = e,
                        { contentScrollRef: L, setContentScrollRef: B } = (0, w.g)(),
                        H = (0, r.useSearchParams)(),
                        X = ((e) => {
                            let { searchParams: t = {} } = e;
                            return 'bandlink' === t[C.K.UTM_SOURCE] || !!t[C.K.CLID] || !!t[C.K.REF_ID];
                        })({ searchParams: Object.fromEntries(H.entries()) }),
                        { user: V, album: F, track: K, sonataState: Y, albumCPA: q } = (0, g.g)(),
                        { checkIsValidClid: W, setClidToQuery: $, deleteClidFromQuery: G } = (0, O.I)(),
                        Z = (0, S.y)(null == (t = F.meta) ? void 0 : t.averageColor),
                        { headerStyle: Q } = (0, T.Q)(Z);
                    (0, n.u)();
                    let { deprecationUrl: J, shouldRedirect: ee } = ((e) => {
                            let { albumId: t, deprecationTargetAlbumId: a, trackId: i, realId: l, searchParams: s } = e,
                                r = Number(t),
                                o = new URLSearchParams(s);
                            (o.delete('albumId'), o.delete('trackId'));
                            let n = Object.fromEntries(o);
                            if ('number' == typeof a && a !== r) {
                                if (i) {
                                    let { href: e } = (0, P.u)('/album/:albumId/track/:trackId', { params: { albumId: a, trackId: i }, query: n });
                                    return { deprecationUrl: e, shouldRedirect: !0 };
                                }
                                let { href: e } = (0, P.u)('/album/:albumId', { params: { albumId: a }, query: n });
                                return { deprecationUrl: e, shouldRedirect: !0 };
                            }
                            if (i && l && l !== i) {
                                let { href: e } = (0, P.u)('/album/:albumId/track/:trackId', { params: { albumId: t, trackId: l }, query: n });
                                return { deprecationUrl: e, shouldRedirect: !0 };
                            }
                            return { deprecationUrl: '', shouldRedirect: !1 };
                        })({
                            albumId: _,
                            deprecationTargetAlbumId: F.deprecationTargetAlbumId,
                            trackId: j,
                            realId: (null == (a = K.meta) ? void 0 : a.id) === j ? (null == (l = K.meta) ? void 0 : l.realId) : void 0,
                            searchParams: H,
                        }),
                        et = (0, I.c)({ album: F.meta, shouldHistoryBack: !0 }),
                        en = !!(null == (o = F.meta) ? void 0 : o.isNonMusic),
                        ed = !!(j && (f || ((null == (d = K.meta) ? void 0 : d.id) === j && K.meta.isLegalRejected)));
                    (((e) => {
                        var t;
                        let { albumId: a, trackId: i, isNonMusic: l } = e,
                            { setDeeplink: r } = null != (t = (0, eo.P)()) ? t : {};
                        (0, s.useEffect)(() => {
                            if (i) {
                                let e = l ? void 0 : { playTrack: i, openPlayer: !0, lyricsMode: !0 },
                                    { href: t } = (0, P.u)('/album/:albumId/track/:trackId', { params: { albumId: a, trackId: i }, query: e });
                                null == r || r(t);
                            } else {
                                let { href: e } = (0, P.u)('/album/:albumId', { params: { albumId: a } });
                                null == r || r(e);
                            }
                            return () => {
                                null == r || r(null);
                            };
                        }, [a, l, r, i]);
                    })({ albumId: _, trackId: j, isNonMusic: en }),
                        (0, s.useEffect)(() => {
                            var e;
                            (null == (e = F.meta) ? void 0 : e.isUnsafeLegal) && et();
                        }, [null == (b = F.meta) ? void 0 : b.isUnsafeLegal, et]),
                        (0, s.useLayoutEffect)(
                            () => (
                                j && _ && !f && K.open({ trackId: j, albumId: Number(_) }),
                                () => {
                                    K.reset();
                                }
                            ),
                            [_, f, j, K],
                        ),
                        (0, s.useLayoutEffect)(() => {
                            ed && String(K.trackId) === j && K.close();
                        }, [ed, j, K, K.trackId]),
                        (0, s.useEffect)(() => {
                            var e, t;
                            ed &&
                                (null == (e = K.meta) ? void 0 : e.id) === j &&
                                (null == (t = K.meta) ? void 0 : t.resolveAllDisclaimers) &&
                                K.meta.resolveAllDisclaimers();
                        }, [ed, j, K.meta]),
                        (0, s.useEffect)(() => {
                            W(q.cpa, Number(_)) || G();
                        }, [W, _, q.cpa, G]),
                        (0, s.useEffect)(
                            () => (
                                F.id && F.id !== Number(_) && (F.reset(Y), G()),
                                () => {
                                    (F.reset(Y), G());
                                }
                            ),
                            [F, _, Y, G, q],
                        ),
                        (0, R.J)(F.isResolved),
                        ((e, t, a, i, l) => {
                            var r, o;
                            let { fullscreenVideoPlayer: n } = (0, g.g)(),
                                d = null == e ? void 0 : e.meta,
                                c = null == e ? void 0 : e.isLoading,
                                u = null == e ? void 0 : e.isRejected,
                                m = null == d ? void 0 : d.isLegalRejected,
                                b = null == i ? void 0 : i.isLegalRejected,
                                p = null == i || null == (r = i.resolvedModalData) ? void 0 : r.title,
                                v = null == d || null == (o = d.resolvedModalData) ? void 0 : o.title,
                                h = (0, s.useCallback)(
                                    (e) => {
                                        if (a && (l || b)) {
                                            if (!p) return;
                                            return { title: p };
                                        }
                                        if (m) {
                                            if (!v) return;
                                            return { title: v };
                                        }
                                        return t ? void 0 : u ? {} : d && !c ? ea((0, U.f)(d), e) : void 0;
                                    },
                                    [d, c, u, m, v, l, a, b, p, t],
                                );
                            (0, z.C)(n.modal.isOpened ? null : h);
                        })(F, K.isOpened, j, K.meta, ed));
                    let ec = (0, u.L)(() => (en ? (0, i.jsx)(aM, {}) : (0, i.jsx)(ae, {}))),
                        em = [];
                    (_ &&
                        F.isNeededToLoad &&
                        (em.push(F.getData({ albumId: Number(_), resumeStream: !1, preloadedAlbum: A, sonataState: Y }), F.getDonations({ albumId: Number(_) })),
                        (X || y) && em.push(q.getCpa({ albumId: Number(_), preloadedCpa: y }))),
                        em.length && (0, s.use)(Promise.allSettled(em)),
                        (0, s.useEffect)(() => {
                            q.cpa && F.id && $(q.cpa, F.id);
                        }, [q.cpa, F.id, $]),
                        F.isNotFound && (0, r.notFound)(),
                        ee && (0, r.redirect)(J),
                        ((e) => {
                            let { album: t } = e,
                                a = (0, s.useRef)(0),
                                { notify: l } = (0, es.l)(),
                                { formatMessage: r } = (0, ei.A)();
                            (0, s.useMemo)(
                                () => () => {
                                    if (!t.isNotFound && (t.isRejected || (!t.meta && !t.isLoading))) {
                                        var e;
                                        if (!a || a.current > 0) return;
                                        let s = (null == (e = t.meta) ? void 0 : e.isPodcast)
                                            ? r({ id: 'podcast-errors.error-during-loading-podcast' })
                                            : r({ id: 'album-errors.error-during-loading-album' });
                                        (l((0, i.jsx)(er.h, { error: s }), { containerId: el.u.ERROR }), a.current++);
                                    }
                                },
                                [t.isLoading, t.isNotFound, t.isRejected, t.meta, r, l],
                            )();
                        })({ album: F }));
                    let ep = (null == (p = K.meta) ? void 0 : p.id) === j ? (null == (v = K.meta) ? void 0 : v.resolvedModalData) : null,
                        ev = ed ? ep : null == (h = F.meta) ? void 0 : h.resolvedModalData;
                    if (F.isCacheNotFound) return (0, i.jsx)(k, {});
                    if ((null == (x = F.meta) ? void 0 : x.isLegalRejected) || ed) return (0, i.jsx)(M.M, { data: ev });
                    let eh = en ? c.Xk.album.NON_MUSIC_ALBUM_PAGE : c.Xk.album.ALBUM_PAGE;
                    return (0, i.jsx)(E, {
                        pageAlbumId: Number(_),
                        children: (0, i.jsxs)(N.h, {
                            scrollElement: L,
                            children: [
                                (0, i.jsx)(D.Y, {}),
                                (0, i.jsxs)(m.C, {
                                    scrollableContainerRef: B,
                                    className: eb().root,
                                    containerClassName: eb().content,
                                    scrollContentClassName: eb().scrollContent,
                                    'data-test-id': eh,
                                    children: [(0, i.jsx)('div', { className: eb().averageColorBackground, style: Q }), ec, (0, i.jsx)(eu, { user: V, album: F })],
                                }),
                            ],
                        }),
                    });
                }),
                aU = (0, l.PA)((e) => {
                    var t;
                    let { album: a } = (0, g.g)();
                    return (0, i.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: o.AppScreen.AlbumScreen,
                        pageIdForFrom: L.b.ALBUM,
                        mainObjectId: e.albumId,
                        mainObjectType: (null == (t = a.meta) ? void 0 : t.id) === Number(e.albumId) && a.isResolved ? a.meta.mainObjectType : void 0,
                        children: (0, i.jsx)(aD, { ...e }),
                    });
                });
        },
        64310: (e, t, a) => {
            'use strict';
            a.d(t, { n: () => n });
            var i = a(88800),
                l = a(65724),
                s = a(1952),
                r = a(48082),
                o = a.n(r);
            let n = (e) => {
                let { className: t, textClassName: a, isActive: r } = e;
                return (0, i.jsx)('div', { className: (0, l.$)(o().root, t), children: (0, i.jsx)(s.W, { className: (0, l.$)(o().text, a), isActive: r, radius: 's' }) });
            };
        },
        69750: (e) => {
            e.exports = {
                carouselBlocks: 'AlbumContent_carouselBlocks__bOsTV',
                carouselBlock: 'AlbumContent_carouselBlock__QhSlm',
                carouselBlockHeader: 'AlbumContent_carouselBlockHeader__Liibv',
                carouselContainer: 'AlbumContent_carouselContainer__Y1M_e',
                label: 'AlbumContent_label__2jz4j',
            };
        },
        70025: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => i });
            let i = { ABOUT: 'about', TRACKS: 'track-list' };
        },
        70278: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => l });
            var i = a(59918);
            let l = (e) => {
                var t;
                if (!e)
                    return {
                        id: 0,
                        title: '',
                        availableForOptions: [],
                        availableForPremiumUsers: !0,
                        artists: [],
                        volumes: [],
                        ogImage: '',
                        availablePartially: !1,
                        trackCount: 0,
                        recent: !1,
                        veryImportant: !1,
                        labels: [],
                        metaType: '',
                        availableForMobile: !0,
                    };
                let a = (null == (t = e.artists) ? void 0 : t.map(i.N)) || [];
                return {
                    id: e.id,
                    title: e.title,
                    type: e.type,
                    coverUri: e.coverUri,
                    year: e.year,
                    version: e.version,
                    availableForOptions: e.availableForOptions || [],
                    availableForPremiumUsers: e.availableForPremiumUsers || !0,
                    artists: a,
                    volumes: [],
                    ogImage: e.coverUri || '',
                    availablePartially: !1,
                    trackCount: e.trackCount || 0,
                    recent: !1,
                    veryImportant: !1,
                    labels: [],
                    metaType: '',
                    availableForMobile: !0,
                };
            };
        },
        71227: (e, t, a) => {
            'use strict';
            a.d(t, { v: () => m });
            var i = a(88800),
                l = a(84961),
                s = a(53548),
                r = a(50987),
                o = a(33580),
                n = a(17392),
                d = a(31006),
                c = a(19696);
            let u = (0, l.PA)((e) => {
                    let { onClick: t, className: a, size: l = 's', iconSize: s = 'xxs', forwardRef: u, ...m } = e,
                        { formatMessage: b } = (0, r.A)();
                    return (0, i.jsx)(d.t, {
                        ref: u,
                        size: l,
                        variant: 'default',
                        radius: 'round',
                        color: 'secondary',
                        onClick: t,
                        className: a,
                        'aria-label': b({ id: 'donation.button-text' }),
                        icon: (0, i.jsx)(c.t, { size: s, variant: 'ruble' }),
                        ...(0, o.OZ)(m),
                        'data-test-id': n.S7.DONATION_BUTTON,
                    });
                }),
                m = (0, s.forwardRef)((e, t) => (0, i.jsx)(u, { forwardRef: t, ...e }));
        },
        72074: (e) => {
            e.exports = { root: 'AlbumDonationMenuItem_root__Ajw_w', cover: 'AlbumDonationMenuItem_cover__Gg8_a', image: 'AlbumDonationMenuItem_image__AI5zU' };
        },
        72086: (e) => {
            e.exports = { root: 'LastEpisodes_root__4JPKj', blockHeader: 'LastEpisodes_blockHeader__se7bd', shimmerItem: 'LastEpisodes_shimmerItem__Iirx5' };
        },
        72503: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => j });
            var i = a(88800),
                l = a(65724),
                s = a(53548),
                r = a(50987),
                o = a(74648),
                n = a(33580),
                d = a(31006),
                c = a(19696),
                u = a(15757),
                m = a(97674),
                b = a(24767),
                p = a(81877),
                v = a(91292),
                h = a(90285),
                x = a.n(h);
            let _ = (e) => {
                    let { artist: t, goal: a, onNavigateToArtist: s, onNavigateToDonation: h, forwardRef: _, ...j } = e,
                        { formatMessage: A } = (0, r.A)();
                    return (0, i.jsxs)('div', {
                        ref: _,
                        className: (0, l.$)(x().root, x().donation),
                        ...(0, n.OZ)(j),
                        children: [
                            (0, i.jsx)(u.t, {
                                radius: 'round',
                                className: x().cover,
                                children: (0, i.jsx)(v.N, {
                                    href: t.url,
                                    onClick: s,
                                    'aria-label': A({ id: 'entity-names.artist-name' }, { artistName: t.name }),
                                    children: (0, i.jsx)(p.B, {
                                        className: x().image,
                                        src: t.coverUri,
                                        isAvailable: t.isAvailable,
                                        size: 200,
                                        fit: 'cover',
                                        withAvatarReplace: !0,
                                        'aria-hidden': !0,
                                    }),
                                }),
                            }),
                            (0, i.jsxs)('div', {
                                className: x().container,
                                children: [
                                    (0, i.jsxs)('div', {
                                        className: x().text,
                                        children: [
                                            (0, i.jsx)(m.t, { variant: 'span', size: 'xs', weight: 'bold', lineClamp: 2, className: x().artist, children: t.name }),
                                            (0, i.jsx)(b.t, {
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'medium',
                                                lineClamp: 2,
                                                className: x().goal,
                                                children: a,
                                            }),
                                        ],
                                    }),
                                    (0, i.jsxs)(d.t, {
                                        role: 'link',
                                        size: 's',
                                        color: 'secondary',
                                        onClick: h,
                                        className: x().label,
                                        withRipple: !1,
                                        children: [
                                            (0, i.jsx)(c.t, { variant: 'ruble', size: 'xxxs' }),
                                            (0, i.jsx)(b.t, {
                                                type: 'text',
                                                size: 'm',
                                                weight: 'medium',
                                                variant: 'span',
                                                children: (0, i.jsx)(o.A, { id: 'donation.support-button' }),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                j = (0, s.forwardRef)((e, t) => (0, i.jsx)(_, { forwardRef: t, ...e }));
        },
        72858: (e) => {
            e.exports = { root: 'PlusPaywallButton_root__ftsxl', title: 'PlusPaywallButton_title__8PpX0', subtitle: 'PlusPaywallButton_subtitle__brC59' };
        },
        74929: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => c });
            var i = a(88800),
                l = a(53548),
                s = a(48686),
                r = a(94394),
                o = a(47934),
                n = a(10079);
            let d = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: a,
                        isShimmerActive: l,
                        title: d,
                        description: c,
                        albums: u,
                        className: m,
                        containerClassName: b,
                        headerClassName: p,
                        viewAllActionLink: v,
                        headingRef: h,
                        headingVariant: x,
                        shouldSendAnalyticsOnLoaded: _,
                        playbackBlockId: j,
                        ...A
                    } = e;
                    return (
                        (0, s.W)({ enabled: !!_ && !a }),
                        (0, i.jsx)(o.O, {
                            isShimmerVisible: a,
                            isShimmerActive: l,
                            className: m,
                            headerClassName: p,
                            containerClassName: b,
                            ref: t,
                            title: d,
                            description: c,
                            viewAllActionLink: v,
                            headingRef: h,
                            headingVariant: x,
                            ...A,
                            children:
                                null == u
                                    ? void 0
                                    : u.map((e, t) =>
                                          (0, i.jsx)(
                                              r.B,
                                              {
                                                  objectType: e.mainObjectType,
                                                  objectId: String(e.id),
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, i.jsx)(n.a, {
                                                      playbackBlockId: j,
                                                      album: e,
                                                      contentLinesCount: 3,
                                                      withAddition: !e.isNonMusic,
                                                      withLikesCount: e.isNonMusic,
                                                  }),
                                              },
                                              e.id,
                                          ),
                                      ),
                        })
                    );
                },
                c = (0, l.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        77560: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => s });
            var i = a(64485),
                l = a(31946);
            let s = (e) => {
                let { labels: t, type: a } = e;
                return {
                    items: null == t ? void 0 : t.map((e) => ({ ...e, link: (0, l.r)(e.id) })),
                    count: null == t ? void 0 : t.length,
                    hasLabels: !!(null == t ? void 0 : t.length),
                    isPublisher: a === i._.PODCAST,
                    names: null == t ? void 0 : t.map((e) => e.name).join(', '),
                };
            };
        },
        77783: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => b });
            var i = a(88800),
                l = a(65724),
                s = a(53548),
                r = a(33580),
                o = a(58205),
                n = a(18486),
                d = a(31764),
                c = a(23717),
                u = a.n(c);
            let m = (e) => {
                    let {
                            className: t,
                            forwardRef: a,
                            headerClassName: c,
                            containerClassName: m,
                            headingVariant: b,
                            title: p,
                            viewAllActionLink: v,
                            description: h,
                            children: x,
                            ..._
                        } = e,
                        j = (0, s.useId)(),
                        A = (0, s.useRef)(null);
                    return (0, i.jsxs)('section', {
                        ref: a,
                        className: (0, l.$)(u().root, t),
                        ...(0, r.OZ)(_),
                        children: [
                            (0, i.jsx)(n.T, {
                                className: c,
                                labeledForId: j,
                                title: p,
                                description: h,
                                viewAllActionLink: v,
                                controls: (0, i.jsx)(d.X, { className: u().controls, carouselRef: A }),
                                headingVariant: b,
                                withDescription: !!h,
                            }),
                            (0, i.jsx)(o.F, { ref: A, itemClassName: (0, l.$)(u().item, u().important), className: m, 'aria-labelledby': j, children: x }),
                        ],
                    });
                },
                b = (0, s.forwardRef)((e, t) => (0, i.jsx)(m, { forwardRef: t, ...e }));
        },
        81828: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => l });
            var i = a(91121);
            let l = (e) => e === i.K.EXPLICIT;
        },
        83357: (e) => {
            e.exports = { root: 'TextVolume_root__wxSaK' };
        },
        85178: (e) => {
            e.exports = { root: 'RelatedContent_root__Dl1Nr', carousel: 'RelatedContent_carousel__pmv5c', header: 'RelatedContent_header__527S3' };
        },
        86854: (e) => {
            e.exports = {
                meta: 'PageHeaderAlbumMeta_meta__zsMI8',
                artistCover: 'PageHeaderAlbumMeta_artistCover__L3jJ0',
                artistLabel: 'PageHeaderAlbumMeta_artistLabel__2WZSM',
                year: 'PageHeaderAlbumMeta_year__2X3NO',
                artists: 'PageHeaderAlbumMeta_artists__Nfdob',
                artistsSpoiler: 'PageHeaderAlbumMeta_artistsSpoiler__VOkfE',
                artistLink: 'PageHeaderAlbumMeta_artistLink__eTSrZ',
                year_dot: 'PageHeaderAlbumMeta_year_dot__TrSFr',
            };
        },
        90285: (e) => {
            e.exports = {
                root: 'DonationCard_root__81nc5',
                donation: 'DonationCard_donation__SlArJ',
                cover: 'DonationCard_cover__Mqb3g',
                image: 'DonationCard_image__xABTn',
                container: 'DonationCard_container__1xkqs',
                text: 'DonationCard_text__mdeXx',
                artist: 'DonationCard_artist__xq4Jw',
                goal: 'DonationCard_goal__6BdcG',
                label: 'DonationCard_label__T_hDw',
                shimmer: 'DonationCard_shimmer__cMO7r',
                shimmerContainer: 'DonationCard_shimmerContainer__9ZH20',
                shimmerText: 'DonationCard_shimmerText__TrtjR',
                shimmerCover: 'DonationCard_shimmerCover__U6Rwp',
                shimmerArtist: 'DonationCard_shimmerArtist__jRQCV',
                shimmerGoal: 'DonationCard_shimmerGoal__UGSTd',
                shimmerButton: 'DonationCard_shimmerButton__LYfOm',
            };
        },
        91147: (e) => {
            e.exports = { plusPaywallButton: 'PageHeaderAlbum_plusPaywallButton__yJWCh', booksLogo: 'PageHeaderAlbum_booksLogo__f4gjV' };
        },
        97434: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => o });
            var i = a(18755),
                l = a(46422),
                s = a(4370),
                r = a(85587);
            let o = (e, t) => {
                let a = (0, l.W)();
                return (0, i.c)(() => {
                    var i;
                    (null == t || t(),
                        (null == e ? void 0 : e.type) === r.Z.UNSAFE && e.shouldHistoryBack && (a.canBack ? a.back() : a.replaceState({ href: s.Z.main.href })),
                        null == e || null == (i = e.onDisclaimerRejectHandler) || i.call(e));
                });
            };
        },
        97826: (e, t, a) => {
            'use strict';
            function i(e, t) {
                return e.map((e) => 'https://'.concat(t, '/artist/').concat(e.id));
            }
            a.d(t, { x: () => i });
        },
        98939: (e, t, a) => {
            'use strict';
            a.d(t, { dZ: () => v, Nh: () => h, xW: () => c });
            var i = a(9519),
                l = a(98331),
                s = a(95958),
                r = a(33580),
                o = a(16992),
                n = a(69629);
            function d(e, t, a) {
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
                                                return [null === e ? 'null' : n(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return n(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(a);
                void 0 !== i && (e[t] = i);
            }
            let c = [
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
                let a = {},
                    i = e instanceof Headers ? e.entries() : Object.entries((0, r.u4)(e) ? e : {}),
                    l = 'request' === t ? s.VT : s.J9;
                for (let [e, t] of i) {
                    let i = e.toLowerCase(),
                        s = c.includes('request.headers.'.concat(i)) || c.includes('response.headers.'.concat(i)) ? 'SECRET' : t;
                    d(a, ''.concat(l, '.').concat(i), s);
                }
                return a;
            }
            function m(e) {
                return (0, r.u4)(e) ? e : {};
            }
            function b(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function p(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class v {
                logError(e, t, a, i) {
                    var l, s, r;
                    let o = m(a.cause),
                        n = m(o.request),
                        d = m(o.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (l = n.method) ? l : d.method,
                            url: b(n.url) || b(n.requestUrl) || b(d.url),
                            headers: null != (s = n.headers) ? s : d.headers,
                            body: 'function' == typeof n.json ? void 0 : null != (r = n.json) ? r : d.json,
                        },
                        response: void 0 === o.response ? void 0 : m(o.response),
                        error: a,
                        retryCount: i,
                    });
                }
                log(e) {
                    var t, a;
                    let { level: i, status: r, request: n, error: c } = e,
                        v = b(n.url),
                        h = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(v),
                        x = (function (e, t, a) {
                            let { request: i, response: l, retryCount: r } = e,
                                o = {};
                            if (
                                (d(o, s.uU, i.method),
                                d(o, s.U_, t),
                                d(o, s.NU, (null == a ? void 0 : a.search) ? a.search.slice(1) : void 0),
                                d(o, 'http.request.body', i.body),
                                d(o, 'http.request.retries', r),
                                Object.assign(o, u(i.headers, 'request')),
                                l)
                            ) {
                                let e = m(l.timings);
                                (d(o, s.z9, p(l)), d(o, s.n4, m(e.phases).total), Object.assign(o, u(l.headers, 'response')));
                            }
                            return o;
                        })(e, v, h),
                        _ = 'string' == typeof n.method && n.method ? n.method : 'unknown',
                        j = (0, l.n)({
                            component: 'Resource',
                            status: r,
                            method: _,
                            host: null != (t = null == h ? void 0 : h.origin) ? t : 'unknown',
                            path: null != (a = null == h ? void 0 : h.pathname) ? a : 'unknown',
                        });
                    if (!c) return void this.logger[i](j, x);
                    let [A, g] = (0, o.$)(j, c),
                        y = { ...x, ...g };
                    (d(y, 'exception.data', c.data), this.logger[i](A, y));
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
                            let t = m(e),
                                a = p(t);
                            if (void 0 !== a && a >= 200 && a <= 299) {
                                let a = m(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: a.method, url: e.url, headers: a.headers, body: a.body }, response: t });
                            }
                            return e;
                        }),
                        (0, i._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let h = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99890: (e, t, a) => {
            'use strict';
            a.d(t, { C8: () => s, UC: () => r, dM: () => o, uV: () => n });
            var i = a(89916),
                l = a(98939);
            let s = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                r = (e) => (e.uid ? 'authorized' : 'no-uid'),
                o = (e) => {
                    if (!(e instanceof i.m5) || !(0, l.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, l.Nh)(e.cause)) return;
                        let t = e.cause.response;
                        if ('object' == typeof t && null !== t) {
                            if ('statusCode' in t && 'number' == typeof t.statusCode) return t.statusCode;
                            if ('status' in t && 'number' == typeof t.status) return t.status;
                        }
                    })(e);
                    return void 0 === t ? 'transport' : 401 === t ? '401' : t >= 400 && t < 500 ? '4xx' : t >= 500 && t < 600 ? '5xx' : 'unexpected';
                },
                n = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
]);

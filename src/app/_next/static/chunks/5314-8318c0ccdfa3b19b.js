(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5314],
    {
        8679: (e, t, a) => {
            'use strict';
            a.d(t, { MyMusicDownloadedTracksPage: () => ea });
            var r = a(88800),
                l = a(65724),
                o = a(84961),
                n = a(53548),
                s = a(50987),
                i = a(80822),
                c = a(37848),
                d = a(17392),
                u = a(18755),
                _ = a(84255),
                g = a(14847),
                h = a(69630),
                m = a(64284),
                p = a(98427),
                x = a(84384),
                S = a(44230),
                v = a(37670),
                y = a(11510),
                f = a(71978),
                w = a(34961),
                M = a(53892),
                T = a(74773),
                E = a(98644),
                A = a(98904),
                C = a(60266),
                k = a(93015),
                P = a(79418),
                D = a(96402),
                I = a.n(D),
                N = a(74648),
                j = a(19696),
                L = a(97674),
                O = a(24767),
                R = a(52104),
                b = a(18593),
                H = a(5407),
                K = a(46422),
                G = a(39079),
                z = a(72288),
                W = a(63807),
                F = a(16689),
                Y = a(16704),
                U = a(87966),
                V = a.n(U);
            let B = (0, o.PA)(() => {
                var e;
                let { downloadedTracks: t } = (0, w.s)(M.n.MY_MUSIC),
                    a = (0, r.jsx)(O.t, { variant: 'span', size: 's', weight: 'medium', 'aria-hidden': !0, children: '•' }),
                    l = [];
                (null == (e = t.tracks) ? void 0 : e.length) &&
                    l.push(
                        (0, r.jsx)(O.t, {
                            variant: 'span',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 1,
                            children: (0, r.jsx)(N.A, { id: 'entity-names.tracks-count', values: { value: t.tracks.length } }),
                        }),
                    );
                let o = Math.floor(t.tracksDurationInMinutes / 60),
                    s = Math.floor(t.tracksDurationInMinutes % 60);
                return (
                    (o || s) &&
                        (l.push(a),
                        l.push(
                            (0, r.jsx)(O.t, {
                                variant: 'span',
                                size: 's',
                                weight: 'medium',
                                children: (0, r.jsx)(N.A, { id: 'time.hours-minutes', values: { hours: o, minutes: s } }),
                            }),
                        )),
                    (0, r.jsx)('div', { className: V().root, children: l.map((e, t) => (0, n.cloneElement)(e, { key: t })) })
                );
            });
            var X = a(96030),
                J = a.n(X);
            let $ = (0, o.PA)(() => {
                let { isScrolling: e } = (0, n.useContext)(W.B),
                    t = (0, K.W)(),
                    { downloadedTracks: a } = (0, w.s)(M.n.MY_MUSIC),
                    {
                        settings: { isMobile: l },
                        slam: o,
                    } = (0, z.g)(),
                    { from: s } = (0, x.f)({ pageId: p.b.OWN_TRACKS, blockId: m.U.TRACK_LIST }),
                    i = (0, H.P)(),
                    c = (0, R.g)(),
                    { isPlaying: _, togglePlay: g } = (0, G.D)({
                        playContextParams: {
                            contextData: { type: b.K.Various, meta: { id: p.b.DOWNLOADS_TRACKS }, from: s },
                            entitiesData: a.entitiesData,
                            loadContextMeta: !1,
                        },
                    }),
                    h = (0, u.c)(() => {
                        !i() && (g(), _ || c());
                    });
                return (0, r.jsx)('header', {
                    className: J().root,
                    'aria-hidden': e,
                    'data-test-id': d.Xk.myMusic.MY_MUSIC_DOWNLOADED_TRACKS_PAGE_HEADER,
                    children: (0, r.jsxs)('div', {
                        className: J().container,
                        children: [
                            !o.isOfflineModeEnabled &&
                                t.canBack &&
                                (0, r.jsx)(F.L, { withForwardControl: !1, withBackwardControl: t.canBack, shouldFocusOnMount: !e, buttonSize: 'xxs' }),
                            (0, r.jsxs)('div', {
                                className: J().titleContainer,
                                children: [
                                    (0, r.jsx)(L.t, {
                                        variant: 'h1',
                                        weight: 'bold',
                                        size: 'xs',
                                        lineClamp: 1,
                                        className: J().title,
                                        children: (0, r.jsx)(N.A, { id: 'offline.downloaded-tracks' }),
                                    }),
                                    (0, r.jsx)(B, {}),
                                ],
                            }),
                            !a.isEmpty &&
                                (0, r.jsx)(Y.D, {
                                    withRipple: !0,
                                    buttonVariant: 'default',
                                    radius: 'xxxl',
                                    size: 's',
                                    color: 'primary',
                                    iconSize: 'xxs',
                                    isPlaying: _,
                                    onClick: h,
                                    className: J().playButton,
                                    ariaHidden: e,
                                    tabIndex: e ? -1 : 0,
                                    children: !l && (0, r.jsx)(N.A, { id: 'player-actions.listen' }),
                                }),
                        ],
                    }),
                });
            });
            var Z = a(62932),
                q = a.n(Z);
            let Q = (0, o.PA)(() =>
                (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)($, {}),
                        (0, r.jsxs)('div', {
                            className: q().root,
                            'data-test-id': d.Xk.myMusic.MY_MUSIC_DOWNLOADED_TRACKS_PAGE_EMPTY,
                            children: [
                                (0, r.jsx)(j.t, { className: q().icon, size: 'l', variant: 'download' }),
                                (0, r.jsx)(L.t, { className: q().title, variant: 'div', size: 'xs', children: (0, r.jsx)(N.A, { id: 'offline.downloaded-empty' }) }),
                                (0, r.jsx)(O.t, {
                                    className: q().text,
                                    variant: 'span',
                                    type: 'controls',
                                    size: 'l',
                                    weight: 'normal',
                                    children: (0, r.jsx)(N.A, { id: 'offline.download-for-offline' }),
                                }),
                            ],
                        }),
                    ],
                }),
            );
            var ee = a(93317);
            let et = (0, o.PA)(() => {
                    let { isScrolling: e } = (0, n.useContext)(W.B),
                        t = (0, K.W)(),
                        { downloadedTracks: a } = (0, w.s)(M.n.MY_MUSIC),
                        {
                            settings: { isMobile: o },
                            slam: s,
                        } = (0, z.g)(),
                        { from: i } = (0, x.f)({ pageId: p.b.OWN_TRACKS, blockId: m.U.TRACK_LIST }),
                        c = (0, R.g)(),
                        _ = (0, H.P)(),
                        { isPlaying: g, togglePlay: h } = (0, G.D)({
                            playContextParams: {
                                contextData: { type: b.K.Various, meta: { id: p.b.DOWNLOADS_TRACKS }, from: i },
                                entitiesData: a.entitiesData,
                                loadContextMeta: !1,
                            },
                        }),
                        S = (0, u.c)(() => {
                            !_() && (h(), g || c());
                        });
                    return (0, r.jsx)(ee.Y, {
                        variant: ee.V.COMPOSITE,
                        'aria-hidden': !e,
                        stickyChild: (0, r.jsxs)('div', {
                            className: J().container,
                            'data-test-id': d.Xk.myMusic.MY_MUSIC_DOWNLOADED_TRACKS_PAGE_STICKY_HEADER,
                            children: [
                                !s.isOfflineModeEnabled &&
                                    t.canBack &&
                                    (0, r.jsx)(F.L, { withForwardControl: !1, withBackwardControl: t.canBack, shouldFocusOnMount: !1, buttonSize: 'xxs' }),
                                (0, r.jsx)(L.t, {
                                    variant: 'h1',
                                    weight: 'bold',
                                    size: 'xs',
                                    lineClamp: 1,
                                    className: J().stickyTitle,
                                    children: (0, r.jsx)(N.A, { id: 'offline.downloaded-tracks' }),
                                }),
                                !a.isEmpty &&
                                    (0, r.jsx)(Y.D, {
                                        withRipple: !0,
                                        buttonVariant: 'default',
                                        radius: 'xxxl',
                                        size: 's',
                                        color: 'primary',
                                        iconSize: 'xxs',
                                        isPlaying: g,
                                        onClick: S,
                                        className: (0, l.$)(J().playButton, { [J().stickyPlayButton]: !o }),
                                        ariaHidden: !e,
                                        tabIndex: e ? 0 : -1,
                                        children: !o && (0, r.jsx)(N.A, { id: 'player-actions.listen' }),
                                    }),
                            ],
                        }),
                        stickyClassName: (0, l.$)(J().stickyHeader, J().important),
                        staticClassName: (0, l.$)(J().staticHeader, J().important),
                    });
                }),
                ea = (0, o.PA)(() => {
                    var e;
                    let t = (0, f.j)(),
                        { contentScrollRef: a, setContentScrollRef: o } = (0, S.g)(),
                        { formatMessage: D } = (0, s.A)(),
                        { downloadedTracks: N } = (0, w.s)(M.n.MY_MUSIC),
                        { from: j } = (0, x.f)({ pageId: p.b.OWN_TRACKS, blockId: m.U.TRACK_LIST }),
                        L = N.entitiesData,
                        O = (0, u.c)(() => {
                            t.tracksController && N.getData(t.tracksController);
                        });
                    ((0, y.L)(O),
                        (0, n.useEffect)(() => {
                            N.isNeededToLoad && O();
                        }, [N.isNeededToLoad, O]),
                        (0, n.useEffect)(
                            () => () => {
                                N.reset();
                            },
                            [N],
                        ),
                        (0, v.J)(N.isResolved));
                    let R = (0, n.useMemo)(
                        () => ({ Header: () => (0, r.jsx)($, {}), Footer: () => (0, r.jsx)(C.A, { children: (0, r.jsx)(A.w, { className: I().footer }) }) }),
                        [],
                    );
                    if (N.loadingState === T.G.REJECT) return (0, r.jsx)(g.SomethingWentWrong, {});
                    if (N.isEmpty) return (0, r.jsx)(Q, {});
                    let b = (null == (e = N.items) ? void 0 : e.length) || 10;
                    return (0, r.jsx)(c.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: i.AppScreen.DownloadsTracks,
                        pageIdForFrom: p.b.DOWNLOADS_TRACKS,
                        children: (0, r.jsx)(h.h, {
                            scrollElement: a,
                            children: (0, r.jsxs)('div', {
                                className: I().pageContainer,
                                children: [
                                    (0, r.jsx)(et, {}),
                                    (0, r.jsx)(P.$, {
                                        context: { listAriaLabel: D({ id: 'offline.downloaded-track-list' }) },
                                        className: (0, l.$)(I().root, I().important),
                                        listClassName: I().content,
                                        customComponents: R,
                                        totalCount: b,
                                        itemContentCallback: (e) => {
                                            var t;
                                            let a = null == (t = N.items) ? void 0 : t[e];
                                            return a
                                                ? (0, r.jsx)(_.D, { track: a, index: e, entitiesData: L, contextId: p.b.DOWNLOADS_TRACKS, from: j }, a.id)
                                                : (0, r.jsx)(k.D, { isActive: !0, className: I().trackShimmer, variant: E.X.PLAYLIST });
                                        },
                                        debounceDurationInMs: 300,
                                        initialItemCount: b,
                                        handleRef: o,
                                        shouldTriggerRangeChangedOn: [b],
                                        testId: d.Xk.myMusic.MY_MUSIC_DOWNLOADED_TRACKS_PAGE,
                                    }),
                                ],
                            }),
                        }),
                    });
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
        16818: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => i });
            var r = a(53647),
                l = a(4086),
                o = a(41928),
                n = a(65523),
                s = a(57448);
            let i = () => {
                let e = (0, o.N)(),
                    t = e.get(l.oo),
                    a = e.get(l.QG),
                    i = e.get(l.uM),
                    c = e.get(l.ff),
                    d = e.get(l.V4),
                    u = e.get(l.P0),
                    _ = (0, s.f)(),
                    g = (0, n.U)(),
                    h = (0, o.N)().get(l.TK),
                    m = e.get(l.ni),
                    p = e.get(l.RD),
                    x = new r.si(),
                    S = new r.fW();
                return {
                    ..._,
                    acqOffers: i,
                    disclaimerDictionary: c,
                    logger: g,
                    modelActionsLogger: h,
                    localStorage: x,
                    sessionStorage: S,
                    containerStorage: t,
                    authorization: a,
                    config: d,
                    clientSafeConfig: u,
                    landingSdk: m,
                    tagSandbox: p,
                };
            };
        },
        20551: (e, t, a) => {
            'use strict';
            a.d(t, { MyMusicPageStoreProvider: () => u });
            var r = a(34961),
                l = a(53892),
                o = a(40753),
                n = a(55025),
                s = a(74773);
            let i = o.gK.model('MyMusicPage', { downloadedTracks: n.b }),
                c = { downloadedTracks: { loadingState: s.G.IDLE } },
                { pageStoreProvider: d } = (0, r.W)({ createStore: (e) => i.create(c, e), patchKey: l.n.MY_MUSIC }),
                u = d;
        },
        34961: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => p, s: () => x });
            var r = a(88800),
                l = a(84961),
                o = a(58390),
                n = a(53548),
                s = a(33580),
                i = a(39499),
                c = a(89108),
                d = a(70003),
                u = a(72288),
                _ = a(16818);
            (0, l.eO)(!1);
            let g = (0, n.createContext)(null),
                h = (e) => {
                    let { children: t, store: a, storeKey: l } = e,
                        o = (0, n.useMemo)(() => ({ store: a, storeKey: l }), [a, l]);
                    return (0, r.jsx)(g.Provider, { value: o, children: t });
                },
                m = (e) => {
                    let { nonce: t, patchKey: a, patchesRef: l } = e;
                    return (
                        (0, o.useServerInsertedHTML)(() => {
                            let e = l.current;
                            return ((l.current = []), 0 === e.length)
                                ? null
                                : (0, r.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, s.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(c.O, "'));\n    "))(a, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                p = (e) => {
                    let { createStore: t, patchKey: a } = e,
                        l = () => {
                            var e, t;
                            let r = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[a]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[a], r);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: o, nonce: n } = e,
                                s = (0, _.Y)(),
                                i = (0, u.g)(),
                                { store: g, patchesRef: p } = (0, d.m)({
                                    createStore: () => t({ ...s, rootStore: i }),
                                    getPendingPatchBatches: l,
                                    patchesUpdatedEventName: c.O,
                                });
                            return (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)(m, { nonce: n, patchKey: a, patchesRef: p }), (0, r.jsx)(h, { store: g, storeKey: a, children: o })],
                            });
                        },
                    };
                };
            function x(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    a = (0, n.useContext)(g);
                if (!a || a.storeKey !== e) {
                    var r;
                    if (!t) return null;
                    throw new i.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (r = null == a ? void 0 : a.storeKey) ? r : 'null', expectedStoreKey: e },
                    });
                }
                return a.store;
            }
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
        53647: (e, t, a) => {
            'use strict';
            a.d(t, { V8: () => o, si: () => s, fW: () => _, MJ: () => u, jU: () => h, Bx: () => g });
            var r = a(77451);
            function l(e) {
                if (!e) return null;
                try {
                    return JSON.parse(e);
                } catch (e) {
                    return (console.error(e), null);
                }
            }
            class o {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    try {
                        let n = (0, r.Jt)(e);
                        if (t) {
                            var a, o;
                            return null != (o = null == (a = l(n)) ? void 0 : a.value) ? o : null;
                        }
                        return null != n ? n : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, a) {
                    let l = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
                    try {
                        let o = l ? JSON.stringify({ value: t }) : t;
                        (0, r.hZ)(e, o, a);
                    } catch (e) {
                        console.error(e);
                    }
                }
                has(e) {
                    return null !== this.get(e, !1);
                }
                remove(e) {
                    try {
                        (0, r.TF)(e);
                    } catch (e) {}
                }
            }
            function n(e) {
                try {
                    var t;
                    return null != (t = window[e]) ? t : null;
                } catch (e) {
                    return null;
                }
            }
            class s {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        a = n('localStorage');
                    if (!a) return null;
                    try {
                        var r;
                        let o = a.getItem(e) || void 0;
                        if (!t) return o;
                        let n = l(o);
                        if (!n) return null;
                        let s = null != (r = null == n ? void 0 : n.value) ? r : null;
                        if ((null == n ? void 0 : n.expires) && Date.now() > new Date(n.expires).getTime()) return (this.remove(e), null);
                        return s;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, a) {
                    if ('number' == typeof (null == a ? void 0 : a.expires)) {
                        let e = new Date();
                        (e.setMilliseconds(e.getMilliseconds() + 864e5 * a.expires), (a.expires = e));
                    }
                    let r = n('localStorage');
                    if (r)
                        try {
                            r.setItem(e, JSON.stringify({ value: t, ...a }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = n('localStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            var i = a(9519),
                c = a(39499);
            class d extends c.t {
                constructor(e, t, { code: a = 'E_STORAGE', ...r } = {}) {
                    (super('There is no '.concat(t, ' storage on the ').concat(e, ' platform'), { code: a, ...r }),
                        (0, i._)(this, 'name', 'Storage Exception'),
                        Object.setPrototypeOf(this, d.prototype));
                }
            }
            class u {
                get(e) {
                    throw new d(this.platform, this.type);
                }
                set(e, t, a) {
                    throw new d(this.platform, this.type);
                }
                has(e) {
                    throw new d(this.platform, this.type);
                }
                remove(e) {
                    throw new d(this.platform, this.type);
                }
                constructor(e, t) {
                    ((0, i._)(this, 'platform', ''), (0, i._)(this, 'type', ''), (this.platform = e), (this.type = t));
                }
            }
            class _ {
                get(e) {
                    let t = n('sessionStorage');
                    if (!t) return null;
                    try {
                        var a, r, o;
                        let n = null != (r = t.getItem(e)) ? r : void 0;
                        return null != (o = null == (a = l(n)) ? void 0 : a.value) ? o : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t) {
                    let a = n('sessionStorage');
                    if (a)
                        try {
                            a.setItem(e, JSON.stringify({ value: t }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = n('sessionStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            function g(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                Array.isArray(t) &&
                    t.forEach((t) => {
                        let a = 'object' != typeof t ? t : t.name,
                            r = 'object' != typeof t ? { expires: 365 } : t.options || { expires: 365 },
                            l = e.get(a);
                        null != l && e.set(a, l, r);
                    });
            }
            function h(e) {
                let { name: t, group: a, value: r } = e;
                return r && 0 !== Object.keys(r).length
                    ? r.title
                        ? { [t]: { group: a, value: { ...r, title: a } } }
                        : { [t]: { group: a, value: { title: a, value: r } } }
                    : { [t]: { group: a, value: { title: a } } };
            }
        },
        53892: (e, t, a) => {
            'use strict';
            a.d(t, { n: () => r });
            let r = {
                MIXES: 'pages/mixes',
                TAG: 'pages/tag',
                GENRES: 'pages/genres',
                PROMOLANDING: 'pages/promolanding',
                MUSIC_HISTORY: 'pages/music-history',
                POST: 'pages/post',
                PLAYLIST_PERSONAL: 'pages/playlist-personal',
                MY_MUSIC: 'pages/my-music',
                FAVORITE_TRACKS: 'pages/favorite-tracks',
                COLLECTION_VIBES: 'pages/collection-vibes',
                CONCERTS_DETAILS: 'pages/concerts-details',
                LANDING_PROMO_PREVIEW: 'pages/landing-promo-preview',
                LABEL: 'pages/label',
                GENRE: 'pages/genre',
                CHART: 'pages/chart',
            };
        },
        55025: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => c });
            var r = a(40753),
                l = a(44349),
                o = a(76626),
                n = a(96826),
                s = a(74773),
                i = a(59497);
            let c = r.gK
                .compose(r.gK.model('DownloadedTracks', { items: r.gK.maybeNull(r.gK.array(n.v)), tracks: r.gK.maybeNull(r.gK.frozen()) }), i.X)
                .views((e) => ({
                    get tracksDurationInMinutes() {
                        var t, a;
                        return (null != (a = null == (t = e.tracks) ? void 0 : t.reduce((e, t) => (t.durationMs ? e + t.durationMs : e), 0)) ? a : 0) / 1e3 / 60;
                    },
                    get entitiesData() {
                        if (!e.tracks) return [];
                        return e.tracks.map((e) => ({ type: l.R.DownloadedMusic, meta: e }));
                    },
                    get isEmpty() {
                        var r;
                        return e.isResolved && (null == (r = e.items) ? void 0 : r.length) === 0;
                    },
                }))
                .actions((e) => ({
                    getData: (0, r.L3)(function* (t, a) {
                        let { modelActionsLogger: l } = (0, r._$)(e);
                        if (e.loadingState !== s.G.PENDING)
                            try {
                                e.loadingState = s.G.PENDING;
                                let l = yield t.getTracks(a);
                                ((e.tracks = l), (e.items = (0, r.wg)(l.map((e) => (0, o.v)(e)))), e.loadingState !== s.G.IDLE && (e.loadingState = s.G.RESOLVE));
                            } catch (t) {
                                (l.error(t), e.loadingState !== s.G.IDLE && (e.loadingState = s.G.REJECT));
                            }
                    }),
                    reset() {
                        ((e.items = null), (e.tracks = null), (e.loadingState = s.G.IDLE));
                    },
                }));
        },
        57328: (e, t, a) => {
            'use strict';
            a.d(t, { WithAuth: () => x });
            var r = a(88800),
                l = a(84961),
                o = a(58390),
                n = a(65724),
                s = a(74648),
                i = a(17392),
                c = a(97674),
                d = a(24767),
                u = a(7628),
                _ = a(42674),
                g = a.n(_);
            let h = (0, l.PA)(() =>
                (0, r.jsxs)('div', {
                    className: g().root,
                    'data-test-id': i.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, r.jsx)(c.t, {
                            className: (0, n.$)(g().title, g().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': i.e8.login.LOGIN_TITLE,
                            children: (0, r.jsx)(s.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, r.jsx)(d.t, {
                            className: (0, n.$)(g().text, g().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': i.e8.login.LOGIN_TEXT,
                            children: (0, r.jsx)(s.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, r.jsx)(u.H, { size: 'l', className: g().button }),
                    ],
                }),
            );
            var m = a(4370),
                p = a(72288);
            let x = (0, l.PA)((e) => {
                let { children: t, withRedirectToMainPage: a } = e,
                    { user: l } = (0, p.g)();
                return l.isAuthorized ? t : (a && (0, o.redirect)(m.Z.main.href), (0, r.jsx)(h, {}));
            });
        },
        62932: (e) => {
            e.exports = {
                root: 'MyMusicDownloadedTracksPageEmpty_root__LAXpY',
                icon: 'MyMusicDownloadedTracksPageEmpty_icon__PDhk2',
                title: 'MyMusicDownloadedTracksPageEmpty_title__g2w5R',
                text: 'MyMusicDownloadedTracksPageEmpty_text__8RJFg',
            };
        },
        70003: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => o });
            var r = a(40753),
                l = a(53548);
            let o = (e) => {
                let { createStore: t, getPendingPatchBatches: a, patchesUpdatedEventName: o } = e,
                    n = (0, l.useRef)([]),
                    [s] = (0, l.useState)(() => {
                        let e = t();
                        for (let t of a()) (0, r.X6)(e, t);
                        return e;
                    });
                return (
                    (0, l.useLayoutEffect)(() => {
                        let e = () => {
                            for (let e of a()) (0, r.X6)(s, e);
                        };
                        return (e(), window.addEventListener(o, e), () => window.removeEventListener(o, e));
                    }, [a, o, s]),
                    { store: s, patchesRef: n }
                );
            };
        },
        79418: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => p });
            var r = a(88800),
                l = a(65724),
                o = a(61013),
                n = a(53548);
            let s = (e) => {
                    let { style: t, forwardRef: a, context: l, ...o } = e,
                        n = (null == l ? void 0 : l.listAriaLabel) || void 0,
                        s = (null == l ? void 0 : l.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: s, 'aria-label': n, style: { ...t }, ref: a, ...o });
                },
                i = (0, n.forwardRef)((e, t) => (0, r.jsx)(s, { forwardRef: t, ...e }));
            var c = a(16434),
                d = a.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: a, withFooter: o, withHeader: n, withForceScroll: s, ...i } = e;
                    return (0, r.jsx)('div', {
                        className: (0, l.$)(d().scroller, { [d().scroller_withFooter]: o, [d().scroller_withHeader]: n, [d().scroller_withForceScroll]: s }),
                        style: { ...t },
                        ref: a,
                        ...i,
                        tabIndex: -1,
                    });
                },
                _ = (0, n.forwardRef)((e, t) => (0, r.jsx)(u, { forwardRef: t, ...e }));
            var g = a(11689),
                h = a(75151);
            let m = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: a,
                            onRangeHandler: l,
                            debounceDurationInMs: o = 100,
                            totalCount: s = 0,
                            shouldTriggerRangeChangedOn: i = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [_, m] = (0, n.useState)(null),
                        p = (0, n.useMemo)(
                            () =>
                                (0, g.A)((e) => {
                                    if ((null == l || l(e), i.length > 0 && m(e), t && a)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            l = Math.floor(e.startIndex / t);
                                        for (let e = l; e < r; e++) a(e);
                                    }
                                }, o),
                            [o, l, t, a, i],
                        );
                    (0, n.useEffect)(() => {
                        i.length > 0 && _ && p(_);
                    }, i);
                    let x = (0, n.useMemo)(() => {
                        if (c)
                            return (0, g.A)((e) => {
                                c(e);
                            }, o);
                    }, [c, o]);
                    return (0, r.jsx)(h.sN, { ref: d, rangeChanged: p, totalCount: s, endReached: x, ...u });
                },
                p = (e) => {
                    let {
                            className: t,
                            customComponents: a,
                            onGetDataByPage: s,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: g,
                            listClassName: h,
                            overscan: p = 700,
                            pageSize: x = 20,
                            totalCount: S,
                            totalRequests: v,
                            debounceDurationInMs: y,
                            initialItemCount: f,
                            minInitialItemCount: w = 20,
                            handleRef: M,
                            alwaysShowScrollbar: T = !1,
                            testId: E,
                            isMobileLayout: A = !1,
                            shouldTriggerRangeChangedOn: C,
                            ...k
                        } = e,
                        [P, D] = (0, n.useState)(!1),
                        I = (0, n.useMemo)(
                            () =>
                                (0, o.A)((e) => {
                                    D(e);
                                }, 100),
                            [],
                        ),
                        N = (0, n.useMemo)(() => {
                            var e, t;
                            return A
                                ? {
                                      Scroller: _,
                                      List: null != (e = null == a ? void 0 : a.List) ? e : i,
                                      Item: null == a ? void 0 : a.Item,
                                      ScrollSeekPlaceholder: null == a ? void 0 : a.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: _,
                                      List: null != (t = null == a ? void 0 : a.List) ? t : i,
                                      Item: null == a ? void 0 : a.Item,
                                      Header: null == a ? void 0 : a.Header,
                                      Footer: null == a ? void 0 : a.Footer,
                                      ScrollSeekPlaceholder: null == a ? void 0 : a.ScrollSeekPlaceholder,
                                  };
                        }, [a, v, A]),
                        j = f ? Math.min(f, w) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, l.$)(d().root, { [d().root_scrolling]: P || T, [d().root_notScrolling]: !P && !T }, t),
                        'data-test-id': E,
                        children: [
                            A && (null == a ? void 0 : a.Header) && a.Header(),
                            (0, r.jsx)(m, {
                                overscan: p,
                                components: N,
                                listClassName: h,
                                itemClassName: u,
                                isScrolling: I,
                                itemContent: g,
                                scrollerRef: M,
                                totalCount: S,
                                pageSize: x,
                                onPageHandler: s,
                                onRangeHandler: c,
                                debounceDurationInMs: y,
                                initialItemCount: j,
                                shouldTriggerRangeChangedOn: C,
                                ...k,
                            }),
                            A && (null == a ? void 0 : a.Footer) && a.Footer(),
                        ],
                    });
                };
        },
        84255: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => i });
            var r = a(88800),
                l = a(84961),
                o = a(53548),
                n = a(18593),
                s = a(10829);
            let i = (0, l.PA)((e) => {
                let { track: t, index: a, entitiesData: l, contextId: i, from: c } = e,
                    d = t.id,
                    u = (0, o.useMemo)(
                        () => ({
                            contextData: { type: n.K.Various, meta: { id: i }, from: c },
                            entitiesData: l,
                            queueParams: { index: a, entityId: d },
                            loadContextMeta: !1,
                        }),
                        [i, c, l, a, d],
                    );
                return (0, r.jsx)(s.K, { track: t, playContextParams: u });
            });
        },
        87966: (e) => {
            e.exports = { root: 'MyMusicDownloadedTracksInfo_root__yIYHx' };
        },
        89108: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => l, s: () => r });
            let r = 'yMusicStatePatchesUpdated',
                l = 'yMusicPageStatePatchesUpdated';
        },
        96030: (e) => {
            e.exports = {
                root: 'MyMusicDownloadedTracksPageHeader_root__2vfuc',
                container: 'MyMusicDownloadedTracksPageHeader_container__hQ_wt',
                title: 'MyMusicDownloadedTracksPageHeader_title__Ncn5X',
                stickyTitle: 'MyMusicDownloadedTracksPageHeader_stickyTitle__Efl0U',
                playButton: 'MyMusicDownloadedTracksPageHeader_playButton__seWgC',
                stickyPlayButton: 'MyMusicDownloadedTracksPageHeader_stickyPlayButton__JVicd',
                titleContainer: 'MyMusicDownloadedTracksPageHeader_titleContainer__rLAkS',
                staticHeader: 'MyMusicDownloadedTracksPageHeader_staticHeader__LSVC8',
                important: 'MyMusicDownloadedTracksPageHeader_important__JIubq',
                stickyHeader: 'MyMusicDownloadedTracksPageHeader_stickyHeader__MuQh4',
            };
        },
        96402: (e) => {
            e.exports = {
                root: 'MyMusicDownloadedTracksPage_root__hZZwz',
                important: 'MyMusicDownloadedTracksPage_important__QP_t0',
                pageContainer: 'MyMusicDownloadedTracksPage_pageContainer__qu3hF',
                footer: 'MyMusicDownloadedTracksPage_footer__KI5OP',
                content: 'MyMusicDownloadedTracksPage_content__Iz1WY',
                trackShimmer: 'MyMusicDownloadedTracksPage_trackShimmer__MZgW3',
            };
        },
    },
]);

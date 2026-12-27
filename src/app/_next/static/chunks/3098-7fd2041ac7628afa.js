'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3098],
    {
        662: (e, t, n) => {
            n.d(t, { BL: () => u, Gv: () => d, L5: () => c });
            var o = n(53548),
                r = typeof window > 'u',
                s = !r,
                { innerWidth: i = 0, innerHeight: l = 0 } = r ? {} : window,
                a = { threshold: 0, preflightCheck: !0 };
            function c(e, t = 'data-intersection-property-id') {
                return e?.getAttribute?.(t) ?? e.attributes[0];
            }
            function d(e, t) {
                let n = new IntersectionObserver((t) => {
                    t.forEach((t) => {
                        e(t, n);
                    });
                }, t);
                return n;
            }
            function u(e, t, n) {
                let [{ freezeOnceVisible: u, preflightCheck: p, ..._ }, m = !1] = 'boolean' == typeof t || void 0 === t ? [a, t] : [{ ...a, ...t }, n],
                    [b, h] = (0, o.useState)({}),
                    v = (0, o.useRef)(new Set()),
                    f = (0, o.useMemo)(
                        () =>
                            m || r
                                ? null
                                : d((e) => {
                                      let t = c(e.target);
                                      if (t && f) {
                                          if (v.current.has(t)) return;
                                          (h((n) => ({ ...n, [t]: { isIntersecting: e.isIntersecting } })),
                                              u && e.isIntersecting && (v.current.add(t), f.unobserve(e.target)));
                                      }
                                  }, _),
                        [m],
                    );
                return (
                    s &&
                        (0, o.useLayoutEffect)(
                            () => (
                                f &&
                                    !m &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                p &&
                                                (t = (function (e) {
                                                    let { top: t, right: n, bottom: o, left: r } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= l) || (o >= 0 && o <= l)) && ((r >= 0 && r <= i) || (n >= 0 && n <= i));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                h((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || f.observe(e.current);
                                        }
                                    }),
                                () => {
                                    f && f.disconnect();
                                }
                            ),
                            [m, f, e.length],
                        ),
                    b
                );
            }
        },
        1952: (e, t, n) => {
            n.d(t, { W: () => i });
            var o = n(12540),
                r = n(88800),
                s = {
                    root: '_root_7jbnn_1',
                    root_active: '_root_active_7jbnn_12',
                    'gradient-horizontal': '_gradient-horizontal_7jbnn_1',
                    root_radius_xs: '_root_radius_xs_7jbnn_20',
                    root_radius_s: '_root_radius_s_7jbnn_23',
                    root_radius_m: '_root_radius_m_7jbnn_26',
                    root_radius_l: '_root_radius_l_7jbnn_29',
                    root_radius_xl: '_root_radius_xl_7jbnn_32',
                    root_radius_xxl: '_root_radius_xxl_7jbnn_35',
                    root_radius_xxxl: '_root_radius_xxxl_7jbnn_38',
                    root_radius_round: '_root_radius_round_7jbnn_41',
                };
            function i(e) {
                let { isActive: t, className: n, radius: i = 'm', width: l, height: a, children: c, ...d } = e,
                    u = {};
                return (
                    void 0 !== l && (u.width = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    void 0 !== a && (u.height = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    (0, r.jsx)('div', {
                        className: (0, o.t)(s.root, s['root_radius_'.concat(i)], { [s.root_active]: t }, n),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ...d,
                        style: u,
                        children: c,
                    })
                );
            }
        },
        2111: (e, t, n) => {
            var o, r;
            (n.d(t, { n: () => r, o: () => o }),
                (function (e) {
                    ((e.ARTIST = 'artist'),
                        (e.ALBUM = 'album'),
                        (e.TRACK = 'track'),
                        (e.PLAYLIST = 'playlist'),
                        (e.USER = 'user'),
                        (e.VIDEO = 'video'),
                        (e.CLIP = 'clip'),
                        (e.PODCAST = 'podcast'),
                        (e.PODCAST_EPISODE = 'podcast_episode'),
                        (e.WAVE = 'wave'),
                        (e.GENRE = 'genre'),
                        (e.SEARCH_PAGE = 'search-page'));
                })(o || (o = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.FRIDGE = 'fridge'), (e.NAVIGATE = 'navigate'), (e.LIKE = 'like'));
                })(r || (r = {})));
        },
        7600: (e, t, n) => {
            n.d(t, { S: () => a });
            var o = n(53548),
                r = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, o.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        10889: (e, t, n) => {
            n.d(t, { C: () => s });
            var o = n(25005),
                r = n(53548),
                s = ({ isEnabled: e = !0, onClick: t, shouldStartFromUnscale: n }) => {
                    let { state: s, toggleFalse: i, toggleTrue: l } = (0, o.e)(!1),
                        { state: a, toggleFalse: c, toggleTrue: d } = (0, o.e)(!1),
                        u = (0, r.useCallback)(
                            (o) => {
                                (t?.(o), e && (n ? d() : l()), o.stopPropagation(), o.preventDefault());
                            },
                            [e, t, n, l, d],
                        );
                    return {
                        handleAnimationEnd: (0, r.useCallback)(() => {
                            (i(), c());
                        }, [i, c]),
                        handleClick: u,
                        scaleAnimation: s,
                        unscaleAnimation: a,
                    };
                };
        },
        19388: (e, t, n) => {
            var o;
            (n.d(t, { f: () => o }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(o || (o = {})));
        },
        24792: (e, t, n) => {
            n.d(t, { Z: () => _, m: () => b });
            var o = n(12540),
                r = n(24767),
                s = n(53548),
                i = n(98742),
                l = n(88800),
                a = n(87819),
                c = n(85364),
                d = n(12485),
                u = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                p = (e) => {
                    let { className: t, children: n, arrow: i, rootNode: c, forwardRef: d, text: p, ..._ } = e;
                    return (0, l.jsx)(a.XF, {
                        root: c,
                        children: (0, l.jsxs)('div', {
                            className: (0, o.t)(u.root, t),
                            ref: d,
                            ..._,
                            children: [
                                (0, s.isValidElement)(i) && i,
                                (0, l.jsx)(r.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: u.text, children: null != n ? n : p }),
                            ],
                        }),
                    });
                },
                _ = (0, s.forwardRef)((e, t) => (0, l.jsx)(p, { forwardRef: t, ...e })),
                m = { delay: { open: 200, close: 0 } },
                b = (e) => {
                    let { enableAriaDescribedby: t = !1, text: n, children: o, referenceRef: r, ...u } = e,
                        [p, b] = Array.isArray(o) ? o : [o],
                        h = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: n = 'top',
                                    open: o,
                                    onOpenChange: r,
                                    isHoverEnabled: i = !0,
                                    isFocusEnabled: u = !0,
                                    offsetOptions: p,
                                    flipOptions: _ = {},
                                    shiftOptions: b = {},
                                    hoverSettings: h = m,
                                    enabled: v = !0,
                                    arrowProps: f,
                                } = e,
                                [g, j] = (0, s.useState)(t),
                                k = (0, s.useRef)(null),
                                w = null != o ? o : g,
                                y = null != r ? r : j,
                                S = (0, a.we)({
                                    placement: n,
                                    open: w,
                                    onOpenChange: y,
                                    whileElementsMounted: c.ll,
                                    middleware: [(0, d.cY)(p), (0, d.UU)({ crossAxis: n.includes('-'), ..._ }), (0, d.BN)(b), (0, d.UE)({ element: k }), (0, d.jD)()],
                                }),
                                x = S.context,
                                C = (0, a.Mk)(x, { move: !1, enabled: i && v, ...h }),
                                P = (0, a.iQ)(x, { enabled: u && v }),
                                O = (0, a.s9)(x),
                                N = (0, a.It)(x, { role: 'tooltip' }),
                                I = (0, a.bv)([C, P, O, N]),
                                E = (0, s.useMemo)(() => {
                                    if (f) return (0, l.jsx)(a.ie, { ref: k, context: S.context, ...f });
                                }, [f, S.context]);
                            return (0, s.useMemo)(() => {
                                var e;
                                return { open: w, setOpen: y, arrow: E, referenceHidden: null == (e = S.middlewareData.hide) ? void 0 : e.referenceHidden, ...I, ...S };
                            }, [w, y, E, I, S]);
                        })(u),
                        v = (0, s.useId)(),
                        f = (0, s.useId)(),
                        g = (0, s.useId)(),
                        j = (0, a.SV)([h.refs.setReference, r]);
                    return (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, s.cloneElement)(p, { ref: j, ...(t ? { 'aria-describedby': v } : {}), ...h.getReferenceProps(), ...(0, i.OZ)(u), key: f }),
                            h.context.open
                                ? (0, s.cloneElement)(null != b ? b : (0, l.jsx)(_, {}), {
                                      ref: h.refs.setFloating,
                                      style: { ...h.floatingStyles, visibility: h.referenceHidden ? 'hidden' : 'visible' },
                                      text: n,
                                      arrow: h.arrow,
                                      ...(t ? { id: v } : {}),
                                      ...h.getFloatingProps(),
                                      key: g,
                                  })
                                : null,
                        ],
                    });
                };
        },
        31266: (e, t, n) => {
            n.d(t, { F: () => d });
            var o = n(88800),
                r = n(53548),
                s = n(58779),
                i = n(68573),
                l = n(86722),
                a = n(51360);
            let c = (e, t, n) => {
                    let o = e.createBlockViewSession(),
                        r = !1;
                    return { claimLoadedSession: () => (r ? null : ((r = !0), o)), client: e, identity: t, loadedSession: o, screenSession: n };
                },
                d = (0, s.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: s, blockType: d, children: u, objectsCount: p }) => {
                        let _ = (0, a.N)(),
                            m = (0, r.useContext)(i.k)?.session,
                            b = [e, d, n, s].join(':'),
                            [h, v] = (0, r.useState)(() => c(_, b, m));
                        (h.client !== _ || h.identity !== b || h.screenSession !== m) && v(c(_, b, m));
                        let f = (0, r.useMemo)(
                            () => ({
                                claimLoadedSession: h.claimLoadedSession,
                                loadedSession: h.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: s, blockType: d, objectsCount: p },
                            }),
                            [e, t, n, s, d, p, h.claimLoadedSession, h.loadedSession],
                        );
                        return (0, o.jsx)(l.p, { value: f, children: u });
                    },
                );
        },
        37322: (e, t, n) => {
            n.d(t, { t: () => l });
            var o = n(12540),
                r = n(24767),
                s = n(88800),
                i = { root: '_root_bjogd_1' },
                l = ({ children: e, className: t, size: n = 's', ...l }) =>
                    (0, s.jsx)(r.t, { variant: 'div', type: 'text', size: n, lineClamp: 1, className: (0, o.t)(i.root, t), ...l, children: e });
        },
        37848: (e, t, n) => {
            n.d(t, { a: () => _ });
            var o = n(88800),
                r = n(53548),
                s = n(68573),
                i = n(58779),
                l = n(51360),
                a = n(80822),
                c = n(97342),
                d = n(64179);
            let u = new WeakMap();
            class p {
                screenViewUuid;
                queue;
                consumers = new Set();
                loadedTabs = new Set();
                opened = !1;
                pendingOpen = !1;
                closed = !1;
                pendingClose = null;
                constructor(e, t) {
                    this.screenViewUuid = e;
                    let n =
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                n = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                o = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && o());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), o());
                                },
                            };
                        })();
                    (u.set(t, n), (this.queue = n));
                }
                open(e, t) {
                    ((this.pendingClose = null),
                        this.opened ||
                            this.pendingOpen ||
                            ((this.pendingOpen = !0),
                            this.queue.open(() => {
                                try {
                                    (t(), (this.opened = !0));
                                } finally {
                                    this.pendingOpen = !1;
                                }
                            })),
                        this.consumers.add(e));
                }
                close(e, t) {
                    (this.consumers.delete(e), this.closed || this.pendingClose?.scheduled || ((this.pendingClose = { send: t, scheduled: !1 }), this.scheduleClose()));
                }
                release(e) {
                    (this.consumers.delete(e), this.scheduleClose());
                }
                loadTab(e, t) {
                    this.loadedTabs.has(e) || (t(), this.loadedTabs.add(e));
                }
                scheduleClose() {
                    let e = this.pendingClose;
                    !e ||
                        e.scheduled ||
                        this.consumers.size > 0 ||
                        ((e.scheduled = !0),
                        this.queue.defer(() => {
                            this.pendingClose !== e || this.consumers.size > 0 || ((this.pendingClose = null), e.send(), (this.closed = !0));
                        }));
                }
            }
            let _ = (0, i.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let i = (0, l.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [_, m] = (0, r.useState)(() => {
                            let e = new p(i.createScreenSession().screenViewUuid, i);
                            return { client: i, input: n, isReady: u, scope: u ? i.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: o }) => {
                            let { hash: s } = (0, d.g)(),
                                i = (0, r.useRef)(void 0);
                            (0, r.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === i.current) {
                                    let { href: e, search: t } = window.location;
                                    i.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let r = i.current;
                                r &&
                                    n &&
                                    s &&
                                    ((i.current = null),
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: o,
                                        hash: s,
                                        deepLink: r,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, n, o]);
                        })({ client: i, enabled: t, isScreenReady: u, to: n.pageId }),
                        _.client !== i || _.input.pageId !== n.pageId || _.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new p(i.createScreenSession().screenViewUuid, i),
                            r = { client: i, input: n, isReady: u, scope: u ? i.createScreenScope(n, t) : null, session: t };
                        return (m(r), (0, o.jsx)(s.k, { value: r, children: e }));
                    }
                    if (
                        _.isReady !== u ||
                        _.input.mainObjectType !== n.mainObjectType ||
                        _.input.mainObjectId !== n.mainObjectId ||
                        _.input.displayReasonId !== n.displayReasonId ||
                        _.input.pageIdForFrom !== n.pageIdForFrom ||
                        _.input.pagePlacement !== n.pagePlacement ||
                        _.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ..._, input: n, isReady: u, scope: u ? i.createScreenScope(n, _.session) : null };
                        return (m(t), (0, o.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, o.jsx)(s.k, { value: _, children: e });
                },
            );
        },
        46640: (e, t, n) => {
            n.d(t, { D: () => a });
            var o = n(53548),
                r = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, o.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object && n && n.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        52104: (e, t, n) => {
            n.d(t, { g: () => a });
            var o = n(53548),
                r = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, o.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
                    n?.started();
                });
            });
        },
        71142: (e, t, n) => {
            n.d(t, { M: () => p, h: () => _ });
            var o = n(12540),
                r = n(24767),
                s = n(12737),
                i = n(37322),
                l = n(53548),
                a = n(88800),
                c = {
                    root: '_root_1pv49_5',
                    top: '_top_1pv49_17',
                    bottom: '_bottom_1pv49_18',
                    bottom_left: '_bottom_left_1pv49_50',
                    bottom_right: '_bottom_right_1pv49_50',
                    label: '_label_1pv49_63',
                    controls: '_controls_1pv49_70',
                    controls_radius_default: '_controls_radius_default_1pv49_88',
                    controls_radius_round: '_controls_radius_round_1pv49_91',
                    controls_visible: '_controls_visible_1pv49_94',
                },
                d = {
                    root: '_root_yr9j2_5',
                    titleContainer: '_titleContainer_yr9j2_11',
                    wrapper: '_wrapper_yr9j2_16',
                    content: '_content_yr9j2_22',
                    content_left: '_content_left_yr9j2_30',
                    description: '_description_yr9j2_34',
                    content_center: '_content_center_yr9j2_37',
                    content_right: '_content_right_yr9j2_44',
                    title: '_title_yr9j2_11',
                    content_linesCount_1: '_content_linesCount_1_yr9j2_57',
                    content_linesCount_2: '_content_linesCount_2_yr9j2_60',
                    content_linesCount_3: '_content_linesCount_3_yr9j2_63',
                    content_linesCount_4: '_content_linesCount_4_yr9j2_66',
                },
                u = (e) => {
                    let {
                        forwardRef: t,
                        view: n,
                        className: i,
                        textPosition: l = 'left',
                        contentLinesCount: c = 2,
                        title: u,
                        description: p,
                        explicitMarkComponent: _,
                        chart: m,
                        children: b,
                        srTitle: h,
                        wrapperClassName: v,
                        ...f
                    } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, o.t)(d.root, i),
                        ref: t,
                        ...f,
                        children: [
                            (0, a.jsx)(s.t, { children: null != h ? h : u }),
                            (0, a.jsx)('div', { className: d.viewContainer, children: n }),
                            (0, a.jsxs)('div', {
                                className: (0, o.t)(d.wrapper, v),
                                children: [
                                    m,
                                    (0, a.jsxs)('div', {
                                        className: (0, o.t)(d.content, d['content_'.concat(l)], d['content_linesCount_'.concat(c)]),
                                        children: [
                                            u &&
                                                (0, a.jsxs)('div', {
                                                    className: d.titleContainer,
                                                    children: [
                                                        (0, a.jsx)(r.t, {
                                                            className: d.title,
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
                                            b,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                p = (0, l.forwardRef)((e, t) => (0, a.jsx)(u, { forwardRef: t, ...e })),
                _ = (e) => {
                    let {
                            className: t,
                            playControl: n,
                            likeControl: r,
                            menuControl: s,
                            pinControl: l,
                            trailerControl: d,
                            isVisible: u,
                            radius: p = 'default',
                            bottomContainerClassName: _,
                            labelText: m,
                        } = e,
                        b = d || n,
                        h = s || r;
                    return (0, a.jsxs)('div', {
                        className: (0, o.t)(c.root, c.controls, { [c.controls_visible]: u }, c['controls_radius_'.concat(p)], t),
                        children: [
                            (0, a.jsx)('div', { className: c.top, children: l }),
                            (0, a.jsxs)('div', {
                                className: (0, o.t)(c.bottom, _),
                                children: [
                                    b && (0, a.jsxs)('div', { className: c.bottom_left, children: [d, n] }),
                                    h && (0, a.jsxs)('div', { className: c.bottom_right, children: [s, r] }),
                                ],
                            }),
                            !!m && (0, a.jsx)(i.t, { className: c.label, children: m }),
                        ],
                    });
                };
        },
        74304: (e, t, n) => {
            n.d(t, { w: () => d });
            var o = n(53548),
                r = n(86722),
                s = n(32395),
                i = n(63930),
                l = n(68573),
                a = n(6244),
                c = n(98504);
            let d = () => {
                let e = (0, o.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, o.useContext)(a.F) ?? c.Ve,
                    d = (0, o.useContext)(s.S),
                    u = (0, o.useContext)(r.p),
                    p = (0, o.useContext)(i.l),
                    _ = (0, o.useMemo)(() => (t && u ? { block: u.scope, filter: d, object: p?.scope ?? null, screen: t, tab: n } : null), [u, d, p, t, n]);
                return (0, o.useMemo)(() => (u && _ ? { block: u, object: p, snapshot: _ } : null), [u, p, _]);
            };
        },
        78299: (e, t, n) => {
            ((t.ZP = function (e, t) {
                let {
                        pageStyle: n = r.PageStyles.Fullscreen,
                        pagePlacement: s = r.PagePlacements.Fullscreen,
                        skeletonId: i = '',
                        mainObjectType: l = r.DomainObjectType.NonApplicable,
                        mainObjectId: a = '',
                        tabId: c = '',
                        tabPos: d = 0,
                        isTabSelectedByDefault: u = !1,
                        entityPosX: p = 1,
                        entityPosY: _ = 1,
                        objectsCount: m = 0,
                        displayReasonId: b = '',
                        filterKey: h = '',
                        filterValue: v = '',
                        filterPos: f = 0,
                        loadedViewUuid: g = '',
                    } = t,
                    j = (0, o.makeMetaParams)(3),
                    k = {
                        ...t,
                        pageStyle: n,
                        pagePlacement: s,
                        skeletonId: i,
                        mainObjectType: l,
                        mainObjectId: a,
                        tabId: c,
                        tabPos: d,
                        isTabSelectedByDefault: u,
                        entityPosX: p,
                        entityPosY: _,
                        objectsCount: m,
                        displayReasonId: b,
                        filterKey: h,
                        filterValue: v,
                        filterPos: f,
                        loadedViewUuid: g,
                        _meta: j,
                    };
                e.trackEvent('LandingBlock.Loaded', k);
            }),
                (t.sy = function (e, t) {
                    let {
                            pageStyle: n = r.PageStyles.Fullscreen,
                            pagePlacement: s = r.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: _ = !1,
                            entityPosX: m = 1,
                            entityPosY: b = 1,
                            objectsCount: h = 0,
                            displayReasonId: v = '',
                            filterKey: f = '',
                            filterValue: g = '',
                            filterPos: j = 0,
                            loadedViewUuid: k = '',
                        } = t,
                        w = (0, o.makeMetaParams)(3),
                        y = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: p,
                            isTabSelectedByDefault: _,
                            entityPosX: m,
                            entityPosY: b,
                            objectsCount: h,
                            displayReasonId: v,
                            filterKey: f,
                            filterValue: g,
                            filterPos: j,
                            loadedViewUuid: k,
                            _meta: w,
                        };
                    e.trackEvent('LandingBlock.Showed', y);
                }),
                (t.SB = function (e, t) {
                    let {
                            pageStyle: n = r.PageStyles.Fullscreen,
                            pagePlacement: s = r.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: _ = !1,
                            entityPosX: m = 1,
                            entityPosY: b = 1,
                            objectsCount: h = 0,
                            displayReasonId: v = '',
                            filterKey: f = '',
                            filterValue: g = '',
                            filterPos: j = 0,
                            loadedViewUuid: k = '',
                        } = t,
                        w = (0, o.makeMetaParams)(3),
                        y = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: p,
                            isTabSelectedByDefault: _,
                            entityPosX: m,
                            entityPosY: b,
                            objectsCount: h,
                            displayReasonId: v,
                            filterKey: f,
                            filterValue: g,
                            filterPos: j,
                            loadedViewUuid: k,
                            _meta: w,
                        };
                    e.trackEvent('LandingBlock.Hidden', y);
                }),
                (t.QS = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: s = 0,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            tabId: c = '',
                            tabPos: d = 0,
                            isTabSelectedByDefault: u = !1,
                            entityPosX: p = 1,
                            entityPosY: _ = 1,
                            objectsCount: m = 0,
                            displayReasonId: b = '',
                            filterKey: h = '',
                            filterValue: v = '',
                            filterPos: f = 0,
                            deepLink: g = '',
                        } = t,
                        j = (0, o.makeMetaParams)(1),
                        k = {
                            ...t,
                            objectPosX: n,
                            objectPosY: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            tabId: c,
                            tabPos: d,
                            isTabSelectedByDefault: u,
                            entityPosX: p,
                            entityPosY: _,
                            objectsCount: m,
                            displayReasonId: b,
                            filterKey: h,
                            filterValue: v,
                            filterPos: f,
                            deepLink: g,
                            _meta: j,
                        };
                    e.trackEvent('LandingBlock.Navigated', k);
                }),
                (t.b3 = function (e, t) {
                    let {
                            pageStyle: n = r.PageStyles.Fullscreen,
                            pagePlacement: s = r.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: _ = !1,
                            entityPosX: m = 1,
                            entityPosY: b = 1,
                            objectsCount: h = 0,
                            displayReasonId: v = '',
                            filterKey: f = '',
                            filterValue: g = '',
                            filterPos: j = 0,
                            loadedViewUuid: k = '',
                            deepLink: w = '',
                        } = t,
                        y = (0, o.makeMetaParams)(3),
                        S = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: p,
                            isTabSelectedByDefault: _,
                            entityPosX: m,
                            entityPosY: b,
                            objectsCount: h,
                            displayReasonId: v,
                            filterKey: f,
                            filterValue: g,
                            filterPos: j,
                            loadedViewUuid: k,
                            deepLink: w,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Navigated', S);
                }),
                (t.er = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: s = 0,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            tabId: c = '',
                            tabPos: d = 0,
                            isTabSelectedByDefault: u = !1,
                            entityPosX: p = 1,
                            entityPosY: _ = 1,
                            objectsCount: m = 0,
                            displayReasonId: b = '',
                            filterKey: h = '',
                            filterValue: v = '',
                            filterPos: f = 0,
                        } = t,
                        g = (0, o.makeMetaParams)(1),
                        j = {
                            ...t,
                            objectPosX: n,
                            objectPosY: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            tabId: c,
                            tabPos: d,
                            isTabSelectedByDefault: u,
                            entityPosX: p,
                            entityPosY: _,
                            objectsCount: m,
                            displayReasonId: b,
                            filterKey: h,
                            filterValue: v,
                            filterPos: f,
                            _meta: g,
                        };
                    e.trackEvent('LandingBlock.Started', j);
                }),
                (t.eN = function (e, t) {
                    let {
                            pageStyle: n = r.PageStyles.Fullscreen,
                            pagePlacement: s = r.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: _ = !1,
                            entityPosX: m = 1,
                            entityPosY: b = 1,
                            objectsCount: h = 0,
                            displayReasonId: v = '',
                            filterKey: f = '',
                            filterValue: g = '',
                            filterPos: j = 0,
                            loadedViewUuid: k = '',
                        } = t,
                        w = (0, o.makeMetaParams)(3),
                        y = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: p,
                            isTabSelectedByDefault: _,
                            entityPosX: m,
                            entityPosY: b,
                            objectsCount: h,
                            displayReasonId: v,
                            filterKey: f,
                            filterValue: g,
                            filterPos: j,
                            loadedViewUuid: k,
                            _meta: w,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', y);
                }));
            let o = n(69194),
                r = n(80822);
        },
        84807: (e, t, n) => {
            n.d(t, { D: () => a });
            var o = n(53548),
                r = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: r = !0, onVisibilityChange: a, threshold: c = 0.8 } = e,
                    d = (0, s.N)(),
                    u = (0, i.w)(),
                    p = u?.object,
                    _ = u?.block.claimLoadedSession,
                    m = !!u,
                    b = (0, l.c)((e, t) => (u && u.object === e && u.block.claimLoadedSession === t ? d.createBlockReporter(u.snapshot) : null)),
                    h = (0, o.useRef)(t),
                    v = (0, o.useRef)(a),
                    [f, g] = (0, o.useState)(null),
                    j = (0, l.c)((e) => g(e));
                ((h.current = t), (v.current = a));
                let k = !!t;
                return (
                    (0, o.useEffect)(() => {
                        if (!r || !f || !p || 'string' != typeof p.scope.objectId || !_ || !m || (!k && !f.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            o = null,
                            s = null,
                            i = () => {
                                s && (clearTimeout(s), (s = null));
                                let e = t?.hide();
                                (p.activeViewSession === t && (p.activeViewSession = null), (t = null), e && (o?.hidden({ viewUuid: e }), v.current?.(!1)), (o = null));
                            },
                            l = (
                                h.current ??
                                ((e, t, n) => {
                                    let o = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!o) throw Error('IntersectionObserver is not available');
                                    return new o(e, t);
                                })
                            )(
                                (r) => {
                                    e ||
                                        r.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void i();
                                            s ||
                                                t?.isVisible ||
                                                (s = setTimeout(() => {
                                                    s = null;
                                                    let e = b(p, _);
                                                    if (!e) return;
                                                    ((t ??= _() ?? p.viewSession), (p.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((o = e), e.showed({ viewUuid: n }), v.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                f,
                            );
                        return (
                            l.observe(f),
                            () => {
                                ((e = !0), i(), l.unobserve(f), l.disconnect());
                            }
                        );
                    }, [f, _, p, n, r, k, c, m, b]),
                    j
                );
            });
        },
        88542: (e, t, n) => {
            n.d(t, { d: () => r });
            var o = n(53548),
                r = () => {
                    let [e, t] = (0, o.useState)(null);
                    return [
                        e,
                        (0, o.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        94394: (e, t, n) => {
            n.d(t, { B: () => c });
            var o = n(88800),
                r = n(53548),
                s = n(58779),
                i = n(86722),
                l = n(63930),
                a = n(51360);
            let c = (0, s.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: s, objectType: c }) => {
                    let d = (0, a.N)(),
                        u = (0, r.useContext)(i.p)?.loadedSession,
                        p = [c, t, n, s].join(':'),
                        [_, m] = (0, r.useState)(() => ({ client: d, identity: p, blockSession: u, viewSession: d.createBlockViewSession() }));
                    (_.client !== d || _.identity !== p || _.blockSession !== u) &&
                        m({ client: d, identity: p, blockSession: u, viewSession: d.createBlockViewSession() });
                    let b = (0, r.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: s, objectType: c }, viewSession: _.viewSession }),
                        [t, n, s, c, _.viewSession],
                    );
                    return (0, o.jsx)(l.l, { value: b, children: e });
                },
            );
        },
        98708: (e, t, n) => {
            n.d(t, { s: () => s });
            var o = n(53548),
                r = n(21450);
            let s = () => {
                let e = (0, o.useContext)(r.I);
                return (0, o.useMemo)(() => (e ? { evgenInstance: e } : null), [e]);
            };
        },
    },
]);

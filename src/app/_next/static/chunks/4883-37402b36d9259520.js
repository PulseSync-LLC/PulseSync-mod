(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [658, 4883],
    {
        662: (e, t, n) => {
            'use strict';
            n.d(t, { BL: () => d, Gv: () => u, L5: () => c });
            var r = n(53548),
                s = typeof window > 'u',
                o = !s,
                { innerWidth: i = 0, innerHeight: a = 0 } = s ? {} : window,
                l = { threshold: 0, preflightCheck: !0 };
            function c(e, t = 'data-intersection-property-id') {
                return e?.getAttribute?.(t) ?? e.attributes[0];
            }
            function u(e, t) {
                let n = new IntersectionObserver((t) => {
                    t.forEach((t) => {
                        e(t, n);
                    });
                }, t);
                return n;
            }
            function d(e, t, n) {
                let [{ freezeOnceVisible: d, preflightCheck: p, ...h }, b = !1] = 'boolean' == typeof t || void 0 === t ? [l, t] : [{ ...l, ...t }, n],
                    [m, f] = (0, r.useState)({}),
                    g = (0, r.useRef)(new Set()),
                    v = (0, r.useMemo)(
                        () =>
                            b || s
                                ? null
                                : u((e) => {
                                      let t = c(e.target);
                                      if (t && v) {
                                          if (g.current.has(t)) return;
                                          (f((n) => ({ ...n, [t]: { isIntersecting: e.isIntersecting } })),
                                              d && e.isIntersecting && (g.current.add(t), v.unobserve(e.target)));
                                      }
                                  }, h),
                        [b],
                    );
                return (
                    o &&
                        (0, r.useLayoutEffect)(
                            () => (
                                v &&
                                    !b &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                p &&
                                                (t = (function (e) {
                                                    let { top: t, right: n, bottom: r, left: s } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= a) || (r >= 0 && r <= a)) && ((s >= 0 && s <= i) || (n >= 0 && n <= i));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                f((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || v.observe(e.current);
                                        }
                                    }),
                                () => {
                                    v && v.disconnect();
                                }
                            ),
                            [b, v, e.length],
                        ),
                    m
                );
            }
        },
        1952: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => i });
            var r = n(12540),
                s = n(88800),
                o = {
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
                let { isActive: t, className: n, radius: i = 'm', width: a, height: l, children: c, ...u } = e,
                    d = {};
                return (
                    void 0 !== a && (d.width = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    void 0 !== l && (d.height = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    (0, s.jsx)('div', {
                        className: (0, r.t)(o.root, o['root_radius_'.concat(i)], { [o.root_active]: t }, n),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ...u,
                        style: d,
                        children: c,
                    })
                );
            }
        },
        2111: (e, t, n) => {
            'use strict';
            var r, s;
            (n.d(t, { n: () => s, o: () => r }),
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
                })(r || (r = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.FRIDGE = 'fridge'), (e.NAVIGATE = 'navigate'), (e.LIKE = 'like'));
                })(s || (s = {})));
        },
        7600: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => l });
            var r = n(53548),
                s = n(58779),
                o = n(51360),
                i = n(74304),
                a = n(61647);
            let l = (0, s.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        10889: (e, t, n) => {
            'use strict';
            n.d(t, { C: () => o });
            var r = n(25005),
                s = n(53548),
                o = ({ isEnabled: e = !0, onClick: t, shouldStartFromUnscale: n }) => {
                    let { state: o, toggleFalse: i, toggleTrue: a } = (0, r.e)(!1),
                        { state: l, toggleFalse: c, toggleTrue: u } = (0, r.e)(!1),
                        d = (0, s.useCallback)(
                            (r) => {
                                (t?.(r), e && (n ? u() : a()), r.stopPropagation(), r.preventDefault());
                            },
                            [e, t, n, a, u],
                        );
                    return {
                        handleAnimationEnd: (0, s.useCallback)(() => {
                            (i(), c());
                        }, [i, c]),
                        handleClick: d,
                        scaleAnimation: o,
                        unscaleAnimation: l,
                    };
                };
        },
        16992: (e, t, n) => {
            'use strict';
            n.d(t, { $: () => l });
            var r = n(95958),
                s = n(3176),
                o = n(50273),
                i = n(57276);
            let a = function (e) {
                if (!(0, o.A)(e)) return !1;
                var t = (0, s.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, i.A)(e));
            };
            function l(e, t) {
                let n = ((e) => {
                        try {
                            return a(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    s = { [r.R8]: n.message };
                return ('code' in n && ('string' == typeof n.code || 'number' == typeof n.code) && (s[r.Vj] = n.code), [{ name: n.name, message: e, stack: n.stack }, s]);
            }
        },
        17533: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => d });
            var r = n(53548),
                s = n(97342),
                o = n(58779),
                i = n(21450),
                a = n(98504),
                l = n(64179),
                c = n(21646),
                u = n(61647);
            let d = (0, o.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(i.I),
                    { hash: t } = (0, l.g)(),
                    { screen: n, tab: o } = (0, c.j)();
                return (0, u.c)((r) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, s.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(o ?? a.Ve),
                        });
                });
            });
        },
        19388: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { f: () => r }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(r || (r = {})));
        },
        24792: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => h, m: () => m });
            var r = n(12540),
                s = n(24767),
                o = n(53548),
                i = n(98742),
                a = n(88800),
                l = n(87819),
                c = n(85364),
                u = n(12485),
                d = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                p = (e) => {
                    let { className: t, children: n, arrow: i, rootNode: c, forwardRef: u, text: p, ...h } = e;
                    return (0, a.jsx)(l.XF, {
                        root: c,
                        children: (0, a.jsxs)('div', {
                            className: (0, r.t)(d.root, t),
                            ref: u,
                            ...h,
                            children: [
                                (0, o.isValidElement)(i) && i,
                                (0, a.jsx)(s.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: d.text, children: null != n ? n : p }),
                            ],
                        }),
                    });
                },
                h = (0, o.forwardRef)((e, t) => (0, a.jsx)(p, { forwardRef: t, ...e })),
                b = { delay: { open: 200, close: 0 } },
                m = (e) => {
                    let { enableAriaDescribedby: t = !1, text: n, children: r, referenceRef: s, ...d } = e,
                        [p, m] = Array.isArray(r) ? r : [r],
                        f = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: n = 'top',
                                    open: r,
                                    onOpenChange: s,
                                    isHoverEnabled: i = !0,
                                    isFocusEnabled: d = !0,
                                    offsetOptions: p,
                                    flipOptions: h = {},
                                    shiftOptions: m = {},
                                    hoverSettings: f = b,
                                    enabled: g = !0,
                                    arrowProps: v,
                                } = e,
                                [k, S] = (0, o.useState)(t),
                                y = (0, o.useRef)(null),
                                _ = null != r ? r : k,
                                j = null != s ? s : S,
                                w = (0, l.we)({
                                    placement: n,
                                    open: _,
                                    onOpenChange: j,
                                    whileElementsMounted: c.ll,
                                    middleware: [(0, u.cY)(p), (0, u.UU)({ crossAxis: n.includes('-'), ...h }), (0, u.BN)(m), (0, u.UE)({ element: y }), (0, u.jD)()],
                                }),
                                O = w.context,
                                x = (0, l.Mk)(O, { move: !1, enabled: i && g, ...f }),
                                I = (0, l.iQ)(O, { enabled: d && g }),
                                P = (0, l.s9)(O),
                                E = (0, l.It)(O, { role: 'tooltip' }),
                                A = (0, l.bv)([x, I, P, E]),
                                T = (0, o.useMemo)(() => {
                                    if (v) return (0, a.jsx)(l.ie, { ref: y, context: w.context, ...v });
                                }, [v, w.context]);
                            return (0, o.useMemo)(() => {
                                var e;
                                return { open: _, setOpen: j, arrow: T, referenceHidden: null == (e = w.middlewareData.hide) ? void 0 : e.referenceHidden, ...A, ...w };
                            }, [_, j, T, A, w]);
                        })(d),
                        g = (0, o.useId)(),
                        v = (0, o.useId)(),
                        k = (0, o.useId)(),
                        S = (0, l.SV)([f.refs.setReference, s]);
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, o.cloneElement)(p, { ref: S, ...(t ? { 'aria-describedby': g } : {}), ...f.getReferenceProps(), ...(0, i.OZ)(d), key: v }),
                            f.context.open
                                ? (0, o.cloneElement)(null != m ? m : (0, a.jsx)(h, {}), {
                                      ref: f.refs.setFloating,
                                      style: { ...f.floatingStyles, visibility: f.referenceHidden ? 'hidden' : 'visible' },
                                      text: n,
                                      arrow: f.arrow,
                                      ...(t ? { id: g } : {}),
                                      ...f.getFloatingProps(),
                                      key: k,
                                  })
                                : null,
                        ],
                    });
                };
        },
        31266: (e, t, n) => {
            'use strict';
            n.d(t, { F: () => u });
            var r = n(88800),
                s = n(53548),
                o = n(58779),
                i = n(68573),
                a = n(86722),
                l = n(51360);
            let c = (e, t, n) => {
                    let r = e.createBlockViewSession(),
                        s = !1;
                    return { claimLoadedSession: () => (s ? null : ((s = !0), r)), client: e, identity: t, loadedSession: r, screenSession: n };
                },
                u = (0, o.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: o, blockType: u, children: d, objectsCount: p }) => {
                        let h = (0, l.N)(),
                            b = (0, s.useContext)(i.k)?.session,
                            m = [e, u, n, o].join(':'),
                            [f, g] = (0, s.useState)(() => c(h, m, b));
                        (f.client !== h || f.identity !== m || f.screenSession !== b) && g(c(h, m, b));
                        let v = (0, s.useMemo)(
                            () => ({
                                claimLoadedSession: f.claimLoadedSession,
                                loadedSession: f.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: o, blockType: u, objectsCount: p },
                            }),
                            [e, t, n, o, u, p, f.claimLoadedSession, f.loadedSession],
                        );
                        return (0, r.jsx)(a.p, { value: v, children: d });
                    },
                );
        },
        36174: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { U: () => r }),
                (function (e) {
                    ((e.ALBUM = 'album'), (e.PLAYLIST = 'playlist'));
                })(r || (r = {})));
        },
        37848: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => h });
            var r = n(88800),
                s = n(53548),
                o = n(68573),
                i = n(58779),
                a = n(51360),
                l = n(80822),
                c = n(97342),
                u = n(64179);
            let d = new WeakMap();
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
                        d.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                n = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                r = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && r());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), r());
                                },
                            };
                        })();
                    (d.set(t, n), (this.queue = n));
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
            let h = (0, i.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let i = (0, a.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === l.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [h, b] = (0, s.useState)(() => {
                            let e = new p(i.createScreenSession().screenViewUuid, i);
                            return { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: r }) => {
                            let { hash: o } = (0, u.g)(),
                                i = (0, s.useRef)(void 0);
                            (0, s.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === i.current) {
                                    let { href: e, search: t } = window.location;
                                    i.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let s = i.current;
                                s &&
                                    n &&
                                    o &&
                                    ((i.current = null),
                                    (0, c.ID)(e, {
                                        pageId: l.AppScreen.Link,
                                        from: l.AppScreen.Link,
                                        to: r,
                                        hash: o,
                                        deepLink: s,
                                        entityType: l.EntityTypes.Deeplink,
                                        entityId: l.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, o, n, r]);
                        })({ client: i, enabled: t, isScreenReady: d, to: n.pageId }),
                        h.client !== i || h.input.pageId !== n.pageId || h.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new p(i.createScreenSession().screenViewUuid, i),
                            s = { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, t) : null, session: t };
                        return (b(s), (0, r.jsx)(o.k, { value: s, children: e }));
                    }
                    if (
                        h.isReady !== d ||
                        h.input.mainObjectType !== n.mainObjectType ||
                        h.input.mainObjectId !== n.mainObjectId ||
                        h.input.displayReasonId !== n.displayReasonId ||
                        h.input.pageIdForFrom !== n.pageIdForFrom ||
                        h.input.pagePlacement !== n.pagePlacement ||
                        h.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...h, input: n, isReady: d, scope: d ? i.createScreenScope(n, h.session) : null };
                        return (b(t), (0, r.jsx)(o.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(o.k, { value: h, children: e });
                },
            );
        },
        46640: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => l });
            var r = n(53548),
                s = n(58779),
                o = n(51360),
                i = n(74304),
                a = n(61647);
            let l = (0, s.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)((e) => {
                    t?.object && n && n.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        52104: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => l });
            var r = n(53548),
                s = n(58779),
                o = n(51360),
                i = n(74304),
                a = n(61647);
            let l = (0, s.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)(() => {
                    n?.started();
                });
            });
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function n(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function r(e) {
                var r = [];
                return (function e(s) {
                    if (null === s || 'object' != typeof s) return s;
                    if (-1 !== r.indexOf(s)) return '[Circular]';
                    if ((r.push(s), 'function' == typeof s.toJSON))
                        try {
                            var o = e(s.toJSON());
                            return (r.pop(), o);
                        } catch (e) {
                            return n(e);
                        }
                    if (Array.isArray(s)) {
                        var i = s.map(e);
                        return (r.pop(), i);
                    }
                    var a = Object.keys(s).reduce(function (r, o) {
                        return (
                            (r[o] = e(
                                (function (e, r) {
                                    if (t.call(e, r))
                                        try {
                                            return e[r];
                                        } catch (e) {
                                            return n(e);
                                        }
                                    return e[r];
                                })(s, o),
                            )),
                            r
                        );
                    }, {});
                    return (r.pop(), a);
                })(e);
            }
            ((e.exports = function (e, t, n) {
                return JSON.stringify(r(e), t, n);
            }),
                (e.exports.ensureProperties = r));
        },
        74304: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => u });
            var r = n(53548),
                s = n(86722),
                o = n(32395),
                i = n(63930),
                a = n(68573),
                l = n(6244),
                c = n(98504);
            let u = () => {
                let e = (0, r.useContext)(a.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, r.useContext)(l.F) ?? c.Ve,
                    u = (0, r.useContext)(o.S),
                    d = (0, r.useContext)(s.p),
                    p = (0, r.useContext)(i.l),
                    h = (0, r.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: p?.scope ?? null, screen: t, tab: n } : null), [d, u, p, t, n]);
                return (0, r.useMemo)(() => (d && h ? { block: d, object: p, snapshot: h } : null), [d, p, h]);
            };
        },
        78299: (e, t, n) => {
            'use strict';
            ((t.ZP = function (e, t) {
                let {
                        pageStyle: n = s.PageStyles.Fullscreen,
                        pagePlacement: o = s.PagePlacements.Fullscreen,
                        skeletonId: i = '',
                        mainObjectType: a = s.DomainObjectType.NonApplicable,
                        mainObjectId: l = '',
                        tabId: c = '',
                        tabPos: u = 0,
                        isTabSelectedByDefault: d = !1,
                        entityPosX: p = 1,
                        entityPosY: h = 1,
                        objectsCount: b = 0,
                        displayReasonId: m = '',
                        filterKey: f = '',
                        filterValue: g = '',
                        filterPos: v = 0,
                        loadedViewUuid: k = '',
                    } = t,
                    S = (0, r.makeMetaParams)(3),
                    y = {
                        ...t,
                        pageStyle: n,
                        pagePlacement: o,
                        skeletonId: i,
                        mainObjectType: a,
                        mainObjectId: l,
                        tabId: c,
                        tabPos: u,
                        isTabSelectedByDefault: d,
                        entityPosX: p,
                        entityPosY: h,
                        objectsCount: b,
                        displayReasonId: m,
                        filterKey: f,
                        filterValue: g,
                        filterPos: v,
                        loadedViewUuid: k,
                        _meta: S,
                    };
                e.trackEvent('LandingBlock.Loaded', y);
            }),
                (t.sy = function (e, t) {
                    let {
                            pageStyle: n = s.PageStyles.Fullscreen,
                            pagePlacement: o = s.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: a = s.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: h = !1,
                            entityPosX: b = 1,
                            entityPosY: m = 1,
                            objectsCount: f = 0,
                            displayReasonId: g = '',
                            filterKey: v = '',
                            filterValue: k = '',
                            filterPos: S = 0,
                            loadedViewUuid: y = '',
                        } = t,
                        _ = (0, r.makeMetaParams)(3),
                        j = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: a,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: p,
                            isTabSelectedByDefault: h,
                            entityPosX: b,
                            entityPosY: m,
                            objectsCount: f,
                            displayReasonId: g,
                            filterKey: v,
                            filterValue: k,
                            filterPos: S,
                            loadedViewUuid: y,
                            _meta: _,
                        };
                    e.trackEvent('LandingBlock.Showed', j);
                }),
                (t.SB = function (e, t) {
                    let {
                            pageStyle: n = s.PageStyles.Fullscreen,
                            pagePlacement: o = s.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: a = s.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: h = !1,
                            entityPosX: b = 1,
                            entityPosY: m = 1,
                            objectsCount: f = 0,
                            displayReasonId: g = '',
                            filterKey: v = '',
                            filterValue: k = '',
                            filterPos: S = 0,
                            loadedViewUuid: y = '',
                        } = t,
                        _ = (0, r.makeMetaParams)(3),
                        j = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: a,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: p,
                            isTabSelectedByDefault: h,
                            entityPosX: b,
                            entityPosY: m,
                            objectsCount: f,
                            displayReasonId: g,
                            filterKey: v,
                            filterValue: k,
                            filterPos: S,
                            loadedViewUuid: y,
                            _meta: _,
                        };
                    e.trackEvent('LandingBlock.Hidden', j);
                }),
                (t.QS = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: o = 0,
                            skeletonId: i = '',
                            mainObjectType: a = s.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: p = 1,
                            entityPosY: h = 1,
                            objectsCount: b = 0,
                            displayReasonId: m = '',
                            filterKey: f = '',
                            filterValue: g = '',
                            filterPos: v = 0,
                            deepLink: k = '',
                        } = t,
                        S = (0, r.makeMetaParams)(1),
                        y = {
                            ...t,
                            objectPosX: n,
                            objectPosY: o,
                            skeletonId: i,
                            mainObjectType: a,
                            mainObjectId: l,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: p,
                            entityPosY: h,
                            objectsCount: b,
                            displayReasonId: m,
                            filterKey: f,
                            filterValue: g,
                            filterPos: v,
                            deepLink: k,
                            _meta: S,
                        };
                    e.trackEvent('LandingBlock.Navigated', y);
                }),
                (t.b3 = function (e, t) {
                    let {
                            pageStyle: n = s.PageStyles.Fullscreen,
                            pagePlacement: o = s.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: a = s.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: h = !1,
                            entityPosX: b = 1,
                            entityPosY: m = 1,
                            objectsCount: f = 0,
                            displayReasonId: g = '',
                            filterKey: v = '',
                            filterValue: k = '',
                            filterPos: S = 0,
                            loadedViewUuid: y = '',
                            deepLink: _ = '',
                        } = t,
                        j = (0, r.makeMetaParams)(3),
                        w = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: a,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: p,
                            isTabSelectedByDefault: h,
                            entityPosX: b,
                            entityPosY: m,
                            objectsCount: f,
                            displayReasonId: g,
                            filterKey: v,
                            filterValue: k,
                            filterPos: S,
                            loadedViewUuid: y,
                            deepLink: _,
                            _meta: j,
                        };
                    e.trackEvent('LandingBlock.Navigated', w);
                }),
                (t.er = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: o = 0,
                            skeletonId: i = '',
                            mainObjectType: a = s.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: p = 1,
                            entityPosY: h = 1,
                            objectsCount: b = 0,
                            displayReasonId: m = '',
                            filterKey: f = '',
                            filterValue: g = '',
                            filterPos: v = 0,
                        } = t,
                        k = (0, r.makeMetaParams)(1),
                        S = {
                            ...t,
                            objectPosX: n,
                            objectPosY: o,
                            skeletonId: i,
                            mainObjectType: a,
                            mainObjectId: l,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: p,
                            entityPosY: h,
                            objectsCount: b,
                            displayReasonId: m,
                            filterKey: f,
                            filterValue: g,
                            filterPos: v,
                            _meta: k,
                        };
                    e.trackEvent('LandingBlock.Started', S);
                }),
                (t.eN = function (e, t) {
                    let {
                            pageStyle: n = s.PageStyles.Fullscreen,
                            pagePlacement: o = s.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: a = s.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: h = !1,
                            entityPosX: b = 1,
                            entityPosY: m = 1,
                            objectsCount: f = 0,
                            displayReasonId: g = '',
                            filterKey: v = '',
                            filterValue: k = '',
                            filterPos: S = 0,
                            loadedViewUuid: y = '',
                        } = t,
                        _ = (0, r.makeMetaParams)(3),
                        j = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: a,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: p,
                            isTabSelectedByDefault: h,
                            entityPosX: b,
                            entityPosY: m,
                            objectsCount: f,
                            displayReasonId: g,
                            filterKey: v,
                            filterValue: k,
                            filterPos: S,
                            loadedViewUuid: y,
                            _meta: _,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', j);
                }));
            let r = n(69194),
                s = n(80822);
        },
        84807: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => l });
            var r = n(53548),
                s = n(58779),
                o = n(51360),
                i = n(74304),
                a = n(61647);
            let l = (0, s.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: s = !0, onVisibilityChange: l, threshold: c = 0.8 } = e,
                    u = (0, o.N)(),
                    d = (0, i.w)(),
                    p = d?.object,
                    h = d?.block.claimLoadedSession,
                    b = !!d,
                    m = (0, a.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? u.createBlockReporter(d.snapshot) : null)),
                    f = (0, r.useRef)(t),
                    g = (0, r.useRef)(l),
                    [v, k] = (0, r.useState)(null),
                    S = (0, a.c)((e) => k(e));
                ((f.current = t), (g.current = l));
                let y = !!t;
                return (
                    (0, r.useEffect)(() => {
                        if (!s || !v || !p || 'string' != typeof p.scope.objectId || !h || !b || (!y && !v.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            r = null,
                            o = null,
                            i = () => {
                                o && (clearTimeout(o), (o = null));
                                let e = t?.hide();
                                (p.activeViewSession === t && (p.activeViewSession = null), (t = null), e && (r?.hidden({ viewUuid: e }), g.current?.(!1)), (r = null));
                            },
                            a = (
                                f.current ??
                                ((e, t, n) => {
                                    let r = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!r) throw Error('IntersectionObserver is not available');
                                    return new r(e, t);
                                })
                            )(
                                (s) => {
                                    e ||
                                        s.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void i();
                                            o ||
                                                t?.isVisible ||
                                                (o = setTimeout(() => {
                                                    o = null;
                                                    let e = m(p, h);
                                                    if (!e) return;
                                                    ((t ??= h() ?? p.viewSession), (p.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((r = e), e.showed({ viewUuid: n }), g.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                v,
                            );
                        return (
                            a.observe(v),
                            () => {
                                ((e = !0), i(), a.unobserve(v), a.disconnect());
                            }
                        );
                    }, [v, h, p, n, s, y, c, b, m]),
                    S
                );
            });
        },
        88542: (e, t, n) => {
            'use strict';
            n.d(t, { d: () => s });
            var r = n(53548),
                s = () => {
                    let [e, t] = (0, r.useState)(null);
                    return [
                        e,
                        (0, r.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        94394: (e, t, n) => {
            'use strict';
            n.d(t, { B: () => c });
            var r = n(88800),
                s = n(53548),
                o = n(58779),
                i = n(86722),
                a = n(63930),
                l = n(51360);
            let c = (0, o.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: o, objectType: c }) => {
                    let u = (0, l.N)(),
                        d = (0, s.useContext)(i.p)?.loadedSession,
                        p = [c, t, n, o].join(':'),
                        [h, b] = (0, s.useState)(() => ({ client: u, identity: p, blockSession: d, viewSession: u.createBlockViewSession() }));
                    (h.client !== u || h.identity !== p || h.blockSession !== d) &&
                        b({ client: u, identity: p, blockSession: d, viewSession: u.createBlockViewSession() });
                    let m = (0, s.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: o, objectType: c }, viewSession: h.viewSession }),
                        [t, n, o, c, h.viewSession],
                    );
                    return (0, r.jsx)(a.l, { value: m, children: e });
                },
            );
        },
        95958: (e, t, n) => {
            'use strict';
            n.d(t, { J9: () => a, NU: () => o, R8: () => u, U_: () => s, VT: () => i, Vj: () => d, n4: () => c, uU: () => r, z9: () => l });
            var r = 'http.method',
                s = 'http.url',
                o = 'http.url.query',
                i = 'http.request.headers',
                a = 'http.response.headers',
                l = 'http.status_code',
                c = 'http.response.duration',
                u = 'exception.message',
                d = 'exception.code';
        },
        98331: (e, t, n) => {
            'use strict';
            function r({ component: e, status: t, method: n, path: r, host: s }) {
                let o = s ? `${s} ` : '';
                return `[${e}] Request ${t} ${n} ${o}${r}`;
            }
            n.d(t, { n: () => r });
        },
        98708: (e, t, n) => {
            'use strict';
            n.d(t, { s: () => o });
            var r = n(53548),
                s = n(21450);
            let o = () => {
                let e = (0, r.useContext)(s.I);
                return (0, r.useMemo)(() => (e ? { evgenInstance: e } : null), [e]);
            };
        },
    },
]);

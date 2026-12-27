(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4985],
    {
        662: (e, t, n) => {
            'use strict';
            n.d(t, { BL: () => d, Gv: () => u, L5: () => c });
            var s = n(53548),
                r = typeof window > 'u',
                i = !r,
                { innerWidth: o = 0, innerHeight: l = 0 } = r ? {} : window,
                a = { threshold: 0, preflightCheck: !0 };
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
                let [{ freezeOnceVisible: d, preflightCheck: h, ...p }, m = !1] = 'boolean' == typeof t || void 0 === t ? [a, t] : [{ ...a, ...t }, n],
                    [f, g] = (0, s.useState)({}),
                    _ = (0, s.useRef)(new Set()),
                    v = (0, s.useMemo)(
                        () =>
                            m || r
                                ? null
                                : u((e) => {
                                      let t = c(e.target);
                                      if (t && v) {
                                          if (_.current.has(t)) return;
                                          (g((n) => ({ ...n, [t]: { isIntersecting: e.isIntersecting } })),
                                              d && e.isIntersecting && (_.current.add(t), v.unobserve(e.target)));
                                      }
                                  }, p),
                        [m],
                    );
                return (
                    i &&
                        (0, s.useLayoutEffect)(
                            () => (
                                v &&
                                    !m &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                h &&
                                                (t = (function (e) {
                                                    let { top: t, right: n, bottom: s, left: r } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= l) || (s >= 0 && s <= l)) && ((r >= 0 && r <= o) || (n >= 0 && n <= o));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                g((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || v.observe(e.current);
                                        }
                                    }),
                                () => {
                                    v && v.disconnect();
                                }
                            ),
                            [m, v, e.length],
                        ),
                    f
                );
            }
        },
        1812: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => s });
            let s = (0, n(12284).A)(Object.getPrototypeOf, Object);
        },
        1952: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => o });
            var s = n(12540),
                r = n(88800),
                i = {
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
            function o(e) {
                let { isActive: t, className: n, radius: o = 'm', width: l, height: a, children: c, ...u } = e,
                    d = {};
                return (
                    void 0 !== l && (d.width = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    void 0 !== a && (d.height = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    (0, r.jsx)('div', {
                        className: (0, s.t)(i.root, i['root_radius_'.concat(o)], { [i.root_active]: t }, n),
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
            var s, r;
            (n.d(t, { n: () => r, o: () => s }),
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
                })(s || (s = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.FRIDGE = 'fridge'), (e.NAVIGATE = 'navigate'), (e.LIKE = 'like'));
                })(r || (r = {})));
        },
        4182: (e, t, n) => {
            'use strict';
            var s;
            (n.d(t, { r: () => s }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(s || (s = {})));
        },
        7600: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => a });
            var s = n(53548),
                r = n(58779),
                i = n(51360),
                o = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, o.w)(),
                    n = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        16992: (e, t, n) => {
            'use strict';
            n.d(t, { $: () => a });
            var s = n(95958),
                r = n(3176),
                i = n(50273),
                o = n(57276);
            let l = function (e) {
                if (!(0, i.A)(e)) return !1;
                var t = (0, r.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, o.A)(e));
            };
            function a(e, t) {
                let n = ((e) => {
                        try {
                            return l(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    r = { [s.R8]: n.message };
                return ('code' in n && ('string' == typeof n.code || 'number' == typeof n.code) && (r[s.Vj] = n.code), [{ name: n.name, message: e, stack: n.stack }, r]);
            }
        },
        17017: (e, t, n) => {
            'use strict';
            var s;
            (n.d(t, { Z: () => s }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(s || (s = {})));
        },
        17533: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => d });
            var s = n(53548),
                r = n(97342),
                i = n(58779),
                o = n(21450),
                l = n(98504),
                a = n(64179),
                c = n(21646),
                u = n(61647);
            let d = (0, i.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(o.I),
                    { hash: t } = (0, a.g)(),
                    { screen: n, tab: i } = (0, c.j)();
                return (0, u.c)((s) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, r.rw)(e, {
                            ...s,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(i ?? l.Ve),
                        });
                });
            });
        },
        19840: (e, t, n) => {
            'use strict';
            (n.d(t, { G: () => r }), n(46606));
            var s = n(91136);
            class r extends s.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        24792: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => p, m: () => f });
            var s = n(12540),
                r = n(24767),
                i = n(53548),
                o = n(98742),
                l = n(88800),
                a = n(87819),
                c = n(85364),
                u = n(12485),
                d = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                h = (e) => {
                    let { className: t, children: n, arrow: o, rootNode: c, forwardRef: u, text: h, ...p } = e;
                    return (0, l.jsx)(a.XF, {
                        root: c,
                        children: (0, l.jsxs)('div', {
                            className: (0, s.t)(d.root, t),
                            ref: u,
                            ...p,
                            children: [
                                (0, i.isValidElement)(o) && o,
                                (0, l.jsx)(r.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: d.text, children: null != n ? n : h }),
                            ],
                        }),
                    });
                },
                p = (0, i.forwardRef)((e, t) => (0, l.jsx)(h, { forwardRef: t, ...e })),
                m = { delay: { open: 200, close: 0 } },
                f = (e) => {
                    let { enableAriaDescribedby: t = !1, text: n, children: s, referenceRef: r, ...d } = e,
                        [h, f] = Array.isArray(s) ? s : [s],
                        g = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: n = 'top',
                                    open: s,
                                    onOpenChange: r,
                                    isHoverEnabled: o = !0,
                                    isFocusEnabled: d = !0,
                                    offsetOptions: h,
                                    flipOptions: p = {},
                                    shiftOptions: f = {},
                                    hoverSettings: g = m,
                                    enabled: _ = !0,
                                    arrowProps: v,
                                } = e,
                                [b, E] = (0, i.useState)(t),
                                y = (0, i.useRef)(null),
                                S = null != s ? s : b,
                                x = null != r ? r : E,
                                O = (0, a.we)({
                                    placement: n,
                                    open: S,
                                    onOpenChange: x,
                                    whileElementsMounted: c.ll,
                                    middleware: [(0, u.cY)(h), (0, u.UU)({ crossAxis: n.includes('-'), ...p }), (0, u.BN)(f), (0, u.UE)({ element: y }), (0, u.jD)()],
                                }),
                                w = O.context,
                                C = (0, a.Mk)(w, { move: !1, enabled: o && _, ...g }),
                                I = (0, a.iQ)(w, { enabled: d && _ }),
                                T = (0, a.s9)(w),
                                j = (0, a.It)(w, { role: 'tooltip' }),
                                R = (0, a.bv)([C, I, T, j]),
                                k = (0, i.useMemo)(() => {
                                    if (v) return (0, l.jsx)(a.ie, { ref: y, context: O.context, ...v });
                                }, [v, O.context]);
                            return (0, i.useMemo)(() => {
                                var e;
                                return { open: S, setOpen: x, arrow: k, referenceHidden: null == (e = O.middlewareData.hide) ? void 0 : e.referenceHidden, ...R, ...O };
                            }, [S, x, k, R, O]);
                        })(d),
                        _ = (0, i.useId)(),
                        v = (0, i.useId)(),
                        b = (0, i.useId)(),
                        E = (0, a.SV)([g.refs.setReference, r]);
                    return (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, i.cloneElement)(h, { ref: E, ...(t ? { 'aria-describedby': _ } : {}), ...g.getReferenceProps(), ...(0, o.OZ)(d), key: v }),
                            g.context.open
                                ? (0, i.cloneElement)(null != f ? f : (0, l.jsx)(p, {}), {
                                      ref: g.refs.setFloating,
                                      style: { ...g.floatingStyles, visibility: g.referenceHidden ? 'hidden' : 'visible' },
                                      text: n,
                                      arrow: g.arrow,
                                      ...(t ? { id: _ } : {}),
                                      ...g.getFloatingProps(),
                                      key: b,
                                  })
                                : null,
                        ],
                    });
                };
        },
        37322: (e, t, n) => {
            'use strict';
            n.d(t, { t: () => l });
            var s = n(12540),
                r = n(24767),
                i = n(88800),
                o = { root: '_root_bjogd_1' },
                l = ({ children: e, className: t, size: n = 's', ...l }) =>
                    (0, i.jsx)(r.t, { variant: 'div', type: 'text', size: n, lineClamp: 1, className: (0, s.t)(o.root, t), ...l, children: e });
        },
        37848: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => p });
            var s = n(88800),
                r = n(53548),
                i = n(68573),
                o = n(58779),
                l = n(51360),
                a = n(80822),
                c = n(97342),
                u = n(64179);
            let d = new WeakMap();
            class h {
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
                                s = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && s());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), s());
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
            let p = (0, o.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let o = (0, l.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [p, m] = (0, r.useState)(() => {
                            let e = new h(o.createScreenSession().screenViewUuid, o);
                            return { client: o, input: n, isReady: d, scope: d ? o.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: s }) => {
                            let { hash: i } = (0, u.g)(),
                                o = (0, r.useRef)(void 0);
                            (0, r.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === o.current) {
                                    let { href: e, search: t } = window.location;
                                    o.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let r = o.current;
                                r &&
                                    n &&
                                    i &&
                                    ((o.current = null),
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: s,
                                        hash: i,
                                        deepLink: r,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, i, n, s]);
                        })({ client: o, enabled: t, isScreenReady: d, to: n.pageId }),
                        p.client !== o || p.input.pageId !== n.pageId || p.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new h(o.createScreenSession().screenViewUuid, o),
                            r = { client: o, input: n, isReady: d, scope: d ? o.createScreenScope(n, t) : null, session: t };
                        return (m(r), (0, s.jsx)(i.k, { value: r, children: e }));
                    }
                    if (
                        p.isReady !== d ||
                        p.input.mainObjectType !== n.mainObjectType ||
                        p.input.mainObjectId !== n.mainObjectId ||
                        p.input.displayReasonId !== n.displayReasonId ||
                        p.input.pageIdForFrom !== n.pageIdForFrom ||
                        p.input.pagePlacement !== n.pagePlacement ||
                        p.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...p, input: n, isReady: d, scope: d ? o.createScreenScope(n, p.session) : null };
                        return (m(t), (0, s.jsx)(i.k, { value: t, children: e }));
                    }
                    return (0, s.jsx)(i.k, { value: p, children: e });
                },
            );
        },
        46606: (e, t, n) => {
            'use strict';
            var s;
            (n.d(t, { X: () => s }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(s || (s = {})));
        },
        52104: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => a });
            var s = n(53548),
                r = n(58779),
                i = n(51360),
                o = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, o.w)(),
                    n = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
                    n?.started();
                });
            });
        },
        56949: (e, t, n) => {
            'use strict';
            n.d(t, { Te: () => x, XW: () => O });
            var s = n(53548),
                r = n(53405);
            function i(e, t, n) {
                let s,
                    r = n.initialDeps ?? [];
                function i() {
                    var i, o, l, a;
                    let c, u;
                    n.key && (null == (i = n.debug) ? void 0 : i.call(n)) && (c = Date.now());
                    let d = e();
                    if (!(d.length !== r.length || d.some((e, t) => r[t] !== e))) return s;
                    if (
                        ((r = d),
                        n.key && (null == (o = n.debug) ? void 0 : o.call(n)) && (u = Date.now()),
                        (s = t(...d)),
                        n.key && (null == (l = n.debug) ? void 0 : l.call(n)))
                    ) {
                        let e = Math.round((Date.now() - c) * 100) / 100,
                            t = Math.round((Date.now() - u) * 100) / 100,
                            s = t / 16,
                            r = (e, t) => {
                                for (e = String(e); e.length < t;) e = ' ' + e;
                                return e;
                            };
                        console.info(
                            `%c⏱ ${r(t, 5)} /${r(e, 5)} ms`,
                            `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * s, 120))}deg 100% 31%);`,
                            null == n ? void 0 : n.key,
                        );
                    }
                    return (null == (a = null == n ? void 0 : n.onChange) || a.call(n, s), s);
                }
                return (
                    (i.updateDeps = (e) => {
                        r = e;
                    }),
                    i
                );
            }
            function o(e, t) {
                if (void 0 !== e) return e;
                throw Error(`Unexpected undefined${t ? `: ${t}` : ''}`);
            }
            let l = (e, t, n) => {
                    let s;
                    return function (...r) {
                        (e.clearTimeout(s), (s = e.setTimeout(() => t.apply(this, r), n)));
                    };
                },
                a = (e) => e,
                c = (e) => {
                    let t = Math.max(e.startIndex - e.overscan, 0),
                        n = Math.min(e.endIndex + e.overscan, e.count - 1),
                        s = [];
                    for (let e = t; e <= n; e++) s.push(e);
                    return s;
                },
                u = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let r = (e) => {
                        let { width: n, height: s } = e;
                        t({ width: Math.round(n), height: Math.round(s) });
                    };
                    if ((r(n.getBoundingClientRect()), !s.ResizeObserver)) return () => {};
                    let i = new s.ResizeObserver((t) => {
                        let s = () => {
                            let e = t[0];
                            if (null == e ? void 0 : e.borderBoxSize) {
                                let t = e.borderBoxSize[0];
                                if (t) return void r({ width: t.inlineSize, height: t.blockSize });
                            }
                            r(n.getBoundingClientRect());
                        };
                        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(s) : s();
                    });
                    return (
                        i.observe(n, { box: 'border-box' }),
                        () => {
                            i.unobserve(n);
                        }
                    );
                },
                d = { passive: !0 },
                h = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = () => {
                        t({ width: n.innerWidth, height: n.innerHeight });
                    };
                    return (
                        s(),
                        n.addEventListener('resize', s, d),
                        () => {
                            n.removeEventListener('resize', s);
                        }
                    );
                },
                p = 'undefined' == typeof window || 'onscrollend' in window,
                m = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let r = 0,
                        i =
                            e.options.useScrollendEvent && p
                                ? () => void 0
                                : l(
                                      s,
                                      () => {
                                          t(r, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        o = (s) => () => {
                            let { horizontal: o, isRtl: l } = e.options;
                            ((r = o ? n.scrollLeft * ((l && -1) || 1) : n.scrollTop), i(), t(r, s));
                        },
                        a = o(!0),
                        c = o(!1);
                    (c(), n.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && p;
                    return (
                        u && n.addEventListener('scrollend', c, d),
                        () => {
                            (n.removeEventListener('scroll', a), u && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                f = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let r = 0,
                        i =
                            e.options.useScrollendEvent && p
                                ? () => void 0
                                : l(
                                      s,
                                      () => {
                                          t(r, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        o = (s) => () => {
                            ((r = n[e.options.horizontal ? 'scrollX' : 'scrollY']), i(), t(r, s));
                        },
                        a = o(!0),
                        c = o(!1);
                    (c(), n.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && p;
                    return (
                        u && n.addEventListener('scrollend', c, d),
                        () => {
                            (n.removeEventListener('scroll', a), u && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                g = (e, t, n) => {
                    if (null == t ? void 0 : t.borderBoxSize) {
                        let e = t.borderBoxSize[0];
                        if (e) return Math.round(e[n.options.horizontal ? 'inlineSize' : 'blockSize']);
                    }
                    return Math.round(e.getBoundingClientRect()[n.options.horizontal ? 'width' : 'height']);
                },
                _ = (e, { adjustments: t = 0, behavior: n }, s) => {
                    var r, i;
                    null == (i = null == (r = s.scrollElement) ? void 0 : r.scrollTo) || i.call(r, { [s.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
                },
                v = (e, { adjustments: t = 0, behavior: n }, s) => {
                    var r, i;
                    null == (i = null == (r = s.scrollElement) ? void 0 : r.scrollTo) || i.call(r, { [s.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
                };
            class b {
                constructor(e) {
                    ((this.unsubs = []),
                        (this.scrollElement = null),
                        (this.targetWindow = null),
                        (this.isScrolling = !1),
                        (this.scrollToIndexTimeoutId = null),
                        (this.measurementsCache = []),
                        (this.itemSizeCache = new Map()),
                        (this.pendingMeasuredCacheIndexes = []),
                        (this.scrollRect = null),
                        (this.scrollOffset = null),
                        (this.scrollDirection = null),
                        (this.scrollAdjustments = 0),
                        (this.elementsCache = new Map()),
                        (this.observer = (() => {
                            let e = null,
                                t = () =>
                                    e ||
                                    (this.targetWindow && this.targetWindow.ResizeObserver
                                        ? (e = new this.targetWindow.ResizeObserver((e) => {
                                              e.forEach((e) => {
                                                  let t = () => {
                                                      this._measureElement(e.target, e);
                                                  };
                                                  this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t();
                                              });
                                          }))
                                        : null);
                            return {
                                disconnect: () => {
                                    var n;
                                    (null == (n = t()) || n.disconnect(), (e = null));
                                },
                                observe: (e) => {
                                    var n;
                                    return null == (n = t()) ? void 0 : n.observe(e, { box: 'border-box' });
                                },
                                unobserve: (e) => {
                                    var n;
                                    return null == (n = t()) ? void 0 : n.unobserve(e);
                                },
                            };
                        })()),
                        (this.range = null),
                        (this.setOptions = (e) => {
                            (Object.entries(e).forEach(([t, n]) => {
                                void 0 === n && delete e[t];
                            }),
                                (this.options = {
                                    debug: !1,
                                    initialOffset: 0,
                                    overscan: 1,
                                    paddingStart: 0,
                                    paddingEnd: 0,
                                    scrollPaddingStart: 0,
                                    scrollPaddingEnd: 0,
                                    horizontal: !1,
                                    getItemKey: a,
                                    rangeExtractor: c,
                                    onChange: () => {},
                                    measureElement: g,
                                    initialRect: { width: 0, height: 0 },
                                    scrollMargin: 0,
                                    gap: 0,
                                    indexAttribute: 'data-index',
                                    initialMeasurementsCache: [],
                                    lanes: 1,
                                    isScrollingResetDelay: 150,
                                    enabled: !0,
                                    isRtl: !1,
                                    useScrollendEvent: !1,
                                    useAnimationFrameWithResizeObserver: !1,
                                    ...e,
                                }));
                        }),
                        (this.notify = (e) => {
                            var t, n;
                            null == (n = (t = this.options).onChange) || n.call(t, this, e);
                        }),
                        (this.maybeNotify = i(
                            () => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]),
                            (e) => {
                                this.notify(e);
                            },
                            {
                                key: !1,
                                debug: () => this.options.debug,
                                initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null],
                            },
                        )),
                        (this.cleanup = () => {
                            (this.unsubs.filter(Boolean).forEach((e) => e()),
                                (this.unsubs = []),
                                this.observer.disconnect(),
                                (this.scrollElement = null),
                                (this.targetWindow = null));
                        }),
                        (this._didMount = () => () => {
                            this.cleanup();
                        }),
                        (this._willUpdate = () => {
                            var e;
                            let t = this.options.enabled ? this.options.getScrollElement() : null;
                            if (this.scrollElement !== t) {
                                if ((this.cleanup(), !t)) return void this.maybeNotify();
                                ((this.scrollElement = t),
                                    this.scrollElement && 'ownerDocument' in this.scrollElement
                                        ? (this.targetWindow = this.scrollElement.ownerDocument.defaultView)
                                        : (this.targetWindow = (null == (e = this.scrollElement) ? void 0 : e.window) ?? null),
                                    this.elementsCache.forEach((e) => {
                                        this.observer.observe(e);
                                    }),
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: void 0, behavior: void 0 }),
                                    this.unsubs.push(
                                        this.options.observeElementRect(this, (e) => {
                                            ((this.scrollRect = e), this.maybeNotify());
                                        }),
                                    ),
                                    this.unsubs.push(
                                        this.options.observeElementOffset(this, (e, t) => {
                                            ((this.scrollAdjustments = 0),
                                                (this.scrollDirection = t ? (this.getScrollOffset() < e ? 'forward' : 'backward') : null),
                                                (this.scrollOffset = e),
                                                (this.isScrolling = t),
                                                this.maybeNotify());
                                        }),
                                    ));
                            }
                        }),
                        (this.getSize = () =>
                            this.options.enabled
                                ? ((this.scrollRect = this.scrollRect ?? this.options.initialRect), this.scrollRect[this.options.horizontal ? 'width' : 'height'])
                                : ((this.scrollRect = null), 0)),
                        (this.getScrollOffset = () =>
                            this.options.enabled
                                ? ((this.scrollOffset =
                                      this.scrollOffset ?? ('function' == typeof this.options.initialOffset ? this.options.initialOffset() : this.options.initialOffset)),
                                  this.scrollOffset)
                                : ((this.scrollOffset = null), 0)),
                        (this.getFurthestMeasurement = (e, t) => {
                            let n = new Map(),
                                s = new Map();
                            for (let r = t - 1; r >= 0; r--) {
                                let t = e[r];
                                if (n.has(t.lane)) continue;
                                let i = s.get(t.lane);
                                if ((null == i || t.end > i.end ? s.set(t.lane, t) : t.end < i.end && n.set(t.lane, !0), n.size === this.options.lanes)) break;
                            }
                            return s.size === this.options.lanes
                                ? Array.from(s.values()).sort((e, t) => (e.end === t.end ? e.index - t.index : e.end - t.end))[0]
                                : void 0;
                        }),
                        (this.getMeasurementOptions = i(
                            () => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled],
                            (e, t, n, s, r) => ((this.pendingMeasuredCacheIndexes = []), { count: e, paddingStart: t, scrollMargin: n, getItemKey: s, enabled: r }),
                            { key: !1 },
                        )),
                        (this.getMeasurements = i(
                            () => [this.getMeasurementOptions(), this.itemSizeCache],
                            ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: s, enabled: r }, i) => {
                                if (!r) return ((this.measurementsCache = []), this.itemSizeCache.clear(), []);
                                0 === this.measurementsCache.length &&
                                    ((this.measurementsCache = this.options.initialMeasurementsCache),
                                    this.measurementsCache.forEach((e) => {
                                        this.itemSizeCache.set(e.key, e.size);
                                    }));
                                let o = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
                                this.pendingMeasuredCacheIndexes = [];
                                let l = this.measurementsCache.slice(0, o);
                                for (let r = o; r < e; r++) {
                                    let e = s(r),
                                        o = 1 === this.options.lanes ? l[r - 1] : this.getFurthestMeasurement(l, r),
                                        a = o ? o.end + this.options.gap : t + n,
                                        c = i.get(e),
                                        u = 'number' == typeof c ? c : this.options.estimateSize(r),
                                        d = a + u,
                                        h = o ? o.lane : r % this.options.lanes;
                                    l[r] = { index: r, start: a, size: u, end: d, key: e, lane: h };
                                }
                                return ((this.measurementsCache = l), l);
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.calculateRange = i(
                            () => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes],
                            (e, t, n, s) =>
                                (this.range =
                                    e.length > 0 && t > 0
                                        ? (function ({ measurements: e, outerSize: t, scrollOffset: n, lanes: s }) {
                                              let r = e.length - 1,
                                                  i = E(0, r, (t) => e[t].start, n),
                                                  o = i;
                                              if (1 === s) for (; o < r && e[o].end < n + t;) o++;
                                              else if (s > 1) {
                                                  let l = Array(s).fill(0);
                                                  for (; o < r && l.some((e) => e < n + t);) {
                                                      let t = e[o];
                                                      ((l[t.lane] = t.end), o++);
                                                  }
                                                  let a = Array(s).fill(n + t);
                                                  for (; i > 0 && a.some((e) => e >= n);) {
                                                      let t = e[i];
                                                      ((a[t.lane] = t.start), i--);
                                                  }
                                                  ((i = Math.max(0, i - (i % s))), (o = Math.min(r, o + (s - 1 - (o % s)))));
                                              }
                                              return { startIndex: i, endIndex: o };
                                          })({ measurements: e, outerSize: t, scrollOffset: n, lanes: s })
                                        : null),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualIndexes = i(
                            () => {
                                let e = null,
                                    t = null,
                                    n = this.calculateRange();
                                return (
                                    n && ((e = n.startIndex), (t = n.endIndex)),
                                    this.maybeNotify.updateDeps([this.isScrolling, e, t]),
                                    [this.options.rangeExtractor, this.options.overscan, this.options.count, e, t]
                                );
                            },
                            (e, t, n, s, r) => (null === s || null === r ? [] : e({ startIndex: s, endIndex: r, overscan: t, count: n })),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.indexFromElement = (e) => {
                            let t = this.options.indexAttribute,
                                n = e.getAttribute(t);
                            return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
                        }),
                        (this._measureElement = (e, t) => {
                            let n = this.indexFromElement(e),
                                s = this.measurementsCache[n];
                            if (!s) return;
                            let r = s.key,
                                i = this.elementsCache.get(r);
                            (i !== e && (i && this.observer.unobserve(i), this.observer.observe(e), this.elementsCache.set(r, e)),
                                e.isConnected && this.resizeItem(n, this.options.measureElement(e, t, this)));
                        }),
                        (this.resizeItem = (e, t) => {
                            let n = this.measurementsCache[e];
                            if (!n) return;
                            let s = t - (this.itemSizeCache.get(n.key) ?? n.size);
                            0 !== s &&
                                ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange
                                    ? this.shouldAdjustScrollPositionOnItemSizeChange(n, s, this)
                                    : n.start < this.getScrollOffset() + this.scrollAdjustments) &&
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: (this.scrollAdjustments += s), behavior: void 0 }),
                                this.pendingMeasuredCacheIndexes.push(n.index),
                                (this.itemSizeCache = new Map(this.itemSizeCache.set(n.key, t))),
                                this.notify(!1));
                        }),
                        (this.measureElement = (e) => {
                            if (!e)
                                return void this.elementsCache.forEach((e, t) => {
                                    e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
                                });
                            this._measureElement(e, void 0);
                        }),
                        (this.getVirtualItems = i(
                            () => [this.getVirtualIndexes(), this.getMeasurements()],
                            (e, t) => {
                                let n = [];
                                for (let s = 0, r = e.length; s < r; s++) {
                                    let r = t[e[s]];
                                    n.push(r);
                                }
                                return n;
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualItemForOffset = (e) => {
                            let t = this.getMeasurements();
                            if (0 !== t.length) return o(t[E(0, t.length - 1, (e) => o(t[e]).start, e)]);
                        }),
                        (this.getOffsetForAlignment = (e, t, n = 0) => {
                            let s = this.getSize(),
                                r = this.getScrollOffset();
                            ('auto' === t && (t = e >= r + s ? 'end' : 'start'), 'center' === t ? (e += (n - s) / 2) : 'end' === t && (e -= s));
                            let i = this.options.horizontal ? 'scrollWidth' : 'scrollHeight';
                            return Math.max(
                                Math.min(
                                    (this.scrollElement
                                        ? 'document' in this.scrollElement
                                            ? this.scrollElement.document.documentElement[i]
                                            : this.scrollElement[i]
                                        : 0) - s,
                                    e,
                                ),
                                0,
                            );
                        }),
                        (this.getOffsetForIndex = (e, t = 'auto') => {
                            e = Math.max(0, Math.min(e, this.options.count - 1));
                            let n = this.measurementsCache[e];
                            if (!n) return;
                            let s = this.getSize(),
                                r = this.getScrollOffset();
                            if ('auto' === t)
                                if (n.end >= r + s - this.options.scrollPaddingEnd) t = 'end';
                                else {
                                    if (!(n.start <= r + this.options.scrollPaddingStart)) return [r, t];
                                    t = 'start';
                                }
                            let i = 'end' === t ? n.end + this.options.scrollPaddingEnd : n.start - this.options.scrollPaddingStart;
                            return [this.getOffsetForAlignment(i, t, n.size), t];
                        }),
                        (this.isDynamicMode = () => this.elementsCache.size > 0),
                        (this.cancelScrollToIndex = () => {
                            null !== this.scrollToIndexTimeoutId &&
                                this.targetWindow &&
                                (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), (this.scrollToIndexTimeoutId = null));
                        }),
                        (this.scrollToOffset = (e, { align: t = 'start', behavior: n } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === n && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getOffsetForAlignment(e, t), { adjustments: void 0, behavior: n }));
                        }),
                        (this.scrollToIndex = (e, { align: t = 'auto', behavior: n } = {}) => {
                            ((e = Math.max(0, Math.min(e, this.options.count - 1))),
                                this.cancelScrollToIndex(),
                                'smooth' === n && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'));
                            let s = this.getOffsetForIndex(e, t);
                            if (!s) return;
                            let [r, i] = s;
                            (this._scrollToOffset(r, { adjustments: void 0, behavior: n }),
                                'smooth' !== n &&
                                    this.isDynamicMode() &&
                                    this.targetWindow &&
                                    (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
                                        if (((this.scrollToIndexTimeoutId = null), this.elementsCache.has(this.options.getItemKey(e)))) {
                                            let [t] = o(this.getOffsetForIndex(e, i));
                                            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, { align: i, behavior: n });
                                        } else this.scrollToIndex(e, { align: i, behavior: n });
                                    })));
                        }),
                        (this.scrollBy = (e, { behavior: t } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === t && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getScrollOffset() + e, { adjustments: void 0, behavior: t }));
                        }),
                        (this.getTotalSize = () => {
                            var e;
                            let t,
                                n = this.getMeasurements();
                            if (0 === n.length) t = this.options.paddingStart;
                            else if (1 === this.options.lanes) t = (null == (e = n[n.length - 1]) ? void 0 : e.end) ?? 0;
                            else {
                                let e = Array(this.options.lanes).fill(null),
                                    s = n.length - 1;
                                for (; s > 0 && e.some((e) => null === e);) {
                                    let t = n[s];
                                    (null === e[t.lane] && (e[t.lane] = t.end), s--);
                                }
                                t = Math.max(...e.filter((e) => null !== e));
                            }
                            return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
                        }),
                        (this._scrollToOffset = (e, { adjustments: t, behavior: n }) => {
                            this.options.scrollToFn(e, { behavior: n, adjustments: t }, this);
                        }),
                        (this.measure = () => {
                            ((this.itemSizeCache = new Map()), this.notify(!1));
                        }),
                        this.setOptions(e));
                }
            }
            let E = (e, t, n, s) => {
                    for (; e <= t;) {
                        let r = ((e + t) / 2) | 0,
                            i = n(r);
                        if (i < s) e = r + 1;
                        else {
                            if (!(i > s)) return r;
                            t = r - 1;
                        }
                    }
                    return e > 0 ? e - 1 : 0;
                },
                y = 'undefined' != typeof document ? s.useLayoutEffect : s.useEffect;
            function S(e) {
                let t = s.useReducer(() => ({}), {})[1],
                    n = {
                        ...e,
                        onChange: (n, s) => {
                            var i;
                            (s ? (0, r.flushSync)(t) : t(), null == (i = e.onChange) || i.call(e, n, s));
                        },
                    },
                    [i] = s.useState(() => new b(n));
                return (i.setOptions(n), y(() => i._didMount(), []), y(() => i._willUpdate()), i);
            }
            function x(e) {
                return S({ observeElementRect: u, observeElementOffset: m, scrollToFn: v, ...e });
            }
            function O(e) {
                return S({
                    getScrollElement: () => ('undefined' != typeof document ? window : null),
                    observeElementRect: h,
                    observeElementOffset: f,
                    scrollToFn: _,
                    initialOffset: () => ('undefined' != typeof document ? window.scrollY : 0),
                    ...e,
                });
            }
        },
        57276: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => u });
            var s = n(3176),
                r = n(1812),
                i = n(50273),
                o = Object.prototype,
                l = Function.prototype.toString,
                a = o.hasOwnProperty,
                c = l.call(Object);
            let u = function (e) {
                if (!(0, i.A)(e) || '[object Object]' != (0, s.A)(e)) return !1;
                var t = (0, r.A)(e);
                if (null === t) return !0;
                var n = a.call(t, 'constructor') && t.constructor;
                return 'function' == typeof n && n instanceof n && l.call(n) == c;
            };
        },
        64862: (e, t, n) => {
            'use strict';
            n.d(t, { C: () => g });
            var s = n(12540),
                r = n(70767),
                i = n(25005),
                o = n(88793),
                l = n(5332),
                a = n(53548),
                c = n(88800),
                u = n(61013),
                d = {
                    root: '_root_1wrrm_1',
                    scrollbar: '_scrollbar_1wrrm_20',
                    container: '_container_1wrrm_26',
                    container_scrollbarDragging: '_container_scrollbarDragging_1wrrm_31',
                },
                h = { thumb: '_thumb_7m6qv_1', root_visible: '_root_visible_7m6qv_13', root_dragging: '_root_dragging_7m6qv_13', root: '_root_7m6qv_13' },
                p = {
                    THUMB_SIZE: '--scrollbar-overlay-thumb-size',
                    THUMB_OFFSET: '--scrollbar-overlay-thumb-offset',
                    THUMB_MIN_SIZE: '--scrollbar-overlay-thumb-min-size',
                },
                m = (e) => {
                    let { className: t, relativeScrollState: n, isVisible: r = !0, onMove: o, onWheel: l, onDragStart: u, onDragEnd: d } = e,
                        m = (0, a.useRef)(null),
                        f = (0, a.useRef)(0),
                        g = (0, a.useRef)(0),
                        [_, v] = (0, a.useState)(0),
                        [b, E] = (0, a.useState)(0),
                        { state: y, toggleTrue: S, toggleFalse: x } = (0, i.e)(!1),
                        { scrollValue: O, clientAndScrollRatio: w } = n,
                        C = (0, a.useCallback)(() => {
                            if (!m.current) return 0;
                            let e = m.current.clientHeight * w,
                                t = Number.parseInt(getComputedStyle(m.current).getPropertyValue(p.THUMB_MIN_SIZE), 10);
                            return e < t ? t : e;
                        }, [w]),
                        I = (0, a.useCallback)(() => (m.current ? (m.current.clientHeight - _) * O : 0), [_, O]),
                        T = (0, a.useCallback)(
                            (e) => {
                                if (!m.current || 'number' != typeof f.current) return 0;
                                let t = (f.current + e.clientY - g.current) / (m.current.clientHeight - C());
                                return t < 0 ? 0 : t > 1 ? 1 : t;
                            },
                            [C],
                        );
                    ((0, a.useEffect)(() => {
                        m.current && v(C());
                    }, [C, v]),
                        (0, a.useEffect)(() => {
                            m.current && E(I());
                        }, [I, E]),
                        ((e, t) => {
                            let { onStart: n, onDrag: s, onEnd: r } = t,
                                i = (0, a.useCallback)(
                                    (e) => {
                                        (document.removeEventListener('mousemove', s), document.removeEventListener('mouseup', i), null == r || r(e));
                                    },
                                    [s, r],
                                ),
                                o = (0, a.useCallback)(
                                    (e) => {
                                        (document.addEventListener('mousemove', s), document.addEventListener('mouseup', i), null == n || n(e));
                                    },
                                    [n, s, i],
                                );
                            (0, a.useEffect)(() => {
                                let t = e.current;
                                if (t)
                                    return (
                                        t.addEventListener('mousedown', o),
                                        () => {
                                            t.removeEventListener('mousedown', o);
                                        }
                                    );
                            }, [e, o]);
                        })(m, {
                            onStart: (0, a.useCallback)(
                                (e) => {
                                    (null == u || u(), (f.current = I()), (g.current = e.clientY), S());
                                },
                                [u, I, S],
                            ),
                            onDrag: (0, a.useCallback)(
                                (e) => {
                                    (e.preventDefault(), o(T(e)));
                                },
                                [T, o],
                            ),
                            onEnd: (0, a.useCallback)(() => {
                                (null == d || d(), x());
                            }, [d, x]),
                        }),
                        ((e, t) => {
                            (0, a.useEffect)(() => {
                                let n = e.current;
                                return (null == n || n.addEventListener('wheel', t), () => (null == n ? void 0 : n.removeEventListener('wheel', t)));
                            }, [e, t]);
                        })(m, l));
                    let j = { [p.THUMB_SIZE]: ''.concat(_, 'px'), [p.THUMB_OFFSET]: ''.concat(b, 'px') };
                    return (0, c.jsx)('div', {
                        className: (0, s.t)(h.root, { [h.root_visible]: r, [h.root_dragging]: y }, t),
                        style: j,
                        ref: m,
                        children: (0, c.jsx)('div', { className: h.thumb }),
                    });
                },
                f = (e) => {
                    let { children: t, className: n, forwardRef: h, scrollableContainerRef: p, containerClassName: f, scrollContentClassName: g, ..._ } = e,
                        { state: v, toggleTrue: b, toggleFalse: E } = (0, i.e)(!1),
                        y = (0, r.y)(p, null),
                        S = (0, a.useRef)(null),
                        {
                            relativeScrollState: x,
                            scrollToRelative: O,
                            handleWheelEvent: w,
                            isScrolling: C,
                        } = ((e) => {
                            let { containerRef: t, contentRef: n } = e,
                                [s, r] = (0, a.useState)({ scrollValue: 0, clientAndScrollRatio: 1 }),
                                i = (0, a.useCallback)(() => {
                                    let e = t.current;
                                    if (!e) return;
                                    let n = ((e) => e.scrollTop / (e.scrollHeight - e.clientHeight || 1))(e),
                                        s = ((e) => e.clientHeight / e.scrollHeight)(e);
                                    r((e) => (n === e.scrollValue && s === e.clientAndScrollRatio ? e : { scrollValue: n, clientAndScrollRatio: s }));
                                }, [t, r]),
                                c = (0, a.useMemo)(() => (0, u.A)(i, 100), [i]),
                                d = (0, a.useCallback)(
                                    (e) => {
                                        let n = t.current;
                                        if (!n) return;
                                        let s = ((e, t) => (e.scrollHeight - e.clientHeight) * t)(n, e);
                                        n.scrollTo({ top: s, behavior: 'instant' });
                                    },
                                    [t],
                                ),
                                h = (0, a.useCallback)(
                                    (e) => {
                                        var n;
                                        (e.preventDefault(), null == (n = t.current) || n.scrollBy({ top: e.deltaY, behavior: 'instant' }));
                                    },
                                    [t],
                                );
                            return (
                                (0, o.s)(c, t),
                                (0, o.s)(c, n),
                                {
                                    relativeScrollState: s,
                                    scrollToRelative: d,
                                    handleWheelEvent: h,
                                    isScrolling: (0, l.L)({ onScroll: i, elementRef: t, listenIsScrolling: !0 }),
                                }
                            );
                        })({ containerRef: y, contentRef: S });
                    return (0, c.jsxs)('div', {
                        className: (0, s.t)(d.root, n),
                        ref: h,
                        ..._,
                        children: [
                            (0, c.jsx)('div', {
                                className: (0, s.t)(d.container, { [d.container_scrollbarDragging]: v }, f),
                                ref: y,
                                children: (0, c.jsx)('div', { ref: S, className: g, children: t }),
                            }),
                            (0, c.jsx)(m, { className: d.scrollbar, relativeScrollState: x, isVisible: C, onMove: O, onWheel: w, onDragStart: b, onDragEnd: E }),
                        ],
                    });
                },
                g = (0, a.forwardRef)((e, t) => (0, c.jsx)(f, { forwardRef: t, ...e }));
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function n(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function s(e) {
                var s = [];
                return (function e(r) {
                    if (null === r || 'object' != typeof r) return r;
                    if (-1 !== s.indexOf(r)) return '[Circular]';
                    if ((s.push(r), 'function' == typeof r.toJSON))
                        try {
                            var i = e(r.toJSON());
                            return (s.pop(), i);
                        } catch (e) {
                            return n(e);
                        }
                    if (Array.isArray(r)) {
                        var o = r.map(e);
                        return (s.pop(), o);
                    }
                    var l = Object.keys(r).reduce(function (s, i) {
                        return (
                            (s[i] = e(
                                (function (e, s) {
                                    if (t.call(e, s))
                                        try {
                                            return e[s];
                                        } catch (e) {
                                            return n(e);
                                        }
                                    return e[s];
                                })(r, i),
                            )),
                            s
                        );
                    }, {});
                    return (s.pop(), l);
                })(e);
            }
            ((e.exports = function (e, t, n) {
                return JSON.stringify(s(e), t, n);
            }),
                (e.exports.ensureProperties = s));
        },
        71142: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => h, h: () => p });
            var s = n(12540),
                r = n(24767),
                i = n(12737),
                o = n(37322),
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
                u = {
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
                d = (e) => {
                    let {
                        forwardRef: t,
                        view: n,
                        className: o,
                        textPosition: l = 'left',
                        contentLinesCount: c = 2,
                        title: d,
                        description: h,
                        explicitMarkComponent: p,
                        chart: m,
                        children: f,
                        srTitle: g,
                        wrapperClassName: _,
                        ...v
                    } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, s.t)(u.root, o),
                        ref: t,
                        ...v,
                        children: [
                            (0, a.jsx)(i.t, { children: null != g ? g : d }),
                            (0, a.jsx)('div', { className: u.viewContainer, children: n }),
                            (0, a.jsxs)('div', {
                                className: (0, s.t)(u.wrapper, _),
                                children: [
                                    m,
                                    (0, a.jsxs)('div', {
                                        className: (0, s.t)(u.content, u['content_'.concat(l)], u['content_linesCount_'.concat(c)]),
                                        children: [
                                            d &&
                                                (0, a.jsxs)('div', {
                                                    className: u.titleContainer,
                                                    children: [
                                                        (0, a.jsx)(r.t, {
                                                            className: u.title,
                                                            variant: 'div',
                                                            type: 'entity',
                                                            size: 's',
                                                            weight: 'medium',
                                                            lineClamp: 2,
                                                            children: d,
                                                        }),
                                                        p,
                                                    ],
                                                }),
                                            h,
                                            f,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                h = (0, l.forwardRef)((e, t) => (0, a.jsx)(d, { forwardRef: t, ...e })),
                p = (e) => {
                    let {
                            className: t,
                            playControl: n,
                            likeControl: r,
                            menuControl: i,
                            pinControl: l,
                            trailerControl: u,
                            isVisible: d,
                            radius: h = 'default',
                            bottomContainerClassName: p,
                            labelText: m,
                        } = e,
                        f = u || n,
                        g = i || r;
                    return (0, a.jsxs)('div', {
                        className: (0, s.t)(c.root, c.controls, { [c.controls_visible]: d }, c['controls_radius_'.concat(h)], t),
                        children: [
                            (0, a.jsx)('div', { className: c.top, children: l }),
                            (0, a.jsxs)('div', {
                                className: (0, s.t)(c.bottom, p),
                                children: [
                                    f && (0, a.jsxs)('div', { className: c.bottom_left, children: [u, n] }),
                                    g && (0, a.jsxs)('div', { className: c.bottom_right, children: [i, r] }),
                                ],
                            }),
                            !!m && (0, a.jsx)(o.t, { className: c.label, children: m }),
                        ],
                    });
                };
        },
        74304: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => u });
            var s = n(53548),
                r = n(86722),
                i = n(32395),
                o = n(63930),
                l = n(68573),
                a = n(6244),
                c = n(98504);
            let u = () => {
                let e = (0, s.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, s.useContext)(a.F) ?? c.Ve,
                    u = (0, s.useContext)(i.S),
                    d = (0, s.useContext)(r.p),
                    h = (0, s.useContext)(o.l),
                    p = (0, s.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: h?.scope ?? null, screen: t, tab: n } : null), [d, u, h, t, n]);
                return (0, s.useMemo)(() => (d && p ? { block: d, object: h, snapshot: p } : null), [d, h, p]);
            };
        },
        78126: (e, t, n) => {
            'use strict';
            n.d(t, { u: () => h });
            var s = n(53548),
                r = n(97342),
                i = n(58779),
                o = n(21450),
                l = n(98504),
                a = n(68573),
                c = n(64179),
                u = n(21646),
                d = n(61647);
            let h = (0, i.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(o.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: i } = (0, u.j)(),
                    h = (0, s.useContext)(a.k)?.session,
                    { current: p } = (0, s.useRef)(Symbol()),
                    m = !!n,
                    f = (s) => {
                        if (!e || !h || !n?.pageId || void 0 === t || !m) return !1;
                        let o = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(i ?? l.Ve),
                        };
                        return (s ? h.open(p, () => (0, r.Fn)(e, o)) : h.close(p, () => (0, r.PO)(e, o)), !0);
                    },
                    [g, _] = (0, s.useState)(() => ({ session: h, send: f, opened: !1 })),
                    v = g;
                (g.session !== h && _((v = { session: h, send: f, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        m && void 0 !== t && (v.send = f);
                    }, [v, t, m, f]));
                let b = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, s.useEffect)(
                    () => (
                        b(v, !0),
                        () => {
                            (v.opened && b(v, !1), v.session?.release(p));
                        }
                    ),
                    [p, v, b],
                ),
                    (0, s.useEffect)(() => {
                        b(v, !0);
                    }, [v, t, m, b]));
            });
        },
        84807: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => a });
            var s = n(53548),
                r = n(58779),
                i = n(51360),
                o = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: r = !0, onVisibilityChange: a, threshold: c = 0.8 } = e,
                    u = (0, i.N)(),
                    d = (0, o.w)(),
                    h = d?.object,
                    p = d?.block.claimLoadedSession,
                    m = !!d,
                    f = (0, l.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? u.createBlockReporter(d.snapshot) : null)),
                    g = (0, s.useRef)(t),
                    _ = (0, s.useRef)(a),
                    [v, b] = (0, s.useState)(null),
                    E = (0, l.c)((e) => b(e));
                ((g.current = t), (_.current = a));
                let y = !!t;
                return (
                    (0, s.useEffect)(() => {
                        if (!r || !v || !h || 'string' != typeof h.scope.objectId || !p || !m || (!y && !v.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            s = null,
                            i = null,
                            o = () => {
                                i && (clearTimeout(i), (i = null));
                                let e = t?.hide();
                                (h.activeViewSession === t && (h.activeViewSession = null), (t = null), e && (s?.hidden({ viewUuid: e }), _.current?.(!1)), (s = null));
                            },
                            l = (
                                g.current ??
                                ((e, t, n) => {
                                    let s = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!s) throw Error('IntersectionObserver is not available');
                                    return new s(e, t);
                                })
                            )(
                                (r) => {
                                    e ||
                                        r.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void o();
                                            i ||
                                                t?.isVisible ||
                                                (i = setTimeout(() => {
                                                    i = null;
                                                    let e = f(h, p);
                                                    if (!e) return;
                                                    ((t ??= p() ?? h.viewSession), (h.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((s = e), e.showed({ viewUuid: n }), _.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                v,
                            );
                        return (
                            l.observe(v),
                            () => {
                                ((e = !0), o(), l.unobserve(v), l.disconnect());
                            }
                        );
                    }, [v, p, h, n, r, y, c, m, f]),
                    E
                );
            });
        },
        87588: (e, t) => {
            t.f = Object.freeze({ xxxxs: 320, xxxs: 480, xxs: 768, xs: 960, s: 1060, m: 1280, l: 1366, xl: 1920, xxl: 2560, xxxl: 3840, tablet: 1024 });
        },
        88542: (e, t, n) => {
            'use strict';
            n.d(t, { d: () => r });
            var s = n(53548),
                r = () => {
                    let [e, t] = (0, s.useState)(null);
                    return [
                        e,
                        (0, s.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        88793: (e, t, n) => {
            'use strict';
            n.d(t, { s: () => i });
            var s = n(87373),
                r = n(53548),
                i = (e, t) => {
                    (0, r.useEffect)(() => {
                        let n = (0, s.r)(t);
                        if (null === n) return;
                        let r = n ?? document.documentElement,
                            i = new ResizeObserver(e);
                        return (i.observe(r), () => i.disconnect());
                    }, [t, e]);
                };
        },
        89916: (e, t, n) => {
            'use strict';
            n.d(t, { GX: () => i.G, X1: () => s.X, m5: () => r.m });
            var s = n(46606),
                r = n(91136),
                i = n(19840);
            n(17017);
        },
        91136: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => r });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: r = {}, ...i } = t,
                        o = e || 'Internal error';
                    (super(o, i), (this.message = o), (this.code = n), (this.data = r), (this.stack = Error(o).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
            class r extends s {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...n } = {}) {
                    (super(e, { code: t, ...n }), Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        95958: (e, t, n) => {
            'use strict';
            n.d(t, { J9: () => l, NU: () => i, R8: () => u, U_: () => r, VT: () => o, Vj: () => d, n4: () => c, uU: () => s, z9: () => a });
            var s = 'http.method',
                r = 'http.url',
                i = 'http.url.query',
                o = 'http.request.headers',
                l = 'http.response.headers',
                a = 'http.status_code',
                c = 'http.response.duration',
                u = 'exception.message',
                d = 'exception.code';
        },
        98331: (e, t, n) => {
            'use strict';
            function s({ component: e, status: t, method: n, path: s, host: r }) {
                let i = r ? `${r} ` : '';
                return `[${e}] Request ${t} ${n} ${i}${s}`;
            }
            n.d(t, { n: () => s });
        },
    },
]);

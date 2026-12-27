(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [658, 3387, 7860],
    {
        662: (e, t, n) => {
            'use strict';
            n.d(t, { BL: () => d, Gv: () => u, L5: () => c });
            var r = n(53548),
                o = typeof window > 'u',
                s = !o,
                { innerWidth: i = 0, innerHeight: l = 0 } = o ? {} : window,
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
                let [{ freezeOnceVisible: d, preflightCheck: p, ...f }, h = !1] = 'boolean' == typeof t || void 0 === t ? [a, t] : [{ ...a, ...t }, n],
                    [m, b] = (0, r.useState)({}),
                    g = (0, r.useRef)(new Set()),
                    v = (0, r.useMemo)(
                        () =>
                            h || o
                                ? null
                                : u((e) => {
                                      let t = c(e.target);
                                      if (t && v) {
                                          if (g.current.has(t)) return;
                                          (b((n) => ({ ...n, [t]: { isIntersecting: e.isIntersecting } })),
                                              d && e.isIntersecting && (g.current.add(t), v.unobserve(e.target)));
                                      }
                                  }, f),
                        [h],
                    );
                return (
                    s &&
                        (0, r.useLayoutEffect)(
                            () => (
                                v &&
                                    !h &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                p &&
                                                (t = (function (e) {
                                                    let { top: t, right: n, bottom: r, left: o } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= l) || (r >= 0 && r <= l)) && ((o >= 0 && o <= i) || (n >= 0 && n <= i));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                b((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || v.observe(e.current);
                                        }
                                    }),
                                () => {
                                    v && v.disconnect();
                                }
                            ),
                            [h, v, e.length],
                        ),
                    m
                );
            }
        },
        1952: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => i });
            var r = n(12540),
                o = n(88800),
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
                let { isActive: t, className: n, radius: i = 'm', width: l, height: a, children: c, ...u } = e,
                    d = {};
                return (
                    void 0 !== l && (d.width = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    void 0 !== a && (d.height = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    (0, o.jsx)('div', {
                        className: (0, r.t)(s.root, s['root_radius_'.concat(i)], { [s.root_active]: t }, n),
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
            var r, o;
            (n.d(t, { n: () => o, o: () => r }),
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
                })(o || (o = {})));
        },
        4182: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { r: () => r }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(r || (r = {})));
        },
        7600: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => a });
            var r = n(53548),
                o = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, o.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        10889: (e, t, n) => {
            'use strict';
            n.d(t, { C: () => s });
            var r = n(25005),
                o = n(53548),
                s = ({ isEnabled: e = !0, onClick: t, shouldStartFromUnscale: n }) => {
                    let { state: s, toggleFalse: i, toggleTrue: l } = (0, r.e)(!1),
                        { state: a, toggleFalse: c, toggleTrue: u } = (0, r.e)(!1),
                        d = (0, o.useCallback)(
                            (r) => {
                                (t?.(r), e && (n ? u() : l()), r.stopPropagation(), r.preventDefault());
                            },
                            [e, t, n, l, u],
                        );
                    return {
                        handleAnimationEnd: (0, o.useCallback)(() => {
                            (i(), c());
                        }, [i, c]),
                        handleClick: d,
                        scaleAnimation: s,
                        unscaleAnimation: a,
                    };
                };
        },
        16992: (e, t, n) => {
            'use strict';
            n.d(t, { $: () => a });
            var r = n(95958),
                o = n(3176),
                s = n(50273),
                i = n(57276);
            let l = function (e) {
                if (!(0, s.A)(e)) return !1;
                var t = (0, o.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, i.A)(e));
            };
            function a(e, t) {
                let n = ((e) => {
                        try {
                            return l(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    o = { [r.R8]: n.message };
                return ('code' in n && ('string' == typeof n.code || 'number' == typeof n.code) && (o[r.Vj] = n.code), [{ name: n.name, message: e, stack: n.stack }, o]);
            }
        },
        17533: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => d });
            var r = n(53548),
                o = n(97342),
                s = n(58779),
                i = n(21450),
                l = n(98504),
                a = n(64179),
                c = n(21646),
                u = n(61647);
            let d = (0, s.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(i.I),
                    { hash: t } = (0, a.g)(),
                    { screen: n, tab: s } = (0, c.j)();
                return (0, u.c)((r) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, o.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(s ?? l.Ve),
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
            n.d(t, { Z: () => f, m: () => m });
            var r = n(12540),
                o = n(24767),
                s = n(53548),
                i = n(98742),
                l = n(88800),
                a = n(87819),
                c = n(85364),
                u = n(12485),
                d = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                p = (e) => {
                    let { className: t, children: n, arrow: i, rootNode: c, forwardRef: u, text: p, ...f } = e;
                    return (0, l.jsx)(a.XF, {
                        root: c,
                        children: (0, l.jsxs)('div', {
                            className: (0, r.t)(d.root, t),
                            ref: u,
                            ...f,
                            children: [
                                (0, s.isValidElement)(i) && i,
                                (0, l.jsx)(o.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: d.text, children: null != n ? n : p }),
                            ],
                        }),
                    });
                },
                f = (0, s.forwardRef)((e, t) => (0, l.jsx)(p, { forwardRef: t, ...e })),
                h = { delay: { open: 200, close: 0 } },
                m = (e) => {
                    let { enableAriaDescribedby: t = !1, text: n, children: r, referenceRef: o, ...d } = e,
                        [p, m] = Array.isArray(r) ? r : [r],
                        b = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: n = 'top',
                                    open: r,
                                    onOpenChange: o,
                                    isHoverEnabled: i = !0,
                                    isFocusEnabled: d = !0,
                                    offsetOptions: p,
                                    flipOptions: f = {},
                                    shiftOptions: m = {},
                                    hoverSettings: b = h,
                                    enabled: g = !0,
                                    arrowProps: v,
                                } = e,
                                [_, k] = (0, s.useState)(t),
                                S = (0, s.useRef)(null),
                                y = null != r ? r : _,
                                j = null != o ? o : k,
                                w = (0, a.we)({
                                    placement: n,
                                    open: y,
                                    onOpenChange: j,
                                    whileElementsMounted: c.ll,
                                    middleware: [(0, u.cY)(p), (0, u.UU)({ crossAxis: n.includes('-'), ...f }), (0, u.BN)(m), (0, u.UE)({ element: S }), (0, u.jD)()],
                                }),
                                x = w.context,
                                O = (0, a.Mk)(x, { move: !1, enabled: i && g, ...b }),
                                I = (0, a.iQ)(x, { enabled: d && g }),
                                P = (0, a.s9)(x),
                                E = (0, a.It)(x, { role: 'tooltip' }),
                                C = (0, a.bv)([O, I, P, E]),
                                A = (0, s.useMemo)(() => {
                                    if (v) return (0, l.jsx)(a.ie, { ref: S, context: w.context, ...v });
                                }, [v, w.context]);
                            return (0, s.useMemo)(() => {
                                var e;
                                return { open: y, setOpen: j, arrow: A, referenceHidden: null == (e = w.middlewareData.hide) ? void 0 : e.referenceHidden, ...C, ...w };
                            }, [y, j, A, C, w]);
                        })(d),
                        g = (0, s.useId)(),
                        v = (0, s.useId)(),
                        _ = (0, s.useId)(),
                        k = (0, a.SV)([b.refs.setReference, o]);
                    return (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, s.cloneElement)(p, { ref: k, ...(t ? { 'aria-describedby': g } : {}), ...b.getReferenceProps(), ...(0, i.OZ)(d), key: v }),
                            b.context.open
                                ? (0, s.cloneElement)(null != m ? m : (0, l.jsx)(f, {}), {
                                      ref: b.refs.setFloating,
                                      style: { ...b.floatingStyles, visibility: b.referenceHidden ? 'hidden' : 'visible' },
                                      text: n,
                                      arrow: b.arrow,
                                      ...(t ? { id: g } : {}),
                                      ...b.getFloatingProps(),
                                      key: _,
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
                o = n(53548),
                s = n(58779),
                i = n(68573),
                l = n(86722),
                a = n(51360);
            let c = (e, t, n) => {
                    let r = e.createBlockViewSession(),
                        o = !1;
                    return { claimLoadedSession: () => (o ? null : ((o = !0), r)), client: e, identity: t, loadedSession: r, screenSession: n };
                },
                u = (0, s.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: s, blockType: u, children: d, objectsCount: p }) => {
                        let f = (0, a.N)(),
                            h = (0, o.useContext)(i.k)?.session,
                            m = [e, u, n, s].join(':'),
                            [b, g] = (0, o.useState)(() => c(f, m, h));
                        (b.client !== f || b.identity !== m || b.screenSession !== h) && g(c(f, m, h));
                        let v = (0, o.useMemo)(
                            () => ({
                                claimLoadedSession: b.claimLoadedSession,
                                loadedSession: b.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: s, blockType: u, objectsCount: p },
                            }),
                            [e, t, n, s, u, p, b.claimLoadedSession, b.loadedSession],
                        );
                        return (0, r.jsx)(l.p, { value: v, children: d });
                    },
                );
        },
        37848: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => f });
            var r = n(88800),
                o = n(53548),
                s = n(68573),
                i = n(58779),
                l = n(51360),
                a = n(80822),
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
            let f = (0, i.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let i = (0, l.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [f, h] = (0, o.useState)(() => {
                            let e = new p(i.createScreenSession().screenViewUuid, i);
                            return { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: r }) => {
                            let { hash: s } = (0, u.g)(),
                                i = (0, o.useRef)(void 0);
                            (0, o.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === i.current) {
                                    let { href: e, search: t } = window.location;
                                    i.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let o = i.current;
                                o &&
                                    n &&
                                    s &&
                                    ((i.current = null),
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: r,
                                        hash: s,
                                        deepLink: o,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, n, r]);
                        })({ client: i, enabled: t, isScreenReady: d, to: n.pageId }),
                        f.client !== i || f.input.pageId !== n.pageId || f.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new p(i.createScreenSession().screenViewUuid, i),
                            o = { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, t) : null, session: t };
                        return (h(o), (0, r.jsx)(s.k, { value: o, children: e }));
                    }
                    if (
                        f.isReady !== d ||
                        f.input.mainObjectType !== n.mainObjectType ||
                        f.input.mainObjectId !== n.mainObjectId ||
                        f.input.displayReasonId !== n.displayReasonId ||
                        f.input.pageIdForFrom !== n.pageIdForFrom ||
                        f.input.pagePlacement !== n.pagePlacement ||
                        f.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...f, input: n, isReady: d, scope: d ? i.createScreenScope(n, f.session) : null };
                        return (h(t), (0, r.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(s.k, { value: f, children: e });
                },
            );
        },
        46640: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => a });
            var r = n(53548),
                o = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, o.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object && n && n.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        52104: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => a });
            var r = n(53548),
                o = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, o.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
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
                return (function e(o) {
                    if (null === o || 'object' != typeof o) return o;
                    if (-1 !== r.indexOf(o)) return '[Circular]';
                    if ((r.push(o), 'function' == typeof o.toJSON))
                        try {
                            var s = e(o.toJSON());
                            return (r.pop(), s);
                        } catch (e) {
                            return n(e);
                        }
                    if (Array.isArray(o)) {
                        var i = o.map(e);
                        return (r.pop(), i);
                    }
                    var l = Object.keys(o).reduce(function (r, s) {
                        return (
                            (r[s] = e(
                                (function (e, r) {
                                    if (t.call(e, r))
                                        try {
                                            return e[r];
                                        } catch (e) {
                                            return n(e);
                                        }
                                    return e[r];
                                })(o, s),
                            )),
                            r
                        );
                    }, {});
                    return (r.pop(), l);
                })(e);
            }
            ((e.exports = function (e, t, n) {
                return JSON.stringify(r(e), t, n);
            }),
                (e.exports.ensureProperties = r));
        },
        72113: (e, t, n) => {
            'use strict';
            n.d(t, { N: () => u });
            var r = n(12540),
                o = n(70767),
                s = n(5332),
                i = n(53548),
                l = n(88800),
                a = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: n, containerClassName: i, children: c, ...u } = e,
                        d = (0, o.y)(t, null),
                        p = (0, s.L)({ listenIsScrolling: !0, elementRef: d });
                    return (0, l.jsx)('div', {
                        className: (0, r.t)(a.root, { [a.root_scrolling]: p, [a.root_notScrolling]: !p }, n),
                        ref: d,
                        ...u,
                        children: (0, l.jsx)('div', { className: (0, r.t)(a.container, i), children: c }),
                    });
                },
                u = (0, i.forwardRef)((e, t) => (0, l.jsx)(c, { forwardRef: t, ...e }));
        },
        74304: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => u });
            var r = n(53548),
                o = n(86722),
                s = n(32395),
                i = n(63930),
                l = n(68573),
                a = n(6244),
                c = n(98504);
            let u = () => {
                let e = (0, r.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, r.useContext)(a.F) ?? c.Ve,
                    u = (0, r.useContext)(s.S),
                    d = (0, r.useContext)(o.p),
                    p = (0, r.useContext)(i.l),
                    f = (0, r.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: p?.scope ?? null, screen: t, tab: n } : null), [d, u, p, t, n]);
                return (0, r.useMemo)(() => (d && f ? { block: d, object: p, snapshot: f } : null), [d, p, f]);
            };
        },
        78299: (e, t, n) => {
            'use strict';
            ((t.ZP = function (e, t) {
                let {
                        pageStyle: n = o.PageStyles.Fullscreen,
                        pagePlacement: s = o.PagePlacements.Fullscreen,
                        skeletonId: i = '',
                        mainObjectType: l = o.DomainObjectType.NonApplicable,
                        mainObjectId: a = '',
                        tabId: c = '',
                        tabPos: u = 0,
                        isTabSelectedByDefault: d = !1,
                        entityPosX: p = 1,
                        entityPosY: f = 1,
                        objectsCount: h = 0,
                        displayReasonId: m = '',
                        filterKey: b = '',
                        filterValue: g = '',
                        filterPos: v = 0,
                        loadedViewUuid: _ = '',
                    } = t,
                    k = (0, r.makeMetaParams)(3),
                    S = {
                        ...t,
                        pageStyle: n,
                        pagePlacement: s,
                        skeletonId: i,
                        mainObjectType: l,
                        mainObjectId: a,
                        tabId: c,
                        tabPos: u,
                        isTabSelectedByDefault: d,
                        entityPosX: p,
                        entityPosY: f,
                        objectsCount: h,
                        displayReasonId: m,
                        filterKey: b,
                        filterValue: g,
                        filterPos: v,
                        loadedViewUuid: _,
                        _meta: k,
                    };
                e.trackEvent('LandingBlock.Loaded', S);
            }),
                (t.sy = function (e, t) {
                    let {
                            pageStyle: n = o.PageStyles.Fullscreen,
                            pagePlacement: s = o.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = o.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: h = 1,
                            entityPosY: m = 1,
                            objectsCount: b = 0,
                            displayReasonId: g = '',
                            filterKey: v = '',
                            filterValue: _ = '',
                            filterPos: k = 0,
                            loadedViewUuid: S = '',
                        } = t,
                        y = (0, r.makeMetaParams)(3),
                        j = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: p,
                            isTabSelectedByDefault: f,
                            entityPosX: h,
                            entityPosY: m,
                            objectsCount: b,
                            displayReasonId: g,
                            filterKey: v,
                            filterValue: _,
                            filterPos: k,
                            loadedViewUuid: S,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Showed', j);
                }),
                (t.SB = function (e, t) {
                    let {
                            pageStyle: n = o.PageStyles.Fullscreen,
                            pagePlacement: s = o.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = o.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: h = 1,
                            entityPosY: m = 1,
                            objectsCount: b = 0,
                            displayReasonId: g = '',
                            filterKey: v = '',
                            filterValue: _ = '',
                            filterPos: k = 0,
                            loadedViewUuid: S = '',
                        } = t,
                        y = (0, r.makeMetaParams)(3),
                        j = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: p,
                            isTabSelectedByDefault: f,
                            entityPosX: h,
                            entityPosY: m,
                            objectsCount: b,
                            displayReasonId: g,
                            filterKey: v,
                            filterValue: _,
                            filterPos: k,
                            loadedViewUuid: S,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Hidden', j);
                }),
                (t.QS = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: s = 0,
                            skeletonId: i = '',
                            mainObjectType: l = o.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: p = 1,
                            entityPosY: f = 1,
                            objectsCount: h = 0,
                            displayReasonId: m = '',
                            filterKey: b = '',
                            filterValue: g = '',
                            filterPos: v = 0,
                            deepLink: _ = '',
                        } = t,
                        k = (0, r.makeMetaParams)(1),
                        S = {
                            ...t,
                            objectPosX: n,
                            objectPosY: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: p,
                            entityPosY: f,
                            objectsCount: h,
                            displayReasonId: m,
                            filterKey: b,
                            filterValue: g,
                            filterPos: v,
                            deepLink: _,
                            _meta: k,
                        };
                    e.trackEvent('LandingBlock.Navigated', S);
                }),
                (t.b3 = function (e, t) {
                    let {
                            pageStyle: n = o.PageStyles.Fullscreen,
                            pagePlacement: s = o.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = o.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: h = 1,
                            entityPosY: m = 1,
                            objectsCount: b = 0,
                            displayReasonId: g = '',
                            filterKey: v = '',
                            filterValue: _ = '',
                            filterPos: k = 0,
                            loadedViewUuid: S = '',
                            deepLink: y = '',
                        } = t,
                        j = (0, r.makeMetaParams)(3),
                        w = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: p,
                            isTabSelectedByDefault: f,
                            entityPosX: h,
                            entityPosY: m,
                            objectsCount: b,
                            displayReasonId: g,
                            filterKey: v,
                            filterValue: _,
                            filterPos: k,
                            loadedViewUuid: S,
                            deepLink: y,
                            _meta: j,
                        };
                    e.trackEvent('LandingBlock.Navigated', w);
                }),
                (t.er = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: s = 0,
                            skeletonId: i = '',
                            mainObjectType: l = o.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: p = 1,
                            entityPosY: f = 1,
                            objectsCount: h = 0,
                            displayReasonId: m = '',
                            filterKey: b = '',
                            filterValue: g = '',
                            filterPos: v = 0,
                        } = t,
                        _ = (0, r.makeMetaParams)(1),
                        k = {
                            ...t,
                            objectPosX: n,
                            objectPosY: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: p,
                            entityPosY: f,
                            objectsCount: h,
                            displayReasonId: m,
                            filterKey: b,
                            filterValue: g,
                            filterPos: v,
                            _meta: _,
                        };
                    e.trackEvent('LandingBlock.Started', k);
                }),
                (t.eN = function (e, t) {
                    let {
                            pageStyle: n = o.PageStyles.Fullscreen,
                            pagePlacement: s = o.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = o.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: p = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: h = 1,
                            entityPosY: m = 1,
                            objectsCount: b = 0,
                            displayReasonId: g = '',
                            filterKey: v = '',
                            filterValue: _ = '',
                            filterPos: k = 0,
                            loadedViewUuid: S = '',
                        } = t,
                        y = (0, r.makeMetaParams)(3),
                        j = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: p,
                            isTabSelectedByDefault: f,
                            entityPosX: h,
                            entityPosY: m,
                            objectsCount: b,
                            displayReasonId: g,
                            filterKey: v,
                            filterValue: _,
                            filterPos: k,
                            loadedViewUuid: S,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', j);
                }));
            let r = n(69194),
                o = n(80822);
        },
        84807: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => a });
            var r = n(53548),
                o = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, o.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: o = !0, onVisibilityChange: a, threshold: c = 0.8 } = e,
                    u = (0, s.N)(),
                    d = (0, i.w)(),
                    p = d?.object,
                    f = d?.block.claimLoadedSession,
                    h = !!d,
                    m = (0, l.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? u.createBlockReporter(d.snapshot) : null)),
                    b = (0, r.useRef)(t),
                    g = (0, r.useRef)(a),
                    [v, _] = (0, r.useState)(null),
                    k = (0, l.c)((e) => _(e));
                ((b.current = t), (g.current = a));
                let S = !!t;
                return (
                    (0, r.useEffect)(() => {
                        if (!o || !v || !p || 'string' != typeof p.scope.objectId || !f || !h || (!S && !v.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            r = null,
                            s = null,
                            i = () => {
                                s && (clearTimeout(s), (s = null));
                                let e = t?.hide();
                                (p.activeViewSession === t && (p.activeViewSession = null), (t = null), e && (r?.hidden({ viewUuid: e }), g.current?.(!1)), (r = null));
                            },
                            l = (
                                b.current ??
                                ((e, t, n) => {
                                    let r = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!r) throw Error('IntersectionObserver is not available');
                                    return new r(e, t);
                                })
                            )(
                                (o) => {
                                    e ||
                                        o.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void i();
                                            s ||
                                                t?.isVisible ||
                                                (s = setTimeout(() => {
                                                    s = null;
                                                    let e = m(p, f);
                                                    if (!e) return;
                                                    ((t ??= f() ?? p.viewSession), (p.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((r = e), e.showed({ viewUuid: n }), g.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                v,
                            );
                        return (
                            l.observe(v),
                            () => {
                                ((e = !0), i(), l.unobserve(v), l.disconnect());
                            }
                        );
                    }, [v, f, p, n, o, S, c, h, m]),
                    k
                );
            });
        },
        88542: (e, t, n) => {
            'use strict';
            n.d(t, { d: () => o });
            var r = n(53548),
                o = () => {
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
                o = n(53548),
                s = n(58779),
                i = n(86722),
                l = n(63930),
                a = n(51360);
            let c = (0, s.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: s, objectType: c }) => {
                    let u = (0, a.N)(),
                        d = (0, o.useContext)(i.p)?.loadedSession,
                        p = [c, t, n, s].join(':'),
                        [f, h] = (0, o.useState)(() => ({ client: u, identity: p, blockSession: d, viewSession: u.createBlockViewSession() }));
                    (f.client !== u || f.identity !== p || f.blockSession !== d) &&
                        h({ client: u, identity: p, blockSession: d, viewSession: u.createBlockViewSession() });
                    let m = (0, o.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: s, objectType: c }, viewSession: f.viewSession }),
                        [t, n, s, c, f.viewSession],
                    );
                    return (0, r.jsx)(l.l, { value: m, children: e });
                },
            );
        },
        95958: (e, t, n) => {
            'use strict';
            n.d(t, { J9: () => l, NU: () => s, R8: () => u, U_: () => o, VT: () => i, Vj: () => d, n4: () => c, uU: () => r, z9: () => a });
            var r = 'http.method',
                o = 'http.url',
                s = 'http.url.query',
                i = 'http.request.headers',
                l = 'http.response.headers',
                a = 'http.status_code',
                c = 'http.response.duration',
                u = 'exception.message',
                d = 'exception.code';
        },
        98331: (e, t, n) => {
            'use strict';
            function r({ component: e, status: t, method: n, path: r, host: o }) {
                let s = o ? `${o} ` : '';
                return `[${e}] Request ${t} ${n} ${s}${r}`;
            }
            n.d(t, { n: () => r });
        },
        98708: (e, t, n) => {
            'use strict';
            n.d(t, { s: () => s });
            var r = n(53548),
                o = n(21450);
            let s = () => {
                let e = (0, r.useContext)(o.I);
                return (0, r.useMemo)(() => (e ? { evgenInstance: e } : null), [e]);
            };
        },
    },
]);

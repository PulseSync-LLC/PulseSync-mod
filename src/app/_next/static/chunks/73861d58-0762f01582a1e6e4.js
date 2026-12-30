'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4771],
    {
        87819: (e, t, n) => {
            n.d(t, {
                $X: () => eF,
                $c: () => N,
                C1: () => eA,
                DL: () => eW,
                It: () => ej,
                Mk: () => _,
                P6: () => I,
                R1: () => A,
                SV: () => f,
                XF: () => en,
                bv: () => eS,
                cq: () => P,
                fI: () => j,
                iB: () => eY,
                iQ: () => ex,
                ie: () => C,
                kp: () => eg,
                lY: () => eq,
                ph: () => m,
                rm: () => p,
                s3: () => ea,
                s9: () => eb,
                we: () => eR,
                zR: () => em,
            });
            var r,
                o = n(53548),
                u = n(77710),
                l = n(88800),
                i = n(96583),
                c = n(61357),
                s = n(53405),
                a = n(12485);
            function f(e) {
                let t = o.useRef(void 0),
                    n = o.useCallback((t) => {
                        let n = e.map((e) => {
                            if (null != e) {
                                if ('function' == typeof e) {
                                    let n = e(t);
                                    return 'function' == typeof n
                                        ? n
                                        : () => {
                                              e(null);
                                          };
                                }
                                return (
                                    (e.current = t),
                                    () => {
                                        e.current = null;
                                    }
                                );
                            }
                        });
                        return () => {
                            n.forEach((e) => (null == e ? void 0 : e()));
                        };
                    }, e);
                return o.useMemo(
                    () =>
                        e.every((e) => null == e)
                            ? null
                            : (e) => {
                                  (t.current && (t.current(), (t.current = void 0)), null != e && (t.current = n(e)));
                              },
                    e,
                );
            }
            function d(e, t) {
                let n = e.compareDocumentPosition(t);
                return n & Node.DOCUMENT_POSITION_FOLLOWING || n & Node.DOCUMENT_POSITION_CONTAINED_BY
                    ? -1
                    : n & Node.DOCUMENT_POSITION_PRECEDING || n & Node.DOCUMENT_POSITION_CONTAINS
                      ? 1
                      : 0;
            }
            let v = o.createContext({ register: () => {}, unregister: () => {}, map: new Map(), elementsRef: { current: [] } });
            function m(e) {
                let { children: t, elementsRef: n, labelsRef: r } = e,
                    [u, i] = o.useState(() => new Set()),
                    c = o.useCallback((e) => {
                        i((t) => new Set(t).add(e));
                    }, []),
                    s = o.useCallback((e) => {
                        i((t) => {
                            let n = new Set(t);
                            return (n.delete(e), n);
                        });
                    }, []),
                    a = o.useMemo(() => {
                        let e = new Map();
                        return (
                            Array.from(u.keys())
                                .sort(d)
                                .forEach((t, n) => {
                                    e.set(t, n);
                                }),
                            e
                        );
                    }, [u]);
                return (0, l.jsx)(v.Provider, {
                    value: o.useMemo(() => ({ register: c, unregister: s, map: a, elementsRef: n, labelsRef: r }), [c, s, a, n, r]),
                    children: t,
                });
            }
            function p(e) {
                void 0 === e && (e = {});
                let { label: t } = e,
                    { register: n, unregister: r, map: l, elementsRef: i, labelsRef: c } = o.useContext(v),
                    [s, a] = o.useState(null),
                    f = o.useRef(null),
                    d = o.useCallback(
                        (e) => {
                            if (((f.current = e), null !== s && ((i.current[s] = e), c))) {
                                var n;
                                let r = void 0 !== t;
                                c.current[s] = r ? t : null != (n = null == e ? void 0 : e.textContent) ? n : null;
                            }
                        },
                        [s, i, c, t],
                    );
                return (
                    (0, u.OS)(() => {
                        let e = f.current;
                        if (e)
                            return (
                                n(e),
                                () => {
                                    r(e);
                                }
                            );
                    }, [n, r]),
                    (0, u.OS)(() => {
                        let e = f.current ? l.get(f.current) : null;
                        null != e && a(e);
                    }, [l]),
                    o.useMemo(() => ({ ref: d, index: null == s ? -1 : s }), [s, d])
                );
            }
            let g = 'active',
                E = 'selected',
                h = 'ArrowLeft',
                y = 'ArrowRight',
                b = 'ArrowUp',
                R = 'ArrowDown',
                w = { ...(r || (r = n.t(o, 2))) },
                x = !1,
                k = 0,
                S = () => 'floating-ui-' + Math.random().toString(36).slice(2, 6) + k++,
                M =
                    w.useId ||
                    function () {
                        let [e, t] = o.useState(() => (x ? S() : void 0));
                        return (
                            (0, u.OS)(() => {
                                null == e && t(S());
                            }, []),
                            o.useEffect(() => {
                                x = !0;
                            }, []),
                            e
                        );
                    },
                C = o.forwardRef(function (e, t) {
                    let {
                            context: {
                                placement: n,
                                elements: { floating: r },
                                middlewareData: { arrow: c, shift: s },
                            },
                            width: a = 14,
                            height: f = 7,
                            tipRadius: d = 0,
                            strokeWidth: v = 0,
                            staticOffset: m,
                            stroke: p,
                            d: g,
                            style: { transform: E, ...h } = {},
                            ...y
                        } = e,
                        b = M(),
                        [R, w] = o.useState(!1);
                    if (
                        ((0, u.OS)(() => {
                            r && 'rtl' === (0, i.L9)(r).direction && w(!0);
                        }, [r]),
                        !r)
                    )
                        return null;
                    let [x, k] = n.split('-'),
                        S = 'top' === x || 'bottom' === x,
                        C = m;
                    ((S && null != s && s.x) || (!S && null != s && s.y)) && (C = null);
                    let L = 2 * v,
                        O = L / 2,
                        T = (a / 2) * (-(d / 8) + 1),
                        A = ((f / 2) * d) / 4,
                        P = !!g,
                        j = C && 'end' === k ? 'bottom' : 'top',
                        N = C && 'end' === k ? 'right' : 'left';
                    C && R && (N = 'end' === k ? 'left' : 'right');
                    let I = (null == c ? void 0 : c.x) != null ? C || c.x : '',
                        F = (null == c ? void 0 : c.y) != null ? C || c.y : '',
                        W = g || 'M0,0 H' + a + (' L' + (a - T)) + ',' + (f - A) + (' Q' + a / 2 + ',' + f + ' ' + T) + ',' + (f - A) + ' Z',
                        q = {
                            top: P ? 'rotate(180deg)' : '',
                            left: P ? 'rotate(90deg)' : 'rotate(-90deg)',
                            bottom: P ? '' : 'rotate(180deg)',
                            right: P ? 'rotate(-90deg)' : 'rotate(90deg)',
                        }[x];
                    return (0, l.jsxs)('svg', {
                        ...y,
                        'aria-hidden': !0,
                        ref: t,
                        width: P ? a : a + L,
                        height: a,
                        viewBox: '0 0 ' + a + ' ' + (f > a ? f : a),
                        style: {
                            position: 'absolute',
                            pointerEvents: 'none',
                            [N]: I,
                            [j]: F,
                            [x]: S || P ? '100%' : 'calc(100% - ' + L / 2 + 'px)',
                            transform: [q, E].filter((e) => !!e).join(' '),
                            ...h,
                        },
                        children: [
                            L > 0 && (0, l.jsx)('path', { clipPath: 'url(#' + b + ')', fill: 'none', stroke: p, strokeWidth: L + +!g, d: W }),
                            (0, l.jsx)('path', { stroke: L && !g ? y.fill : 'none', d: W }),
                            (0, l.jsx)('clipPath', { id: b, children: (0, l.jsx)('rect', { x: -O, y: O * (P ? -1 : 1), width: a + L, height: a }) }),
                        ],
                    });
                });
            function L() {
                let e = new Map();
                return {
                    emit(t, n) {
                        var r;
                        null == (r = e.get(t)) || r.forEach((e) => e(n));
                    },
                    on(t, n) {
                        (e.has(t) || e.set(t, new Set()), e.get(t).add(n));
                    },
                    off(t, n) {
                        var r;
                        null == (r = e.get(t)) || r.delete(n);
                    },
                };
            }
            let O = o.createContext(null),
                T = o.createContext(null),
                A = () => {
                    var e;
                    return (null == (e = o.useContext(O)) ? void 0 : e.id) || null;
                },
                P = () => o.useContext(T);
            function j(e) {
                let t = M(),
                    n = P(),
                    r = A(),
                    o = e || r;
                return (
                    (0, u.OS)(() => {
                        if (!t) return;
                        let e = { id: t, parentId: o };
                        return (
                            null == n || n.addNode(e),
                            () => {
                                null == n || n.removeNode(e);
                            }
                        );
                    }, [n, t, o]),
                    t
                );
            }
            function N(e) {
                let { children: t, id: n } = e,
                    r = A();
                return (0, l.jsx)(O.Provider, { value: o.useMemo(() => ({ id: n, parentId: r }), [n, r]), children: t });
            }
            function I(e) {
                let { children: t } = e,
                    n = o.useRef([]),
                    r = o.useCallback((e) => {
                        n.current = [...n.current, e];
                    }, []),
                    u = o.useCallback((e) => {
                        n.current = n.current.filter((t) => t !== e);
                    }, []),
                    [i] = o.useState(() => L());
                return (0, l.jsx)(T.Provider, { value: o.useMemo(() => ({ nodesRef: n, addNode: r, removeNode: u, events: i }), [r, u, i]), children: t });
            }
            function F(e) {
                return 'data-floating-ui-' + e;
            }
            function W(e) {
                -1 !== e.current && (clearTimeout(e.current), (e.current = -1));
            }
            let q = F('safe-polygon');
            function D(e, t, n) {
                if (n && !(0, u.Go)(n)) return 0;
                if ('number' == typeof e) return e;
                if ('function' == typeof e) {
                    let n = e();
                    return 'number' == typeof n ? n : null == n ? void 0 : n[t];
                }
                return null == e ? void 0 : e[t];
            }
            function Y(e) {
                return 'function' == typeof e ? e() : e;
            }
            function _(e, t) {
                void 0 === t && (t = {});
                let { open: n, onOpenChange: r, dataRef: l, events: c, elements: s } = e,
                    { enabled: a = !0, delay: f = 0, handleClose: d = null, mouseOnly: v = !1, restMs: m = 0, move: p = !0 } = t,
                    g = P(),
                    E = A(),
                    h = (0, u.SE)(d),
                    y = (0, u.SE)(f),
                    b = (0, u.SE)(n),
                    R = (0, u.SE)(m),
                    w = o.useRef(),
                    x = o.useRef(-1),
                    k = o.useRef(),
                    S = o.useRef(-1),
                    M = o.useRef(!0),
                    C = o.useRef(!1),
                    L = o.useRef(() => {}),
                    O = o.useRef(!1),
                    T = (0, u.Jt)(() => {
                        var e;
                        let t = null == (e = l.current.openEvent) ? void 0 : e.type;
                        return (null == t ? void 0 : t.includes('mouse')) && 'mousedown' !== t;
                    });
                (o.useEffect(() => {
                    if (a)
                        return (
                            c.on('openchange', e),
                            () => {
                                c.off('openchange', e);
                            }
                        );
                    function e(e) {
                        let { open: t } = e;
                        t || (W(x), W(S), (M.current = !0), (O.current = !1));
                    }
                }, [a, c]),
                    o.useEffect(() => {
                        if (!a || !h.current || !n) return;
                        function e(e) {
                            T() && r(!1, e, 'hover');
                        }
                        let t = (0, u.YE)(s.floating).documentElement;
                        return (
                            t.addEventListener('mouseleave', e),
                            () => {
                                t.removeEventListener('mouseleave', e);
                            }
                        );
                    }, [s.floating, n, r, a, h, T]));
                let j = o.useCallback(
                        function (e, t, n) {
                            (void 0 === t && (t = !0), void 0 === n && (n = 'hover'));
                            let o = D(y.current, 'close', w.current);
                            o && !k.current ? (W(x), (x.current = window.setTimeout(() => r(!1, e, n), o))) : t && (W(x), r(!1, e, n));
                        },
                        [y, r],
                    ),
                    N = (0, u.Jt)(() => {
                        (L.current(), (k.current = void 0));
                    }),
                    I = (0, u.Jt)(() => {
                        if (C.current) {
                            let e = (0, u.YE)(s.floating).body;
                            ((e.style.pointerEvents = ''), e.removeAttribute(q), (C.current = !1));
                        }
                    }),
                    F = (0, u.Jt)(() => !!l.current.openEvent && ['click', 'mousedown'].includes(l.current.openEvent.type));
                (o.useEffect(() => {
                    if (a && (0, i.vq)(s.domReference)) {
                        let r = s.domReference,
                            u = s.floating;
                        return (
                            n && r.addEventListener('mouseleave', o),
                            p && r.addEventListener('mousemove', e, { once: !0 }),
                            r.addEventListener('mouseenter', e),
                            r.addEventListener('mouseleave', t),
                            u && (u.addEventListener('mouseleave', o), u.addEventListener('mouseenter', c), u.addEventListener('mouseleave', f)),
                            () => {
                                (n && r.removeEventListener('mouseleave', o),
                                    p && r.removeEventListener('mousemove', e),
                                    r.removeEventListener('mouseenter', e),
                                    r.removeEventListener('mouseleave', t),
                                    u && (u.removeEventListener('mouseleave', o), u.removeEventListener('mouseenter', c), u.removeEventListener('mouseleave', f)));
                            }
                        );
                    }
                    function e(e) {
                        if ((W(x), (M.current = !1), (v && !(0, u.Go)(w.current)) || (Y(R.current) > 0 && !D(y.current, 'open')))) return;
                        let t = D(y.current, 'open', w.current);
                        t
                            ? (x.current = window.setTimeout(() => {
                                  b.current || r(!0, e, 'hover');
                              }, t))
                            : n || r(!0, e, 'hover');
                    }
                    function t(e) {
                        if (F()) return void I();
                        L.current();
                        let t = (0, u.YE)(s.floating);
                        if ((W(S), (O.current = !1), h.current && l.current.floatingContext)) {
                            (n || W(x),
                                (k.current = h.current({
                                    ...l.current.floatingContext,
                                    tree: g,
                                    x: e.clientX,
                                    y: e.clientY,
                                    onClose() {
                                        (I(), N(), F() || j(e, !0, 'safe-polygon'));
                                    },
                                })));
                            let r = k.current;
                            (t.addEventListener('mousemove', r),
                                (L.current = () => {
                                    t.removeEventListener('mousemove', r);
                                }));
                            return;
                        }
                        ('touch' === w.current && (0, u.gR)(s.floating, e.relatedTarget)) || j(e);
                    }
                    function o(e) {
                        !F() &&
                            l.current.floatingContext &&
                            (null == h.current ||
                                h.current({
                                    ...l.current.floatingContext,
                                    tree: g,
                                    x: e.clientX,
                                    y: e.clientY,
                                    onClose() {
                                        (I(), N(), F() || j(e));
                                    },
                                })(e));
                    }
                    function c() {
                        W(x);
                    }
                    function f(e) {
                        F() || j(e, !1);
                    }
                }, [s, a, e, v, p, j, N, I, r, n, b, g, y, h, l, F, R]),
                    (0, u.OS)(() => {
                        var e, t;
                        if (a && n && null != (e = h.current) && null != (e = e.__options) && e.blockPointerEvents && T()) {
                            C.current = !0;
                            let e = s.floating;
                            if ((0, i.vq)(s.domReference) && e) {
                                let n = (0, u.YE)(s.floating).body;
                                n.setAttribute(q, '');
                                let r = s.domReference,
                                    o = null == g || null == (t = g.nodesRef.current.find((e) => e.id === E)) || null == (t = t.context) ? void 0 : t.elements.floating;
                                return (
                                    o && (o.style.pointerEvents = ''),
                                    (n.style.pointerEvents = 'none'),
                                    (r.style.pointerEvents = 'auto'),
                                    (e.style.pointerEvents = 'auto'),
                                    () => {
                                        ((n.style.pointerEvents = ''), (r.style.pointerEvents = ''), (e.style.pointerEvents = ''));
                                    }
                                );
                            }
                        }
                    }, [a, n, E, s, g, h, T]),
                    (0, u.OS)(() => {
                        n || ((w.current = void 0), (O.current = !1), N(), I());
                    }, [n, N, I]),
                    o.useEffect(
                        () => () => {
                            (N(), W(x), W(S), I());
                        },
                        [a, s.domReference, N, I],
                    ));
                let _ = o.useMemo(() => {
                    function e(e) {
                        w.current = e.pointerType;
                    }
                    return {
                        onPointerDown: e,
                        onPointerEnter: e,
                        onMouseMove(e) {
                            let { nativeEvent: t } = e;
                            function o() {
                                M.current || b.current || r(!0, t, 'hover');
                            }
                            (!v || (0, u.Go)(w.current)) &&
                                !n &&
                                0 !== Y(R.current) &&
                                ((O.current && e.movementX ** 2 + e.movementY ** 2 < 2) ||
                                    (W(S), 'touch' === w.current ? o() : ((O.current = !0), (S.current = window.setTimeout(o, Y(R.current))))));
                        },
                    };
                }, [v, r, n, b, R]);
                return o.useMemo(() => (a ? { reference: _ } : {}), [a, _]);
            }
            let J = 0;
            function B(e, t) {
                void 0 === t && (t = {});
                let { preventScroll: n = !1, cancelPrevious: r = !0, sync: o = !1 } = t;
                r && cancelAnimationFrame(J);
                let u = () => (null == e ? void 0 : e.focus({ preventScroll: n }));
                o ? u() : (J = requestAnimationFrame(u));
            }
            function K(e, t) {
                if (!e || !t) return !1;
                let n = null == t.getRootNode ? void 0 : t.getRootNode();
                if (e.contains(t)) return !0;
                if (n && (0, i.Ng)(n)) {
                    let n = t;
                    for (; n;) {
                        if (e === n) return !0;
                        n = n.parentNode || n.host;
                    }
                }
                return !1;
            }
            let X = { inert: new WeakMap(), 'aria-hidden': new WeakMap(), none: new WeakMap() };
            function Q(e) {
                return 'inert' === e ? X.inert : 'aria-hidden' === e ? X['aria-hidden'] : X.none;
            }
            let Z = new WeakSet(),
                H = {},
                U = 0;
            function V(e, t, n) {
                var r;
                (void 0 === t && (t = !1), void 0 === n && (n = !1));
                let o = ((null == (r = e[0]) ? void 0 : r.ownerDocument) || document).body;
                return (function (e, t, n, r) {
                    let o = 'data-floating-ui-inert',
                        u = r ? 'inert' : n ? 'aria-hidden' : null,
                        l = e
                            .map((e) => {
                                if (t.contains(e)) return e;
                                let n = (function e(t) {
                                    return t ? ((0, i.Ng)(t) ? t.host : e(t.parentNode)) : null;
                                })(e);
                                return t.contains(n) ? n : null;
                            })
                            .filter((e) => null != e),
                        c = new Set(),
                        s = new Set(l),
                        a = [];
                    H[o] || (H[o] = new WeakMap());
                    let f = H[o];
                    return (
                        l.forEach(function e(t) {
                            !(!t || c.has(t)) && (c.add(t), t.parentNode && e(t.parentNode));
                        }),
                        (function e(t) {
                            !t ||
                                s.has(t) ||
                                [].forEach.call(t.children, (t) => {
                                    if ('script' !== (0, i.mq)(t))
                                        if (c.has(t)) e(t);
                                        else {
                                            let e = u ? t.getAttribute(u) : null,
                                                n = null !== e && 'false' !== e,
                                                r = Q(u),
                                                l = (r.get(t) || 0) + 1,
                                                i = (f.get(t) || 0) + 1;
                                            (r.set(t, l),
                                                f.set(t, i),
                                                a.push(t),
                                                1 === l && n && Z.add(t),
                                                1 === i && t.setAttribute(o, ''),
                                                !n && u && t.setAttribute(u, 'inert' === u ? '' : 'true'));
                                        }
                                });
                        })(t),
                        c.clear(),
                        U++,
                        () => {
                            (a.forEach((e) => {
                                let t = Q(u),
                                    n = (t.get(e) || 0) - 1,
                                    r = (f.get(e) || 0) - 1;
                                (t.set(e, n), f.set(e, r), n || (!Z.has(e) && u && e.removeAttribute(u), Z.delete(e)), r || e.removeAttribute(o));
                            }),
                                --U || ((X.inert = new WeakMap()), (X['aria-hidden'] = new WeakMap()), (X.none = new WeakMap()), (Z = new WeakSet()), (H = {})));
                        }
                    );
                })(e.concat(Array.from(o.querySelectorAll('[aria-live],[role="status"],output'))), o, t, n);
            }
            let G = {
                    border: 0,
                    clip: 'rect(0 0 0 0)',
                    height: '1px',
                    margin: '-1px',
                    overflow: 'hidden',
                    padding: 0,
                    position: 'fixed',
                    whiteSpace: 'nowrap',
                    width: '1px',
                    top: 0,
                    left: 0,
                },
                $ = o.forwardRef(function (e, t) {
                    let [n, r] = o.useState();
                    (0, u.OS)(() => {
                        (0, u.nr)() && r('button');
                    }, []);
                    let i = { ref: t, tabIndex: 0, role: n, 'aria-hidden': !n || void 0, [F('focus-guard')]: '', style: G };
                    return (0, l.jsx)('span', { ...e, ...i });
                }),
                z = { clipPath: 'inset(50%)', position: 'fixed', top: 0, left: 0 },
                ee = o.createContext(null),
                et = F('portal');
            function en(e) {
                let { children: t, id: n, root: r, preserveTabOrder: c = !0 } = e,
                    a = (function (e) {
                        void 0 === e && (e = {});
                        let { id: t, root: n } = e,
                            r = M(),
                            l = er(),
                            [c, s] = o.useState(null),
                            a = o.useRef(null);
                        return (
                            (0, u.OS)(
                                () => () => {
                                    (null == c || c.remove(),
                                        queueMicrotask(() => {
                                            a.current = null;
                                        }));
                                },
                                [c],
                            ),
                            (0, u.OS)(() => {
                                if (!r || a.current) return;
                                let e = t ? document.getElementById(t) : null;
                                if (!e) return;
                                let n = document.createElement('div');
                                ((n.id = r), n.setAttribute(et, ''), e.appendChild(n), (a.current = n), s(n));
                            }, [t, r]),
                            (0, u.OS)(() => {
                                if (null === n || !r || a.current) return;
                                let e = n || (null == l ? void 0 : l.portalNode);
                                (e && !(0, i.Ll)(e) && (e = e.current), (e = e || document.body));
                                let o = null;
                                t && (((o = document.createElement('div')).id = t), e.appendChild(o));
                                let u = document.createElement('div');
                                ((u.id = r), u.setAttribute(et, ''), (e = o || e).appendChild(u), (a.current = u), s(u));
                            }, [t, n, r, l]),
                            c
                        );
                    })({ id: n, root: r }),
                    [f, d] = o.useState(null),
                    v = o.useRef(null),
                    m = o.useRef(null),
                    p = o.useRef(null),
                    g = o.useRef(null),
                    E = null == f ? void 0 : f.modal,
                    h = null == f ? void 0 : f.open,
                    y = !!f && !f.modal && f.open && c && !!(r || a);
                return (
                    o.useEffect(() => {
                        if (a && c && !E)
                            return (
                                a.addEventListener('focusin', e, !0),
                                a.addEventListener('focusout', e, !0),
                                () => {
                                    (a.removeEventListener('focusin', e, !0), a.removeEventListener('focusout', e, !0));
                                }
                            );
                        function e(e) {
                            a && (0, u.Qp)(e) && ('focusin' === e.type ? u.yV : u.N)(a);
                        }
                    }, [a, c, E]),
                    o.useEffect(() => {
                        a && (h || (0, u.yV)(a));
                    }, [h, a]),
                    (0, l.jsxs)(ee.Provider, {
                        value: o.useMemo(
                            () => ({
                                preserveTabOrder: c,
                                beforeOutsideRef: v,
                                afterOutsideRef: m,
                                beforeInsideRef: p,
                                afterInsideRef: g,
                                portalNode: a,
                                setFocusManagerState: d,
                            }),
                            [c, a],
                        ),
                        children: [
                            y &&
                                a &&
                                (0, l.jsx)($, {
                                    'data-type': 'outside',
                                    ref: v,
                                    onFocus: (e) => {
                                        if ((0, u.Qp)(e, a)) {
                                            var t;
                                            null == (t = p.current) || t.focus();
                                        } else {
                                            let e = f ? f.domReference : null,
                                                t = (0, u.XJ)(e);
                                            null == t || t.focus();
                                        }
                                    },
                                }),
                            y && a && (0, l.jsx)('span', { 'aria-owns': a.id, style: z }),
                            a && s.createPortal(t, a),
                            y &&
                                a &&
                                (0, l.jsx)($, {
                                    'data-type': 'outside',
                                    ref: m,
                                    onFocus: (e) => {
                                        if ((0, u.Qp)(e, a)) {
                                            var t;
                                            null == (t = g.current) || t.focus();
                                        } else {
                                            let t = f ? f.domReference : null,
                                                n = (0, u.vF)(t);
                                            (null == n || n.focus(),
                                                (null == f ? void 0 : f.closeOnFocusOut) && (null == f || f.onOpenChange(!1, e.nativeEvent, 'focus-out')));
                                        }
                                    },
                                }),
                        ],
                    })
                );
            }
            let er = () => o.useContext(ee);
            function eo(e) {
                return o.useMemo(
                    () => (t) => {
                        e.forEach((e) => {
                            e && (e.current = t);
                        });
                    },
                    e,
                );
            }
            let eu = [];
            function el() {
                eu = eu.filter((e) => {
                    var t;
                    return null == (t = e.deref()) ? void 0 : t.isConnected;
                });
            }
            function ei() {
                el();
                let e = eu[eu.length - 1];
                return null == e ? void 0 : e.deref();
            }
            function ec(e, t) {
                var n;
                if (!t.current.includes('floating') && !(null != (n = e.getAttribute('role')) && n.includes('dialog'))) return;
                let r = (0, u.kQ)(),
                    o = (0, c.nq)(e, r).filter((e) => {
                        let t = e.getAttribute('data-tabindex') || '';
                        return (0, c.AO)(e, r) || (e.hasAttribute('data-tabindex') && !t.startsWith('-'));
                    }),
                    l = e.getAttribute('tabindex');
                t.current.includes('floating') || 0 === o.length
                    ? '0' !== l && e.setAttribute('tabindex', '0')
                    : ('-1' !== l || (e.hasAttribute('data-tabindex') && '-1' !== e.getAttribute('data-tabindex'))) &&
                      (e.setAttribute('tabindex', '-1'), e.setAttribute('data-tabindex', '-1'));
            }
            let es = o.forwardRef(function (e, t) {
                return (0, l.jsx)('button', { ...e, type: 'button', ref: t, tabIndex: -1, style: G });
            });
            function ea(e) {
                let {
                        context: t,
                        children: n,
                        disabled: r = !1,
                        order: s = ['content'],
                        guards: a = !0,
                        initialFocus: f = 0,
                        returnFocus: d = !0,
                        restoreFocus: v = !1,
                        modal: m = !0,
                        visuallyHiddenDismiss: p = !1,
                        closeOnFocusOut: g = !0,
                        outsideElementsInert: E = !1,
                        getInsideElements: h = () => [],
                    } = e,
                    {
                        open: y,
                        onOpenChange: b,
                        events: R,
                        dataRef: w,
                        elements: { domReference: x, floating: k },
                    } = t,
                    S = (0, u.Jt)(() => {
                        var e;
                        return null == (e = w.current.floatingContext) ? void 0 : e.nodeId;
                    }),
                    M = (0, u.Jt)(h),
                    C = 'number' == typeof f && f < 0,
                    L = (0, u.WZ)(x) && C,
                    O = 'undefined' != typeof HTMLElement && 'inert' in HTMLElement.prototype,
                    T = !O || a,
                    A = !T || (O && E),
                    j = (0, u.SE)(s),
                    N = (0, u.SE)(f),
                    I = (0, u.SE)(d),
                    q = P(),
                    D = er(),
                    Y = o.useRef(null),
                    _ = o.useRef(null),
                    J = o.useRef(!1),
                    K = o.useRef(!1),
                    X = o.useRef(-1),
                    Q = o.useRef(-1),
                    Z = null != D,
                    H = (0, u.nd)(k),
                    U = (0, u.Jt)(function (e) {
                        return (void 0 === e && (e = H), e ? (0, c.Kr)(e, (0, u.kQ)()) : []);
                    }),
                    z = (0, u.Jt)((e) => {
                        let t = U(e);
                        return j.current
                            .map((e) => (x && 'reference' === e ? x : H && 'floating' === e ? H : t))
                            .filter(Boolean)
                            .flat();
                    });
                (o.useEffect(() => {
                    if (r || !m) return;
                    function e(e) {
                        if ('Tab' === e.key) {
                            (0, u.gR)(H, (0, u.RS)((0, u.YE)(H))) && 0 === U().length && !L && (0, u.jo)(e);
                            let t = z(),
                                n = (0, u.EW)(e);
                            ('reference' === j.current[0] && n === x && ((0, u.jo)(e), e.shiftKey ? B(t[t.length - 1]) : B(t[1])),
                                'floating' === j.current[1] && n === H && e.shiftKey && ((0, u.jo)(e), B(t[0])));
                        }
                    }
                    let t = (0, u.YE)(H);
                    return (
                        t.addEventListener('keydown', e),
                        () => {
                            t.removeEventListener('keydown', e);
                        }
                    );
                }, [r, x, H, m, j, L, U, z]),
                    o.useEffect(() => {
                        if (!r && k)
                            return (
                                k.addEventListener('focusin', e),
                                () => {
                                    k.removeEventListener('focusin', e);
                                }
                            );
                        function e(e) {
                            let t = (0, u.EW)(e),
                                n = U().indexOf(t);
                            -1 !== n && (X.current = n);
                        }
                    }, [r, k, U]),
                    o.useEffect(() => {
                        if (r || !g) return;
                        function e() {
                            ((K.current = !0),
                                setTimeout(() => {
                                    K.current = !1;
                                }));
                        }
                        function t(e) {
                            let t = e.relatedTarget,
                                n = e.currentTarget,
                                r = (0, u.EW)(e);
                            queueMicrotask(() => {
                                let o = S(),
                                    l = !(
                                        (0, u.gR)(x, t) ||
                                        (0, u.gR)(k, t) ||
                                        (0, u.gR)(t, k) ||
                                        (0, u.gR)(null == D ? void 0 : D.portalNode, t) ||
                                        (null != t && t.hasAttribute(F('focus-guard'))) ||
                                        (q &&
                                            ((0, u.CM)(q.nodesRef.current, o).find((e) => {
                                                var n, r;
                                                return (
                                                    (0, u.gR)(null == (n = e.context) ? void 0 : n.elements.floating, t) ||
                                                    (0, u.gR)(null == (r = e.context) ? void 0 : r.elements.domReference, t)
                                                );
                                            }) ||
                                                (0, u.$4)(q.nodesRef.current, o).find((e) => {
                                                    var n, r, o;
                                                    return (
                                                        [
                                                            null == (n = e.context) ? void 0 : n.elements.floating,
                                                            (0, u.nd)(null == (r = e.context) ? void 0 : r.elements.floating),
                                                        ].includes(t) || (null == (o = e.context) ? void 0 : o.elements.domReference) === t
                                                    );
                                                })))
                                    );
                                if ((n === x && H && ec(H, j), v && n !== x && !(null != r && r.isConnected) && (0, u.RS)((0, u.YE)(H)) === (0, u.YE)(H).body)) {
                                    (0, i.sb)(H) && H.focus();
                                    let e = X.current,
                                        t = U(),
                                        n = t[e] || t[t.length - 1] || H;
                                    (0, i.sb)(n) && n.focus();
                                }
                                if (w.current.insideReactTree) {
                                    w.current.insideReactTree = !1;
                                    return;
                                }
                                (L || !m) && t && l && !K.current && t !== ei() && ((J.current = !0), b(!1, e, 'focus-out'));
                            });
                        }
                        let n = !!(!q && D);
                        function o() {
                            (W(Q),
                                (w.current.insideReactTree = !0),
                                (Q.current = window.setTimeout(() => {
                                    w.current.insideReactTree = !1;
                                })));
                        }
                        if (k && (0, i.sb)(x))
                            return (
                                x.addEventListener('focusout', t),
                                x.addEventListener('pointerdown', e),
                                k.addEventListener('focusout', t),
                                n && k.addEventListener('focusout', o, !0),
                                () => {
                                    (x.removeEventListener('focusout', t),
                                        x.removeEventListener('pointerdown', e),
                                        k.removeEventListener('focusout', t),
                                        n && k.removeEventListener('focusout', o, !0));
                                }
                            );
                    }, [r, x, k, H, m, q, D, b, g, v, U, L, S, j, w]));
                let ee = o.useRef(null),
                    et = o.useRef(null),
                    en = eo([ee, null == D ? void 0 : D.beforeInsideRef]),
                    ea = eo([et, null == D ? void 0 : D.afterInsideRef]);
                function ef(e) {
                    return !r && p && m
                        ? (0, l.jsx)(es, { ref: 'start' === e ? Y : _, onClick: (e) => b(!1, e.nativeEvent), children: 'string' == typeof p ? p : 'Dismiss' })
                        : null;
                }
                (o.useEffect(() => {
                    var e, t;
                    if (r || !k) return;
                    let n = Array.from((null == D || null == (e = D.portalNode) ? void 0 : e.querySelectorAll('[' + F('portal') + ']')) || []),
                        o = [
                            k,
                            null ==
                                (t = (q ? (0, u.$4)(q.nodesRef.current, S()) : []).find((e) => {
                                    var t;
                                    return (0, u.WZ)((null == (t = e.context) ? void 0 : t.elements.domReference) || null);
                                })) || null == (t = t.context)
                                ? void 0
                                : t.elements.domReference,
                            ...n,
                            ...M(),
                            Y.current,
                            _.current,
                            ee.current,
                            et.current,
                            null == D ? void 0 : D.beforeOutsideRef.current,
                            null == D ? void 0 : D.afterOutsideRef.current,
                            j.current.includes('reference') || L ? x : null,
                        ].filter((e) => null != e),
                        l = m || L ? V(o, !A, A) : V(o);
                    return () => {
                        l();
                    };
                }, [r, x, k, m, j, D, L, T, A, q, S, M]),
                    (0, u.OS)(() => {
                        if (r || !(0, i.sb)(H)) return;
                        let e = (0, u.YE)(H),
                            t = (0, u.RS)(e);
                        queueMicrotask(() => {
                            let e = z(H),
                                n = N.current,
                                r = ('number' == typeof n ? e[n] : n.current) || H,
                                o = (0, u.gR)(H, t);
                            C || o || !y || B(r, { preventScroll: r === H });
                        });
                    }, [r, y, H, C, z, N]),
                    (0, u.OS)(() => {
                        var e;
                        if (r || !H) return;
                        let t = (0, u.YE)(H);
                        function n(e) {
                            let { reason: t, event: n, nested: r } = e;
                            if ((['hover', 'safe-polygon'].includes(t) && 'mouseleave' === n.type && (J.current = !0), 'outside-press' === t))
                                if (r) J.current = !1;
                                else if ((0, u.YF)(n) || (0, u.Pg)(n)) J.current = !1;
                                else {
                                    let e = !1;
                                    (document.createElement('div').focus({
                                        get preventScroll() {
                                            return ((e = !0), !1);
                                        },
                                    }),
                                        e ? (J.current = !1) : (J.current = !0));
                                }
                        }
                        ((e = (0, u.RS)(t)),
                            el(),
                            e && 'body' !== (0, i.mq)(e) && (eu.push(new WeakRef(e)), eu.length > 20 && (eu = eu.slice(-20))),
                            R.on('openchange', n));
                        let o = t.createElement('span');
                        return (
                            o.setAttribute('tabindex', '-1'),
                            o.setAttribute('aria-hidden', 'true'),
                            Object.assign(o.style, G),
                            Z && x && x.insertAdjacentElement('afterend', o),
                            () => {
                                R.off('openchange', n);
                                let e = (0, u.RS)(t),
                                    r =
                                        (0, u.gR)(k, e) ||
                                        (q &&
                                            (0, u.CM)(q.nodesRef.current, S(), !1).some((t) => {
                                                var n;
                                                return (0, u.gR)(null == (n = t.context) ? void 0 : n.elements.floating, e);
                                            })),
                                    l = (function () {
                                        if ('boolean' == typeof I.current) {
                                            let e = x || ei();
                                            return e && e.isConnected ? e : o;
                                        }
                                        return I.current.current || o;
                                    })();
                                queueMicrotask(() => {
                                    let n = (function (e) {
                                        let t = (0, u.kQ)();
                                        return (0, c.AO)(e, t) ? e : (0, c.Kr)(e, t)[0] || e;
                                    })(l);
                                    (I.current && !J.current && (0, i.sb)(n) && (n === e || e === t.body || r) && n.focus({ preventScroll: !0 }), o.remove());
                                });
                            }
                        );
                    }, [r, k, H, I, w, R, q, Z, x, S]),
                    o.useEffect(
                        () => (
                            queueMicrotask(() => {
                                J.current = !1;
                            }),
                            () => {
                                queueMicrotask(el);
                            }
                        ),
                        [r],
                    ),
                    (0, u.OS)(() => {
                        if (!r && D)
                            return (
                                D.setFocusManagerState({ modal: m, closeOnFocusOut: g, open: y, onOpenChange: b, domReference: x }),
                                () => {
                                    D.setFocusManagerState(null);
                                }
                            );
                    }, [r, D, m, y, b, g, x]),
                    (0, u.OS)(() => {
                        !r && H && ec(H, j);
                    }, [r, H, j]));
                let ed = !r && T && (!m || !L) && (Z || m);
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        ed &&
                            (0, l.jsx)($, {
                                'data-type': 'inside',
                                ref: en,
                                onFocus: (e) => {
                                    if (m) {
                                        let e = z();
                                        B('reference' === s[0] ? e[0] : e[e.length - 1]);
                                    } else if (null != D && D.preserveTabOrder && D.portalNode)
                                        if (((J.current = !1), (0, u.Qp)(e, D.portalNode))) {
                                            let e = (0, u.vF)(x);
                                            null == e || e.focus();
                                        } else {
                                            var t;
                                            null == (t = D.beforeOutsideRef.current) || t.focus();
                                        }
                                },
                            }),
                        !L && ef('start'),
                        n,
                        ef('end'),
                        ed &&
                            (0, l.jsx)($, {
                                'data-type': 'inside',
                                ref: ea,
                                onFocus: (e) => {
                                    if (m) B(z()[0]);
                                    else if (null != D && D.preserveTabOrder && D.portalNode)
                                        if ((g && (J.current = !0), (0, u.Qp)(e, D.portalNode))) {
                                            let e = (0, u.XJ)(x);
                                            null == e || e.focus();
                                        } else {
                                            var t;
                                            null == (t = D.afterOutsideRef.current) || t.focus();
                                        }
                                },
                            }),
                    ],
                });
            }
            let ef = 0,
                ed = '--floating-ui-scrollbar-width',
                ev = () => {},
                em = o.forwardRef(function (e, t) {
                    let { lockScroll: n = !1, ...r } = e;
                    return (
                        (0, u.OS)(() => {
                            if (n)
                                return (
                                    1 == ++ef &&
                                        (ev = (function () {
                                            let e = (0, u.uo)(),
                                                t = /iP(hone|ad|od)|iOS/.test(e) || ('MacIntel' === e && navigator.maxTouchPoints > 1),
                                                n = document.body.style,
                                                r =
                                                    Math.round(document.documentElement.getBoundingClientRect().left) + document.documentElement.scrollLeft
                                                        ? 'paddingLeft'
                                                        : 'paddingRight',
                                                o = window.innerWidth - document.documentElement.clientWidth,
                                                l = n.left ? parseFloat(n.left) : window.scrollX,
                                                i = n.top ? parseFloat(n.top) : window.scrollY;
                                            if (((n.overflow = 'hidden'), n.setProperty(ed, o + 'px'), o && (n[r] = o + 'px'), t)) {
                                                var c, s;
                                                let e = (null == (c = window.visualViewport) ? void 0 : c.offsetLeft) || 0;
                                                Object.assign(n, {
                                                    position: 'fixed',
                                                    top: -(i - Math.floor((null == (s = window.visualViewport) ? void 0 : s.offsetTop) || 0)) + 'px',
                                                    left: -(l - Math.floor(e)) + 'px',
                                                    right: '0',
                                                });
                                            }
                                            return () => {
                                                (Object.assign(n, { overflow: '', [r]: '' }),
                                                    n.removeProperty(ed),
                                                    t && (Object.assign(n, { position: '', top: '', left: '', right: '' }), window.scrollTo(l, i)));
                                            };
                                        })()),
                                    () => {
                                        0 == --ef && ev();
                                    }
                                );
                        }, [n]),
                        (0, l.jsx)('div', { ref: t, ...r, style: { position: 'fixed', overflow: 'auto', top: 0, right: 0, bottom: 0, left: 0, ...r.style } })
                    );
                });
            function ep(e) {
                return (0, i.sb)(e.target) && 'BUTTON' === e.target.tagName;
            }
            function eg(e, t) {
                void 0 === t && (t = {});
                let {
                        open: n,
                        onOpenChange: r,
                        dataRef: l,
                        elements: { domReference: c },
                    } = e,
                    { enabled: s = !0, event: a = 'click', toggle: f = !0, ignoreMouse: d = !1, keyboardHandlers: v = !0, stickIfOpen: m = !0 } = t,
                    p = o.useRef(),
                    g = o.useRef(!1),
                    E = o.useMemo(
                        () => ({
                            onPointerDown(e) {
                                p.current = e.pointerType;
                            },
                            onMouseDown(e) {
                                let t = p.current;
                                0 === e.button &&
                                    'click' !== a &&
                                    (((0, u.Go)(t, !0) && d) ||
                                        (n && f && (!l.current.openEvent || !m || 'mousedown' === l.current.openEvent.type)
                                            ? r(!1, e.nativeEvent, 'click')
                                            : (e.preventDefault(), r(!0, e.nativeEvent, 'click'))));
                            },
                            onClick(e) {
                                let t = p.current;
                                if ('mousedown' === a && p.current) {
                                    p.current = void 0;
                                    return;
                                }
                                ((0, u.Go)(t, !0) && d) ||
                                    (n && f && (!l.current.openEvent || !m || 'click' === l.current.openEvent.type)
                                        ? r(!1, e.nativeEvent, 'click')
                                        : r(!0, e.nativeEvent, 'click'));
                            },
                            onKeyDown(e) {
                                ((p.current = void 0),
                                    !(e.defaultPrevented || !v || ep(e)) &&
                                        (' ' !== e.key || (0, u.$u)(c) || (e.preventDefault(), (g.current = !0)),
                                        ((0, i.sb)(e.target) && 'A' === e.target.tagName) ||
                                            'Enter' !== e.key ||
                                            (n && f ? r(!1, e.nativeEvent, 'click') : r(!0, e.nativeEvent, 'click'))));
                            },
                            onKeyUp(e) {
                                !(e.defaultPrevented || !v || ep(e) || (0, u.$u)(c)) &&
                                    ' ' === e.key &&
                                    g.current &&
                                    ((g.current = !1), n && f ? r(!1, e.nativeEvent, 'click') : r(!0, e.nativeEvent, 'click'));
                            },
                        }),
                        [l, c, a, d, v, r, n, m, f],
                    );
                return o.useMemo(() => (s ? { reference: E } : {}), [s, E]);
            }
            let eE = { pointerdown: 'onPointerDown', mousedown: 'onMouseDown', click: 'onClick' },
                eh = { pointerdown: 'onPointerDownCapture', mousedown: 'onMouseDownCapture', click: 'onClickCapture' },
                ey = (e) => {
                    var t, n;
                    return {
                        escapeKey: 'boolean' == typeof e ? e : null != (t = null == e ? void 0 : e.escapeKey) && t,
                        outsidePress: 'boolean' == typeof e ? e : null == (n = null == e ? void 0 : e.outsidePress) || n,
                    };
                };
            function eb(e, t) {
                void 0 === t && (t = {});
                let { open: n, onOpenChange: r, elements: l, dataRef: c } = e,
                    {
                        enabled: s = !0,
                        escapeKey: a = !0,
                        outsidePress: f = !0,
                        outsidePressEvent: d = 'pointerdown',
                        referencePress: v = !1,
                        referencePressEvent: m = 'pointerdown',
                        ancestorScroll: p = !1,
                        bubbles: g,
                        capture: E,
                    } = t,
                    h = P(),
                    y = (0, u.Jt)('function' == typeof f ? f : () => !1),
                    b = 'function' == typeof f ? y : f,
                    R = o.useRef(!1),
                    { escapeKey: w, outsidePress: x } = ey(g),
                    { escapeKey: k, outsidePress: S } = ey(E),
                    M = o.useRef(!1),
                    C = (0, u.Jt)((e) => {
                        var t;
                        if (!n || !s || !a || 'Escape' !== e.key || M.current) return;
                        let o = null == (t = c.current.floatingContext) ? void 0 : t.nodeId,
                            l = h ? (0, u.CM)(h.nodesRef.current, o) : [];
                        if (!w && (e.stopPropagation(), l.length > 0)) {
                            let e = !0;
                            if (
                                (l.forEach((t) => {
                                    var n;
                                    if (null != (n = t.context) && n.open && !t.context.dataRef.current.__escapeKeyBubbles) {
                                        e = !1;
                                        return;
                                    }
                                }),
                                !e)
                            )
                                return;
                        }
                        r(!1, (0, u.O_)(e) ? e.nativeEvent : e, 'escape-key');
                    }),
                    L = (0, u.Jt)((e) => {
                        var t;
                        let n = () => {
                            var t;
                            (C(e), null == (t = (0, u.EW)(e)) || t.removeEventListener('keydown', n));
                        };
                        null == (t = (0, u.EW)(e)) || t.addEventListener('keydown', n);
                    }),
                    O = (0, u.Jt)((e) => {
                        var t;
                        let n = c.current.insideReactTree;
                        c.current.insideReactTree = !1;
                        let o = R.current;
                        if (((R.current = !1), ('click' === d && o) || n || ('function' == typeof b && !b(e)))) return;
                        let s = (0, u.EW)(e),
                            a = '[' + F('inert') + ']',
                            f = (0, u.YE)(l.floating).querySelectorAll(a),
                            v = (0, i.vq)(s) ? s : null;
                        for (; v && !(0, i.eu)(v);) {
                            let e = (0, i.$4)(v);
                            if ((0, i.eu)(e) || !(0, i.vq)(e)) break;
                            v = e;
                        }
                        if (f.length && (0, i.vq)(s) && !(0, u.tZ)(s) && !(0, u.gR)(s, l.floating) && Array.from(f).every((e) => !(0, u.gR)(v, e))) return;
                        if ((0, i.sb)(s) && j) {
                            let t = (0, i.eu)(s),
                                n = (0, i.L9)(s),
                                r = /auto|scroll/,
                                o = t || r.test(n.overflowX),
                                u = t || r.test(n.overflowY),
                                l = o && s.clientWidth > 0 && s.scrollWidth > s.clientWidth,
                                c = u && s.clientHeight > 0 && s.scrollHeight > s.clientHeight,
                                a = 'rtl' === n.direction,
                                f = c && (a ? e.offsetX <= s.offsetWidth - s.clientWidth : e.offsetX > s.clientWidth),
                                d = l && e.offsetY > s.clientHeight;
                            if (f || d) return;
                        }
                        let m = null == (t = c.current.floatingContext) ? void 0 : t.nodeId,
                            p =
                                h &&
                                (0, u.CM)(h.nodesRef.current, m).some((t) => {
                                    var n;
                                    return (0, u.F2)(e, null == (n = t.context) ? void 0 : n.elements.floating);
                                });
                        if ((0, u.F2)(e, l.floating) || (0, u.F2)(e, l.domReference) || p) return;
                        let g = h ? (0, u.CM)(h.nodesRef.current, m) : [];
                        if (g.length > 0) {
                            let e = !0;
                            if (
                                (g.forEach((t) => {
                                    var n;
                                    if (null != (n = t.context) && n.open && !t.context.dataRef.current.__outsidePressBubbles) {
                                        e = !1;
                                        return;
                                    }
                                }),
                                !e)
                            )
                                return;
                        }
                        r(!1, e, 'outside-press');
                    }),
                    T = (0, u.Jt)((e) => {
                        var t;
                        let n = () => {
                            var t;
                            (O(e), null == (t = (0, u.EW)(e)) || t.removeEventListener(d, n));
                        };
                        null == (t = (0, u.EW)(e)) || t.addEventListener(d, n);
                    });
                (o.useEffect(() => {
                    if (!n || !s) return;
                    ((c.current.__escapeKeyBubbles = w), (c.current.__outsidePressBubbles = x));
                    let e = -1;
                    function t(e) {
                        r(!1, e, 'ancestor-scroll');
                    }
                    function o() {
                        (window.clearTimeout(e), (M.current = !0));
                    }
                    function f() {
                        e = window.setTimeout(
                            () => {
                                M.current = !1;
                            },
                            5 * !!(0, i.Tc)(),
                        );
                    }
                    let v = (0, u.YE)(l.floating);
                    (a && (v.addEventListener('keydown', k ? L : C, k), v.addEventListener('compositionstart', o), v.addEventListener('compositionend', f)),
                        b && v.addEventListener(d, S ? T : O, S));
                    let m = [];
                    return (
                        p &&
                            ((0, i.vq)(l.domReference) && (m = (0, i.v9)(l.domReference)),
                            (0, i.vq)(l.floating) && (m = m.concat((0, i.v9)(l.floating))),
                            !(0, i.vq)(l.reference) && l.reference && l.reference.contextElement && (m = m.concat((0, i.v9)(l.reference.contextElement)))),
                        (m = m.filter((e) => {
                            var t;
                            return e !== (null == (t = v.defaultView) ? void 0 : t.visualViewport);
                        })).forEach((e) => {
                            e.addEventListener('scroll', t);
                        }),
                        () => {
                            (a &&
                                (v.removeEventListener('keydown', k ? L : C, k),
                                v.removeEventListener('compositionstart', o),
                                v.removeEventListener('compositionend', f)),
                                b && v.removeEventListener(d, S ? T : O, S),
                                m.forEach((e) => {
                                    e.removeEventListener('scroll', t);
                                }),
                                window.clearTimeout(e));
                        }
                    );
                }, [c, l, a, b, d, n, r, p, s, w, x, C, k, L, O, S, T]),
                    o.useEffect(() => {
                        c.current.insideReactTree = !1;
                    }, [c, b, d]));
                let A = o.useMemo(
                        () => ({
                            onKeyDown: C,
                            ...(v && {
                                [eE[m]]: (e) => {
                                    r(!1, e.nativeEvent, 'reference-press');
                                },
                                ...('click' !== m && {
                                    onClick(e) {
                                        r(!1, e.nativeEvent, 'reference-press');
                                    },
                                }),
                            }),
                        }),
                        [C, r, v, m],
                    ),
                    j = o.useMemo(() => {
                        function e(e) {
                            0 === e.button && (R.current = !0);
                        }
                        return {
                            onKeyDown: C,
                            onMouseDown: e,
                            onMouseUp: e,
                            [eh[d]]: () => {
                                c.current.insideReactTree = !0;
                            },
                        };
                    }, [C, d, c]);
                return o.useMemo(() => (s ? { reference: A, floating: j } : {}), [s, A, j]);
            }
            function eR(e) {
                var t, n;
                let { elements: r, ...l } = void 0 === e ? {} : e,
                    { nodeId: c } = l,
                    s = (function (e) {
                        let { open: t = !1, onOpenChange: n, elements: r } = e,
                            l = M(),
                            i = o.useRef({}),
                            [c] = o.useState(() => L()),
                            s = null != A(),
                            [a, f] = o.useState(r.reference),
                            d = (0, u.Jt)((e, t, r) => {
                                ((i.current.openEvent = e ? t : void 0), c.emit('openchange', { open: e, event: t, reason: r, nested: s }), null == n || n(e, t, r));
                            }),
                            v = o.useMemo(() => ({ setPositionReference: f }), []),
                            m = o.useMemo(
                                () => ({ reference: a || r.reference || null, floating: r.floating || null, domReference: r.reference }),
                                [a, r.reference, r.floating],
                            );
                        return o.useMemo(() => ({ dataRef: i, open: t, onOpenChange: d, elements: m, events: c, floatingId: l, refs: v }), [t, d, m, c, l, v]);
                    })({
                        ...l,
                        elements: {
                            reference: null != (t = null == r ? void 0 : r.reference) ? t : null,
                            floating: null != (n = null == r ? void 0 : r.floating) ? n : null,
                        },
                    }),
                    f = l.rootContext || s,
                    d = f.elements,
                    [v, m] = o.useState(null),
                    [p, g] = o.useState(null),
                    E = (null == d ? void 0 : d.domReference) || v,
                    h = o.useRef(null),
                    y = P();
                (0, u.OS)(() => {
                    E && (h.current = E);
                }, [E]);
                let b = (0, a.we)({ ...l, elements: { ...d, ...(p && { reference: p }) } }),
                    R = o.useCallback(
                        (e) => {
                            let t = (0, i.vq)(e)
                                ? { getBoundingClientRect: () => e.getBoundingClientRect(), getClientRects: () => e.getClientRects(), contextElement: e }
                                : e;
                            (g(t), b.refs.setReference(t));
                        },
                        [b.refs],
                    ),
                    w = o.useCallback(
                        (e) => {
                            (((0, i.vq)(e) || null === e) && ((h.current = e), m(e)),
                                ((0, i.vq)(b.refs.reference.current) || null === b.refs.reference.current || (null !== e && !(0, i.vq)(e))) && b.refs.setReference(e));
                        },
                        [b.refs],
                    ),
                    x = o.useMemo(() => ({ ...b.refs, setReference: w, setPositionReference: R, domReference: h }), [b.refs, w, R]),
                    k = o.useMemo(() => ({ ...b.elements, domReference: E }), [b.elements, E]),
                    S = o.useMemo(() => ({ ...b, ...f, refs: x, elements: k, nodeId: c }), [b, x, k, c, f]);
                return (
                    (0, u.OS)(() => {
                        f.dataRef.current.floatingContext = S;
                        let e = null == y ? void 0 : y.nodesRef.current.find((e) => e.id === c);
                        e && (e.context = S);
                    }),
                    o.useMemo(() => ({ ...b, context: S, refs: x, elements: k }), [b, x, k, S])
                );
            }
            function ew() {
                return (0, u.cX)() && (0, u.nr)();
            }
            function ex(e, t) {
                void 0 === t && (t = {});
                let { open: n, onOpenChange: r, events: l, dataRef: c, elements: s } = e,
                    { enabled: a = !0, visibleOnly: f = !0 } = t,
                    d = o.useRef(!1),
                    v = o.useRef(-1),
                    m = o.useRef(!0);
                (o.useEffect(() => {
                    if (!a) return;
                    let e = (0, i.zk)(s.domReference);
                    function t() {
                        !n && (0, i.sb)(s.domReference) && s.domReference === (0, u.RS)((0, u.YE)(s.domReference)) && (d.current = !0);
                    }
                    function r() {
                        m.current = !0;
                    }
                    function o() {
                        m.current = !1;
                    }
                    return (
                        e.addEventListener('blur', t),
                        ew() && (e.addEventListener('keydown', r, !0), e.addEventListener('pointerdown', o, !0)),
                        () => {
                            (e.removeEventListener('blur', t), ew() && (e.removeEventListener('keydown', r, !0), e.removeEventListener('pointerdown', o, !0)));
                        }
                    );
                }, [s.domReference, n, a]),
                    o.useEffect(() => {
                        if (a)
                            return (
                                l.on('openchange', e),
                                () => {
                                    l.off('openchange', e);
                                }
                            );
                        function e(e) {
                            let { reason: t } = e;
                            ('reference-press' === t || 'escape-key' === t) && (d.current = !0);
                        }
                    }, [l, a]),
                    o.useEffect(
                        () => () => {
                            W(v);
                        },
                        [],
                    ));
                let p = o.useMemo(
                    () => ({
                        onMouseLeave() {
                            d.current = !1;
                        },
                        onFocus(e) {
                            if (d.current) return;
                            let t = (0, u.EW)(e.nativeEvent);
                            if (f && (0, i.vq)(t)) {
                                if (ew() && !e.relatedTarget) {
                                    if (!m.current && !(0, u.$u)(t)) return;
                                } else if (!(0, u.em)(t)) return;
                            }
                            r(!0, e.nativeEvent, 'focus');
                        },
                        onBlur(e) {
                            d.current = !1;
                            let t = e.relatedTarget,
                                n = e.nativeEvent,
                                o = (0, i.vq)(t) && t.hasAttribute(F('focus-guard')) && 'outside' === t.getAttribute('data-type');
                            v.current = window.setTimeout(() => {
                                var e;
                                let l = (0, u.RS)(s.domReference ? s.domReference.ownerDocument : document);
                                (t || l !== s.domReference) &&
                                    ((0, u.gR)(null == (e = c.current.floatingContext) ? void 0 : e.refs.floating.current, l) ||
                                        (0, u.gR)(s.domReference, l) ||
                                        o ||
                                        r(!1, n, 'focus'));
                            });
                        },
                    }),
                    [c, s.domReference, r, f],
                );
                return o.useMemo(() => (a ? { reference: p } : {}), [a, p]);
            }
            function ek(e, t, n) {
                let r = new Map(),
                    o = 'item' === n,
                    u = e;
                if (o && e) {
                    let { [g]: t, [E]: n, ...r } = e;
                    u = r;
                }
                return {
                    ...('floating' === n && { tabIndex: -1, 'data-floating-ui-focusable': '' }),
                    ...u,
                    ...t
                        .map((t) => {
                            let r = t ? t[n] : null;
                            return 'function' == typeof r ? (e ? r(e) : null) : r;
                        })
                        .concat(e)
                        .reduce(
                            (e, t) => (
                                t &&
                                    Object.entries(t).forEach((t) => {
                                        let [n, u] = t;
                                        if (!(o && [g, E].includes(n)))
                                            if (0 === n.indexOf('on')) {
                                                if ((r.has(n) || r.set(n, []), 'function' == typeof u)) {
                                                    var l;
                                                    (null == (l = r.get(n)) || l.push(u),
                                                        (e[n] = function () {
                                                            for (var e, t = arguments.length, o = Array(t), u = 0; u < t; u++) o[u] = arguments[u];
                                                            return null == (e = r.get(n)) ? void 0 : e.map((e) => e(...o)).find((e) => void 0 !== e);
                                                        }));
                                                }
                                            } else e[n] = u;
                                    }),
                                e
                            ),
                            {},
                        ),
                };
            }
            function eS(e) {
                void 0 === e && (e = []);
                let t = e.map((e) => (null == e ? void 0 : e.reference)),
                    n = e.map((e) => (null == e ? void 0 : e.floating)),
                    r = e.map((e) => (null == e ? void 0 : e.item)),
                    u = o.useCallback((t) => ek(t, e, 'reference'), t),
                    l = o.useCallback((t) => ek(t, e, 'floating'), n),
                    i = o.useCallback((t) => ek(t, e, 'item'), r);
                return o.useMemo(() => ({ getReferenceProps: u, getFloatingProps: l, getItemProps: i }), [u, l, i]);
            }
            function eM(e, t, n) {
                switch (e) {
                    case 'vertical':
                        return t;
                    case 'horizontal':
                        return n;
                    default:
                        return t || n;
                }
            }
            function eC(e, t) {
                return eM(t, e === b || e === R, e === h || e === y);
            }
            function eL(e, t, n) {
                return eM(t, e === R, n ? e === h : e === y) || 'Enter' === e || ' ' === e || '' === e;
            }
            function eO(e, t, n) {
                return eM(t, n ? e === h : e === y, e === R);
            }
            function eT(e, t, n, r) {
                return 'both' === t || ('horizontal' === t && r && r > 1) ? 'Escape' === e : eM(t, n ? e === y : e === h, e === b);
            }
            function eA(e, t) {
                let { open: n, onOpenChange: r, elements: l, floatingId: c } = e,
                    {
                        listRef: s,
                        activeIndex: a,
                        onNavigate: f = () => {},
                        enabled: d = !0,
                        selectedIndex: v = null,
                        allowEscape: m = !1,
                        loop: p = !1,
                        nested: g = !1,
                        rtl: E = !1,
                        virtual: b = !1,
                        focusItemOnOpen: w = 'auto',
                        focusItemOnHover: x = !0,
                        openOnArrowKeyDown: k = !0,
                        disabledIndices: S,
                        orientation: M = 'vertical',
                        parentOrientation: C,
                        cols: L = 1,
                        scrollItemIntoView: O = !0,
                        virtualItemRef: T,
                        itemSizes: j,
                        dense: N = !1,
                    } = t,
                    I = (0, u.nd)(l.floating),
                    F = (0, u.SE)(I),
                    W = A(),
                    q = P();
                (0, u.OS)(() => {
                    e.dataRef.current.orientation = M;
                }, [e, M]);
                let D = (0, u.Jt)(() => {
                        f(-1 === J.current ? null : J.current);
                    }),
                    Y = (0, u.WZ)(l.domReference),
                    _ = o.useRef(w),
                    J = o.useRef(null != v ? v : -1),
                    K = o.useRef(null),
                    X = o.useRef(!0),
                    Q = o.useRef(D),
                    Z = o.useRef(!!l.floating),
                    H = o.useRef(n),
                    U = o.useRef(!1),
                    V = o.useRef(!1),
                    G = (0, u.SE)(S),
                    $ = (0, u.SE)(n),
                    z = (0, u.SE)(O),
                    ee = (0, u.SE)(v),
                    [et, en] = o.useState(),
                    [er, eo] = o.useState(),
                    eu = (0, u.Jt)(() => {
                        function e(e) {
                            if (b) {
                                var t;
                                (null != (t = e.id) && t.endsWith('-fui-option') && (e.id = c + '-' + Math.random().toString(16).slice(2, 10)),
                                    en(e.id),
                                    null == q || q.events.emit('virtualfocus', e),
                                    T && (T.current = e));
                            } else B(e, { sync: U.current, preventScroll: !0 });
                        }
                        let t = s.current[J.current],
                            n = V.current;
                        (t && e(t),
                            (U.current ? (e) => e() : requestAnimationFrame)(() => {
                                let r = s.current[J.current] || t;
                                if (!r) return;
                                t || e(r);
                                let o = z.current;
                                o &&
                                    ei &&
                                    (n || !X.current) &&
                                    (null == r.scrollIntoView || r.scrollIntoView('boolean' == typeof o ? { block: 'nearest', inline: 'nearest' } : o));
                            }));
                    });
                ((0, u.OS)(() => {
                    d && (n && l.floating ? _.current && null != v && ((V.current = !0), (J.current = v), D()) : Z.current && ((J.current = -1), Q.current()));
                }, [d, n, l.floating, v, D]),
                    (0, u.OS)(() => {
                        if (d && n && l.floating)
                            if (null == a) {
                                if (((U.current = !1), null != ee.current)) return;
                                if (
                                    (Z.current && ((J.current = -1), eu()),
                                    (!H.current || !Z.current) && _.current && (null != K.current || (!0 === _.current && null == K.current)))
                                ) {
                                    let e = 0,
                                        t = () => {
                                            null == s.current[0]
                                                ? (e < 2 && (e ? requestAnimationFrame : queueMicrotask)(t), e++)
                                                : ((J.current = null == K.current || eL(K.current, M, E) || g ? (0, u.Zb)(s, G.current) : (0, u.vB)(s, G.current)),
                                                  (K.current = null),
                                                  D());
                                        };
                                    t();
                                }
                            } else (0, u.du)(s, a) || ((J.current = a), eu(), (V.current = !1));
                    }, [d, n, l.floating, a, ee, g, s, M, E, D, eu, G]),
                    (0, u.OS)(() => {
                        var e;
                        if (!d || l.floating || !q || b || !Z.current) return;
                        let t = q.nodesRef.current,
                            n = null == (e = t.find((e) => e.id === W)) || null == (e = e.context) ? void 0 : e.elements.floating,
                            r = (0, u.RS)((0, u.YE)(l.floating)),
                            o = t.some((e) => e.context && (0, u.gR)(e.context.elements.floating, r));
                        n && !o && X.current && n.focus({ preventScroll: !0 });
                    }, [d, l.floating, q, W, b]),
                    (0, u.OS)(() => {
                        if (d && q && b && !W)
                            return (
                                q.events.on('virtualfocus', e),
                                () => {
                                    q.events.off('virtualfocus', e);
                                }
                            );
                        function e(e) {
                            (eo(e.id), T && (T.current = e));
                        }
                    }, [d, q, b, W, T]),
                    (0, u.OS)(() => {
                        ((Q.current = D), (H.current = n), (Z.current = !!l.floating));
                    }),
                    (0, u.OS)(() => {
                        n || ((K.current = null), (_.current = w));
                    }, [n, w]));
                let el = null != a,
                    ei = o.useMemo(() => {
                        function e(e) {
                            if (!$.current) return;
                            let t = s.current.indexOf(e);
                            -1 !== t && J.current !== t && ((J.current = t), D());
                        }
                        return {
                            onFocus(t) {
                                let { currentTarget: n } = t;
                                ((U.current = !0), e(n));
                            },
                            onClick: (e) => {
                                let { currentTarget: t } = e;
                                return t.focus({ preventScroll: !0 });
                            },
                            onMouseMove(t) {
                                let { currentTarget: n } = t;
                                ((U.current = !0), (V.current = !1), x && e(n));
                            },
                            onPointerLeave(e) {
                                let { pointerType: t } = e;
                                if (X.current && 'touch' !== t && ((U.current = !0), x && ((J.current = -1), D(), !b))) {
                                    var n;
                                    null == (n = F.current) || n.focus({ preventScroll: !0 });
                                }
                            },
                        };
                    }, [$, F, x, s, D, b]),
                    ec = o.useCallback(() => {
                        var e;
                        return null != C
                            ? C
                            : null == q || null == (e = q.nodesRef.current.find((e) => e.id === W)) || null == (e = e.context) || null == (e = e.dataRef)
                              ? void 0
                              : e.current.orientation;
                    }, [W, q, C]),
                    es = (0, u.Jt)((e) => {
                        if (((X.current = !1), (U.current = !0), 229 === e.which || (!$.current && e.currentTarget === F.current))) return;
                        if (g && eT(e.key, M, E, L)) {
                            (eC(e.key, ec()) || (0, u.jo)(e),
                                r(!1, e.nativeEvent, 'list-navigation'),
                                (0, i.sb)(l.domReference) && (b ? null == q || q.events.emit('virtualfocus', l.domReference) : l.domReference.focus()));
                            return;
                        }
                        let t = J.current,
                            o = (0, u.Zb)(s, S),
                            c = (0, u.vB)(s, S);
                        if ((Y || ('Home' === e.key && ((0, u.jo)(e), (J.current = o), D()), 'End' === e.key && ((0, u.jo)(e), (J.current = c), D())), L > 1)) {
                            let t = j || Array.from({ length: s.current.length }, () => ({ width: 1, height: 1 })),
                                n = (0, u.zf)(t, L, N),
                                r = n.findIndex((e) => null != e && !(0, u.FP)(s, e, S)),
                                l = n.reduce((e, t, n) => (null == t || (0, u.FP)(s, t, S) ? e : n), -1),
                                i =
                                    n[
                                        (0, u.Kg)(
                                            { current: n.map((e) => (null != e ? s.current[e] : null)) },
                                            {
                                                event: e,
                                                orientation: M,
                                                loop: p,
                                                rtl: E,
                                                cols: L,
                                                disabledIndices: (0, u.Y3)(
                                                    [...(('function' != typeof S ? S : null) || s.current.map((e, t) => ((0, u.FP)(s, t, S) ? t : void 0))), void 0],
                                                    n,
                                                ),
                                                minIndex: r,
                                                maxIndex: l,
                                                prevIndex: (0, u.fl)(J.current > c ? o : J.current, t, n, L, e.key === R ? 'bl' : e.key === (E ? h : y) ? 'tr' : 'tl'),
                                                stopEvent: !0,
                                            },
                                        )
                                    ];
                            if ((null != i && ((J.current = i), D()), 'both' === M)) return;
                        }
                        if (eC(e.key, M)) {
                            if (((0, u.jo)(e), n && !b && (0, u.RS)(e.currentTarget.ownerDocument) === e.currentTarget)) {
                                ((J.current = eL(e.key, M, E) ? o : c), D());
                                return;
                            }
                            (eL(e.key, M, E)
                                ? p
                                    ? (J.current = t >= c ? (m && t !== s.current.length ? -1 : o) : (0, u.BF)(s, { startingIndex: t, disabledIndices: S }))
                                    : (J.current = Math.min(c, (0, u.BF)(s, { startingIndex: t, disabledIndices: S })))
                                : p
                                  ? (J.current = t <= o ? (m && -1 !== t ? s.current.length : c) : (0, u.BF)(s, { startingIndex: t, decrement: !0, disabledIndices: S }))
                                  : (J.current = Math.max(o, (0, u.BF)(s, { startingIndex: t, decrement: !0, disabledIndices: S }))),
                                (0, u.du)(s, J.current) && (J.current = -1),
                                D());
                        }
                    }),
                    ea = o.useMemo(() => b && n && el && { 'aria-activedescendant': er || et }, [b, n, el, er, et]),
                    ef = o.useMemo(
                        () => ({
                            'aria-orientation': 'both' === M ? void 0 : M,
                            ...(!Y ? ea : {}),
                            onKeyDown: es,
                            onPointerMove() {
                                X.current = !0;
                            },
                        }),
                        [ea, es, M, Y],
                    ),
                    ed = o.useMemo(() => {
                        function e(e) {
                            'auto' === w && (0, u.YF)(e.nativeEvent) && (_.current = !0);
                        }
                        function t(e) {
                            ((_.current = w), 'auto' === w && (0, u.Pg)(e.nativeEvent) && (_.current = !0));
                        }
                        return {
                            ...ea,
                            onKeyDown(e) {
                                X.current = !1;
                                let t = e.key.startsWith('Arrow'),
                                    o = ['Home', 'End'].includes(e.key),
                                    l = eO(e.key, M, E),
                                    i = eT(e.key, M, E, L),
                                    c = eO(e.key, ec(), E),
                                    a = eC(e.key, M),
                                    f = (g ? c : a) || 'Enter' === e.key || '' === e.key.trim();
                                if (b && n) {
                                    let n = null == q ? void 0 : q.nodesRef.current.find((e) => null == e.parentId),
                                        r = q && n ? (0, u.zG)(q.nodesRef.current, n.id) : null;
                                    if ((t || o) && r && T) {
                                        var d, m, p;
                                        let t = new KeyboardEvent('keydown', { key: e.key, bubbles: !0 });
                                        if (l || i) {
                                            let n = (null == (d = r.context) ? void 0 : d.elements.domReference) === e.currentTarget,
                                                o =
                                                    i && !n
                                                        ? null == (m = r.context)
                                                            ? void 0
                                                            : m.elements.domReference
                                                        : l
                                                          ? s.current.find((e) => (null == e ? void 0 : e.id) === et)
                                                          : null;
                                            o && ((0, u.jo)(e), o.dispatchEvent(t), eo(void 0));
                                        }
                                        if ((a || o) && r.context && r.context.open && r.parentId && e.currentTarget !== r.context.elements.domReference) {
                                            ((0, u.jo)(e), null == (p = r.context.elements.domReference) || p.dispatchEvent(t));
                                            return;
                                        }
                                    }
                                    return es(e);
                                }
                                if (n || k || !t) {
                                    if (f) {
                                        let t = eC(e.key, ec());
                                        K.current = g && t ? null : e.key;
                                    }
                                    if (g) {
                                        c && ((0, u.jo)(e), n ? ((J.current = (0, u.Zb)(s, G.current)), D()) : r(!0, e.nativeEvent, 'list-navigation'));
                                        return;
                                    }
                                    a && (null != v && (J.current = v), (0, u.jo)(e), !n && k ? r(!0, e.nativeEvent, 'list-navigation') : es(e), n && D());
                                }
                            },
                            onFocus() {
                                n && !b && ((J.current = -1), D());
                            },
                            onPointerDown: t,
                            onPointerEnter: t,
                            onMouseDown: e,
                            onClick: e,
                        };
                    }, [et, ea, L, es, G, w, s, g, D, r, n, k, M, ec, E, v, q, b, T]);
                return o.useMemo(() => (d ? { reference: ed, floating: ef, item: ei } : {}), [d, ed, ef, ei]);
            }
            let eP = new Map([
                ['select', 'listbox'],
                ['combobox', 'listbox'],
                ['label', !1],
            ]);
            function ej(e, t) {
                var n, r;
                void 0 === t && (t = {});
                let { open: l, elements: i, floatingId: c } = e,
                    { enabled: s = !0, role: a = 'dialog' } = t,
                    f = M(),
                    d = (null == (n = i.domReference) ? void 0 : n.id) || f,
                    v = o.useMemo(() => {
                        var e;
                        return (null == (e = (0, u.nd)(i.floating)) ? void 0 : e.id) || c;
                    }, [i.floating, c]),
                    m = null != (r = eP.get(a)) ? r : a,
                    p = null != A(),
                    g = o.useMemo(
                        () =>
                            'tooltip' === m || 'label' === a
                                ? { ['aria-' + ('label' === a ? 'labelledby' : 'describedby')]: l ? v : void 0 }
                                : {
                                      'aria-expanded': l ? 'true' : 'false',
                                      'aria-haspopup': 'alertdialog' === m ? 'dialog' : m,
                                      'aria-controls': l ? v : void 0,
                                      ...('listbox' === m && { role: 'combobox' }),
                                      ...('menu' === m && { id: d }),
                                      ...('menu' === m && p && { role: 'menuitem' }),
                                      ...('select' === a && { 'aria-autocomplete': 'none' }),
                                      ...('combobox' === a && { 'aria-autocomplete': 'list' }),
                                  },
                        [m, v, p, l, d, a],
                    ),
                    E = o.useMemo(() => {
                        let e = { id: v, ...(m && { role: m }) };
                        return 'tooltip' === m || 'label' === a ? e : { ...e, ...('menu' === m && { 'aria-labelledby': d }) };
                    }, [m, v, d, a]),
                    h = o.useCallback(
                        (e) => {
                            let { active: t, selected: n } = e,
                                r = { role: 'option', ...(t && { id: v + '-fui-option' }) };
                            switch (a) {
                                case 'select':
                                case 'combobox':
                                    return { ...r, 'aria-selected': n };
                            }
                            return {};
                        },
                        [v, a],
                    );
                return o.useMemo(() => (s ? { reference: g, floating: E, item: h } : {}), [s, g, E, h]);
            }
            let eN = (e) => e.replace(/[A-Z]+(?![a-z])|[A-Z]/g, (e, t) => (t ? '-' : '') + e.toLowerCase());
            function eI(e, t) {
                return 'function' == typeof e ? e(t) : e;
            }
            function eF(e, t) {
                void 0 === t && (t = {});
                let {
                        open: n,
                        elements: { floating: r },
                    } = e,
                    { duration: l = 250 } = t,
                    i = ('number' == typeof l ? l : l.close) || 0,
                    [c, a] = o.useState('unmounted'),
                    f = (function (e, t) {
                        let [n, r] = o.useState(e);
                        return (
                            e && !n && r(!0),
                            o.useEffect(() => {
                                if (!e && n) {
                                    let e = setTimeout(() => r(!1), t);
                                    return () => clearTimeout(e);
                                }
                            }, [e, n, t]),
                            n
                        );
                    })(n, i);
                return (
                    f || 'close' !== c || a('unmounted'),
                    (0, u.OS)(() => {
                        if (r) {
                            if (n) {
                                a('initial');
                                let e = requestAnimationFrame(() => {
                                    s.flushSync(() => {
                                        a('open');
                                    });
                                });
                                return () => {
                                    cancelAnimationFrame(e);
                                };
                            }
                            a('close');
                        }
                    }, [n, r]),
                    { isMounted: f, status: c }
                );
            }
            function eW(e, t) {
                void 0 === t && (t = {});
                let { initial: n = { opacity: 0 }, open: r, close: l, common: i, duration: c = 250 } = t,
                    s = e.placement,
                    a = s.split('-')[0],
                    f = o.useMemo(() => ({ side: a, placement: s }), [a, s]),
                    d = 'number' == typeof c,
                    v = (d ? c : c.open) || 0,
                    m = (d ? c : c.close) || 0,
                    [p, g] = o.useState(() => ({ ...eI(i, f), ...eI(n, f) })),
                    { isMounted: E, status: h } = eF(e, { duration: c }),
                    y = (0, u.SE)(n),
                    b = (0, u.SE)(r),
                    R = (0, u.SE)(l),
                    w = (0, u.SE)(i);
                return (
                    (0, u.OS)(() => {
                        let e = eI(y.current, f),
                            t = eI(R.current, f),
                            n = eI(w.current, f),
                            r = eI(b.current, f) || Object.keys(e).reduce((e, t) => ((e[t] = ''), e), {});
                        if (
                            ('initial' === h && g((t) => ({ transitionProperty: t.transitionProperty, ...n, ...e })),
                            'open' === h && g({ transitionProperty: Object.keys(r).map(eN).join(','), transitionDuration: v + 'ms', ...n, ...r }),
                            'close' === h)
                        ) {
                            let r = t || e;
                            g({ transitionProperty: Object.keys(r).map(eN).join(','), transitionDuration: m + 'ms', ...n, ...r });
                        }
                    }, [m, R, y, b, w, v, h, f]),
                    { isMounted: E, styles: p }
                );
            }
            function eq(e, t) {
                var n;
                let { open: r, dataRef: l } = e,
                    {
                        listRef: i,
                        activeIndex: c,
                        onMatch: s,
                        onTypingChange: a,
                        enabled: f = !0,
                        findMatch: d = null,
                        resetMs: v = 750,
                        ignoreKeys: m = [],
                        selectedIndex: p = null,
                    } = t,
                    g = o.useRef(-1),
                    E = o.useRef(''),
                    h = o.useRef(null != (n = null != p ? p : c) ? n : -1),
                    y = o.useRef(null),
                    b = (0, u.Jt)(s),
                    R = (0, u.Jt)(a),
                    w = (0, u.SE)(d),
                    x = (0, u.SE)(m);
                ((0, u.OS)(() => {
                    r && (W(g), (y.current = null), (E.current = ''));
                }, [r]),
                    (0, u.OS)(() => {
                        if (r && '' === E.current) {
                            var e;
                            h.current = null != (e = null != p ? p : c) ? e : -1;
                        }
                    }, [r, p, c]));
                let k = (0, u.Jt)((e) => {
                        e ? l.current.typing || ((l.current.typing = e), R(e)) : l.current.typing && ((l.current.typing = e), R(e));
                    }),
                    S = (0, u.Jt)((e) => {
                        function t(e, t, n) {
                            let r = w.current ? w.current(t, n) : t.find((e) => (null == e ? void 0 : e.toLocaleLowerCase().indexOf(n.toLocaleLowerCase())) === 0);
                            return r ? e.indexOf(r) : -1;
                        }
                        let n = i.current;
                        if (
                            (E.current.length > 0 && ' ' !== E.current[0] && (-1 === t(n, n, E.current) ? k(!1) : ' ' === e.key && (0, u.jo)(e)),
                            null == n || x.current.includes(e.key) || 1 !== e.key.length || e.ctrlKey || e.metaKey || e.altKey)
                        )
                            return;
                        (r && ' ' !== e.key && ((0, u.jo)(e), k(!0)),
                            n.every((e) => {
                                var t, n;
                                return !e || (null == (t = e[0]) ? void 0 : t.toLocaleLowerCase()) !== (null == (n = e[1]) ? void 0 : n.toLocaleLowerCase());
                            }) &&
                                E.current === e.key &&
                                ((E.current = ''), (h.current = y.current)),
                            (E.current += e.key),
                            W(g),
                            (g.current = window.setTimeout(() => {
                                ((E.current = ''), (h.current = y.current), k(!1));
                            }, v)));
                        let o = h.current,
                            l = t(n, [...n.slice((o || 0) + 1), ...n.slice(0, (o || 0) + 1)], E.current);
                        -1 !== l ? (b(l), (y.current = l)) : ' ' !== e.key && ((E.current = ''), k(!1));
                    }),
                    M = o.useMemo(() => ({ onKeyDown: S }), [S]),
                    C = o.useMemo(
                        () => ({
                            onKeyDown: S,
                            onKeyUp(e) {
                                ' ' === e.key && k(!1);
                            },
                        }),
                        [S, k],
                    );
                return o.useMemo(() => (f ? { reference: M, floating: C } : {}), [f, M, C]);
            }
            function eD(e, t) {
                let [n, r] = e,
                    o = !1,
                    u = t.length;
                for (let e = 0, l = u - 1; e < u; l = e++) {
                    let [u, i] = t[e] || [0, 0],
                        [c, s] = t[l] || [0, 0];
                    i >= r != s >= r && n <= ((c - u) * (r - i)) / (s - i) + u && (o = !o);
                }
                return o;
            }
            function eY(e) {
                void 0 === e && (e = {});
                let { buffer: t = 0.5, blockPointerEvents: n = !1, requireIntent: r = !0 } = e,
                    o = { current: -1 },
                    u = !1,
                    l = null,
                    c = null,
                    s = 'undefined' != typeof performance ? performance.now() : 0,
                    a = (e) => {
                        let { x: n, y: a, placement: f, elements: d, onClose: v, nodeId: m, tree: p } = e;
                        return function (e) {
                            function g() {
                                (W(o), v());
                            }
                            if ((W(o), !d.domReference || !d.floating || null == f || null == n || null == a)) return;
                            let { clientX: E, clientY: h } = e,
                                y = [E, h],
                                b = 'composedPath' in e ? e.composedPath()[0] : e.target,
                                R = 'mouseleave' === e.type,
                                w = K(d.floating, b),
                                x = K(d.domReference, b),
                                k = d.domReference.getBoundingClientRect(),
                                S = d.floating.getBoundingClientRect(),
                                M = f.split('-')[0],
                                C = n > S.right - S.width / 2,
                                L = a > S.bottom - S.height / 2,
                                O = y[0] >= k.x && y[0] <= k.x + k.width && y[1] >= k.y && y[1] <= k.y + k.height,
                                T = S.width > k.width,
                                A = S.height > k.height,
                                P = (T ? k : S).left,
                                j = (T ? k : S).right,
                                N = (A ? k : S).top,
                                I = (A ? k : S).bottom;
                            if (w && ((u = !0), !R)) return;
                            if ((x && (u = !1), x && !R)) {
                                u = !0;
                                return;
                            }
                            if (
                                (R && (0, i.vq)(e.relatedTarget) && K(d.floating, e.relatedTarget)) ||
                                (p &&
                                    (function e(t, n, r) {
                                        return (
                                            void 0 === r && (r = !0),
                                            t
                                                .filter((e) => {
                                                    var t;
                                                    return e.parentId === n && (!r || (null == (t = e.context) ? void 0 : t.open));
                                                })
                                                .flatMap((n) => [n, ...e(t, n.id, r)])
                                        );
                                    })(p.nodesRef.current, m).length)
                            )
                                return;
                            if (
                                ('top' === M && a >= k.bottom - 1) ||
                                ('bottom' === M && a <= k.top + 1) ||
                                ('left' === M && n >= k.right - 1) ||
                                ('right' === M && n <= k.left + 1)
                            )
                                return g();
                            let F = [];
                            switch (M) {
                                case 'top':
                                    F = [
                                        [P, k.top + 1],
                                        [P, S.bottom - 1],
                                        [j, S.bottom - 1],
                                        [j, k.top + 1],
                                    ];
                                    break;
                                case 'bottom':
                                    F = [
                                        [P, S.top + 1],
                                        [P, k.bottom - 1],
                                        [j, k.bottom - 1],
                                        [j, S.top + 1],
                                    ];
                                    break;
                                case 'left':
                                    F = [
                                        [S.right - 1, I],
                                        [S.right - 1, N],
                                        [k.left + 1, N],
                                        [k.left + 1, I],
                                    ];
                                    break;
                                case 'right':
                                    F = [
                                        [k.right - 1, I],
                                        [k.right - 1, N],
                                        [S.left + 1, N],
                                        [S.left + 1, I],
                                    ];
                            }
                            if (!eD([E, h], F)) {
                                if (u && !O) return g();
                                if (!R && r) {
                                    let t = (function (e, t) {
                                        let n = performance.now(),
                                            r = n - s;
                                        if (null === l || null === c || 0 === r) return ((l = e), (c = t), (s = n), null);
                                        let o = e - l,
                                            u = t - c,
                                            i = Math.sqrt(o * o + u * u);
                                        return ((l = e), (c = t), (s = n), i / r);
                                    })(e.clientX, e.clientY);
                                    if (null !== t && t < 0.1) return g();
                                }
                                eD(
                                    [E, h],
                                    (function (e) {
                                        let [n, r] = e;
                                        switch (M) {
                                            case 'top': {
                                                let e = [
                                                    [S.left, C || T ? S.bottom - t : S.top],
                                                    [S.right, C ? (T ? S.bottom - t : S.top) : S.bottom - t],
                                                ];
                                                return [
                                                    [T ? n + t / 2 : C ? n + 4 * t : n - 4 * t, r + t + 1],
                                                    [T ? n - t / 2 : C ? n + 4 * t : n - 4 * t, r + t + 1],
                                                    ...e,
                                                ];
                                            }
                                            case 'bottom': {
                                                let e = [
                                                    [S.left, C || T ? S.top + t : S.bottom],
                                                    [S.right, C ? (T ? S.top + t : S.bottom) : S.top + t],
                                                ];
                                                return [[T ? n + t / 2 : C ? n + 4 * t : n - 4 * t, r - t], [T ? n - t / 2 : C ? n + 4 * t : n - 4 * t, r - t], ...e];
                                            }
                                            case 'left':
                                                return [
                                                    [L || A ? S.right - t : S.left, S.top],
                                                    [L ? (A ? S.right - t : S.left) : S.right - t, S.bottom],
                                                    [n + t + 1, A ? r + t / 2 : L ? r + 4 * t : r - 4 * t],
                                                    [n + t + 1, A ? r - t / 2 : L ? r + 4 * t : r - 4 * t],
                                                ];
                                            case 'right': {
                                                let e = [
                                                    [L || A ? S.left + t : S.right, S.top],
                                                    [L ? (A ? S.left + t : S.right) : S.left + t, S.bottom],
                                                ];
                                                return [[n - t, A ? r + t / 2 : L ? r + 4 * t : r - 4 * t], [n - t, A ? r - t / 2 : L ? r + 4 * t : r - 4 * t], ...e];
                                            }
                                        }
                                    })([n, a]),
                                )
                                    ? !u && r && (o.current = window.setTimeout(g, 40))
                                    : g();
                            }
                        };
                    };
                return ((a.__options = { blockPointerEvents: n }), a);
            }
        },
    },
]);

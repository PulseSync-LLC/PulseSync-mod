(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2837, 7026],
    {
        12323: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => o });
            var n = r(88793),
                i = r(18755),
                a = r(53548),
                o = (e, t = 'vertical') => {
                    let [r, o] = (0, a.useState)(0),
                        [s, l] = (0, a.useState)(!1);
                    (0, a.useEffect)(() => {
                        let n = e.current?.offsetHeight;
                        !r && n && 'vertical' === t && o(n);
                    }, [r, t, e]);
                    let c = (0, i.c)(() => {
                        let n = e.current;
                        n && ('horizontal' === t && l(n.scrollWidth > n.clientWidth), 'vertical' === t && l(n.offsetHeight > 0 && r < n.scrollHeight));
                    });
                    return ((0, n.s)(c, e), { isTruncated: s });
                };
        },
        14231: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            var n = r(31907);
            let i = (0, r(26304).A)(function (e, t, r) {
                (0, n.A)(e, t, r);
            });
        },
        14965: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => n });
            class n extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: r = 'E_INTERNAL', data: i = {}, ...a } = t,
                        o = e || 'Internal error';
                    (super(o, a), (this.message = o), (this.code = r), (this.data = i), (this.stack = Error(o).stack), Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        16873: (e, t, r) => {
            'use strict';
            ((t.TV = function (e, t) {
                let { skeletonId: r = '', mainObjectType: a = i.DomainObjectType.NonApplicable, mainObjectId: o = '' } = t,
                    s = (0, n.makeMetaParams)(1),
                    l = { ...t, skeletonId: r, mainObjectType: a, mainObjectId: o, _meta: s };
                e.trackEvent('Tab.Opened', l);
            }),
                (t.hc = function (e, t) {
                    let { skeletonId: r = '', mainObjectType: a = i.DomainObjectType.NonApplicable, mainObjectId: o = '' } = t,
                        s = (0, n.makeMetaParams)(1),
                        l = { ...t, skeletonId: r, mainObjectType: a, mainObjectId: o, _meta: s };
                    e.trackEvent('Tab.Loaded', l);
                }));
            let n = r(69194),
                i = r(80822);
        },
        17533: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => d });
            var n = r(53548),
                i = r(97342),
                a = r(58779),
                o = r(21450),
                s = r(98504),
                l = r(64179),
                c = r(21646),
                u = r(61647);
            let d = (0, a.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(o.I),
                    { hash: t } = (0, l.g)(),
                    { screen: r, tab: a } = (0, c.j)();
                return (0, u.c)((n) => {
                    e &&
                        r &&
                        void 0 !== t &&
                        (0, i.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            skeletonId: r.skeletonId,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            ...(a ?? s.Ve),
                        });
                });
            });
        },
        21891: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => s });
            var n = r(44815),
                i = r(83169),
                a = r(19642),
                o = r(30918);
            let s = function (e, t, r) {
                if (!(0, o.A)(r)) return !1;
                var s = typeof t;
                return ('number' == s ? !!((0, i.A)(r) && (0, a.A)(t, r.length)) : 'string' == s && t in r) && (0, n.A)(r[t], e);
            };
        },
        24842: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            let n = function (e, t, r) {
                switch (r.length) {
                    case 0:
                        return e.call(t);
                    case 1:
                        return e.call(t, r[0]);
                    case 2:
                        return e.call(t, r[0], r[1]);
                    case 3:
                        return e.call(t, r[0], r[1], r[2]);
                }
                return e.apply(t, r);
            };
            var i = Math.max;
            let a = function (e, t, r) {
                return (
                    (t = i(void 0 === t ? e.length - 1 : t, 0)),
                    function () {
                        for (var a = arguments, o = -1, s = i(a.length - t, 0), l = Array(s); ++o < s;) l[o] = a[t + o];
                        o = -1;
                        for (var c = Array(t + 1); ++o < t;) c[o] = a[o];
                        return ((c[t] = r(l)), n(e, this, c));
                    }
                );
            };
        },
        26304: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            var n = r(71029),
                i = r(21891);
            let a = function (e) {
                return (0, n.A)(function (t, r) {
                    var n = -1,
                        a = r.length,
                        o = a > 1 ? r[a - 1] : void 0,
                        s = a > 2 ? r[2] : void 0;
                    for (
                        o = e.length > 3 && 'function' == typeof o ? (a--, o) : void 0,
                            s && (0, i.A)(r[0], r[1], s) && ((o = a < 3 ? void 0 : o), (a = 1)),
                            t = Object(t);
                        ++n < a;
                    ) {
                        var l = r[n];
                        l && e(t, l, n, o);
                    }
                    return t;
                });
            };
        },
        26604: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => v });
            var n = r(53548),
                i = r(16873),
                a = r(58779),
                o = r(98504),
                s = r(21450),
                l = r(68573),
                c = r(64179),
                u = r(21646),
                d = r(61647);
            let v = (0, a.n)({ event: 'Tab.Loaded', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(s.I),
                    { hash: t } = (0, c.g)(),
                    { screen: r, tab: a } = (0, u.j)(),
                    v = (0, n.useContext)(l.k)?.session;
                return (0, d.c)(({ tabId: n = a?.tabId ?? o.w, tabPos: s = a?.tabPos ?? o.Vn, isTabSelectedByDefault: l = a?.isTabSelectedByDefault ?? o.p6 } = {}) => {
                    e &&
                        r?.pageId &&
                        v &&
                        void 0 !== t &&
                        v.loadTab(n, () =>
                            (0, i.hc)(e, {
                                hash: t,
                                pageId: r.pageId,
                                skeletonId: r.skeletonId,
                                mainObjectId: r.mainObjectId,
                                mainObjectType: r.mainObjectType,
                                tabId: n,
                                tabPos: s,
                                isTabSelectedByDefault: l,
                            }),
                        );
                });
            });
        },
        26732: (e, t, r) => {
            'use strict';
            r.d(t, { h: () => s });
            var n = r(88800),
                i = r(53548),
                a = r(58779),
                o = r(6244);
            let s = (0, a.B)(
                { kind: 'provider', requiredProps: ['tabId', 'tabPos', 'isTabSelectedByDefault'], scope: 'tab' },
                ({ children: e, isTabSelectedByDefault: t, tabId: r, tabPos: a }) => {
                    let s = (0, i.useMemo)(() => ({ isTabSelectedByDefault: t, tabId: r, tabPos: a }), [t, r, a]);
                    return (0, n.jsx)(o.F, { value: s, children: e });
                },
            );
        },
        31907: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => L });
            var n = r(28379),
                i = r(83367),
                a = r(44815);
            let o = function (e, t, r) {
                ((void 0 === r || (0, a.A)(e[t], r)) && (void 0 !== r || t in e)) || (0, i.A)(e, t, r);
            };
            var s = r(94729),
                l = r(41321),
                c = r(26630),
                u = r(92520),
                d = r(64824),
                v = r(84434),
                f = r(88710),
                p = r(48846),
                h = r(61759),
                b = r(7865),
                m = r(30918),
                g = r(57276),
                I = r(64664);
            let y = function (e, t) {
                if (('constructor' !== t || 'function' != typeof e[t]) && '__proto__' != t) return e[t];
            };
            var A = r(64724),
                E = r(45170);
            let O = function (e, t, r, n, i, a, s) {
                    var O = y(e, r),
                        L = y(t, r),
                        _ = s.get(L);
                    if (_) return void o(e, r, _);
                    var T = a ? a(O, L, r + '', e, t, s) : void 0,
                        C = void 0 === T;
                    if (C) {
                        var w = (0, f.A)(L),
                            P = !w && (0, h.A)(L),
                            N = !w && !P && (0, I.A)(L);
                        ((T = L), w || P || N)
                            ? (0, f.A)(O)
                                ? (T = O)
                                : (0, p.A)(O)
                                  ? (T = (0, u.A)(O))
                                  : P
                                    ? ((C = !1), (T = (0, l.A)(L, !0)))
                                    : N
                                      ? ((C = !1), (T = (0, c.A)(L, !0)))
                                      : (T = [])
                            : (0, g.A)(L) || (0, v.A)(L)
                              ? ((T = O), (0, v.A)(O))
                                  ? (T = (0, A.A)(O, (0, E.A)(O)))
                                  : (!(0, m.A)(O) || (0, b.A)(O)) && (T = (0, d.A)(L))
                              : (C = !1);
                    }
                    (C && (s.set(L, T), i(T, L, n, a, s), s.delete(L)), o(e, r, T));
                },
                L = function e(t, r, i, a, l) {
                    t !== r &&
                        (0, s.A)(
                            r,
                            function (s, c) {
                                if ((l || (l = new n.A()), (0, m.A)(s))) O(t, r, c, i, e, a, l);
                                else {
                                    var u = a ? a(y(t, c), s, c + '', t, r, l) : void 0;
                                    (void 0 === u && (u = s), o(t, c, u));
                                }
                            },
                            E.A,
                        );
                };
        },
        34431: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => a });
            var n = r(53548),
                i = r(61013),
                a = (e) => {
                    let [t, r] = (0, n.useState)(!0),
                        [a, o] = (0, n.useState)(!0),
                        s = () => {
                            let t = e?.current;
                            t && (r(0 === t.scrollLeft), o(t.scrollWidth - t.scrollLeft <= t.offsetWidth + 10));
                        };
                    ((0, n.useEffect)(() => {
                        s();
                    }, [e, s]),
                        (0, n.useEffect)(() => {
                            let t = e?.current;
                            return (
                                t?.addEventListener('scroll', s),
                                window.addEventListener('resize', s),
                                () => {
                                    (t?.removeEventListener('scroll', s), window.removeEventListener('resize', s));
                                }
                            );
                        }, [e, s]));
                    let l = (0, n.useMemo)(
                        () =>
                            (0, i.A)(
                                () => {
                                    e && e.current && (e.current.scrollLeft += e.current.offsetWidth / 2);
                                },
                                420,
                                { trailing: !1 },
                            ),
                        [e],
                    );
                    return {
                        swipeBackward: (0, n.useMemo)(
                            () =>
                                (0, i.A)(
                                    () => {
                                        e && e.current && (e.current.scrollLeft -= e.current.offsetWidth / 2);
                                    },
                                    420,
                                    { trailing: !1 },
                                ),
                            [e],
                        ),
                        swipeForward: l,
                        shouldBackwardButtonBeDisabled: t,
                        shouldForwardButtonBeDisabled: a,
                        shouldHideControls: t && a,
                    };
                };
        },
        38528: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => d });
            var n = r(53548),
                i = r(16873),
                a = r(58779),
                o = r(98504),
                s = r(21450),
                l = r(64179),
                c = r(21646),
                u = r(61647);
            let d = (0, a.n)({ event: 'Tab.Opened', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(s.I),
                    { hash: t } = (0, l.g)(),
                    { screen: r, tab: a } = (0, c.j)();
                return (0, u.c)(({ tabId: n = a?.tabId ?? o.w, tabPos: s = a?.tabPos ?? o.Vn, isTabSelectedByDefault: l = a?.isTabSelectedByDefault ?? o.p6 } = {}) => {
                    e &&
                        r?.pageId &&
                        void 0 !== t &&
                        (0, i.TV)(e, {
                            hash: t,
                            pageId: r.pageId,
                            skeletonId: r.skeletonId,
                            mainObjectId: r.mainObjectId,
                            mainObjectType: r.mainObjectType,
                            tabId: n,
                            tabPos: s,
                            isTabSelectedByDefault: l,
                        });
                });
            });
        },
        48686: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => l });
            var n = r(53548),
                i = r(58779),
                a = r(64179),
                o = r(51360),
                s = r(74304);
            let l = (0, i.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, n.useRef)(!1),
                    r = (0, o.N)(),
                    { hash: i } = (0, a.g)(),
                    l = (0, s.w)(),
                    c = (0, n.useMemo)(() => (l ? r.createBlockReporter(l.snapshot) : null), [r, l]);
                (0, n.useEffect)(() => {
                    e && l && c && !t.current && c.loaded({ objectsCount: l.snapshot.block.objectsCount, viewUuid: l.block.loadedSession.start() }) && (t.current = !0);
                }, [e, i, c, l]);
            });
        },
        48846: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            var n = r(83169),
                i = r(50273);
            let a = function (e) {
                return (0, i.A)(e) && (0, n.A)(e);
            };
        },
        58205: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => f });
            var n = r(18755),
                i = r(662),
                a = r(87819),
                o = r(25005),
                s = r(12540),
                l = r(53548),
                c = r(88800),
                u = { root: '_root_1d8u0_1', item: '_item_1d8u0_54' },
                d = (e) => {
                    let { className: t, itemClassName: r, children: n, ref: i, role: a, ...o } = e;
                    return (0, c.jsx)('ol', {
                        ref: i,
                        className: (0, s.t)(u.root, t),
                        ...o,
                        role: null != a ? a : 'list',
                        children: l.Children.map(n, (e) => (0, c.jsx)('li', { className: (0, s.t)(u.item, r), children: e })),
                    });
                },
                v = (e) => {
                    let {
                            ref: t,
                            children: r,
                            autoplay: { enabled: s, delay: u, stopOnMouseEnter: v, stopOnFocusIn: f, stopOnInteraction: p },
                            onPointerEnter: h,
                            onPointerLeave: b,
                            onPointerDown: m,
                            onPointerUp: g,
                            onPointerCancel: I,
                            onFocus: y,
                            onBlur: A,
                            onScroll: E,
                            onScrollEnd: O,
                            ...L
                        } = e,
                        { state: _, toggleTrue: T, toggleFalse: C } = (0, o.e)(!1),
                        { state: w, toggleTrue: P, toggleFalse: N } = (0, o.e)(!1),
                        { state: k, setState: x, toggleFalse: S } = (0, o.e)(!1),
                        { state: j, setState: B } = (0, o.e)(!1),
                        { state: D, setState: M } = (0, o.e)(!1),
                        { state: V, toggleTrue: R, toggleFalse: F } = (0, o.e)(!1),
                        { state: G, toggleTrue: X } = (0, o.e)(!1),
                        { state: W, setState: z } = (0, o.e)(!1),
                        U = (0, l.useRef)(null),
                        q = (0, a.SV)([U, t]),
                        H = ((e) => {
                            let t = (0, l.useRef)(void 0),
                                r = (0, n.c)(e);
                            return (
                                (0, l.useEffect)(() => () => clearTimeout(t.current), []),
                                (0, n.c)((e) => {
                                    'onscrollend' in e || (clearTimeout(t.current), (t.current = setTimeout(r, 200)));
                                })
                            );
                        })(F),
                        Y = l.Children.count(r),
                        $ = s && Y > 1 && j && D && !W && !((v && k) || (f && _) || (p && G) || w || V),
                        J = (0, n.c)((e) => {
                            (x('mouse' === e.pointerType), null == h || h(e));
                        }),
                        K = (0, n.c)((e) => {
                            (S(), N(), null == b || b(e));
                        }),
                        Q = (0, n.c)((e) => {
                            (P(), X(), null == m || m(e));
                        }),
                        Z = (0, n.c)((e) => {
                            (N(), null == g || g(e));
                        }),
                        ee = (0, n.c)((e) => {
                            (N(), null == I || I(e));
                        }),
                        et = (0, n.c)((e) => {
                            (w || T(), null == y || y(e));
                        }),
                        er = (0, n.c)((e) => {
                            (e.currentTarget.contains(e.relatedTarget) || C(), null == A || A(e));
                        }),
                        en = (0, n.c)((e) => {
                            (R(), H(e.currentTarget), null == E || E(e));
                        }),
                        ei = (0, n.c)((e) => {
                            (F(), null == O || O(e));
                        });
                    return (
                        (0, l.useEffect)(() => {
                            let e = matchMedia('(prefers-reduced-motion: reduce)'),
                                t = () => z(e.matches);
                            return (t(), e.addEventListener('change', t), () => e.removeEventListener('change', t));
                        }, [z]),
                        (0, l.useEffect)(() => {
                            let e = U.current;
                            if (!e) return;
                            let t = (0, i.Gv)((e) => {
                                B(e.isIntersecting && e.intersectionRatio > 0);
                            });
                            return (t.observe(e), () => t.disconnect());
                        }, [U, B]),
                        (0, l.useEffect)(() => {
                            let e = () => M('visible' === document.visibilityState);
                            return (document.addEventListener('visibilitychange', e), e(), () => document.removeEventListener('visibilitychange', e));
                        }, [M]),
                        (0, l.useEffect)(() => {
                            let e = U.current;
                            if (!e || !$) return;
                            let t = setInterval(() => {
                                let r = ((e) => {
                                    let t = e.scrollWidth - e.clientWidth;
                                    if (t <= 1) return;
                                    let r = getComputedStyle(e),
                                        n = parseFloat(r.scrollPaddingLeft) || 0,
                                        i = parseFloat(r.scrollPaddingRight) || 0,
                                        a = e.getBoundingClientRect().left + e.clientLeft,
                                        o = 0;
                                    for (let r of e.children) {
                                        let s = r.getBoundingClientRect(),
                                            l = getComputedStyle(r).scrollSnapAlign,
                                            c = s.left - a + e.scrollLeft,
                                            u = Math.max(0, Math.min(t, 'center' === l ? c + s.width / 2 - (e.clientWidth + n - i) / 2 : c - n));
                                        if (u > e.scrollLeft + 1) {
                                            o = u;
                                            break;
                                        }
                                    }
                                    if (!(1 >= Math.abs(o - e.scrollLeft))) return o;
                                })(e);
                                void 0 !== r && (clearInterval(t), R(), e.scrollTo({ left: r, behavior: 'smooth' }));
                            }, u);
                            return () => clearInterval(t);
                        }, [U, u, $, Y, R]),
                        (0, c.jsx)(d, {
                            ref: q,
                            ...L,
                            onPointerEnter: J,
                            onPointerLeave: K,
                            onPointerDown: Q,
                            onPointerUp: Z,
                            onPointerCancel: ee,
                            onFocus: et,
                            onBlur: er,
                            onScroll: en,
                            onScrollEnd: ei,
                            children: r,
                        })
                    );
                },
                f = (e) => {
                    let { autoplay: t, ...r } = e;
                    return t ? (0, c.jsx)(v, { ...r, autoplay: t }) : (0, c.jsx)(d, { ...r });
                };
        },
        62016: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => s });
            var n = r(89028),
                i = r(86763),
                a = n.A
                    ? function (e, t) {
                          return (0, n.A)(e, 'toString', {
                              configurable: !0,
                              enumerable: !1,
                              value: function () {
                                  return t;
                              },
                              writable: !0,
                          });
                      }
                    : i.A,
                o = Date.now;
            let s = (function (e) {
                var t = 0,
                    r = 0;
                return function () {
                    var n = o(),
                        i = 16 - (n - r);
                    if (((r = n), i > 0)) {
                        if (++t >= 800) return arguments[0];
                    } else t = 0;
                    return e.apply(void 0, arguments);
                };
            })(a);
        },
        62837: (e, t, r) => {
            'use strict';
            r.d(t, { AS: () => v, Yw: () => n, JU: () => i, DQ: () => h, Ve: () => b, X1: () => u });
            var n,
                i,
                a = r(43297),
                o = (function () {
                    function e(e) {
                        ((this.observableValue = (0, a.vP)(e)), (this.prevValueByListener = new Map()));
                    }
                    return (
                        Object.defineProperty(e.prototype, 'value', {
                            get: function () {
                                return this.observableValue.value;
                            },
                            set: function (e) {
                                this.observableValue.value = e;
                            },
                            enumerable: !1,
                            configurable: !0,
                        }),
                        (e.prototype.onChange = function (e, t) {
                            var r = this;
                            void 0 === t && (t = { skipFirstChange: !1 });
                            var n = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (i) {
                                    if (i !== r.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && n) {
                                            n = !1;
                                            return;
                                        }
                                        (r.prevValueByListener.set(e, i), e(i));
                                    }
                                })
                            );
                        }),
                        e
                    );
                })();
            !(function () {
                function e(e) {
                    ((this.observableValue = (0, a.EW)(e)), (this.prevValueByListener = new Map()));
                }
                (Object.defineProperty(e.prototype, 'value', {
                    get: function () {
                        return this.observableValue.value;
                    },
                    enumerable: !1,
                    configurable: !0,
                }),
                    (e.prototype.onChange = function (e, t) {
                        var r = this;
                        void 0 === t && (t = { skipFirstChange: !1 });
                        var n = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (i) {
                                if (i !== r.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && n) {
                                        n = !1;
                                        return;
                                    }
                                    (r.prevValueByListener.set(e, i), e(i));
                                }
                            })
                        );
                    }));
            })();
            var s = r(14965);
            class l extends s.t {
                name = 'DisclaimerDictionaryLoadError';
                constructor(e) {
                    (super('Failed to load disclaimer dictionary', { code: 'E_DISCLAIMER_DICTIONARY_LOAD', cause: e, data: { valueType: typeof e } }),
                        Object.setPrototypeOf(this, l.prototype));
                }
            }
            class c extends s.t {
                name = 'DisclaimerNotFoundError';
                disclaimerId;
                retryAttempted;
                constructor(e, t) {
                    (super(`Disclaimer with id "${e}" not found${t ? ' after retry' : ''}`, {
                        code: 'E_DISCLAIMER_NOT_FOUND',
                        data: { disclaimerId: e, retryAttempted: t },
                    }),
                        (this.disclaimerId = e),
                        (this.retryAttempted = t),
                        Object.setPrototypeOf(this, c.prototype));
                }
            }
            // for PulseSync: BEGIN register substituted-track badge variants
            !(function (e) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((e.MODAL = 'modal'),
                    (e.FOREIGN_AGENT = 'foreignAgent'),
                    (e.INFORMATIONAL = 'informational'),
                    (e.AGE_18 = 'age18'),
                    (e.EXPLICIT = 'explicit'),
                    (e.DESCRIPTION_TEXT = 'descriptionText'),
                    (e.AGE_12_ICON = 'age12Icon'),
                    (e.AGE_16_ICON = 'age16Icon'),
                    (e.AGE_18_ICON = 'age18Icon'),
                    (e.EXPLICIT_ICON = 'explicitIcon'),
                    (e.EXCLAMATION_ICON = 'exclamationIcon'),
                    (e.SUBSTITUTED_ICON = 'substitutedIcon'));
                // for PulseSync: END substituted-track enum extension
            })(n || (n = {}));
            // for PulseSync: END register substituted-track badge variants
            let u = (e) => {
                    let t = [];
                    for (let r of e) {
                        let [e, n] = r.split(':');
                        e && n && t.push({ type: e, id: n });
                    }
                    return t;
                },
                d = (e, t) => u(e).filter((e) => e.type === t);
            class v {
                items;
                isLoading;
                error;
                dataSource;
                itemsObservable;
                isLoadingObservable;
                errorObservable;
                loadingPromise;
                isDestroyed;
                constructor(e) {
                    ((this.dataSource = e.dataSource),
                        (this.itemsObservable = new o(null)),
                        (this.isLoadingObservable = new o(!1)),
                        (this.errorObservable = new o(null)),
                        (this.loadingPromise = null),
                        (this.isDestroyed = !1),
                        (this.items = this.itemsObservable),
                        (this.isLoading = this.isLoadingObservable),
                        (this.error = this.errorObservable));
                }
                async load() {
                    if (this.isDestroyed) return;
                    if (this.loadingPromise) return void (await this.loadingPromise);
                    ((this.isLoadingObservable.value = !0), (this.errorObservable.value = null));
                    let e = this.dataSource
                        .loadAll()
                        .then((e) => {
                            this.isDestroyed || ((this.itemsObservable.value = e), (this.isLoadingObservable.value = !1));
                        })
                        .catch((e) => {
                            let t = e instanceof Error ? e : new l(e);
                            throw (!1 === this.isDestroyed && ((this.errorObservable.value = t), (this.isLoadingObservable.value = !1)), t);
                        })
                        .finally(() => {
                            this.loadingPromise = null;
                        });
                    ((this.loadingPromise = e), await e);
                }
                async getById(e) {
                    let t = this.findItemById(e);
                    return t || (await this.load(), this.findItemById(e));
                }
                async getByIdOrThrow(e) {
                    let t = await this.getById(e);
                    if (void 0 !== t) return t;
                    throw new c(e, !0);
                }
                async resolveByType(e, t) {
                    let r = d(e, t);
                    return (await Promise.all(r.map(async (e) => await this.getById(e.id)))).filter((e) => void 0 !== e);
                }
                async resolveAll(e) {
                    let t = u(e),
                        r = await Promise.all(
                            t.map(async (e) => {
                                let t = await this.getById(e.id);
                                return void 0 === t ? null : { disclaimerItem: t, disclaimerType: e.type };
                            }),
                        ),
                        n = {};
                    for (let e of r)
                        if (e) {
                            let t = n[e.disclaimerType] ?? [];
                            (t.push(e.disclaimerItem), (n[e.disclaimerType] = t));
                        }
                    return n;
                }
                destroy() {
                    ((this.isDestroyed = !0),
                        (this.loadingPromise = null),
                        (this.itemsObservable.value = null),
                        (this.isLoadingObservable.value = !1),
                        (this.errorObservable.value = null));
                }
                findItemById(e) {
                    let t = this.itemsObservable.value;
                    if (null !== t) return t.find((t) => t.id === e);
                }
            }
            // for PulseSync: BEGIN register substituted-track badge labels
            !(function (e) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((e.E = 'e'), (e.AGE_12 = '12+'), (e.AGE_16 = '16+'), (e.AGE_18 = '18+'), (e.EXCLAMATION = '!'), (e.SUBSTITUTED = 'substituted'));
                // for PulseSync: END substituted-track enum extension
            })(i || (i = {}));
            // for PulseSync: END register substituted-track badge labels
            let f = new Map([
                    [n.EXPLICIT_ICON, i.E],
                    [n.AGE_18_ICON, i.AGE_18],
                    [n.AGE_16_ICON, i.AGE_16],
                    [n.AGE_12_ICON, i.AGE_12],
                    [n.EXCLAMATION_ICON, i.EXCLAMATION],
                    // for PulseSync: BEGIN map the substituted-track icon to its label
                    [n.SUBSTITUTED_ICON, i.SUBSTITUTED],
                    // for PulseSync: END map the substituted-track icon to its label
                ]),
                // for PulseSync: BEGIN map substituted-track badge labels
                p = [n.EXPLICIT_ICON, n.AGE_18_ICON, n.AGE_16_ICON, n.AGE_12_ICON, n.SUBSTITUTED_ICON, n.EXCLAMATION_ICON],
                // for PulseSync: END map substituted-track badge labels
                h = (e) => {
                    let t = ((e, t) => {
                        for (let r of t) {
                            let t = d(e, r)[0];
                            if (t) return t;
                        }
                        return null;
                    })(e, p);
                    if (null === t) return null;
                    let r = f.get(t.type);
                    return void 0 !== r ? r : null;
                },
                b = (e, t) => d(e, t).length > 0;
        },
        66084: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { y: () => n }),
                (function (e) {
                    ((e.TOP = 'top'), (e.CENTER = 'center'));
                })(n || (n = {})));
        },
        71029: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => o });
            var n = r(86763),
                i = r(24842),
                a = r(62016);
            let o = function (e, t) {
                return (0, a.A)((0, i.A)(e, t, n.A), e + '');
            };
        },
        72346: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => s });
            var n = r(18755),
                i = r(88542),
                a = r(87819),
                o = r(53548),
                s = function () {
                    var e;
                    let {
                            ref: t,
                            onLongPress: r,
                            delay: s = 500,
                            movementThreshold: l = 10,
                            disabled: c = !1,
                            allowMouse: u = !1,
                            scale: d,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        [v, f] = (0, i.d)(),
                        p = null != (e = (0, a.SV)([f, t])) ? e : f,
                        [h, b] = (0, o.useState)(!1),
                        [m, g] = (0, o.useState)(!1),
                        I = (0, o.useRef)(void 0),
                        y = (0, n.c)((e, t) => (null == r ? void 0 : r(e, t))),
                        A = (0, n.c)(() => {
                            var e;
                            (null == (e = I.current) || e.call(I), g(!1));
                        });
                    return (
                        (0, o.useEffect)(() => {
                            if (!v || c) return;
                            let e = v.ownerDocument,
                                t = e.defaultView;
                            if (!t) return;
                            let r = new AbortController(),
                                n,
                                i,
                                a,
                                o;
                            function f() {
                                (t.clearTimeout(a), (a = void 0), null == o || o.cancel(), (o = void 0), (n = void 0), b(!1), null == i || i.abort(), (i = void 0));
                            }
                            function p(e) {
                                n && e.pointerId === n.pointerId && Math.hypot(e.clientX - n.clientX, e.clientY - n.clientY) > l && f();
                            }
                            function h(e) {
                                e.pointerId === (null == n ? void 0 : n.pointerId) && f();
                            }
                            function m(e) {
                                e.pointerId !== (null == n ? void 0 : n.pointerId) && f();
                            }
                            function A() {
                                'hidden' === e.visibilityState && f();
                            }
                            return (
                                (I.current = f),
                                v.addEventListener(
                                    'pointerdown',
                                    (r) => {
                                        var l;
                                        let c = 'touch' === r.pointerType || 'pen' === r.pointerType || (u && 'mouse' === r.pointerType);
                                        if (n || !r.isPrimary || 0 !== r.button || !c) return;
                                        ((n = r),
                                            (i = new AbortController()),
                                            b(!0),
                                            g(!1),
                                            void 0 !== d &&
                                                d > 0 &&
                                                Number.isFinite(d) &&
                                                !(null == (l = t.matchMedia) ? void 0 : l.call(t, '(prefers-reduced-motion: reduce)').matches) &&
                                                v.animate &&
                                                (o = v.animate([{ transform: 'scale(1)' }, { transform: 'scale('.concat(d, ')') }], {
                                                    duration: 150,
                                                    easing: 'ease-out',
                                                    fill: 'forwards',
                                                    composite: 'add',
                                                })));
                                        let I = i.signal;
                                        (e.addEventListener('pointermove', p, { capture: !0, passive: !0, signal: I }),
                                            e.addEventListener('pointerup', h, { capture: !0, signal: I }),
                                            e.addEventListener('pointercancel', h, { capture: !0, signal: I }),
                                            e.addEventListener('lostpointercapture', h, { capture: !0, signal: I }),
                                            e.addEventListener('pointerdown', m, { capture: !0, signal: I }),
                                            e.addEventListener('scroll', f, { capture: !0, passive: !0, signal: I }),
                                            e.addEventListener('visibilitychange', A, { signal: I }),
                                            t.addEventListener('scroll', f, { passive: !0, signal: I }),
                                            t.addEventListener('blur', f, { signal: I }),
                                            (a = t.setTimeout(() => {
                                                ((a = void 0),
                                                    v.isConnected
                                                        ? (((e, t) => {
                                                              let r = e.ownerDocument,
                                                                  n = r.defaultView;
                                                              if (!n) return;
                                                              let i = new AbortController(),
                                                                  a,
                                                                  o = !1;
                                                              function s() {
                                                                  (n.clearTimeout(a), i.abort());
                                                              }
                                                              function l(e) {
                                                                  e.pointerId === t.pointerId && ((o = !0), n.clearTimeout(a), (a = n.setTimeout(s, 750)));
                                                              }
                                                              a = n.setTimeout(s, 6e4);
                                                              let c = i.signal;
                                                              (r.addEventListener(
                                                                  'click',
                                                                  function (r) {
                                                                      let n = 'pointerId' in r ? r.pointerId === t.pointerId : r.composedPath().includes(e);
                                                                      0 !== r.detail && n && (r.preventDefault(), r.stopPropagation(), s());
                                                                  },
                                                                  { capture: !0, signal: c },
                                                              ),
                                                                  r.addEventListener(
                                                                      'pointerdown',
                                                                      function () {
                                                                          o && s();
                                                                      },
                                                                      { capture: !0, signal: c },
                                                                  ),
                                                                  r.addEventListener(
                                                                      'contextmenu',
                                                                      function (r) {
                                                                          'mouse' !== t.pointerType && r.composedPath().includes(e) && r.preventDefault();
                                                                      },
                                                                      { capture: !0, signal: c },
                                                                  ),
                                                                  r.addEventListener('pointerup', l, { capture: !0, signal: c }),
                                                                  r.addEventListener('pointercancel', l, { capture: !0, signal: c }),
                                                                  n.addEventListener('blur', s, { signal: c }));
                                                          })(v, r),
                                                          g(!0),
                                                          y(r, v))
                                                        : f());
                                            }, s)));
                                    },
                                    { passive: !0, signal: r.signal },
                                ),
                                v.addEventListener(
                                    'contextmenu',
                                    (e) => {
                                        n && 'mouse' !== n.pointerType && e.preventDefault();
                                    },
                                    { signal: r.signal },
                                ),
                                () => {
                                    (f(), (I.current = void 0), r.abort());
                                }
                            );
                        }, [v, c, s, l, u, d, y]),
                        { ref: p, isPressing: h, isLongPressed: m, reset: A }
                    );
                };
        },
        85491: (e, t, r) => {
            'use strict';
            r.d(t, { Kp: () => h, oz: () => f, tU: () => v, zb: () => u });
            var n = r(12540),
                i = r(31006),
                a = r(53548),
                o = r(88800),
                s = { root: '_root_v06d5_1', button: '_button_v06d5_5', button_active: '_button_active_v06d5_9' },
                l = { root: '_root_r0bjp_1' },
                c = { root: '_root_p7d48_1' },
                u = (e) => {
                    let [t, r] = (0, a.useState)(e);
                    (0, a.useLayoutEffect)(() => {
                        r(e);
                    }, [e]);
                    let n = (0, a.useCallback)((e) => {
                        r(e);
                    }, []);
                    return (0, a.useMemo)(() => ({ value: t, onTabChange: n }), [t, n]);
                },
                d = (e) => {
                    let { className: t, variant: r = 'default', value: i, disabled: s, onTabChange: l, children: u, forwardRef: d, elementId: v = '', ...f } = e;
                    return (0, o.jsx)('ol', {
                        className: (0, n.t)(c.root, c['root_variant_'.concat(r)], t),
                        ref: d,
                        role: 'tablist',
                        ...f,
                        children: u && a.Children.map(u, (e) => (0, a.cloneElement)(e, { onTabChange: l, active: e.props.value === i, disabled: s, elementId: v })),
                    });
                },
                v = (0, a.forwardRef)((e, t) => (0, o.jsx)(d, { forwardRef: t, ...e })),
                f = (e) => {
                    let { className: t, onTabChange: r, active: l, value: c, loadingComponent: u, isLoadingInProgress: d, children: v, elementId: f = '', ...p } = e,
                        h = (0, a.useCallback)(() => {
                            null == r || r(c);
                        }, [r, c]);
                    return d
                        ? u
                        : (0, o.jsx)('li', {
                              className: s.root,
                              children: (0, o.jsx)(i.t, {
                                  className: (0, n.t)(s.button, { [s.button_active]: l }, t),
                                  onClick: h,
                                  role: 'tab',
                                  id: ''.concat(f, '-').concat(c, '-tab'),
                                  'aria-controls': ''.concat(f, '-').concat(c, '-tabpanel'),
                                  'aria-selected': l,
                                  ...p,
                                  children: v,
                              }),
                          });
                },
                p = (e) => {
                    let { className: t, name: r, value: i, children: a, elementId: s = '', forwardRef: c, ...u } = e;
                    return (0, o.jsx)('div', {
                        className: (0, n.t)(l.root, t),
                        role: 'tabpanel',
                        hidden: i !== r,
                        id: ''.concat(s, '-').concat(i, '-tabpanel'),
                        'aria-labelledby': ''.concat(s, '-').concat(i, '-tab'),
                        ref: c,
                        ...u,
                        children: i === r && a,
                    });
                },
                h = (0, a.forwardRef)((e, t) => (0, o.jsx)(p, { forwardRef: t, ...e }));
        },
        86763: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            let n = function (e) {
                return e;
            };
        },
        87588: (e, t) => {
            t.f = Object.freeze({ xxxxs: 320, xxxs: 480, xxs: 768, xs: 960, s: 1060, m: 1280, l: 1366, xl: 1920, xxl: 2560, xxxl: 3840, tablet: 1024 });
        },
        88793: (e, t, r) => {
            'use strict';
            r.d(t, { s: () => a });
            var n = r(87373),
                i = r(53548),
                a = (e, t) => {
                    (0, i.useEffect)(() => {
                        let r = (0, n.r)(t);
                        if (null === r) return;
                        let i = r ?? document.documentElement,
                            a = new ResizeObserver(e);
                        return (a.observe(i), () => a.disconnect());
                    }, [t, e]);
                };
        },
        94729: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            let n = function (e, t, r) {
                for (var n = -1, i = Object(e), a = r(e), o = a.length; o--;) {
                    var s = a[++n];
                    if (!1 === t(i[s], s, i)) break;
                }
                return e;
            };
        },
    },
]);

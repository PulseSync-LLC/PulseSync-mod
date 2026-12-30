'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [458, 2363, 4162, 5220, 8077, 8516, 8934],
    {
        662: (e, t, r) => {
            r.d(t, { BL: () => u, Gv: () => _, L5: () => c });
            var o = r(53548),
                n = typeof window > 'u',
                s = !n,
                { innerWidth: i = 0, innerHeight: a = 0 } = n ? {} : window,
                l = { threshold: 0, preflightCheck: !0 };
            function c(e, t = 'data-intersection-property-id') {
                return e?.getAttribute?.(t) ?? e.attributes[0];
            }
            function _(e, t) {
                let r = new IntersectionObserver((t) => {
                    t.forEach((t) => {
                        e(t, r);
                    });
                }, t);
                return r;
            }
            function u(e, t, r) {
                let [{ freezeOnceVisible: u, preflightCheck: d, ...p }, f = !1] = 'boolean' == typeof t || void 0 === t ? [l, t] : [{ ...l, ...t }, r],
                    [x, v] = (0, o.useState)({}),
                    h = (0, o.useRef)(new Set()),
                    m = (0, o.useMemo)(
                        () =>
                            f || n
                                ? null
                                : _((e) => {
                                      let t = c(e.target);
                                      if (t && m) {
                                          if (h.current.has(t)) return;
                                          (v((r) => ({ ...r, [t]: { isIntersecting: e.isIntersecting } })),
                                              u && e.isIntersecting && (h.current.add(t), m.unobserve(e.target)));
                                      }
                                  }, p),
                        [f],
                    );
                return (
                    s &&
                        (0, o.useLayoutEffect)(
                            () => (
                                m &&
                                    !f &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                d &&
                                                (t = (function (e) {
                                                    let { top: t, right: r, bottom: o, left: n } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= a) || (o >= 0 && o <= a)) && ((n >= 0 && n <= i) || (r >= 0 && r <= i));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                v((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || m.observe(e.current);
                                        }
                                    }),
                                () => {
                                    m && m.disconnect();
                                }
                            ),
                            [f, m, e.length],
                        ),
                    x
                );
            }
        },
        1812: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = (0, r(12284).A)(Object.getPrototypeOf, Object);
        },
        1952: (e, t, r) => {
            r.d(t, { W: () => i });
            var o = r(12540),
                n = r(88800),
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
                let { isActive: t, className: r, radius: i = 'm', width: a, height: l, children: c, ..._ } = e,
                    u = {};
                return (
                    void 0 !== a && (u.width = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    void 0 !== l && (u.height = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    (0, n.jsx)('div', {
                        className: (0, o.t)(s.root, s['root_radius_'.concat(i)], { [s.root_active]: t }, r),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ..._,
                        style: u,
                        children: c,
                    })
                );
            }
        },
        3583: (e, t, r) => {
            r.d(t, { l: () => c });
            var o = r(12540),
                n = r(31006),
                s = r(53548),
                i = r(88800),
                a = { root: '_root_yyjb0_1', root_checked: '_root_checked_yyjb0_9', icon: '_icon_yyjb0_12', icon_checked: '_icon_checked_yyjb0_20' },
                l = (e) => {
                    let { isChecked: t } = e;
                    return (0, i.jsx)('div', { className: (0, o.t)(a.icon, { [a.icon_checked]: t }) });
                },
                c = (e) => {
                    let { className: t, isChecked: r = !1, onChange: c, 'aria-label': _, 'aria-describedby': u, ...d } = e,
                        [p, f] = (0, s.useState)(r),
                        x = (0, s.useCallback)(() => {
                            let e = !p;
                            (f(e), null == c || c(e));
                        }, [p, c]);
                    return (
                        (0, s.useEffect)(() => {
                            f(r);
                        }, [r]),
                        (0, i.jsx)(n.t, {
                            className: (0, o.t)(a.root, { [a.root_checked]: p }, t),
                            radius: 'xxxl',
                            variant: 'default',
                            icon: (0, i.jsx)(l, { isChecked: p }),
                            withRipple: !1,
                            onClick: x,
                            role: 'switch',
                            'aria-checked': p,
                            'aria-label': _,
                            'aria-describedby': u,
                            ...d,
                            color: p ? 'primary' : 'secondary',
                        })
                    );
                };
        },
        6087: (e, t, r) => {
            r.d(t, { default: () => n.a });
            var o = r(76124),
                n = r.n(o);
        },
        6244: (e, t, r) => {
            r.d(t, { F: () => o });
            let o = (0, r(53548).createContext)(null);
        },
        7865: (e, t, r) => {
            r.d(t, { A: () => s });
            var o = r(3176),
                n = r(30918);
            let s = function (e) {
                if (!(0, n.A)(e)) return !1;
                var t = (0, o.A)(e);
                return '[object Function]' == t || '[object GeneratorFunction]' == t || '[object AsyncFunction]' == t || '[object Proxy]' == t;
            };
        },
        9330: (e, t, r) => {
            r.d(t, { A: () => p });
            var o = /\s/;
            let n = function (e) {
                for (var t = e.length; t-- && o.test(e.charAt(t)););
                return t;
            };
            var s = /^\s+/,
                i = r(30918),
                a = r(44073),
                l = 0 / 0,
                c = /^[-+]0x[0-9a-f]+$/i,
                _ = /^0b[01]+$/i,
                u = /^0o[0-7]+$/i,
                d = parseInt;
            let p = function (e) {
                if ('number' == typeof e) return e;
                if ((0, a.A)(e)) return l;
                if ((0, i.A)(e)) {
                    var t,
                        r = 'function' == typeof e.valueOf ? e.valueOf() : e;
                    e = (0, i.A)(r) ? r + '' : r;
                }
                if ('string' != typeof e) return 0 === e ? e : +e;
                e = (t = e) ? t.slice(0, n(t) + 1).replace(s, '') : t;
                var o = _.test(e);
                return o || u.test(e) ? d(e.slice(2), o ? 2 : 8) : c.test(e) ? l : +e;
            };
        },
        10285: (e, t, r) => {
            r.d(t, { r: () => o });
            let o = (e, t, r) => e.replace(r, t);
        },
        10997: (e, t, r) => {
            r.d(t, { o: () => n });
            var o = r(53548),
                n = 'u' > typeof document ? o.useLayoutEffect : o.useEffect;
        },
        11689: (e, t, r) => {
            r.d(t, { A: () => c });
            var o = r(30918),
                n = r(2374);
            let s = function () {
                return n.A.Date.now();
            };
            var i = r(9330),
                a = Math.max,
                l = Math.min;
            let c = function (e, t, r) {
                var n,
                    c,
                    _,
                    u,
                    d,
                    p,
                    f = 0,
                    x = !1,
                    v = !1,
                    h = !0;
                if ('function' != typeof e) throw TypeError('Expected a function');
                function m(t) {
                    var r = n,
                        o = c;
                    return ((n = c = void 0), (f = t), (u = e.apply(o, r)));
                }
                function g(e) {
                    var r = e - p,
                        o = e - f;
                    return void 0 === p || r >= t || r < 0 || (v && o >= _);
                }
                function b() {
                    var e,
                        r,
                        o,
                        n = s();
                    if (g(n)) return y(n);
                    d = setTimeout(b, ((e = n - p), (r = n - f), (o = t - e), v ? l(o, _ - r) : o));
                }
                function y(e) {
                    return ((d = void 0), h && n) ? m(e) : ((n = c = void 0), u);
                }
                function w() {
                    var e,
                        r = s(),
                        o = g(r);
                    if (((n = arguments), (c = this), (p = r), o)) {
                        if (void 0 === d) return ((f = e = p), (d = setTimeout(b, t)), x ? m(e) : u);
                        if (v) return (clearTimeout(d), (d = setTimeout(b, t)), m(p));
                    }
                    return (void 0 === d && (d = setTimeout(b, t)), u);
                }
                return (
                    (t = (0, i.A)(t) || 0),
                    (0, o.A)(r) && ((x = !!r.leading), (_ = (v = 'maxWait' in r) ? a((0, i.A)(r.maxWait) || 0, t) : _), (h = 'trailing' in r ? !!r.trailing : h)),
                    (w.cancel = function () {
                        (void 0 !== d && clearTimeout(d), (f = 0), (n = p = c = d = void 0));
                    }),
                    (w.flush = function () {
                        return void 0 === d ? u : y(s());
                    }),
                    w
                );
            };
        },
        12284: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = function (e, t) {
                return function (r) {
                    return e(t(r));
                };
            };
        },
        12389: (e, t, r) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    default: function () {
                        return v;
                    },
                    useLinkStatus: function () {
                        return m;
                    },
                }));
            let o = r(28854),
                n = r(88800),
                s = o._(r(53548)),
                i = r(74428),
                a = r(92746),
                l = r(7733),
                c = r(13985),
                _ = r(20498),
                u = r(13872);
            r(4115);
            let d = r(53437),
                p = r(87013),
                f = r(48985);
            function x(e) {
                return 'string' == typeof e ? e : (0, i.formatUrl)(e);
            }
            function v(e) {
                let t,
                    r,
                    o,
                    [i, v] = (0, s.useOptimistic)(d.IDLE_LINK_STATUS),
                    m = (0, s.useRef)(null),
                    {
                        href: g,
                        as: b,
                        children: y,
                        prefetch: w = null,
                        passHref: j,
                        replace: k,
                        shallow: E,
                        scroll: A,
                        onClick: C,
                        onMouseEnter: S,
                        onTouchStart: O,
                        legacyBehavior: N = !1,
                        onNavigate: R,
                        ref: z,
                        unstable_dynamicOnHover: P,
                        ...T
                    } = e;
                ((t = y), N && ('string' == typeof t || 'number' == typeof t) && (t = (0, n.jsx)('a', { children: t })));
                let M = s.default.useContext(a.AppRouterContext),
                    L = !1 !== w,
                    I = null === w || 'auto' === w ? l.PrefetchKind.AUTO : l.PrefetchKind.FULL,
                    { href: D, as: F } = s.default.useMemo(() => {
                        let e = x(g);
                        return { href: e, as: b ? x(b) : e };
                    }, [g, b]);
                N && (r = s.default.Children.only(t));
                let U = N ? r && 'object' == typeof r && r.ref : z,
                    B = s.default.useCallback(
                        (e) => (
                            null !== M && (m.current = (0, d.mountLinkInstance)(e, D, M, I, L, v)),
                            () => {
                                (m.current && ((0, d.unmountLinkForCurrentNavigation)(m.current), (m.current = null)), (0, d.unmountPrefetchableInstance)(e));
                            }
                        ),
                        [L, D, M, I, v],
                    ),
                    H = {
                        ref: (0, c.useMergedRef)(B, U),
                        onClick(e) {
                            (N || 'function' != typeof C || C(e),
                                N && r.props && 'function' == typeof r.props.onClick && r.props.onClick(e),
                                M &&
                                    (e.defaultPrevented ||
                                        (function (e, t, r, o, n, i, a) {
                                            let { nodeName: l } = e.currentTarget;
                                            if (
                                                !(
                                                    ('A' === l.toUpperCase() &&
                                                        (function (e) {
                                                            let t = e.currentTarget.getAttribute('target');
                                                            return (
                                                                (t && '_self' !== t) ||
                                                                e.metaKey ||
                                                                e.ctrlKey ||
                                                                e.shiftKey ||
                                                                e.altKey ||
                                                                (e.nativeEvent && 2 === e.nativeEvent.which)
                                                            );
                                                        })(e)) ||
                                                    e.currentTarget.hasAttribute('download')
                                                )
                                            ) {
                                                if (!(0, p.isLocalURL)(t)) {
                                                    n && (e.preventDefault(), location.replace(t));
                                                    return;
                                                }
                                                if ((e.preventDefault(), a)) {
                                                    let e = !1;
                                                    if (
                                                        (a({
                                                            preventDefault: () => {
                                                                e = !0;
                                                            },
                                                        }),
                                                        e)
                                                    )
                                                        return;
                                                }
                                                s.default.startTransition(() => {
                                                    (0, f.dispatchNavigateAction)(r || t, n ? 'replace' : 'push', null == i || i, o.current);
                                                });
                                            }
                                        })(e, D, F, m, k, A, R)));
                        },
                        onMouseEnter(e) {
                            (N || 'function' != typeof S || S(e),
                                N && r.props && 'function' == typeof r.props.onMouseEnter && r.props.onMouseEnter(e),
                                M && L && (0, d.onNavigationIntent)(e.currentTarget, !0 === P));
                        },
                        onTouchStart: function (e) {
                            (N || 'function' != typeof O || O(e),
                                N && r.props && 'function' == typeof r.props.onTouchStart && r.props.onTouchStart(e),
                                M && L && (0, d.onNavigationIntent)(e.currentTarget, !0 === P));
                        },
                    };
                return (
                    (0, _.isAbsoluteUrl)(F) ? (H.href = F) : (N && !j && ('a' !== r.type || 'href' in r.props)) || (H.href = (0, u.addBasePath)(F)),
                    (o = N ? s.default.cloneElement(r, H) : (0, n.jsx)('a', { ...T, ...H, children: t })),
                    (0, n.jsx)(h.Provider, { value: i, children: o })
                );
            }
            r(36155);
            let h = (0, s.createContext)(d.IDLE_LINK_STATUS),
                m = () => (0, s.useContext)(h);
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        12540: (e, t, r) => {
            r.d(t, { t: () => o });
            function o() {
                for (var e, t, r = 0, o = ''; r < arguments.length;)
                    (e = arguments[r++]) &&
                        (t = (function e(t) {
                            var r,
                                o,
                                n = '';
                            if ('string' == typeof t || 'number' == typeof t) n += t;
                            else if ('object' == typeof t)
                                if (Array.isArray(t)) for (r = 0; r < t.length; r++) t[r] && (o = e(t[r])) && (n && (n += ' '), (n += o));
                                else for (r in t) t[r] && (n && (n += ' '), (n += r));
                            return n;
                        })(e)) &&
                        (o && (o += ' '), (o += t));
                return o;
            }
        },
        12737: (e, t, r) => {
            r.d(t, { t: () => a });
            var o = r(12540),
                n = r(53548),
                s = r(88800),
                i = { root: '_root_6sepi_1', focusable: '_focusable_6sepi_4' },
                a = ({ className: e, focusable: t, children: r, ...a }) => {
                    let l = (0, o.t)(i.root, { [i.focusable]: t }, e);
                    return (0, n.isValidElement)(r)
                        ? (0, n.cloneElement)(r, { ...a, className: (0, o.t)(l, r.props.className) })
                        : (0, s.jsx)('span', { className: l, ...a, children: r });
                };
        },
        13985: (e, t, r) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'useMergedRef', {
                    enumerable: !0,
                    get: function () {
                        return n;
                    },
                }));
            let o = r(53548);
            function n(e, t) {
                let r = (0, o.useRef)(null),
                    n = (0, o.useRef)(null);
                return (0, o.useCallback)(
                    (o) => {
                        if (null === o) {
                            let e = r.current;
                            e && ((r.current = null), e());
                            let t = n.current;
                            t && ((n.current = null), t());
                        } else (e && (r.current = s(e, o)), t && (n.current = s(t, o)));
                    },
                    [e, t],
                );
            }
            function s(e, t) {
                if ('function' != typeof e)
                    return (
                        (e.current = t),
                        () => {
                            e.current = null;
                        }
                    );
                {
                    let r = e(t);
                    return 'function' == typeof r ? r : () => e(null);
                }
            }
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        14231: (e, t, r) => {
            r.d(t, { A: () => n });
            var o = r(31907);
            let n = (0, r(26304).A)(function (e, t, r) {
                (0, o.A)(e, t, r);
            });
        },
        15028: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = r(53548).createContext(null);
        },
        15757: (e, t, r) => {
            r.d(t, { t: () => l });
            var o = r(12540),
                n = r(53548),
                s = r(88800),
                i = {
                    root: '_root_ki08h_1',
                    root_radius_xs: '_root_radius_xs_ki08h_7',
                    root_radius_s: '_root_radius_s_ki08h_10',
                    root_radius_m: '_root_radius_m_ki08h_13',
                    root_radius_l: '_root_radius_l_ki08h_16',
                    root_radius_xl: '_root_radius_xl_ki08h_19',
                    root_radius_round: '_root_radius_round_ki08h_22',
                    root_withShadow: '_root_withShadow_ki08h_25',
                    root_variant_default: '_root_variant_default_ki08h_28',
                    root_variant_outline: '_root_variant_outline_ki08h_31',
                },
                a = (e) => {
                    let { forwardRef: t, radius: r, variant: n = 'default', children: a, className: l, withShadow: c, style: _, ...u } = e;
                    return (0, s.jsx)('div', {
                        className: (0, o.t)(i.root, i['root_radius_'.concat(r)], i['root_variant_'.concat(n)], { [i.root_withShadow]: c }, l),
                        style: _,
                        ref: t,
                        ...u,
                        children: a,
                    });
                },
                l = (0, n.forwardRef)((e, t) => (0, s.jsx)(a, { forwardRef: t, ...e }));
        },
        15966: (e, t, r) => {
            r.d(t, { A: () => a });
            var o = r(11475),
                n = 'object' == typeof exports && exports && !exports.nodeType && exports,
                s = n && 'object' == typeof module && module && !module.nodeType && module,
                i = s && s.exports === n && o.A.process;
            let a = (function () {
                try {
                    var e = s && s.require && s.require('util').types;
                    if (e) return e;
                    return i && i.binding && i.binding('util');
                } catch (e) {}
            })();
        },
        16967: (e, t, r) => {
            r.d(t, { A: () => d });
            var o = r(21970),
                n = r(62571),
                s = r(45628);
            function i(e, t) {
                return e
                    .replace(RegExp('(^|\\s)' + t + '(?:\\s|$)', 'g'), '$1')
                    .replace(/\s+/g, ' ')
                    .replace(/^\s*|\s*$/g, '');
            }
            var a = r(53548),
                l = r(62791),
                c = r(51374),
                _ = function (e, t) {
                    return (
                        e &&
                        t &&
                        t.split(' ').forEach(function (t) {
                            e.classList
                                ? e.classList.remove(t)
                                : 'string' == typeof e.className
                                  ? (e.className = i(e.className, t))
                                  : e.setAttribute('class', i((e.className && e.className.baseVal) || '', t));
                        })
                    );
                },
                u = (function (e) {
                    function t() {
                        for (var t, r = arguments.length, o = Array(r), n = 0; n < r; n++) o[n] = arguments[n];
                        return (
                            ((t = e.call.apply(e, [this].concat(o)) || this).appliedClasses = { appear: {}, enter: {}, exit: {} }),
                            (t.onEnter = function (e, r) {
                                var o = t.resolveArguments(e, r),
                                    n = o[0],
                                    s = o[1];
                                (t.removeClasses(n, 'exit'), t.addClass(n, s ? 'appear' : 'enter', 'base'), t.props.onEnter && t.props.onEnter(e, r));
                            }),
                            (t.onEntering = function (e, r) {
                                var o = t.resolveArguments(e, r),
                                    n = o[0],
                                    s = o[1];
                                (t.addClass(n, s ? 'appear' : 'enter', 'active'), t.props.onEntering && t.props.onEntering(e, r));
                            }),
                            (t.onEntered = function (e, r) {
                                var o = t.resolveArguments(e, r),
                                    n = o[0],
                                    s = o[1] ? 'appear' : 'enter';
                                (t.removeClasses(n, s), t.addClass(n, s, 'done'), t.props.onEntered && t.props.onEntered(e, r));
                            }),
                            (t.onExit = function (e) {
                                var r = t.resolveArguments(e)[0];
                                (t.removeClasses(r, 'appear'), t.removeClasses(r, 'enter'), t.addClass(r, 'exit', 'base'), t.props.onExit && t.props.onExit(e));
                            }),
                            (t.onExiting = function (e) {
                                var r = t.resolveArguments(e)[0];
                                (t.addClass(r, 'exit', 'active'), t.props.onExiting && t.props.onExiting(e));
                            }),
                            (t.onExited = function (e) {
                                var r = t.resolveArguments(e)[0];
                                (t.removeClasses(r, 'exit'), t.addClass(r, 'exit', 'done'), t.props.onExited && t.props.onExited(e));
                            }),
                            (t.resolveArguments = function (e, r) {
                                return t.props.nodeRef ? [t.props.nodeRef.current, e] : [e, r];
                            }),
                            (t.getClassNames = function (e) {
                                var r = t.props.classNames,
                                    o = 'string' == typeof r,
                                    n = o && r ? r + '-' : '',
                                    s = o ? '' + n + e : r[e],
                                    i = o ? s + '-active' : r[e + 'Active'],
                                    a = o ? s + '-done' : r[e + 'Done'];
                                return { baseClassName: s, activeClassName: i, doneClassName: a };
                            }),
                            t
                        );
                    }
                    (0, s.A)(t, e);
                    var r = t.prototype;
                    return (
                        (r.addClass = function (e, t, r) {
                            var o,
                                n = this.getClassNames(t)[r + 'ClassName'],
                                s = this.getClassNames('enter').doneClassName;
                            ('appear' === t && 'done' === r && s && (n += ' ' + s),
                                'active' === r && e && (0, c.F)(e),
                                n &&
                                    ((this.appliedClasses[t][r] = n),
                                    (o = n),
                                    e &&
                                        o &&
                                        o.split(' ').forEach(function (t) {
                                            e.classList
                                                ? e.classList.add(t)
                                                : (e.classList
                                                      ? t && e.classList.contains(t)
                                                      : -1 !== (' ' + (e.className.baseVal || e.className) + ' ').indexOf(' ' + t + ' ')) ||
                                                  ('string' == typeof e.className
                                                      ? (e.className = e.className + ' ' + t)
                                                      : e.setAttribute('class', ((e.className && e.className.baseVal) || '') + ' ' + t));
                                        })));
                        }),
                        (r.removeClasses = function (e, t) {
                            var r = this.appliedClasses[t],
                                o = r.base,
                                n = r.active,
                                s = r.done;
                            ((this.appliedClasses[t] = {}), o && _(e, o), n && _(e, n), s && _(e, s));
                        }),
                        (r.render = function () {
                            var e = this.props,
                                t = (e.classNames, (0, n.A)(e, ['classNames']));
                            return a.createElement(
                                l.Ay,
                                (0, o.A)({}, t, {
                                    onEnter: this.onEnter,
                                    onEntered: this.onEntered,
                                    onEntering: this.onEntering,
                                    onExit: this.onExit,
                                    onExiting: this.onExiting,
                                    onExited: this.onExited,
                                }),
                            );
                        }),
                        t
                    );
                })(a.Component);
            ((u.defaultProps = { classNames: '' }), (u.propTypes = {}));
            let d = u;
        },
        17160: (e, t, r) => {
            r.d(t, { A: () => i });
            var o = r(83367),
                n = r(44815),
                s = Object.prototype.hasOwnProperty;
            let i = function (e, t, r) {
                var i = e[t];
                (s.call(e, t) && (0, n.A)(i, r) && (void 0 !== r || t in e)) || (0, o.A)(e, t, r);
            };
        },
        18183: (e, t, r) => {
            r.d(t, { O: () => i });
            var o = r(18755),
                n = r(53548),
                s = r(77710),
                i = ({ open: e, onOpenChange: t }) => {
                    let [r, i] = (0, n.useState)(!0),
                        a = (0, o.c)((e, r, o) => {
                            (i(
                                !(
                                    !e &&
                                    'outside-press' === o &&
                                    r instanceof MouseEvent &&
                                    (!('pointerType' in r) || 'mouse' === r.pointerType) &&
                                    !(0, s.YF)(r) &&
                                    !('u' > typeof PointerEvent && r instanceof PointerEvent && (0, s.Pg)(r))
                                ),
                            ),
                                t?.(e, r, o));
                        });
                    return (
                        (0, n.useEffect)(() => {
                            e && i(!0);
                        }, [e]),
                        { onOpenChange: a, returnFocus: r }
                    );
                };
        },
        18354: (e, t, r) => {
            r.d(t, { A: () => f });
            var o = r(7865),
                n = r(2374).A['__core-js_shared__'],
                s = (function () {
                    var e = /[^.]+$/.exec((n && n.keys && n.keys.IE_PROTO) || '');
                    return e ? 'Symbol(src)_1.' + e : '';
                })(),
                i = r(30918),
                a = r(26218),
                l = /^\[object .+?Constructor\]$/,
                c = Object.prototype,
                _ = Function.prototype.toString,
                u = c.hasOwnProperty,
                d = RegExp(
                    '^' +
                        _.call(u)
                            .replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')
                            .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, '$1.*?') +
                        '$',
                );
            let p = function (e) {
                    return !!(0, i.A)(e) && (!s || !(s in e)) && ((0, o.A)(e) ? d : l).test((0, a.A)(e));
                },
                f = function (e, t) {
                    var r = null == e ? void 0 : e[t];
                    return p(r) ? r : void 0;
                };
        },
        18755: (e, t, r) => {
            r.d(t, { c: () => n });
            var o = r(53548);
            function n(e) {
                let t = (0, o.useRef)({ stableFn: (...e) => t.current.callback(...e), callback: e });
                return (
                    (0, o.useInsertionEffect)(() => {
                        t.current.callback = e;
                    }),
                    t.current.stableFn
                );
            }
        },
        19642: (e, t, r) => {
            r.d(t, { A: () => n });
            var o = /^(?:0|[1-9]\d*)$/;
            let n = function (e, t) {
                var r = typeof e;
                return !!(t = null == t ? 0x1fffffffffffff : t) && ('number' == r || ('symbol' != r && o.test(e))) && e > -1 && e % 1 == 0 && e < t;
            };
        },
        19696: (e, t, r) => {
            r.d(t, { t: () => c });
            // for PulseSync: BEGIN export native notification icon lookup for addons
            r.d(t, { resolveIcon: () => resolveIcon });
            // for PulseSync: END export native notification icon lookup for addons
            var o = r(12540),
                n = r(53548),
                s = r(88800),
                i = {
                    root_size_xxxs: '_root_size_xxxs_1f9iw_1',
                    root_size_xxs: '_root_size_xxs_1f9iw_5',
                    root_size_xs: '_root_size_xs_1f9iw_9',
                    root_size_s: '_root_size_s_1f9iw_13',
                    root_size_m: '_root_size_m_1f9iw_17',
                    root_size_l: '_root_size_l_1f9iw_21',
                    root_size_xl: '_root_size_xl_1f9iw_25',
                    root_size_xxl: '_root_size_xxl_1f9iw_29',
                    root_size_xxxl: '_root_size_xxxl_1f9iw_33',
                },
                a = {
                    add_xxxs: '/icons/sprite.svg#add_xxxs',
                    adult_xxxs: '/icons/sprite.svg#adult_xxxs',
                    arrowDown_xxxs: '/icons/sprite.svg#arrowDown_xxxs',
                    arrowRight_xxxs: '/icons/sprite.svg#arrowRight_xxxs',
                    check_xxxs: '/icons/sprite.svg#check_xxxs',
                    close_xxxs: '/icons/sprite.svg#close_xxxs',
                    complain_xxxs: '/icons/sprite.svg#complain_xxxs',
                    donation_xxxs: '/icons/sprite.svg#donation_xxxs',
                    exclamation_xxxs: '/icons/sprite.svg#exclamation_xxxs',
                    explicit_xxxs: '/icons/sprite.svg#explicit_xxxs',
                    listen_xxxs: '/icons/sprite.svg#listen_xxxs',
                    moreOutlined_xxxs: '/icons/sprite.svg#moreOutlined_xxxs',
                    note_xxxs: '/icons/sprite.svg#note_xxxs',
                    play_xxxs: '/icons/sprite.svg#play_xxxs',
                    reset_xxxs: '/icons/sprite.svg#reset_xxxs',
                    ruble_xxxs: '/icons/sprite.svg#ruble_xxxs',
                    users_xxxs: '/icons/sprite.svg#users_xxxs',
                    add_xxs: '/icons/sprite.svg#add_xxs',
                    addToPlaylist_xxs: '/icons/sprite.svg#addToPlaylist_xxs',
                    adult_xxs: '/icons/sprite.svg#adult_xxs',
                    album_xxs: '/icons/sprite.svg#album_xxs',
                    arrowDown_xxs: '/icons/sprite.svg#arrowDown_xxs',
                    arrowLeft_xxs: '/icons/sprite.svg#arrowLeft_xxs',
                    arrowRight_xxs: '/icons/sprite.svg#arrowRight_xxs',
                    artist_xxs: '/icons/sprite.svg#artist_xxs',
                    bucket_xxs: '/icons/sprite.svg#bucket_xxs',
                    chain_xxs: '/icons/sprite.svg#chain_xxs',
                    chartDown_xxs: '/icons/sprite.svg#chartDown_xxs',
                    chartNew_xxs: '/icons/sprite.svg#chartNew_xxs',
                    chartSame_xxs: '/icons/sprite.svg#chartSame_xxs',
                    chartUp_xxs: '/icons/sprite.svg#chartUp_xxs',
                    check_xxs: '/icons/sprite.svg#check_xxs',
                    clip_xxs: '/icons/sprite.svg#clip_xxs',
                    close_xxs: '/icons/sprite.svg#close_xxs',
                    code_xxs: '/icons/sprite.svg#code_xxs',
                    complain_xxs: '/icons/sprite.svg#complain_xxs',
                    crown_xxs: '/icons/sprite.svg#crown_xxs',
                    dislike_xxs: '/icons/sprite.svg#dislike_xxs',
                    disliked_xxs: '/icons/sprite.svg#disliked_xxs',
                    download_xxs: '/icons/sprite.svg#download_xxs',
                    downloaded_xxs: '/icons/sprite.svg#downloaded_xxs',
                    dragDots_xxs: '/icons/sprite.svg#dragDots_xxs',
                    edit_xxs: '/icons/sprite.svg#edit_xxs',
                    exclamation_xxs: '/icons/sprite.svg#exclamation_xxs',
                    explicit_xxs: '/icons/sprite.svg#explicit_xxs',
                    eye_crossed_xxs: '/icons/sprite.svg#eye_crossed_xxs',
                    filter_xxs: '/icons/sprite.svg#filter_xxs',
                    gift_xxs: '/icons/sprite.svg#gift_xxs',
                    info_xxs: '/icons/sprite.svg#info_xxs',
                    lightning_xxs: '/icons/sprite.svg#lightning_xxs',
                    like_xxs: '/icons/sprite.svg#like_xxs',
                    likeVariant_xxs: '/icons/sprite.svg#likeVariant_xxs',
                    liked_xxs: '/icons/sprite.svg#liked_xxs',
                    likedVariant_xxs: '/icons/sprite.svg#likedVariant_xxs',
                    link_xxs: '/icons/sprite.svg#link_xxs',
                    link_rounded_xxs: '/icons/sprite.svg#link_rounded_xxs',
                    lock_xxs: '/icons/sprite.svg#lock_xxs',
                    lyrics_xxs: '/icons/sprite.svg#lyrics_xxs',
                    macos_xxs: '/icons/sprite.svg#macos_xxs',
                    menuArrow_xxs: '/icons/sprite.svg#menuArrow_xxs',
                    more_xxs: '/icons/sprite.svg#more_xxs',
                    moreOutlined_xxs: '/icons/sprite.svg#moreOutlined_xxs',
                    next_xxs: '/icons/sprite.svg#next_xxs',
                    note_xxs: '/icons/sprite.svg#note_xxs',
                    pause_xxs: '/icons/sprite.svg#pause_xxs',
                    pencil_xxs: '/icons/sprite.svg#pencil_xxs',
                    pin_xxs: '/icons/sprite.svg#pin_xxs',
                    pin_filled_xxs: '/icons/sprite.svg#pin_filled_xxs',
                    play_xxs: '/icons/sprite.svg#play_xxs',
                    playLast_xxs: '/icons/sprite.svg#playLast_xxs',
                    playNext_xxs: '/icons/sprite.svg#playNext_xxs',
                    playQueue_xxs: '/icons/sprite.svg#playQueue_xxs',
                    podcasts_xxs: '/icons/sprite.svg#podcasts_xxs',
                    previous_xxs: '/icons/sprite.svg#previous_xxs',
                    repeat_xxs: '/icons/sprite.svg#repeat_xxs',
                    repeat_infinity_xxs: '/icons/sprite.svg#repeat_infinity_xxs',
                    repeat_infinity_one_xxs: '/icons/sprite.svg#repeat_infinity_one_xxs',
                    repeat_one_xxs: '/icons/sprite.svg#repeat_one_xxs',
                    reset_xxs: '/icons/sprite.svg#reset_xxs',
                    rewindBackwards_xxs: '/icons/sprite.svg#rewindBackwards_xxs',
                    rewindForward_xxs: '/icons/sprite.svg#rewindForward_xxs',
                    ruble_xxs: '/icons/sprite.svg#ruble_xxs',
                    settings_xxs: '/icons/sprite.svg#settings_xxs',
                    share_xxs: '/icons/sprite.svg#share_xxs',
                    shuffle_xxs: '/icons/sprite.svg#shuffle_xxs',
                    syncLyrics_xxs: '/icons/sprite.svg#syncLyrics_xxs',
                    thumbDown_xxs: '/icons/sprite.svg#thumbDown_xxs',
                    thumbUp_xxs: '/icons/sprite.svg#thumbUp_xxs',
                    trailer_xxs: '/icons/sprite.svg#trailer_xxs',
                    twoUsers_xxs: '/icons/sprite.svg#twoUsers_xxs',
                    unpin_xxs: '/icons/sprite.svg#unpin_xxs',
                    upload_xxs: '/icons/sprite.svg#upload_xxs',
                    vibe_xxs: '/icons/sprite.svg#vibe_xxs',
                    adult_xs: '/icons/sprite.svg#adult_xs',
                    album_xs: '/icons/sprite.svg#album_xs',
                    arrowDown_xs: '/icons/sprite.svg#arrowDown_xs',
                    arrowLeft_xs: '/icons/sprite.svg#arrowLeft_xs',
                    arrowRight_xs: '/icons/sprite.svg#arrowRight_xs',
                    cast_xs: '/icons/sprite.svg#cast_xs',
                    chain_xs: '/icons/sprite.svg#chain_xs',
                    check_xs: '/icons/sprite.svg#check_xs',
                    close_xs: '/icons/sprite.svg#close_xs',
                    close_filled_xs: '/icons/sprite.svg#close_filled_xs',
                    close_outlined_xs: '/icons/sprite.svg#close_outlined_xs',
                    complain_xs: '/icons/sprite.svg#complain_xs',
                    dislike_xs: '/icons/sprite.svg#dislike_xs',
                    disliked_xs: '/icons/sprite.svg#disliked_xs',
                    exclamation_xs: '/icons/sprite.svg#exclamation_xs',
                    explicit_xs: '/icons/sprite.svg#explicit_xs',
                    filter_xs: '/icons/sprite.svg#filter_xs',
                    fullscreen_xs: '/icons/sprite.svg#fullscreen_xs',
                    infinity_xs: '/icons/sprite.svg#infinity_xs',
                    like_xs: '/icons/sprite.svg#like_xs',
                    liked_xs: '/icons/sprite.svg#liked_xs',
                    liteVersion_xs: '/icons/sprite.svg#liteVersion_xs',
                    lock_xs: '/icons/sprite.svg#lock_xs',
                    more_xs: '/icons/sprite.svg#more_xs',
                    navigationCollection_xs: '/icons/sprite.svg#navigationCollection_xs',
                    navigationCollection_selected_xs: '/icons/sprite.svg#navigationCollection_selected_xs',
                    navigationConcerts_xs: '/icons/sprite.svg#navigationConcerts_xs',
                    navigationConcerts_selected_xs: '/icons/sprite.svg#navigationConcerts_selected_xs',
                    navigationForYouAndTrends_xs: '/icons/sprite.svg#navigationForYouAndTrends_xs',
                    navigationForYouAndTrends_selected_xs: '/icons/sprite.svg#navigationForYouAndTrends_selected_xs',
                    navigationKids_xs: '/icons/sprite.svg#navigationKids_xs',
                    navigationKids_selected_xs: '/icons/sprite.svg#navigationKids_selected_xs',
                    navigationMuzmarket_xs: '/icons/sprite.svg#navigationMuzmarket_xs',
                    navigationMyVibe_xs: '/icons/sprite.svg#navigationMyVibe_xs',
                    navigationMyVibeNDA_xs: '/icons/sprite.svg#navigationMyVibeNDA_xs',
                    navigationNonMusic_xs: '/icons/sprite.svg#navigationNonMusic_xs',
                    navigationNonMusic_selected_xs: '/icons/sprite.svg#navigationNonMusic_selected_xs',
                    navigationPlus_xs: '/icons/sprite.svg#navigationPlus_xs',
                    navigationSearch_xs: '/icons/sprite.svg#navigationSearch_xs',
                    next_xs: '/icons/sprite.svg#next_xs',
                    note_xs: '/icons/sprite.svg#note_xs',
                    pause_xs: '/icons/sprite.svg#pause_xs',
                    pause_filled_xs: '/icons/sprite.svg#pause_filled_xs',
                    picture_xs: '/icons/sprite.svg#picture_xs',
                    pin_xs: '/icons/sprite.svg#pin_xs',
                    pin_filled_xs: '/icons/sprite.svg#pin_filled_xs',
                    play_xs: '/icons/sprite.svg#play_xs',
                    playQueue_xs: '/icons/sprite.svg#playQueue_xs',
                    play_filled_xs: '/icons/sprite.svg#play_filled_xs',
                    playlist_xs: '/icons/sprite.svg#playlist_xs',
                    previous_xs: '/icons/sprite.svg#previous_xs',
                    repeat_xs: '/icons/sprite.svg#repeat_xs',
                    repeat_infinity_xs: '/icons/sprite.svg#repeat_infinity_xs',
                    repeat_infinity_one_xs: '/icons/sprite.svg#repeat_infinity_one_xs',
                    repeat_one_xs: '/icons/sprite.svg#repeat_one_xs',
                    rewindBackwards_xs: '/icons/sprite.svg#rewindBackwards_xs',
                    rewindForward_xs: '/icons/sprite.svg#rewindForward_xs',
                    search_xs: '/icons/sprite.svg#search_xs',
                    settings_xs: '/icons/sprite.svg#settings_xs',
                    // for PulseSync: BEGIN register the settings gear icon
                    settingsGear_xs: '/icons/sprite.svg#settingsGear_xs',
                    // for PulseSync: END register the settings gear icon
                    shuffle_xs: '/icons/sprite.svg#shuffle_xs',
                    site_xs: '/icons/sprite.svg#site_xs',
                    speed_1_25x_centered_xs: '/icons/sprite.svg#speed_1_25x_centered_xs',
                    speed_1_5x_centered_xs: '/icons/sprite.svg#speed_1_5x_centered_xs',
                    speed_1_75x_centered_xs: '/icons/sprite.svg#speed_1_75x_centered_xs',
                    speed_1x_centered_xs: '/icons/sprite.svg#speed_1x_centered_xs',
                    speed_2x_centered_xs: '/icons/sprite.svg#speed_2x_centered_xs',
                    syncLyrics_xs: '/icons/sprite.svg#syncLyrics_xs',
                    thumbDown_xs: '/icons/sprite.svg#thumbDown_xs',
                    thumbUp_xs: '/icons/sprite.svg#thumbUp_xs',
                    trailer_xs: '/icons/sprite.svg#trailer_xs',
                    unavailable_xs: '/icons/sprite.svg#unavailable_xs',
                    volume_xs: '/icons/sprite.svg#volume_xs',
                    volumeOff_xs: '/icons/sprite.svg#volumeOff_xs',
                    windows_xs: '/icons/sprite.svg#windows_xs',
                    adult_s: '/icons/sprite.svg#adult_s',
                    album_s: '/icons/sprite.svg#album_s',
                    complain_s: '/icons/sprite.svg#complain_s',
                    dislike_s: '/icons/sprite.svg#dislike_s',
                    disliked_s: '/icons/sprite.svg#disliked_s',
                    exclamation_s: '/icons/sprite.svg#exclamation_s',
                    explicit_s: '/icons/sprite.svg#explicit_s',
                    likedVariant_s: '/icons/sprite.svg#likedVariant_s',
                    note_s: '/icons/sprite.svg#note_s',
                    pauseVibe_s: '/icons/sprite.svg#pauseVibe_s',
                    picture_s: '/icons/sprite.svg#picture_s',
                    playVibe_s: '/icons/sprite.svg#playVibe_s',
                    playlist_s: '/icons/sprite.svg#playlist_s',
                    collections_m: '/icons/sprite.svg#collections_m',
                    collections_selected_m: '/icons/sprite.svg#collections_selected_m',
                    complain_m: '/icons/sprite.svg#complain_m',
                    history_m: '/icons/sprite.svg#history_m',
                    home_m: '/icons/sprite.svg#home_m',
                    home_selected_m: '/icons/sprite.svg#home_selected_m',
                    kids_m: '/icons/sprite.svg#kids_m',
                    kids_selected_m: '/icons/sprite.svg#kids_selected_m',
                    like_m: '/icons/sprite.svg#like_m',
                    liked_m: '/icons/sprite.svg#liked_m',
                    lock_m: '/icons/sprite.svg#lock_m',
                    more_m: '/icons/sprite.svg#more_m',
                    navigationMuzmarket_m: '/icons/sprite.svg#navigationMuzmarket_m',
                    non_music_m: '/icons/sprite.svg#non_music_m',
                    non_music_selected_m: '/icons/sprite.svg#non_music_selected_m',
                    note_m: '/icons/sprite.svg#note_m',
                    pause_m: '/icons/sprite.svg#pause_m',
                    pause_filled_m: '/icons/sprite.svg#pause_filled_m',
                    play_m: '/icons/sprite.svg#play_m',
                    playQueue_m: '/icons/sprite.svg#playQueue_m',
                    play_filled_m: '/icons/sprite.svg#play_filled_m',
                    plusOutlined_m: '/icons/sprite.svg#plusOutlined_m',
                    ruble_m: '/icons/sprite.svg#ruble_m',
                    search_m: '/icons/sprite.svg#search_m',
                    search_selected_m: '/icons/sprite.svg#search_selected_m',
                    share_m: '/icons/sprite.svg#share_m',
                    speed_1_25x_centered_m: '/icons/sprite.svg#speed_1_25x_centered_m',
                    speed_1_5x_centered_m: '/icons/sprite.svg#speed_1_5x_centered_m',
                    speed_1_75x_centered_m: '/icons/sprite.svg#speed_1_75x_centered_m',
                    speed_1x_centered_m: '/icons/sprite.svg#speed_1x_centered_m',
                    speed_2x_centered_m: '/icons/sprite.svg#speed_2x_centered_m',
                    syncLyrics_m: '/icons/sprite.svg#syncLyrics_m',
                    ticket_m: '/icons/sprite.svg#ticket_m',
                    ticket_selected_m: '/icons/sprite.svg#ticket_selected_m',
                    add_l: '/icons/sprite.svg#add_l',
                    album_l: '/icons/sprite.svg#album_l',
                    complain_l: '/icons/sprite.svg#complain_l',
                    download_l: '/icons/sprite.svg#download_l',
                    like_l: '/icons/sprite.svg#like_l',
                    note_l: '/icons/sprite.svg#note_l',
                    pause_filled_l: '/icons/sprite.svg#pause_filled_l',
                    play_filled_l: '/icons/sprite.svg#play_filled_l',
                    search_l: '/icons/sprite.svg#search_l',
                    speed_1_25x_l: '/icons/sprite.svg#speed_1_25x_l',
                    speed_1_5x_l: '/icons/sprite.svg#speed_1_5x_l',
                    speed_1_75x_l: '/icons/sprite.svg#speed_1_75x_l',
                    speed_1x_l: '/icons/sprite.svg#speed_1x_l',
                    speed_2x_l: '/icons/sprite.svg#speed_2x_l',
                    album_xl: '/icons/sprite.svg#album_xl',
                    clip_xl: '/icons/sprite.svg#clip_xl',
                    complain_xl: '/icons/sprite.svg#complain_xl',
                    note_xl: '/icons/sprite.svg#note_xl',
                    pause_filled_xl: '/icons/sprite.svg#pause_filled_xl',
                    picture_xl: '/icons/sprite.svg#picture_xl',
                    play_filled_xl: '/icons/sprite.svg#play_filled_xl',
                    playlist_xl: '/icons/sprite.svg#playlist_xl',
                    unavailable_xl: '/icons/sprite.svg#unavailable_xl',
                    attention_xxl: '/icons/sprite.svg#attention_xxl',
                    check_xxl: '/icons/sprite.svg#check_xxl',
                    complain_xxl: '/icons/sprite.svg#complain_xxl',
                    next_xxl: '/icons/sprite.svg#next_xxl',
                    offline_xxl: '/icons/sprite.svg#offline_xxl',
                    pause_filled_xxl: '/icons/sprite.svg#pause_filled_xxl',
                    play_filled_xxl: '/icons/sprite.svg#play_filled_xxl',
                    previous_xxl: '/icons/sprite.svg#previous_xxl',
                    search_xxl: '/icons/sprite.svg#search_xxl',
                    attention_xxxl: '/icons/sprite.svg#attention_xxxl',
                    complain_xxxl: '/icons/sprite.svg#complain_xxxl',
                    bandlink: '/icons/sprite.svg#bandlink',
                    googlePlay: '/icons/sprite.svg#googlePlay',
                    huaweiAppGallery: '/icons/sprite.svg#huaweiAppGallery',
                    kinopoiskEn: '/icons/sprite.svg#kinopoiskEn',
                    kinopoiskRu: '/icons/sprite.svg#kinopoiskRu',
                    macos: '/icons/sprite.svg#macos',
                    musicLogo: '/icons/sprite.svg#musicLogo',
                    musicLogoCenterEn: '/icons/sprite.svg#musicLogoCenterEn',
                    musicLogoCenterRu: '/icons/sprite.svg#musicLogoCenterRu',
                    musicLogoLeftEn: '/icons/sprite.svg#musicLogoLeftEn',
                    musicLogoLeftRu: '/icons/sprite.svg#musicLogoLeftRu',
                    pause: '/icons/sprite.svg#pause',
                    play: '/icons/sprite.svg#play',
                    plus: '/icons/sprite.svg#plus',
                    plusBadge: (0, n.forwardRef)((e, t) =>
                        (0, s.jsxs)('svg', {
                            fill: 'none',
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            ref: t,
                            ...e,
                            children: [
                                (0, s.jsxs)('g', {
                                    clipPath: 'url(#plusBadge_svg__a)',
                                    children: [
                                        (0, s.jsx)('path', { fill: 'url(#plusBadge_svg__b)', d: 'M0 0h24v24H0z' }),
                                        (0, s.jsx)('path', {
                                            fillRule: 'evenodd',
                                            clipRule: 'evenodd',
                                            d: 'm12.636 16.794 1.559-4.797h5.797a7.996 7.996 0 1 1-5.525-7.606l-1.822 5.607H7.324l-.65 1.999h5.322l-1.56 4.797h2.2Zm2.208-6.796 1.526-4.694a8.004 8.004 0 0 1 3.37 4.694h-4.896Z',
                                            fill: '#fff',
                                        }),
                                    ],
                                }),
                                (0, s.jsxs)('defs', {
                                    children: [
                                        (0, s.jsxs)('linearGradient', {
                                            id: 'plusBadge_svg__b',
                                            x1: 0,
                                            y1: 10.4,
                                            x2: 24,
                                            y2: 10.4,
                                            gradientUnits: 'userSpaceOnUse',
                                            children: [
                                                (0, s.jsx)('stop', { stopColor: '#FF5C4D' }),
                                                (0, s.jsx)('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                                (0, s.jsx)('stop', { offset: 1, stopColor: '#8341EF' }),
                                            ],
                                        }),
                                        (0, s.jsx)('clipPath', { id: 'plusBadge_svg__a', children: (0, s.jsx)('rect', { width: 24, height: 24, rx: 6, fill: '#fff' }) }),
                                    ],
                                }),
                            ],
                        }),
                    ),
                    plusColor: (0, n.forwardRef)((e, t) =>
                        (0, s.jsxs)('svg', {
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            ref: t,
                            ...e,
                            children: [
                                (0, s.jsxs)('g', {
                                    clipPath: 'url(#plusColor_svg__a)',
                                    children: [
                                        (0, s.jsx)('rect', { width: 24, height: 24, fill: '#fff', rx: 12 }),
                                        (0, s.jsx)('path', {
                                            fill: 'url(#plusColor_svg__b)',
                                            fillRule: 'evenodd',
                                            d: 'M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0c1.295 0 2.542.205 3.71.585L12.977 9H4.989l-.976 3H12l-2.34 7.2h3.3L15.3 12H24Zm-.378-3h-7.346l2.29-7.046A12.019 12.019 0 0 1 23.622 9Z',
                                            clipRule: 'evenodd',
                                        }),
                                    ],
                                }),
                                (0, s.jsxs)('defs', {
                                    children: [
                                        (0, s.jsxs)('linearGradient', {
                                            id: 'plusColor_svg__b',
                                            x1: 0,
                                            x2: 24,
                                            y1: 10.4,
                                            y2: 10.4,
                                            gradientUnits: 'userSpaceOnUse',
                                            children: [
                                                (0, s.jsx)('stop', { stopColor: '#FF5C4D' }),
                                                (0, s.jsx)('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                                (0, s.jsx)('stop', { offset: 1, stopColor: '#8341EF' }),
                                            ],
                                        }),
                                        (0, s.jsx)('clipPath', { id: 'plusColor_svg__a', children: (0, s.jsx)('rect', { width: 24, height: 24, fill: '#fff', rx: 12 }) }),
                                    ],
                                }),
                            ],
                        }),
                    ),
                    plusOutlined: '/icons/sprite.svg#plusOutlined',
                    windows: '/icons/sprite.svg#windows',
                    yandexBooksEn: '/icons/sprite.svg#yandexBooksEn',
                    yandexBooksRu: '/icons/sprite.svg#yandexBooksRu',
                    yandexPayEn: '/icons/sprite.svg#yandexPayEn',
                    yandexPayRu: '/icons/sprite.svg#yandexPayRu',
                    yandexPlusEn: '/icons/sprite.svg#yandexPlusEn',
                    yandexPlusRu: '/icons/sprite.svg#yandexPlusRu',
                },
                l = ({ 'aria-label': e, className: t, focusable: r = !1, variant: l, size: c, forwardRef: _, ...u }) => {
                    let d = a[c ? `${l}_${c}` : l];
                    if (!d) return null;
                    let p = { className: (0, o.t)(i.root, t, i[`root_size_${c}`]), focusable: r, 'aria-label': e, ...u, 'aria-hidden': !e, ref: _ };
                    return 'string' == typeof d ? (0, n.createElement)('svg', p, (0, s.jsx)('use', { xlinkHref: d })) : (0, s.jsx)(d, { ...p });
                },
                c = (0, n.forwardRef)((e, t) => (0, s.jsx)(l, { forwardRef: t, ...e }));
            // for PulseSync: BEGIN resolve addon notification icons from the native icon collection
            function resolveIcon(name) {
                const collection = a;
                for (const size of ['xs', 'xxs', 's', 'm', 'l', 'xl', 'xxl', 'xxxl', 'xxxs']) {
                    if (Object.hasOwn(collection, `${name}_${size}`))
                        return {
                            variant: name,
                            size,
                        };
                }
                if (!Object.hasOwn(collection, name)) return;
                const sized = /^(.*)_(xxxs|xxs|xs|s|m|l|xl|xxl|xxxl)$/.exec(name);
                return sized
                    ? {
                          variant: sized[1],
                          size: sized[2],
                      }
                    : {
                          variant: name,
                      };
            }
            // for PulseSync: END resolve addon notification icons from the native icon collection
        },
        20498: (e, t) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    DecodeError: function () {
                        return f;
                    },
                    MiddlewareNotFoundError: function () {
                        return m;
                    },
                    MissingStaticPage: function () {
                        return h;
                    },
                    NormalizeError: function () {
                        return x;
                    },
                    PageNotFoundError: function () {
                        return v;
                    },
                    SP: function () {
                        return d;
                    },
                    ST: function () {
                        return p;
                    },
                    WEB_VITALS: function () {
                        return r;
                    },
                    execOnce: function () {
                        return o;
                    },
                    getDisplayName: function () {
                        return l;
                    },
                    getLocationOrigin: function () {
                        return i;
                    },
                    getURL: function () {
                        return a;
                    },
                    isAbsoluteUrl: function () {
                        return s;
                    },
                    isResSent: function () {
                        return c;
                    },
                    loadGetInitialProps: function () {
                        return u;
                    },
                    normalizeRepeatedSlashes: function () {
                        return _;
                    },
                    stringifyError: function () {
                        return g;
                    },
                }));
            let r = ['CLS', 'FCP', 'FID', 'INP', 'LCP', 'TTFB'];
            function o(e) {
                let t,
                    r = !1;
                return function () {
                    for (var o = arguments.length, n = Array(o), s = 0; s < o; s++) n[s] = arguments[s];
                    return (r || ((r = !0), (t = e(...n))), t);
                };
            }
            let n = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
                s = (e) => n.test(e);
            function i() {
                let { protocol: e, hostname: t, port: r } = window.location;
                return e + '//' + t + (r ? ':' + r : '');
            }
            function a() {
                let { href: e } = window.location,
                    t = i();
                return e.substring(t.length);
            }
            function l(e) {
                return 'string' == typeof e ? e : e.displayName || e.name || 'Unknown';
            }
            function c(e) {
                return e.finished || e.headersSent;
            }
            function _(e) {
                let t = e.split('?');
                return t[0].replace(/\\/g, '/').replace(/\/\/+/g, '/') + (t[1] ? '?' + t.slice(1).join('?') : '');
            }
            async function u(e, t) {
                let r = t.res || (t.ctx && t.ctx.res);
                if (!e.getInitialProps) return t.ctx && t.Component ? { pageProps: await u(t.Component, t.ctx) } : {};
                let o = await e.getInitialProps(t);
                if (r && c(r)) return o;
                if (!o)
                    throw Object.defineProperty(
                        Error('"' + l(e) + '.getInitialProps()" should resolve to an object. But found "' + o + '" instead.'),
                        '__NEXT_ERROR_CODE',
                        { value: 'E394', enumerable: !1, configurable: !0 },
                    );
                return o;
            }
            let d = 'undefined' != typeof performance,
                p = d && ['mark', 'measure', 'getEntriesByName'].every((e) => 'function' == typeof performance[e]);
            class f extends Error {}
            class x extends Error {}
            class v extends Error {
                constructor(e) {
                    (super(), (this.code = 'ENOENT'), (this.name = 'PageNotFoundError'), (this.message = 'Cannot find module for page: ' + e));
                }
            }
            class h extends Error {
                constructor(e, t) {
                    (super(), (this.message = 'Failed to load static file for page: ' + e + ' ' + t));
                }
            }
            class m extends Error {
                constructor() {
                    (super(), (this.code = 'ENOENT'), (this.message = 'Cannot find the middleware module'));
                }
            }
            function g(e) {
                return JSON.stringify({ message: e.message, stack: e.stack });
            }
        },
        20603: (e, t, r) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorageInstance', {
                    enumerable: !0,
                    get: function () {
                        return o;
                    },
                }));
            let o = (0, r(94177).createAsyncLocalStorage)();
        },
        21022: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = function (e) {
                return function (t) {
                    return e(t);
                };
            };
        },
        21450: (e, t, r) => {
            r.d(t, { I: () => o });
            let o = (0, r(53548).createContext)(null);
        },
        21891: (e, t, r) => {
            r.d(t, { A: () => a });
            var o = r(44815),
                n = r(83169),
                s = r(19642),
                i = r(30918);
            let a = function (e, t, r) {
                if (!(0, i.A)(r)) return !1;
                var a = typeof t;
                return ('number' == a ? !!((0, n.A)(r) && (0, s.A)(t, r.length)) : 'string' == a && t in r) && (0, o.A)(r[t], e);
            };
        },
        21970: (e, t, r) => {
            r.d(t, { A: () => o });
            function o() {
                return (o = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var r = arguments[t];
                              for (var o in r) ({}).hasOwnProperty.call(r, o) && (e[o] = r[o]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
        },
        21991: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = r(2374).A.Uint8Array;
        },
        23299: (e, t, r) => {
            r.d(t, { n: () => w, r: () => h, t: () => k });
            var o = r(12540),
                n = r(5298),
                s = r(10997),
                i = r(25005),
                a = r(57804),
                l = r(18183),
                c = r(53548),
                _ = r(88800),
                u = r(87819),
                d = r(12485),
                p = r(85364),
                f = { overlay: '_overlay_132ed_1' },
                x = { root: '_root_13odj_1' },
                v = { root: '_root_h8q8s_1' },
                h = (0, c.createContext)({ getItemProps: () => ({}), activeIndex: null, setActiveIndex: () => {}, isOpen: !1 }),
                m = { top: '', left: 'rotate(-90deg)', bottom: 'rotate(180deg)', right: 'rotate(90deg)' },
                g = ({
                    forwardRef: e,
                    className: t,
                    context: r,
                    width: n = 14,
                    height: a = 7,
                    tipRadius: l = 0,
                    customClipPath: c,
                    staticOffset: u,
                    style: d,
                    isEnabled: p,
                    ...f
                }) => {
                    let {
                            placement: v,
                            elements: { floating: h },
                            middlewareData: { arrow: g },
                        } = r,
                        { state: b, toggleTrue: y } = (0, i.e)(!1);
                    if (
                        ((0, s.o)(() => {
                            h && 'rtl' === getComputedStyle(h).direction && y();
                        }, [h, y]),
                        !h || !p)
                    )
                        return null;
                    let w = (n / 2) * (-(l / 8) + 1),
                        j = ((a / 2) * l) / 4,
                        [k, E] = v.split('-'),
                        A = u && 'end' === E ? 'right' : 'left';
                    u && b && (A = 'end' === E ? 'left' : 'right');
                    let C = g?.x ? u || g.x : '',
                        S = g?.y ? u || g.y : '',
                        O = m[k],
                        N = c || `"M0,0 H${n} L${n - w},${a - j} Q${n / 2},${a} ${w},${a - j} Z"`,
                        { transform: R, ...z } = d ?? {},
                        P = {
                            [A]: C,
                            [u && 'end' === E ? 'bottom' : 'top']: S,
                            [k]: '100%',
                            transform: `${O}${R ?? ''}`,
                            '--arrow-width': `${n}px`,
                            '--arrow-clip-path': N,
                            ...z,
                        };
                    return (0, _.jsx)('div', { ...f, className: (0, o.t)(x.root, t), ref: e, style: P });
                },
                b = (0, c.forwardRef)((e, t) => (0, _.jsx)(g, { forwardRef: t, ...e })),
                y = 150,
                w = ({
                    children: e,
                    offsetOptions: t,
                    strategy: r,
                    placement: s,
                    isMobile: i,
                    visuallyHiddenDismiss: x,
                    positionElement: v,
                    transform: m,
                    initialOpen: g = !1,
                    open: w,
                    onOpenChange: j,
                    disableFloatingStyles: k = !1,
                    overlayClassName: E,
                    style: A,
                    returnFocus: C,
                    isNested: S = !1,
                    onShow: O,
                    customRoleProps: N,
                    portalNode: R,
                    isEnabled: z = !0,
                    arrowProps: P,
                    lockScroll: T = !0,
                    popoverContentRef: M,
                    transitionDuration: L = y,
                }) => {
                    let [I, D] = e,
                        [F, U] = (0, c.useState)(g),
                        [B, H] = (0, c.useState)(null),
                        V = (0, c.useRef)([]),
                        $ = (0, c.useRef)([]),
                        W = (0, u.fI)(),
                        X = (0, u.R1)(),
                        K = (0, u.rm)(),
                        q = (0, u.cq)(),
                        G = (0, c.useRef)(null),
                        Y = j || U,
                        Q = void 0 === w ? F : w,
                        { onOpenChange: Z, returnFocus: J } = (0, l.O)({ open: Q, onOpenChange: Y }),
                        ee = (0, c.useCallback)(() => {
                            Y(!1);
                        }, [Y]),
                        {
                            refs: et,
                            floatingStyles: er,
                            context: eo,
                        } = (0, u.we)({
                            nodeId: W,
                            open: Q,
                            onOpenChange: Z,
                            placement: s,
                            middleware: [
                                (0, d.cY)(t),
                                (0, d.UU)({ crossAxis: s?.includes('end') }),
                                (0, d.BN)({ padding: 5 }),
                                ...(P?.isEnabled ? [(0, d.UE)({ element: G })] : []),
                            ],
                            whileElementsMounted: p.ll,
                            strategy: r,
                            transform: m,
                        }),
                        en = (0, c.useId)(),
                        es = (0, c.useId)(),
                        ei = (0, u.C1)(eo, { listRef: V, activeIndex: B, nested: S, onNavigate: H }),
                        ea = (0, u.lY)(eo, { listRef: $, onMatch: F ? H : void 0, activeIndex: B });
                    ((0, c.useEffect)(() => {
                        if (!q) return;
                        let e = (e) => {
                            e.nodeId !== W && e.parentId === X && U(!1);
                        };
                        return (
                            q.events.on('click', ee),
                            q.events.on('menuopen', e),
                            () => {
                                (q.events.off('click', ee), q.events.off('menuopen', e));
                            }
                        );
                    }, [q, W, X, ee]),
                        (0, c.useEffect)(() => {
                            F && O?.();
                        }, [O, F]),
                        (0, c.useEffect)(() => {
                            F && q && q.events.emit('menuopen', { parentId: X, nodeId: W });
                        }, [q, F, W, X]),
                        (0, c.useLayoutEffect)(() => {
                            v && et.setPositionReference(v);
                        }, [et, v]));
                    let { handlers: el } = (0, a.x)({ ref: et.floating, onClose: ee, placement: s, disableSwipe: !i, swipeableProps: { preventScrollOnSwipe: !0 } }),
                        ec = M ? [et.setFloating, M] : [et.setFloating, el?.ref],
                        e_ = (0, u.SV)(ec),
                        eu = (0, u.It)(eo, N),
                        ed = (0, u.s9)(eo, { referencePress: !0 }),
                        ep = (0, u.kp)(eo, { enabled: z, toggle: !S, ignoreMouse: S }),
                        ef = (0, u.Mk)(eo, { enabled: S && z, handleClose: (0, u.iB)({ blockPointerEvents: !0 }) }),
                        ex = (0, c.useCallback)((e) => {
                            e.stopPropagation();
                        }, []),
                        { getReferenceProps: ev, getFloatingProps: eh, getItemProps: em } = (0, u.bv)([eu, ed, ep, ef, ei, ea]),
                        [eg, eb] = (() => {
                            switch (s) {
                                case 'bottom':
                                default:
                                    return ['translate(0, 10%)', 'translate(0, 0)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        ey = !i && !k && !1 !== m && A?.transform === void 0,
                        { isMounted: ew, styles: ej } = (0, u.DL)(eo, {
                            initial: { opacity: 0, ...(!ey && { transform: eg }) },
                            open: { opacity: 1, ...(!ey && { transform: eb }) },
                            duration: L,
                        }),
                        ek = (0, u.SV)([et.setReference, K.ref]),
                        eE = I && (0, c.cloneElement)(I, { ref: ek, ...ev({ onClick: I.props?.onClick }), key: en }),
                        eA = (0, c.useMemo)(
                            () => (i ? { ...(k ? {} : er), ...A, bottom: 0, left: 0, right: 0, top: 'auto', transform: 'none' } : { ...(k ? {} : er), ...A }),
                            [i, k, er, A],
                        ),
                        eC = (0, c.useMemo)(() => {
                            if (P?.isEnabled) return (0, _.jsx)(b, { ref: G, context: eo, ...P });
                        }, [P, eo]),
                        eS = eh(),
                        eO = !S && ('dialog' === eS.role || 'alertdialog' === eS.role),
                        eN = {
                            ref: e_,
                            style: { ...ej, ...eA },
                            ...eS,
                            ...(eO && { 'aria-modal': !0 }),
                            onMouseDown: M ? void 0 : el?.onMouseDown,
                            arrow: eC,
                            children: (0, c.cloneElement)(D.props.children, { onClose: ee, key: es }),
                        },
                        eR = (0, c.cloneElement)(D, eN),
                        ez = (0, c.useMemo)(() => ({ activeIndex: B, setActiveIndex: H, getItemProps: em, isOpen: F }), [B, em, F]),
                        eP = S ? -1 : 0;
                    return (0, _.jsxs)(h.Provider, {
                        value: ez,
                        children: [
                            eE,
                            (0, _.jsx)(u.ph, {
                                elementsRef: V,
                                children:
                                    ew &&
                                    (0, _.jsxs)(u.XF, {
                                        root: R,
                                        children: [
                                            (0, _.jsx)(u.zR, { className: (0, o.t)(f.overlay, E), onClick: ex }),
                                            (0, _.jsx)(u.s3, {
                                                context: eo,
                                                modal: !S,
                                                returnFocus: C ?? (S || J),
                                                initialFocus: eP,
                                                visuallyHiddenDismiss: x,
                                                children: (0, _.jsx)(n.t, { enabled: T && F, children: eR }),
                                            }),
                                        ],
                                    }),
                            }),
                        ],
                    });
                },
                j = ({ className: e, children: t, forwardRef: r, arrow: n, ...s }) =>
                    (0, _.jsxs)('div', { className: (0, o.t)(v.root, e), ref: r, ...s, children: [t, (0, c.isValidElement)(n) && n] }),
                k = (0, c.forwardRef)((e, t) => (0, _.jsx)(j, { forwardRef: t, ...e }));
        },
        24767: (e, t, r) => {
            r.d(t, { n: () => c, t: () => u });
            var o = r(12540),
                n = r(53548),
                s = r(88800),
                i = {
                    root_controls_xxs: '_root_controls_xxs_spj0n_2',
                    root_text_xxs: '_root_text_xxs_spj0n_2',
                    root_entity_xxs: '_root_entity_xxs_spj0n_2',
                    root_controls_xs: '_root_controls_xs_spj0n_10',
                    root_text_xs: '_root_text_xs_spj0n_10',
                    root_entity_xs: '_root_entity_xs_spj0n_10',
                    root_controls_s: '_root_controls_s_spj0n_18',
                    root_text_s: '_root_text_s_spj0n_18',
                    root_entity_s: '_root_entity_s_spj0n_18',
                    root_controls_m: '_root_controls_m_spj0n_26',
                    root_text_m: '_root_text_m_spj0n_26',
                    root_entity_m: '_root_entity_m_spj0n_26',
                    root_controls_l: '_root_controls_l_spj0n_34',
                    root_text_l: '_root_text_l_spj0n_34',
                    root_entity_l: '_root_entity_l_spj0n_34',
                    root_weight_normal: '_root_weight_normal_spj0n_42',
                    root_weight_medium: '_root_weight_medium_spj0n_45',
                    root_weight_bold: '_root_weight_bold_spj0n_48',
                },
                a = {
                    root: '_root_1u21p_2',
                    root_clamp: '_root_clamp_1u21p_6',
                    root_clamp_oneline: '_root_clamp_oneline_1u21p_10',
                    root_clamp_multiline: '_root_clamp_multiline_1u21p_14',
                };
            function l({ forwardRef: e, style: t, className: r, children: n, variant: i, lineClamp: l, ...c }) {
                let _ = l && 'string' == typeof n ? n : void 0;
                return (0, s.jsx)(i, {
                    style: { ...t, WebkitLineClamp: l },
                    ref: e,
                    title: _,
                    className: (0, o.t)(a.root, { [a.root_clamp]: l && l > 0, [a.root_clamp_oneline]: l && 1 === l, [a.root_clamp_multiline]: l && l > 1 }, r),
                    ...c,
                    children: n,
                });
            }
            var c = (0, n.forwardRef)((e, t) => (0, s.jsx)(l, { forwardRef: t, ...e })),
                _ = ({ forwardRef: e, variant: t, type: r = 'text', size: n = 's', className: a, children: l, weight: _ = 'medium', ...u }) =>
                    (0, s.jsx)(c, { variant: t, ref: e, className: (0, o.t)(i.root, i[`root_${r}_${n}`], i[`root_weight_${_}`], a), ...u, children: l }),
                u = (0, n.forwardRef)((e, t) => (0, s.jsx)(_, { forwardRef: t, ...e }));
        },
        24792: (e, t, r) => {
            r.d(t, { Z: () => p, m: () => x });
            var o = r(12540),
                n = r(24767),
                s = r(53548),
                i = r(98742),
                a = r(88800),
                l = r(87819),
                c = r(85364),
                _ = r(12485),
                u = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                d = (e) => {
                    let { className: t, children: r, arrow: i, rootNode: c, forwardRef: _, text: d, ...p } = e;
                    return (0, a.jsx)(l.XF, {
                        root: c,
                        children: (0, a.jsxs)('div', {
                            className: (0, o.t)(u.root, t),
                            ref: _,
                            ...p,
                            children: [
                                (0, s.isValidElement)(i) && i,
                                (0, a.jsx)(n.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: u.text, children: null != r ? r : d }),
                            ],
                        }),
                    });
                },
                p = (0, s.forwardRef)((e, t) => (0, a.jsx)(d, { forwardRef: t, ...e })),
                f = { delay: { open: 200, close: 0 } },
                x = (e) => {
                    let { enableAriaDescribedby: t = !1, text: r, children: o, referenceRef: n, ...u } = e,
                        [d, x] = Array.isArray(o) ? o : [o],
                        v = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: r = 'top',
                                    open: o,
                                    onOpenChange: n,
                                    isHoverEnabled: i = !0,
                                    isFocusEnabled: u = !0,
                                    offsetOptions: d,
                                    flipOptions: p = {},
                                    shiftOptions: x = {},
                                    hoverSettings: v = f,
                                    enabled: h = !0,
                                    arrowProps: m,
                                } = e,
                                [g, b] = (0, s.useState)(t),
                                y = (0, s.useRef)(null),
                                w = null != o ? o : g,
                                j = null != n ? n : b,
                                k = (0, l.we)({
                                    placement: r,
                                    open: w,
                                    onOpenChange: j,
                                    whileElementsMounted: c.ll,
                                    middleware: [(0, _.cY)(d), (0, _.UU)({ crossAxis: r.includes('-'), ...p }), (0, _.BN)(x), (0, _.UE)({ element: y }), (0, _.jD)()],
                                }),
                                E = k.context,
                                A = (0, l.Mk)(E, { move: !1, enabled: i && h, ...v }),
                                C = (0, l.iQ)(E, { enabled: u && h }),
                                S = (0, l.s9)(E),
                                O = (0, l.It)(E, { role: 'tooltip' }),
                                N = (0, l.bv)([A, C, S, O]),
                                R = (0, s.useMemo)(() => {
                                    if (m) return (0, a.jsx)(l.ie, { ref: y, context: k.context, ...m });
                                }, [m, k.context]);
                            return (0, s.useMemo)(() => {
                                var e;
                                return { open: w, setOpen: j, arrow: R, referenceHidden: null == (e = k.middlewareData.hide) ? void 0 : e.referenceHidden, ...N, ...k };
                            }, [w, j, R, N, k]);
                        })(u),
                        h = (0, s.useId)(),
                        m = (0, s.useId)(),
                        g = (0, s.useId)(),
                        b = (0, l.SV)([v.refs.setReference, n]);
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, s.cloneElement)(d, { ref: b, ...(t ? { 'aria-describedby': h } : {}), ...v.getReferenceProps(), ...(0, i.OZ)(u), key: m }),
                            v.context.open
                                ? (0, s.cloneElement)(null != x ? x : (0, a.jsx)(p, {}), {
                                      ref: v.refs.setFloating,
                                      style: { ...v.floatingStyles, visibility: v.referenceHidden ? 'hidden' : 'visible' },
                                      text: r,
                                      arrow: v.arrow,
                                      ...(t ? { id: h } : {}),
                                      ...v.getFloatingProps(),
                                      key: g,
                                  })
                                : null,
                        ],
                    });
                };
        },
        24842: (e, t, r) => {
            r.d(t, { A: () => s });
            let o = function (e, t, r) {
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
            var n = Math.max;
            let s = function (e, t, r) {
                return (
                    (t = n(void 0 === t ? e.length - 1 : t, 0)),
                    function () {
                        for (var s = arguments, i = -1, a = n(s.length - t, 0), l = Array(a); ++i < a;) l[i] = s[t + i];
                        i = -1;
                        for (var c = Array(t + 1); ++i < t;) c[i] = s[i];
                        return ((c[t] = r(l)), o(e, this, c));
                    }
                );
            };
        },
        25005: (e, t, r) => {
            r.d(t, { e: () => n });
            var o = r(53548),
                n = (e) => {
                    let [t, r] = (0, o.useState)(e);
                    return (
                        (0, o.useEffect)(() => {
                            r(e);
                        }, [e]),
                        {
                            state: t,
                            toggle: (0, o.useCallback)(() => {
                                r((e) => !e);
                            }, []),
                            setState: r,
                            toggleTrue: (0, o.useCallback)(() => {
                                r(!0);
                            }, []),
                            toggleFalse: (0, o.useCallback)(() => {
                                r(!1);
                            }, []),
                        }
                    );
                };
        },
        26218: (e, t, r) => {
            r.d(t, { A: () => n });
            var o = Function.prototype.toString;
            let n = function (e) {
                if (null != e) {
                    try {
                        return o.call(e);
                    } catch (e) {}
                    try {
                        return e + '';
                    } catch (e) {}
                }
                return '';
            };
        },
        26304: (e, t, r) => {
            r.d(t, { A: () => s });
            var o = r(71029),
                n = r(21891);
            let s = function (e) {
                return (0, o.A)(function (t, r) {
                    var o = -1,
                        s = r.length,
                        i = s > 1 ? r[s - 1] : void 0,
                        a = s > 2 ? r[2] : void 0;
                    for (
                        i = e.length > 3 && 'function' == typeof i ? (s--, i) : void 0,
                            a && (0, n.A)(r[0], r[1], a) && ((i = s < 3 ? void 0 : i), (s = 1)),
                            t = Object(t);
                        ++o < s;
                    ) {
                        var l = r[o];
                        l && e(t, l, o, i);
                    }
                    return t;
                });
            };
        },
        26630: (e, t, r) => {
            r.d(t, { A: () => n });
            var o = r(51286);
            let n = function (e, t) {
                var r = t ? (0, o.A)(e.buffer) : e.buffer;
                return new e.constructor(r, e.byteOffset, e.length);
            };
        },
        28379: (e, t, r) => {
            r.d(t, { A: () => a });
            var o = r(91609),
                n = r(79712),
                s = r(69579);
            function i(e) {
                var t = (this.__data__ = new o.A(e));
                this.size = t.size;
            }
            ((i.prototype.clear = function () {
                ((this.__data__ = new o.A()), (this.size = 0));
            }),
                (i.prototype.delete = function (e) {
                    var t = this.__data__,
                        r = t.delete(e);
                    return ((this.size = t.size), r);
                }),
                (i.prototype.get = function (e) {
                    return this.__data__.get(e);
                }),
                (i.prototype.has = function (e) {
                    return this.__data__.has(e);
                }),
                (i.prototype.set = function (e, t) {
                    var r = this.__data__;
                    if (r instanceof o.A) {
                        var i = r.__data__;
                        if (!n.A || i.length < 199) return (i.push([e, t]), (this.size = ++r.size), this);
                        r = this.__data__ = new s.A(i);
                    }
                    return (r.set(e, t), (this.size = r.size), this);
                }));
            let a = i;
        },
        29408: (e, t, r) => {
            var o = r(53548),
                n =
                    'function' == typeof Object.is
                        ? Object.is
                        : function (e, t) {
                              return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t);
                          },
                s = o.useState,
                i = o.useEffect,
                a = o.useLayoutEffect,
                l = o.useDebugValue;
            function c(e) {
                var t = e.getSnapshot;
                e = e.value;
                try {
                    var r = t();
                    return !n(e, r);
                } catch (e) {
                    return !0;
                }
            }
            var _ =
                'undefined' == typeof window || void 0 === window.document || void 0 === window.document.createElement
                    ? function (e, t) {
                          return t();
                      }
                    : function (e, t) {
                          var r = t(),
                              o = s({ inst: { value: r, getSnapshot: t } }),
                              n = o[0].inst,
                              _ = o[1];
                          return (
                              a(
                                  function () {
                                      ((n.value = r), (n.getSnapshot = t), c(n) && _({ inst: n }));
                                  },
                                  [e, r, t],
                              ),
                              i(
                                  function () {
                                      return (
                                          c(n) && _({ inst: n }),
                                          e(function () {
                                              c(n) && _({ inst: n });
                                          })
                                      );
                                  },
                                  [e],
                              ),
                              l(r),
                              r
                          );
                      };
            t.useSyncExternalStore = void 0 !== o.useSyncExternalStore ? o.useSyncExternalStore : _;
        },
        30918: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = function (e) {
                var t = typeof e;
                return null != e && ('object' == t || 'function' == t);
            };
        },
        31006: (e, t, r) => {
            r.d(t, { t: () => c });
            var o = r(12540),
                n = r(70471),
                s = r(53548),
                i = r(88800),
                a = {
                    contentContainer: '_contentContainer_2mlxb_2',
                    contentContainer_block: '_contentContainer_block_2mlxb_6',
                    flexIcon: '_flexIcon_2mlxb_9',
                    root: '_root_2mlxb_13',
                    root_withoutBorder: '_root_withoutBorder_2mlxb_20',
                    root_radius_xs: '_root_radius_xs_2mlxb_23',
                    root_radius_s: '_root_radius_s_2mlxb_26',
                    root_radius_m: '_root_radius_m_2mlxb_29',
                    root_radius_l: '_root_radius_l_2mlxb_32',
                    root_radius_xl: '_root_radius_xl_2mlxb_35',
                    root_radius_xxxl: '_root_radius_xxxl_2mlxb_38',
                    root_radius_round: '_root_radius_round_2mlxb_41',
                    root_size: '_root_size_2mlxb_44',
                    root_size_default: '_root_size_default_2mlxb_47',
                    root_size_xxxs: '_root_size_xxxs_2mlxb_53',
                    root_size_xxs: '_root_size_xxs_2mlxb_59',
                    root_size_xs: '_root_size_xs_2mlxb_65',
                    root_size_s: '_root_size_s_2mlxb_71',
                    root_size_m: '_root_size_m_2mlxb_77',
                    root_size_l: '_root_size_l_2mlxb_83',
                    root_icon_left: '_root_icon_left_2mlxb_89',
                    root_icon_right: '_root_icon_right_2mlxb_93',
                    root_primary: '_root_primary_2mlxb_97',
                    root_primary_default: '_root_primary_default_2mlxb_100',
                    ripple: '_ripple_2mlxb_109',
                    root_primary_outline: '_root_primary_outline_2mlxb_133',
                    root_primary_text: '_root_primary_text_2mlxb_168',
                    root_primary_withHover: '_root_primary_withHover_2mlxb_207',
                    root_primary_withHover_default: '_root_primary_withHover_default_2mlxb_210',
                    root_primary_withHover_outline: '_root_primary_withHover_outline_2mlxb_247',
                    root_primary_withHover_text: '_root_primary_withHover_text_2mlxb_287',
                    root_secondary: '_root_secondary_2mlxb_327',
                    root_secondary_default: '_root_secondary_default_2mlxb_330',
                    root_secondary_outline: '_root_secondary_outline_2mlxb_363',
                    root_secondary_text: '_root_secondary_text_2mlxb_398',
                    root_secondary_withHover: '_root_secondary_withHover_2mlxb_437',
                    root_secondary_withHover_default: '_root_secondary_withHover_default_2mlxb_440',
                    root_secondary_withHover_outline: '_root_secondary_withHover_outline_2mlxb_477',
                    root_secondary_withHover_text: '_root_secondary_withHover_text_2mlxb_517',
                    root_plus: '_root_plus_2mlxb_557',
                    root_plus_default: '_root_plus_default_2mlxb_560',
                    root_plus_outline: '_root_plus_outline_2mlxb_593',
                    root_plus_text: '_root_plus_text_2mlxb_628',
                    root_plus_withHover: '_root_plus_withHover_2mlxb_667',
                    root_plus_withHover_default: '_root_plus_withHover_default_2mlxb_670',
                    root_plus_withHover_outline: '_root_plus_withHover_outline_2mlxb_707',
                    root_plus_withHover_text: '_root_plus_withHover_text_2mlxb_747',
                    root_accent: '_root_accent_2mlxb_787',
                    root_accent_default: '_root_accent_default_2mlxb_790',
                    root_accent_outline: '_root_accent_outline_2mlxb_823',
                    root_accent_text: '_root_accent_text_2mlxb_858',
                    root_accent_withHover: '_root_accent_withHover_2mlxb_897',
                    root_accent_withHover_default: '_root_accent_withHover_default_2mlxb_900',
                    root_accent_withHover_outline: '_root_accent_withHover_outline_2mlxb_937',
                    root_accent_withHover_text: '_root_accent_withHover_text_2mlxb_977',
                    root_withActiveSpinner: '_root_withActiveSpinner_2mlxb_1017',
                    block: '_block_2mlxb_1033',
                    icon: '_icon_2mlxb_1038',
                    icon_position_left: '_icon_position_left_2mlxb_1041',
                    icon_position_right: '_icon_position_right_2mlxb_1044',
                    icon_withButtonSize: '_icon_withButtonSize_2mlxb_1047',
                    spinnerContainer: '_spinnerContainer_2mlxb_1052',
                },
                l = ({
                    forwardRef: e,
                    isBlock: t,
                    iconPosition: r = 'left',
                    children: l,
                    className: c,
                    color: _ = 'secondary',
                    flexIcon: u,
                    icon: d,
                    spinner: p,
                    role: f,
                    onClick: x,
                    radius: v = 'm',
                    size: h,
                    type: m = 'button',
                    variant: g = 'default',
                    withRipple: b = !0,
                    withHover: y = !0,
                    withBorder: w = !1,
                    disabled: j,
                    focusableWhenDisabled: k,
                    'aria-disabled': E,
                    iconClassName: A,
                    contentContainerClassName: C,
                    ...S
                }) => {
                    let O = (0, s.useId)(),
                        N = !s.Children.toArray(l).filter(Boolean).length,
                        R = 'left' === r,
                        z = null,
                        P = (0, s.isValidElement)(p);
                    d &&
                        (z = (0, s.cloneElement)(d, {
                            className: (0, o.t)(a.icon, { [a[`icon_position_${r}`]]: r && !N, [a.icon_withButtonSize]: !d.props?.size }, d.props?.className, A),
                            key: O,
                        }));
                    let T = (0, s.useMemo)(() => (P ? (0, i.jsx)('div', { className: a.spinnerContainer, children: p }) : null), [P, p]),
                        M = (0, s.useCallback)(
                            (e) => {
                                j ? (e.preventDefault(), e.stopPropagation()) : P || (b && (0, n.P)(e, a.ripple), x?.(e));
                            },
                            [j, P, x, b],
                        );
                    return (0, i.jsx)('button', {
                        ref: e,
                        className: (0, o.t)(
                            a.root,
                            a[`root_${_}_${g}`],
                            a[`root_radius_${v}`],
                            a.root_size,
                            {
                                [a[`root_${_}_withHover_${g}`]]: y && !j && !P,
                                [a[`root_size_${h}`]]: h,
                                [a.root_withoutBorder]: !w,
                                [a.root_withActiveSpinner]: P,
                                [a.block]: t,
                                [a.flexIcon]: u,
                                [a.iconOnly]: N,
                                [a.root_icon_left]: d && !N && R,
                                [a.root_icon_right]: d && !N && !R,
                            },
                            c,
                        ),
                        type: m,
                        role: f,
                        onClick: M,
                        ...S,
                        disabled: j && !k,
                        'aria-disabled': (j && k) || E,
                        'data-disabled': j || void 0,
                        'aria-live': P ? 'polite' : 'off',
                        'aria-busy': P,
                        children:
                            d || P
                                ? (0, i.jsxs)('span', {
                                      className: (0, o.t)(a.contentContainer, { [a.contentContainer_block]: t }, C),
                                      children: [d && R && z, !N && l, d && !R && z, T],
                                  })
                                : l,
                    });
                },
                c = (0, s.forwardRef)((e, t) => (0, i.jsx)(l, { forwardRef: t, ...e }));
        },
        31907: (e, t, r) => {
            r.d(t, { A: () => k });
            var o = r(28379),
                n = r(83367),
                s = r(44815);
            let i = function (e, t, r) {
                ((void 0 === r || (0, s.A)(e[t], r)) && (void 0 !== r || t in e)) || (0, n.A)(e, t, r);
            };
            var a = r(94729),
                l = r(41321),
                c = r(26630),
                _ = r(92520),
                u = r(64824),
                d = r(84434),
                p = r(88710),
                f = r(48846),
                x = r(61759),
                v = r(7865),
                h = r(30918),
                m = r(57276),
                g = r(64664);
            let b = function (e, t) {
                if (('constructor' !== t || 'function' != typeof e[t]) && '__proto__' != t) return e[t];
            };
            var y = r(64724),
                w = r(45170);
            let j = function (e, t, r, o, n, s, a) {
                    var j = b(e, r),
                        k = b(t, r),
                        E = a.get(k);
                    if (E) return void i(e, r, E);
                    var A = s ? s(j, k, r + '', e, t, a) : void 0,
                        C = void 0 === A;
                    if (C) {
                        var S = (0, p.A)(k),
                            O = !S && (0, x.A)(k),
                            N = !S && !O && (0, g.A)(k);
                        ((A = k), S || O || N)
                            ? (0, p.A)(j)
                                ? (A = j)
                                : (0, f.A)(j)
                                  ? (A = (0, _.A)(j))
                                  : O
                                    ? ((C = !1), (A = (0, l.A)(k, !0)))
                                    : N
                                      ? ((C = !1), (A = (0, c.A)(k, !0)))
                                      : (A = [])
                            : (0, m.A)(k) || (0, d.A)(k)
                              ? ((A = j), (0, d.A)(j))
                                  ? (A = (0, y.A)(j, (0, w.A)(j)))
                                  : (!(0, h.A)(j) || (0, v.A)(j)) && (A = (0, u.A)(k))
                              : (C = !1);
                    }
                    (C && (a.set(k, A), n(A, k, o, s, a), a.delete(k)), i(e, r, A));
                },
                k = function e(t, r, n, s, l) {
                    t !== r &&
                        (0, a.A)(
                            r,
                            function (a, c) {
                                if ((l || (l = new o.A()), (0, h.A)(a))) j(t, r, c, n, e, s, l);
                                else {
                                    var _ = s ? s(b(t, c), a, c + '', t, r, l) : void 0;
                                    (void 0 === _ && (_ = a), i(t, c, _));
                                }
                            },
                            w.A,
                        );
                };
        },
        32395: (e, t, r) => {
            r.d(t, { S: () => o });
            let o = (0, r(53548).createContext)(null);
        },
        34431: (e, t, r) => {
            r.d(t, { Y: () => s });
            var o = r(53548),
                n = r(61013),
                s = (e) => {
                    let [t, r] = (0, o.useState)(!0),
                        [s, i] = (0, o.useState)(!0),
                        a = () => {
                            let t = e?.current;
                            t && (r(0 === t.scrollLeft), i(t.scrollWidth - t.scrollLeft <= t.offsetWidth + 10));
                        };
                    ((0, o.useEffect)(() => {
                        a();
                    }, [e, a]),
                        (0, o.useEffect)(() => {
                            let t = e?.current;
                            return (
                                t?.addEventListener('scroll', a),
                                window.addEventListener('resize', a),
                                () => {
                                    (t?.removeEventListener('scroll', a), window.removeEventListener('resize', a));
                                }
                            );
                        }, [e, a]));
                    let l = (0, o.useMemo)(
                        () =>
                            (0, n.A)(
                                () => {
                                    e && e.current && (e.current.scrollLeft += e.current.offsetWidth / 2);
                                },
                                420,
                                { trailing: !1 },
                            ),
                        [e],
                    );
                    return {
                        swipeBackward: (0, o.useMemo)(
                            () =>
                                (0, n.A)(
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
                        shouldForwardButtonBeDisabled: s,
                        shouldHideControls: t && s,
                    };
                };
        },
        36070: (e, t, r) => {
            r.d(t, { c: () => v, m: () => f });
            var o = r(12540),
                n = r(23299),
                s = r(31006),
                i = r(19696),
                a = r(24767),
                l = r(53548),
                c = r(88800),
                _ = r(87819),
                u = {
                    root: '_root_2qkk7_1',
                    swipeIcon: '_swipeIcon_2qkk7_6',
                    button: '_button_2qkk7_18',
                    container: '_container_2qkk7_44',
                    container_mobile: '_container_mobile_2qkk7_56',
                    textContainer: '_textContainer_2qkk7_62',
                },
                d = { root: '_root_ard2l_1', button: '_button_ard2l_15', buttonText: '_buttonText_ard2l_35' },
                p = (e) => {
                    let {
                            reference: t,
                            onSelect: r,
                            onIconActiveState: s,
                            offsetOptions: i = 8,
                            defaultValue: a,
                            placement: _,
                            header: d,
                            isDisabled: p = !1,
                            footer: f,
                            isMobile: x = !1,
                            children: v,
                            forwardRef: h,
                            className: m,
                            containerClassName: g,
                            strategy: b,
                            ...y
                        } = e,
                        w = (0, l.useId)(),
                        [j, k] = (0, l.useState)(!1),
                        [E, A] = (0, l.useState)(a);
                    (0, l.useEffect)(() => {
                        A(a);
                    }, [a]);
                    let C = (0, l.useCallback)(() => {
                            p || (k(!j), null == s || s(!j));
                        }, [p, j, s]),
                        S = (0, l.useCallback)(
                            (e) => {
                                (A(e.id), r(e), k(!1), null == s || s(!1));
                            },
                            [r, s],
                        ),
                        O = t.props && 'object' == typeof t.props ? t.props : {},
                        N = 'className' in O && 'string' == typeof O.className ? O.className : '';
                    return (0, c.jsxs)(n.n, {
                        open: j,
                        onOpenChange: C,
                        placement: _,
                        offsetOptions: i,
                        isMobile: x,
                        customRoleProps: { role: 'menu' },
                        'aria-labelledby': w,
                        strategy: b,
                        children: [
                            (0, l.cloneElement)(t, {
                                id: w,
                                onClick: C,
                                disabled: p,
                                variant: 'text',
                                withHover: !1,
                                color: 'primary',
                                className: (0, o.t)(u.button, N),
                            }),
                            (0, c.jsx)(n.t, {
                                children: (0, c.jsxs)('div', {
                                    className: (0, o.t)(u.root, m),
                                    ...y,
                                    children: [
                                        x && (0, c.jsx)('div', { className: u.swipeIcon }),
                                        (0, c.jsxs)('ul', {
                                            ref: h,
                                            className: (0, o.t)(u.container, { [u.container_mobile]: x }, g),
                                            children: [
                                                d && (0, c.jsx)('div', { className: u.textContainer, children: d }),
                                                l.Children.map(v, (e) => {
                                                    let t = e.props;
                                                    return (0, l.cloneElement)(e, { key: t.id, onClick: () => S(t), isSelected: E === t.id });
                                                }),
                                                f && (0, c.jsx)('div', { className: u.textContainer, children: f }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    });
                },
                f = (0, l.forwardRef)((e, t) => (0, c.jsx)(p, { forwardRef: t, ...e })),
                x = (e) => {
                    let { id: t, label: r, isSelected: n = !1, className: l, forwardRef: u, ...p } = e,
                        f = (0, _.rm)(),
                        x = (0, _.SV)([f.ref, u]);
                    return (0, c.jsx)('li', {
                        className: d.root,
                        children: (0, c.jsxs)(s.t, {
                            className: (0, o.t)(d.button, l),
                            ref: x,
                            id: t,
                            variant: 'text',
                            color: 'primary',
                            withHover: !1,
                            role: 'menuitem',
                            'aria-selected': n,
                            ...p,
                            children: [
                                (0, c.jsx)(a.t, { variant: 'span', className: d.buttonText, children: r }),
                                n && (0, c.jsx)(i.t, { size: 'xxs', variant: 'check' }),
                            ],
                        }),
                    });
                },
                v = (0, l.forwardRef)((e, t) => {
                    let { children: r, ...o } = e;
                    return (0, c.jsx)(x, { forwardRef: t, ...o, children: r });
                });
        },
        36155: (e, t) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'errorOnce', {
                    enumerable: !0,
                    get: function () {
                        return r;
                    },
                }));
            let r = (e) => {};
        },
        37322: (e, t, r) => {
            r.d(t, { t: () => a });
            var o = r(12540),
                n = r(24767),
                s = r(88800),
                i = { root: '_root_bjogd_1' },
                a = ({ children: e, className: t, size: r = 's', ...a }) =>
                    (0, s.jsx)(n.t, { variant: 'div', type: 'text', size: r, lineClamp: 1, className: (0, o.t)(i.root, t), ...a, children: e });
        },
        37531: (e, t, r) => {
            function o(e) {
                let { reason: t, children: r } = e;
                return r;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'BailoutToCSR', {
                    enumerable: !0,
                    get: function () {
                        return o;
                    },
                }),
                r(36271));
        },
        39499: (e, t, r) => {
            r.d(t, { t: () => o });
            class o extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: r = 'E_INTERNAL', data: n = {}, ...s } = t,
                        i = e || 'Internal error';
                    (super(i, s), (this.message = i), (this.code = r), (this.data = n), (this.stack = Error(i).stack), Object.setPrototypeOf(this, o.prototype));
                }
            }
        },
        41321: (e, t, r) => {
            r.d(t, { A: () => l });
            var o = r(2374),
                n = 'object' == typeof exports && exports && !exports.nodeType && exports,
                s = n && 'object' == typeof module && module && !module.nodeType && module,
                i = s && s.exports === n ? o.A.Buffer : void 0,
                a = i ? i.allocUnsafe : void 0;
            let l = function (e, t) {
                if (t) return e.slice();
                var r = e.length,
                    o = a ? a(r) : new e.constructor(r);
                return (e.copy(o), o);
            };
        },
        41994: (e, t, r) => {
            r.d(t, { A: () => _ });
            var o = r(12540),
                n = r(53548),
                s = r(88800),
                i = {
                    root: '_root_xozlr_1',
                    root_alwaysThumb: '_root_alwaysThumb_xozlr_33',
                    root_trackSize_xxs: '_root_trackSize_xxs_xozlr_79',
                    root_trackSize_xs: '_root_trackSize_xs_xozlr_99',
                    root_trackSize_s: '_root_trackSize_s_xozlr_119',
                    root_thumbSize_xs: '_root_thumbSize_xs_xozlr_134',
                    root_neverThumb: '_root_neverThumb_xozlr_153',
                    root_thumbSize_s: '_root_thumbSize_s_xozlr_159',
                    root_thumbSize_m: '_root_thumbSize_m_xozlr_184',
                    root_thumbSize_l: '_root_thumbSize_l_xozlr_209',
                },
                a = { NORMAL: 'normal', DEFERRED: 'deferred' },
                l = { HOVER: 'hover' },
                c = (e) => {
                    let {
                            forwardRef: t,
                            className: r,
                            value: c,
                            secondaryValue: _ = 100,
                            maxValue: u = 100,
                            thumbSize: d = 'l',
                            trackSize: p = 's',
                            mode: f = a.NORMAL,
                            onChange: x,
                            showThumbVariant: v = l.HOVER,
                            ...h
                        } = e,
                        [m, g] = (0, n.useState)(null != c ? c : 0),
                        [b, y] = (0, n.useState)(!1),
                        [w, j] = (0, n.useState)(!1);
                    ((0, n.useEffect)(() => {
                        b || g(c);
                    }, [c, b]),
                        (0, n.useEffect)(() => {
                            !b && w && f === a.DEFERRED && (x(m, !0), j(!1));
                        }, [f, b, x, m, w]));
                    let k = (0, n.useCallback)(
                            (e) => {
                                let t = Number(e.target.value);
                                (g(t), j(!0), 'normal' === f ? (x(t, !0), j(!1)) : x(t, !1));
                            },
                            [g, x, f],
                        ),
                        E = (0, n.useCallback)(
                            (e) => {
                                let t = !1,
                                    r = !1;
                                (e.stopPropagation(),
                                    e.nativeEvent instanceof window.MouseEvent
                                        ? ((t = 0 === e.nativeEvent.button), (r = 'mousedown' === e.nativeEvent.type))
                                        : ((t = 1 === e.nativeEvent.touches.length || 'touchend' === e.nativeEvent.type), (r = 'touchstart' === e.nativeEvent.type)),
                                    t && y(r));
                            },
                            [y],
                        ),
                        A = (0, n.useCallback)(() => {
                            y(!1);
                        }, [y]),
                        C = (0, n.useMemo)(() => {
                            let e = (100 * Math.min(m, u)) / u,
                                t = (100 * Math.min(_, u)) / u;
                            return { backgroundSize: ''.concat(e, '% 100%'), '--seek-before-width': ''.concat(e, '%'), '--buffered-width': ''.concat(t, '%') };
                        }, [m, _, u]);
                    return (0, s.jsx)('input', {
                        ref: t,
                        className: (0, o.t)(i.root, { [i['root_thumbSize_'.concat(d)]]: d, [i['root_trackSize_'.concat(p)]]: p, [i['root_'.concat(v, 'Thumb')]]: v }, r),
                        type: 'range',
                        max: u,
                        value: m,
                        style: C,
                        onTouchStart: E,
                        onTouchEnd: E,
                        onMouseDown: E,
                        onMouseUp: E,
                        onMouseOut: A,
                        onBlur: A,
                        onChange: k,
                        ...h,
                    });
                },
                _ = (0, n.forwardRef)((e, t) => (0, s.jsx)(c, { forwardRef: t, ...e }));
        },
        42668: (e, t, r) => {
            r.d(t, { B: () => o });
            let o = '{tld}';
        },
        43297: (e, t, r) => {
            function o() {
                throw Error('Cycle detected');
            }
            function n() {
                if (l > 1) l--;
                else {
                    for (var e, t = !1; void 0 !== a;) {
                        var r = a;
                        for (a = void 0, c++; void 0 !== r;) {
                            var o = r.o;
                            if (((r.o = void 0), (r.f &= -3), !(8 & r.f) && f(r)))
                                try {
                                    r.c();
                                } catch (r) {
                                    t || ((e = r), (t = !0));
                                }
                            r = o;
                        }
                    }
                    if (((c = 0), l--, t)) throw e;
                }
            }
            function s(e) {
                if (l > 0) return e();
                l++;
                try {
                    return e();
                } finally {
                    n();
                }
            }
            r.d(t, { EW: () => m, vA: () => s, vP: () => p });
            var i = void 0,
                a = void 0,
                l = 0,
                c = 0,
                _ = 0;
            function u(e) {
                if (void 0 !== i) {
                    var t = e.n;
                    if (void 0 === t || t.t !== i)
                        return (
                            (t = { i: 0, S: e, p: i.s, n: void 0, t: i, e: void 0, x: void 0, r: t }),
                            void 0 !== i.s && (i.s.n = t),
                            (i.s = t),
                            (e.n = t),
                            32 & i.f && e.S(t),
                            t
                        );
                    if (-1 === t.i)
                        return ((t.i = 0), void 0 !== t.n && ((t.n.p = t.p), void 0 !== t.p && (t.p.n = t.n), (t.p = i.s), (t.n = void 0), (i.s.n = t), (i.s = t)), t);
                }
            }
            function d(e) {
                ((this.v = e), (this.i = 0), (this.n = void 0), (this.t = void 0));
            }
            function p(e) {
                return new d(e);
            }
            function f(e) {
                for (var t = e.s; void 0 !== t; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
                return !1;
            }
            function x(e) {
                for (var t = e.s; void 0 !== t; t = t.n) {
                    var r = t.S.n;
                    if ((void 0 !== r && (t.r = r), (t.S.n = t), (t.i = -1), void 0 === t.n)) {
                        e.s = t;
                        break;
                    }
                }
            }
            function v(e) {
                for (var t = e.s, r = void 0; void 0 !== t;) {
                    var o = t.p;
                    (-1 === t.i ? (t.S.U(t), void 0 !== o && (o.n = t.n), void 0 !== t.n && (t.n.p = o)) : (r = t),
                        (t.S.n = t.r),
                        void 0 !== t.r && (t.r = void 0),
                        (t = o));
                }
                e.s = r;
            }
            function h(e) {
                (d.call(this, void 0), (this.x = e), (this.s = void 0), (this.g = _ - 1), (this.f = 4));
            }
            function m(e) {
                return new h(e);
            }
            function g(e) {
                var t = e.u;
                if (((e.u = void 0), 'function' == typeof t)) {
                    l++;
                    var r = i;
                    i = void 0;
                    try {
                        t();
                    } catch (t) {
                        throw ((e.f &= -2), (e.f |= 8), b(e), t);
                    } finally {
                        ((i = r), n());
                    }
                }
            }
            function b(e) {
                for (var t = e.s; void 0 !== t; t = t.n) t.S.U(t);
                ((e.x = void 0), (e.s = void 0), g(e));
            }
            function y(e) {
                if (i !== this) throw Error('Out-of-order effect');
                (v(this), (i = e), (this.f &= -2), 8 & this.f && b(this), n());
            }
            function w(e) {
                ((this.x = e), (this.u = void 0), (this.s = void 0), (this.o = void 0), (this.f = 32));
            }
            ((d.prototype.h = function () {
                return !0;
            }),
                (d.prototype.S = function (e) {
                    this.t !== e && void 0 === e.e && ((e.x = this.t), void 0 !== this.t && (this.t.e = e), (this.t = e));
                }),
                (d.prototype.U = function (e) {
                    if (void 0 !== this.t) {
                        var t = e.e,
                            r = e.x;
                        (void 0 !== t && ((t.x = r), (e.e = void 0)), void 0 !== r && ((r.e = t), (e.x = void 0)), e === this.t && (this.t = r));
                    }
                }),
                (d.prototype.subscribe = function (e) {
                    var t = this,
                        r = function () {
                            var r = t.value,
                                o = 32 & this.f;
                            this.f &= -33;
                            try {
                                e(r);
                            } finally {
                                this.f |= o;
                            }
                        },
                        o = new w(r);
                    try {
                        o.c();
                    } catch (e) {
                        throw (o.d(), e);
                    }
                    return o.d.bind(o);
                }),
                (d.prototype.valueOf = function () {
                    return this.value;
                }),
                (d.prototype.toString = function () {
                    return this.value + '';
                }),
                (d.prototype.toJSON = function () {
                    return this.value;
                }),
                (d.prototype.peek = function () {
                    return this.v;
                }),
                Object.defineProperty(d.prototype, 'value', {
                    get: function () {
                        var e = u(this);
                        return (void 0 !== e && (e.i = this.i), this.v);
                    },
                    set: function (e) {
                        if (
                            (i instanceof h &&
                                (function () {
                                    throw Error('Computed cannot have side-effects');
                                })(),
                            e !== this.v)
                        ) {
                            (c > 100 && o(), (this.v = e), this.i++, _++, l++);
                            try {
                                for (var t = this.t; void 0 !== t; t = t.x) t.t.N();
                            } finally {
                                n();
                            }
                        }
                    },
                }),
                ((h.prototype = new d()).h = function () {
                    if (((this.f &= -3), 1 & this.f)) return !1;
                    if (32 == (36 & this.f) || ((this.f &= -5), this.g === _)) return !0;
                    if (((this.g = _), (this.f |= 1), this.i > 0 && !f(this))) return ((this.f &= -2), !0);
                    var e = i;
                    try {
                        (x(this), (i = this));
                        var t = this.x();
                        (16 & this.f || this.v !== t || 0 === this.i) && ((this.v = t), (this.f &= -17), this.i++);
                    } catch (e) {
                        ((this.v = e), (this.f |= 16), this.i++);
                    }
                    return ((i = e), v(this), (this.f &= -2), !0);
                }),
                (h.prototype.S = function (e) {
                    if (void 0 === this.t) {
                        this.f |= 36;
                        for (var t = this.s; void 0 !== t; t = t.n) t.S.S(t);
                    }
                    d.prototype.S.call(this, e);
                }),
                (h.prototype.U = function (e) {
                    if (void 0 !== this.t && (d.prototype.U.call(this, e), void 0 === this.t)) {
                        this.f &= -33;
                        for (var t = this.s; void 0 !== t; t = t.n) t.S.U(t);
                    }
                }),
                (h.prototype.N = function () {
                    if (!(2 & this.f)) {
                        this.f |= 6;
                        for (var e = this.t; void 0 !== e; e = e.x) e.t.N();
                    }
                }),
                (h.prototype.peek = function () {
                    if ((this.h() || o(), 16 & this.f)) throw this.v;
                    return this.v;
                }),
                Object.defineProperty(h.prototype, 'value', {
                    get: function () {
                        1 & this.f && o();
                        var e = u(this);
                        if ((this.h(), void 0 !== e && (e.i = this.i), 16 & this.f)) throw this.v;
                        return this.v;
                    },
                }),
                (w.prototype.c = function () {
                    var e = this.S();
                    try {
                        if (8 & this.f || void 0 === this.x) return;
                        var t = this.x();
                        'function' == typeof t && (this.u = t);
                    } finally {
                        e();
                    }
                }),
                (w.prototype.S = function () {
                    (1 & this.f && o(), (this.f |= 1), (this.f &= -9), g(this), x(this), l++);
                    var e = i;
                    return ((i = this), y.bind(this, e));
                }),
                (w.prototype.N = function () {
                    2 & this.f || ((this.f |= 2), (this.o = a), (a = this));
                }),
                (w.prototype.d = function () {
                    ((this.f |= 8), 1 & this.f || b(this));
                }));
        },
        44073: (e, t, r) => {
            r.d(t, { A: () => s });
            var o = r(3176),
                n = r(50273);
            let s = function (e) {
                return 'symbol' == typeof e || ((0, n.A)(e) && '[object Symbol]' == (0, o.A)(e));
            };
        },
        44815: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = function (e, t) {
                return e === t || (e != e && t != t);
            };
        },
        45170: (e, t, r) => {
            r.d(t, { A: () => _ });
            var o = r(87070),
                n = r(30918),
                s = r(66888);
            let i = function (e) {
                var t = [];
                if (null != e) for (var r in Object(e)) t.push(r);
                return t;
            };
            var a = Object.prototype.hasOwnProperty;
            let l = function (e) {
                if (!(0, n.A)(e)) return i(e);
                var t = (0, s.A)(e),
                    r = [];
                for (var o in e) ('constructor' == o && (t || !a.call(e, o))) || r.push(o);
                return r;
            };
            var c = r(83169);
            let _ = function (e) {
                return (0, c.A)(e) ? (0, o.A)(e, !0) : l(e);
            };
        },
        45621: (e, t, r) => {
            e.exports = r(29408);
        },
        45628: (e, t, r) => {
            function o(e, t) {
                return (o = Object.setPrototypeOf
                    ? Object.setPrototypeOf.bind()
                    : function (e, t) {
                          return ((e.__proto__ = t), e);
                      })(e, t);
            }
            function n(e, t) {
                ((e.prototype = Object.create(t.prototype)), (e.prototype.constructor = e), o(e, t));
            }
            r.d(t, { A: () => n });
        },
        48846: (e, t, r) => {
            r.d(t, { A: () => s });
            var o = r(83169),
                n = r(50273);
            let s = function (e) {
                return (0, n.A)(e) && (0, o.A)(e);
            };
        },
        51286: (e, t, r) => {
            r.d(t, { A: () => n });
            var o = r(21991);
            let n = function (e) {
                var t = new e.constructor(e.byteLength);
                return (new o.A(t).set(new o.A(e)), t);
            };
        },
        51360: (e, t, r) => {
            r.d(t, { N: () => s });
            var o = r(53548),
                n = r(21450);
            let s = () => {
                let e = (0, o.useContext)(n.I);
                if (!e) throw Error('AnalyticsProvider is required');
                return e;
            };
        },
        51374: (e, t, r) => {
            r.d(t, { F: () => o });
            var o = function (e) {
                return e.scrollTop;
            };
        },
        54020: (e, t, r) => {
            let o;
            r.d(t, { A: () => a });
            let n = { randomUUID: 'undefined' != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto) },
                s = new Uint8Array(16),
                i = [];
            for (let e = 0; e < 256; ++e) i.push((e + 256).toString(16).slice(1));
            let a = function (e, t, r) {
                if (n.randomUUID && !t && !e) return n.randomUUID();
                let a =
                    (e = e || {}).random ||
                    (
                        e.rng ||
                        function () {
                            if (!o && !(o = 'undefined' != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto)))
                                throw Error('crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported');
                            return o(s);
                        }
                    )();
                if (((a[6] = (15 & a[6]) | 64), (a[8] = (63 & a[8]) | 128), t)) {
                    r = r || 0;
                    for (let e = 0; e < 16; ++e) t[r + e] = a[e];
                    return t;
                }
                return (function (e, t = 0) {
                    return (
                        i[e[t + 0]] +
                        i[e[t + 1]] +
                        i[e[t + 2]] +
                        i[e[t + 3]] +
                        '-' +
                        i[e[t + 4]] +
                        i[e[t + 5]] +
                        '-' +
                        i[e[t + 6]] +
                        i[e[t + 7]] +
                        '-' +
                        i[e[t + 8]] +
                        i[e[t + 9]] +
                        '-' +
                        i[e[t + 10]] +
                        i[e[t + 11]] +
                        i[e[t + 12]] +
                        i[e[t + 13]] +
                        i[e[t + 14]] +
                        i[e[t + 15]]
                    );
                })(a);
            };
        },
        56804: (e, t) => {
            function r(e) {
                let t = {};
                for (let [r, o] of e.entries()) {
                    let e = t[r];
                    void 0 === e ? (t[r] = o) : Array.isArray(e) ? e.push(o) : (t[r] = [e, o]);
                }
                return t;
            }
            function o(e) {
                return 'string' == typeof e ? e : ('number' != typeof e || isNaN(e)) && 'boolean' != typeof e ? '' : String(e);
            }
            function n(e) {
                let t = new URLSearchParams();
                for (let [r, n] of Object.entries(e))
                    if (Array.isArray(n)) for (let e of n) t.append(r, o(e));
                    else t.set(r, o(n));
                return t;
            }
            function s(e) {
                for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), o = 1; o < t; o++) r[o - 1] = arguments[o];
                for (let t of r) {
                    for (let r of t.keys()) e.delete(r);
                    for (let [r, o] of t.entries()) e.append(r, o);
                }
                return e;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    assign: function () {
                        return s;
                    },
                    searchParamsToUrlQuery: function () {
                        return r;
                    },
                    urlQueryToSearchParams: function () {
                        return n;
                    },
                }));
        },
        57276: (e, t, r) => {
            r.d(t, { A: () => _ });
            var o = r(3176),
                n = r(1812),
                s = r(50273),
                i = Object.prototype,
                a = Function.prototype.toString,
                l = i.hasOwnProperty,
                c = a.call(Object);
            let _ = function (e) {
                if (!(0, s.A)(e) || '[object Object]' != (0, o.A)(e)) return !1;
                var t = (0, n.A)(e);
                if (null === t) return !0;
                var r = l.call(t, 'constructor') && t.constructor;
                return 'function' == typeof r && r instanceof r && a.call(r) == c;
            };
        },
        57804: (e, t, r) => {
            r.d(t, { x: () => s });
            var o = r(20329),
                n = r(53548),
                s = ({ ref: e, swipeableProps: t = {}, onClose: r, disableSwipe: s, placement: i, threshold: a }) => {
                    let l = (0, n.useMemo)(() => {
                        switch (i) {
                            case 'top':
                            case 'top-end':
                            case 'top-start':
                                return o.t.TOP;
                            case 'right':
                            case 'right-end':
                            case 'right-start':
                                return o.t.RIGHT;
                            case 'left':
                            case 'left-end':
                            case 'left-start':
                                return o.t.LEFT;
                            default:
                                return o.t.BOTTOM;
                        }
                    }, [i]);
                    return (0, o.n)({ ref: e, swipeableProps: t, onClose: r, disableSwipe: s, placement: l, threshold: a });
                };
        },
        58390: (e, t, r) => {
            var o = r(12458);
            (r.o(o, 'ServerInsertedHTMLContext') &&
                r.d(t, {
                    ServerInsertedHTMLContext: function () {
                        return o.ServerInsertedHTMLContext;
                    },
                }),
                r.o(o, 'notFound') &&
                    r.d(t, {
                        notFound: function () {
                            return o.notFound;
                        },
                    }),
                r.o(o, 'redirect') &&
                    r.d(t, {
                        redirect: function () {
                            return o.redirect;
                        },
                    }),
                r.o(o, 'usePathname') &&
                    r.d(t, {
                        usePathname: function () {
                            return o.usePathname;
                        },
                    }),
                r.o(o, 'useRouter') &&
                    r.d(t, {
                        useRouter: function () {
                            return o.useRouter;
                        },
                    }),
                r.o(o, 'useSearchParams') &&
                    r.d(t, {
                        useSearchParams: function () {
                            return o.useSearchParams;
                        },
                    }),
                r.o(o, 'useServerInsertedHTML') &&
                    r.d(t, {
                        useServerInsertedHTML: function () {
                            return o.useServerInsertedHTML;
                        },
                    }));
        },
        58779: (e, t, r) => {
            r.d(t, { B: () => n, n: () => o });
            let o = (e, t) => Object.assign(t, { analyticsCoverageMetadata: e }),
                n = (e, t) => Object.assign(t, { analyticsCoverageMetadata: e });
        },
        60527: (e, t, r) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'default', {
                    enumerable: !0,
                    get: function () {
                        return l;
                    },
                }));
            let o = r(88800),
                n = r(53548),
                s = r(37531);
            function i(e) {
                return { default: e && 'default' in e ? e.default : e };
            }
            r(68326);
            let a = { loader: () => Promise.resolve(i(() => null)), loading: null, ssr: !0 },
                l = function (e) {
                    let t = { ...a, ...e },
                        r = (0, n.lazy)(() => t.loader().then(i)),
                        l = t.loading;
                    function c(e) {
                        let i = l ? (0, o.jsx)(l, { isLoading: !0, pastDelay: !0, error: null }) : null,
                            a = !t.ssr || !!t.loading,
                            c = a ? n.Suspense : n.Fragment,
                            _ = t.ssr
                                ? (0, o.jsxs)(o.Fragment, { children: [null, (0, o.jsx)(r, { ...e })] })
                                : (0, o.jsx)(s.BailoutToCSR, { reason: 'next/dynamic', children: (0, o.jsx)(r, { ...e }) });
                        return (0, o.jsx)(c, { ...(a ? { fallback: i } : {}), children: _ });
                    }
                    return ((c.displayName = 'LoadableComponent'), c);
                };
        },
        61647: (e, t, r) => {
            r.d(t, { c: () => n });
            var o = r(53548);
            function n(e) {
                let t = (0, o.useRef)({ stableFn: (...e) => t.current.callback(...e), callback: e });
                return (
                    (0, o.useInsertionEffect)(() => {
                        t.current.callback = e;
                    }),
                    t.current.stableFn
                );
            }
        },
        61759: (e, t, r) => {
            r.d(t, { A: () => a });
            var o = r(2374),
                n = 'object' == typeof exports && exports && !exports.nodeType && exports,
                s = n && 'object' == typeof module && module && !module.nodeType && module,
                i = s && s.exports === n ? o.A.Buffer : void 0;
            let a =
                (i ? i.isBuffer : void 0) ||
                function () {
                    return !1;
                };
        },
        62016: (e, t, r) => {
            r.d(t, { A: () => a });
            var o = r(89028),
                n = r(86763),
                s = o.A
                    ? function (e, t) {
                          return (0, o.A)(e, 'toString', {
                              configurable: !0,
                              enumerable: !1,
                              value: function () {
                                  return t;
                              },
                              writable: !0,
                          });
                      }
                    : n.A,
                i = Date.now;
            let a = (function (e) {
                var t = 0,
                    r = 0;
                return function () {
                    var o = i(),
                        n = 16 - (o - r);
                    if (((r = o), n > 0)) {
                        if (++t >= 800) return arguments[0];
                    } else t = 0;
                    return e.apply(void 0, arguments);
                };
            })(s);
        },
        62571: (e, t, r) => {
            r.d(t, { A: () => o });
            function o(e, t) {
                if (null == e) return {};
                var r = {};
                for (var o in e)
                    if ({}.hasOwnProperty.call(e, o)) {
                        if (-1 !== t.indexOf(o)) continue;
                        r[o] = e[o];
                    }
                return r;
            }
        },
        62791: (e, t, r) => {
            r.d(t, { _K: () => p, ns: () => d, ze: () => f, Ay: () => h });
            var o = r(62571),
                n = r(45628),
                s = r(53548),
                i = r(53405);
            let a = { disabled: !1 };
            var l = r(15028),
                c = r(51374),
                _ = 'unmounted',
                u = 'exited',
                d = 'entering',
                p = 'entered',
                f = 'exiting',
                x = (function (e) {
                    function t(t, r) {
                        var o,
                            n = e.call(this, t, r) || this,
                            s = r && !r.isMounting ? t.enter : t.appear;
                        return (
                            (n.appearStatus = null),
                            t.in ? (s ? ((o = u), (n.appearStatus = d)) : (o = p)) : (o = t.unmountOnExit || t.mountOnEnter ? _ : u),
                            (n.state = { status: o }),
                            (n.nextCallback = null),
                            n
                        );
                    }
                    ((0, n.A)(t, e),
                        (t.getDerivedStateFromProps = function (e, t) {
                            return e.in && t.status === _ ? { status: u } : null;
                        }));
                    var r = t.prototype;
                    return (
                        (r.componentDidMount = function () {
                            this.updateStatus(!0, this.appearStatus);
                        }),
                        (r.componentDidUpdate = function (e) {
                            var t = null;
                            if (e !== this.props) {
                                var r = this.state.status;
                                this.props.in ? r !== d && r !== p && (t = d) : (r === d || r === p) && (t = f);
                            }
                            this.updateStatus(!1, t);
                        }),
                        (r.componentWillUnmount = function () {
                            this.cancelNextCallback();
                        }),
                        (r.getTimeouts = function () {
                            var e,
                                t,
                                r,
                                o = this.props.timeout;
                            return (
                                (e = t = r = o),
                                null != o && 'number' != typeof o && ((e = o.exit), (t = o.enter), (r = void 0 !== o.appear ? o.appear : t)),
                                { exit: e, enter: t, appear: r }
                            );
                        }),
                        (r.updateStatus = function (e, t) {
                            if ((void 0 === e && (e = !1), null !== t))
                                if ((this.cancelNextCallback(), t === d)) {
                                    if (this.props.unmountOnExit || this.props.mountOnEnter) {
                                        var r = this.props.nodeRef ? this.props.nodeRef.current : i.findDOMNode(this);
                                        r && (0, c.F)(r);
                                    }
                                    this.performEnter(e);
                                } else this.performExit();
                            else this.props.unmountOnExit && this.state.status === u && this.setState({ status: _ });
                        }),
                        (r.performEnter = function (e) {
                            var t = this,
                                r = this.props.enter,
                                o = this.context ? this.context.isMounting : e,
                                n = this.props.nodeRef ? [o] : [i.findDOMNode(this), o],
                                s = n[0],
                                l = n[1],
                                c = this.getTimeouts(),
                                _ = o ? c.appear : c.enter;
                            if ((!e && !r) || a.disabled)
                                return void this.safeSetState({ status: p }, function () {
                                    t.props.onEntered(s);
                                });
                            (this.props.onEnter(s, l),
                                this.safeSetState({ status: d }, function () {
                                    (t.props.onEntering(s, l),
                                        t.onTransitionEnd(_, function () {
                                            t.safeSetState({ status: p }, function () {
                                                t.props.onEntered(s, l);
                                            });
                                        }));
                                }));
                        }),
                        (r.performExit = function () {
                            var e = this,
                                t = this.props.exit,
                                r = this.getTimeouts(),
                                o = this.props.nodeRef ? void 0 : i.findDOMNode(this);
                            if (!t || a.disabled)
                                return void this.safeSetState({ status: u }, function () {
                                    e.props.onExited(o);
                                });
                            (this.props.onExit(o),
                                this.safeSetState({ status: f }, function () {
                                    (e.props.onExiting(o),
                                        e.onTransitionEnd(r.exit, function () {
                                            e.safeSetState({ status: u }, function () {
                                                e.props.onExited(o);
                                            });
                                        }));
                                }));
                        }),
                        (r.cancelNextCallback = function () {
                            null !== this.nextCallback && (this.nextCallback.cancel(), (this.nextCallback = null));
                        }),
                        (r.safeSetState = function (e, t) {
                            ((t = this.setNextCallback(t)), this.setState(e, t));
                        }),
                        (r.setNextCallback = function (e) {
                            var t = this,
                                r = !0;
                            return (
                                (this.nextCallback = function (o) {
                                    r && ((r = !1), (t.nextCallback = null), e(o));
                                }),
                                (this.nextCallback.cancel = function () {
                                    r = !1;
                                }),
                                this.nextCallback
                            );
                        }),
                        (r.onTransitionEnd = function (e, t) {
                            this.setNextCallback(t);
                            var r = this.props.nodeRef ? this.props.nodeRef.current : i.findDOMNode(this),
                                o = null == e && !this.props.addEndListener;
                            if (!r || o) return void setTimeout(this.nextCallback, 0);
                            if (this.props.addEndListener) {
                                var n = this.props.nodeRef ? [this.nextCallback] : [r, this.nextCallback],
                                    s = n[0],
                                    a = n[1];
                                this.props.addEndListener(s, a);
                            }
                            null != e && setTimeout(this.nextCallback, e);
                        }),
                        (r.render = function () {
                            var e = this.state.status;
                            if (e === _) return null;
                            var t = this.props,
                                r = t.children,
                                n =
                                    (t.in,
                                    t.mountOnEnter,
                                    t.unmountOnExit,
                                    t.appear,
                                    t.enter,
                                    t.exit,
                                    t.timeout,
                                    t.addEndListener,
                                    t.onEnter,
                                    t.onEntering,
                                    t.onEntered,
                                    t.onExit,
                                    t.onExiting,
                                    t.onExited,
                                    t.nodeRef,
                                    (0, o.A)(t, [
                                        'children',
                                        'in',
                                        'mountOnEnter',
                                        'unmountOnExit',
                                        'appear',
                                        'enter',
                                        'exit',
                                        'timeout',
                                        'addEndListener',
                                        'onEnter',
                                        'onEntering',
                                        'onEntered',
                                        'onExit',
                                        'onExiting',
                                        'onExited',
                                        'nodeRef',
                                    ]));
                            return s.createElement(l.A.Provider, { value: null }, 'function' == typeof r ? r(e, n) : s.cloneElement(s.Children.only(r), n));
                        }),
                        t
                    );
                })(s.Component);
            function v() {}
            ((x.contextType = l.A),
                (x.propTypes = {}),
                (x.defaultProps = {
                    in: !1,
                    mountOnEnter: !1,
                    unmountOnExit: !1,
                    appear: !1,
                    enter: !0,
                    exit: !0,
                    onEnter: v,
                    onEntering: v,
                    onEntered: v,
                    onExit: v,
                    onExiting: v,
                    onExited: v,
                }),
                (x.UNMOUNTED = _),
                (x.EXITED = u),
                (x.ENTERING = d),
                (x.ENTERED = p),
                (x.EXITING = f));
            let h = x;
        },
        63674: (e, t, r) => {
            (r.r(t), r.d(t, { DotLottieReact: () => l, DotLottieWorkerReact: () => _, setWasmUrl: () => u, setWorkerUrl: () => d }));
            var o = r(1280),
                n = r(53548),
                s = r(88800);
            let i = (e) => {
                    var t, r;
                    let {
                            animationId: o,
                            assetResolver: i,
                            autoplay: a,
                            backgroundColor: l,
                            className: c,
                            createDotLottie: _,
                            data: u,
                            dotLottieRefCallback: d,
                            layout: p,
                            loop: f,
                            loopCount: x,
                            mode: v,
                            playOnHover: h,
                            renderConfig: m,
                            segment: g,
                            speed: b,
                            src: y,
                            stateMachineConfig: w,
                            stateMachineId: j,
                            style: k,
                            themeData: E,
                            themeId: A,
                            useFrameInterpolation: C,
                            volume: S,
                            workerId: O,
                            ...N
                        } = e,
                        R = (0, n.useRef)(null),
                        z = (0, n.useRef)(null),
                        P = (0, n.useRef)(y),
                        T = (0, n.useRef)(d),
                        M = (0, n.useRef)(null),
                        L = {
                            speed: b,
                            volume: S,
                            assetResolver: i,
                            mode: v,
                            loop: f,
                            loopCount: x,
                            useFrameInterpolation: C,
                            segment: g,
                            backgroundColor: l,
                            autoplay: a,
                            themeId: A,
                            workerId: O,
                            src: y,
                            data: u,
                            layout: p,
                            renderConfig: m,
                            animationId: o,
                            stateMachineConfig: w,
                            stateMachineId: j,
                        },
                        I = (0, n.useRef)(E),
                        D = (0, n.useRef)(L);
                    ((T.current = d), (D.current = L), (I.current = E));
                    let F = (0, n.useCallback)((e) => {
                        var t, r;
                        if (((z.current = e), e)) {
                            let t = M.current;
                            if (t && t.canvas === e) (clearTimeout(t.timer), (M.current = null), (R.current = t.instance));
                            else if ((null == (r = R.current) ? void 0 : r.canvas) !== e) {
                                R.current = _({ ...D.current, canvas: e });
                                let t = R.current;
                                t.addEventListener('load', () => {
                                    var e;
                                    !I.current || (null == (e = D.current) ? void 0 : e.themeId) || t.setThemeData(I.current);
                                });
                            }
                        } else if (R.current) {
                            let e = R.current,
                                t = e.canvas;
                            ((R.current = null),
                                t instanceof HTMLCanvasElement
                                    ? (M.current = {
                                          canvas: t,
                                          instance: e,
                                          timer: setTimeout(() => {
                                              var t;
                                              ((null == (t = M.current) ? void 0 : t.instance) === e && (M.current = null), e.destroy());
                                          }, 0),
                                      })
                                    : e.destroy());
                        }
                        null == (t = T.current) || t.call(T, R.current);
                    }, []);
                    return (
                        (0, n.useEffect)(() => {
                            var e, t;
                            let r = (e) => {
                                var t, r;
                                h &&
                                    ('mouseenter' === e.type && (null == (t = R.current) || t.play()), 'mouseleave' === e.type && (null == (r = R.current) || r.pause()));
                            };
                            return (
                                null == (e = z.current) || e.addEventListener('mouseenter', r),
                                null == (t = z.current) || t.addEventListener('mouseleave', r),
                                () => {
                                    var e, t;
                                    (null == (e = z.current) || e.removeEventListener('mouseenter', r),
                                        null == (t = z.current) || t.removeEventListener('mouseleave', r));
                                }
                            );
                        }, [h]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.setSpeed(null != b ? b : 1);
                        }, [b]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.setVolume(null != S ? S : 1);
                        }, [S]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.setMode(null != v ? v : 'forward');
                        }, [v]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.setLoop(null != f && f);
                        }, [f]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.setLoopCount(null != x ? x : 0);
                        }, [x]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.setUseFrameInterpolation(null == C || C);
                        }, [C]),
                        (0, n.useEffect)(() => {
                            var e, t;
                            'number' == typeof (null == g ? void 0 : g[0]) && 'number' == typeof g[1]
                                ? null == (e = R.current) || e.setSegment(g[0], g[1])
                                : null == (t = R.current) || t.resetSegment();
                        }, [g]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.setBackgroundColor(null != l ? l : '');
                        }, [l]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.setRenderConfig(null != m ? m : {});
                        }, [JSON.stringify(m)]),
                        (0, n.useEffect)(() => {
                            var e;
                            ('string' != typeof u && 'object' != typeof u) || null == (e = R.current) || e.load({ data: u, ...D.current });
                        }, [u]),
                        (0, n.useEffect)(() => {
                            var e;
                            y !== P.current && ((P.current = y), 'string' == typeof y && (null == (e = R.current) || e.load({ src: y, ...D.current })));
                        }, [y]),
                        (0, n.useEffect)(() => {
                            var e, t;
                            null == (e = R.current) || e.setMarker(null != (t = N.marker) ? t : '');
                        }, [N.marker]),
                        (0, n.useEffect)(() => {
                            var e;
                            (null == (e = R.current) ? void 0 : e.isLoaded) && R.current.activeAnimationId !== o && R.current.loadAnimation(null != o ? o : '');
                        }, [o]),
                        (0, n.useEffect)(() => {
                            var e;
                            'string' == typeof A && (null == (e = R.current) || e.setTheme(A));
                        }, [A]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.setThemeData(null != E ? E : '');
                        }, [E]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.setLayout(null != p ? p : {});
                        }, [null == p ? void 0 : p.fit, null == p || null == (t = p.align) ? void 0 : t[0], null == p || null == (r = p.align) ? void 0 : r[1]]),
                        (0, n.useEffect)(() => {
                            var e;
                            (null == (e = R.current) ? void 0 : e.isLoaded) &&
                                ('string' == typeof j && j ? R.current.stateMachineLoad(j) && R.current.stateMachineStart() : R.current.stateMachineStop());
                        }, [j]),
                        (0, n.useEffect)(() => {
                            var e;
                            null == (e = R.current) || e.stateMachineSetConfig(null != w ? w : null);
                        }, [w]),
                        (0, s.jsx)('div', {
                            className: c,
                            ...(!c && { style: { width: '100%', height: '100%', lineHeight: 0, ...k } }),
                            children: (0, s.jsx)('canvas', { ref: F, style: { width: '100%', height: '100%' }, ...N }),
                        })
                    );
                },
                a = (e) => new o.j(e),
                l = (e) => (0, s.jsx)(i, { ...e, createDotLottie: a }),
                c = (e) => new o.T(e),
                _ = (e) => (0, s.jsx)(i, { ...e, createDotLottie: c }),
                u = (e) => {
                    (o.T.setWasmUrl(e), o.j.setWasmUrl(e));
                },
                d = (e) => {
                    o.T.setWorkerUrl(e);
                };
        },
        63930: (e, t, r) => {
            r.d(t, { l: () => o });
            let o = (0, r(53548).createContext)(null);
        },
        64664: (e, t, r) => {
            r.d(t, { A: () => _ });
            var o = r(3176),
                n = r(82305),
                s = r(50273),
                i = {};
            ((i['[object Float32Array]'] =
                i['[object Float64Array]'] =
                i['[object Int8Array]'] =
                i['[object Int16Array]'] =
                i['[object Int32Array]'] =
                i['[object Uint8Array]'] =
                i['[object Uint8ClampedArray]'] =
                i['[object Uint16Array]'] =
                i['[object Uint32Array]'] =
                    !0),
                (i['[object Arguments]'] =
                    i['[object Array]'] =
                    i['[object ArrayBuffer]'] =
                    i['[object Boolean]'] =
                    i['[object DataView]'] =
                    i['[object Date]'] =
                    i['[object Error]'] =
                    i['[object Function]'] =
                    i['[object Map]'] =
                    i['[object Number]'] =
                    i['[object Object]'] =
                    i['[object RegExp]'] =
                    i['[object Set]'] =
                    i['[object String]'] =
                    i['[object WeakMap]'] =
                        !1));
            var a = r(21022),
                l = r(15966),
                c = l.A && l.A.isTypedArray;
            let _ = c
                ? (0, a.A)(c)
                : function (e) {
                      return (0, s.A)(e) && (0, n.A)(e.length) && !!i[(0, o.A)(e)];
                  };
        },
        64724: (e, t, r) => {
            r.d(t, { A: () => s });
            var o = r(17160),
                n = r(83367);
            let s = function (e, t, r, s) {
                var i = !r;
                r || (r = {});
                for (var a = -1, l = t.length; ++a < l;) {
                    var c = t[a],
                        _ = s ? s(r[c], e[c], c, r, e) : void 0;
                    (void 0 === _ && (_ = e[c]), i ? (0, n.A)(r, c, _) : (0, o.A)(r, c, _));
                }
                return r;
            };
        },
        64824: (e, t, r) => {
            r.d(t, { A: () => l });
            var o = r(30918),
                n = Object.create,
                s = (function () {
                    function e() {}
                    return function (t) {
                        if (!(0, o.A)(t)) return {};
                        if (n) return n(t);
                        e.prototype = t;
                        var r = new e();
                        return ((e.prototype = void 0), r);
                    };
                })(),
                i = r(1812),
                a = r(66888);
            let l = function (e) {
                return 'function' != typeof e.constructor || (0, a.A)(e) ? {} : s((0, i.A)(e));
            };
        },
        65724: (e, t, r) => {
            r.d(t, { $: () => o });
            function o() {
                for (var e, t, r = 0, o = ''; r < arguments.length;)
                    (e = arguments[r++]) &&
                        (t = (function e(t) {
                            var r,
                                o,
                                n = '';
                            if ('string' == typeof t || 'number' == typeof t) n += t;
                            else if ('object' == typeof t)
                                if (Array.isArray(t)) for (r = 0; r < t.length; r++) t[r] && (o = e(t[r])) && (n && (n += ' '), (n += o));
                                else for (r in t) t[r] && (n && (n += ' '), (n += r));
                            return n;
                        })(e)) &&
                        (o && (o += ' '), (o += t));
                return o;
            }
        },
        66888: (e, t, r) => {
            r.d(t, { A: () => n });
            var o = Object.prototype;
            let n = function (e) {
                var t = e && e.constructor;
                return e === (('function' == typeof t && t.prototype) || o);
            };
        },
        68326: (e, t, r) => {
            function o(e) {
                let { moduleIds: t } = e;
                return null;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'PreloadChunks', {
                    enumerable: !0,
                    get: function () {
                        return o;
                    },
                }),
                r(88800),
                r(53405),
                r(96669),
                r(86900));
        },
        68573: (e, t, r) => {
            r.d(t, { k: () => o });
            let o = (0, r(53548).createContext)(null);
        },
        69579: (e, t, r) => {
            r.d(t, { A: () => d });
            var o = (0, r(18354).A)(Object, 'create'),
                n = Object.prototype.hasOwnProperty,
                s = Object.prototype.hasOwnProperty;
            function i(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.clear(); ++t < r;) {
                    var o = e[t];
                    this.set(o[0], o[1]);
                }
            }
            ((i.prototype.clear = function () {
                ((this.__data__ = o ? o(null) : {}), (this.size = 0));
            }),
                (i.prototype.delete = function (e) {
                    var t = this.has(e) && delete this.__data__[e];
                    return ((this.size -= !!t), t);
                }),
                (i.prototype.get = function (e) {
                    var t = this.__data__;
                    if (o) {
                        var r = t[e];
                        return '__lodash_hash_undefined__' === r ? void 0 : r;
                    }
                    return n.call(t, e) ? t[e] : void 0;
                }),
                (i.prototype.has = function (e) {
                    var t = this.__data__;
                    return o ? void 0 !== t[e] : s.call(t, e);
                }),
                (i.prototype.set = function (e, t) {
                    var r = this.__data__;
                    return ((this.size += +!this.has(e)), (r[e] = o && void 0 === t ? '__lodash_hash_undefined__' : t), this);
                }));
            var a = r(91609),
                l = r(79712);
            let c = function (e) {
                    var t = typeof e;
                    return 'string' == t || 'number' == t || 'symbol' == t || 'boolean' == t ? '__proto__' !== e : null === e;
                },
                _ = function (e, t) {
                    var r = e.__data__;
                    return c(t) ? r['string' == typeof t ? 'string' : 'hash'] : r.map;
                };
            function u(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.clear(); ++t < r;) {
                    var o = e[t];
                    this.set(o[0], o[1]);
                }
            }
            ((u.prototype.clear = function () {
                ((this.size = 0), (this.__data__ = { hash: new i(), map: new (l.A || a.A)(), string: new i() }));
            }),
                (u.prototype.delete = function (e) {
                    var t = _(this, e).delete(e);
                    return ((this.size -= !!t), t);
                }),
                (u.prototype.get = function (e) {
                    return _(this, e).get(e);
                }),
                (u.prototype.has = function (e) {
                    return _(this, e).has(e);
                }),
                (u.prototype.set = function (e, t) {
                    var r = _(this, e),
                        o = r.size;
                    return (r.set(e, t), (this.size += +(r.size != o)), this);
                }));
            let d = u;
        },
        70471: (e, t, r) => {
            r.d(t, { P: () => o });
            function o(e, t, r) {
                let o = r ?? e.currentTarget,
                    n = document.createElement('span'),
                    s = Math.max(o.clientWidth, o.clientHeight),
                    i = s / 2,
                    a = o.getBoundingClientRect(),
                    l = 0 === e.clientX ? Math.round(a.width / 2) : e.clientX - a.left,
                    c = 0 === e.clientY ? Math.round(a.height / 2) : e.clientY - a.top;
                ((n.style.width = `${s}px`),
                    (n.style.height = `${s}px`),
                    (n.style.left = 0 === e.clientX ? '0px' : `${l - i}px`),
                    (n.style.top = `${c - i}px`),
                    n.classList.add(t));
                let _ = o.getElementsByClassName(t)[0];
                (_ && _.remove(), o.insertBefore(n, o.firstChild));
            }
        },
        70767: (e, t, r) => {
            r.d(t, { y: () => n });
            var o = r(53548);
            function n(e, t) {
                let r = (0, o.useRef)(t);
                return (
                    (0, o.useEffect)(() => {
                        e && ('function' == typeof e ? e(r.current) : (e.current = r.current));
                    }, [e]),
                    r
                );
            }
        },
        71029: (e, t, r) => {
            r.d(t, { A: () => i });
            var o = r(86763),
                n = r(24842),
                s = r(62016);
            let i = function (e, t) {
                return (0, s.A)((0, n.A)(e, t, o.A), e + '');
            };
        },
        71142: (e, t, r) => {
            r.d(t, { M: () => d, h: () => p });
            var o = r(12540),
                n = r(24767),
                s = r(12737),
                i = r(37322),
                a = r(53548),
                l = r(88800),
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
                _ = {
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
                        view: r,
                        className: i,
                        textPosition: a = 'left',
                        contentLinesCount: c = 2,
                        title: u,
                        description: d,
                        explicitMarkComponent: p,
                        chart: f,
                        children: x,
                        srTitle: v,
                        wrapperClassName: h,
                        ...m
                    } = e;
                    return (0, l.jsxs)('div', {
                        className: (0, o.t)(_.root, i),
                        ref: t,
                        ...m,
                        children: [
                            (0, l.jsx)(s.t, { children: null != v ? v : u }),
                            (0, l.jsx)('div', { className: _.viewContainer, children: r }),
                            (0, l.jsxs)('div', {
                                className: (0, o.t)(_.wrapper, h),
                                children: [
                                    f,
                                    (0, l.jsxs)('div', {
                                        className: (0, o.t)(_.content, _['content_'.concat(a)], _['content_linesCount_'.concat(c)]),
                                        children: [
                                            u &&
                                                (0, l.jsxs)('div', {
                                                    className: _.titleContainer,
                                                    children: [
                                                        (0, l.jsx)(n.t, {
                                                            className: _.title,
                                                            variant: 'div',
                                                            type: 'entity',
                                                            size: 's',
                                                            weight: 'medium',
                                                            lineClamp: 2,
                                                            children: u,
                                                        }),
                                                        p,
                                                    ],
                                                }),
                                            d,
                                            x,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                d = (0, a.forwardRef)((e, t) => (0, l.jsx)(u, { forwardRef: t, ...e })),
                p = (e) => {
                    let {
                            className: t,
                            playControl: r,
                            likeControl: n,
                            menuControl: s,
                            pinControl: a,
                            trailerControl: _,
                            isVisible: u,
                            radius: d = 'default',
                            bottomContainerClassName: p,
                            labelText: f,
                        } = e,
                        x = _ || r,
                        v = s || n;
                    return (0, l.jsxs)('div', {
                        className: (0, o.t)(c.root, c.controls, { [c.controls_visible]: u }, c['controls_radius_'.concat(d)], t),
                        children: [
                            (0, l.jsx)('div', { className: c.top, children: a }),
                            (0, l.jsxs)('div', {
                                className: (0, o.t)(c.bottom, p),
                                children: [
                                    x && (0, l.jsxs)('div', { className: c.bottom_left, children: [_, r] }),
                                    v && (0, l.jsxs)('div', { className: c.bottom_right, children: [s, n] }),
                                ],
                            }),
                            !!f && (0, l.jsx)(i.t, { className: c.label, children: f }),
                        ],
                    });
                };
        },
        72113: (e, t, r) => {
            r.d(t, { N: () => _ });
            var o = r(12540),
                n = r(70767),
                s = r(5332),
                i = r(53548),
                a = r(88800),
                l = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: r, containerClassName: i, children: c, ..._ } = e,
                        u = (0, n.y)(t, null),
                        d = (0, s.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, a.jsx)('div', {
                        className: (0, o.t)(l.root, { [l.root_scrolling]: d, [l.root_notScrolling]: !d }, r),
                        ref: u,
                        ..._,
                        children: (0, a.jsx)('div', { className: (0, o.t)(l.container, i), children: c }),
                    });
                },
                _ = (0, i.forwardRef)((e, t) => (0, a.jsx)(c, { forwardRef: t, ...e }));
        },
        72546: (e, t, r) => {
            e.exports = r.p + 'static/media/dotlottie-player.6ac60574.wasm';
        },
        74304: (e, t, r) => {
            r.d(t, { w: () => _ });
            var o = r(53548),
                n = r(86722),
                s = r(32395),
                i = r(63930),
                a = r(68573),
                l = r(6244),
                c = r(98504);
            let _ = () => {
                let e = (0, o.useContext)(a.k),
                    t = e?.isReady ? e.scope : null,
                    r = (0, o.useContext)(l.F) ?? c.Ve,
                    _ = (0, o.useContext)(s.S),
                    u = (0, o.useContext)(n.p),
                    d = (0, o.useContext)(i.l),
                    p = (0, o.useMemo)(() => (t && u ? { block: u.scope, filter: _, object: d?.scope ?? null, screen: t, tab: r } : null), [u, _, d, t, r]);
                return (0, o.useMemo)(() => (u && p ? { block: u, object: d, snapshot: p } : null), [u, d, p]);
            };
        },
        74402: (e, t, r) => {
            r.d(t, { A: () => d, _: () => f });
            var o = r(12540),
                n = r(18755),
                s = r(70767),
                i = r(19696),
                a = r(53548),
                l = r(98742),
                c = r(88800),
                _ = {
                    root: '_root_124nn_1',
                    root_withContainPaint: '_root_withContainPaint_124nn_5',
                    root_fit_cover: '_root_fit_cover_124nn_8',
                    root_fit_contain: '_root_fit_contain_124nn_11',
                    root_fit_fill: '_root_fit_fill_124nn_14',
                    fallback: '_fallback_124nn_18',
                    fallbackIcon: '_fallbackIcon_124nn_26',
                    loading: '_loading_124nn_30',
                    'gradient-horizontal': '_gradient-horizontal_124nn_1',
                },
                u = (e) => {
                    let { forwardRef: t, className: r, iconVariant: n = 'note', iconSize: s = 'xl', ...a } = e;
                    return (0, c.jsx)('div', {
                        className: (0, o.t)(_.fallback, r),
                        ref: t,
                        ...a,
                        children: (0, c.jsx)(i.t, { variant: n, size: s, className: _.fallbackIcon }),
                    });
                },
                d = (0, a.forwardRef)((e, t) => (0, c.jsx)(u, { forwardRef: t, ...e })),
                p = (e) => {
                    let {
                            forwardRef: t,
                            className: r,
                            size: i = l.i7,
                            withAvatarReplace: u,
                            fit: p,
                            fallbackSrc: f,
                            fallbackIconVariant: x,
                            withAspectRatio: v = !1,
                            withFallback: h = !0,
                            withLoadingIndicator: m,
                            fallbackIconSize: g,
                            alt: b = '',
                            src: y,
                            srcSet: w,
                            withSrcSet: j = !0,
                            createUrlReplacer: k = l.lU,
                            loading: E = 'eager',
                            onLoadBySrc: A,
                            onError: C,
                            ...S
                        } = e,
                        O = (0, s.y)(t, null),
                        [N, R] = (function (e) {
                            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                                [r, o] = (0, a.useState)(t),
                                s = (0, n.c)(() => {
                                    o(!1);
                                });
                            return (
                                (0, a.useLayoutEffect)(() => {
                                    var t;
                                    (null == (t = e.current) ? void 0 : t.complete) && o(!1);
                                }, [e, o]),
                                [r, s]
                            );
                        })(O, m),
                        [z, P] = (0, a.useState)(!1),
                        [T, M] = (0, a.useState)(),
                        L = !y || !!T,
                        I = L ? f : y,
                        D = I,
                        F = w;
                    if (L) F = void 0;
                    else if (y.startsWith('blob:')) F = ''.concat(y, ', ').concat(y, ' 2x');
                    else if (u) {
                        let e = 'orig' === i ? i : 2 * i;
                        ((D = k(y, i, v)), (F = ''.concat(D, ', ').concat(k(y, e, v), ' 2x')));
                    }
                    j || (F = void 0);
                    let U = (0, n.c)(() => {
                        (null == A || A(I), R());
                    });
                    ((0, a.useEffect)(() => {
                        O.current && z && D && (O.current.src = D);
                    }, [I, z, D, O]),
                        (0, a.useEffect)(() => {
                            P(!0);
                        }, []),
                        (0, a.useEffect)(() => {
                            M(void 0);
                        }, [y, f]));
                    let B = (0, n.c)((e) => {
                        ((f || !C) && M(L ? 'fallback' : 'primary'), null == C || C(e));
                    });
                    return I && 'fallback' !== T
                        ? (0, c.jsx)('img', {
                              ref: O,
                              className: (0, o.t)(_.root, _['root_fit_'.concat(p)], { [_.loading]: N, [_.root_withContainPaint]: m }, r),
                              'data-fallback': L || void 0,
                              src: D,
                              srcSet: F,
                              onError: B,
                              onLoad: U,
                              alt: b,
                              loading: E,
                              ...S,
                          })
                        : h
                          ? (0, c.jsx)(d, { className: r, iconSize: g, iconVariant: x, ref: O })
                          : null;
                },
                f = (0, a.forwardRef)((e, t) => (0, c.jsx)(p, { forwardRef: t, ...e }));
        },
        74428: (e, t, r) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    formatUrl: function () {
                        return s;
                    },
                    formatWithValidation: function () {
                        return a;
                    },
                    urlObjectKeys: function () {
                        return i;
                    },
                }));
            let o = r(28854)._(r(56804)),
                n = /https?|ftp|gopher|file/;
            function s(e) {
                let { auth: t, hostname: r } = e,
                    s = e.protocol || '',
                    i = e.pathname || '',
                    a = e.hash || '',
                    l = e.query || '',
                    c = !1;
                ((t = t ? encodeURIComponent(t).replace(/%3A/i, ':') + '@' : ''),
                    e.host ? (c = t + e.host) : r && ((c = t + (~r.indexOf(':') ? '[' + r + ']' : r)), e.port && (c += ':' + e.port)),
                    l && 'object' == typeof l && (l = String(o.urlQueryToSearchParams(l))));
                let _ = e.search || (l && '?' + l) || '';
                return (
                    s && !s.endsWith(':') && (s += ':'),
                    e.slashes || ((!s || n.test(s)) && !1 !== c) ? ((c = '//' + (c || '')), i && '/' !== i[0] && (i = '/' + i)) : c || (c = ''),
                    a && '#' !== a[0] && (a = '#' + a),
                    _ && '?' !== _[0] && (_ = '?' + _),
                    '' + s + c + (i = i.replace(/[?#]/g, encodeURIComponent)) + (_ = _.replace('#', '%23')) + a
                );
            }
            let i = ['auth', 'hash', 'host', 'hostname', 'href', 'path', 'pathname', 'port', 'protocol', 'query', 'search', 'slashes'];
            function a(e) {
                return s(e);
            }
        },
        74648: (e, t, r) => {
            r.d(t, { A: () => c });
            var o = r(88092),
                n = r(53548),
                s = r(3217),
                i = r(50987);
            function a(e) {
                var t = (0, i.A)(),
                    r = t.formatMessage,
                    o = t.textComponent,
                    s = void 0 === o ? n.Fragment : o,
                    a = e.id,
                    l = e.description,
                    c = e.defaultMessage,
                    _ = e.values,
                    u = e.children,
                    d = e.tagName,
                    p = void 0 === d ? s : d,
                    f = r({ id: a, description: l, defaultMessage: c }, _, { ignoreTag: e.ignoreTag });
                return 'function' == typeof u ? u(Array.isArray(f) ? f : [f]) : p ? n.createElement(p, null, f) : n.createElement(n.Fragment, null, f);
            }
            a.displayName = 'FormattedMessage';
            var l = n.memo(a, function (e, t) {
                var r = e.values,
                    n = (0, o.__rest)(e, ['values']),
                    i = t.values,
                    a = (0, o.__rest)(t, ['values']);
                return (0, s.bN)(i, r) && (0, s.bN)(n, a);
            });
            l.displayName = 'MemoizedFormattedMessage';
            let c = l;
        },
        76124: (e, t, r) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'default', {
                    enumerable: !0,
                    get: function () {
                        return n;
                    },
                }));
            let o = r(70405)._(r(60527));
            function n(e, t) {
                var r;
                let n = {};
                'function' == typeof e && (n.loader = e);
                let s = { ...n, ...t };
                return (0, o.default)({ ...s, modules: null == (r = s.loadableGenerated) ? void 0 : r.modules });
            }
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        79712: (e, t, r) => {
            r.d(t, { A: () => s });
            var o = r(18354),
                n = r(2374);
            let s = (0, o.A)(n.A, 'Map');
        },
        82305: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = function (e) {
                return 'number' == typeof e && e > -1 && e % 1 == 0 && e <= 0x1fffffffffffff;
            };
        },
        83169: (e, t, r) => {
            r.d(t, { A: () => s });
            var o = r(7865),
                n = r(82305);
            let s = function (e) {
                return null != e && (0, n.A)(e.length) && !(0, o.A)(e);
            };
        },
        83367: (e, t, r) => {
            r.d(t, { A: () => n });
            var o = r(89028);
            let n = function (e, t, r) {
                '__proto__' == t && o.A ? (0, o.A)(e, t, { configurable: !0, enumerable: !0, value: r, writable: !0 }) : (e[t] = r);
            };
        },
        84434: (e, t, r) => {
            r.d(t, { A: () => c });
            var o = r(3176),
                n = r(50273);
            let s = function (e) {
                return (0, n.A)(e) && '[object Arguments]' == (0, o.A)(e);
            };
            var i = Object.prototype,
                a = i.hasOwnProperty,
                l = i.propertyIsEnumerable;
            let c = s(
                (function () {
                    return arguments;
                })(),
            )
                ? s
                : function (e) {
                      return (0, n.A)(e) && a.call(e, 'callee') && !l.call(e, 'callee');
                  };
        },
        84807: (e, t, r) => {
            r.d(t, { D: () => l });
            var o = r(53548),
                n = r(58779),
                s = r(51360),
                i = r(74304),
                a = r(61647);
            let l = (0, n.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: r = 1e3, enabled: n = !0, onVisibilityChange: l, threshold: c = 0.8 } = e,
                    _ = (0, s.N)(),
                    u = (0, i.w)(),
                    d = u?.object,
                    p = u?.block.claimLoadedSession,
                    f = !!u,
                    x = (0, a.c)((e, t) => (u && u.object === e && u.block.claimLoadedSession === t ? _.createBlockReporter(u.snapshot) : null)),
                    v = (0, o.useRef)(t),
                    h = (0, o.useRef)(l),
                    [m, g] = (0, o.useState)(null),
                    b = (0, a.c)((e) => g(e));
                ((v.current = t), (h.current = l));
                let y = !!t;
                return (
                    (0, o.useEffect)(() => {
                        if (!n || !m || !d || 'string' != typeof d.scope.objectId || !p || !f || (!y && !m.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            o = null,
                            s = null,
                            i = () => {
                                s && (clearTimeout(s), (s = null));
                                let e = t?.hide();
                                (d.activeViewSession === t && (d.activeViewSession = null), (t = null), e && (o?.hidden({ viewUuid: e }), h.current?.(!1)), (o = null));
                            },
                            a = (
                                v.current ??
                                ((e, t, r) => {
                                    let o = r.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!o) throw Error('IntersectionObserver is not available');
                                    return new o(e, t);
                                })
                            )(
                                (n) => {
                                    e ||
                                        n.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void i();
                                            s ||
                                                t?.isVisible ||
                                                (s = setTimeout(() => {
                                                    s = null;
                                                    let e = x(d, p);
                                                    if (!e) return;
                                                    ((t ??= p() ?? d.viewSession), (d.activeViewSession = t));
                                                    let r = t.show();
                                                    r && ((o = e), e.showed({ viewUuid: r }), h.current?.(!0));
                                                }, r));
                                        });
                                },
                                { threshold: c },
                                m,
                            );
                        return (
                            a.observe(m),
                            () => {
                                ((e = !0), i(), a.unobserve(m), a.disconnect());
                            }
                        );
                    }, [m, p, d, r, n, y, c, f, x]),
                    b
                );
            });
        },
        84961: (e, t, r) => {
            r.d(t, { eO: () => u, PA: () => b });
            var o,
                n,
                s = r(96706),
                i = r(53548);
            if (!i.useState) throw Error('mobx-react-lite requires React with Hooks support');
            if (!s.Gn) throw Error('mobx-react-lite@3 requires mobx at least version 6 to be available');
            var a = r(53405);
            function l(e) {
                e();
            }
            function c(e) {
                return (0, s.yl)(e);
            }
            var _ = !1;
            function u(e) {
                _ = e;
            }
            var d = (function () {
                    function e(e) {
                        var t = this;
                        (Object.defineProperty(this, 'finalize', { enumerable: !0, configurable: !0, writable: !0, value: e }),
                            Object.defineProperty(this, 'registrations', { enumerable: !0, configurable: !0, writable: !0, value: new Map() }),
                            Object.defineProperty(this, 'sweepTimeout', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                            Object.defineProperty(this, 'sweep', {
                                enumerable: !0,
                                configurable: !0,
                                writable: !0,
                                value: function (e) {
                                    (void 0 === e && (e = 1e4), clearTimeout(t.sweepTimeout), (t.sweepTimeout = void 0));
                                    var r = Date.now();
                                    (t.registrations.forEach(function (o, n) {
                                        r - o.registeredAt >= e && (t.finalize(o.value), t.registrations.delete(n));
                                    }),
                                        t.registrations.size > 0 && t.scheduleSweep());
                                },
                            }),
                            Object.defineProperty(this, 'finalizeAllImmediately', {
                                enumerable: !0,
                                configurable: !0,
                                writable: !0,
                                value: function () {
                                    t.sweep(0);
                                },
                            }));
                    }
                    return (
                        Object.defineProperty(e.prototype, 'register', {
                            enumerable: !1,
                            configurable: !0,
                            writable: !0,
                            value: function (e, t, r) {
                                (this.registrations.set(r, { value: t, registeredAt: Date.now() }), this.scheduleSweep());
                            },
                        }),
                        Object.defineProperty(e.prototype, 'unregister', {
                            enumerable: !1,
                            configurable: !0,
                            writable: !0,
                            value: function (e) {
                                this.registrations.delete(e);
                            },
                        }),
                        Object.defineProperty(e.prototype, 'scheduleSweep', {
                            enumerable: !1,
                            configurable: !0,
                            writable: !0,
                            value: function () {
                                void 0 === this.sweepTimeout && (this.sweepTimeout = setTimeout(this.sweep, 1e4));
                            },
                        }),
                        e
                    );
                })(),
                p = new ('undefined' != typeof FinalizationRegistry ? FinalizationRegistry : d)(function (e) {
                    var t;
                    (null == (t = e.reaction) || t.dispose(), (e.reaction = null));
                }),
                f = r(45621);
            function x(e) {
                e.reaction = new s.qT('observer'.concat(e.name), function () {
                    var t;
                    ((e.stateVersion = Symbol()), null == (t = e.onStoreChange) || t.call(e));
                });
            }
            var v = 'function' == typeof Symbol && Symbol.for,
                h = null != (n = null == (o = Object.getOwnPropertyDescriptor(function () {}, 'name')) ? void 0 : o.configurable) && n,
                m = v
                    ? Symbol.for('react.forward_ref')
                    : 'function' == typeof i.forwardRef &&
                      (0, i.forwardRef)(function (e) {
                          return null;
                      }).$$typeof,
                g = v
                    ? Symbol.for('react.memo')
                    : 'function' == typeof i.memo &&
                      (0, i.memo)(function (e) {
                          return null;
                      }).$$typeof;
            function b(e, t) {
                if (g && e.$$typeof === g)
                    throw Error(
                        "[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
                    );
                if (_) return e;
                var r,
                    o,
                    n,
                    s = null != (n = null == t ? void 0 : t.forwardRef) && n,
                    a = e,
                    l = e.displayName || e.name;
                if (m && e.$$typeof === m && ((s = !0), 'function' != typeof (a = e.render)))
                    throw Error('[mobx-react-lite] `render` property of ForwardRef was not a function');
                var u = function (e, t) {
                    return (function (e, t) {
                        if ((void 0 === t && (t = 'observed'), _)) return e();
                        var r,
                            o,
                            n = i.useRef(null);
                        if (!n.current) {
                            var s = {
                                reaction: null,
                                onStoreChange: null,
                                stateVersion: Symbol(),
                                name: t,
                                subscribe: function (e) {
                                    return (
                                        p.unregister(s),
                                        (s.onStoreChange = e),
                                        s.reaction || (x(s), (s.stateVersion = Symbol())),
                                        function () {
                                            var e;
                                            ((s.onStoreChange = null), null == (e = s.reaction) || e.dispose(), (s.reaction = null));
                                        }
                                    );
                                },
                                getSnapshot: function () {
                                    return s.stateVersion;
                                },
                            };
                            n.current = s;
                        }
                        var a = n.current;
                        if (
                            (a.reaction || (x(a), p.register(n, a, a)),
                            i.useDebugValue(a.reaction, c),
                            (0, f.useSyncExternalStore)(a.subscribe, a.getSnapshot, a.getSnapshot),
                            a.reaction.track(function () {
                                try {
                                    r = e();
                                } catch (e) {
                                    o = e;
                                }
                            }),
                            o)
                        )
                            throw o;
                        return r;
                    })(function () {
                        return a(e, t);
                    }, l);
                };
                return (
                    (u.displayName = e.displayName),
                    h && Object.defineProperty(u, 'name', { value: e.name, writable: !0, configurable: !0 }),
                    e.contextTypes && (u.contextTypes = e.contextTypes),
                    s && (u = (0, i.forwardRef)(u)),
                    (r = e),
                    (o = u = (0, i.memo)(u)),
                    Object.keys(r).forEach(function (e) {
                        y[e] || Object.defineProperty(o, e, Object.getOwnPropertyDescriptor(r, e));
                    }),
                    u
                );
            }
            var y = { $$typeof: !0, render: !0, compare: !0, type: !0, displayName: !0 };
            (!(function (e) {
                (e || (e = l), (0, s.jK)({ reactionScheduler: e }));
            })(a.unstable_batchedUpdates),
                p.finalizeAllImmediately);
        },
        85491: (e, t, r) => {
            r.d(t, { Kp: () => x, oz: () => p, tU: () => d, zb: () => _ });
            var o = r(12540),
                n = r(31006),
                s = r(53548),
                i = r(88800),
                a = { root: '_root_v06d5_1', button: '_button_v06d5_5', button_active: '_button_active_v06d5_9' },
                l = { root: '_root_r0bjp_1' },
                c = { root: '_root_p7d48_1' },
                _ = (e) => {
                    let [t, r] = (0, s.useState)(e);
                    (0, s.useLayoutEffect)(() => {
                        r(e);
                    }, [e]);
                    let o = (0, s.useCallback)((e) => {
                        r(e);
                    }, []);
                    return (0, s.useMemo)(() => ({ value: t, onTabChange: o }), [t, o]);
                },
                u = (e) => {
                    let { className: t, variant: r = 'default', value: n, disabled: a, onTabChange: l, children: _, forwardRef: u, elementId: d = '', ...p } = e;
                    return (0, i.jsx)('ol', {
                        className: (0, o.t)(c.root, c['root_variant_'.concat(r)], t),
                        ref: u,
                        role: 'tablist',
                        ...p,
                        children: _ && s.Children.map(_, (e) => (0, s.cloneElement)(e, { onTabChange: l, active: e.props.value === n, disabled: a, elementId: d })),
                    });
                },
                d = (0, s.forwardRef)((e, t) => (0, i.jsx)(u, { forwardRef: t, ...e })),
                p = (e) => {
                    let { className: t, onTabChange: r, active: l, value: c, loadingComponent: _, isLoadingInProgress: u, children: d, elementId: p = '', ...f } = e,
                        x = (0, s.useCallback)(() => {
                            null == r || r(c);
                        }, [r, c]);
                    return u
                        ? _
                        : (0, i.jsx)('li', {
                              className: a.root,
                              children: (0, i.jsx)(n.t, {
                                  className: (0, o.t)(a.button, { [a.button_active]: l }, t),
                                  onClick: x,
                                  role: 'tab',
                                  id: ''.concat(p, '-').concat(c, '-tab'),
                                  'aria-controls': ''.concat(p, '-').concat(c, '-tabpanel'),
                                  'aria-selected': l,
                                  ...f,
                                  children: d,
                              }),
                          });
                },
                f = (e) => {
                    let { className: t, name: r, value: n, children: s, elementId: a = '', forwardRef: c, ..._ } = e;
                    return (0, i.jsx)('div', {
                        className: (0, o.t)(l.root, t),
                        role: 'tabpanel',
                        hidden: n !== r,
                        id: ''.concat(a, '-').concat(n, '-tabpanel'),
                        'aria-labelledby': ''.concat(a, '-').concat(n, '-tab'),
                        ref: c,
                        ..._,
                        children: n === r && s,
                    });
                },
                x = (0, s.forwardRef)((e, t) => (0, i.jsx)(f, { forwardRef: t, ...e }));
        },
        85873: (e, t, r) => {
            r.d(t, { a: () => p });
            var o = r(12540),
                n = r(5298),
                s = r(31006),
                i = r(19696),
                a = r(97674),
                l = r(20329),
                c = r(53548),
                _ = r(88800),
                u = r(87819),
                d = {
                    root: '_root_kr523_1',
                    root_withBlackShadow: '_root_withBlackShadow_kr523_13',
                    root_placement_default: '_root_placement_default_kr523_16',
                    root_placement_center: '_root_placement_center_kr523_19',
                    root_placement_right: '_root_placement_right_kr523_23',
                    root_size_default: '_root_size_default_kr523_26',
                    root_size_fitContent: '_root_size_fitContent_kr523_26',
                    root_size_fullscreen: '_root_size_fullscreen_kr523_37',
                    overlay: '_overlay_kr523_45',
                    overlay_transparent: '_overlay_transparent_kr523_48',
                    overlay_full: '_overlay_full_kr523_51',
                    header: '_header_kr523_55',
                    title: '_title_kr523_65',
                    closeButton: '_closeButton_kr523_70',
                    content: '_content_kr523_75',
                    content_withHeader: '_content_withHeader_kr523_78',
                },
                p = (e) => {
                    let {
                            initialOpen: t = !1,
                            open: r,
                            onOpenChange: p,
                            children: f,
                            className: x,
                            labelClose: v,
                            onClose: h,
                            placement: m = 'default',
                            size: g = 'default',
                            title: b,
                            header: y,
                            showHeader: w = !0,
                            headerClassName: j,
                            style: k,
                            contentClassName: E,
                            overlayClassName: A,
                            portalNode: C,
                            closeOnOutsidePress: S = !0,
                            withOverlay: O = !0,
                            withAnimation: N = !0,
                            closeButtonProps: R,
                            closeButtonDataTestId: z,
                            containerProps: P,
                            titleDataTestId: T,
                            escapeKey: M = !0,
                            lockScroll: L = !0,
                            overlayColor: I = 'transparent',
                            isMobile: D,
                            disableFocusTrap: F = !1,
                            disableGuards: U = !1,
                            restoreFocus: B = !0,
                            enableSwipe: H = !1,
                            swipableProps: V = {},
                            transitionDuration: $ = 300,
                            customCloseButton: W,
                            ...X
                        } = e,
                        [K, q] = (0, c.useState)(t),
                        G = (0, c.useRef)(null),
                        Y = null != r ? r : K,
                        { context: Q, refs: Z } = (0, u.we)({ open: Y, onOpenChange: null != p ? p : q }),
                        { handlers: J } = (({ ref: e, swipeableProps: t = {}, onClose: r, disableSwipe: o, placement: n, threshold: s }) => {
                            let i = (0, c.useMemo)(() => {
                                switch (n) {
                                    case 'default':
                                    default:
                                        return l.t.BOTTOM;
                                    case 'right':
                                        return l.t.RIGHT;
                                }
                            }, [n]);
                            return (0, l.n)({ ref: e, swipeableProps: t, onClose: r, disableSwipe: o, placement: i, threshold: s });
                        })({ ref: Z.floating, onClose: h, placement: m, disableSwipe: !H || !D || 'center' === m, swipeableProps: { ...V, preventScrollOnSwipe: H } }),
                        ee = (0, u.SV)([Z.setFloating, null == J ? void 0 : J.ref]),
                        et = (0, u.It)(Q),
                        er = (0, u.s9)(Q, { outsidePressEvent: 'mousedown', outsidePress: S, escapeKey: M }),
                        eo = (0, u.kp)(Q),
                        { getFloatingProps: en } = (0, u.bv)([et, er, eo]),
                        { status: es } = (0, u.$X)(Q),
                        [ei, ea] = (() => {
                            switch (m) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: el, styles: ec } = (0, u.DL)(Q, { initial: { opacity: 0, transform: ei }, open: { opacity: 1, transform: ea }, duration: $ }),
                        e_ = (0, c.useMemo)(() => {
                            var e;
                            return {
                                ...k,
                                '--header-height': G.current ? ''.concat(null == (e = G.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(N ? ec : {}),
                                ...(D && (Y || 'close' === es) && 'center' !== m ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == J ? void 0 : J.onMouseDown,
                            };
                        }, [k, N, ec, Y, null == J ? void 0 : J.onMouseDown, D, es, m]),
                        eu = (0, c.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return el
                        ? (0, _.jsxs)(u.XF, {
                              root: null != C ? C : void 0,
                              children: [
                                  O && (0, _.jsx)(u.zR, { className: (0, o.t)(d.overlay, A, d['overlay_'.concat(I)]), onClick: eu }),
                                  (0, _.jsx)(u.s3, {
                                      context: Q,
                                      guards: !U,
                                      modal: !F,
                                      returnFocus: B,
                                      children: (0, _.jsx)(n.t, {
                                          enabled: L && Y,
                                          children: (0, _.jsxs)('div', {
                                              ...X,
                                              ref: ee,
                                              ...en(),
                                              'aria-modal': !F,
                                              style: e_,
                                              className: (0, o.t)(
                                                  d.root,
                                                  d['root_size_'.concat(g)],
                                                  d['root_placement_'.concat(m)],
                                                  { [d.root_withBlackShadow]: O && 'full' === I },
                                                  x,
                                              ),
                                              ...P,
                                              children: [
                                                  w &&
                                                      (0, _.jsxs)('header', {
                                                          className: (0, o.t)(d.header, j),
                                                          ref: G,
                                                          children: [
                                                              b && (0, _.jsx)(a.t, { className: d.title, variant: 'h3', 'data-test-id': T, children: b }),
                                                              y,
                                                              null != W
                                                                  ? W
                                                                  : (0, _.jsx)(s.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, _.jsx)(i.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: h,
                                                                        'aria-label': v,
                                                                        className: d.closeButton,
                                                                        'data-test-id': z,
                                                                        ...R,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, _.jsx)('div', { className: (0, o.t)(d.content, { [d.content_withHeader]: w }, E), children: f }),
                                              ],
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
                };
        },
        86722: (e, t, r) => {
            r.d(t, { p: () => o });
            let o = (0, r(53548).createContext)(null);
        },
        86763: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = function (e) {
                return e;
            };
        },
        87013: (e, t, r) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'isLocalURL', {
                    enumerable: !0,
                    get: function () {
                        return s;
                    },
                }));
            let o = r(20498),
                n = r(42411);
            function s(e) {
                if (!(0, o.isAbsoluteUrl)(e)) return !0;
                try {
                    let t = (0, o.getLocationOrigin)(),
                        r = new URL(e, t);
                    return r.origin === t && (0, n.hasBasePath)(r.pathname);
                } catch (e) {
                    return !1;
                }
            }
        },
        87070: (e, t, r) => {
            r.d(t, { A: () => _ });
            let o = function (e, t) {
                for (var r = -1, o = Array(e); ++r < e;) o[r] = t(r);
                return o;
            };
            var n = r(84434),
                s = r(88710),
                i = r(61759),
                a = r(19642),
                l = r(64664),
                c = Object.prototype.hasOwnProperty;
            let _ = function (e, t) {
                var r = (0, s.A)(e),
                    _ = !r && (0, n.A)(e),
                    u = !r && !_ && (0, i.A)(e),
                    d = !r && !_ && !u && (0, l.A)(e),
                    p = r || _ || u || d,
                    f = p ? o(e.length, String) : [],
                    x = f.length;
                for (var v in e)
                    (t || c.call(e, v)) &&
                        !(
                            p &&
                            ('length' == v ||
                                (u && ('offset' == v || 'parent' == v)) ||
                                (d && ('buffer' == v || 'byteLength' == v || 'byteOffset' == v)) ||
                                (0, a.A)(v, x))
                        ) &&
                        f.push(v);
                return f;
            };
        },
        88542: (e, t, r) => {
            r.d(t, { d: () => n });
            var o = r(53548),
                n = () => {
                    let [e, t] = (0, o.useState)(null);
                    return [
                        e,
                        (0, o.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        89028: (e, t, r) => {
            r.d(t, { A: () => n });
            var o = r(18354);
            let n = (function () {
                try {
                    var e = (0, o.A)(Object, 'defineProperty');
                    return (e({}, '', {}), e);
                } catch (e) {}
            })();
        },
        91609: (e, t, r) => {
            r.d(t, { A: () => a });
            var o = r(44815);
            let n = function (e, t) {
                for (var r = e.length; r--;) if ((0, o.A)(e[r][0], t)) return r;
                return -1;
            };
            var s = Array.prototype.splice;
            function i(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.clear(); ++t < r;) {
                    var o = e[t];
                    this.set(o[0], o[1]);
                }
            }
            ((i.prototype.clear = function () {
                ((this.__data__ = []), (this.size = 0));
            }),
                (i.prototype.delete = function (e) {
                    var t = this.__data__,
                        r = n(t, e);
                    return !(r < 0) && (r == t.length - 1 ? t.pop() : s.call(t, r, 1), --this.size, !0);
                }),
                (i.prototype.get = function (e) {
                    var t = this.__data__,
                        r = n(t, e);
                    return r < 0 ? void 0 : t[r][1];
                }),
                (i.prototype.has = function (e) {
                    return n(this.__data__, e) > -1;
                }),
                (i.prototype.set = function (e, t) {
                    var r = this.__data__,
                        o = n(r, e);
                    return (o < 0 ? (++this.size, r.push([e, t])) : (r[o][1] = t), this);
                }));
            let a = i;
        },
        92520: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = function (e, t) {
                var r = -1,
                    o = e.length;
                for (t || (t = Array(o)); ++r < o;) t[r] = e[r];
                return t;
            };
        },
        94177: (e, t) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    bindSnapshot: function () {
                        return i;
                    },
                    createAsyncLocalStorage: function () {
                        return s;
                    },
                    createSnapshot: function () {
                        return a;
                    },
                }));
            let r = Object.defineProperty(Error('Invariant: AsyncLocalStorage accessed in runtime where it is not available'), '__NEXT_ERROR_CODE', {
                value: 'E504',
                enumerable: !1,
                configurable: !0,
            });
            class o {
                disable() {
                    throw r;
                }
                getStore() {}
                run() {
                    throw r;
                }
                exit() {
                    throw r;
                }
                enterWith() {
                    throw r;
                }
                static bind(e) {
                    return e;
                }
            }
            let n = 'undefined' != typeof globalThis && globalThis.AsyncLocalStorage;
            function s() {
                return n ? new n() : new o();
            }
            function i(e) {
                return n ? n.bind(e) : o.bind(e);
            }
            function a() {
                return n
                    ? n.snapshot()
                    : function (e, ...t) {
                          return e(...t);
                      };
            }
        },
        94729: (e, t, r) => {
            r.d(t, { A: () => o });
            let o = function (e, t, r) {
                for (var o = -1, n = Object(e), s = r(e), i = s.length; i--;) {
                    var a = s[++o];
                    if (!1 === t(n[a], a, n)) break;
                }
                return e;
            };
        },
        96669: (e, t, r) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorage', {
                    enumerable: !0,
                    get: function () {
                        return o.workAsyncStorageInstance;
                    },
                }));
            let o = r(20603);
        },
        97674: (e, t, r) => {
            r.d(t, { t: () => c });
            var o = r(12540),
                n = r(24767),
                s = r(53548),
                i = r(88800),
                a = {
                    root_size_xs: '_root_size_xs_zio45_2',
                    root_size_s: '_root_size_s_zio45_10',
                    root_size_m: '_root_size_m_zio45_18',
                    root_size_l: '_root_size_l_zio45_26',
                    root_size_xl: '_root_size_xl_zio45_34',
                    root_size_xxl: '_root_size_xxl_zio45_42',
                    root_size_xxxl: '_root_size_xxxl_zio45_50',
                    root_size_xxxxl: '_root_size_xxxxl_zio45_58',
                    root_size_xxxxxl: '_root_size_xxxxxl_zio45_66',
                    root_weight_bold: '_root_weight_bold_zio45_74',
                    root_weight_black: '_root_weight_black_zio45_77',
                },
                l = ({ forwardRef: e, variant: t, weight: r = 'bold', size: s = 's', className: l, children: c, ..._ }) =>
                    (0, i.jsx)(n.n, { variant: t, ref: e, className: (0, o.t)(a.root, a[`root_size_${s}`], a[`root_weight_${r}`], l), ..._, children: c }),
                c = (0, s.forwardRef)((e, t) => (0, i.jsx)(l, { forwardRef: t, ...e }));
        },
        98504: (e, t, r) => {
            r.d(t, { Ve: () => i, Vn: () => n, p6: () => s, w: () => o });
            let o = '',
                n = 0,
                s = !1,
                i = Object.freeze({ tabId: o, tabPos: 0, isTabSelectedByDefault: !1 });
        },
        98742: (e, t, r) => {
            var o, n;
            (r.d(t, { i7: () => s, lU: () => a, OZ: () => c, g8: () => _ }), r(61610), r(80565));
            let s = 100,
                i = [30, 50, 80, 100, 200, 300, 400, 600, 800, 1e3],
                a = (e, t, r) => {
                    let o, n;
                    if ('orig' === t) o = 'orig';
                    else {
                        let e = t ? ((e) => [...i].sort((t, r) => Math.abs(e - t) - Math.abs(e - r))[0] || s)(t) : s;
                        o = r ? `m${e}x${e}` : `${e}x${e}`;
                    }
                    return ((n = e.replace('%%', o)), `https://${n.replace(/^(https*:\/\/)/, '')}`);
                },
                l = /^data-[a-zA-Z0-9-_]+$/,
                c = (e) => Object.entries(e).reduce((e, [t, r]) => (l.test(t) && 'string' == typeof r && (e[t] = r), e), {}),
                _ = (e) => {
                    let { r: t, g: r, b: o } = ((e) => ({ r: parseInt(e.slice(1, 3), 16), g: parseInt(e.slice(3, 5), 16), b: parseInt(e.slice(5, 7), 16) }))(e),
                        n = Math.min((t /= 255), (r /= 255), (o /= 255)),
                        s = Math.max(t, r, o),
                        i = s - n,
                        a = 0,
                        l = 0,
                        c = (n + s) / 2;
                    return (
                        (a = Math.round(60 * (a = 0 === i ? 0 : s === t ? ((r - o) / i) % 6 : s === r ? (o - t) / i + 2 : (t - r) / i + 4))) < 0 && (a += 360),
                        0 !== i && (l = i / (1 - Math.abs(2 * c - 1))),
                        { h: a, s: Number((100 * l).toFixed(1)), l: Number((100 * c).toFixed(1)) }
                    );
                };
            (!(function (e) {
                ((e.INVALID_URL = 'invalid-url'), (e.DISALLOWED_PROTOCOL = 'disallowed-protocol'), (e.CREDENTIALS_NOT_ALLOWED = 'credentials-not-allowed'));
            })(o || (o = {})),
                (function (e) {
                    ((e.HTTP = 'http:'), (e.HTTPS = 'https:'), (e.MAILTO = 'mailto:'), (e.TEL = 'tel:'));
                })(n || (n = {})));
        },
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8865],
    {
        662: (e, t, r) => {
            'use strict';
            r.d(t, { BL: () => d, Gv: () => c, L5: () => u });
            var n = r(53548),
                o = typeof window > 'u',
                i = !o,
                { innerWidth: s = 0, innerHeight: a = 0 } = o ? {} : window,
                l = { threshold: 0, preflightCheck: !0 };
            function u(e, t = 'data-intersection-property-id') {
                return e?.getAttribute?.(t) ?? e.attributes[0];
            }
            function c(e, t) {
                let r = new IntersectionObserver((t) => {
                    t.forEach((t) => {
                        e(t, r);
                    });
                }, t);
                return r;
            }
            function d(e, t, r) {
                let [{ freezeOnceVisible: d, preflightCheck: f, ...h }, p = !1] = 'boolean' == typeof t || void 0 === t ? [l, t] : [{ ...l, ...t }, r],
                    [_, v] = (0, n.useState)({}),
                    g = (0, n.useRef)(new Set()),
                    m = (0, n.useMemo)(
                        () =>
                            p || o
                                ? null
                                : c((e) => {
                                      let t = u(e.target);
                                      if (t && m) {
                                          if (g.current.has(t)) return;
                                          (v((r) => ({ ...r, [t]: { isIntersecting: e.isIntersecting } })),
                                              d && e.isIntersecting && (g.current.add(t), m.unobserve(e.target)));
                                      }
                                  }, h),
                        [p],
                    );
                return (
                    i &&
                        (0, n.useLayoutEffect)(
                            () => (
                                m &&
                                    !p &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                f &&
                                                (t = (function (e) {
                                                    let { top: t, right: r, bottom: n, left: o } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= a) || (n >= 0 && n <= a)) && ((o >= 0 && o <= s) || (r >= 0 && r <= s));
                                                })(e.current))
                                            ) {
                                                let t = u(e.current);
                                                v((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || m.observe(e.current);
                                        }
                                    }),
                                () => {
                                    m && m.disconnect();
                                }
                            ),
                            [p, m, e.length],
                        ),
                    _
                );
            }
        },
        1952: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => s });
            var n = r(12540),
                o = r(88800),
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
            function s(e) {
                let { isActive: t, className: r, radius: s = 'm', width: a, height: l, children: u, ...c } = e,
                    d = {};
                return (
                    void 0 !== a && (d.width = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    void 0 !== l && (d.height = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    (0, o.jsx)('div', {
                        className: (0, n.t)(i.root, i['root_radius_'.concat(s)], { [i.root_active]: t }, r),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ...c,
                        style: d,
                        children: u,
                    })
                );
            }
        },
        4182: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { r: () => n }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(n || (n = {})));
        },
        6801: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { M: () => n }),
                (function (e) {
                    // for PulseSync: BEGIN substituted-track enum extension
                    ((e.MODAL = 'modal'),
                        (e.FOREIGN_AGENT = 'foreignAgent'),
                        (e.INFORMATIONAL = 'informational'),
                        (e.AGE_18 = 'age18'),
                        (e.EXPLICIT = 'explicit'),
                        (e.DESCRIPTION_TEXT = 'descriptionText'),
                        (e.AGE_18_ICON = 'age18Icon'),
                        (e.EXPLICIT_ICON = 'explicitIcon'),
                        (e.EXCLAMATION_ICON = 'exclamationIcon'),
                        (e.SUBSTITUTED_ICON = 'substitutedIcon'));
                    // for PulseSync: END substituted-track enum extension
                })(n || (n = {})));
        },
        7600: (e, t, r) => {
            'use strict';
            r.d(t, { S: () => l });
            var n = r(53548),
                o = r(58779),
                i = r(51360),
                s = r(74304),
                a = r(61647);
            let l = (0, o.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, s.w)(),
                    r = (0, n.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)((e) => {
                    t?.object &&
                        r &&
                        r.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        12389: (e, t, r) => {
            'use strict';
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
            let n = r(28854),
                o = r(88800),
                i = n._(r(53548)),
                s = r(74428),
                a = r(92746),
                l = r(7733),
                u = r(13985),
                c = r(20498),
                d = r(13872);
            r(4115);
            let f = r(53437),
                h = r(87013),
                p = r(48985);
            function _(e) {
                return 'string' == typeof e ? e : (0, s.formatUrl)(e);
            }
            function v(e) {
                let t,
                    r,
                    n,
                    [s, v] = (0, i.useOptimistic)(f.IDLE_LINK_STATUS),
                    m = (0, i.useRef)(null),
                    {
                        href: y,
                        as: b,
                        children: w,
                        prefetch: S = null,
                        passHref: x,
                        replace: O,
                        shallow: k,
                        scroll: j,
                        onClick: C,
                        onMouseEnter: E,
                        onTouchStart: I,
                        legacyBehavior: N = !1,
                        onNavigate: R,
                        ref: T,
                        unstable_dynamicOnHover: P,
                        ...L
                    } = e;
                ((t = w), N && ('string' == typeof t || 'number' == typeof t) && (t = (0, o.jsx)('a', { children: t })));
                let A = i.default.useContext(a.AppRouterContext),
                    M = !1 !== S,
                    U = null === S || 'auto' === S ? l.PrefetchKind.AUTO : l.PrefetchKind.FULL,
                    { href: D, as: B } = i.default.useMemo(() => {
                        let e = _(y);
                        return { href: e, as: b ? _(b) : e };
                    }, [y, b]);
                N && (r = i.default.Children.only(t));
                let F = N ? r && 'object' == typeof r && r.ref : T,
                    z = i.default.useCallback(
                        (e) => (
                            null !== A && (m.current = (0, f.mountLinkInstance)(e, D, A, U, M, v)),
                            () => {
                                (m.current && ((0, f.unmountLinkForCurrentNavigation)(m.current), (m.current = null)), (0, f.unmountPrefetchableInstance)(e));
                            }
                        ),
                        [M, D, A, U, v],
                    ),
                    V = {
                        ref: (0, u.useMergedRef)(z, F),
                        onClick(e) {
                            (N || 'function' != typeof C || C(e),
                                N && r.props && 'function' == typeof r.props.onClick && r.props.onClick(e),
                                A &&
                                    (e.defaultPrevented ||
                                        (function (e, t, r, n, o, s, a) {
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
                                                if (!(0, h.isLocalURL)(t)) {
                                                    o && (e.preventDefault(), location.replace(t));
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
                                                i.default.startTransition(() => {
                                                    (0, p.dispatchNavigateAction)(r || t, o ? 'replace' : 'push', null == s || s, n.current);
                                                });
                                            }
                                        })(e, D, B, m, O, j, R)));
                        },
                        onMouseEnter(e) {
                            (N || 'function' != typeof E || E(e),
                                N && r.props && 'function' == typeof r.props.onMouseEnter && r.props.onMouseEnter(e),
                                A && M && (0, f.onNavigationIntent)(e.currentTarget, !0 === P));
                        },
                        onTouchStart: function (e) {
                            (N || 'function' != typeof I || I(e),
                                N && r.props && 'function' == typeof r.props.onTouchStart && r.props.onTouchStart(e),
                                A && M && (0, f.onNavigationIntent)(e.currentTarget, !0 === P));
                        },
                    };
                return (
                    (0, c.isAbsoluteUrl)(B) ? (V.href = B) : (N && !x && ('a' !== r.type || 'href' in r.props)) || (V.href = (0, d.addBasePath)(B)),
                    (n = N ? i.default.cloneElement(r, V) : (0, o.jsx)('a', { ...L, ...V, children: t })),
                    (0, o.jsx)(g.Provider, { value: s, children: n })
                );
            }
            r(36155);
            let g = (0, i.createContext)(f.IDLE_LINK_STATUS),
                m = () => (0, i.useContext)(g);
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        12737: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => a });
            var n = r(12540),
                o = r(53548),
                i = r(88800),
                s = { root: '_root_6sepi_1', focusable: '_focusable_6sepi_4' },
                a = ({ className: e, focusable: t, children: r, ...a }) => {
                    let l = (0, n.t)(s.root, { [s.focusable]: t }, e);
                    return (0, o.isValidElement)(r)
                        ? (0, o.cloneElement)(r, { ...a, className: (0, n.t)(l, r.props.className) })
                        : (0, i.jsx)('span', { className: l, ...a, children: r });
                };
        },
        13985: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'useMergedRef', {
                    enumerable: !0,
                    get: function () {
                        return o;
                    },
                }));
            let n = r(53548);
            function o(e, t) {
                let r = (0, n.useRef)(null),
                    o = (0, n.useRef)(null);
                return (0, n.useCallback)(
                    (n) => {
                        if (null === n) {
                            let e = r.current;
                            e && ((r.current = null), e());
                            let t = o.current;
                            t && ((o.current = null), t());
                        } else (e && (r.current = i(e, n)), t && (o.current = i(t, n)));
                    },
                    [e, t],
                );
            }
            function i(e, t) {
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
        14567: (e, t) => {
            (e.exports = function (e, t, n, o) {
                return JSON.stringify(e, r(t, o), n);
            }).getSerialize = r;
            function r(e, t) {
                var r = [],
                    n = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return r[0] === t ? '[Circular ~]' : '[Circular ~.' + n.slice(0, r.indexOf(t)).join('.') + ']';
                        }),
                    function (o, i) {
                        if (r.length > 0) {
                            var s = r.indexOf(this);
                            (~s ? r.splice(s + 1) : r.push(this), ~s ? n.splice(s, 1 / 0, o) : n.push(o), ~r.indexOf(i) && (i = t.call(this, o, i)));
                        } else r.push(i);
                        return null == e ? i : e.call(this, o, i);
                    }
                );
            }
        },
        15757: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => l });
            var n = r(12540),
                o = r(53548),
                i = r(88800),
                s = {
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
                    let { forwardRef: t, radius: r, variant: o = 'default', children: a, className: l, withShadow: u, style: c, ...d } = e;
                    return (0, i.jsx)('div', {
                        className: (0, n.t)(s.root, s['root_radius_'.concat(r)], s['root_variant_'.concat(o)], { [s.root_withShadow]: u }, l),
                        style: c,
                        ref: t,
                        ...d,
                        children: a,
                    });
                },
                l = (0, o.forwardRef)((e, t) => (0, i.jsx)(a, { forwardRef: t, ...e }));
        },
        20498: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    DecodeError: function () {
                        return p;
                    },
                    MiddlewareNotFoundError: function () {
                        return m;
                    },
                    MissingStaticPage: function () {
                        return g;
                    },
                    NormalizeError: function () {
                        return _;
                    },
                    PageNotFoundError: function () {
                        return v;
                    },
                    SP: function () {
                        return f;
                    },
                    ST: function () {
                        return h;
                    },
                    WEB_VITALS: function () {
                        return r;
                    },
                    execOnce: function () {
                        return n;
                    },
                    getDisplayName: function () {
                        return l;
                    },
                    getLocationOrigin: function () {
                        return s;
                    },
                    getURL: function () {
                        return a;
                    },
                    isAbsoluteUrl: function () {
                        return i;
                    },
                    isResSent: function () {
                        return u;
                    },
                    loadGetInitialProps: function () {
                        return d;
                    },
                    normalizeRepeatedSlashes: function () {
                        return c;
                    },
                    stringifyError: function () {
                        return y;
                    },
                }));
            let r = ['CLS', 'FCP', 'FID', 'INP', 'LCP', 'TTFB'];
            function n(e) {
                let t,
                    r = !1;
                return function () {
                    for (var n = arguments.length, o = Array(n), i = 0; i < n; i++) o[i] = arguments[i];
                    return (r || ((r = !0), (t = e(...o))), t);
                };
            }
            let o = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
                i = (e) => o.test(e);
            function s() {
                let { protocol: e, hostname: t, port: r } = window.location;
                return e + '//' + t + (r ? ':' + r : '');
            }
            function a() {
                let { href: e } = window.location,
                    t = s();
                return e.substring(t.length);
            }
            function l(e) {
                return 'string' == typeof e ? e : e.displayName || e.name || 'Unknown';
            }
            function u(e) {
                return e.finished || e.headersSent;
            }
            function c(e) {
                let t = e.split('?');
                return t[0].replace(/\\/g, '/').replace(/\/\/+/g, '/') + (t[1] ? '?' + t.slice(1).join('?') : '');
            }
            async function d(e, t) {
                let r = t.res || (t.ctx && t.ctx.res);
                if (!e.getInitialProps) return t.ctx && t.Component ? { pageProps: await d(t.Component, t.ctx) } : {};
                let n = await e.getInitialProps(t);
                if (r && u(r)) return n;
                if (!n)
                    throw Object.defineProperty(
                        Error('"' + l(e) + '.getInitialProps()" should resolve to an object. But found "' + n + '" instead.'),
                        '__NEXT_ERROR_CODE',
                        { value: 'E394', enumerable: !1, configurable: !0 },
                    );
                return n;
            }
            let f = 'undefined' != typeof performance,
                h = f && ['mark', 'measure', 'getEntriesByName'].every((e) => 'function' == typeof performance[e]);
            class p extends Error {}
            class _ extends Error {}
            class v extends Error {
                constructor(e) {
                    (super(), (this.code = 'ENOENT'), (this.name = 'PageNotFoundError'), (this.message = 'Cannot find module for page: ' + e));
                }
            }
            class g extends Error {
                constructor(e, t) {
                    (super(), (this.message = 'Failed to load static file for page: ' + e + ' ' + t));
                }
            }
            class m extends Error {
                constructor() {
                    (super(), (this.code = 'ENOENT'), (this.message = 'Cannot find the middleware module'));
                }
            }
            function y(e) {
                return JSON.stringify({ message: e.message, stack: e.stack });
            }
        },
        23877: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { Q: () => o, c: () => n }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(n || (n = {})));
            let o = { [n.ERROR]: 'error', [n.WARNING]: 'warn', [n.INFO]: 'info', [n.DEBUG]: 'debug', [n.TRACE]: 'trace' };
        },
        24792: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => h, m: () => _ });
            var n = r(12540),
                o = r(24767),
                i = r(53548),
                s = r(98742),
                a = r(88800),
                l = r(87819),
                u = r(85364),
                c = r(12485),
                d = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                f = (e) => {
                    let { className: t, children: r, arrow: s, rootNode: u, forwardRef: c, text: f, ...h } = e;
                    return (0, a.jsx)(l.XF, {
                        root: u,
                        children: (0, a.jsxs)('div', {
                            className: (0, n.t)(d.root, t),
                            ref: c,
                            ...h,
                            children: [
                                (0, i.isValidElement)(s) && s,
                                (0, a.jsx)(o.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: d.text, children: null != r ? r : f }),
                            ],
                        }),
                    });
                },
                h = (0, i.forwardRef)((e, t) => (0, a.jsx)(f, { forwardRef: t, ...e })),
                p = { delay: { open: 200, close: 0 } },
                _ = (e) => {
                    let { enableAriaDescribedby: t = !1, text: r, children: n, referenceRef: o, ...d } = e,
                        [f, _] = Array.isArray(n) ? n : [n],
                        v = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: r = 'top',
                                    open: n,
                                    onOpenChange: o,
                                    isHoverEnabled: s = !0,
                                    isFocusEnabled: d = !0,
                                    offsetOptions: f,
                                    flipOptions: h = {},
                                    shiftOptions: _ = {},
                                    hoverSettings: v = p,
                                    enabled: g = !0,
                                    arrowProps: m,
                                } = e,
                                [y, b] = (0, i.useState)(t),
                                w = (0, i.useRef)(null),
                                S = null != n ? n : y,
                                x = null != o ? o : b,
                                O = (0, l.we)({
                                    placement: r,
                                    open: S,
                                    onOpenChange: x,
                                    whileElementsMounted: u.ll,
                                    middleware: [(0, c.cY)(f), (0, c.UU)({ crossAxis: r.includes('-'), ...h }), (0, c.BN)(_), (0, c.UE)({ element: w }), (0, c.jD)()],
                                }),
                                k = O.context,
                                j = (0, l.Mk)(k, { move: !1, enabled: s && g, ...v }),
                                C = (0, l.iQ)(k, { enabled: d && g }),
                                E = (0, l.s9)(k),
                                I = (0, l.It)(k, { role: 'tooltip' }),
                                N = (0, l.bv)([j, C, E, I]),
                                R = (0, i.useMemo)(() => {
                                    if (m) return (0, a.jsx)(l.ie, { ref: w, context: O.context, ...m });
                                }, [m, O.context]);
                            return (0, i.useMemo)(() => {
                                var e;
                                return { open: S, setOpen: x, arrow: R, referenceHidden: null == (e = O.middlewareData.hide) ? void 0 : e.referenceHidden, ...N, ...O };
                            }, [S, x, R, N, O]);
                        })(d),
                        g = (0, i.useId)(),
                        m = (0, i.useId)(),
                        y = (0, i.useId)(),
                        b = (0, l.SV)([v.refs.setReference, o]);
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, i.cloneElement)(f, { ref: b, ...(t ? { 'aria-describedby': g } : {}), ...v.getReferenceProps(), ...(0, s.OZ)(d), key: m }),
                            v.context.open
                                ? (0, i.cloneElement)(null != _ ? _ : (0, a.jsx)(h, {}), {
                                      ref: v.refs.setFloating,
                                      style: { ...v.floatingStyles, visibility: v.referenceHidden ? 'hidden' : 'visible' },
                                      text: r,
                                      arrow: v.arrow,
                                      ...(t ? { id: g } : {}),
                                      ...v.getFloatingProps(),
                                      key: y,
                                  })
                                : null,
                        ],
                    });
                };
        },
        25005: (e, t, r) => {
            'use strict';
            r.d(t, { e: () => o });
            var n = r(53548),
                o = (e) => {
                    let [t, r] = (0, n.useState)(e);
                    return (
                        (0, n.useEffect)(() => {
                            r(e);
                        }, [e]),
                        {
                            state: t,
                            toggle: (0, n.useCallback)(() => {
                                r((e) => !e);
                            }, []),
                            setState: r,
                            toggleTrue: (0, n.useCallback)(() => {
                                r(!0);
                            }, []),
                            toggleFalse: (0, n.useCallback)(() => {
                                r(!1);
                            }, []),
                        }
                    );
                };
        },
        31266: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => c });
            var n = r(88800),
                o = r(53548),
                i = r(58779),
                s = r(68573),
                a = r(86722),
                l = r(51360);
            let u = (e, t, r) => {
                    let n = e.createBlockViewSession(),
                        o = !1;
                    return { claimLoadedSession: () => (o ? null : ((o = !0), n)), client: e, identity: t, loadedSession: n, screenSession: r };
                },
                c = (0, i.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: r, blockPosY: i, blockType: c, children: d, objectsCount: f }) => {
                        let h = (0, l.N)(),
                            p = (0, o.useContext)(s.k)?.session,
                            _ = [e, c, r, i].join(':'),
                            [v, g] = (0, o.useState)(() => u(h, _, p));
                        (v.client !== h || v.identity !== _ || v.screenSession !== p) && g(u(h, _, p));
                        let m = (0, o.useMemo)(
                            () => ({
                                claimLoadedSession: v.claimLoadedSession,
                                loadedSession: v.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: r, blockPosY: i, blockType: c, objectsCount: f },
                            }),
                            [e, t, r, i, c, f, v.claimLoadedSession, v.loadedSession],
                        );
                        return (0, n.jsx)(a.p, { value: m, children: d });
                    },
                );
        },
        36155: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'errorOnce', {
                    enumerable: !0,
                    get: function () {
                        return r;
                    },
                }));
            let r = (e) => {};
        },
        37848: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => h });
            var n = r(88800),
                o = r(53548),
                i = r(68573),
                s = r(58779),
                a = r(51360),
                l = r(80822),
                u = r(97342),
                c = r(64179);
            let d = new WeakMap();
            class f {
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
                    let r =
                        d.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                r = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                n = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                r();
                                            } finally {
                                                ((t = !1), e.length > 0 && n());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (r(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), n());
                                },
                            };
                        })();
                    (d.set(t, r), (this.queue = r));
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
            let h = (0, s.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...r }) => {
                    let s = (0, a.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === l.DomainObjectType.NonApplicable))))(
                            r,
                        ),
                        [h, p] = (0, o.useState)(() => {
                            let e = new f(s.createScreenSession().screenViewUuid, s);
                            return { client: s, input: r, isReady: d, scope: d ? s.createScreenScope(r, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: r, to: n }) => {
                            let { hash: i } = (0, c.g)(),
                                s = (0, o.useRef)(void 0);
                            (0, o.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === s.current) {
                                    let { href: e, search: t } = window.location;
                                    s.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let o = s.current;
                                o &&
                                    r &&
                                    i &&
                                    ((s.current = null),
                                    (0, u.ID)(e, {
                                        pageId: l.AppScreen.Link,
                                        from: l.AppScreen.Link,
                                        to: n,
                                        hash: i,
                                        deepLink: o,
                                        entityType: l.EntityTypes.Deeplink,
                                        entityId: l.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, i, r, n]);
                        })({ client: s, enabled: t, isScreenReady: d, to: r.pageId }),
                        h.client !== s || h.input.pageId !== r.pageId || h.input.skeletonId !== r.skeletonId)
                    ) {
                        let t = new f(s.createScreenSession().screenViewUuid, s),
                            o = { client: s, input: r, isReady: d, scope: d ? s.createScreenScope(r, t) : null, session: t };
                        return (p(o), (0, n.jsx)(i.k, { value: o, children: e }));
                    }
                    if (
                        h.isReady !== d ||
                        h.input.mainObjectType !== r.mainObjectType ||
                        h.input.mainObjectId !== r.mainObjectId ||
                        h.input.displayReasonId !== r.displayReasonId ||
                        h.input.pageIdForFrom !== r.pageIdForFrom ||
                        h.input.pagePlacement !== r.pagePlacement ||
                        h.input.pageStyle !== r.pageStyle
                    ) {
                        let t = { ...h, input: r, isReady: d, scope: d ? s.createScreenScope(r, h.session) : null };
                        return (p(t), (0, n.jsx)(i.k, { value: t, children: e }));
                    }
                    return (0, n.jsx)(i.k, { value: h, children: e });
                },
            );
        },
        43297: (e, t, r) => {
            'use strict';
            function n() {
                throw Error('Cycle detected');
            }
            function o() {
                if (l > 1) l--;
                else {
                    for (var e, t = !1; void 0 !== a;) {
                        var r = a;
                        for (a = void 0, u++; void 0 !== r;) {
                            var n = r.o;
                            if (((r.o = void 0), (r.f &= -3), !(8 & r.f) && p(r)))
                                try {
                                    r.c();
                                } catch (r) {
                                    t || ((e = r), (t = !0));
                                }
                            r = n;
                        }
                    }
                    if (((u = 0), l--, t)) throw e;
                }
            }
            function i(e) {
                if (l > 0) return e();
                l++;
                try {
                    return e();
                } finally {
                    o();
                }
            }
            r.d(t, { EW: () => m, vA: () => i, vP: () => h });
            var s = void 0,
                a = void 0,
                l = 0,
                u = 0,
                c = 0;
            function d(e) {
                if (void 0 !== s) {
                    var t = e.n;
                    if (void 0 === t || t.t !== s)
                        return (
                            (t = { i: 0, S: e, p: s.s, n: void 0, t: s, e: void 0, x: void 0, r: t }),
                            void 0 !== s.s && (s.s.n = t),
                            (s.s = t),
                            (e.n = t),
                            32 & s.f && e.S(t),
                            t
                        );
                    if (-1 === t.i)
                        return ((t.i = 0), void 0 !== t.n && ((t.n.p = t.p), void 0 !== t.p && (t.p.n = t.n), (t.p = s.s), (t.n = void 0), (s.s.n = t), (s.s = t)), t);
                }
            }
            function f(e) {
                ((this.v = e), (this.i = 0), (this.n = void 0), (this.t = void 0));
            }
            function h(e) {
                return new f(e);
            }
            function p(e) {
                for (var t = e.s; void 0 !== t; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
                return !1;
            }
            function _(e) {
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
                    var n = t.p;
                    (-1 === t.i ? (t.S.U(t), void 0 !== n && (n.n = t.n), void 0 !== t.n && (t.n.p = n)) : (r = t),
                        (t.S.n = t.r),
                        void 0 !== t.r && (t.r = void 0),
                        (t = n));
                }
                e.s = r;
            }
            function g(e) {
                (f.call(this, void 0), (this.x = e), (this.s = void 0), (this.g = c - 1), (this.f = 4));
            }
            function m(e) {
                return new g(e);
            }
            function y(e) {
                var t = e.u;
                if (((e.u = void 0), 'function' == typeof t)) {
                    l++;
                    var r = s;
                    s = void 0;
                    try {
                        t();
                    } catch (t) {
                        throw ((e.f &= -2), (e.f |= 8), b(e), t);
                    } finally {
                        ((s = r), o());
                    }
                }
            }
            function b(e) {
                for (var t = e.s; void 0 !== t; t = t.n) t.S.U(t);
                ((e.x = void 0), (e.s = void 0), y(e));
            }
            function w(e) {
                if (s !== this) throw Error('Out-of-order effect');
                (v(this), (s = e), (this.f &= -2), 8 & this.f && b(this), o());
            }
            function S(e) {
                ((this.x = e), (this.u = void 0), (this.s = void 0), (this.o = void 0), (this.f = 32));
            }
            ((f.prototype.h = function () {
                return !0;
            }),
                (f.prototype.S = function (e) {
                    this.t !== e && void 0 === e.e && ((e.x = this.t), void 0 !== this.t && (this.t.e = e), (this.t = e));
                }),
                (f.prototype.U = function (e) {
                    if (void 0 !== this.t) {
                        var t = e.e,
                            r = e.x;
                        (void 0 !== t && ((t.x = r), (e.e = void 0)), void 0 !== r && ((r.e = t), (e.x = void 0)), e === this.t && (this.t = r));
                    }
                }),
                (f.prototype.subscribe = function (e) {
                    var t = this,
                        r = function () {
                            var r = t.value,
                                n = 32 & this.f;
                            this.f &= -33;
                            try {
                                e(r);
                            } finally {
                                this.f |= n;
                            }
                        },
                        n = new S(r);
                    try {
                        n.c();
                    } catch (e) {
                        throw (n.d(), e);
                    }
                    return n.d.bind(n);
                }),
                (f.prototype.valueOf = function () {
                    return this.value;
                }),
                (f.prototype.toString = function () {
                    return this.value + '';
                }),
                (f.prototype.toJSON = function () {
                    return this.value;
                }),
                (f.prototype.peek = function () {
                    return this.v;
                }),
                Object.defineProperty(f.prototype, 'value', {
                    get: function () {
                        var e = d(this);
                        return (void 0 !== e && (e.i = this.i), this.v);
                    },
                    set: function (e) {
                        if (
                            (s instanceof g &&
                                (function () {
                                    throw Error('Computed cannot have side-effects');
                                })(),
                            e !== this.v)
                        ) {
                            (u > 100 && n(), (this.v = e), this.i++, c++, l++);
                            try {
                                for (var t = this.t; void 0 !== t; t = t.x) t.t.N();
                            } finally {
                                o();
                            }
                        }
                    },
                }),
                ((g.prototype = new f()).h = function () {
                    if (((this.f &= -3), 1 & this.f)) return !1;
                    if (32 == (36 & this.f) || ((this.f &= -5), this.g === c)) return !0;
                    if (((this.g = c), (this.f |= 1), this.i > 0 && !p(this))) return ((this.f &= -2), !0);
                    var e = s;
                    try {
                        (_(this), (s = this));
                        var t = this.x();
                        (16 & this.f || this.v !== t || 0 === this.i) && ((this.v = t), (this.f &= -17), this.i++);
                    } catch (e) {
                        ((this.v = e), (this.f |= 16), this.i++);
                    }
                    return ((s = e), v(this), (this.f &= -2), !0);
                }),
                (g.prototype.S = function (e) {
                    if (void 0 === this.t) {
                        this.f |= 36;
                        for (var t = this.s; void 0 !== t; t = t.n) t.S.S(t);
                    }
                    f.prototype.S.call(this, e);
                }),
                (g.prototype.U = function (e) {
                    if (void 0 !== this.t && (f.prototype.U.call(this, e), void 0 === this.t)) {
                        this.f &= -33;
                        for (var t = this.s; void 0 !== t; t = t.n) t.S.U(t);
                    }
                }),
                (g.prototype.N = function () {
                    if (!(2 & this.f)) {
                        this.f |= 6;
                        for (var e = this.t; void 0 !== e; e = e.x) e.t.N();
                    }
                }),
                (g.prototype.peek = function () {
                    if ((this.h() || n(), 16 & this.f)) throw this.v;
                    return this.v;
                }),
                Object.defineProperty(g.prototype, 'value', {
                    get: function () {
                        1 & this.f && n();
                        var e = d(this);
                        if ((this.h(), void 0 !== e && (e.i = this.i), 16 & this.f)) throw this.v;
                        return this.v;
                    },
                }),
                (S.prototype.c = function () {
                    var e = this.S();
                    try {
                        if (8 & this.f || void 0 === this.x) return;
                        var t = this.x();
                        'function' == typeof t && (this.u = t);
                    } finally {
                        e();
                    }
                }),
                (S.prototype.S = function () {
                    (1 & this.f && n(), (this.f |= 1), (this.f &= -9), y(this), _(this), l++);
                    var e = s;
                    return ((s = this), w.bind(this, e));
                }),
                (S.prototype.N = function () {
                    2 & this.f || ((this.f |= 2), (this.o = a), (a = this));
                }),
                (S.prototype.d = function () {
                    ((this.f |= 8), 1 & this.f || b(this));
                }));
        },
        44084: (e, t, r) => {
            'use strict';
            r.d(t, { r: () => i });
            var n = r(23877),
                o = r(74021);
            class i extends o.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= n.c.INFO && this.logToConsole(n.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= n.c.DEBUG && this.logToConsole(n.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= n.c.TRACE && this.logToConsole(n.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= n.c.WARNING && this.logToConsole(n.c.WARNING, e, t), this.sendToErrorBooster(n.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= n.c.ERROR && this.logToConsole(n.c.ERROR, e, t), this.sendToErrorBooster(n.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(n.c.INFO, e, t);
                }
                logToConsole(e, t, r) {
                    if (this.disableLogToConsole) return;
                    let o = n.Q[e];
                    console[o](...this.formatMessage(e, t, r));
                }
                sendToErrorBooster(e, t, r) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: r ? this.obfuscateData({ ...this.additionalData, ...r }) : {} } });
                }
            }
        },
        53470: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { $: () => n }),
                (function (e) {
                    ((e.RU = 'ru'),
                        (e.EN = 'en'),
                        (e.UK = 'uk'),
                        (e.BE = 'be'),
                        (e.KK = 'kk'),
                        (e.HY = 'hy'),
                        (e.AZ = 'az'),
                        (e.KA = 'ka'),
                        (e.HE = 'he'),
                        (e.UZ = 'uz'),
                        (e.TG = 'tg'),
                        (e.TR = 'tr'),
                        (e.JA = 'ja'),
                        (e.ZH = 'zh'),
                        (e.KO = 'ko'),
                        (e.TH = 'th'),
                        (e.ID = 'id'),
                        (e.DE = 'de'),
                        (e.EL = 'el'),
                        (e.RO = 'ro'),
                        (e.MO = 'mo'),
                        (e.AR = 'ar'));
                })(n || (n = {})));
        },
        56804: (e, t) => {
            'use strict';
            function r(e) {
                let t = {};
                for (let [r, n] of e.entries()) {
                    let e = t[r];
                    void 0 === e ? (t[r] = n) : Array.isArray(e) ? e.push(n) : (t[r] = [e, n]);
                }
                return t;
            }
            function n(e) {
                return 'string' == typeof e ? e : ('number' != typeof e || isNaN(e)) && 'boolean' != typeof e ? '' : String(e);
            }
            function o(e) {
                let t = new URLSearchParams();
                for (let [r, o] of Object.entries(e))
                    if (Array.isArray(o)) for (let e of o) t.append(r, n(e));
                    else t.set(r, n(o));
                return t;
            }
            function i(e) {
                for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
                for (let t of r) {
                    for (let r of t.keys()) e.delete(r);
                    for (let [r, n] of t.entries()) e.append(r, n);
                }
                return e;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    assign: function () {
                        return i;
                    },
                    searchParamsToUrlQuery: function () {
                        return r;
                    },
                    urlQueryToSearchParams: function () {
                        return o;
                    },
                }));
        },
        72113: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => c });
            var n = r(12540),
                o = r(70767),
                i = r(5332),
                s = r(53548),
                a = r(88800),
                l = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                u = (e) => {
                    let { forwardRef: t, className: r, containerClassName: s, children: u, ...c } = e,
                        d = (0, o.y)(t, null),
                        f = (0, i.L)({ listenIsScrolling: !0, elementRef: d });
                    return (0, a.jsx)('div', {
                        className: (0, n.t)(l.root, { [l.root_scrolling]: f, [l.root_notScrolling]: !f }, r),
                        ref: d,
                        ...c,
                        children: (0, a.jsx)('div', { className: (0, n.t)(l.container, s), children: u }),
                    });
                },
                c = (0, s.forwardRef)((e, t) => (0, a.jsx)(u, { forwardRef: t, ...e }));
        },
        74021: (e, t, r) => {
            'use strict';
            r.d(t, { q: () => l });
            var n = r(14567),
                o = r(243),
                i = r(4199),
                s = r(33396);
            let a = () => 'SECRET';
            class l {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: r }) {
                    ((this.maxLogLevel = t), (this.secureFields = r), (this.additionalData = e));
                }
                formatMessage(e, t, r = {}, o) {
                    let i,
                        a = String(t instanceof Error && t.stack ? t.stack : t),
                        l = (0, s.A)({ ...this.additionalData, ...r });
                    return (Object.keys(l).length && (i = this.obfuscateData(l)), o) ? `${a} ${n(i)}` : [a, i];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, o.A)(e, t) && (0, i.A)(e, t, a());
                    return e;
                }
            }
        },
        74304: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => c });
            var n = r(53548),
                o = r(86722),
                i = r(32395),
                s = r(63930),
                a = r(68573),
                l = r(6244),
                u = r(98504);
            let c = () => {
                let e = (0, n.useContext)(a.k),
                    t = e?.isReady ? e.scope : null,
                    r = (0, n.useContext)(l.F) ?? u.Ve,
                    c = (0, n.useContext)(i.S),
                    d = (0, n.useContext)(o.p),
                    f = (0, n.useContext)(s.l),
                    h = (0, n.useMemo)(() => (t && d ? { block: d.scope, filter: c, object: f?.scope ?? null, screen: t, tab: r } : null), [d, c, f, t, r]);
                return (0, n.useMemo)(() => (d && h ? { block: d, object: f, snapshot: h } : null), [d, f, h]);
            };
        },
        74428: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    formatUrl: function () {
                        return i;
                    },
                    formatWithValidation: function () {
                        return a;
                    },
                    urlObjectKeys: function () {
                        return s;
                    },
                }));
            let n = r(28854)._(r(56804)),
                o = /https?|ftp|gopher|file/;
            function i(e) {
                let { auth: t, hostname: r } = e,
                    i = e.protocol || '',
                    s = e.pathname || '',
                    a = e.hash || '',
                    l = e.query || '',
                    u = !1;
                ((t = t ? encodeURIComponent(t).replace(/%3A/i, ':') + '@' : ''),
                    e.host ? (u = t + e.host) : r && ((u = t + (~r.indexOf(':') ? '[' + r + ']' : r)), e.port && (u += ':' + e.port)),
                    l && 'object' == typeof l && (l = String(n.urlQueryToSearchParams(l))));
                let c = e.search || (l && '?' + l) || '';
                return (
                    i && !i.endsWith(':') && (i += ':'),
                    e.slashes || ((!i || o.test(i)) && !1 !== u) ? ((u = '//' + (u || '')), s && '/' !== s[0] && (s = '/' + s)) : u || (u = ''),
                    a && '#' !== a[0] && (a = '#' + a),
                    c && '?' !== c[0] && (c = '?' + c),
                    '' + i + u + (s = s.replace(/[?#]/g, encodeURIComponent)) + (c = c.replace('#', '%23')) + a
                );
            }
            let s = ['auth', 'hash', 'host', 'hostname', 'href', 'path', 'pathname', 'port', 'protocol', 'query', 'search', 'slashes'];
            function a(e) {
                return i(e);
            }
        },
        78126: (e, t, r) => {
            'use strict';
            r.d(t, { u: () => f });
            var n = r(53548),
                o = r(97342),
                i = r(58779),
                s = r(21450),
                a = r(98504),
                l = r(68573),
                u = r(64179),
                c = r(21646),
                d = r(61647);
            let f = (0, i.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(s.I),
                    { hash: t } = (0, u.g)(),
                    { screen: r, tab: i } = (0, c.j)(),
                    f = (0, n.useContext)(l.k)?.session,
                    { current: h } = (0, n.useRef)(Symbol()),
                    p = !!r,
                    _ = (n) => {
                        if (!e || !f || !r?.pageId || void 0 === t || !p) return !1;
                        let s = {
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            skeletonId: r.skeletonId,
                            viewUuid: r.screenViewUuid,
                            ...(i ?? a.Ve),
                        };
                        return (n ? f.open(h, () => (0, o.Fn)(e, s)) : f.close(h, () => (0, o.PO)(e, s)), !0);
                    },
                    [v, g] = (0, n.useState)(() => ({ session: f, send: _, opened: !1 })),
                    m = v;
                (v.session !== f && g((m = { session: f, send: _, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        p && void 0 !== t && (m.send = _);
                    }, [m, t, p, _]));
                let y = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        y(m, !0),
                        () => {
                            (m.opened && y(m, !1), m.session?.release(h));
                        }
                    ),
                    [h, m, y],
                ),
                    (0, n.useEffect)(() => {
                        y(m, !0);
                    }, [m, t, p, y]));
            });
        },
        84807: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => l });
            var n = r(53548),
                o = r(58779),
                i = r(51360),
                s = r(74304),
                a = r(61647);
            let l = (0, o.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: r = 1e3, enabled: o = !0, onVisibilityChange: l, threshold: u = 0.8 } = e,
                    c = (0, i.N)(),
                    d = (0, s.w)(),
                    f = d?.object,
                    h = d?.block.claimLoadedSession,
                    p = !!d,
                    _ = (0, a.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? c.createBlockReporter(d.snapshot) : null)),
                    v = (0, n.useRef)(t),
                    g = (0, n.useRef)(l),
                    [m, y] = (0, n.useState)(null),
                    b = (0, a.c)((e) => y(e));
                ((v.current = t), (g.current = l));
                let w = !!t;
                return (
                    (0, n.useEffect)(() => {
                        if (!o || !m || !f || 'string' != typeof f.scope.objectId || !h || !p || (!w && !m.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            n = null,
                            i = null,
                            s = () => {
                                i && (clearTimeout(i), (i = null));
                                let e = t?.hide();
                                (f.activeViewSession === t && (f.activeViewSession = null), (t = null), e && (n?.hidden({ viewUuid: e }), g.current?.(!1)), (n = null));
                            },
                            a = (
                                v.current ??
                                ((e, t, r) => {
                                    let n = r.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!n) throw Error('IntersectionObserver is not available');
                                    return new n(e, t);
                                })
                            )(
                                (o) => {
                                    e ||
                                        o.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= u)) return void s();
                                            i ||
                                                t?.isVisible ||
                                                (i = setTimeout(() => {
                                                    i = null;
                                                    let e = _(f, h);
                                                    if (!e) return;
                                                    ((t ??= h() ?? f.viewSession), (f.activeViewSession = t));
                                                    let r = t.show();
                                                    r && ((n = e), e.showed({ viewUuid: r }), g.current?.(!0));
                                                }, r));
                                        });
                                },
                                { threshold: u },
                                m,
                            );
                        return (
                            a.observe(m),
                            () => {
                                ((e = !0), s(), a.unobserve(m), a.disconnect());
                            }
                        );
                    }, [m, h, f, r, o, w, u, p, _]),
                    b
                );
            });
        },
        85873: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => h });
            var n = r(12540),
                o = r(5298),
                i = r(31006),
                s = r(19696),
                a = r(97674),
                l = r(20329),
                u = r(53548),
                c = r(88800),
                d = r(87819),
                f = {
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
                h = (e) => {
                    let {
                            initialOpen: t = !1,
                            open: r,
                            onOpenChange: h,
                            children: p,
                            className: _,
                            labelClose: v,
                            onClose: g,
                            placement: m = 'default',
                            size: y = 'default',
                            title: b,
                            header: w,
                            showHeader: S = !0,
                            headerClassName: x,
                            style: O,
                            contentClassName: k,
                            overlayClassName: j,
                            portalNode: C,
                            closeOnOutsidePress: E = !0,
                            withOverlay: I = !0,
                            withAnimation: N = !0,
                            closeButtonProps: R,
                            closeButtonDataTestId: T,
                            containerProps: P,
                            titleDataTestId: L,
                            escapeKey: A = !0,
                            lockScroll: M = !0,
                            overlayColor: U = 'transparent',
                            isMobile: D,
                            disableFocusTrap: B = !1,
                            disableGuards: F = !1,
                            restoreFocus: z = !0,
                            enableSwipe: V = !1,
                            swipableProps: G = {},
                            transitionDuration: K = 300,
                            customCloseButton: H,
                            ...q
                        } = e,
                        [W, X] = (0, u.useState)(t),
                        Z = (0, u.useRef)(null),
                        Q = null != r ? r : W,
                        { context: Y, refs: J } = (0, d.we)({ open: Q, onOpenChange: null != h ? h : X }),
                        { handlers: $ } = (({ ref: e, swipeableProps: t = {}, onClose: r, disableSwipe: n, placement: o, threshold: i }) => {
                            let s = (0, u.useMemo)(() => {
                                switch (o) {
                                    case 'default':
                                    default:
                                        return l.t.BOTTOM;
                                    case 'right':
                                        return l.t.RIGHT;
                                }
                            }, [o]);
                            return (0, l.n)({ ref: e, swipeableProps: t, onClose: r, disableSwipe: n, placement: s, threshold: i });
                        })({ ref: J.floating, onClose: g, placement: m, disableSwipe: !V || !D || 'center' === m, swipeableProps: { ...G, preventScrollOnSwipe: V } }),
                        ee = (0, d.SV)([J.setFloating, null == $ ? void 0 : $.ref]),
                        et = (0, d.It)(Y),
                        er = (0, d.s9)(Y, { outsidePressEvent: 'mousedown', outsidePress: E, escapeKey: A }),
                        en = (0, d.kp)(Y),
                        { getFloatingProps: eo } = (0, d.bv)([et, er, en]),
                        { status: ei } = (0, d.$X)(Y),
                        [es, ea] = (() => {
                            switch (m) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: el, styles: eu } = (0, d.DL)(Y, { initial: { opacity: 0, transform: es }, open: { opacity: 1, transform: ea }, duration: K }),
                        ec = (0, u.useMemo)(() => {
                            var e;
                            return {
                                ...O,
                                '--header-height': Z.current ? ''.concat(null == (e = Z.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(N ? eu : {}),
                                ...(D && (Q || 'close' === ei) && 'center' !== m ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == $ ? void 0 : $.onMouseDown,
                            };
                        }, [O, N, eu, Q, null == $ ? void 0 : $.onMouseDown, D, ei, m]),
                        ed = (0, u.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return el
                        ? (0, c.jsxs)(d.XF, {
                              root: null != C ? C : void 0,
                              children: [
                                  I && (0, c.jsx)(d.zR, { className: (0, n.t)(f.overlay, j, f['overlay_'.concat(U)]), onClick: ed }),
                                  (0, c.jsx)(d.s3, {
                                      context: Y,
                                      guards: !F,
                                      modal: !B,
                                      returnFocus: z,
                                      children: (0, c.jsx)(o.t, {
                                          enabled: M && Q,
                                          children: (0, c.jsxs)('div', {
                                              ...q,
                                              ref: ee,
                                              ...eo(),
                                              'aria-modal': !B,
                                              style: ec,
                                              className: (0, n.t)(
                                                  f.root,
                                                  f['root_size_'.concat(y)],
                                                  f['root_placement_'.concat(m)],
                                                  { [f.root_withBlackShadow]: I && 'full' === U },
                                                  _,
                                              ),
                                              ...P,
                                              children: [
                                                  S &&
                                                      (0, c.jsxs)('header', {
                                                          className: (0, n.t)(f.header, x),
                                                          ref: Z,
                                                          children: [
                                                              b && (0, c.jsx)(a.t, { className: f.title, variant: 'h3', 'data-test-id': L, children: b }),
                                                              w,
                                                              null != H
                                                                  ? H
                                                                  : (0, c.jsx)(i.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, c.jsx)(s.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: g,
                                                                        'aria-label': v,
                                                                        className: f.closeButton,
                                                                        'data-test-id': T,
                                                                        ...R,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, c.jsx)('div', { className: (0, n.t)(f.content, { [f.content_withHeader]: S }, k), children: p }),
                                              ],
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
                };
        },
        87013: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'isLocalURL', {
                    enumerable: !0,
                    get: function () {
                        return i;
                    },
                }));
            let n = r(20498),
                o = r(42411);
            function i(e) {
                if (!(0, n.isAbsoluteUrl)(e)) return !0;
                try {
                    let t = (0, n.getLocationOrigin)(),
                        r = new URL(e, t);
                    return r.origin === t && (0, o.hasBasePath)(r.pathname);
                } catch (e) {
                    return !1;
                }
            }
        },
        88542: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => o });
            var n = r(53548),
                o = () => {
                    let [e, t] = (0, n.useState)(null);
                    return [
                        e,
                        (0, n.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        94394: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => u });
            var n = r(88800),
                o = r(53548),
                i = r(58779),
                s = r(86722),
                a = r(63930),
                l = r(51360);
            let u = (0, i.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: r, objectPosY: i, objectType: u }) => {
                    let c = (0, l.N)(),
                        d = (0, o.useContext)(s.p)?.loadedSession,
                        f = [u, t, r, i].join(':'),
                        [h, p] = (0, o.useState)(() => ({ client: c, identity: f, blockSession: d, viewSession: c.createBlockViewSession() }));
                    (h.client !== c || h.identity !== f || h.blockSession !== d) &&
                        p({ client: c, identity: f, blockSession: d, viewSession: c.createBlockViewSession() });
                    let _ = (0, o.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: r, objectPosY: i, objectType: u }, viewSession: h.viewSession }),
                        [t, r, i, u, h.viewSession],
                    );
                    return (0, n.jsx)(a.l, { value: _, children: e });
                },
            );
        },
    },
]);

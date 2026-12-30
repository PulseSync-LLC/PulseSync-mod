(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9454],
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
                let [{ freezeOnceVisible: d, preflightCheck: h, ...f }, p = !1] = 'boolean' == typeof t || void 0 === t ? [a, t] : [{ ...a, ...t }, n],
                    [m, g] = (0, r.useState)({}),
                    _ = (0, r.useRef)(new Set()),
                    v = (0, r.useMemo)(
                        () =>
                            p || o
                                ? null
                                : u((e) => {
                                      let t = c(e.target);
                                      if (t && v) {
                                          if (_.current.has(t)) return;
                                          (g((n) => ({ ...n, [t]: { isIntersecting: e.isIntersecting } })),
                                              d && e.isIntersecting && (_.current.add(t), v.unobserve(e.target)));
                                      }
                                  }, f),
                        [p],
                    );
                return (
                    s &&
                        (0, r.useLayoutEffect)(
                            () => (
                                v &&
                                    !p &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                h &&
                                                (t = (function (e) {
                                                    let { top: t, right: n, bottom: r, left: o } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= l) || (r >= 0 && r <= l)) && ((o >= 0 && o <= i) || (n >= 0 && n <= i));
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
                            [p, v, e.length],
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
        11558: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => u });
            var r = n(27403),
                o = n(21891),
                s = n(9330),
                i = 1 / 0;
            let l = function (e) {
                var t,
                    n = (t = e) ? ((t = (0, s.A)(t)) === i || t === -i ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    r = n % 1;
                return n == n ? (r ? n - r : n) : 0;
            };
            var a = Math.ceil,
                c = Math.max;
            let u = function (e, t, n) {
                t = (n ? (0, o.A)(e, t, n) : void 0 === t) ? 1 : c(l(t), 0);
                var s = null == e ? 0 : e.length;
                if (!s || t < 1) return [];
                for (var i = 0, u = 0, d = Array(a(s / t)); i < s;) d[u++] = (0, r.A)(e, i, (i += t));
                return d;
            };
        },
        12389: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var n in t) Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
                })(t, {
                    default: function () {
                        return g;
                    },
                    useLinkStatus: function () {
                        return v;
                    },
                }));
            let r = n(28854),
                o = n(88800),
                s = r._(n(53548)),
                i = n(74428),
                l = n(92746),
                a = n(7733),
                c = n(13985),
                u = n(20498),
                d = n(13872);
            n(4115);
            let h = n(53437),
                f = n(87013),
                p = n(48985);
            function m(e) {
                return 'string' == typeof e ? e : (0, i.formatUrl)(e);
            }
            function g(e) {
                let t,
                    n,
                    r,
                    [i, g] = (0, s.useOptimistic)(h.IDLE_LINK_STATUS),
                    v = (0, s.useRef)(null),
                    {
                        href: b,
                        as: y,
                        children: w,
                        prefetch: S = null,
                        passHref: x,
                        replace: O,
                        shallow: C,
                        scroll: E,
                        onClick: I,
                        onMouseEnter: k,
                        onTouchStart: R,
                        legacyBehavior: T = !1,
                        onNavigate: j,
                        ref: M,
                        unstable_dynamicOnHover: N,
                        ...z
                    } = e;
                ((t = w), T && ('string' == typeof t || 'number' == typeof t) && (t = (0, o.jsx)('a', { children: t })));
                let A = s.default.useContext(l.AppRouterContext),
                    P = !1 !== S,
                    L = null === S || 'auto' === S ? a.PrefetchKind.AUTO : a.PrefetchKind.FULL,
                    { href: D, as: F } = s.default.useMemo(() => {
                        let e = m(b);
                        return { href: e, as: y ? m(y) : e };
                    }, [b, y]);
                T && (n = s.default.Children.only(t));
                let B = T ? n && 'object' == typeof n && n.ref : M,
                    U = s.default.useCallback(
                        (e) => (
                            null !== A && (v.current = (0, h.mountLinkInstance)(e, D, A, L, P, g)),
                            () => {
                                (v.current && ((0, h.unmountLinkForCurrentNavigation)(v.current), (v.current = null)), (0, h.unmountPrefetchableInstance)(e));
                            }
                        ),
                        [P, D, A, L, g],
                    ),
                    W = {
                        ref: (0, c.useMergedRef)(U, B),
                        onClick(e) {
                            (T || 'function' != typeof I || I(e),
                                T && n.props && 'function' == typeof n.props.onClick && n.props.onClick(e),
                                A &&
                                    (e.defaultPrevented ||
                                        (function (e, t, n, r, o, i, l) {
                                            let { nodeName: a } = e.currentTarget;
                                            if (
                                                !(
                                                    ('A' === a.toUpperCase() &&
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
                                                if (!(0, f.isLocalURL)(t)) {
                                                    o && (e.preventDefault(), location.replace(t));
                                                    return;
                                                }
                                                if ((e.preventDefault(), l)) {
                                                    let e = !1;
                                                    if (
                                                        (l({
                                                            preventDefault: () => {
                                                                e = !0;
                                                            },
                                                        }),
                                                        e)
                                                    )
                                                        return;
                                                }
                                                s.default.startTransition(() => {
                                                    (0, p.dispatchNavigateAction)(n || t, o ? 'replace' : 'push', null == i || i, r.current);
                                                });
                                            }
                                        })(e, D, F, v, O, E, j)));
                        },
                        onMouseEnter(e) {
                            (T || 'function' != typeof k || k(e),
                                T && n.props && 'function' == typeof n.props.onMouseEnter && n.props.onMouseEnter(e),
                                A && P && (0, h.onNavigationIntent)(e.currentTarget, !0 === N));
                        },
                        onTouchStart: function (e) {
                            (T || 'function' != typeof R || R(e),
                                T && n.props && 'function' == typeof n.props.onTouchStart && n.props.onTouchStart(e),
                                A && P && (0, h.onNavigationIntent)(e.currentTarget, !0 === N));
                        },
                    };
                return (
                    (0, u.isAbsoluteUrl)(F) ? (W.href = F) : (T && !x && ('a' !== n.type || 'href' in n.props)) || (W.href = (0, d.addBasePath)(F)),
                    (r = T ? s.default.cloneElement(n, W) : (0, o.jsx)('a', { ...z, ...W, children: t })),
                    (0, o.jsx)(_.Provider, { value: i, children: r })
                );
            }
            n(36155);
            let _ = (0, s.createContext)(h.IDLE_LINK_STATUS),
                v = () => (0, s.useContext)(_);
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        12737: (e, t, n) => {
            'use strict';
            n.d(t, { t: () => l });
            var r = n(12540),
                o = n(53548),
                s = n(88800),
                i = { root: '_root_6sepi_1', focusable: '_focusable_6sepi_4' },
                l = ({ className: e, focusable: t, children: n, ...l }) => {
                    let a = (0, r.t)(i.root, { [i.focusable]: t }, e);
                    return (0, o.isValidElement)(n)
                        ? (0, o.cloneElement)(n, { ...l, className: (0, r.t)(a, n.props.className) })
                        : (0, s.jsx)('span', { className: a, ...l, children: n });
                };
        },
        13985: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'useMergedRef', {
                    enumerable: !0,
                    get: function () {
                        return o;
                    },
                }));
            let r = n(53548);
            function o(e, t) {
                let n = (0, r.useRef)(null),
                    o = (0, r.useRef)(null);
                return (0, r.useCallback)(
                    (r) => {
                        if (null === r) {
                            let e = n.current;
                            e && ((n.current = null), e());
                            let t = o.current;
                            t && ((o.current = null), t());
                        } else (e && (n.current = s(e, r)), t && (o.current = s(t, r)));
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
                    let n = e(t);
                    return 'function' == typeof n ? n : () => e(null);
                }
            }
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        14567: (e, t) => {
            (e.exports = function (e, t, r, o) {
                return JSON.stringify(e, n(t, o), r);
            }).getSerialize = n;
            function n(e, t) {
                var n = [],
                    r = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return n[0] === t ? '[Circular ~]' : '[Circular ~.' + r.slice(0, n.indexOf(t)).join('.') + ']';
                        }),
                    function (o, s) {
                        if (n.length > 0) {
                            var i = n.indexOf(this);
                            (~i ? n.splice(i + 1) : n.push(this), ~i ? r.splice(i, 1 / 0, o) : r.push(o), ~n.indexOf(s) && (s = t.call(this, o, s)));
                        } else n.push(s);
                        return null == e ? s : e.call(this, o, s);
                    }
                );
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
        20498: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var n in t) Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
                })(t, {
                    DecodeError: function () {
                        return p;
                    },
                    MiddlewareNotFoundError: function () {
                        return v;
                    },
                    MissingStaticPage: function () {
                        return _;
                    },
                    NormalizeError: function () {
                        return m;
                    },
                    PageNotFoundError: function () {
                        return g;
                    },
                    SP: function () {
                        return h;
                    },
                    ST: function () {
                        return f;
                    },
                    WEB_VITALS: function () {
                        return n;
                    },
                    execOnce: function () {
                        return r;
                    },
                    getDisplayName: function () {
                        return a;
                    },
                    getLocationOrigin: function () {
                        return i;
                    },
                    getURL: function () {
                        return l;
                    },
                    isAbsoluteUrl: function () {
                        return s;
                    },
                    isResSent: function () {
                        return c;
                    },
                    loadGetInitialProps: function () {
                        return d;
                    },
                    normalizeRepeatedSlashes: function () {
                        return u;
                    },
                    stringifyError: function () {
                        return b;
                    },
                }));
            let n = ['CLS', 'FCP', 'FID', 'INP', 'LCP', 'TTFB'];
            function r(e) {
                let t,
                    n = !1;
                return function () {
                    for (var r = arguments.length, o = Array(r), s = 0; s < r; s++) o[s] = arguments[s];
                    return (n || ((n = !0), (t = e(...o))), t);
                };
            }
            let o = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
                s = (e) => o.test(e);
            function i() {
                let { protocol: e, hostname: t, port: n } = window.location;
                return e + '//' + t + (n ? ':' + n : '');
            }
            function l() {
                let { href: e } = window.location,
                    t = i();
                return e.substring(t.length);
            }
            function a(e) {
                return 'string' == typeof e ? e : e.displayName || e.name || 'Unknown';
            }
            function c(e) {
                return e.finished || e.headersSent;
            }
            function u(e) {
                let t = e.split('?');
                return t[0].replace(/\\/g, '/').replace(/\/\/+/g, '/') + (t[1] ? '?' + t.slice(1).join('?') : '');
            }
            async function d(e, t) {
                let n = t.res || (t.ctx && t.ctx.res);
                if (!e.getInitialProps) return t.ctx && t.Component ? { pageProps: await d(t.Component, t.ctx) } : {};
                let r = await e.getInitialProps(t);
                if (n && c(n)) return r;
                if (!r)
                    throw Object.defineProperty(
                        Error('"' + a(e) + '.getInitialProps()" should resolve to an object. But found "' + r + '" instead.'),
                        '__NEXT_ERROR_CODE',
                        { value: 'E394', enumerable: !1, configurable: !0 },
                    );
                return r;
            }
            let h = 'undefined' != typeof performance,
                f = h && ['mark', 'measure', 'getEntriesByName'].every((e) => 'function' == typeof performance[e]);
            class p extends Error {}
            class m extends Error {}
            class g extends Error {
                constructor(e) {
                    (super(), (this.code = 'ENOENT'), (this.name = 'PageNotFoundError'), (this.message = 'Cannot find module for page: ' + e));
                }
            }
            class _ extends Error {
                constructor(e, t) {
                    (super(), (this.message = 'Failed to load static file for page: ' + e + ' ' + t));
                }
            }
            class v extends Error {
                constructor() {
                    (super(), (this.code = 'ENOENT'), (this.message = 'Cannot find the middleware module'));
                }
            }
            function b(e) {
                return JSON.stringify({ message: e.message, stack: e.stack });
            }
        },
        21891: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => l });
            var r = n(44815),
                o = n(83169),
                s = n(19642),
                i = n(30918);
            let l = function (e, t, n) {
                if (!(0, i.A)(n)) return !1;
                var l = typeof t;
                return ('number' == l ? !!((0, o.A)(n) && (0, s.A)(t, n.length)) : 'string' == l && t in n) && (0, r.A)(n[t], e);
            };
        },
        23877: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { Q: () => o, c: () => r }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(r || (r = {})));
            let o = { [r.ERROR]: 'error', [r.WARNING]: 'warn', [r.INFO]: 'info', [r.DEBUG]: 'debug', [r.TRACE]: 'trace' };
        },
        25005: (e, t, n) => {
            'use strict';
            n.d(t, { e: () => o });
            var r = n(53548),
                o = (e) => {
                    let [t, n] = (0, r.useState)(e);
                    return (
                        (0, r.useEffect)(() => {
                            n(e);
                        }, [e]),
                        {
                            state: t,
                            toggle: (0, r.useCallback)(() => {
                                n((e) => !e);
                            }, []),
                            setState: n,
                            toggleTrue: (0, r.useCallback)(() => {
                                n(!0);
                            }, []),
                            toggleFalse: (0, r.useCallback)(() => {
                                n(!1);
                            }, []),
                        }
                    );
                };
        },
        27403: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => r });
            let r = function (e, t, n) {
                var r = -1,
                    o = e.length;
                (t < 0 && (t = -t > o ? 0 : o + t), (n = n > o ? o : n) < 0 && (n += o), (o = t > n ? 0 : (n - t) >>> 0), (t >>>= 0));
                for (var s = Array(o); ++r < o;) s[r] = e[r + t];
                return s;
            };
        },
        36155: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'errorOnce', {
                    enumerable: !0,
                    get: function () {
                        return n;
                    },
                }));
            let n = (e) => {};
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
                        [f, p] = (0, o.useState)(() => {
                            let e = new h(i.createScreenSession().screenViewUuid, i);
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
                        let t = new h(i.createScreenSession().screenViewUuid, i),
                            o = { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, t) : null, session: t };
                        return (p(o), (0, r.jsx)(s.k, { value: o, children: e }));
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
                        return (p(t), (0, r.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(s.k, { value: f, children: e });
                },
            );
        },
        44084: (e, t, n) => {
            'use strict';
            n.d(t, { r: () => s });
            var r = n(23877),
                o = n(74021);
            class s extends o.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= r.c.INFO && this.logToConsole(r.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= r.c.DEBUG && this.logToConsole(r.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= r.c.TRACE && this.logToConsole(r.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= r.c.WARNING && this.logToConsole(r.c.WARNING, e, t), this.sendToErrorBooster(r.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= r.c.ERROR && this.logToConsole(r.c.ERROR, e, t), this.sendToErrorBooster(r.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(r.c.INFO, e, t);
                }
                logToConsole(e, t, n) {
                    if (this.disableLogToConsole) return;
                    let o = r.Q[e];
                    console[o](...this.formatMessage(e, t, n));
                }
                sendToErrorBooster(e, t, n) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: n ? this.obfuscateData({ ...this.additionalData, ...n }) : {} } });
                }
            }
        },
        46517: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { Z: () => r }),
                (function (e) {
                    ((e.CONCERT = 'concert'), (e.FESTIVAL = 'festival'), (e.TRIBUTE = 'tribute'), (e.MUSICAL = 'musical'), (e.UNSPECIFIED = 'unspecified'));
                })(r || (r = {})));
        },
        48686: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => a });
            var r = n(53548),
                o = n(58779),
                s = n(64179),
                i = n(51360),
                l = n(74304);
            let a = (0, o.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, r.useRef)(!1),
                    n = (0, i.N)(),
                    { hash: o } = (0, s.g)(),
                    a = (0, l.w)(),
                    c = (0, r.useMemo)(() => (a ? n.createBlockReporter(a.snapshot) : null), [n, a]);
                (0, r.useEffect)(() => {
                    e && a && c && !t.current && c.loaded({ objectsCount: a.snapshot.block.objectsCount, viewUuid: a.block.loadedSession.start() }) && (t.current = !0);
                }, [e, o, c, a]);
            });
        },
        56804: (e, t) => {
            'use strict';
            function n(e) {
                let t = {};
                for (let [n, r] of e.entries()) {
                    let e = t[n];
                    void 0 === e ? (t[n] = r) : Array.isArray(e) ? e.push(r) : (t[n] = [e, r]);
                }
                return t;
            }
            function r(e) {
                return 'string' == typeof e ? e : ('number' != typeof e || isNaN(e)) && 'boolean' != typeof e ? '' : String(e);
            }
            function o(e) {
                let t = new URLSearchParams();
                for (let [n, o] of Object.entries(e))
                    if (Array.isArray(o)) for (let e of o) t.append(n, r(e));
                    else t.set(n, r(o));
                return t;
            }
            function s(e) {
                for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
                for (let t of n) {
                    for (let n of t.keys()) e.delete(n);
                    for (let [n, r] of t.entries()) e.append(n, r);
                }
                return e;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var n in t) Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
                })(t, {
                    assign: function () {
                        return s;
                    },
                    searchParamsToUrlQuery: function () {
                        return n;
                    },
                    urlQueryToSearchParams: function () {
                        return o;
                    },
                }));
        },
        56949: (e, t, n) => {
            'use strict';
            n.d(t, { Te: () => x, XW: () => O });
            var r = n(53548),
                o = n(53405);
            function s(e, t, n) {
                let r,
                    o = n.initialDeps ?? [];
                function s() {
                    var s, i, l, a;
                    let c, u;
                    n.key && (null == (s = n.debug) ? void 0 : s.call(n)) && (c = Date.now());
                    let d = e();
                    if (!(d.length !== o.length || d.some((e, t) => o[t] !== e))) return r;
                    if (
                        ((o = d),
                        n.key && (null == (i = n.debug) ? void 0 : i.call(n)) && (u = Date.now()),
                        (r = t(...d)),
                        n.key && (null == (l = n.debug) ? void 0 : l.call(n)))
                    ) {
                        let e = Math.round((Date.now() - c) * 100) / 100,
                            t = Math.round((Date.now() - u) * 100) / 100,
                            r = t / 16,
                            o = (e, t) => {
                                for (e = String(e); e.length < t;) e = ' ' + e;
                                return e;
                            };
                        console.info(
                            `%c⏱ ${o(t, 5)} /${o(e, 5)} ms`,
                            `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * r, 120))}deg 100% 31%);`,
                            null == n ? void 0 : n.key,
                        );
                    }
                    return (null == (a = null == n ? void 0 : n.onChange) || a.call(n, r), r);
                }
                return (
                    (s.updateDeps = (e) => {
                        o = e;
                    }),
                    s
                );
            }
            function i(e, t) {
                if (void 0 !== e) return e;
                throw Error(`Unexpected undefined${t ? `: ${t}` : ''}`);
            }
            let l = (e, t, n) => {
                    let r;
                    return function (...o) {
                        (e.clearTimeout(r), (r = e.setTimeout(() => t.apply(this, o), n)));
                    };
                },
                a = (e) => e,
                c = (e) => {
                    let t = Math.max(e.startIndex - e.overscan, 0),
                        n = Math.min(e.endIndex + e.overscan, e.count - 1),
                        r = [];
                    for (let e = t; e <= n; e++) r.push(e);
                    return r;
                },
                u = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let r = e.targetWindow;
                    if (!r) return;
                    let o = (e) => {
                        let { width: n, height: r } = e;
                        t({ width: Math.round(n), height: Math.round(r) });
                    };
                    if ((o(n.getBoundingClientRect()), !r.ResizeObserver)) return () => {};
                    let s = new r.ResizeObserver((t) => {
                        let r = () => {
                            let e = t[0];
                            if (null == e ? void 0 : e.borderBoxSize) {
                                let t = e.borderBoxSize[0];
                                if (t) return void o({ width: t.inlineSize, height: t.blockSize });
                            }
                            o(n.getBoundingClientRect());
                        };
                        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(r) : r();
                    });
                    return (
                        s.observe(n, { box: 'border-box' }),
                        () => {
                            s.unobserve(n);
                        }
                    );
                },
                d = { passive: !0 },
                h = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let r = () => {
                        t({ width: n.innerWidth, height: n.innerHeight });
                    };
                    return (
                        r(),
                        n.addEventListener('resize', r, d),
                        () => {
                            n.removeEventListener('resize', r);
                        }
                    );
                },
                f = 'undefined' == typeof window || 'onscrollend' in window,
                p = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let r = e.targetWindow;
                    if (!r) return;
                    let o = 0,
                        s =
                            e.options.useScrollendEvent && f
                                ? () => void 0
                                : l(
                                      r,
                                      () => {
                                          t(o, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        i = (r) => () => {
                            let { horizontal: i, isRtl: l } = e.options;
                            ((o = i ? n.scrollLeft * ((l && -1) || 1) : n.scrollTop), s(), t(o, r));
                        },
                        a = i(!0),
                        c = i(!1);
                    (c(), n.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && f;
                    return (
                        u && n.addEventListener('scrollend', c, d),
                        () => {
                            (n.removeEventListener('scroll', a), u && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                m = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let r = e.targetWindow;
                    if (!r) return;
                    let o = 0,
                        s =
                            e.options.useScrollendEvent && f
                                ? () => void 0
                                : l(
                                      r,
                                      () => {
                                          t(o, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        i = (r) => () => {
                            ((o = n[e.options.horizontal ? 'scrollX' : 'scrollY']), s(), t(o, r));
                        },
                        a = i(!0),
                        c = i(!1);
                    (c(), n.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && f;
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
                _ = (e, { adjustments: t = 0, behavior: n }, r) => {
                    var o, s;
                    null == (s = null == (o = r.scrollElement) ? void 0 : o.scrollTo) || s.call(o, { [r.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
                },
                v = (e, { adjustments: t = 0, behavior: n }, r) => {
                    var o, s;
                    null == (s = null == (o = r.scrollElement) ? void 0 : o.scrollTo) || s.call(o, { [r.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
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
                        (this.maybeNotify = s(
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
                                r = new Map();
                            for (let o = t - 1; o >= 0; o--) {
                                let t = e[o];
                                if (n.has(t.lane)) continue;
                                let s = r.get(t.lane);
                                if ((null == s || t.end > s.end ? r.set(t.lane, t) : t.end < s.end && n.set(t.lane, !0), n.size === this.options.lanes)) break;
                            }
                            return r.size === this.options.lanes
                                ? Array.from(r.values()).sort((e, t) => (e.end === t.end ? e.index - t.index : e.end - t.end))[0]
                                : void 0;
                        }),
                        (this.getMeasurementOptions = s(
                            () => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled],
                            (e, t, n, r, o) => ((this.pendingMeasuredCacheIndexes = []), { count: e, paddingStart: t, scrollMargin: n, getItemKey: r, enabled: o }),
                            { key: !1 },
                        )),
                        (this.getMeasurements = s(
                            () => [this.getMeasurementOptions(), this.itemSizeCache],
                            ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: r, enabled: o }, s) => {
                                if (!o) return ((this.measurementsCache = []), this.itemSizeCache.clear(), []);
                                0 === this.measurementsCache.length &&
                                    ((this.measurementsCache = this.options.initialMeasurementsCache),
                                    this.measurementsCache.forEach((e) => {
                                        this.itemSizeCache.set(e.key, e.size);
                                    }));
                                let i = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
                                this.pendingMeasuredCacheIndexes = [];
                                let l = this.measurementsCache.slice(0, i);
                                for (let o = i; o < e; o++) {
                                    let e = r(o),
                                        i = 1 === this.options.lanes ? l[o - 1] : this.getFurthestMeasurement(l, o),
                                        a = i ? i.end + this.options.gap : t + n,
                                        c = s.get(e),
                                        u = 'number' == typeof c ? c : this.options.estimateSize(o),
                                        d = a + u,
                                        h = i ? i.lane : o % this.options.lanes;
                                    l[o] = { index: o, start: a, size: u, end: d, key: e, lane: h };
                                }
                                return ((this.measurementsCache = l), l);
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.calculateRange = s(
                            () => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes],
                            (e, t, n, r) =>
                                (this.range =
                                    e.length > 0 && t > 0
                                        ? (function ({ measurements: e, outerSize: t, scrollOffset: n, lanes: r }) {
                                              let o = e.length - 1,
                                                  s = y(0, o, (t) => e[t].start, n),
                                                  i = s;
                                              if (1 === r) for (; i < o && e[i].end < n + t;) i++;
                                              else if (r > 1) {
                                                  let l = Array(r).fill(0);
                                                  for (; i < o && l.some((e) => e < n + t);) {
                                                      let t = e[i];
                                                      ((l[t.lane] = t.end), i++);
                                                  }
                                                  let a = Array(r).fill(n + t);
                                                  for (; s > 0 && a.some((e) => e >= n);) {
                                                      let t = e[s];
                                                      ((a[t.lane] = t.start), s--);
                                                  }
                                                  ((s = Math.max(0, s - (s % r))), (i = Math.min(o, i + (r - 1 - (i % r)))));
                                              }
                                              return { startIndex: s, endIndex: i };
                                          })({ measurements: e, outerSize: t, scrollOffset: n, lanes: r })
                                        : null),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualIndexes = s(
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
                            (e, t, n, r, o) => (null === r || null === o ? [] : e({ startIndex: r, endIndex: o, overscan: t, count: n })),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.indexFromElement = (e) => {
                            let t = this.options.indexAttribute,
                                n = e.getAttribute(t);
                            return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
                        }),
                        (this._measureElement = (e, t) => {
                            let n = this.indexFromElement(e),
                                r = this.measurementsCache[n];
                            if (!r) return;
                            let o = r.key,
                                s = this.elementsCache.get(o);
                            (s !== e && (s && this.observer.unobserve(s), this.observer.observe(e), this.elementsCache.set(o, e)),
                                e.isConnected && this.resizeItem(n, this.options.measureElement(e, t, this)));
                        }),
                        (this.resizeItem = (e, t) => {
                            let n = this.measurementsCache[e];
                            if (!n) return;
                            let r = t - (this.itemSizeCache.get(n.key) ?? n.size);
                            0 !== r &&
                                ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange
                                    ? this.shouldAdjustScrollPositionOnItemSizeChange(n, r, this)
                                    : n.start < this.getScrollOffset() + this.scrollAdjustments) &&
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: (this.scrollAdjustments += r), behavior: void 0 }),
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
                        (this.getVirtualItems = s(
                            () => [this.getVirtualIndexes(), this.getMeasurements()],
                            (e, t) => {
                                let n = [];
                                for (let r = 0, o = e.length; r < o; r++) {
                                    let o = t[e[r]];
                                    n.push(o);
                                }
                                return n;
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualItemForOffset = (e) => {
                            let t = this.getMeasurements();
                            if (0 !== t.length) return i(t[y(0, t.length - 1, (e) => i(t[e]).start, e)]);
                        }),
                        (this.getOffsetForAlignment = (e, t, n = 0) => {
                            let r = this.getSize(),
                                o = this.getScrollOffset();
                            ('auto' === t && (t = e >= o + r ? 'end' : 'start'), 'center' === t ? (e += (n - r) / 2) : 'end' === t && (e -= r));
                            let s = this.options.horizontal ? 'scrollWidth' : 'scrollHeight';
                            return Math.max(
                                Math.min(
                                    (this.scrollElement
                                        ? 'document' in this.scrollElement
                                            ? this.scrollElement.document.documentElement[s]
                                            : this.scrollElement[s]
                                        : 0) - r,
                                    e,
                                ),
                                0,
                            );
                        }),
                        (this.getOffsetForIndex = (e, t = 'auto') => {
                            e = Math.max(0, Math.min(e, this.options.count - 1));
                            let n = this.measurementsCache[e];
                            if (!n) return;
                            let r = this.getSize(),
                                o = this.getScrollOffset();
                            if ('auto' === t)
                                if (n.end >= o + r - this.options.scrollPaddingEnd) t = 'end';
                                else {
                                    if (!(n.start <= o + this.options.scrollPaddingStart)) return [o, t];
                                    t = 'start';
                                }
                            let s = 'end' === t ? n.end + this.options.scrollPaddingEnd : n.start - this.options.scrollPaddingStart;
                            return [this.getOffsetForAlignment(s, t, n.size), t];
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
                            let r = this.getOffsetForIndex(e, t);
                            if (!r) return;
                            let [o, s] = r;
                            (this._scrollToOffset(o, { adjustments: void 0, behavior: n }),
                                'smooth' !== n &&
                                    this.isDynamicMode() &&
                                    this.targetWindow &&
                                    (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
                                        if (((this.scrollToIndexTimeoutId = null), this.elementsCache.has(this.options.getItemKey(e)))) {
                                            let [t] = i(this.getOffsetForIndex(e, s));
                                            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, { align: s, behavior: n });
                                        } else this.scrollToIndex(e, { align: s, behavior: n });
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
                                    r = n.length - 1;
                                for (; r > 0 && e.some((e) => null === e);) {
                                    let t = n[r];
                                    (null === e[t.lane] && (e[t.lane] = t.end), r--);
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
            let y = (e, t, n, r) => {
                    for (; e <= t;) {
                        let o = ((e + t) / 2) | 0,
                            s = n(o);
                        if (s < r) e = o + 1;
                        else {
                            if (!(s > r)) return o;
                            t = o - 1;
                        }
                    }
                    return e > 0 ? e - 1 : 0;
                },
                w = 'undefined' != typeof document ? r.useLayoutEffect : r.useEffect;
            function S(e) {
                let t = r.useReducer(() => ({}), {})[1],
                    n = {
                        ...e,
                        onChange: (n, r) => {
                            var s;
                            (r ? (0, o.flushSync)(t) : t(), null == (s = e.onChange) || s.call(e, n, r));
                        },
                    },
                    [s] = r.useState(() => new b(n));
                return (s.setOptions(n), w(() => s._didMount(), []), w(() => s._willUpdate()), s);
            }
            function x(e) {
                return S({ observeElementRect: u, observeElementOffset: p, scrollToFn: v, ...e });
            }
            function O(e) {
                return S({
                    getScrollElement: () => ('undefined' != typeof document ? window : null),
                    observeElementRect: h,
                    observeElementOffset: m,
                    scrollToFn: _,
                    initialOffset: () => ('undefined' != typeof document ? window.scrollY : 0),
                    ...e,
                });
            }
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
                        h = (0, s.L)({ listenIsScrolling: !0, elementRef: d });
                    return (0, l.jsx)('div', {
                        className: (0, r.t)(a.root, { [a.root_scrolling]: h, [a.root_notScrolling]: !h }, n),
                        ref: d,
                        ...u,
                        children: (0, l.jsx)('div', { className: (0, r.t)(a.container, i), children: c }),
                    });
                },
                u = (0, i.forwardRef)((e, t) => (0, l.jsx)(c, { forwardRef: t, ...e }));
        },
        74021: (e, t, n) => {
            'use strict';
            n.d(t, { q: () => a });
            var r = n(14567),
                o = n(243),
                s = n(4199),
                i = n(33396);
            let l = () => 'SECRET';
            class a {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: n }) {
                    ((this.maxLogLevel = t), (this.secureFields = n), (this.additionalData = e));
                }
                formatMessage(e, t, n = {}, o) {
                    let s,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        a = (0, i.A)({ ...this.additionalData, ...n });
                    return (Object.keys(a).length && (s = this.obfuscateData(a)), o) ? `${l} ${r(s)}` : [l, s];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, o.A)(e, t) && (0, s.A)(e, t, l());
                    return e;
                }
            }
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
                    h = (0, r.useContext)(i.l),
                    f = (0, r.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: h?.scope ?? null, screen: t, tab: n } : null), [d, u, h, t, n]);
                return (0, r.useMemo)(() => (d && f ? { block: d, object: h, snapshot: f } : null), [d, h, f]);
            };
        },
        74402: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => h, _: () => p });
            var r = n(12540),
                o = n(18755),
                s = n(70767),
                i = n(19696),
                l = n(53548),
                a = n(98742),
                c = n(88800),
                u = {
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
                d = (e) => {
                    let { forwardRef: t, className: n, iconVariant: o = 'note', iconSize: s = 'xl', ...l } = e;
                    return (0, c.jsx)('div', {
                        className: (0, r.t)(u.fallback, n),
                        ref: t,
                        ...l,
                        children: (0, c.jsx)(i.t, { variant: o, size: s, className: u.fallbackIcon }),
                    });
                },
                h = (0, l.forwardRef)((e, t) => (0, c.jsx)(d, { forwardRef: t, ...e })),
                f = (e) => {
                    let {
                            forwardRef: t,
                            className: n,
                            size: i = a.i7,
                            withAvatarReplace: d,
                            fit: f,
                            fallbackSrc: p,
                            fallbackIconVariant: m,
                            withAspectRatio: g = !1,
                            withFallback: _ = !0,
                            withLoadingIndicator: v,
                            fallbackIconSize: b,
                            alt: y = '',
                            src: w,
                            srcSet: S,
                            withSrcSet: x = !0,
                            createUrlReplacer: O = a.lU,
                            loading: C = 'eager',
                            onLoadBySrc: E,
                            onError: I,
                            ...k
                        } = e,
                        R = (0, s.y)(t, null),
                        [T, j] = (function (e) {
                            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                                [n, r] = (0, l.useState)(t),
                                s = (0, o.c)(() => {
                                    r(!1);
                                });
                            return (
                                (0, l.useLayoutEffect)(() => {
                                    var t;
                                    (null == (t = e.current) ? void 0 : t.complete) && r(!1);
                                }, [e, r]),
                                [n, s]
                            );
                        })(R, v),
                        [M, N] = (0, l.useState)(!1),
                        [z, A] = (0, l.useState)(),
                        P = !w || !!z,
                        L = P ? p : w,
                        D = L,
                        F = S;
                    if (P) F = void 0;
                    else if (w.startsWith('blob:')) F = ''.concat(w, ', ').concat(w, ' 2x');
                    else if (d) {
                        let e = 'orig' === i ? i : 2 * i;
                        ((D = O(w, i, g)), (F = ''.concat(D, ', ').concat(O(w, e, g), ' 2x')));
                    }
                    x || (F = void 0);
                    let B = (0, o.c)(() => {
                        (null == E || E(L), j());
                    });
                    ((0, l.useEffect)(() => {
                        R.current && M && D && (R.current.src = D);
                    }, [L, M, D, R]),
                        (0, l.useEffect)(() => {
                            N(!0);
                        }, []),
                        (0, l.useEffect)(() => {
                            A(void 0);
                        }, [w, p]));
                    let U = (0, o.c)((e) => {
                        ((p || !I) && A(P ? 'fallback' : 'primary'), null == I || I(e));
                    });
                    return L && 'fallback' !== z
                        ? (0, c.jsx)('img', {
                              ref: R,
                              className: (0, r.t)(u.root, u['root_fit_'.concat(f)], { [u.loading]: T, [u.root_withContainPaint]: v }, n),
                              'data-fallback': P || void 0,
                              src: D,
                              srcSet: F,
                              onError: U,
                              onLoad: B,
                              alt: y,
                              loading: C,
                              ...k,
                          })
                        : _
                          ? (0, c.jsx)(h, { className: n, iconSize: b, iconVariant: m, ref: R })
                          : null;
                },
                p = (0, l.forwardRef)((e, t) => (0, c.jsx)(f, { forwardRef: t, ...e }));
        },
        74428: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var n in t) Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
                })(t, {
                    formatUrl: function () {
                        return s;
                    },
                    formatWithValidation: function () {
                        return l;
                    },
                    urlObjectKeys: function () {
                        return i;
                    },
                }));
            let r = n(28854)._(n(56804)),
                o = /https?|ftp|gopher|file/;
            function s(e) {
                let { auth: t, hostname: n } = e,
                    s = e.protocol || '',
                    i = e.pathname || '',
                    l = e.hash || '',
                    a = e.query || '',
                    c = !1;
                ((t = t ? encodeURIComponent(t).replace(/%3A/i, ':') + '@' : ''),
                    e.host ? (c = t + e.host) : n && ((c = t + (~n.indexOf(':') ? '[' + n + ']' : n)), e.port && (c += ':' + e.port)),
                    a && 'object' == typeof a && (a = String(r.urlQueryToSearchParams(a))));
                let u = e.search || (a && '?' + a) || '';
                return (
                    s && !s.endsWith(':') && (s += ':'),
                    e.slashes || ((!s || o.test(s)) && !1 !== c) ? ((c = '//' + (c || '')), i && '/' !== i[0] && (i = '/' + i)) : c || (c = ''),
                    l && '#' !== l[0] && (l = '#' + l),
                    u && '?' !== u[0] && (u = '?' + u),
                    '' + s + c + (i = i.replace(/[?#]/g, encodeURIComponent)) + (u = u.replace('#', '%23')) + l
                );
            }
            let i = ['auth', 'hash', 'host', 'hostname', 'href', 'path', 'pathname', 'port', 'protocol', 'query', 'search', 'slashes'];
            function l(e) {
                return s(e);
            }
        },
        77451: (e, t, n) => {
            'use strict';
            n.d(t, { Jt: () => s, TF: () => l, hZ: () => i });
            var r = function () {
                return (r =
                    Object.assign ||
                    function (e) {
                        for (var t, n = 1, r = arguments.length; n < r; n++)
                            for (var o in (t = arguments[n])) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                        return e;
                    }).apply(this, arguments);
            };
            function o(e, t) {
                if (!t) return '';
                var n = '; ' + e;
                return !0 === t ? n : n + '=' + t;
            }
            function s(e) {
                return (function (e) {
                    for (var t = {}, n = e ? e.split('; ') : [], r = 0; r < n.length; r++) {
                        var o = n[r].split('='),
                            s = o.slice(1).join('=');
                        '"' === s[0] && (s = s.slice(1, -1));
                        try {
                            t[decodeURIComponent(o[0])] = s.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function i(e, t, n) {
                var s;
                document.cookie =
                    ((s = r({ path: '/' }, n)),
                    encodeURIComponent(e)
                        .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
                        .replace(/\(/g, '%28')
                        .replace(/\)/g, '%29') +
                        '=' +
                        encodeURIComponent(t).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent) +
                        (function (e) {
                            if ('number' == typeof e.expires) {
                                var t = new Date();
                                (t.setMilliseconds(t.getMilliseconds() + 864e5 * e.expires), (e.expires = t));
                            }
                            return (
                                o('Expires', e.expires ? e.expires.toUTCString() : '') +
                                o('Domain', e.domain) +
                                o('Path', e.path) +
                                o('Secure', e.secure) +
                                o('SameSite', e.sameSite)
                            );
                        })(s));
            }
            function l(e, t) {
                i(e, '', r(r({}, t), { expires: -1 }));
            }
        },
        78126: (e, t, n) => {
            'use strict';
            n.d(t, { u: () => h });
            var r = n(53548),
                o = n(97342),
                s = n(58779),
                i = n(21450),
                l = n(98504),
                a = n(68573),
                c = n(64179),
                u = n(21646),
                d = n(61647);
            let h = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(i.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: s } = (0, u.j)(),
                    h = (0, r.useContext)(a.k)?.session,
                    { current: f } = (0, r.useRef)(Symbol()),
                    p = !!n,
                    m = (r) => {
                        if (!e || !h || !n?.pageId || void 0 === t || !p) return !1;
                        let i = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(s ?? l.Ve),
                        };
                        return (r ? h.open(f, () => (0, o.Fn)(e, i)) : h.close(f, () => (0, o.PO)(e, i)), !0);
                    },
                    [g, _] = (0, r.useState)(() => ({ session: h, send: m, opened: !1 })),
                    v = g;
                (g.session !== h && _((v = { session: h, send: m, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        p && void 0 !== t && (v.send = m);
                    }, [v, t, p, m]));
                let b = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        b(v, !0),
                        () => {
                            (v.opened && b(v, !1), v.session?.release(f));
                        }
                    ),
                    [f, v, b],
                ),
                    (0, r.useEffect)(() => {
                        b(v, !0);
                    }, [v, t, p, b]));
            });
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
                    h = d?.object,
                    f = d?.block.claimLoadedSession,
                    p = !!d,
                    m = (0, l.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? u.createBlockReporter(d.snapshot) : null)),
                    g = (0, r.useRef)(t),
                    _ = (0, r.useRef)(a),
                    [v, b] = (0, r.useState)(null),
                    y = (0, l.c)((e) => b(e));
                ((g.current = t), (_.current = a));
                let w = !!t;
                return (
                    (0, r.useEffect)(() => {
                        if (!o || !v || !h || 'string' != typeof h.scope.objectId || !f || !p || (!w && !v.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            r = null,
                            s = null,
                            i = () => {
                                s && (clearTimeout(s), (s = null));
                                let e = t?.hide();
                                (h.activeViewSession === t && (h.activeViewSession = null), (t = null), e && (r?.hidden({ viewUuid: e }), _.current?.(!1)), (r = null));
                            },
                            l = (
                                g.current ??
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
                                                    let e = m(h, f);
                                                    if (!e) return;
                                                    ((t ??= f() ?? h.viewSession), (h.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((r = e), e.showed({ viewUuid: n }), _.current?.(!0));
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
                    }, [v, f, h, n, o, w, c, p, m]),
                    y
                );
            });
        },
        85873: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => f });
            var r = n(12540),
                o = n(5298),
                s = n(31006),
                i = n(19696),
                l = n(97674),
                a = n(20329),
                c = n(53548),
                u = n(88800),
                d = n(87819),
                h = {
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
                f = (e) => {
                    let {
                            initialOpen: t = !1,
                            open: n,
                            onOpenChange: f,
                            children: p,
                            className: m,
                            labelClose: g,
                            onClose: _,
                            placement: v = 'default',
                            size: b = 'default',
                            title: y,
                            header: w,
                            showHeader: S = !0,
                            headerClassName: x,
                            style: O,
                            contentClassName: C,
                            overlayClassName: E,
                            portalNode: I,
                            closeOnOutsidePress: k = !0,
                            withOverlay: R = !0,
                            withAnimation: T = !0,
                            closeButtonProps: j,
                            closeButtonDataTestId: M,
                            containerProps: N,
                            titleDataTestId: z,
                            escapeKey: A = !0,
                            lockScroll: P = !0,
                            overlayColor: L = 'transparent',
                            isMobile: D,
                            disableFocusTrap: F = !1,
                            disableGuards: B = !1,
                            restoreFocus: U = !0,
                            enableSwipe: W = !1,
                            swipableProps: V = {},
                            transitionDuration: q = 300,
                            customCloseButton: G,
                            ...K
                        } = e,
                        [H, X] = (0, c.useState)(t),
                        $ = (0, c.useRef)(null),
                        Z = null != n ? n : H,
                        { context: Q, refs: Y } = (0, d.we)({ open: Z, onOpenChange: null != f ? f : X }),
                        { handlers: J } = (({ ref: e, swipeableProps: t = {}, onClose: n, disableSwipe: r, placement: o, threshold: s }) => {
                            let i = (0, c.useMemo)(() => {
                                switch (o) {
                                    case 'default':
                                    default:
                                        return a.t.BOTTOM;
                                    case 'right':
                                        return a.t.RIGHT;
                                }
                            }, [o]);
                            return (0, a.n)({ ref: e, swipeableProps: t, onClose: n, disableSwipe: r, placement: i, threshold: s });
                        })({ ref: Y.floating, onClose: _, placement: v, disableSwipe: !W || !D || 'center' === v, swipeableProps: { ...V, preventScrollOnSwipe: W } }),
                        ee = (0, d.SV)([Y.setFloating, null == J ? void 0 : J.ref]),
                        et = (0, d.It)(Q),
                        en = (0, d.s9)(Q, { outsidePressEvent: 'mousedown', outsidePress: k, escapeKey: A }),
                        er = (0, d.kp)(Q),
                        { getFloatingProps: eo } = (0, d.bv)([et, en, er]),
                        { status: es } = (0, d.$X)(Q),
                        [ei, el] = (() => {
                            switch (v) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: ea, styles: ec } = (0, d.DL)(Q, { initial: { opacity: 0, transform: ei }, open: { opacity: 1, transform: el }, duration: q }),
                        eu = (0, c.useMemo)(() => {
                            var e;
                            return {
                                ...O,
                                '--header-height': $.current ? ''.concat(null == (e = $.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(T ? ec : {}),
                                ...(D && (Z || 'close' === es) && 'center' !== v ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == J ? void 0 : J.onMouseDown,
                            };
                        }, [O, T, ec, Z, null == J ? void 0 : J.onMouseDown, D, es, v]),
                        ed = (0, c.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return ea
                        ? (0, u.jsxs)(d.XF, {
                              root: null != I ? I : void 0,
                              children: [
                                  R && (0, u.jsx)(d.zR, { className: (0, r.t)(h.overlay, E, h['overlay_'.concat(L)]), onClick: ed }),
                                  (0, u.jsx)(d.s3, {
                                      context: Q,
                                      guards: !B,
                                      modal: !F,
                                      returnFocus: U,
                                      children: (0, u.jsx)(o.t, {
                                          enabled: P && Z,
                                          children: (0, u.jsxs)('div', {
                                              ...K,
                                              ref: ee,
                                              ...eo(),
                                              'aria-modal': !F,
                                              style: eu,
                                              className: (0, r.t)(
                                                  h.root,
                                                  h['root_size_'.concat(b)],
                                                  h['root_placement_'.concat(v)],
                                                  { [h.root_withBlackShadow]: R && 'full' === L },
                                                  m,
                                              ),
                                              ...N,
                                              children: [
                                                  S &&
                                                      (0, u.jsxs)('header', {
                                                          className: (0, r.t)(h.header, x),
                                                          ref: $,
                                                          children: [
                                                              y && (0, u.jsx)(l.t, { className: h.title, variant: 'h3', 'data-test-id': z, children: y }),
                                                              w,
                                                              null != G
                                                                  ? G
                                                                  : (0, u.jsx)(s.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, u.jsx)(i.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: _,
                                                                        'aria-label': g,
                                                                        className: h.closeButton,
                                                                        'data-test-id': M,
                                                                        ...j,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, u.jsx)('div', { className: (0, r.t)(h.content, { [h.content_withHeader]: S }, C), children: p }),
                                              ],
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
                };
        },
        87013: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'isLocalURL', {
                    enumerable: !0,
                    get: function () {
                        return s;
                    },
                }));
            let r = n(20498),
                o = n(42411);
            function s(e) {
                if (!(0, r.isAbsoluteUrl)(e)) return !0;
                try {
                    let t = (0, r.getLocationOrigin)(),
                        n = new URL(e, t);
                    return n.origin === t && (0, o.hasBasePath)(n.pathname);
                } catch (e) {
                    return !1;
                }
            }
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
    },
]);

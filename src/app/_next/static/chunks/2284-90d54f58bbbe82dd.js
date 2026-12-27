'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2284],
    {
        10997: (e, t, n) => {
            n.d(t, { o: () => o });
            var r = n(53548),
                o = 'u' > typeof document ? r.useLayoutEffect : r.useEffect;
        },
        12389: (e, t, n) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var n in t) Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
                })(t, {
                    default: function () {
                        return h;
                    },
                    useLinkStatus: function () {
                        return g;
                    },
                }));
            let r = n(28854),
                o = n(88800),
                a = r._(n(53548)),
                s = n(74428),
                l = n(92746),
                i = n(7733),
                c = n(13985),
                u = n(20498),
                d = n(13872);
            n(4115);
            let f = n(53437),
                p = n(87013),
                m = n(48985);
            function _(e) {
                return 'string' == typeof e ? e : (0, s.formatUrl)(e);
            }
            function h(e) {
                let t,
                    n,
                    r,
                    [s, h] = (0, a.useOptimistic)(f.IDLE_LINK_STATUS),
                    g = (0, a.useRef)(null),
                    {
                        href: v,
                        as: x,
                        children: y,
                        prefetch: w = null,
                        passHref: C,
                        replace: j,
                        shallow: k,
                        scroll: I,
                        onClick: N,
                        onMouseEnter: E,
                        onTouchStart: P,
                        legacyBehavior: R = !1,
                        onNavigate: S,
                        ref: M,
                        unstable_dynamicOnHover: O,
                        ...F
                    } = e;
                ((t = y), R && ('string' == typeof t || 'number' == typeof t) && (t = (0, o.jsx)('a', { children: t })));
                let A = a.default.useContext(l.AppRouterContext),
                    T = !1 !== w,
                    L = null === w || 'auto' === w ? i.PrefetchKind.AUTO : i.PrefetchKind.FULL,
                    { href: U, as: D } = a.default.useMemo(() => {
                        let e = _(v);
                        return { href: e, as: x ? _(x) : e };
                    }, [v, x]);
                R && (n = a.default.Children.only(t));
                let z = R ? n && 'object' == typeof n && n.ref : M,
                    B = a.default.useCallback(
                        (e) => (
                            null !== A && (g.current = (0, f.mountLinkInstance)(e, U, A, L, T, h)),
                            () => {
                                (g.current && ((0, f.unmountLinkForCurrentNavigation)(g.current), (g.current = null)), (0, f.unmountPrefetchableInstance)(e));
                            }
                        ),
                        [T, U, A, L, h],
                    ),
                    H = {
                        ref: (0, c.useMergedRef)(B, z),
                        onClick(e) {
                            (R || 'function' != typeof N || N(e),
                                R && n.props && 'function' == typeof n.props.onClick && n.props.onClick(e),
                                A &&
                                    (e.defaultPrevented ||
                                        (function (e, t, n, r, o, s, l) {
                                            let { nodeName: i } = e.currentTarget;
                                            if (
                                                !(
                                                    ('A' === i.toUpperCase() &&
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
                                                a.default.startTransition(() => {
                                                    (0, m.dispatchNavigateAction)(n || t, o ? 'replace' : 'push', null == s || s, r.current);
                                                });
                                            }
                                        })(e, U, D, g, j, I, S)));
                        },
                        onMouseEnter(e) {
                            (R || 'function' != typeof E || E(e),
                                R && n.props && 'function' == typeof n.props.onMouseEnter && n.props.onMouseEnter(e),
                                A && T && (0, f.onNavigationIntent)(e.currentTarget, !0 === O));
                        },
                        onTouchStart: function (e) {
                            (R || 'function' != typeof P || P(e),
                                R && n.props && 'function' == typeof n.props.onTouchStart && n.props.onTouchStart(e),
                                A && T && (0, f.onNavigationIntent)(e.currentTarget, !0 === O));
                        },
                    };
                return (
                    (0, u.isAbsoluteUrl)(D) ? (H.href = D) : (R && !C && ('a' !== n.type || 'href' in n.props)) || (H.href = (0, d.addBasePath)(D)),
                    (r = R ? a.default.cloneElement(n, H) : (0, o.jsx)('a', { ...F, ...H, children: t })),
                    (0, o.jsx)(b.Provider, { value: s, children: r })
                );
            }
            n(36155);
            let b = (0, a.createContext)(f.IDLE_LINK_STATUS),
                g = () => (0, a.useContext)(b);
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        12737: (e, t, n) => {
            n.d(t, { t: () => l });
            var r = n(12540),
                o = n(53548),
                a = n(88800),
                s = { root: '_root_6sepi_1', focusable: '_focusable_6sepi_4' },
                l = ({ className: e, focusable: t, children: n, ...l }) => {
                    let i = (0, r.t)(s.root, { [s.focusable]: t }, e);
                    return (0, o.isValidElement)(n)
                        ? (0, o.cloneElement)(n, { ...l, className: (0, r.t)(i, n.props.className) })
                        : (0, a.jsx)('span', { className: i, ...l, children: n });
                };
        },
        13985: (e, t, n) => {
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
                        } else (e && (n.current = a(e, r)), t && (o.current = a(t, r)));
                    },
                    [e, t],
                );
            }
            function a(e, t) {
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
        15757: (e, t, n) => {
            n.d(t, { t: () => i });
            var r = n(12540),
                o = n(53548),
                a = n(88800),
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
                l = (e) => {
                    let { forwardRef: t, radius: n, variant: o = 'default', children: l, className: i, withShadow: c, style: u, ...d } = e;
                    return (0, a.jsx)('div', {
                        className: (0, r.t)(s.root, s['root_radius_'.concat(n)], s['root_variant_'.concat(o)], { [s.root_withShadow]: c }, i),
                        style: u,
                        ref: t,
                        ...d,
                        children: l,
                    });
                },
                i = (0, o.forwardRef)((e, t) => (0, a.jsx)(l, { forwardRef: t, ...e }));
        },
        18183: (e, t, n) => {
            n.d(t, { O: () => s });
            var r = n(18755),
                o = n(53548),
                a = n(77710),
                s = ({ open: e, onOpenChange: t }) => {
                    let [n, s] = (0, o.useState)(!0),
                        l = (0, r.c)((e, n, r) => {
                            (s(
                                !(
                                    !e &&
                                    'outside-press' === r &&
                                    n instanceof MouseEvent &&
                                    (!('pointerType' in n) || 'mouse' === n.pointerType) &&
                                    !(0, a.YF)(n) &&
                                    !('u' > typeof PointerEvent && n instanceof PointerEvent && (0, a.Pg)(n))
                                ),
                            ),
                                t?.(e, n, r));
                        });
                    return (
                        (0, o.useEffect)(() => {
                            e && s(!0);
                        }, [e]),
                        { onOpenChange: l, returnFocus: n }
                    );
                };
        },
        20498: (e, t) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var n in t) Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
                })(t, {
                    DecodeError: function () {
                        return m;
                    },
                    MiddlewareNotFoundError: function () {
                        return g;
                    },
                    MissingStaticPage: function () {
                        return b;
                    },
                    NormalizeError: function () {
                        return _;
                    },
                    PageNotFoundError: function () {
                        return h;
                    },
                    SP: function () {
                        return f;
                    },
                    ST: function () {
                        return p;
                    },
                    WEB_VITALS: function () {
                        return n;
                    },
                    execOnce: function () {
                        return r;
                    },
                    getDisplayName: function () {
                        return i;
                    },
                    getLocationOrigin: function () {
                        return s;
                    },
                    getURL: function () {
                        return l;
                    },
                    isAbsoluteUrl: function () {
                        return a;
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
                        return v;
                    },
                }));
            let n = ['CLS', 'FCP', 'FID', 'INP', 'LCP', 'TTFB'];
            function r(e) {
                let t,
                    n = !1;
                return function () {
                    for (var r = arguments.length, o = Array(r), a = 0; a < r; a++) o[a] = arguments[a];
                    return (n || ((n = !0), (t = e(...o))), t);
                };
            }
            let o = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
                a = (e) => o.test(e);
            function s() {
                let { protocol: e, hostname: t, port: n } = window.location;
                return e + '//' + t + (n ? ':' + n : '');
            }
            function l() {
                let { href: e } = window.location,
                    t = s();
                return e.substring(t.length);
            }
            function i(e) {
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
                        Error('"' + i(e) + '.getInitialProps()" should resolve to an object. But found "' + r + '" instead.'),
                        '__NEXT_ERROR_CODE',
                        { value: 'E394', enumerable: !1, configurable: !0 },
                    );
                return r;
            }
            let f = 'undefined' != typeof performance,
                p = f && ['mark', 'measure', 'getEntriesByName'].every((e) => 'function' == typeof performance[e]);
            class m extends Error {}
            class _ extends Error {}
            class h extends Error {
                constructor(e) {
                    (super(), (this.code = 'ENOENT'), (this.name = 'PageNotFoundError'), (this.message = 'Cannot find module for page: ' + e));
                }
            }
            class b extends Error {
                constructor(e, t) {
                    (super(), (this.message = 'Failed to load static file for page: ' + e + ' ' + t));
                }
            }
            class g extends Error {
                constructor() {
                    (super(), (this.code = 'ENOENT'), (this.message = 'Cannot find the middleware module'));
                }
            }
            function v(e) {
                return JSON.stringify({ message: e.message, stack: e.stack });
            }
        },
        23299: (e, t, n) => {
            n.d(t, { n: () => w, r: () => b, t: () => j });
            var r = n(12540),
                o = n(5298),
                a = n(10997),
                s = n(25005),
                l = n(57804),
                i = n(18183),
                c = n(53548),
                u = n(88800),
                d = n(87819),
                f = n(12485),
                p = n(85364),
                m = { overlay: '_overlay_132ed_1' },
                _ = { root: '_root_13odj_1' },
                h = { root: '_root_h8q8s_1' },
                b = (0, c.createContext)({ getItemProps: () => ({}), activeIndex: null, setActiveIndex: () => {}, isOpen: !1 }),
                g = { top: '', left: 'rotate(-90deg)', bottom: 'rotate(180deg)', right: 'rotate(90deg)' },
                v = ({
                    forwardRef: e,
                    className: t,
                    context: n,
                    width: o = 14,
                    height: l = 7,
                    tipRadius: i = 0,
                    customClipPath: c,
                    staticOffset: d,
                    style: f,
                    isEnabled: p,
                    ...m
                }) => {
                    let {
                            placement: h,
                            elements: { floating: b },
                            middlewareData: { arrow: v },
                        } = n,
                        { state: x, toggleTrue: y } = (0, s.e)(!1);
                    if (
                        ((0, a.o)(() => {
                            b && 'rtl' === getComputedStyle(b).direction && y();
                        }, [b, y]),
                        !b || !p)
                    )
                        return null;
                    let w = (o / 2) * (-(i / 8) + 1),
                        C = ((l / 2) * i) / 4,
                        [j, k] = h.split('-'),
                        I = d && 'end' === k ? 'right' : 'left';
                    d && x && (I = 'end' === k ? 'left' : 'right');
                    let N = v?.x ? d || v.x : '',
                        E = v?.y ? d || v.y : '',
                        P = g[j],
                        R = c || `"M0,0 H${o} L${o - w},${l - C} Q${o / 2},${l} ${w},${l - C} Z"`,
                        { transform: S, ...M } = f ?? {},
                        O = {
                            [I]: N,
                            [d && 'end' === k ? 'bottom' : 'top']: E,
                            [j]: '100%',
                            transform: `${P}${S ?? ''}`,
                            '--arrow-width': `${o}px`,
                            '--arrow-clip-path': R,
                            ...M,
                        };
                    return (0, u.jsx)('div', { ...m, className: (0, r.t)(_.root, t), ref: e, style: O });
                },
                x = (0, c.forwardRef)((e, t) => (0, u.jsx)(v, { forwardRef: t, ...e })),
                y = 150,
                w = ({
                    children: e,
                    offsetOptions: t,
                    strategy: n,
                    placement: a,
                    isMobile: s,
                    visuallyHiddenDismiss: _,
                    positionElement: h,
                    transform: g,
                    initialOpen: v = !1,
                    open: w,
                    onOpenChange: C,
                    disableFloatingStyles: j = !1,
                    overlayClassName: k,
                    style: I,
                    returnFocus: N,
                    isNested: E = !1,
                    onShow: P,
                    customRoleProps: R,
                    portalNode: S,
                    isEnabled: M = !0,
                    arrowProps: O,
                    lockScroll: F = !0,
                    popoverContentRef: A,
                    transitionDuration: T = y,
                }) => {
                    let [L, U] = e,
                        [D, z] = (0, c.useState)(v),
                        [B, H] = (0, c.useState)(null),
                        $ = (0, c.useRef)([]),
                        V = (0, c.useRef)([]),
                        K = (0, d.fI)(),
                        X = (0, d.R1)(),
                        q = (0, d.rm)(),
                        W = (0, d.cq)(),
                        Y = (0, c.useRef)(null),
                        Q = C || z,
                        Z = void 0 === w ? D : w,
                        { onOpenChange: G, returnFocus: J } = (0, i.O)({ open: Z, onOpenChange: Q }),
                        ee = (0, c.useCallback)(() => {
                            Q(!1);
                        }, [Q]),
                        {
                            refs: et,
                            floatingStyles: en,
                            context: er,
                        } = (0, d.we)({
                            nodeId: K,
                            open: Z,
                            onOpenChange: G,
                            placement: a,
                            middleware: [
                                (0, f.cY)(t),
                                (0, f.UU)({ crossAxis: a?.includes('end') }),
                                (0, f.BN)({ padding: 5 }),
                                ...(O?.isEnabled ? [(0, f.UE)({ element: Y })] : []),
                            ],
                            whileElementsMounted: p.ll,
                            strategy: n,
                            transform: g,
                        }),
                        eo = (0, c.useId)(),
                        ea = (0, c.useId)(),
                        es = (0, d.C1)(er, { listRef: $, activeIndex: B, nested: E, onNavigate: H }),
                        el = (0, d.lY)(er, { listRef: V, onMatch: D ? H : void 0, activeIndex: B });
                    ((0, c.useEffect)(() => {
                        if (!W) return;
                        let e = (e) => {
                            e.nodeId !== K && e.parentId === X && z(!1);
                        };
                        return (
                            W.events.on('click', ee),
                            W.events.on('menuopen', e),
                            () => {
                                (W.events.off('click', ee), W.events.off('menuopen', e));
                            }
                        );
                    }, [W, K, X, ee]),
                        (0, c.useEffect)(() => {
                            D && P?.();
                        }, [P, D]),
                        (0, c.useEffect)(() => {
                            D && W && W.events.emit('menuopen', { parentId: X, nodeId: K });
                        }, [W, D, K, X]),
                        (0, c.useLayoutEffect)(() => {
                            h && et.setPositionReference(h);
                        }, [et, h]));
                    let { handlers: ei } = (0, l.x)({ ref: et.floating, onClose: ee, placement: a, disableSwipe: !s, swipeableProps: { preventScrollOnSwipe: !0 } }),
                        ec = A ? [et.setFloating, A] : [et.setFloating, ei?.ref],
                        eu = (0, d.SV)(ec),
                        ed = (0, d.It)(er, R),
                        ef = (0, d.s9)(er, { referencePress: !0 }),
                        ep = (0, d.kp)(er, { enabled: M, toggle: !E, ignoreMouse: E }),
                        em = (0, d.Mk)(er, { enabled: E && M, handleClose: (0, d.iB)({ blockPointerEvents: !0 }) }),
                        e_ = (0, c.useCallback)((e) => {
                            e.stopPropagation();
                        }, []),
                        { getReferenceProps: eh, getFloatingProps: eb, getItemProps: eg } = (0, d.bv)([ed, ef, ep, em, es, el]),
                        [ev, ex] = (() => {
                            switch (a) {
                                case 'bottom':
                                default:
                                    return ['translate(0, 10%)', 'translate(0, 0)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        ey = !s && !j && !1 !== g && I?.transform === void 0,
                        { isMounted: ew, styles: eC } = (0, d.DL)(er, {
                            initial: { opacity: 0, ...(!ey && { transform: ev }) },
                            open: { opacity: 1, ...(!ey && { transform: ex }) },
                            duration: T,
                        }),
                        ej = (0, d.SV)([et.setReference, q.ref]),
                        ek = L && (0, c.cloneElement)(L, { ref: ej, ...eh({ onClick: L.props?.onClick }), key: eo }),
                        eI = (0, c.useMemo)(
                            () => (s ? { ...(j ? {} : en), ...I, bottom: 0, left: 0, right: 0, top: 'auto', transform: 'none' } : { ...(j ? {} : en), ...I }),
                            [s, j, en, I],
                        ),
                        eN = (0, c.useMemo)(() => {
                            if (O?.isEnabled) return (0, u.jsx)(x, { ref: Y, context: er, ...O });
                        }, [O, er]),
                        eE = eb(),
                        eP = !E && ('dialog' === eE.role || 'alertdialog' === eE.role),
                        eR = {
                            ref: eu,
                            style: { ...eC, ...eI },
                            ...eE,
                            ...(eP && { 'aria-modal': !0 }),
                            onMouseDown: A ? void 0 : ei?.onMouseDown,
                            arrow: eN,
                            children: (0, c.cloneElement)(U.props.children, { onClose: ee, key: ea }),
                        },
                        eS = (0, c.cloneElement)(U, eR),
                        eM = (0, c.useMemo)(() => ({ activeIndex: B, setActiveIndex: H, getItemProps: eg, isOpen: D }), [B, eg, D]),
                        eO = E ? -1 : 0;
                    return (0, u.jsxs)(b.Provider, {
                        value: eM,
                        children: [
                            ek,
                            (0, u.jsx)(d.ph, {
                                elementsRef: $,
                                children:
                                    ew &&
                                    (0, u.jsxs)(d.XF, {
                                        root: S,
                                        children: [
                                            (0, u.jsx)(d.zR, { className: (0, r.t)(m.overlay, k), onClick: e_ }),
                                            (0, u.jsx)(d.s3, {
                                                context: er,
                                                modal: !E,
                                                returnFocus: N ?? (E || J),
                                                initialFocus: eO,
                                                visuallyHiddenDismiss: _,
                                                children: (0, u.jsx)(o.t, { enabled: F && D, children: eS }),
                                            }),
                                        ],
                                    }),
                            }),
                        ],
                    });
                },
                C = ({ className: e, children: t, forwardRef: n, arrow: o, ...a }) =>
                    (0, u.jsxs)('div', { className: (0, r.t)(h.root, e), ref: n, ...a, children: [t, (0, c.isValidElement)(o) && o] }),
                j = (0, c.forwardRef)((e, t) => (0, u.jsx)(C, { forwardRef: t, ...e }));
        },
        25005: (e, t, n) => {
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
        36155: (e, t) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'errorOnce', {
                    enumerable: !0,
                    get: function () {
                        return n;
                    },
                }));
            let n = (e) => {};
        },
        42551: (e, t, n) => {
            n.d(t, { W1: () => R, Dr: () => k });
            var r = n(12540),
                o = n(5298),
                a = n(31006),
                s = n(18755),
                l = n(53548),
                i = n(18183),
                c = n(19696),
                u = n(23299),
                d = n(88800),
                f = n(87819),
                p = n(12485),
                m = n(85364),
                _ = {
                    menu: '_menu_bipjx_1',
                    menu_mobile: '_menu_mobile_bipjx_15',
                    content: '_content_bipjx_72',
                    overlay: '_overlay_bipjx_78',
                    popoverContentMobile: '_popoverContentMobile_bipjx_82',
                },
                h = { button: '_button_180hn_1', icon: '_icon_180hn_11' },
                b = {
                    icon: '_icon_1t42m_2',
                    subMenuArrow: '_subMenuArrow_1t42m_6',
                    subMenuArrow_disabled: '_subMenuArrow_disabled_1t42m_16',
                    menuItem: '_menuItem_1t42m_20',
                    rootMenu: '_rootMenu_1t42m_74',
                    rootMenu_onlyIcon: '_rootMenu_onlyIcon_1t42m_78',
                },
                g = { root: '_root_1u7v1_1' },
                v = (0, l.createContext)({ getItemProps: () => ({}), activeIndex: null, setActiveIndex: () => {}, setHasFocusInside: () => {}, isOpen: !1 }),
                x = (e) => {
                    let { onClick: t, title: n } = e,
                        r = (0, l.useRef)(null);
                    return (
                        (0, l.useEffect)(() => {
                            r.current && r.current.focus();
                        }, []),
                        (0, d.jsx)(a.t, {
                            variant: 'text',
                            color: 'secondary',
                            isBlock: !0,
                            onClick: t,
                            icon: (0, d.jsx)(c.t, { variant: 'arrowLeft', size: 'xxs', className: h.icon }),
                            withHover: !1,
                            className: h.button,
                            iconClassName: h.icon,
                            ref: r,
                            children: n,
                        })
                    );
                },
                y = (0, l.createContext)({ header: [], body: [], moveForward: () => {}, moveBackward: () => {}, onClose: () => {}, reset: () => {} }),
                w = (e) => {
                    let { onClose: t, children: n } = e,
                        [r, o] = (0, l.useState)([]),
                        [a, s] = (0, l.useState)([]),
                        i = (0, l.useCallback)((e, t) => {
                            (o((t) => [...t, e]), s((e) => [...e, t]));
                        }, []),
                        c = (0, l.useCallback)(() => {
                            (o((e) => e.slice(0, -1)), s((e) => e.slice(0, -1)));
                        }, []),
                        u = (0, l.useCallback)(() => {
                            (o([]), s([]));
                        }, []),
                        f = (0, l.useMemo)(() => ({ header: r.at(-1), body: a.at(-1), moveForward: i, moveBackward: c, onClose: t, reset: u }), [a, r, c, i, t, u]);
                    return (0, d.jsx)(y.Provider, { value: f, children: n });
                },
                C = () => (0, d.jsx)('div', { className: g.root }),
                j = (e) => {
                    let {
                            label: t,
                            disabled: n,
                            icon: o,
                            children: s,
                            role: i = 'menuitem',
                            forwardRef: c,
                            isSubMenu: p,
                            isBlock: m,
                            className: _,
                            autoFocus: h,
                            tabIndex: g,
                            ...x
                        } = e,
                        y = (0, l.useId)(),
                        w = null,
                        C = (0, l.useContext)(u.r),
                        j = (0, l.useContext)(v),
                        k = j.isOpen ? j : C,
                        I = (0, f.rm)({ label: n ? null : t }),
                        N = (0, f.cq)(),
                        E = I.index === k.activeIndex;
                    if (o) {
                        let e = o.props && 'object' == typeof o.props ? o.props : {},
                            t = 'className' in e && 'string' == typeof e.className ? e.className : '';
                        w = (0, l.cloneElement)(o, { className: (0, r.t)(t, b.icon, { [b.icon_disabled]: n }), key: y });
                    }
                    return (0, d.jsxs)(a.t, {
                        ...x,
                        autoFocus: h,
                        ref: (0, f.SV)([I.ref, c]),
                        type: 'button',
                        role: i,
                        variant: 'text',
                        className: (0, r.t)(b.menuItem, _),
                        tabIndex: null != g ? g : E ? 0 : -1,
                        disabled: n,
                        icon: w,
                        withRipple: !1,
                        'aria-label': t,
                        isBlock: m,
                        ...k.getItemProps({
                            onClick(e) {
                                var t;
                                (null == (t = x.onClick) || t.call(x, e), p || null == N || N.events.emit('click'));
                            },
                            onFocus(e) {
                                var t, n;
                                (null == (t = x.onFocus) || t.call(x, e), 'setHasFocusInside' in k && (null == (n = k.setHasFocusInside) || n.call(k, !0)));
                            },
                        }),
                        children: [t, s],
                    });
                },
                k = (0, l.forwardRef)((e, t) => {
                    let { ...n } = e;
                    return (0, d.jsx)(j, { forwardRef: t, ...n });
                }),
                I = (e) => {
                    let {
                            className: t,
                            children: n,
                            onShow: o,
                            offsetOptions: a = 10,
                            open: i,
                            onOpenChange: c,
                            menuRole: p = 'menu',
                            placement: m = 'bottom',
                            isMobile: h,
                            reference: b,
                            containerDataTestId: g,
                            header: v,
                            footer: x,
                            listClassName: w,
                            menuClassName: j,
                            lockScroll: k,
                            wrapperClassName: I,
                            returnFocus: N,
                            ...E
                        } = e,
                        P = (0, f.fI)(),
                        R = null !== (0, f.R1)(),
                        { header: S, body: M, reset: O } = (0, l.useContext)(y),
                        F = (0, l.useMemo)(() => (0, d.jsxs)(d.Fragment, { children: [(0, d.jsx)(C, {}), v, S] }), [S, v]),
                        A = (h && M) || n,
                        T = b.props && 'object' == typeof b.props ? b.props : {},
                        L = (0, l.cloneElement)(b, {
                            onClick: (e) => {
                                (O(), 'onClick' in T && 'function' == typeof T.onClick && T.onClick(e));
                            },
                        }),
                        U = (0, s.c)((e) => {
                            e.stopPropagation();
                        }),
                        D = (0, s.c)((e) => {
                            e.stopPropagation();
                        });
                    return (0, d.jsx)(f.$c, {
                        id: P,
                        children: (0, d.jsx)('div', {
                            className: I,
                            onClick: D,
                            children: (0, d.jsxs)(u.n, {
                                placement: R ? 'right-start' : m,
                                open: i,
                                onOpenChange: c,
                                isNested: R,
                                offsetOptions: a,
                                onShow: o,
                                returnFocus: null != N ? N : !R,
                                isMobile: !0,
                                lockScroll: k,
                                ...E,
                                children: [
                                    L,
                                    (0, d.jsx)(u.t, {
                                        onClick: U,
                                        className: (0, r.t)(t, { [_.popoverContentMobile]: h }),
                                        children: (0, d.jsxs)('div', {
                                            className: (0, r.t)(_.menu, _.menu_mobile, j),
                                            'data-test-id': g,
                                            children: [F, (0, d.jsx)('div', { className: w, role: p, children: A }), x],
                                        }),
                                    }),
                                ],
                            }),
                        }),
                    });
                },
                N = (e) => {
                    let t = (0, f.R1)(),
                        { moveForward: n, moveBackward: o } = (0, l.useContext)(y),
                        {
                            children: s,
                            onShow: i,
                            label: u,
                            forwardRef: p,
                            className: m,
                            icon: _,
                            size: h = 'xs',
                            radius: g = 'round',
                            withRipple: v = !1,
                            variant: C,
                            ariaLabel: j,
                            disabled: N,
                            open: E,
                            'data-test-id': P,
                        } = e,
                        R = null !== t,
                        S = (0, l.useMemo)(
                            () =>
                                R
                                    ? (0, d.jsx)(k, {
                                          icon: _,
                                          size: h,
                                          isSubMenu: !0,
                                          disabled: N,
                                          'data-test-id': P,
                                          children: (0, d.jsxs)(d.Fragment, {
                                              children: [
                                                  u,
                                                  R &&
                                                      (0, d.jsx)(c.t, {
                                                          'aria-hidden': !0,
                                                          size: 'xxs',
                                                          variant: 'menuArrow',
                                                          className: (0, r.t)(b.subMenuArrow, { [b.subMenuArrow_disabled]: N }),
                                                      }),
                                              ],
                                          }),
                                      })
                                    : (0, d.jsx)('div', {
                                          ref: p,
                                          children: (0, d.jsx)(a.t, {
                                              'data-open': E ? '' : void 0,
                                              className: (0, r.t)({ [b.menuItem]: R, [b.rootMenu]: !R, [b.rootMenu_onlyIcon]: !R && 'text' === C }, m),
                                              icon: _,
                                              size: h,
                                              radius: g,
                                              withRipple: v,
                                              iconClassName: b.rootIcon,
                                              variant: C,
                                              'aria-label': j,
                                              disabled: N,
                                              'data-test-id': P,
                                              children: u,
                                          }),
                                      }),
                            [R, u, N, C, j, m, p, _, E, g, h, v, P],
                        ),
                        M = (0, l.useCallback)(() => {
                            (null == i || i(), n((0, d.jsx)(x, { title: u, onClick: o }), s));
                        }, [i, n, u, o, s]);
                    return null === t
                        ? (0, d.jsx)(f.P6, { children: (0, d.jsx)(w, { children: (0, d.jsx)(I, { ...e, reference: S }) }) })
                        : (0, l.cloneElement)(S, { onClick: M });
                },
                E = (e) => {
                    let {
                            className: t,
                            listClassName: n,
                            children: u,
                            label: h,
                            icon: g,
                            shouldOpenOnHover: x = !1,
                            size: y = 'xs',
                            radius: w = 'round',
                            disabled: C,
                            variant: j,
                            onShow: k,
                            nestedOffsetOptions: I = 3,
                            offsetOptions: N = 10,
                            shiftPadding: E,
                            ariaLabel: P,
                            open: R,
                            onOpenChange: S,
                            withRipple: M = !1,
                            menuRole: O = 'menu',
                            placement: F = 'bottom',
                            forwardRef: A,
                            containerDataTestId: T,
                            wrapperClassName: L,
                            menuClassName: U,
                            footer: D,
                            disableFloatingStyles: z = !1,
                            transform: B,
                            portalNode: H,
                            transition: $,
                            lockScroll: V,
                            hoverSettings: K,
                            dismissSettings: X = { bubbles: !0 },
                            submenuProps: q,
                            returnFocus: W,
                            ...Y
                        } = e,
                        [Q, Z] = (0, l.useState)(!1),
                        G = null != R ? R : Q,
                        J = null != S ? S : Z,
                        [ee, et] = (0, l.useState)(!1),
                        [en, er] = (0, l.useState)(null),
                        eo = (0, l.useRef)([]),
                        ea = (0, l.useRef)([]),
                        es = (0, l.useContext)(v),
                        el = (0, f.cq)(),
                        ei = (0, f.fI)(),
                        ec = (0, f.R1)(),
                        eu = (0, f.rm)(),
                        ed = null !== ec,
                        { onOpenChange: ef, returnFocus: ep } = (0, i.O)({ open: G, onOpenChange: J });
                    (({ isEnabled: e, onEscape: t }) => {
                        let n = (0, s.c)(t);
                        (0, l.useEffect)(() => {
                            if (!e) return;
                            let t = new AbortController();
                            return (
                                document.addEventListener(
                                    'keydown',
                                    (e) => {
                                        'Escape' === e.key && (e.preventDefault(), e.stopPropagation(), n());
                                    },
                                    { capture: !0, signal: t.signal },
                                ),
                                () => {
                                    t.abort();
                                }
                            );
                        }, [e, n]);
                    })({ isEnabled: G && !ed, onEscape: () => J(!1) });
                    let {
                            floatingStyles: em,
                            refs: e_,
                            context: eh,
                        } = (0, f.we)({
                            nodeId: ei,
                            open: G,
                            onOpenChange: ef,
                            placement: ed ? 'right-start' : F,
                            middleware: [
                                (0, p.cY)(ed ? I : N),
                                (0, p.UU)({ fallbackAxisSideDirection: 'start', crossAxis: !1 }),
                                (0, p.BN)({ padding: E }),
                                (0, p.Ej)({
                                    apply(e) {
                                        let { availableHeight: t, elements: n } = e;
                                        Object.assign(n.floating.style, { maxHeight: ''.concat(t, 'px') });
                                    },
                                }),
                            ],
                            whileElementsMounted: m.ll,
                            transform: B,
                        }),
                        { isMounted: eb, styles: eg } = (0, f.DL)(eh, $),
                        ev = (0, f.Mk)(eh, { enabled: (ed || x) && !C, delay: { open: 75 }, handleClose: (0, f.iB)({ blockPointerEvents: !0 }), ...K }),
                        ex = (0, f.kp)(eh, { enabled: !C, event: 'mousedown', keyboardHandlers: !0, toggle: !ed, ignoreMouse: ed }),
                        ey = (0, f.It)(eh, { role: O }),
                        ew = (0, f.s9)(eh, X),
                        eC = (0, f.C1)(eh, { listRef: eo, activeIndex: en, nested: ed, onNavigate: er }),
                        ej = (0, f.lY)(eh, { listRef: ea, onMatch: G ? er : void 0, activeIndex: en }),
                        { getReferenceProps: ek, getFloatingProps: eI, getItemProps: eN } = (0, f.bv)([ev, ex, ey, ew, eC, ej]);
                    ((0, l.useEffect)(() => {
                        if (el)
                            return (
                                el.events.on('click', e),
                                el.events.on('menuopen', t),
                                () => {
                                    (el.events.off('click', e), el.events.off('menuopen', t));
                                }
                            );
                        function e() {
                            J(!1);
                        }
                        function t(e) {
                            e.nodeId !== ei && e.parentId === ec && J(!1);
                        }
                    }, [el, ei, ec, J]),
                        (0, l.useEffect)(() => {
                            G && el && el.events.emit('menuopen', { parentId: ec, nodeId: ei });
                        }, [el, G, ei, ec]),
                        (0, l.useEffect)(() => {
                            G && (null == k || k());
                        }, [k, G]));
                    let eE = (0, l.useCallback)((e) => {
                            e.stopPropagation();
                        }, []),
                        eP = (0, l.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return (0, d.jsx)(f.$c, {
                        id: ei,
                        children: (0, d.jsxs)('div', {
                            className: L,
                            onClick: eP,
                            children: [
                                (0, d.jsxs)(a.t, {
                                    ...Y,
                                    ref: (0, f.SV)([e_.setReference, eu.ref, A]),
                                    tabIndex: ed ? (es.activeIndex === eu.index ? 0 : -1) : void 0,
                                    role: ed ? 'menuitem' : void 0,
                                    'data-open': G ? '' : void 0,
                                    'data-nested': ed ? '' : void 0,
                                    'data-focus-inside': ee ? '' : void 0,
                                    className: (0, r.t)({ [b.menuItem]: ed, [b.rootMenu]: !ed, [b.rootMenu_onlyIcon]: !ed && 'text' === j }, t),
                                    icon: g,
                                    size: y,
                                    radius: w,
                                    withRipple: !ed && M,
                                    iconClassName: ed ? b.icon : b.rootIcon,
                                    variant: ed ? void 0 : j,
                                    'aria-label': ed ? void 0 : P,
                                    disabled: C,
                                    ...ek(
                                        es.getItemProps({
                                            ...Y,
                                            onFocus(e) {
                                                var t;
                                                (null == (t = Y.onFocus) || t.call(Y, e), et(!1), es.setHasFocusInside(!0));
                                            },
                                        }),
                                    ),
                                    children: [
                                        h,
                                        ed &&
                                            (0, d.jsx)(c.t, {
                                                'aria-hidden': !0,
                                                size: 'xxs',
                                                variant: 'arrowRight',
                                                className: (0, r.t)(b.subMenuArrow, { [b.subMenuArrow_disabled]: C }),
                                            }),
                                    ],
                                }),
                                (0, d.jsx)(v.Provider, {
                                    value: { activeIndex: en, setActiveIndex: er, getItemProps: eN, setHasFocusInside: et, isOpen: G },
                                    children: (0, d.jsx)(f.ph, {
                                        elementsRef: eo,
                                        labelsRef: ea,
                                        children:
                                            eb &&
                                            (0, d.jsx)(f.XF, {
                                                root: H,
                                                children: (0, d.jsx)(f.zR, {
                                                    className: _.overlay,
                                                    onClick: eE,
                                                    children: (0, d.jsx)(f.s3, {
                                                        context: eh,
                                                        modal: !1,
                                                        initialFocus: ed ? -1 : 0,
                                                        returnFocus: null != W ? W : !ed && ep,
                                                        children: (0, d.jsx)(o.t, {
                                                            enabled: V && G,
                                                            children: (0, d.jsx)('div', {
                                                                ref: e_.setFloating,
                                                                className: (0, r.t)(_.menu, U),
                                                                style: { ...(z ? void 0 : em), ...eg },
                                                                ...eI(),
                                                                ...q,
                                                                children: (0, d.jsxs)('div', { className: (0, r.t)(_.content, n), 'data-test-id': T, children: [u, D] }),
                                                            }),
                                                        }),
                                                    }),
                                                }),
                                            }),
                                    }),
                                }),
                            ],
                        }),
                    });
                },
                P = (e) => (null === (0, f.R1)() ? (0, d.jsx)(f.P6, { children: (0, d.jsx)(E, { ...e }) }) : (0, d.jsx)(E, { ...e })),
                R = (0, l.forwardRef)((e, t) => {
                    let { isMobile: n, lockScroll: r = !0, ...o } = e;
                    return n ? (0, d.jsx)(N, { forwardRef: t, ...o, isMobile: n, lockScroll: r }) : (0, d.jsx)(P, { forwardRef: t, ...o, lockScroll: r });
                });
        },
        56804: (e, t) => {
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
            function a(e) {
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
                        return a;
                    },
                    searchParamsToUrlQuery: function () {
                        return n;
                    },
                    urlQueryToSearchParams: function () {
                        return o;
                    },
                }));
        },
        57804: (e, t, n) => {
            n.d(t, { x: () => a });
            var r = n(20329),
                o = n(53548),
                a = ({ ref: e, swipeableProps: t = {}, onClose: n, disableSwipe: a, placement: s, threshold: l }) => {
                    let i = (0, o.useMemo)(() => {
                        switch (s) {
                            case 'top':
                            case 'top-end':
                            case 'top-start':
                                return r.t.TOP;
                            case 'right':
                            case 'right-end':
                            case 'right-start':
                                return r.t.RIGHT;
                            case 'left':
                            case 'left-end':
                            case 'left-start':
                                return r.t.LEFT;
                            default:
                                return r.t.BOTTOM;
                        }
                    }, [s]);
                    return (0, r.n)({ ref: e, swipeableProps: t, onClose: n, disableSwipe: a, placement: i, threshold: l });
                };
        },
        74402: (e, t, n) => {
            n.d(t, { A: () => f, _: () => m });
            var r = n(12540),
                o = n(18755),
                a = n(70767),
                s = n(19696),
                l = n(53548),
                i = n(98742),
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
                    let { forwardRef: t, className: n, iconVariant: o = 'note', iconSize: a = 'xl', ...l } = e;
                    return (0, c.jsx)('div', {
                        className: (0, r.t)(u.fallback, n),
                        ref: t,
                        ...l,
                        children: (0, c.jsx)(s.t, { variant: o, size: a, className: u.fallbackIcon }),
                    });
                },
                f = (0, l.forwardRef)((e, t) => (0, c.jsx)(d, { forwardRef: t, ...e })),
                p = (e) => {
                    let {
                            forwardRef: t,
                            className: n,
                            size: s = i.i7,
                            withAvatarReplace: d,
                            fit: p,
                            fallbackSrc: m,
                            fallbackIconVariant: _,
                            withAspectRatio: h = !1,
                            withFallback: b = !0,
                            withLoadingIndicator: g,
                            fallbackIconSize: v,
                            alt: x = '',
                            src: y,
                            srcSet: w,
                            withSrcSet: C = !0,
                            createUrlReplacer: j = i.lU,
                            loading: k = 'eager',
                            onLoadBySrc: I,
                            onError: N,
                            ...E
                        } = e,
                        P = (0, a.y)(t, null),
                        [R, S] = (function (e) {
                            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                                [n, r] = (0, l.useState)(t),
                                a = (0, o.c)(() => {
                                    r(!1);
                                });
                            return (
                                (0, l.useLayoutEffect)(() => {
                                    var t;
                                    (null == (t = e.current) ? void 0 : t.complete) && r(!1);
                                }, [e, r]),
                                [n, a]
                            );
                        })(P, g),
                        [M, O] = (0, l.useState)(!1),
                        [F, A] = (0, l.useState)(),
                        T = !y || !!F,
                        L = T ? m : y,
                        U = L,
                        D = w;
                    if (T) D = void 0;
                    else if (y.startsWith('blob:')) D = ''.concat(y, ', ').concat(y, ' 2x');
                    else if (d) {
                        let e = 'orig' === s ? s : 2 * s;
                        ((U = j(y, s, h)), (D = ''.concat(U, ', ').concat(j(y, e, h), ' 2x')));
                    }
                    C || (D = void 0);
                    let z = (0, o.c)(() => {
                        (null == I || I(L), S());
                    });
                    ((0, l.useEffect)(() => {
                        P.current && M && U && (P.current.src = U);
                    }, [L, M, U, P]),
                        (0, l.useEffect)(() => {
                            O(!0);
                        }, []),
                        (0, l.useEffect)(() => {
                            A(void 0);
                        }, [y, m]));
                    let B = (0, o.c)((e) => {
                        ((m || !N) && A(T ? 'fallback' : 'primary'), null == N || N(e));
                    });
                    return L && 'fallback' !== F
                        ? (0, c.jsx)('img', {
                              ref: P,
                              className: (0, r.t)(u.root, u['root_fit_'.concat(p)], { [u.loading]: R, [u.root_withContainPaint]: g }, n),
                              'data-fallback': T || void 0,
                              src: U,
                              srcSet: D,
                              onError: B,
                              onLoad: z,
                              alt: x,
                              loading: k,
                              ...E,
                          })
                        : b
                          ? (0, c.jsx)(f, { className: n, iconSize: v, iconVariant: _, ref: P })
                          : null;
                },
                m = (0, l.forwardRef)((e, t) => (0, c.jsx)(p, { forwardRef: t, ...e }));
        },
        74428: (e, t, n) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var n in t) Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
                })(t, {
                    formatUrl: function () {
                        return a;
                    },
                    formatWithValidation: function () {
                        return l;
                    },
                    urlObjectKeys: function () {
                        return s;
                    },
                }));
            let r = n(28854)._(n(56804)),
                o = /https?|ftp|gopher|file/;
            function a(e) {
                let { auth: t, hostname: n } = e,
                    a = e.protocol || '',
                    s = e.pathname || '',
                    l = e.hash || '',
                    i = e.query || '',
                    c = !1;
                ((t = t ? encodeURIComponent(t).replace(/%3A/i, ':') + '@' : ''),
                    e.host ? (c = t + e.host) : n && ((c = t + (~n.indexOf(':') ? '[' + n + ']' : n)), e.port && (c += ':' + e.port)),
                    i && 'object' == typeof i && (i = String(r.urlQueryToSearchParams(i))));
                let u = e.search || (i && '?' + i) || '';
                return (
                    a && !a.endsWith(':') && (a += ':'),
                    e.slashes || ((!a || o.test(a)) && !1 !== c) ? ((c = '//' + (c || '')), s && '/' !== s[0] && (s = '/' + s)) : c || (c = ''),
                    l && '#' !== l[0] && (l = '#' + l),
                    u && '?' !== u[0] && (u = '?' + u),
                    '' + a + c + (s = s.replace(/[?#]/g, encodeURIComponent)) + (u = u.replace('#', '%23')) + l
                );
            }
            let s = ['auth', 'hash', 'host', 'hostname', 'href', 'path', 'pathname', 'port', 'protocol', 'query', 'search', 'slashes'];
            function l(e) {
                return a(e);
            }
        },
        87013: (e, t, n) => {
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'isLocalURL', {
                    enumerable: !0,
                    get: function () {
                        return a;
                    },
                }));
            let r = n(20498),
                o = n(42411);
            function a(e) {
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
    },
]);

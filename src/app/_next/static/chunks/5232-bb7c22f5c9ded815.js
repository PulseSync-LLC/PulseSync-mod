'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5232],
    {
        95232: (e, t, n) => {
            n.d(t, { E: () => A, Notification: () => x, X: () => D });
            var o = n(12540),
                s = n(53548),
                a = n(88800),
                i = { root: '_root_1nzpn_1', important: '_important_1nzpn_1', toast: '_toast_1nzpn_23', body: '_body_1nzpn_24' },
                r = (e) => 'number' == typeof e && !isNaN(e),
                l = (e) => ('string' == typeof e || 'function' == typeof e ? e : null),
                c = (e) => (0, s.isValidElement)(e) || 'string' == typeof e || 'function' == typeof e || r(e);
            function u(e) {
                let { enter: t, exit: n, appendPosition: o = !1, collapse: a = !0, collapseDuration: i = 300 } = e;
                return function (e) {
                    let { children: r, position: l, preventExitTransition: c, done: u, nodeRef: d, isIn: p } = e,
                        f = o ? ''.concat(t, '--').concat(l) : t,
                        m = o ? ''.concat(n, '--').concat(l) : n,
                        g = (0, s.useRef)(0);
                    return (
                        (0, s.useLayoutEffect)(() => {
                            let e = d.current,
                                t = f.split(' '),
                                n = (o) => {
                                    o.target === d.current &&
                                        (e.dispatchEvent(new Event('d')),
                                        e.removeEventListener('animationend', n),
                                        e.removeEventListener('animationcancel', n),
                                        0 === g.current && 'animationcancel' !== o.type && e.classList.remove(...t));
                                };
                            (e.classList.add(...t), e.addEventListener('animationend', n), e.addEventListener('animationcancel', n));
                        }, []),
                        (0, s.useEffect)(() => {
                            let e = d.current,
                                t = () => {
                                    (e.removeEventListener('animationend', t),
                                        a
                                            ? (function (e, t, n) {
                                                  void 0 === n && (n = 300);
                                                  let { scrollHeight: o, style: s } = e;
                                                  requestAnimationFrame(() => {
                                                      ((s.minHeight = 'initial'),
                                                          (s.height = o + 'px'),
                                                          (s.transition = 'all '.concat(n, 'ms')),
                                                          requestAnimationFrame(() => {
                                                              ((s.height = '0'), (s.padding = '0'), (s.margin = '0'), setTimeout(t, n));
                                                          }));
                                                  });
                                              })(e, u, i)
                                            : u());
                                };
                            p || (c ? t() : ((g.current = 1), (e.className += ' '.concat(m)), e.addEventListener('animationend', t)));
                        }, [p]),
                        s.createElement(s.Fragment, null, r)
                    );
                };
            }
            function d(e, t) {
                return null == e
                    ? {}
                    : {
                          content: e.content,
                          containerId: e.props.containerId,
                          id: e.props.toastId,
                          theme: e.props.theme,
                          type: e.props.type,
                          data: e.props.data || {},
                          isLoading: e.props.isLoading,
                          icon: e.props.icon,
                          status: t,
                      };
            }
            var p = {
                    list: new Map(),
                    emitQueue: new Map(),
                    on(e, t) {
                        return (this.list.has(e) || this.list.set(e, []), this.list.get(e).push(t), this);
                    },
                    off(e, t) {
                        if (t) {
                            let n = this.list.get(e).filter((e) => e !== t);
                            return (this.list.set(e, n), this);
                        }
                        return (this.list.delete(e), this);
                    },
                    cancelEmit(e) {
                        let t = this.emitQueue.get(e);
                        return (t && (t.forEach(clearTimeout), this.emitQueue.delete(e)), this);
                    },
                    emit(e) {
                        this.list.has(e) &&
                            this.list.get(e).forEach((t) => {
                                let n = setTimeout(() => {
                                    t(...[].slice.call(arguments, 1));
                                }, 0);
                                (this.emitQueue.has(e) || this.emitQueue.set(e, []), this.emitQueue.get(e).push(n));
                            });
                    },
                },
                f = (e) => {
                    let { theme: t, type: n, ...o } = e;
                    return s.createElement('svg', {
                        viewBox: '0 0 24 24',
                        width: '100%',
                        height: '100%',
                        fill: 'colored' === t ? 'currentColor' : 'var(--toastify-icon-color-'.concat(n, ')'),
                        ...o,
                    });
                },
                m = {
                    info: function (e) {
                        return s.createElement(
                            f,
                            { ...e },
                            s.createElement('path', {
                                d: 'M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z',
                            }),
                        );
                    },
                    warning: function (e) {
                        return s.createElement(
                            f,
                            { ...e },
                            s.createElement('path', {
                                d: 'M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z',
                            }),
                        );
                    },
                    success: function (e) {
                        return s.createElement(
                            f,
                            { ...e },
                            s.createElement('path', {
                                d: 'M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z',
                            }),
                        );
                    },
                    error: function (e) {
                        return s.createElement(
                            f,
                            { ...e },
                            s.createElement('path', {
                                d: 'M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z',
                            }),
                        );
                    },
                    spinner: function () {
                        return s.createElement('div', { className: 'Toastify__spinner' });
                    },
                };
            function g(e) {
                return e.targetTouches && e.targetTouches.length >= 1 ? e.targetTouches[0].clientX : e.clientX;
            }
            function y(e) {
                return e.targetTouches && e.targetTouches.length >= 1 ? e.targetTouches[0].clientY : e.clientY;
            }
            function h(e) {
                let { closeToast: t, theme: n, ariaLabel: o = 'close' } = e;
                return s.createElement(
                    'button',
                    {
                        className: 'Toastify__close-button Toastify__close-button--'.concat(n),
                        type: 'button',
                        onClick: (e) => {
                            (e.stopPropagation(), t(e));
                        },
                        'aria-label': o,
                    },
                    s.createElement(
                        'svg',
                        { 'aria-hidden': 'true', viewBox: '0 0 14 16' },
                        s.createElement('path', {
                            fillRule: 'evenodd',
                            d: 'M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z',
                        }),
                    ),
                );
            }
            function v(e) {
                let {
                        delay: t,
                        isRunning: n,
                        closeToast: a,
                        type: i = 'default',
                        hide: r,
                        className: l,
                        style: c,
                        controlledProgress: u,
                        progress: d,
                        rtl: p,
                        isIn: f,
                        theme: m,
                    } = e,
                    g = r || (u && 0 === d),
                    y = { ...c, animationDuration: ''.concat(t, 'ms'), animationPlayState: n ? 'running' : 'paused', opacity: +!g };
                u && (y.transform = 'scaleX('.concat(d, ')'));
                let h = (0, o.t)(
                        'Toastify__progress-bar',
                        u ? 'Toastify__progress-bar--controlled' : 'Toastify__progress-bar--animated',
                        'Toastify__progress-bar-theme--'.concat(m),
                        'Toastify__progress-bar--'.concat(i),
                        { 'Toastify__progress-bar--rtl': p },
                    ),
                    v = 'function' == typeof l ? l({ rtl: p, type: i, defaultClassName: h }) : (0, o.t)(h, l);
                return s.createElement('div', {
                    role: 'progressbar',
                    'aria-hidden': g ? 'true' : 'false',
                    'aria-label': 'notification timer',
                    className: v,
                    style: y,
                    [u && d >= 1 ? 'onTransitionEnd' : 'onAnimationEnd']:
                        u && d < 1
                            ? null
                            : () => {
                                  f && a();
                              },
                });
            }
            var E = (e) => {
                    let {
                            isRunning: t,
                            preventExitTransition: n,
                            toastRef: a,
                            eventHandlers: i,
                        } = (function (e) {
                            let [t, n] = (0, s.useState)(!1),
                                [o, a] = (0, s.useState)(!1),
                                i = (0, s.useRef)(null),
                                r = (0, s.useRef)({
                                    start: 0,
                                    x: 0,
                                    y: 0,
                                    delta: 0,
                                    removalDistance: 0,
                                    canCloseOnClick: !0,
                                    canDrag: !1,
                                    boundingRect: null,
                                    didMove: !1,
                                }).current,
                                l = (0, s.useRef)(e),
                                { autoClose: c, pauseOnHover: u, closeToast: d, onClick: p, closeOnClick: f } = e;
                            function m(t) {
                                if (e.draggable) {
                                    ('touchstart' === t.nativeEvent.type && t.nativeEvent.preventDefault(),
                                        (r.didMove = !1),
                                        document.addEventListener('mousemove', T),
                                        document.addEventListener('mouseup', _),
                                        document.addEventListener('touchmove', T),
                                        document.addEventListener('touchend', _));
                                    let n = i.current;
                                    ((r.canCloseOnClick = !0),
                                        (r.canDrag = !0),
                                        (r.boundingRect = n.getBoundingClientRect()),
                                        (n.style.transition = ''),
                                        (r.x = g(t.nativeEvent)),
                                        (r.y = y(t.nativeEvent)),
                                        'x' === e.draggableDirection
                                            ? ((r.start = r.x), (r.removalDistance = n.offsetWidth * (e.draggablePercent / 100)))
                                            : ((r.start = r.y),
                                              (r.removalDistance = n.offsetHeight * (80 === e.draggablePercent ? 1.5 * e.draggablePercent : e.draggablePercent / 100))));
                                }
                            }
                            function h(t) {
                                if (r.boundingRect) {
                                    let { top: n, bottom: o, left: s, right: a } = r.boundingRect;
                                    'touchend' !== t.nativeEvent.type && e.pauseOnHover && r.x >= s && r.x <= a && r.y >= n && r.y <= o ? E() : v();
                                }
                            }
                            function v() {
                                n(!0);
                            }
                            function E() {
                                n(!1);
                            }
                            function T(n) {
                                let o = i.current;
                                r.canDrag &&
                                    o &&
                                    ((r.didMove = !0),
                                    t && E(),
                                    (r.x = g(n)),
                                    (r.y = y(n)),
                                    (r.delta = 'x' === e.draggableDirection ? r.x - r.start : r.y - r.start),
                                    r.start !== r.x && (r.canCloseOnClick = !1),
                                    (o.style.transform = 'translate'.concat(e.draggableDirection, '(').concat(r.delta, 'px)')),
                                    (o.style.opacity = '' + (1 - Math.abs(r.delta / r.removalDistance))));
                            }
                            function _() {
                                (document.removeEventListener('mousemove', T),
                                    document.removeEventListener('mouseup', _),
                                    document.removeEventListener('touchmove', T),
                                    document.removeEventListener('touchend', _));
                                let t = i.current;
                                if (r.canDrag && r.didMove && t) {
                                    if (((r.canDrag = !1), Math.abs(r.delta) > r.removalDistance)) return (a(!0), void e.closeToast());
                                    ((t.style.transition = 'transform 0.2s, opacity 0.2s'),
                                        (t.style.transform = 'translate'.concat(e.draggableDirection, '(0)')),
                                        (t.style.opacity = '1'));
                                }
                            }
                            ((0, s.useEffect)(() => {
                                l.current = e;
                            }),
                                (0, s.useEffect)(
                                    () => (
                                        i.current && i.current.addEventListener('d', v, { once: !0 }),
                                        'function' == typeof e.onOpen && e.onOpen((0, s.isValidElement)(e.children) && e.children.props),
                                        () => {
                                            let e = l.current;
                                            'function' == typeof e.onClose && e.onClose((0, s.isValidElement)(e.children) && e.children.props);
                                        }
                                    ),
                                    [],
                                ),
                                (0, s.useEffect)(
                                    () => (
                                        e.pauseOnFocusLoss && (document.hasFocus() || E(), window.addEventListener('focus', v), window.addEventListener('blur', E)),
                                        () => {
                                            e.pauseOnFocusLoss && (window.removeEventListener('focus', v), window.removeEventListener('blur', E));
                                        }
                                    ),
                                    [e.pauseOnFocusLoss],
                                ));
                            let C = { onMouseDown: m, onTouchStart: m, onMouseUp: h, onTouchEnd: h };
                            return (
                                c && u && ((C.onMouseEnter = E), (C.onMouseLeave = v)),
                                f &&
                                    (C.onClick = (e) => {
                                        (p && p(e), r.canCloseOnClick && d());
                                    }),
                                { playToast: v, pauseToast: E, isRunning: t, preventExitTransition: o, toastRef: i, eventHandlers: C }
                            );
                        })(e),
                        {
                            closeButton: r,
                            children: l,
                            autoClose: c,
                            onClick: u,
                            type: d,
                            hideProgressBar: p,
                            closeToast: f,
                            transition: m,
                            position: E,
                            className: T,
                            style: _,
                            bodyClassName: C,
                            bodyStyle: b,
                            progressClassName: I,
                            progressStyle: N,
                            updateId: L,
                            role: O,
                            progress: R,
                            rtl: w,
                            toastId: k,
                            deleteToast: M,
                            isIn: x,
                            isLoading: B,
                            iconOut: P,
                            closeOnClick: z,
                            theme: D,
                        } = e,
                        A = (0, o.t)(
                            'Toastify__toast',
                            'Toastify__toast-theme--'.concat(D),
                            'Toastify__toast--'.concat(d),
                            { 'Toastify__toast--rtl': w },
                            { 'Toastify__toast--close-on-click': z },
                        ),
                        F = 'function' == typeof T ? T({ rtl: w, position: E, type: d, defaultClassName: A }) : (0, o.t)(A, T),
                        S = !!R || !c,
                        H = { closeToast: f, type: d, theme: D },
                        q = null;
                    return (
                        !1 === r || (q = 'function' == typeof r ? r(H) : (0, s.isValidElement)(r) ? (0, s.cloneElement)(r, H) : h(H)),
                        s.createElement(
                            m,
                            { isIn: x, done: M, position: E, preventExitTransition: n, nodeRef: a },
                            s.createElement(
                                'div',
                                { id: k, onClick: u, className: F, ...i, style: _, ref: a },
                                s.createElement(
                                    'div',
                                    { ...(x && { role: O }), className: 'function' == typeof C ? C({ type: d }) : (0, o.t)('Toastify__toast-body', C), style: b },
                                    null != P &&
                                        s.createElement('div', { className: (0, o.t)('Toastify__toast-icon', { 'Toastify--animate-icon Toastify__zoom-enter': !B }) }, P),
                                    s.createElement('div', null, l),
                                ),
                                q,
                                s.createElement(v, {
                                    ...(L && !S ? { key: 'pb-'.concat(L) } : {}),
                                    rtl: w,
                                    theme: D,
                                    delay: c,
                                    isRunning: t,
                                    isIn: x,
                                    closeToast: f,
                                    hide: p,
                                    type: d,
                                    style: N,
                                    className: I,
                                    controlledProgress: S,
                                    progress: R || 0,
                                }),
                            ),
                        )
                    );
                },
                T = function (e, t) {
                    return (
                        void 0 === t && (t = !1),
                        { enter: 'Toastify--animate Toastify__'.concat(e, '-enter'), exit: 'Toastify--animate Toastify__'.concat(e, '-exit'), appendPosition: t }
                    );
                },
                _ = u(T('bounce', !0)),
                C = u(T('slide', !0));
            (u(T('zoom')), u(T('flip')));
            var b = (0, s.forwardRef)((e, t) => {
                let {
                        getToastToRender: n,
                        containerRef: a,
                        isToastActive: i,
                    } = (function (e) {
                        let [, t] = (0, s.useReducer)((e) => e + 1, 0),
                            [n, o] = (0, s.useState)([]),
                            a = (0, s.useRef)(null),
                            i = (0, s.useRef)(new Map()).current,
                            u = (e) => -1 !== n.indexOf(e),
                            f = (0, s.useRef)({
                                toastKey: 1,
                                displayedToast: 0,
                                count: 0,
                                queue: [],
                                props: e,
                                containerId: null,
                                isToastActive: u,
                                getToast: (e) => i.get(e),
                            }).current;
                        function g(e) {
                            let { containerId: t } = e,
                                { limit: n } = f.props;
                            !n || (t && f.containerId !== t) || ((f.count -= f.queue.length), (f.queue = []));
                        }
                        function y(e) {
                            o((t) => (null == e ? [] : t.filter((t) => t !== e)));
                            // for PulseSync: BEGIN remove cancelled queued toasts and invoke their close callbacks
                            if (null != e) {
                                const cancelled = f.queue.filter(({ toastProps }) => toastProps.toastId === e);
                                f.queue = f.queue.filter(({ toastProps }) => toastProps.toastId !== e);
                                f.count -= cancelled.length;
                                cancelled.forEach(({ toastProps }) => toastProps.onClose?.());
                            }
                            // for PulseSync: END remove cancelled queued toasts and invoke their close callbacks
                        }
                        function h() {
                            let { toastContent: e, toastProps: t, staleId: n } = f.queue.shift();
                            E(e, t, n);
                        }
                        function v(e, n) {
                            var o, u;
                            let { delay: g, staleId: v, ...T } = n;
                            if (
                                !c(e) ||
                                !a.current ||
                                (f.props.enableMultiContainer && T.containerId !== f.props.containerId) ||
                                (i.has(T.toastId) && null == T.updateId)
                            )
                                return;
                            let { toastId: _, updateId: C, data: b } = T,
                                { props: I } = f,
                                N = () => y(_),
                                L = null == C;
                            L && f.count++;
                            let O = {
                                ...I,
                                style: I.toastStyle,
                                key: f.toastKey++,
                                ...Object.fromEntries(
                                    Object.entries(T).filter((e) => {
                                        let [t, n] = e;
                                        return null != n;
                                    }),
                                ),
                                toastId: _,
                                updateId: C,
                                data: b,
                                closeToast: N,
                                isIn: !1,
                                className: l(T.className || I.toastClassName),
                                bodyClassName: l(T.bodyClassName || I.bodyClassName),
                                progressClassName: l(T.progressClassName || I.progressClassName),
                                autoClose: !T.isLoading && ((o = T.autoClose), (u = I.autoClose), !1 === o || (r(o) && o > 0) ? o : u),
                                deleteToast() {
                                    let e = d(i.get(_), 'removed');
                                    (i.delete(_), p.emit(4, e));
                                    let n = f.queue.length;
                                    if (((f.count = null == _ ? f.count - f.displayedToast : f.count - 1), f.count < 0 && (f.count = 0), n > 0)) {
                                        let e = null == _ ? f.props.limit : 1;
                                        if (1 === n || 1 === e) (f.displayedToast++, h());
                                        else {
                                            let t = e > n ? n : e;
                                            f.displayedToast = t;
                                            for (let e = 0; e < t; e++) h();
                                        }
                                    } else t();
                                },
                            };
                            ((O.iconOut = (function (e) {
                                let { theme: t, type: n, isLoading: o, icon: a } = e,
                                    i = null,
                                    l = { theme: t, type: n };
                                return (
                                    !1 === a ||
                                        ('function' == typeof a
                                            ? (i = a(l))
                                            : (0, s.isValidElement)(a)
                                              ? (i = (0, s.cloneElement)(a, l))
                                              : 'string' == typeof a || r(a)
                                                ? (i = a)
                                                : o
                                                  ? (i = m.spinner())
                                                  : n in m && (i = m[n](l))),
                                    i
                                );
                            })(O)),
                                'function' == typeof T.onOpen && (O.onOpen = T.onOpen),
                                'function' == typeof T.onClose && (O.onClose = T.onClose),
                                (O.closeButton = I.closeButton),
                                !1 === T.closeButton || c(T.closeButton)
                                    ? (O.closeButton = T.closeButton)
                                    : !0 === T.closeButton && (O.closeButton = !c(I.closeButton) || I.closeButton));
                            let R = e;
                            ((0, s.isValidElement)(e) && 'string' != typeof e.type
                                ? (R = (0, s.cloneElement)(e, { closeToast: N, toastProps: O, data: b }))
                                : 'function' == typeof e && (R = e({ closeToast: N, toastProps: O, data: b })),
                                I.limit && I.limit > 0 && f.count > I.limit && L
                                    ? f.queue.push({ toastContent: R, toastProps: O, staleId: v })
                                    : r(g)
                                      ? setTimeout(() => {
                                            E(R, O, v);
                                        }, g)
                                      : E(R, O, v));
                        }
                        function E(e, t, n) {
                            let { toastId: s } = t;
                            n && i.delete(n);
                            let a = { content: e, props: t };
                            (i.set(s, a), o((e) => [...e, s].filter((e) => e !== n)), p.emit(4, d(a, null == a.props.updateId ? 'added' : 'updated')));
                        }
                        return (
                            (0, s.useEffect)(
                                () => (
                                    (f.containerId = e.containerId),
                                    p
                                        .cancelEmit(3)
                                        .on(0, v)
                                        .on(1, (e) => a.current && y(e))
                                        .on(5, g)
                                        .emit(2, f),
                                    () => {
                                        (i.clear(), p.emit(3, f));
                                    }
                                ),
                                [],
                            ),
                            (0, s.useEffect)(() => {
                                ((f.props = e), (f.isToastActive = u), (f.displayedToast = n.length));
                            }),
                            {
                                getToastToRender: function (t) {
                                    let n = new Map(),
                                        o = Array.from(i.values());
                                    return (
                                        e.newestOnTop && o.reverse(),
                                        o.forEach((e) => {
                                            let { position: t } = e.props;
                                            (n.has(t) || n.set(t, []), n.get(t).push(e));
                                        }),
                                        Array.from(n, (e) => t(e[0], e[1]))
                                    );
                                },
                                containerRef: a,
                                isToastActive: u,
                            }
                        );
                    })(e),
                    { className: u, style: f, rtl: g, containerId: y } = e;
                return (
                    (0, s.useEffect)(() => {
                        t && (t.current = a.current);
                    }, []),
                    s.createElement(
                        'div',
                        { ref: a, className: 'Toastify', id: y },
                        n((e, t) => {
                            let n = t.length ? { ...f } : { ...f, pointerEvents: 'none' };
                            return s.createElement(
                                'div',
                                {
                                    className: (function (e) {
                                        let t = (0, o.t)('Toastify__toast-container', 'Toastify__toast-container--'.concat(e), { 'Toastify__toast-container--rtl': g });
                                        return 'function' == typeof u ? u({ position: e, rtl: g, defaultClassName: t }) : (0, o.t)(t, l(u));
                                    })(e),
                                    style: n,
                                    key: 'container-'.concat(e),
                                },
                                t.map((e, n) => {
                                    let { content: o, props: a } = e;
                                    return s.createElement(
                                        E,
                                        { ...a, isIn: i(a.toastId), style: { ...a.style, '--nth': n + 1, '--len': t.length }, key: 'toast-'.concat(a.key) },
                                        o,
                                    );
                                }),
                            );
                        }),
                    )
                );
            });
            ((b.displayName = 'ToastContainer'),
                (b.defaultProps = {
                    position: 'top-right',
                    transition: _,
                    autoClose: 5e3,
                    closeButton: h,
                    pauseOnHover: !0,
                    pauseOnFocusLoss: !0,
                    closeOnClick: !0,
                    draggable: !0,
                    draggablePercent: 80,
                    draggableDirection: 'x',
                    role: 'alert',
                    theme: 'light',
                }));
            var I,
                N = new Map(),
                L = [],
                O = 1;
            function R(e, t) {
                return (N.size > 0 ? p.emit(0, e, t) : L.push({ content: e, options: t }), t.toastId);
            }
            function w(e, t) {
                var n;
                return { ...t, type: (t && t.type) || e, toastId: (n = t) && ('string' == typeof n.toastId || r(n.toastId)) ? n.toastId : '' + O++ };
            }
            function k(e) {
                return (t, n) => R(t, w(e, n));
            }
            function M(e, t) {
                return R(e, w('default', t));
            }
            ((M.loading = (e, t) => R(e, w('default', { isLoading: !0, autoClose: !1, closeOnClick: !1, closeButton: !1, draggable: !1, ...t }))),
                (M.promise = function (e, t, n) {
                    let o,
                        { pending: s, error: a, success: i } = t;
                    s && (o = 'string' == typeof s ? M.loading(s, n) : M.loading(s.render, { ...n, ...s }));
                    let r = { isLoading: null, autoClose: null, closeOnClick: null, closeButton: null, draggable: null },
                        l = (e, t, s) => {
                            if (null == t) return void M.dismiss(o);
                            let a = { type: e, ...r, ...n, data: s },
                                i = 'string' == typeof t ? { render: t } : t;
                            return (o ? M.update(o, { ...a, ...i }) : M(i.render, { ...a, ...i }), s);
                        },
                        c = 'function' == typeof e ? e() : e;
                    return (c.then((e) => l('success', i, e)).catch((e) => l('error', a, e)), c);
                }),
                (M.success = k('success')),
                (M.info = k('info')),
                (M.error = k('error')),
                (M.warning = k('warning')),
                (M.warn = M.warning),
                (M.dark = (e, t) => R(e, w('default', { theme: 'dark', ...t }))),
                (M.dismiss = (e) => {
                    N.size > 0 ? p.emit(1, e) : (L = L.filter((t) => null != e && t.options.toastId !== e));
                }),
                (M.clearWaitingQueue = function (e) {
                    return (void 0 === e && (e = {}), p.emit(5, e));
                }),
                (M.isActive = (e) => {
                    let t = !1;
                    return (
                        N.forEach((n) => {
                            n.isToastActive && n.isToastActive(e) && (t = !0);
                        }),
                        t
                    );
                }),
                (M.update = function (e, t) {
                    (void 0 === t && (t = {}),
                        setTimeout(() => {
                            let n = (function (e, t) {
                                let { containerId: n } = t,
                                    o = N.get(n || I);
                                return o && o.getToast(e);
                            })(e, t);
                            if (n) {
                                let { props: o, content: s } = n,
                                    a = { delay: 100, ...o, ...t, toastId: t.toastId || e, updateId: '' + O++ };
                                a.toastId !== e && (a.staleId = e);
                                let i = a.render || s;
                                (delete a.render, R(i, a));
                            }
                        }, 0));
                }),
                (M.done = (e) => {
                    M.update(e, { progress: 1 });
                }),
                (M.onChange = (e) => (
                    p.on(4, e),
                    () => {
                        p.off(4, e);
                    }
                )),
                (M.POSITION = {
                    TOP_LEFT: 'top-left',
                    TOP_RIGHT: 'top-right',
                    TOP_CENTER: 'top-center',
                    BOTTOM_LEFT: 'bottom-left',
                    BOTTOM_RIGHT: 'bottom-right',
                    BOTTOM_CENTER: 'bottom-center',
                }),
                (M.TYPE = { INFO: 'info', SUCCESS: 'success', WARNING: 'warning', ERROR: 'error', DEFAULT: 'default' }),
                p
                    .on(2, (e) => {
                        ((I = e.containerId || e),
                            N.set(I, e),
                            L.forEach((e) => {
                                p.emit(0, e.content, e.options);
                            }),
                            (L = []));
                    })
                    .on(3, (e) => {
                        (N.delete(e.containerId || e), 0 === N.size && p.off(0).off(1).off(5));
                    }));
            var x = (e) => {
                    let { className: t, toastClassName: n, bodyClassName: s, ...r } = e;
                    return (0, a.jsx)(b, {
                        className: (0, o.t)(i.root, i.important, t),
                        toastClassName: (0, o.t)(i.toast, i.important, n),
                        bodyClassName: (0, o.t)(i.body, i.important, s),
                        ...r,
                    });
                },
                B = [],
                P = { pauseOnFocusLoss: !1, autoClose: !1, closeButton: !1, hideProgressBar: !0, icon: !1, transition: C };
            function z(e) {
                return 'string' == typeof e || 'number' == typeof e;
            }
            function D() {
                let { notificationId: e, forceClose: t } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                (B.forEach((n) => {
                    let { id: o, important: s } = n;
                    if (z(e) && o === e && (!s || t)) return M.dismiss(o);
                    s || z(e) || M.dismiss(o);
                }),
                    (B = B.filter((t) => {
                        let { id: n, important: o } = t;
                        return z(e) && !o ? n !== e : o;
                    })));
            }
            function A(e) {
                var t;
                let n,
                    { message: o, options: s } = e;
                return ((t = { ...P, ...s }).single && D(), (n = M(o, t)), B.push({ id: n, important: null == t ? void 0 : t.important }), n);
            }
        },
    },
]);

'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6768],
    {
        17533: (e, t, n) => {
            n.d(t, { I: () => p });
            var a = n(53548),
                i = n(97342),
                s = n(58779),
                l = n(21450),
                o = n(98504),
                r = n(64179),
                c = n(21646),
                d = n(61647);
            let p = (0, s.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, a.useContext)(l.I),
                    { hash: t } = (0, r.g)(),
                    { screen: n, tab: s } = (0, c.j)();
                return (0, d.c)((a) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, i.rw)(e, {
                            ...a,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(s ?? o.Ve),
                        });
                });
            });
        },
        37848: (e, t, n) => {
            n.d(t, { a: () => f });
            var a = n(88800),
                i = n(53548),
                s = n(68573),
                l = n(58779),
                o = n(51360),
                r = n(80822),
                c = n(97342),
                d = n(64179);
            let p = new WeakMap();
            class u {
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
                        p.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                n = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                a = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && a());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), a());
                                },
                            };
                        })();
                    (p.set(t, n), (this.queue = n));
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
            let f = (0, l.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let l = (0, o.N)(),
                        p = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === r.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [f, h] = (0, i.useState)(() => {
                            let e = new u(l.createScreenSession().screenViewUuid, l);
                            return { client: l, input: n, isReady: p, scope: p ? l.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: a }) => {
                            let { hash: s } = (0, d.g)(),
                                l = (0, i.useRef)(void 0);
                            (0, i.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === l.current) {
                                    let { href: e, search: t } = window.location;
                                    l.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let i = l.current;
                                i &&
                                    n &&
                                    s &&
                                    ((l.current = null),
                                    (0, c.ID)(e, {
                                        pageId: r.AppScreen.Link,
                                        from: r.AppScreen.Link,
                                        to: a,
                                        hash: s,
                                        deepLink: i,
                                        entityType: r.EntityTypes.Deeplink,
                                        entityId: r.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, n, a]);
                        })({ client: l, enabled: t, isScreenReady: p, to: n.pageId }),
                        f.client !== l || f.input.pageId !== n.pageId || f.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new u(l.createScreenSession().screenViewUuid, l),
                            i = { client: l, input: n, isReady: p, scope: p ? l.createScreenScope(n, t) : null, session: t };
                        return (h(i), (0, a.jsx)(s.k, { value: i, children: e }));
                    }
                    if (
                        f.isReady !== p ||
                        f.input.mainObjectType !== n.mainObjectType ||
                        f.input.mainObjectId !== n.mainObjectId ||
                        f.input.displayReasonId !== n.displayReasonId ||
                        f.input.pageIdForFrom !== n.pageIdForFrom ||
                        f.input.pagePlacement !== n.pagePlacement ||
                        f.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...f, input: n, isReady: p, scope: p ? l.createScreenScope(n, f.session) : null };
                        return (h(t), (0, a.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, a.jsx)(s.k, { value: f, children: e });
                },
            );
        },
        74402: (e, t, n) => {
            n.d(t, { A: () => u, _: () => h });
            var a = n(12540),
                i = n(18755),
                s = n(70767),
                l = n(19696),
                o = n(53548),
                r = n(98742),
                c = n(88800),
                d = {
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
                p = (e) => {
                    let { forwardRef: t, className: n, iconVariant: i = 'note', iconSize: s = 'xl', ...o } = e;
                    return (0, c.jsx)('div', {
                        className: (0, a.t)(d.fallback, n),
                        ref: t,
                        ...o,
                        children: (0, c.jsx)(l.t, { variant: i, size: s, className: d.fallbackIcon }),
                    });
                },
                u = (0, o.forwardRef)((e, t) => (0, c.jsx)(p, { forwardRef: t, ...e })),
                f = (e) => {
                    let {
                            forwardRef: t,
                            className: n,
                            size: l = r.i7,
                            withAvatarReplace: p,
                            fit: f,
                            fallbackSrc: h,
                            fallbackIconVariant: g,
                            withAspectRatio: m = !1,
                            withFallback: _ = !0,
                            withLoadingIndicator: b,
                            fallbackIconSize: I,
                            alt: S = '',
                            src: y,
                            srcSet: O,
                            withSrcSet: k = !0,
                            createUrlReplacer: w = r.lU,
                            loading: j = 'eager',
                            onLoadBySrc: v,
                            onError: T,
                            ...C
                        } = e,
                        x = (0, s.y)(t, null),
                        [E, R] = (function (e) {
                            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                                [n, a] = (0, o.useState)(t),
                                s = (0, i.c)(() => {
                                    a(!1);
                                });
                            return (
                                (0, o.useLayoutEffect)(() => {
                                    var t;
                                    (null == (t = e.current) ? void 0 : t.complete) && a(!1);
                                }, [e, a]),
                                [n, s]
                            );
                        })(x, b),
                        [L, P] = (0, o.useState)(!1),
                        [N, A] = (0, o.useState)(),
                        U = !y || !!N,
                        V = U ? h : y,
                        z = V,
                        D = O;
                    if (U) D = void 0;
                    else if (y.startsWith('blob:')) D = ''.concat(y, ', ').concat(y, ' 2x');
                    else if (p) {
                        let e = 'orig' === l ? l : 2 * l;
                        ((z = w(y, l, m)), (D = ''.concat(z, ', ').concat(w(y, e, m), ' 2x')));
                    }
                    k || (D = void 0);
                    let M = (0, i.c)(() => {
                        (null == v || v(V), R());
                    });
                    ((0, o.useEffect)(() => {
                        x.current && L && z && (x.current.src = z);
                    }, [V, L, z, x]),
                        (0, o.useEffect)(() => {
                            P(!0);
                        }, []),
                        (0, o.useEffect)(() => {
                            A(void 0);
                        }, [y, h]));
                    let q = (0, i.c)((e) => {
                        ((h || !T) && A(U ? 'fallback' : 'primary'), null == T || T(e));
                    });
                    return V && 'fallback' !== N
                        ? (0, c.jsx)('img', {
                              ref: x,
                              className: (0, a.t)(d.root, d['root_fit_'.concat(f)], { [d.loading]: E, [d.root_withContainPaint]: b }, n),
                              'data-fallback': U || void 0,
                              src: z,
                              srcSet: D,
                              onError: q,
                              onLoad: M,
                              alt: S,
                              loading: j,
                              ...C,
                          })
                        : _
                          ? (0, c.jsx)(u, { className: n, iconSize: I, iconVariant: g, ref: x })
                          : null;
                },
                h = (0, o.forwardRef)((e, t) => (0, c.jsx)(f, { forwardRef: t, ...e }));
        },
        78126: (e, t, n) => {
            n.d(t, { u: () => u });
            var a = n(53548),
                i = n(97342),
                s = n(58779),
                l = n(21450),
                o = n(98504),
                r = n(68573),
                c = n(64179),
                d = n(21646),
                p = n(61647);
            let u = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, a.useContext)(l.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: s } = (0, d.j)(),
                    u = (0, a.useContext)(r.k)?.session,
                    { current: f } = (0, a.useRef)(Symbol()),
                    h = !!n,
                    g = (a) => {
                        if (!e || !u || !n?.pageId || void 0 === t || !h) return !1;
                        let l = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(s ?? o.Ve),
                        };
                        return (a ? u.open(f, () => (0, i.Fn)(e, l)) : u.close(f, () => (0, i.PO)(e, l)), !0);
                    },
                    [m, _] = (0, a.useState)(() => ({ session: u, send: g, opened: !1 })),
                    b = m;
                (m.session !== u && _((b = { session: u, send: g, opened: !1 })),
                    (0, a.useInsertionEffect)(() => {
                        h && void 0 !== t && (b.send = g);
                    }, [b, t, h, g]));
                let I = (0, p.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, a.useEffect)(
                    () => (
                        I(b, !0),
                        () => {
                            (b.opened && I(b, !1), b.session?.release(f));
                        }
                    ),
                    [f, b, I],
                ),
                    (0, a.useEffect)(() => {
                        I(b, !0);
                    }, [b, t, h, I]));
            });
        },
        98742: (e, t, n) => {
            var a, i;
            (n.d(t, { i7: () => s, lU: () => o, OZ: () => c, g8: () => d }), n(61610), n(80565));
            let s = 100,
                l = [30, 50, 80, 100, 200, 300, 400, 600, 800, 1e3],
                o = (e, t, n) => {
                    let a, i;
                    if ('orig' === t) a = 'orig';
                    else {
                        let e = t ? ((e) => [...l].sort((t, n) => Math.abs(e - t) - Math.abs(e - n))[0] || s)(t) : s;
                        a = n ? `m${e}x${e}` : `${e}x${e}`;
                    }
                    return ((i = e.replace('%%', a)), `https://${i.replace(/^(https*:\/\/)/, '')}`);
                },
                r = /^data-[a-zA-Z0-9-_]+$/,
                c = (e) => Object.entries(e).reduce((e, [t, n]) => (r.test(t) && 'string' == typeof n && (e[t] = n), e), {}),
                d = (e) => {
                    let { r: t, g: n, b: a } = ((e) => ({ r: parseInt(e.slice(1, 3), 16), g: parseInt(e.slice(3, 5), 16), b: parseInt(e.slice(5, 7), 16) }))(e),
                        i = Math.min((t /= 255), (n /= 255), (a /= 255)),
                        s = Math.max(t, n, a),
                        l = s - i,
                        o = 0,
                        r = 0,
                        c = (i + s) / 2;
                    return (
                        (o = Math.round(60 * (o = 0 === l ? 0 : s === t ? ((n - a) / l) % 6 : s === n ? (a - t) / l + 2 : (t - n) / l + 4))) < 0 && (o += 360),
                        0 !== l && (r = l / (1 - Math.abs(2 * c - 1))),
                        { h: o, s: Number((100 * r).toFixed(1)), l: Number((100 * c).toFixed(1)) }
                    );
                };
            (!(function (e) {
                ((e.INVALID_URL = 'invalid-url'), (e.DISALLOWED_PROTOCOL = 'disallowed-protocol'), (e.CREDENTIALS_NOT_ALLOWED = 'credentials-not-allowed'));
            })(a || (a = {})),
                (function (e) {
                    ((e.HTTP = 'http:'), (e.HTTPS = 'https:'), (e.MAILTO = 'mailto:'), (e.TEL = 'tel:'));
                })(i || (i = {})));
        },
    },
]);

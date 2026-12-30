'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [104, 841, 1317, 1793, 2009, 2485, 3222, 3698, 4174, 4390, 4866, 5603, 6079, 6771, 7247, 7723, 8460, 9152, 9628],
    {
        5332: (e, n, t) => {
            t.d(n, { L: () => r });
            var s = t(87373),
                o = t(43622),
                i = t(53548),
                r = ({ onScroll: e, listenIsScrolling: n, elementRef: t }) => {
                    let { state: r, handleDebouncedToggle: l } = (0, o.F)({ delay: 1e3, throttleTimeout: 100 }),
                        c = (0, i.useCallback)(() => {
                            (n && l(), e?.());
                        }, [n, l, e]);
                    return (
                        (0, i.useEffect)(() => {
                            let e = (0, s.r)(t);
                            if (null === e) return;
                            let n = e ?? window,
                                o = { capture: !0, passive: !0 };
                            return (n.addEventListener('scroll', c, o), () => n.removeEventListener('scroll', c, o));
                        }, [t, c]),
                        r
                    );
                };
        },
        7600: (e, n, t) => {
            t.d(n, { S: () => c });
            var s = t(53548),
                o = t(58779),
                i = t(51360),
                r = t(74304),
                l = t(61647);
            let c = (0, o.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    n = (0, r.w)(),
                    t = (0, s.useMemo)(() => (n ? e.createBlockReporter(n.snapshot) : null), [e, n]);
                return (0, l.c)((e) => {
                    n?.object &&
                        t &&
                        t.navigated({ ...e, from: e.from ?? n.snapshot.screen.pageId, viewUuid: (n.object.activeViewSession ?? n.object.viewSession).start() });
                });
            });
        },
        31266: (e, n, t) => {
            t.d(n, { F: () => a });
            var s = t(88800),
                o = t(53548),
                i = t(58779),
                r = t(68573),
                l = t(86722),
                c = t(51360);
            let d = (e, n, t) => {
                    let s = e.createBlockViewSession(),
                        o = !1;
                    return { claimLoadedSession: () => (o ? null : ((o = !0), s)), client: e, identity: n, loadedSession: s, screenSession: t };
                },
                a = (0, i.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: n, blockPosX: t, blockPosY: i, blockType: a, children: u, objectsCount: p }) => {
                        let h = (0, c.N)(),
                            m = (0, o.useContext)(r.k)?.session,
                            g = [e, a, t, i].join(':'),
                            [S, f] = (0, o.useState)(() => d(h, g, m));
                        (S.client !== h || S.identity !== g || S.screenSession !== m) && f(d(h, g, m));
                        let b = (0, o.useMemo)(
                            () => ({
                                claimLoadedSession: S.claimLoadedSession,
                                loadedSession: S.loadedSession,
                                scope: { blockId: e, blockIdForFrom: n, blockPosX: t, blockPosY: i, blockType: a, objectsCount: p },
                            }),
                            [e, n, t, i, a, p, S.claimLoadedSession, S.loadedSession],
                        );
                        return (0, s.jsx)(l.p, { value: b, children: u });
                    },
                );
        },
        37848: (e, n, t) => {
            t.d(n, { a: () => h });
            var s = t(88800),
                o = t(53548),
                i = t(68573),
                r = t(58779),
                l = t(51360),
                c = t(80822),
                d = t(97342),
                a = t(64179);
            let u = new WeakMap();
            class p {
                screenViewUuid;
                queue;
                consumers = new Set();
                loadedTabs = new Set();
                opened = !1;
                pendingOpen = !1;
                closed = !1;
                pendingClose = null;
                constructor(e, n) {
                    this.screenViewUuid = e;
                    let t =
                        u.get(n) ??
                        (() => {
                            let e = [],
                                n = !1,
                                t = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                s = () => {
                                    n ||
                                        ((n = !0),
                                        queueMicrotask(() => {
                                            try {
                                                t();
                                            } finally {
                                                ((n = !1), e.length > 0 && s());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (t(), e());
                                },
                                defer: (n) => {
                                    (e.push(n), s());
                                },
                            };
                        })();
                    (u.set(n, t), (this.queue = t));
                }
                open(e, n) {
                    ((this.pendingClose = null),
                        this.opened ||
                            this.pendingOpen ||
                            ((this.pendingOpen = !0),
                            this.queue.open(() => {
                                try {
                                    (n(), (this.opened = !0));
                                } finally {
                                    this.pendingOpen = !1;
                                }
                            })),
                        this.consumers.add(e));
                }
                close(e, n) {
                    (this.consumers.delete(e), this.closed || this.pendingClose?.scheduled || ((this.pendingClose = { send: n, scheduled: !1 }), this.scheduleClose()));
                }
                release(e) {
                    (this.consumers.delete(e), this.scheduleClose());
                }
                loadTab(e, n) {
                    this.loadedTabs.has(e) || (n(), this.loadedTabs.add(e));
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
            let h = (0, r.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: n, ...t }) => {
                    let r = (0, l.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === c.DomainObjectType.NonApplicable))))(
                            t,
                        ),
                        [h, m] = (0, o.useState)(() => {
                            let e = new p(r.createScreenSession().screenViewUuid, r);
                            return { client: r, input: t, isReady: u, scope: u ? r.createScreenScope(t, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: n, isScreenReady: t, to: s }) => {
                            let { hash: i } = (0, a.g)(),
                                r = (0, o.useRef)(void 0);
                            (0, o.useEffect)(() => {
                                if (!n || 'undefined' == typeof window) return;
                                if (void 0 === r.current) {
                                    let { href: e, search: n } = window.location;
                                    r.current = Array.from(new URLSearchParams(n)).some(([e, n]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== n.trim())
                                        ? e
                                        : null;
                                }
                                let o = r.current;
                                o &&
                                    t &&
                                    i &&
                                    ((r.current = null),
                                    (0, d.ID)(e, {
                                        pageId: c.AppScreen.Link,
                                        from: c.AppScreen.Link,
                                        to: s,
                                        hash: i,
                                        deepLink: o,
                                        entityType: c.EntityTypes.Deeplink,
                                        entityId: c.EntityTypes.Deeplink,
                                    }));
                            }, [e, n, i, t, s]);
                        })({ client: r, enabled: n, isScreenReady: u, to: t.pageId }),
                        h.client !== r || h.input.pageId !== t.pageId || h.input.skeletonId !== t.skeletonId)
                    ) {
                        let n = new p(r.createScreenSession().screenViewUuid, r),
                            o = { client: r, input: t, isReady: u, scope: u ? r.createScreenScope(t, n) : null, session: n };
                        return (m(o), (0, s.jsx)(i.k, { value: o, children: e }));
                    }
                    if (
                        h.isReady !== u ||
                        h.input.mainObjectType !== t.mainObjectType ||
                        h.input.mainObjectId !== t.mainObjectId ||
                        h.input.displayReasonId !== t.displayReasonId ||
                        h.input.pageIdForFrom !== t.pageIdForFrom ||
                        h.input.pagePlacement !== t.pagePlacement ||
                        h.input.pageStyle !== t.pageStyle
                    ) {
                        let n = { ...h, input: t, isReady: u, scope: u ? r.createScreenScope(t, h.session) : null };
                        return (m(n), (0, s.jsx)(i.k, { value: n, children: e }));
                    }
                    return (0, s.jsx)(i.k, { value: h, children: e });
                },
            );
        },
        43622: (e, n, t) => {
            t.d(n, { F: () => i });
            var s = t(53548),
                o = t(61013),
                i = ({ delay: e, initialState: n, throttleTimeout: t }) => {
                    let i = (0, s.useRef)(null),
                        [r, l] = (0, s.useState)(!!n),
                        c = (0, s.useMemo)(
                            () =>
                                (0, o.A)(() => {
                                    (l(!n),
                                        i.current && window.clearTimeout(i.current),
                                        (i.current = window.setTimeout(() => {
                                            l(!!n);
                                        }, e)));
                                }, t),
                            [e, n, t],
                        ),
                        d = (0, s.useCallback)(() => {
                            (l(!!n), i.current && window.clearTimeout(i.current));
                        }, [n]);
                    return (
                        (0, s.useEffect)(
                            () => () => {
                                i.current && window.clearTimeout(i.current);
                            },
                            [],
                        ),
                        { state: r, handleDebouncedToggle: c, reset: d }
                    );
                };
        },
        61013: (e, n, t) => {
            t.d(n, { A: () => i });
            var s = t(11689),
                o = t(30918);
            let i = function (e, n, t) {
                var i = !0,
                    r = !0;
                if ('function' != typeof e) throw TypeError('Expected a function');
                return (
                    (0, o.A)(t) && ((i = 'leading' in t ? !!t.leading : i), (r = 'trailing' in t ? !!t.trailing : r)),
                    (0, s.A)(e, n, { leading: i, maxWait: n, trailing: r })
                );
            };
        },
        72113: (e, n, t) => {
            t.d(n, { N: () => a });
            var s = t(12540),
                o = t(70767),
                i = t(5332),
                r = t(53548),
                l = t(88800),
                c = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                d = (e) => {
                    let { forwardRef: n, className: t, containerClassName: r, children: d, ...a } = e,
                        u = (0, o.y)(n, null),
                        p = (0, i.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, l.jsx)('div', {
                        className: (0, s.t)(c.root, { [c.root_scrolling]: p, [c.root_notScrolling]: !p }, t),
                        ref: u,
                        ...a,
                        children: (0, l.jsx)('div', { className: (0, s.t)(c.container, r), children: d }),
                    });
                },
                a = (0, r.forwardRef)((e, n) => (0, l.jsx)(d, { forwardRef: n, ...e }));
        },
        74304: (e, n, t) => {
            t.d(n, { w: () => a });
            var s = t(53548),
                o = t(86722),
                i = t(32395),
                r = t(63930),
                l = t(68573),
                c = t(6244),
                d = t(98504);
            let a = () => {
                let e = (0, s.useContext)(l.k),
                    n = e?.isReady ? e.scope : null,
                    t = (0, s.useContext)(c.F) ?? d.Ve,
                    a = (0, s.useContext)(i.S),
                    u = (0, s.useContext)(o.p),
                    p = (0, s.useContext)(r.l),
                    h = (0, s.useMemo)(() => (n && u ? { block: u.scope, filter: a, object: p?.scope ?? null, screen: n, tab: t } : null), [u, a, p, n, t]);
                return (0, s.useMemo)(() => (u && h ? { block: u, object: p, snapshot: h } : null), [u, p, h]);
            };
        },
        78126: (e, n, t) => {
            t.d(n, { u: () => p });
            var s = t(53548),
                o = t(97342),
                i = t(58779),
                r = t(21450),
                l = t(98504),
                c = t(68573),
                d = t(64179),
                a = t(21646),
                u = t(61647);
            let p = (0, i.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(r.I),
                    { hash: n } = (0, d.g)(),
                    { screen: t, tab: i } = (0, a.j)(),
                    p = (0, s.useContext)(c.k)?.session,
                    { current: h } = (0, s.useRef)(Symbol()),
                    m = !!t,
                    g = (s) => {
                        if (!e || !p || !t?.pageId || void 0 === n || !m) return !1;
                        let r = {
                            hash: n,
                            pageId: t.pageId,
                            pageStyle: t.pageStyle,
                            pagePlacement: t.pagePlacement,
                            mainObjectType: t.mainObjectType,
                            mainObjectId: t.mainObjectId,
                            skeletonId: t.skeletonId,
                            viewUuid: t.screenViewUuid,
                            ...(i ?? l.Ve),
                        };
                        return (s ? p.open(h, () => (0, o.Fn)(e, r)) : p.close(h, () => (0, o.PO)(e, r)), !0);
                    },
                    [S, f] = (0, s.useState)(() => ({ session: p, send: g, opened: !1 })),
                    b = S;
                (S.session !== p && f((b = { session: p, send: g, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        m && void 0 !== n && (b.send = g);
                    }, [b, n, m, g]));
                let w = (0, u.c)((e, n) => {
                    e.send(n) && (e.opened = n);
                });
                ((0, s.useEffect)(
                    () => (
                        w(b, !0),
                        () => {
                            (b.opened && w(b, !1), b.session?.release(h));
                        }
                    ),
                    [h, b, w],
                ),
                    (0, s.useEffect)(() => {
                        w(b, !0);
                    }, [b, n, m, w]));
            });
        },
        87373: (e, n, t) => {
            t.d(n, { r: () => s });
            var s = (e) => {
                if (void 0 !== e) {
                    if (null === e || e instanceof HTMLElement) return e;
                    if (null === e.current || e.current instanceof HTMLElement) return e.current;
                }
            };
        },
        94394: (e, n, t) => {
            t.d(n, { B: () => d });
            var s = t(88800),
                o = t(53548),
                i = t(58779),
                r = t(86722),
                l = t(63930),
                c = t(51360);
            let d = (0, i.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: n, objectPosX: t, objectPosY: i, objectType: d }) => {
                    let a = (0, c.N)(),
                        u = (0, o.useContext)(r.p)?.loadedSession,
                        p = [d, n, t, i].join(':'),
                        [h, m] = (0, o.useState)(() => ({ client: a, identity: p, blockSession: u, viewSession: a.createBlockViewSession() }));
                    (h.client !== a || h.identity !== p || h.blockSession !== u) &&
                        m({ client: a, identity: p, blockSession: u, viewSession: a.createBlockViewSession() });
                    let g = (0, o.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: n, objectPosX: t, objectPosY: i, objectType: d }, viewSession: h.viewSession }),
                        [n, t, i, d, h.viewSession],
                    );
                    return (0, s.jsx)(l.l, { value: g, children: e });
                },
            );
        },
    },
]);

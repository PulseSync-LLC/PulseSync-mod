'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [646, 2837, 5214],
    {
        905: (e, t, n) => {
            n.d(t, { S: () => a });
            let a = (0, n(53548).createContext)(null);
        },
        6890: (e, t, n) => {
            n.d(t, { Ve: () => i, Vn: () => s, p6: () => r, w: () => a });
            let a = '',
                s = 0,
                r = !1,
                i = Object.freeze({ tabId: a, tabPos: 0, isTabSelectedByDefault: !1 });
        },
        14965: (e, t, n) => {
            n.d(t, { t: () => a });
            class a extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: s = {}, ...r } = t,
                        i = e || 'Internal error';
                    (super(i, r), (this.message = i), (this.code = n), (this.data = s), (this.stack = Error(i).stack), Object.setPrototypeOf(this, a.prototype));
                }
            }
        },
        15816: (e, t, n) => {
            n.d(t, { u: () => p });
            var a = n(53548),
                s = n(32384),
                r = n(92009),
                i = n(90796),
                l = n(6890),
                o = n(62939),
                c = n(19025),
                u = n(58096),
                d = n(84429);
            let p = (0, r.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, a.useContext)(i.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: r } = (0, u.j)(),
                    p = (0, a.useContext)(o.k)?.session,
                    { current: m } = (0, a.useRef)(Symbol()),
                    h = !!n,
                    b = (a) => {
                        if (!e || !p || !n?.pageId || void 0 === t || !h) return !1;
                        let i = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(r ?? l.Ve),
                        };
                        return (a ? p.open(m, () => (0, s.Fn)(e, i)) : p.close(m, () => (0, s.PO)(e, i)), !0);
                    },
                    [v, y] = (0, a.useState)(() => ({ session: p, send: b, opened: !1 })),
                    g = v;
                (v.session !== p && y((g = { session: p, send: b, opened: !1 })),
                    (0, a.useInsertionEffect)(() => {
                        h && void 0 !== t && (g.send = b);
                    }, [g, t, h, b]));
                let f = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, a.useEffect)(
                    () => (
                        f(g, !0),
                        () => {
                            (g.opened && f(g, !1), g.session?.release(m));
                        }
                    ),
                    [m, g, f],
                ),
                    (0, a.useEffect)(() => {
                        f(g, !0);
                    }, [g, t, h, f]));
            });
        },
        19025: (e, t, n) => {
            n.d(t, { g: () => r });
            var a = n(53548),
                s = n(63543);
            let r = () => ({ hash: (0, a.useContext)(s.m) });
        },
        25356: (e, t, n) => {
            n.d(t, { p: () => a });
            let a = (0, n(53548).createContext)(null);
        },
        32384: (e, t, n) => {
            ((t.w5 = function (e, t) {
                let {
                        skeletonId: n = '',
                        mainObjectType: r = s.DomainObjectType.NonApplicable,
                        mainObjectId: i = '',
                        tabId: l = '',
                        tabPos: o = 0,
                        isTabSelectedByDefault: c = !1,
                        viewUuid: u = '',
                    } = t,
                    d = (0, a.makeMetaParams)(1),
                    p = { ...t, skeletonId: n, mainObjectType: r, mainObjectId: i, tabId: l, tabPos: o, isTabSelectedByDefault: c, viewUuid: u, _meta: d };
                e.trackEvent('Screen.Opened', p);
            }),
                (t.Fn = function (e, t) {
                    let {
                            pageStyle: n = s.PageStyles.Fullscreen,
                            pagePlacement: r = s.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = s.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            viewUuid: p = '',
                        } = t,
                        m = (0, a.makeMetaParams)(3),
                        h = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: r,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: o,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            viewUuid: p,
                            _meta: m,
                        };
                    e.trackEvent('Screen.Opened', h);
                }),
                (t.XB = function (e, t) {
                    let {
                            skeletonId: n = '',
                            mainObjectType: r = s.DomainObjectType.NonApplicable,
                            mainObjectId: i = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, a.makeMetaParams)(1),
                        d = { ...t, skeletonId: n, mainObjectType: r, mainObjectId: i, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.Closed', d);
                }),
                (t.PO = function (e, t) {
                    let {
                            pageStyle: n = s.PageStyles.Fullscreen,
                            pagePlacement: r = s.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = s.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            viewUuid: p = '',
                        } = t,
                        m = (0, a.makeMetaParams)(4),
                        h = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: r,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: o,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            viewUuid: p,
                            _meta: m,
                        };
                    e.trackEvent('Screen.Closed', h);
                }),
                (t.e7 = function (e, t) {
                    let {
                            skeletonId: n = '',
                            mainObjectType: r = s.DomainObjectType.NonApplicable,
                            mainObjectId: i = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, a.makeMetaParams)(1),
                        d = { ...t, skeletonId: n, mainObjectType: r, mainObjectId: i, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.Started', d);
                }),
                (t.BP = function (e, t) {
                    let {
                            entityPosX: n = 1,
                            entityPosY: r = 1,
                            objectPosX: i = 0,
                            objectPosY: l = 0,
                            streamStartTrigger: o = s.StreamStartTriggers.UserAction,
                            pageStyle: c = s.PageStyles.Fullscreen,
                            pagePlacement: u = s.PagePlacements.Fullscreen,
                            skeletonId: d = '',
                            mainObjectType: p = s.DomainObjectType.NonApplicable,
                            mainObjectId: m = '',
                            tabId: h = '',
                            tabPos: b = 0,
                            isTabSelectedByDefault: v = !1,
                        } = t,
                        y = (0, a.makeMetaParams)(5),
                        g = {
                            ...t,
                            entityPosX: n,
                            entityPosY: r,
                            objectPosX: i,
                            objectPosY: l,
                            streamStartTrigger: o,
                            pageStyle: c,
                            pagePlacement: u,
                            skeletonId: d,
                            mainObjectType: p,
                            mainObjectId: m,
                            tabId: h,
                            tabPos: b,
                            isTabSelectedByDefault: v,
                            _meta: y,
                        };
                    e.trackEvent('Screen.Started', g);
                }),
                (t.Mu = function (e, t) {
                    let {
                            skeletonId: n = '',
                            mainObjectType: r = s.DomainObjectType.NonApplicable,
                            mainObjectId: i = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, a.makeMetaParams)(1),
                        d = { ...t, skeletonId: n, mainObjectType: r, mainObjectId: i, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.Navigated', d);
                }),
                (t.ID = function (e, t) {
                    let {
                            pageStyle: n = s.PageStyles.Fullscreen,
                            pagePlacement: r = s.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = s.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            deepLink: p = '',
                        } = t,
                        m = (0, a.makeMetaParams)(4),
                        h = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: r,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: o,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            deepLink: p,
                            _meta: m,
                        };
                    e.trackEvent('Screen.Navigated', h);
                }),
                (t.bv = function (e, t) {
                    let {
                            skeletonId: n = '',
                            mainObjectType: r = s.DomainObjectType.NonApplicable,
                            mainObjectId: i = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, a.makeMetaParams)(1),
                        d = { ...t, skeletonId: n, mainObjectType: r, mainObjectId: i, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.ActionPerformed', d);
                }),
                (t.rw = function (e, t) {
                    let {
                            pageStyle: n = s.PageStyles.Fullscreen,
                            pagePlacement: r = s.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = s.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                        } = t,
                        p = (0, a.makeMetaParams)(4),
                        m = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: r,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: o,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            _meta: p,
                        };
                    e.trackEvent('Screen.ActionPerformed', m);
                }));
            let a = n(92420),
                s = n(7356);
        },
        55490: (e, t, n) => {
            n.d(t, { F: () => a });
            let a = (0, n(53548).createContext)(null);
        },
        58096: (e, t, n) => {
            n.d(t, { j: () => c });
            var a = n(53548),
                s = n(25356),
                r = n(905),
                i = n(69952),
                l = n(62939),
                o = n(55490);
            let c = () => {
                let e = (0, a.useContext)(s.p),
                    t = (0, a.useContext)(r.S),
                    n = (0, a.useContext)(i.l),
                    c = (0, a.useContext)(l.k),
                    u = c?.isReady ? c.scope : null,
                    d = (0, a.useContext)(o.F),
                    p = e?.scope ?? null,
                    m = n?.scope ?? null;
                return (0, a.useMemo)(() => ({ block: p, filter: t, object: m, screen: u, tab: d }), [p, t, m, u, d]);
            };
        },
        62837: (e, t, n) => {
            n.d(t, { AS: () => p, Yw: () => a, JU: () => s, DQ: () => b, Ve: () => v });
            var a,
                s,
                r = n(43297),
                i = (function () {
                    function e(e) {
                        ((this.observableValue = (0, r.vP)(e)), (this.prevValueByListener = new Map()));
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
                            var n = this;
                            void 0 === t && (t = { skipFirstChange: !1 });
                            var a = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (s) {
                                    if (s !== n.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && a) {
                                            a = !1;
                                            return;
                                        }
                                        (n.prevValueByListener.set(e, s), e(s));
                                    }
                                })
                            );
                        }),
                        e
                    );
                })();
            !(function () {
                function e(e) {
                    ((this.observableValue = (0, r.EW)(e)), (this.prevValueByListener = new Map()));
                }
                (Object.defineProperty(e.prototype, 'value', {
                    get: function () {
                        return this.observableValue.value;
                    },
                    enumerable: !1,
                    configurable: !0,
                }),
                    (e.prototype.onChange = function (e, t) {
                        var n = this;
                        void 0 === t && (t = { skipFirstChange: !1 });
                        var a = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (s) {
                                if (s !== n.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && a) {
                                        a = !1;
                                        return;
                                    }
                                    (n.prevValueByListener.set(e, s), e(s));
                                }
                            })
                        );
                    }));
            })();
            var l = n(14965);
            class o extends l.t {
                name = 'DisclaimerDictionaryLoadError';
                constructor(e) {
                    (super('Failed to load disclaimer dictionary', { code: 'E_DISCLAIMER_DICTIONARY_LOAD', cause: e, data: { valueType: typeof e } }),
                        Object.setPrototypeOf(this, o.prototype));
                }
            }
            class c extends l.t {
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
            !(function (t) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((t.MODAL = 'modal'),
                    (t.FOREIGN_AGENT = 'foreignAgent'),
                    (t.INFORMATIONAL = 'informational'),
                    (t.AGE_18 = 'age18'),
                    (t.EXPLICIT = 'explicit'),
                    (t.DESCRIPTION_TEXT = 'descriptionText'),
                    (t.AGE_12_ICON = 'age12Icon'),
                    (t.AGE_16_ICON = 'age16Icon'),
                    (t.AGE_18_ICON = 'age18Icon'),
                    (t.EXPLICIT_ICON = 'explicitIcon'),
                    ((t.EXCLAMATION_ICON = 'exclamationIcon'), (t.SUBSTITUTED_ICON = 'substitutedIcon')));
                // for PulseSync: END substituted-track enum extension
            })(a || (a = {}));
            // for PulseSync: END register substituted-track badge variants

            let u = (e) => {
                    let t = [];
                    for (let n of e) {
                        let [e, a] = n.split(':');
                        e && a && t.push({ type: e, id: a });
                    }
                    return t;
                },
                d = (e, t) => u(e).filter((e) => e.type === t);
            class p {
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
                        (this.itemsObservable = new i(null)),
                        (this.isLoadingObservable = new i(!1)),
                        (this.errorObservable = new i(null)),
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
                            let t = e instanceof Error ? e : new o(e);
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
                    let n = d(e, t);
                    return (await Promise.all(n.map(async (e) => await this.getById(e.id)))).filter((e) => void 0 !== e);
                }
                async resolveAll(e) {
                    let t = u(e),
                        n = await Promise.all(
                            t.map(async (e) => {
                                let t = await this.getById(e.id);
                                return void 0 === t ? null : { disclaimerItem: t, disclaimerType: e.type };
                            }),
                        ),
                        a = {};
                    for (let e of n)
                        if (e) {
                            let t = a[e.disclaimerType] ?? [];
                            (t.push(e.disclaimerItem), (a[e.disclaimerType] = t));
                        }
                    return a;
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
            !(function (t) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((t.E = 'e'), (t.AGE_12 = '12+'), (t.AGE_16 = '16+'), (t.AGE_18 = '18+'), ((t.EXCLAMATION = '!'), (t.SUBSTITUTED = 'substituted')));
                // for PulseSync: END substituted-track enum extension
            })(s || (s = {}));
            // for PulseSync: END register substituted-track badge labels

            let m = new Map([
                    [a.EXPLICIT_ICON, s.E],
                    [a.AGE_18_ICON, s.AGE_18],
                    [a.AGE_16_ICON, s.AGE_16],
                    [a.AGE_12_ICON, s.AGE_12],
                    [a.EXCLAMATION_ICON, s.EXCLAMATION],
                    // for PulseSync: BEGIN map the substituted-track icon to its label
                    [a.SUBSTITUTED_ICON, s.SUBSTITUTED],
                    // for PulseSync: END map the substituted-track icon to its label
                ]),
                // for PulseSync: BEGIN map substituted-track badge labels
                h = [a.EXPLICIT_ICON, a.AGE_18_ICON, a.AGE_16_ICON, a.AGE_12_ICON, a.SUBSTITUTED_ICON, a.EXCLAMATION_ICON]
                // for PulseSync: END map substituted-track badge labels
                ,
                b = (e) => {
                    let t = ((e, t) => {
                        for (let n of t) {
                            let t = d(e, n)[0];
                            if (t) return t;
                        }
                        return null;
                    })(e, h);
                    if (null === t) return null;
                    let n = m.get(t.type);
                    return void 0 !== n ? n : null;
                },
                v = (e, t) => d(e, t).length > 0;
        },
        62939: (e, t, n) => {
            n.d(t, { k: () => a });
            let a = (0, n(53548).createContext)(null);
        },
        63543: (e, t, n) => {
            n.d(t, { m: () => a });
            let a = (0, n(53548).createContext)(void 0);
        },
        65338: (e, t, n) => {
            n.d(t, { a: () => m });
            var a = n(88800),
                s = n(53548),
                r = n(62939),
                i = n(92009),
                l = n(67890),
                o = n(7356),
                c = n(32384),
                u = n(19025);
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
            let m = (0, i.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let i = (0, l.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === o.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [m, h] = (0, s.useState)(() => {
                            let e = new p(i.createScreenSession().screenViewUuid, i);
                            return { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: a }) => {
                            let { hash: r } = (0, u.g)(),
                                i = (0, s.useRef)(void 0);
                            (0, s.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === i.current) {
                                    let { href: e, search: t } = window.location;
                                    i.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let s = i.current;
                                s &&
                                    n &&
                                    r &&
                                    ((i.current = null),
                                    (0, c.ID)(e, {
                                        pageId: o.AppScreen.Link,
                                        from: o.AppScreen.Link,
                                        to: a,
                                        hash: r,
                                        deepLink: s,
                                        entityType: o.EntityTypes.Deeplink,
                                        entityId: o.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, r, n, a]);
                        })({ client: i, enabled: t, isScreenReady: d, to: n.pageId }),
                        m.client !== i || m.input.pageId !== n.pageId || m.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new p(i.createScreenSession().screenViewUuid, i),
                            s = { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, t) : null, session: t };
                        return (h(s), (0, a.jsx)(r.k, { value: s, children: e }));
                    }
                    if (
                        m.isReady !== d ||
                        m.input.mainObjectType !== n.mainObjectType ||
                        m.input.mainObjectId !== n.mainObjectId ||
                        m.input.displayReasonId !== n.displayReasonId ||
                        m.input.pageIdForFrom !== n.pageIdForFrom ||
                        m.input.pagePlacement !== n.pagePlacement ||
                        m.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...m, input: n, isReady: d, scope: d ? i.createScreenScope(n, m.session) : null };
                        return (h(t), (0, a.jsx)(r.k, { value: t, children: e }));
                    }
                    return (0, a.jsx)(r.k, { value: m, children: e });
                },
            );
        },
        67890: (e, t, n) => {
            n.d(t, { N: () => r });
            var a = n(53548),
                s = n(90796);
            let r = () => {
                let e = (0, a.useContext)(s.I);
                if (!e) throw Error('AnalyticsProvider is required');
                return e;
            };
        },
        69952: (e, t, n) => {
            n.d(t, { l: () => a });
            let a = (0, n(53548).createContext)(null);
        },
        74648: (e, t, n) => {
            n.d(t, { A: () => c });
            var a = n(88092),
                s = n(53548),
                r = n(3217),
                i = n(50987);
            function l(e) {
                var t = (0, i.A)(),
                    n = t.formatMessage,
                    a = t.textComponent,
                    r = void 0 === a ? s.Fragment : a,
                    l = e.id,
                    o = e.description,
                    c = e.defaultMessage,
                    u = e.values,
                    d = e.children,
                    p = e.tagName,
                    m = void 0 === p ? r : p,
                    h = n({ id: l, description: o, defaultMessage: c }, u, { ignoreTag: e.ignoreTag });
                return 'function' == typeof d ? d(Array.isArray(h) ? h : [h]) : m ? s.createElement(m, null, h) : s.createElement(s.Fragment, null, h);
            }
            l.displayName = 'FormattedMessage';
            var o = s.memo(l, function (e, t) {
                var n = e.values,
                    s = (0, a.__rest)(e, ['values']),
                    i = t.values,
                    l = (0, a.__rest)(t, ['values']);
                return (0, r.bN)(i, n) && (0, r.bN)(s, l);
            });
            o.displayName = 'MemoizedFormattedMessage';
            let c = o;
        },
        84429: (e, t, n) => {
            n.d(t, { c: () => s });
            var a = n(53548);
            function s(e) {
                let t = (0, a.useRef)({ stableFn: (...e) => t.current.callback(...e), callback: e });
                return (
                    (0, a.useInsertionEffect)(() => {
                        t.current.callback = e;
                    }),
                    t.current.stableFn
                );
            }
        },
        90796: (e, t, n) => {
            n.d(t, { I: () => a });
            let a = (0, n(53548).createContext)(null);
        },
        92009: (e, t, n) => {
            n.d(t, { B: () => s, n: () => a });
            let a = (e, t) => Object.assign(t, { analyticsCoverageMetadata: e }),
                s = (e, t) => Object.assign(t, { analyticsCoverageMetadata: e });
        },
        92420: (e, t) => {
            var n;
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                (t.MiniappConfig = void 0),
                (t.makeMetaParams = function (e) {
                    return { event: { version: e } };
                }),
                (t.createEvgenAnalytics = function (e, t, n) {
                    return {
                        trackEvent: (a, s) => {
                            let r = { ...s, ...t.getGlobalParams(), ...n.getPlatformParams() };
                            e.trackEvent(a, r);
                        },
                    };
                }),
                !(function (e) {
                    ((e.Music = 'music'), (e.NotApplicable = 'not_applicable'));
                })(n || (t.MiniappConfig = n = {})));
        },
    },
]);

'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [646, 2837, 5214, 6663],
    {
        905: (e, t, n) => {
            n.d(t, { S: () => r });
            let r = (0, n(53548).createContext)(null);
        },
        6890: (e, t, n) => {
            n.d(t, { Ve: () => i, Vn: () => a, p6: () => s, w: () => r });
            let r = '',
                a = 0,
                s = !1,
                i = Object.freeze({ tabId: r, tabPos: 0, isTabSelectedByDefault: !1 });
        },
        14965: (e, t, n) => {
            n.d(t, { t: () => r });
            class r extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: a = {}, ...s } = t,
                        i = e || 'Internal error';
                    (super(i, s), (this.message = i), (this.code = n), (this.data = a), (this.stack = Error(i).stack), Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        15816: (e, t, n) => {
            n.d(t, { u: () => p });
            var r = n(53548),
                a = n(32384),
                s = n(92009),
                i = n(90796),
                l = n(6890),
                o = n(62939),
                c = n(19025),
                u = n(58096),
                d = n(84429);
            let p = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(i.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: s } = (0, u.j)(),
                    p = (0, r.useContext)(o.k)?.session,
                    { current: m } = (0, r.useRef)(Symbol()),
                    h = !!n,
                    b = (r) => {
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
                            ...(s ?? l.Ve),
                        };
                        return (r ? p.open(m, () => (0, a.Fn)(e, i)) : p.close(m, () => (0, a.PO)(e, i)), !0);
                    },
                    [v, g] = (0, r.useState)(() => ({ session: p, send: b, opened: !1 })),
                    f = v;
                (v.session !== p && g((f = { session: p, send: b, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        h && void 0 !== t && (f.send = b);
                    }, [f, t, h, b]));
                let y = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        y(f, !0),
                        () => {
                            (f.opened && y(f, !1), f.session?.release(m));
                        }
                    ),
                    [m, f, y],
                ),
                    (0, r.useEffect)(() => {
                        y(f, !0);
                    }, [f, t, h, y]));
            });
        },
        19025: (e, t, n) => {
            n.d(t, { g: () => s });
            var r = n(53548),
                a = n(63543);
            let s = () => ({ hash: (0, r.useContext)(a.m) });
        },
        19548: (e, t, n) => {
            n.d(t, { W: () => o });
            var r = n(53548),
                a = n(92009),
                s = n(19025),
                i = n(67890),
                l = n(59886);
            let o = (0, a.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, r.useRef)(!1),
                    n = (0, i.N)(),
                    { hash: a } = (0, s.g)(),
                    o = (0, l.w)(),
                    c = (0, r.useMemo)(() => (o ? n.createBlockReporter(o.snapshot) : null), [n, o]);
                (0, r.useEffect)(() => {
                    e && o && c && !t.current && c.loaded({ objectsCount: o.snapshot.block.objectsCount, viewUuid: o.block.loadedSession.start() }) && (t.current = !0);
                }, [e, a, c, o]);
            });
        },
        25356: (e, t, n) => {
            n.d(t, { p: () => r });
            let r = (0, n(53548).createContext)(null);
        },
        32384: (e, t, n) => {
            ((t.w5 = function (e, t) {
                let {
                        skeletonId: n = '',
                        mainObjectType: s = a.DomainObjectType.NonApplicable,
                        mainObjectId: i = '',
                        tabId: l = '',
                        tabPos: o = 0,
                        isTabSelectedByDefault: c = !1,
                        viewUuid: u = '',
                    } = t,
                    d = (0, r.makeMetaParams)(1),
                    p = { ...t, skeletonId: n, mainObjectType: s, mainObjectId: i, tabId: l, tabPos: o, isTabSelectedByDefault: c, viewUuid: u, _meta: d };
                e.trackEvent('Screen.Opened', p);
            }),
                (t.Fn = function (e, t) {
                    let {
                            pageStyle: n = a.PageStyles.Fullscreen,
                            pagePlacement: s = a.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            viewUuid: p = '',
                        } = t,
                        m = (0, r.makeMetaParams)(3),
                        h = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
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
                            mainObjectType: s = a.DomainObjectType.NonApplicable,
                            mainObjectId: i = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, r.makeMetaParams)(1),
                        d = { ...t, skeletonId: n, mainObjectType: s, mainObjectId: i, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.Closed', d);
                }),
                (t.PO = function (e, t) {
                    let {
                            pageStyle: n = a.PageStyles.Fullscreen,
                            pagePlacement: s = a.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            viewUuid: p = '',
                        } = t,
                        m = (0, r.makeMetaParams)(4),
                        h = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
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
                            mainObjectType: s = a.DomainObjectType.NonApplicable,
                            mainObjectId: i = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, r.makeMetaParams)(1),
                        d = { ...t, skeletonId: n, mainObjectType: s, mainObjectId: i, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.Started', d);
                }),
                (t.BP = function (e, t) {
                    let {
                            entityPosX: n = 1,
                            entityPosY: s = 1,
                            objectPosX: i = 0,
                            objectPosY: l = 0,
                            streamStartTrigger: o = a.StreamStartTriggers.UserAction,
                            pageStyle: c = a.PageStyles.Fullscreen,
                            pagePlacement: u = a.PagePlacements.Fullscreen,
                            skeletonId: d = '',
                            mainObjectType: p = a.DomainObjectType.NonApplicable,
                            mainObjectId: m = '',
                            tabId: h = '',
                            tabPos: b = 0,
                            isTabSelectedByDefault: v = !1,
                        } = t,
                        g = (0, r.makeMetaParams)(5),
                        f = {
                            ...t,
                            entityPosX: n,
                            entityPosY: s,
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
                            _meta: g,
                        };
                    e.trackEvent('Screen.Started', f);
                }),
                (t.Mu = function (e, t) {
                    let {
                            skeletonId: n = '',
                            mainObjectType: s = a.DomainObjectType.NonApplicable,
                            mainObjectId: i = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, r.makeMetaParams)(1),
                        d = { ...t, skeletonId: n, mainObjectType: s, mainObjectId: i, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.Navigated', d);
                }),
                (t.ID = function (e, t) {
                    let {
                            pageStyle: n = a.PageStyles.Fullscreen,
                            pagePlacement: s = a.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            deepLink: p = '',
                        } = t,
                        m = (0, r.makeMetaParams)(4),
                        h = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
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
                            mainObjectType: s = a.DomainObjectType.NonApplicable,
                            mainObjectId: i = '',
                            tabId: l = '',
                            tabPos: o = 0,
                            isTabSelectedByDefault: c = !1,
                        } = t,
                        u = (0, r.makeMetaParams)(1),
                        d = { ...t, skeletonId: n, mainObjectType: s, mainObjectId: i, tabId: l, tabPos: o, isTabSelectedByDefault: c, _meta: u };
                    e.trackEvent('Screen.ActionPerformed', d);
                }),
                (t.rw = function (e, t) {
                    let {
                            pageStyle: n = a.PageStyles.Fullscreen,
                            pagePlacement: s = a.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: o = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                        } = t,
                        p = (0, r.makeMetaParams)(4),
                        m = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: s,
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
            let r = n(92420),
                a = n(7356);
        },
        55490: (e, t, n) => {
            n.d(t, { F: () => r });
            let r = (0, n(53548).createContext)(null);
        },
        58096: (e, t, n) => {
            n.d(t, { j: () => c });
            var r = n(53548),
                a = n(25356),
                s = n(905),
                i = n(69952),
                l = n(62939),
                o = n(55490);
            let c = () => {
                let e = (0, r.useContext)(a.p),
                    t = (0, r.useContext)(s.S),
                    n = (0, r.useContext)(i.l),
                    c = (0, r.useContext)(l.k),
                    u = c?.isReady ? c.scope : null,
                    d = (0, r.useContext)(o.F),
                    p = e?.scope ?? null,
                    m = n?.scope ?? null;
                return (0, r.useMemo)(() => ({ block: p, filter: t, object: m, screen: u, tab: d }), [p, t, m, u, d]);
            };
        },
        62837: (e, t, n) => {
            n.d(t, { AS: () => p, Yw: () => r, JU: () => a, DQ: () => b, Ve: () => v });
            var r,
                a,
                s = n(43297),
                i = (function () {
                    function e(e) {
                        ((this.observableValue = (0, s.vP)(e)), (this.prevValueByListener = new Map()));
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
                            var r = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (a) {
                                    if (a !== n.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && r) {
                                            r = !1;
                                            return;
                                        }
                                        (n.prevValueByListener.set(e, a), e(a));
                                    }
                                })
                            );
                        }),
                        e
                    );
                })();
            !(function () {
                function e(e) {
                    ((this.observableValue = (0, s.EW)(e)), (this.prevValueByListener = new Map()));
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
                        var r = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (a) {
                                if (a !== n.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && r) {
                                        r = !1;
                                        return;
                                    }
                                    (n.prevValueByListener.set(e, a), e(a));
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
            })(r || (r = {}));
            // for PulseSync: END register substituted-track badge variants

            let u = (e) => {
                    let t = [];
                    for (let n of e) {
                        let [e, r] = n.split(':');
                        e && r && t.push({ type: e, id: r });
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
                        r = {};
                    for (let e of n)
                        if (e) {
                            let t = r[e.disclaimerType] ?? [];
                            (t.push(e.disclaimerItem), (r[e.disclaimerType] = t));
                        }
                    return r;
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
            })(a || (a = {}));
            // for PulseSync: END register substituted-track badge labels

            let m = new Map([
                    [r.EXPLICIT_ICON, a.E],
                    [r.AGE_18_ICON, a.AGE_18],
                    [r.AGE_16_ICON, a.AGE_16],
                    [r.AGE_12_ICON, a.AGE_12],
                    [r.EXCLAMATION_ICON, a.EXCLAMATION],
                    // for PulseSync: BEGIN map the substituted-track icon to its label
                    [r.SUBSTITUTED_ICON, a.SUBSTITUTED],
                    // for PulseSync: END map the substituted-track icon to its label
                ]),
                // for PulseSync: BEGIN map substituted-track badge labels
                h = [r.EXPLICIT_ICON, r.AGE_18_ICON, r.AGE_16_ICON, r.AGE_12_ICON, r.SUBSTITUTED_ICON, r.EXCLAMATION_ICON]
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
            n.d(t, { k: () => r });
            let r = (0, n(53548).createContext)(null);
        },
        63543: (e, t, n) => {
            n.d(t, { m: () => r });
            let r = (0, n(53548).createContext)(void 0);
        },
        65338: (e, t, n) => {
            n.d(t, { a: () => m });
            var r = n(88800),
                a = n(53548),
                s = n(62939),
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
                        [m, h] = (0, a.useState)(() => {
                            let e = new p(i.createScreenSession().screenViewUuid, i);
                            return { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: r }) => {
                            let { hash: s } = (0, u.g)(),
                                i = (0, a.useRef)(void 0);
                            (0, a.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === i.current) {
                                    let { href: e, search: t } = window.location;
                                    i.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let a = i.current;
                                a &&
                                    n &&
                                    s &&
                                    ((i.current = null),
                                    (0, c.ID)(e, {
                                        pageId: o.AppScreen.Link,
                                        from: o.AppScreen.Link,
                                        to: r,
                                        hash: s,
                                        deepLink: a,
                                        entityType: o.EntityTypes.Deeplink,
                                        entityId: o.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, n, r]);
                        })({ client: i, enabled: t, isScreenReady: d, to: n.pageId }),
                        m.client !== i || m.input.pageId !== n.pageId || m.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new p(i.createScreenSession().screenViewUuid, i),
                            a = { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, t) : null, session: t };
                        return (h(a), (0, r.jsx)(s.k, { value: a, children: e }));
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
                        return (h(t), (0, r.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(s.k, { value: m, children: e });
                },
            );
        },
        67890: (e, t, n) => {
            n.d(t, { N: () => s });
            var r = n(53548),
                a = n(90796);
            let s = () => {
                let e = (0, r.useContext)(a.I);
                if (!e) throw Error('AnalyticsProvider is required');
                return e;
            };
        },
        69952: (e, t, n) => {
            n.d(t, { l: () => r });
            let r = (0, n(53548).createContext)(null);
        },
        74648: (e, t, n) => {
            n.d(t, { A: () => c });
            var r = n(88092),
                a = n(53548),
                s = n(3217),
                i = n(50987);
            function l(e) {
                var t = (0, i.A)(),
                    n = t.formatMessage,
                    r = t.textComponent,
                    s = void 0 === r ? a.Fragment : r,
                    l = e.id,
                    o = e.description,
                    c = e.defaultMessage,
                    u = e.values,
                    d = e.children,
                    p = e.tagName,
                    m = void 0 === p ? s : p,
                    h = n({ id: l, description: o, defaultMessage: c }, u, { ignoreTag: e.ignoreTag });
                return 'function' == typeof d ? d(Array.isArray(h) ? h : [h]) : m ? a.createElement(m, null, h) : a.createElement(a.Fragment, null, h);
            }
            l.displayName = 'FormattedMessage';
            var o = a.memo(l, function (e, t) {
                var n = e.values,
                    a = (0, r.__rest)(e, ['values']),
                    i = t.values,
                    l = (0, r.__rest)(t, ['values']);
                return (0, s.bN)(i, n) && (0, s.bN)(a, l);
            });
            o.displayName = 'MemoizedFormattedMessage';
            let c = o;
        },
        77451: (e, t, n) => {
            n.d(t, { Jt: () => s, TF: () => l, hZ: () => i });
            var r = function () {
                return (r =
                    Object.assign ||
                    function (e) {
                        for (var t, n = 1, r = arguments.length; n < r; n++)
                            for (var a in (t = arguments[n])) Object.prototype.hasOwnProperty.call(t, a) && (e[a] = t[a]);
                        return e;
                    }).apply(this, arguments);
            };
            function a(e, t) {
                if (!t) return '';
                var n = '; ' + e;
                return !0 === t ? n : n + '=' + t;
            }
            function s(e) {
                return (function (e) {
                    for (var t = {}, n = e ? e.split('; ') : [], r = 0; r < n.length; r++) {
                        var a = n[r].split('='),
                            s = a.slice(1).join('=');
                        '"' === s[0] && (s = s.slice(1, -1));
                        try {
                            t[decodeURIComponent(a[0])] = s.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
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
                                a('Expires', e.expires ? e.expires.toUTCString() : '') +
                                a('Domain', e.domain) +
                                a('Path', e.path) +
                                a('Secure', e.secure) +
                                a('SameSite', e.sameSite)
                            );
                        })(s));
            }
            function l(e, t) {
                i(e, '', r(r({}, t), { expires: -1 }));
            }
        },
        84429: (e, t, n) => {
            n.d(t, { c: () => a });
            var r = n(53548);
            function a(e) {
                let t = (0, r.useRef)({ stableFn: (...e) => t.current.callback(...e), callback: e });
                return (
                    (0, r.useInsertionEffect)(() => {
                        t.current.callback = e;
                    }),
                    t.current.stableFn
                );
            }
        },
        90796: (e, t, n) => {
            n.d(t, { I: () => r });
            let r = (0, n(53548).createContext)(null);
        },
        92009: (e, t, n) => {
            n.d(t, { B: () => a, n: () => r });
            let r = (e, t) => Object.assign(t, { analyticsCoverageMetadata: e }),
                a = (e, t) => Object.assign(t, { analyticsCoverageMetadata: e });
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
                        trackEvent: (r, a) => {
                            let s = { ...a, ...t.getGlobalParams(), ...n.getPlatformParams() };
                            e.trackEvent(r, s);
                        },
                    };
                }),
                !(function (e) {
                    ((e.Music = 'music'), (e.NotApplicable = 'not_applicable'));
                })(n || (t.MiniappConfig = n = {})));
        },
        94159: (e, t, n) => {
            n.d(t, { I: () => d });
            var r = n(53548),
                a = n(32384),
                s = n(92009),
                i = n(90796),
                l = n(6890),
                o = n(19025),
                c = n(58096),
                u = n(84429);
            let d = (0, s.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(i.I),
                    { hash: t } = (0, o.g)(),
                    { screen: n, tab: s } = (0, c.j)();
                return (0, u.c)((r) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, a.rw)(e, {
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
    },
]);

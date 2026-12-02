(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7629],
    {
        4638: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => l });
            var s = n(53548),
                r = n(92009),
                o = n(67890),
                i = n(59886),
                a = n(84429);
            let l = (0, r.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)(() => {
                    n?.started();
                });
            });
        },
        6087: (e, t, n) => {
            'use strict';
            n.d(t, { default: () => r.a });
            var s = n(76124),
                r = n.n(s);
        },
        17017: (e, t, n) => {
            'use strict';
            var s;
            (n.d(t, { Z: () => s }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(s || (s = {})));
        },
        19548: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => l });
            var s = n(53548),
                r = n(92009),
                o = n(19025),
                i = n(67890),
                a = n(59886);
            let l = (0, r.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, s.useRef)(!1),
                    n = (0, i.N)(),
                    { hash: r } = (0, o.g)(),
                    l = (0, a.w)(),
                    u = (0, s.useMemo)(() => (l ? n.createBlockReporter(l.snapshot) : null), [n, l]);
                (0, s.useEffect)(() => {
                    e && l && u && !t.current && u.loaded({ objectsCount: l.snapshot.block.objectsCount, viewUuid: l.block.loadedSession.start() }) && (t.current = !0);
                }, [e, r, u, l]);
            });
        },
        19840: (e, t, n) => {
            'use strict';
            (n.d(t, { G: () => r }), n(46606));
            var s = n(91136);
            class r extends s.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        19996: (e, t, n) => {
            'use strict';
            n.d(t, { F: () => c });
            var s = n(88800),
                r = n(53548),
                o = n(92009),
                i = n(62939),
                a = n(25356),
                l = n(67890);
            let u = (e, t, n) => {
                    let s = e.createBlockViewSession(),
                        r = !1;
                    return { claimLoadedSession: () => (r ? null : ((r = !0), s)), client: e, identity: t, loadedSession: s, screenSession: n };
                },
                c = (0, o.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: o, blockType: c, children: d, objectsCount: p }) => {
                        let h = (0, l.N)(),
                            f = (0, r.useContext)(i.k)?.session,
                            m = [e, c, n, o].join(':'),
                            [b, E] = (0, r.useState)(() => u(h, m, f));
                        (b.client !== h || b.identity !== m || b.screenSession !== f) && E(u(h, m, f));
                        let g = (0, r.useMemo)(
                            () => ({
                                claimLoadedSession: b.claimLoadedSession,
                                loadedSession: b.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: o, blockType: c, objectsCount: p },
                            }),
                            [e, t, n, o, c, p, b.claimLoadedSession, b.loadedSession],
                        );
                        return (0, s.jsx)(a.p, { value: g, children: d });
                    },
                );
        },
        20603: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorageInstance', {
                    enumerable: !0,
                    get: function () {
                        return s;
                    },
                }));
            let s = (0, n(94177).createAsyncLocalStorage)();
        },
        21867: () => {},
        23248: (e, t, n) => {
            'use strict';
            n.d(t, { B: () => u });
            var s = n(88800),
                r = n(53548),
                o = n(92009),
                i = n(25356),
                a = n(69952),
                l = n(67890);
            let u = (0, o.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: o, objectType: u }) => {
                    let c = (0, l.N)(),
                        d = (0, r.useContext)(i.p)?.loadedSession,
                        p = [u, t, n, o].join(':'),
                        [h, f] = (0, r.useState)(() => ({ client: c, identity: p, blockSession: d, viewSession: c.createBlockViewSession() }));
                    (h.client !== c || h.identity !== p || h.blockSession !== d) &&
                        f({ client: c, identity: p, blockSession: d, viewSession: c.createBlockViewSession() });
                    let m = (0, r.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: o, objectType: u }, viewSession: h.viewSession }),
                        [t, n, o, u, h.viewSession],
                    );
                    return (0, s.jsx)(a.l, { value: m, children: e });
                },
            );
        },
        29885: (e, t, n) => {
            'use strict';
            n.d(t, { T: () => r });
            var s = function () {
                    return (s =
                        Object.assign ||
                        function (e) {
                            for (var t, n = 1, s = arguments.length; n < s; n++)
                                for (var r in (t = arguments[n])) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
                            return e;
                        }).apply(this, arguments);
                },
                r = (function () {
                    function e(e, t, n) {
                        var r = this;
                        ((this.endVal = t),
                            (this.options = n),
                            (this.version = '2.8.1'),
                            (this.defaults = {
                                startVal: 0,
                                decimalPlaces: 0,
                                duration: 2,
                                useEasing: !0,
                                useGrouping: !0,
                                useIndianSeparators: !1,
                                smartEasingThreshold: 999,
                                smartEasingAmount: 333,
                                separator: ',',
                                decimal: '.',
                                prefix: '',
                                suffix: '',
                                enableScrollSpy: !1,
                                scrollSpyDelay: 200,
                                scrollSpyOnce: !1,
                            }),
                            (this.finalEndVal = null),
                            (this.useEasing = !0),
                            (this.countDown = !1),
                            (this.error = ''),
                            (this.startVal = 0),
                            (this.paused = !0),
                            (this.once = !1),
                            (this.count = function (e) {
                                r.startTime || (r.startTime = e);
                                var t = e - r.startTime;
                                ((r.remaining = r.duration - t),
                                    r.useEasing
                                        ? r.countDown
                                            ? (r.frameVal = r.startVal - r.easingFn(t, 0, r.startVal - r.endVal, r.duration))
                                            : (r.frameVal = r.easingFn(t, r.startVal, r.endVal - r.startVal, r.duration))
                                        : (r.frameVal = r.startVal + (r.endVal - r.startVal) * (t / r.duration)));
                                var n = r.countDown ? r.frameVal < r.endVal : r.frameVal > r.endVal;
                                ((r.frameVal = n ? r.endVal : r.frameVal),
                                    (r.frameVal = Number(r.frameVal.toFixed(r.options.decimalPlaces))),
                                    r.printValue(r.frameVal),
                                    t < r.duration
                                        ? (r.rAF = requestAnimationFrame(r.count))
                                        : null !== r.finalEndVal
                                          ? r.update(r.finalEndVal)
                                          : r.options.onCompleteCallback && r.options.onCompleteCallback());
                            }),
                            (this.formatNumber = function (e) {
                                var t,
                                    n,
                                    s,
                                    o = (Math.abs(e).toFixed(r.options.decimalPlaces) + '').split('.');
                                if (((t = o[0]), (n = o.length > 1 ? r.options.decimal + o[1] : ''), r.options.useGrouping)) {
                                    s = '';
                                    for (var i = 3, a = 0, l = 0, u = t.length; l < u; ++l)
                                        (r.options.useIndianSeparators && 4 === l && ((i = 2), (a = 1)),
                                            0 !== l && a % i == 0 && (s = r.options.separator + s),
                                            a++,
                                            (s = t[u - l - 1] + s));
                                    t = s;
                                }
                                return (
                                    r.options.numerals &&
                                        r.options.numerals.length &&
                                        ((t = t.replace(/[0-9]/g, function (e) {
                                            return r.options.numerals[+e];
                                        })),
                                        (n = n.replace(/[0-9]/g, function (e) {
                                            return r.options.numerals[+e];
                                        }))),
                                    (e < 0 ? '-' : '') + r.options.prefix + t + n + r.options.suffix
                                );
                            }),
                            (this.easeOutExpo = function (e, t, n, s) {
                                return (n * (1 - Math.pow(2, (-10 * e) / s)) * 1024) / 1023 + t;
                            }),
                            (this.options = s(s({}, this.defaults), n)),
                            (this.formattingFn = this.options.formattingFn ? this.options.formattingFn : this.formatNumber),
                            (this.easingFn = this.options.easingFn ? this.options.easingFn : this.easeOutExpo),
                            (this.startVal = this.validateValue(this.options.startVal)),
                            (this.frameVal = this.startVal),
                            (this.endVal = this.validateValue(t)),
                            (this.options.decimalPlaces = Math.max(this.options.decimalPlaces)),
                            this.resetDuration(),
                            (this.options.separator = String(this.options.separator)),
                            (this.useEasing = this.options.useEasing),
                            '' === this.options.separator && (this.options.useGrouping = !1),
                            (this.el = 'string' == typeof e ? document.getElementById(e) : e),
                            this.el ? this.printValue(this.startVal) : (this.error = '[CountUp] target is null or undefined'),
                            'undefined' != typeof window &&
                                this.options.enableScrollSpy &&
                                (this.error
                                    ? console.error(this.error, e)
                                    : ((window.onScrollFns = window.onScrollFns || []),
                                      window.onScrollFns.push(function () {
                                          return r.handleScroll(r);
                                      }),
                                      (window.onscroll = function () {
                                          window.onScrollFns.forEach(function (e) {
                                              return e();
                                          });
                                      }),
                                      this.handleScroll(this))));
                    }
                    return (
                        (e.prototype.handleScroll = function (e) {
                            if (e && window && !e.once) {
                                var t = window.innerHeight + window.scrollY,
                                    n = e.el.getBoundingClientRect(),
                                    s = n.top + window.pageYOffset,
                                    r = n.top + n.height + window.pageYOffset;
                                r < t && r > window.scrollY && e.paused
                                    ? ((e.paused = !1),
                                      setTimeout(function () {
                                          return e.start();
                                      }, e.options.scrollSpyDelay),
                                      e.options.scrollSpyOnce && (e.once = !0))
                                    : (window.scrollY > r || s > t) && !e.paused && e.reset();
                            }
                        }),
                        (e.prototype.determineDirectionAndSmartEasing = function () {
                            var e = this.finalEndVal ? this.finalEndVal : this.endVal;
                            if (((this.countDown = this.startVal > e), Math.abs(e - this.startVal) > this.options.smartEasingThreshold && this.options.useEasing)) {
                                this.finalEndVal = e;
                                var t = this.countDown ? 1 : -1;
                                ((this.endVal = e + t * this.options.smartEasingAmount), (this.duration = this.duration / 2));
                            } else ((this.endVal = e), (this.finalEndVal = null));
                            null !== this.finalEndVal ? (this.useEasing = !1) : (this.useEasing = this.options.useEasing);
                        }),
                        (e.prototype.start = function (e) {
                            this.error ||
                                (this.options.onStartCallback && this.options.onStartCallback(),
                                e && (this.options.onCompleteCallback = e),
                                this.duration > 0
                                    ? (this.determineDirectionAndSmartEasing(), (this.paused = !1), (this.rAF = requestAnimationFrame(this.count)))
                                    : this.printValue(this.endVal));
                        }),
                        (e.prototype.pauseResume = function () {
                            (this.paused
                                ? ((this.startTime = null),
                                  (this.duration = this.remaining),
                                  (this.startVal = this.frameVal),
                                  this.determineDirectionAndSmartEasing(),
                                  (this.rAF = requestAnimationFrame(this.count)))
                                : cancelAnimationFrame(this.rAF),
                                (this.paused = !this.paused));
                        }),
                        (e.prototype.reset = function () {
                            (cancelAnimationFrame(this.rAF),
                                (this.paused = !0),
                                this.resetDuration(),
                                (this.startVal = this.validateValue(this.options.startVal)),
                                (this.frameVal = this.startVal),
                                this.printValue(this.startVal));
                        }),
                        (e.prototype.update = function (e) {
                            (cancelAnimationFrame(this.rAF),
                                (this.startTime = null),
                                (this.endVal = this.validateValue(e)),
                                this.endVal !== this.frameVal &&
                                    ((this.startVal = this.frameVal),
                                    null == this.finalEndVal && this.resetDuration(),
                                    (this.finalEndVal = null),
                                    this.determineDirectionAndSmartEasing(),
                                    (this.rAF = requestAnimationFrame(this.count))));
                        }),
                        (e.prototype.printValue = function (e) {
                            var t;
                            if (this.el) {
                                var n = this.formattingFn(e);
                                (null == (t = this.options.plugin) ? void 0 : t.render)
                                    ? this.options.plugin.render(this.el, n)
                                    : 'INPUT' === this.el.tagName
                                      ? (this.el.value = n)
                                      : 'text' === this.el.tagName || 'tspan' === this.el.tagName
                                        ? (this.el.textContent = n)
                                        : (this.el.innerHTML = n);
                            }
                        }),
                        (e.prototype.ensureNumber = function (e) {
                            return 'number' == typeof e && !isNaN(e);
                        }),
                        (e.prototype.validateValue = function (e) {
                            var t = Number(e);
                            return this.ensureNumber(t) ? t : ((this.error = '[CountUp] invalid start or end value: '.concat(e)), null);
                        }),
                        (e.prototype.resetDuration = function () {
                            ((this.startTime = null), (this.duration = 1e3 * Number(this.options.duration)), (this.remaining = this.duration));
                        }),
                        e
                    );
                })();
        },
        37531: (e, t, n) => {
            'use strict';
            function s(e) {
                let { reason: t, children: n } = e;
                return n;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'BailoutToCSR', {
                    enumerable: !0,
                    get: function () {
                        return s;
                    },
                }),
                n(36271));
        },
        39882: (e, t, n) => {
            'use strict';
            n.d(t, { s: () => o });
            var s = n(53548),
                r = n(90796);
            let o = () => {
                let e = (0, s.useContext)(r.I);
                return (0, s.useMemo)(() => (e ? { evgenInstance: e } : null), [e]);
            };
        },
        45149: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => l });
            var s = n(53548),
                r = n(92009),
                o = n(67890),
                i = n(59886),
                a = n(84429);
            let l = (0, r.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: r = !0, onVisibilityChange: l, threshold: u = 0.8 } = e,
                    c = (0, o.N)(),
                    d = (0, i.w)(),
                    p = d?.object,
                    h = d?.block.claimLoadedSession,
                    f = !!d,
                    m = (0, a.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? c.createBlockReporter(d.snapshot) : null)),
                    b = (0, s.useRef)(t),
                    E = (0, s.useRef)(l),
                    [g, S] = (0, s.useState)(null),
                    v = (0, a.c)((e) => S(e));
                ((b.current = t), (E.current = l));
                let V = !!t;
                return (
                    (0, s.useEffect)(() => {
                        if (!r || !g || !p || 'string' != typeof p.scope.objectId || !h || !f || (!V && !g.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            s = null,
                            o = null,
                            i = () => {
                                o && (clearTimeout(o), (o = null));
                                let e = t?.hide();
                                (p.activeViewSession === t && (p.activeViewSession = null), (t = null), e && (s?.hidden({ viewUuid: e }), E.current?.(!1)), (s = null));
                            },
                            a = (
                                b.current ??
                                ((e, t, n) => {
                                    let s = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!s) throw Error('IntersectionObserver is not available');
                                    return new s(e, t);
                                })
                            )(
                                (r) => {
                                    e ||
                                        r.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= u)) return void i();
                                            o ||
                                                t?.isVisible ||
                                                (o = setTimeout(() => {
                                                    o = null;
                                                    let e = m(p, h);
                                                    if (!e) return;
                                                    ((t ??= h() ?? p.viewSession), (p.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((s = e), e.showed({ viewUuid: n }), E.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: u },
                                g,
                            );
                        return (
                            a.observe(g),
                            () => {
                                ((e = !0), i(), a.unobserve(g), a.disconnect());
                            }
                        );
                    }, [g, h, p, n, r, V, u, f, m]),
                    v
                );
            });
        },
        46606: (e, t, n) => {
            'use strict';
            var s;
            (n.d(t, { X: () => s }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(s || (s = {})));
        },
        59886: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => c });
            var s = n(53548),
                r = n(25356),
                o = n(905),
                i = n(69952),
                a = n(62939),
                l = n(55490),
                u = n(6890);
            let c = () => {
                let e = (0, s.useContext)(a.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, s.useContext)(l.F) ?? u.Ve,
                    c = (0, s.useContext)(o.S),
                    d = (0, s.useContext)(r.p),
                    p = (0, s.useContext)(i.l),
                    h = (0, s.useMemo)(() => (t && d ? { block: d.scope, filter: c, object: p?.scope ?? null, screen: t, tab: n } : null), [d, c, p, t, n]);
                return (0, s.useMemo)(() => (d && h ? { block: d, object: p, snapshot: h } : null), [d, p, h]);
            };
        },
        60527: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'default', {
                    enumerable: !0,
                    get: function () {
                        return l;
                    },
                }));
            let s = n(88800),
                r = n(53548),
                o = n(37531);
            function i(e) {
                return { default: e && 'default' in e ? e.default : e };
            }
            n(68326);
            let a = { loader: () => Promise.resolve(i(() => null)), loading: null, ssr: !0 },
                l = function (e) {
                    let t = { ...a, ...e },
                        n = (0, r.lazy)(() => t.loader().then(i)),
                        l = t.loading;
                    function u(e) {
                        let i = l ? (0, s.jsx)(l, { isLoading: !0, pastDelay: !0, error: null }) : null,
                            a = !t.ssr || !!t.loading,
                            u = a ? r.Suspense : r.Fragment,
                            c = t.ssr
                                ? (0, s.jsxs)(s.Fragment, { children: [null, (0, s.jsx)(n, { ...e })] })
                                : (0, s.jsx)(o.BailoutToCSR, { reason: 'next/dynamic', children: (0, s.jsx)(n, { ...e }) });
                        return (0, s.jsx)(u, { ...(a ? { fallback: i } : {}), children: c });
                    }
                    return ((u.displayName = 'LoadableComponent'), u);
                };
        },
        67618: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => l });
            var s = n(53548),
                r = n(92009),
                o = n(67890),
                i = n(59886),
                a = n(84429);
            let l = (0, r.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        68326: (e, t, n) => {
            'use strict';
            function s(e) {
                let { moduleIds: t } = e;
                return null;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'PreloadChunks', {
                    enumerable: !0,
                    get: function () {
                        return s;
                    },
                }),
                n(88800),
                n(53405),
                n(96669),
                n(86900));
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function n(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function s(e) {
                var s = [];
                return (function e(r) {
                    if (null === r || 'object' != typeof r) return r;
                    if (-1 !== s.indexOf(r)) return '[Circular]';
                    if ((s.push(r), 'function' == typeof r.toJSON))
                        try {
                            var o = e(r.toJSON());
                            return (s.pop(), o);
                        } catch (e) {
                            return n(e);
                        }
                    if (Array.isArray(r)) {
                        var i = r.map(e);
                        return (s.pop(), i);
                    }
                    var a = Object.keys(r).reduce(function (s, o) {
                        return (
                            (s[o] = e(
                                (function (e, s) {
                                    if (t.call(e, s))
                                        try {
                                            return e[s];
                                        } catch (e) {
                                            return n(e);
                                        }
                                    return e[s];
                                })(r, o),
                            )),
                            s
                        );
                    }, {});
                    return (s.pop(), a);
                })(e);
            }
            ((e.exports = function (e, t, n) {
                return JSON.stringify(s(e), t, n);
            }),
                (e.exports.ensureProperties = s));
        },
        76124: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'default', {
                    enumerable: !0,
                    get: function () {
                        return r;
                    },
                }));
            let s = n(70405)._(n(60527));
            function r(e, t) {
                var n;
                let r = {};
                'function' == typeof e && (r.loader = e);
                let o = { ...r, ...t };
                return (0, s.default)({ ...o, modules: null == (n = o.loadableGenerated) ? void 0 : n.modules });
            }
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        89916: (e, t, n) => {
            'use strict';
            n.d(t, { GX: () => o.G, X1: () => s.X, m5: () => r.m });
            var s = n(46606),
                r = n(91136),
                o = n(19840);
            n(17017);
        },
        91136: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => r });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: r = {}, ...o } = t,
                        i = e || 'Internal error';
                    (super(i, o), (this.message = i), (this.code = n), (this.data = r), (this.stack = Error(i).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
            class r extends s {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...n } = {}) {
                    (super(e, { code: t, ...n }), Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        94177: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var n in t) Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
                })(t, {
                    bindSnapshot: function () {
                        return i;
                    },
                    createAsyncLocalStorage: function () {
                        return o;
                    },
                    createSnapshot: function () {
                        return a;
                    },
                }));
            let n = Object.defineProperty(Error('Invariant: AsyncLocalStorage accessed in runtime where it is not available'), '__NEXT_ERROR_CODE', {
                value: 'E504',
                enumerable: !1,
                configurable: !0,
            });
            class s {
                disable() {
                    throw n;
                }
                getStore() {}
                run() {
                    throw n;
                }
                exit() {
                    throw n;
                }
                enterWith() {
                    throw n;
                }
                static bind(e) {
                    return e;
                }
            }
            let r = 'undefined' != typeof globalThis && globalThis.AsyncLocalStorage;
            function o() {
                return r ? new r() : new s();
            }
            function i(e) {
                return r ? r.bind(e) : s.bind(e);
            }
            function a() {
                return r
                    ? r.snapshot()
                    : function (e, ...t) {
                          return e(...t);
                      };
            }
        },
        94854: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => l });
            var s = n(53548),
                r = n(92009),
                o = n(67890),
                i = n(59886),
                a = n(84429);
            let l = (0, r.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)((e) => {
                    t?.object && n && n.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        96669: (e, t, n) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorage', {
                    enumerable: !0,
                    get: function () {
                        return s.workAsyncStorageInstance;
                    },
                }));
            let s = n(20603);
        },
    },
]);

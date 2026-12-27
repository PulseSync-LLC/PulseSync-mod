'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7592],
    {
        16018: (e, t, n) => {
            n.d(t, { U: () => i, q: () => s });
            var s = {
                    get: function (e, t) {
                        if (null != e) return e[t];
                    },
                    keys: function (e) {
                        return null == e ? [] : Object.keys(e);
                    },
                },
                i = {
                    set: function (e, t, n) {
                        null != e && (e[t] = n);
                    },
                };
        },
        47592: (e, t, n) => {
            n.d(t, { initBrowserTraces: () => L });
            var s = n(78763),
                i = n(52490),
                r = n(16018),
                a = n(88223),
                o = n(77107);
            class u {
                export(e, t) {
                    return this._sendSpans(e, t);
                }
                shutdown() {
                    return (this._sendSpans([]), this.forceFlush());
                }
                forceFlush() {
                    return Promise.resolve();
                }
                _exportInfo(e) {
                    return {
                        resource: { attributes: e.resource.attributes },
                        instrumentationScope: e.instrumentationScope,
                        traceId: e.spanContext().traceId,
                        parentSpanContext: e.parentSpanContext,
                        traceState: e.spanContext().traceState?.serialize(),
                        name: e.name,
                        id: e.spanContext().spanId,
                        kind: e.kind,
                        timestamp: (0, a.w_)(e.startTime),
                        duration: (0, a.w_)(e.duration),
                        attributes: e.attributes,
                        status: e.status,
                        events: e.events,
                        links: e.links,
                    };
                }
                _sendSpans(e, t) {
                    for (let t of e) console.dir(this._exportInfo(t), { depth: 3 });
                    if (t) return t({ code: o.V.SUCCESS });
                }
            }
            class h {
                _finishedSpans = [];
                _stopped = !1;
                export(e, t) {
                    if (this._stopped) return t({ code: o.V.FAILED, error: Error('Exporter has been stopped') });
                    (this._finishedSpans.push(...e), setTimeout(() => t({ code: o.V.SUCCESS }), 0));
                }
                shutdown() {
                    return ((this._stopped = !0), (this._finishedSpans = []), this.forceFlush());
                }
                forceFlush() {
                    return Promise.resolve();
                }
                reset() {
                    this._finishedSpans = [];
                }
                getFinishedSpans() {
                    return this._finishedSpans;
                }
            }
            var p = n(29518),
                l = n(84625),
                c = n(62413),
                d = n(91618);
            class _ {
                _exporter;
                _shutdownOnce;
                _pendingExports;
                constructor(e) {
                    ((this._exporter = e), (this._shutdownOnce = new l.I(this._shutdown, this)), (this._pendingExports = new Set()));
                }
                async forceFlush() {
                    (await Promise.all(Array.from(this._pendingExports)), this._exporter.forceFlush && (await this._exporter.forceFlush()));
                }
                onStart(e, t) {}
                onEnd(e) {
                    if (this._shutdownOnce.isCalled || (e.spanContext().traceFlags & p.X.SAMPLED) == 0) return;
                    let t = this._doExport(e).catch((e) => (0, c.s)(e));
                    (this._pendingExports.add(t), t.finally(() => this._pendingExports.delete(t)));
                }
                async _doExport(e) {
                    e.resource.asyncAttributesPending && (await e.resource.waitForAsyncAttributes?.());
                    let t = await d.mM._export(this._exporter, [e]);
                    if (t.code !== o.V.SUCCESS) throw t.error ?? Error(`SimpleSpanProcessor: span export failed (status ${t})`);
                }
                shutdown() {
                    return this._shutdownOnce.call();
                }
                _shutdown() {
                    return this._exporter.shutdown();
                }
            }
            var m = n(85853),
                x = n(95855),
                S = n(79306),
                f = n(51342);
            class b {
                _maxExportBatchSize;
                _maxQueueSize;
                _scheduledDelayMillis;
                _exportTimeoutMillis;
                _exporter;
                _isExporting = !1;
                _finishedSpans = [];
                _timer;
                _shutdownOnce;
                _droppedSpansCount = 0;
                constructor(e, t) {
                    ((this._exporter = e),
                        (this._maxExportBatchSize =
                            'number' == typeof t?.maxExportBatchSize ? t.maxExportBatchSize : ((0, S.Jk)('OTEL_BSP_MAX_EXPORT_BATCH_SIZE') ?? 512)),
                        (this._maxQueueSize = 'number' == typeof t?.maxQueueSize ? t.maxQueueSize : ((0, S.Jk)('OTEL_BSP_MAX_QUEUE_SIZE') ?? 2048)),
                        (this._scheduledDelayMillis =
                            'number' == typeof t?.scheduledDelayMillis ? t.scheduledDelayMillis : ((0, S.Jk)('OTEL_BSP_SCHEDULE_DELAY') ?? 5e3)),
                        (this._exportTimeoutMillis = 'number' == typeof t?.exportTimeoutMillis ? t.exportTimeoutMillis : ((0, S.Jk)('OTEL_BSP_EXPORT_TIMEOUT') ?? 3e4)),
                        (this._shutdownOnce = new l.I(this._shutdown, this)),
                        this._maxExportBatchSize > this._maxQueueSize &&
                            (m.s.warn(
                                'BatchSpanProcessor: maxExportBatchSize must be smaller or equal to maxQueueSize, setting maxExportBatchSize to match maxQueueSize',
                            ),
                            (this._maxExportBatchSize = this._maxQueueSize)));
                }
                forceFlush() {
                    return this._shutdownOnce.isCalled ? this._shutdownOnce.promise : this._flushAll();
                }
                onStart(e, t) {}
                onEnd(e) {
                    this._shutdownOnce.isCalled || ((e.spanContext().traceFlags & p.X.SAMPLED) != 0 && this._addToBuffer(e));
                }
                shutdown() {
                    return this._shutdownOnce.call();
                }
                _shutdown() {
                    return Promise.resolve()
                        .then(() => this.onShutdown())
                        .then(() => this._flushAll())
                        .then(() => this._exporter.shutdown());
                }
                _addToBuffer(e) {
                    if (this._finishedSpans.length >= this._maxQueueSize) {
                        (0 === this._droppedSpansCount && m.s.debug('maxQueueSize reached, dropping spans'), this._droppedSpansCount++);
                        return;
                    }
                    (this._droppedSpansCount > 0 && (m.s.warn(`Dropped ${this._droppedSpansCount} spans because maxQueueSize reached`), (this._droppedSpansCount = 0)),
                        this._finishedSpans.push(e),
                        this._maybeStartTimer());
                }
                _flushAll() {
                    return new Promise((e, t) => {
                        let n = [],
                            s = Math.ceil(this._finishedSpans.length / this._maxExportBatchSize);
                        for (let e = 0; e < s; e++) n.push(this._flushOneBatch());
                        Promise.all(n)
                            .then(() => {
                                e();
                            })
                            .catch(t);
                    });
                }
                _flushOneBatch() {
                    return (this._clearTimer(), 0 === this._finishedSpans.length)
                        ? Promise.resolve()
                        : new Promise((e, t) => {
                              let n = setTimeout(() => {
                                  t(Error('Timeout'));
                              }, this._exportTimeoutMillis);
                              x._.with((0, f.M1)(x._.active()), () => {
                                  let s;
                                  this._finishedSpans.length <= this._maxExportBatchSize
                                      ? ((s = this._finishedSpans), (this._finishedSpans = []))
                                      : (s = this._finishedSpans.splice(0, this._maxExportBatchSize));
                                  let i = () =>
                                          this._exporter.export(s, (s) => {
                                              (clearTimeout(n), s.code === o.V.SUCCESS ? e() : t(s.error ?? Error('BatchSpanProcessor: span export failed')));
                                          }),
                                      r = null;
                                  for (let e = 0, t = s.length; e < t; e++) {
                                      let t = s[e];
                                      t.resource.asyncAttributesPending && t.resource.waitForAsyncAttributes && (r ??= []).push(t.resource.waitForAsyncAttributes());
                                  }
                                  null === r
                                      ? i()
                                      : Promise.all(r).then(i, (e) => {
                                            ((0, c.s)(e), t(e));
                                        });
                              });
                          });
                }
                _maybeStartTimer() {
                    if (this._isExporting) return;
                    let e = () => {
                        ((this._isExporting = !0),
                            this._flushOneBatch()
                                .finally(() => {
                                    ((this._isExporting = !1), this._finishedSpans.length > 0 && (this._clearTimer(), this._maybeStartTimer()));
                                })
                                .catch((e) => {
                                    ((this._isExporting = !1), (0, c.s)(e));
                                }));
                    };
                    if (this._finishedSpans.length >= this._maxExportBatchSize) return e();
                    void 0 === this._timer && ((this._timer = setTimeout(() => e(), this._scheduledDelayMillis)), 'number' != typeof this._timer && this._timer.unref());
                }
                _clearTimer() {
                    void 0 !== this._timer && (clearTimeout(this._timer), (this._timer = void 0));
                }
            }
            class w extends b {
                _visibilityChangeListener;
                _pageHideListener;
                constructor(e, t) {
                    (super(e, t), this.onInit(t));
                }
                onInit(e) {
                    e?.disableAutoFlushOnDocumentHide !== !0 &&
                        'undefined' != typeof document &&
                        ((this._visibilityChangeListener = () => {
                            'hidden' === document.visibilityState &&
                                this.forceFlush().catch((e) => {
                                    (0, c.s)(e);
                                });
                        }),
                        (this._pageHideListener = () => {
                            this.forceFlush().catch((e) => {
                                (0, c.s)(e);
                            });
                        }),
                        document.addEventListener('visibilitychange', this._visibilityChangeListener),
                        document.addEventListener('pagehide', this._pageHideListener));
                }
                onShutdown() {
                    'undefined' != typeof document &&
                        (this._visibilityChangeListener && document.removeEventListener('visibilitychange', this._visibilityChangeListener),
                        this._pageHideListener && document.removeEventListener('pagehide', this._pageHideListener));
                }
            }
            var C = n(97778),
                E = n(55818),
                g = n(77728);
            function v(e, t) {
                let n = (255 & e) | 256;
                return (t && (n |= 512), n);
            }
            var y = n(99240);
            let T = {
                serializeRequest: (e) => {
                    let t = {
                        resourceSpans: (function (e, t) {
                            let n = (function (e) {
                                    let t = new Map();
                                    for (let n of e) {
                                        let e = t.get(n.resource);
                                        e || ((e = new Map()), t.set(n.resource, e));
                                        let s = `${n.instrumentationScope.name}@${n.instrumentationScope.version || ''}:${n.instrumentationScope.schemaUrl || ''}`,
                                            i = e.get(s);
                                        (i || ((i = []), e.set(s, i)), i.push(n));
                                    }
                                    return t;
                                })(e),
                                s = [],
                                i = n.entries(),
                                r = i.next();
                            for (; !r.done;) {
                                let [e, n] = r.value,
                                    a = [],
                                    o = n.values(),
                                    u = o.next();
                                for (; !u.done;) {
                                    let e = u.value;
                                    if (e.length > 0) {
                                        let n = e.map((e) =>
                                            (function (e, t) {
                                                let n = e.spanContext(),
                                                    s = e.status,
                                                    i = e.parentSpanContext?.spanId ? t.encodeSpanContext(e.parentSpanContext?.spanId) : void 0;
                                                return {
                                                    traceId: t.encodeSpanContext(n.traceId),
                                                    spanId: t.encodeSpanContext(n.spanId),
                                                    parentSpanId: i,
                                                    traceState: n.traceState?.serialize(),
                                                    name: e.name,
                                                    kind: null == e.kind ? 0 : e.kind + 1,
                                                    startTimeUnixNano: t.encodeHrTime(e.startTime),
                                                    endTimeUnixNano: t.encodeHrTime(e.endTime),
                                                    attributes: (0, g.Zs)(e.attributes, t),
                                                    droppedAttributesCount: e.droppedAttributesCount,
                                                    events: e.events.map((e) => {
                                                        var n, s;
                                                        return (
                                                            (n = e),
                                                            (s = t),
                                                            {
                                                                attributes: n.attributes ? (0, g.Zs)(n.attributes, s) : [],
                                                                name: n.name,
                                                                timeUnixNano: s.encodeHrTime(n.time),
                                                                droppedAttributesCount: n.droppedAttributesCount || 0,
                                                            }
                                                        );
                                                    }),
                                                    droppedEventsCount: e.droppedEventsCount,
                                                    status: { code: s.code, message: s.message },
                                                    links: e.links.map((e) => {
                                                        var n, s;
                                                        return (
                                                            (n = e),
                                                            (s = t),
                                                            {
                                                                attributes: n.attributes ? (0, g.Zs)(n.attributes, s) : [],
                                                                spanId: s.encodeSpanContext(n.context.spanId),
                                                                traceId: s.encodeSpanContext(n.context.traceId),
                                                                traceState: n.context.traceState?.serialize(),
                                                                droppedAttributesCount: n.droppedAttributesCount || 0,
                                                                flags: v(n.context.traceFlags, n.context.isRemote),
                                                            }
                                                        );
                                                    }),
                                                    droppedLinksCount: e.droppedLinksCount,
                                                    flags: v(n.traceFlags, e.parentSpanContext?.isRemote),
                                                };
                                            })(e, t),
                                        );
                                        a.push({ scope: (0, g.d1)(e[0].instrumentationScope), spans: n, schemaUrl: e[0].instrumentationScope.schemaUrl });
                                    }
                                    u = o.next();
                                }
                                let h = (0, g.Zg)(e, t),
                                    p = { resource: h, scopeSpans: a, schemaUrl: h.schemaUrl };
                                (s.push(p), (r = i.next()));
                            }
                            return s;
                        })(e, y.w9),
                    };
                    return new TextEncoder().encode(JSON.stringify(t));
                },
                deserializeResponse: (e) => {
                    if (0 === e.length) return {};
                    let t = new TextDecoder();
                    try {
                        return JSON.parse(t.decode(e));
                    } catch (e) {
                        return (m.s.warn(`Failed to parse trace export response: ${e.message}. Returning empty response`), {});
                    }
                },
            };
            var z = n(83081);
            class A extends E.S {
                constructor(e = {}) {
                    super((0, z.M)(e, T, 'v1/traces', { 'Content-Type': 'application/json' }));
                }
            }
            var B = class extends C.D {
                defaultContext;
                constructor(e = i.l) {
                    (super(), (this.defaultContext = e));
                }
                active() {
                    let e = super.active();
                    return e === i.l ? this.defaultContext : e;
                }
                enable() {
                    return super.enable();
                }
                disable() {
                    return super.disable();
                }
            };
            async function L(e, t, a) {
                let { WebTracerProvider: o } = await n.e(5966).then(n.bind(n, 45966)),
                    { W3CTraceContextPropagator: p } = await Promise.resolve().then(n.bind(n, 91618)),
                    l = new p(),
                    c = a ? l.extract(i.l, { traceparent: a }, r.q) : i.l,
                    d = (function (e) {
                        let t;
                        switch (e.type) {
                            case 'otlp':
                                t = new A({ url: e.url, headers: (0, s.t)(e.auth) });
                                break;
                            case 'console':
                                t = new u();
                                break;
                            case 'in-memory':
                                t = new h();
                                break;
                            default:
                                return;
                        }
                        return !1 === e.batch ? new _(t) : new w(t, 'object' == typeof e.batch ? e.batch : void 0);
                    })(t),
                    m = new o({ resource: e, spanProcessors: d ? [d] : [] });
                return (m.register({ contextManager: new B(c), propagator: l }), m);
            }
        },
        78763: (e, t, n) => {
            n.d(t, { t: () => s });
            function s({ key: e, project: t, cluster: n, service: s }) {
                return { Authorization: `Application-Key ${e}`, 'x-monium-project': t, 'x-monium-cluster': n, 'x-monium-service': s };
            }
        },
        97778: (e, t, n) => {
            n.d(t, { D: () => i });
            var s = n(52490);
            class i {
                _enabled = !1;
                _currentContext = s.l;
                _bindFunction(e = s.l, t) {
                    let n = this,
                        i = function (...s) {
                            return n.with(e, () => t.apply(this, s));
                        };
                    return (Object.defineProperty(i, 'length', { enumerable: !1, configurable: !0, writable: !1, value: t.length }), i);
                }
                active() {
                    return this._currentContext;
                }
                bind(e, t) {
                    return (void 0 === e && (e = this.active()), 'function' == typeof t) ? this._bindFunction(e, t) : t;
                }
                disable() {
                    return ((this._currentContext = s.l), (this._enabled = !1), this);
                }
                enable() {
                    return (this._enabled || ((this._enabled = !0), (this._currentContext = s.l)), this);
                }
                with(e, t, n, ...i) {
                    let r = this._currentContext;
                    this._currentContext = e || s.l;
                    try {
                        return t.call(n, ...i);
                    } finally {
                        this._currentContext = r;
                    }
                }
            }
        },
    },
]);

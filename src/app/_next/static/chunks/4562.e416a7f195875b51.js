'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4562],
    {
        14562: (e, t, r) => {
            r.d(t, { initBrowserLogs: () => $ });
            var s = r(73267),
                o = r(78763),
                i = r(77096),
                n = r(89525),
                a = r(77107),
                u = r(55818),
                c = r(77728),
                l = r(99240),
                h = r(85853);
            let d = {
                serializeRequest: (e) => {
                    let t = {
                        resourceLogs: (function (e, t) {
                            return Array.from(
                                (function (e) {
                                    let t = new Map();
                                    for (let r of e) {
                                        let {
                                                resource: e,
                                                instrumentationScope: { name: s, version: o = '', schemaUrl: i = '' },
                                            } = r,
                                            n = t.get(e);
                                        n || ((n = new Map()), t.set(e, n));
                                        let a = `${s}@${o}:${i}`,
                                            u = n.get(a);
                                        (u || ((u = []), n.set(a, u)), u.push(r));
                                    }
                                    return t;
                                })(e),
                                ([e, r]) => {
                                    let s = (0, c.Zg)(e, t);
                                    return {
                                        resource: s,
                                        scopeLogs: Array.from(r, ([, e]) => ({
                                            scope: (0, c.d1)(e[0].instrumentationScope),
                                            logRecords: e.map((e) => {
                                                var r, s, o, i;
                                                return (
                                                    (r = e),
                                                    {
                                                        timeUnixNano: (s = t).encodeHrTime(r.hrTime),
                                                        observedTimeUnixNano: s.encodeHrTime(r.hrTimeObserved),
                                                        severityNumber: r.severityNumber,
                                                        severityText: r.severityText,
                                                        body: (0, c.Ff)(r.body, s),
                                                        eventName: r.eventName,
                                                        attributes: ((o = r.attributes), (i = s), Object.keys(o).map((e) => (0, c.EB)(e, o[e], i))),
                                                        droppedAttributesCount: r.droppedAttributesCount,
                                                        flags: r.spanContext?.traceFlags,
                                                        traceId: s.encodeOptionalSpanContext(r.spanContext?.traceId),
                                                        spanId: s.encodeOptionalSpanContext(r.spanContext?.spanId),
                                                    }
                                                );
                                            }),
                                            schemaUrl: e[0].instrumentationScope.schemaUrl,
                                        })),
                                        schemaUrl: s.schemaUrl,
                                    };
                                },
                            );
                        })(e, l.w9),
                    };
                    return new TextEncoder().encode(JSON.stringify(t));
                },
                deserializeResponse: (e) => {
                    if (0 === e.length) return {};
                    let t = new TextDecoder();
                    try {
                        return JSON.parse(t.decode(e));
                    } catch (e) {
                        return (h.s.warn(`Failed to parse logs export response: ${e.message}. Returning empty response`), {});
                    }
                },
            };
            var g = r(83081);
            class m extends u.S {
                constructor(e = {}) {
                    super((0, g.M)(e, d, 'v1/logs', { 'Content-Type': 'application/json' }));
                }
            }
            var p = class extends s.t {
                    export(e, t) {
                        for (let t of e) this.print(t);
                        t({ code: a.V.SUCCESS });
                    }
                    print(e) {
                        let { severityNumber: t, severityText: r, body: s, resource: o } = e,
                            { [i.Mb]: n, ...a } = { ...o.attributes, ...e.attributes },
                            u = `color: #fff; padding: 0 4px; border-radius: 2px; background: ${this.colorByLevel(t)};`,
                            c = r ?? 'INFO',
                            l = this.logAnyValue(s);
                        if (!this.showAttributes || 0 === Object.keys(a).length)
                            return void console[this.createConsoleMethodByLevel(t)](
                                '%c%s%c %s',
                                u,
                                c,
                                '',
                                n
                                    ? `${l}
${n}`
                                    : l,
                            );
                        for (let [e, t] of (console.groupCollapsed('%c%s%c %s', u, c, '', l), n && console.log('%c%s', 'color: #d93025;', n), Object.entries(a)))
                            console.log('%c%s%c %s', 'color: #0e8a9c;', e, '', this.logAnyValue(t));
                        console.groupEnd();
                    }
                    colorByLevel(e = n.F.INFO) {
                        return e >= n.F.ERROR ? '#d93025' : e >= n.F.WARN ? '#b06000' : e >= n.F.INFO ? '#1a73e8' : e >= n.F.DEBUG ? '#0e8a9c' : '#8c8c8c';
                    }
                },
                b = (e) =>
                    'logRecordExporter' in e
                        ? e.logRecordExporter
                        : 'otlp' === e.type
                          ? new m({ url: e.url, headers: (0, o.t)(e.auth) })
                          : new p({ showAttributes: 'console' === e.type && e.showAttributes }),
                f = (e) => (0, s.r)(e, b),
                y = r(12990),
                _ = r(66832),
                v = r(87125),
                w = r(84625),
                L = r(95855),
                S = r(54625),
                C = r(76704),
                x = r(29518),
                R = r(88223);
            class A {
                hrTime;
                hrTimeObserved;
                spanContext;
                resource;
                instrumentationScope;
                attributes = {};
                _severityText;
                _severityNumber;
                _body;
                _eventName;
                _attributesCount = 0;
                _droppedAttributesCount = 0;
                _isReadonly = !1;
                _logRecordLimits;
                set severityText(e) {
                    this._isLogRecordReadonly() || (this._severityText = e);
                }
                get severityText() {
                    return this._severityText;
                }
                set severityNumber(e) {
                    this._isLogRecordReadonly() || (this._severityNumber = e);
                }
                get severityNumber() {
                    return this._severityNumber;
                }
                set body(e) {
                    this._isLogRecordReadonly() || (this._body = e);
                }
                get body() {
                    return this._body;
                }
                get eventName() {
                    return this._eventName;
                }
                set eventName(e) {
                    this._isLogRecordReadonly() || (this._eventName = e);
                }
                get droppedAttributesCount() {
                    return this._droppedAttributesCount;
                }
                constructor(e, t, r) {
                    let {
                            timestamp: s,
                            observedTimestamp: o,
                            eventName: i,
                            severityNumber: n,
                            severityText: a,
                            body: u,
                            attributes: c = {},
                            exception: l,
                            context: h,
                        } = r,
                        d = Date.now();
                    if (((this.hrTime = (0, R.KJ)(s ?? d)), (this.hrTimeObserved = (0, R.KJ)(o ?? d)), h)) {
                        let e = S.u.getSpanContext(h);
                        e && C.YA(e) && (this.spanContext = e);
                    }
                    ((this.severityNumber = n),
                        (this.severityText = a),
                        (this.body = u),
                        (this.resource = e.resource),
                        (this.instrumentationScope = t),
                        (this._logRecordLimits = e.logRecordLimits),
                        (this._eventName = i),
                        this.setAttributes(c),
                        null != l && this._setException(l));
                }
                setAttribute(e, t) {
                    if (this._isLogRecordReadonly()) return this;
                    if (0 === e.length) return (h.s.warn(`Invalid attribute key: ${e}`), this);
                    if (
                        !(function e(t, r) {
                            return (
                                !!(null == t || 'string' == typeof t || 'number' == typeof t || 'boolean' == typeof t || t instanceof Uint8Array) ||
                                ('object' == typeof t &&
                                    !r.has(t) &&
                                    ((r.add(t), Array.isArray(t))
                                        ? t.every((t) => e(t, r))
                                        : (t.constructor === Object || void 0 === t.constructor) && Object.values(t).every((t) => e(t, r))))
                            );
                        })(t, new WeakSet())
                    )
                        return (h.s.warn(`Invalid attribute value set for key: ${e}`), this);
                    let r = !Object.prototype.hasOwnProperty.call(this.attributes, e);
                    return (
                        r && this._attributesCount >= this._logRecordLimits.attributeCountLimit
                            ? (this._droppedAttributesCount++, 1 === this._droppedAttributesCount && h.s.warn('Dropping extra attributes.'))
                            : ((this.attributes[e] = this._truncateToSize(t)), r && this._attributesCount++),
                        this
                    );
                }
                setAttributes(e) {
                    for (let [t, r] of Object.entries(e)) this.setAttribute(t, r);
                    return this;
                }
                setBody(e) {
                    return ((this.body = e), this);
                }
                setEventName(e) {
                    return ((this.eventName = e), this);
                }
                setSeverityNumber(e) {
                    return ((this.severityNumber = e), this);
                }
                setSeverityText(e) {
                    return ((this.severityText = e), this);
                }
                _makeReadonly() {
                    this._isReadonly = !0;
                }
                _truncateToSize(e) {
                    let t = this._logRecordLimits.attributeValueLengthLimit;
                    if (t <= 0) return (h.s.warn(`Attribute value limit must be positive, got ${t}`), e);
                    if (null == e) return e;
                    if ('string' == typeof e) return this._truncateToLimitUtil(e, t);
                    if (e instanceof Uint8Array) return e;
                    if (Array.isArray(e)) return e.map((e) => this._truncateToSize(e));
                    if ('object' == typeof e) {
                        let t = {};
                        for (let [r, s] of Object.entries(e)) t[r] = this._truncateToSize(s);
                        return t;
                    }
                    return e;
                }
                _setException(e) {
                    let t = !1;
                    ('string' == typeof e || 'number' == typeof e
                        ? (Object.hasOwn(this.attributes, i.wL) || this.setAttribute(i.wL, String(e)), (t = !0))
                        : e &&
                          'object' == typeof e &&
                          (e.code
                              ? (Object.hasOwn(this.attributes, i.d6) || this.setAttribute(i.d6, e.code.toString()), (t = !0))
                              : e.name && (Object.hasOwn(this.attributes, i.d6) || this.setAttribute(i.d6, e.name), (t = !0)),
                          e.message && (Object.hasOwn(this.attributes, i.wL) || this.setAttribute(i.wL, e.message), (t = !0)),
                          e.stack && (Object.hasOwn(this.attributes, i.Mb) || this.setAttribute(i.Mb, e.stack), (t = !0))),
                        t || h.s.warn(`Failed to record an exception ${e}`));
                }
                _truncateToLimitUtil(e, t) {
                    return e.length <= t ? e : e.substring(0, t);
                }
                _isLogRecordReadonly() {
                    return (this._isReadonly && h.s.warn('Can not execute the operation on emitted log record'), this._isReadonly);
                }
            }
            class O {
                instrumentationScope;
                _sharedState;
                _loggerConfig;
                constructor(e, t) {
                    ((this.instrumentationScope = e), (this._sharedState = t), (this._loggerConfig = this._sharedState.getLoggerConfig(this.instrumentationScope)));
                }
                emit(e) {
                    let t = e.context || L._.active();
                    if (!this.enabled(e)) return;
                    let r = new A(this._sharedState, this.instrumentationScope, { context: t, ...e });
                    (this._sharedState.loggerMetrics.emitLog(), this._sharedState.activeProcessor.onEmit(r, t), r._makeReadonly());
                }
                enabled(e) {
                    let t = this._loggerConfig;
                    if (t.disabled) return !1;
                    let r = e?.severityNumber;
                    if ('number' == typeof r && r !== n.F.UNSPECIFIED && r < t.minimumSeverity) return !1;
                    let s = e?.context || L._.active();
                    if (t.traceBased) {
                        let e = S.u.getSpanContext(s);
                        if (e && (0, C.YA)(e) && (e.traceFlags & x.X.SAMPLED) !== x.X.SAMPLED) return !1;
                    }
                    let o = { context: s, instrumentationScope: this.instrumentationScope, severityNumber: e?.severityNumber, eventName: e?.eventName };
                    for (let e of this._sharedState.processors) if (!e.enabled || e.enabled(o)) return !0;
                    return !1;
                }
            }
            var T = r(72886);
            class N {
                forceFlush() {
                    return Promise.resolve();
                }
                onEmit(e, t) {}
                shutdown() {
                    return Promise.resolve();
                }
                enabled(e) {
                    return !1;
                }
            }
            class F extends Error {
                constructor(e) {
                    (super(e), Object.setPrototypeOf(this, F.prototype));
                }
            }
            class P {
                processors;
                forceFlushTimeoutMillis;
                constructor(e, t) {
                    ((this.processors = e), (this.forceFlushTimeoutMillis = t));
                }
                async forceFlush() {
                    let e = this.forceFlushTimeoutMillis;
                    await Promise.all(
                        this.processors.map((t) => {
                            var r;
                            let s;
                            return (
                                (r = t.forceFlush()),
                                Promise.race([
                                    r,
                                    new Promise(function (t, r) {
                                        s = setTimeout(function () {
                                            r(new F('Operation timed out.'));
                                        }, e);
                                    }),
                                ]).then(
                                    (e) => (clearTimeout(s), e),
                                    (e) => {
                                        throw (clearTimeout(s), e);
                                    },
                                )
                            );
                        }),
                    );
                }
                onEmit(e, t) {
                    this.processors.forEach((r) => r.onEmit(e, t));
                }
                async shutdown() {
                    await Promise.all(this.processors.map((e) => e.shutdown()));
                }
                enabled(e) {
                    for (let t of this.processors) if (!t.enabled || t.enabled(e)) return !0;
                    return !1;
                }
            }
            class E {
                createdLogs;
                constructor(e) {
                    this.createdLogs = e.createCounter('otel.sdk.log.created', {
                        unit: '{log_record}',
                        description: 'The number of logs submitted to enabled SDK Loggers.',
                    });
                }
                emitLog() {
                    this.createdLogs.add(1);
                }
            }
            let M = { disabled: !1, minimumSeverity: n.F.UNSPECIFIED, traceBased: !1 },
                j = () => ({ ...M });
            class k {
                loggers = new Map();
                activeProcessor;
                registeredLogRecordProcessors = [];
                resource;
                forceFlushTimeoutMillis;
                logRecordLimits;
                processors;
                loggerMetrics;
                _loggerConfigurator;
                _loggerConfigs = new Map();
                constructor(e, t, r, s, o, i) {
                    ((this.resource = e),
                        (this.forceFlushTimeoutMillis = t),
                        (this.logRecordLimits = r),
                        (this.processors = s),
                        s.length > 0
                            ? ((this.registeredLogRecordProcessors = s), (this.activeProcessor = new P(this.registeredLogRecordProcessors, this.forceFlushTimeoutMillis)))
                            : (this.activeProcessor = new N()),
                        (this._loggerConfigurator = o ?? j));
                    let n = i ? i.getMeter('@opentelemetry/sdk-logs', '0.218.0') : (0, T.Ac)();
                    this.loggerMetrics = new E(n);
                }
                getLoggerConfig(e) {
                    let t = `${e.name}@${e.version || ''}:${e.schemaUrl || ''}`,
                        r = this._loggerConfigs.get(t);
                    return (r || ((r = this._loggerConfigurator(e)), this._loggerConfigs.set(t, r)), r);
                }
            }
            class U {
                _shutdownOnce;
                _sharedState;
                constructor(e = {}) {
                    let t = {
                        resource: e.resource ?? (0, v.gk)(),
                        forceFlushTimeoutMillis: e.forceFlushTimeoutMillis ?? 3e4,
                        logRecordLimits: {
                            attributeCountLimit: e.logRecordLimits?.attributeCountLimit ?? 128,
                            attributeValueLengthLimit: e.logRecordLimits?.attributeValueLengthLimit ?? 1 / 0,
                        },
                        loggerConfigurator: e.loggerConfigurator ?? j,
                        processors: e.processors ?? [],
                        meterProvider: e.meterProvider,
                    };
                    ((this._sharedState = new k(t.resource, t.forceFlushTimeoutMillis, t.logRecordLimits, t.processors, t.loggerConfigurator, t.meterProvider)),
                        (this._shutdownOnce = new w.I(this._shutdown, this)));
                }
                getLogger(e, t, r) {
                    if (this._shutdownOnce.isCalled) return (h.s.warn('A shutdown LoggerProvider cannot provide a Logger'), _.G);
                    e || h.s.warn('Logger requested without instrumentation scope name.');
                    let s = e || 'unknown',
                        o = `${s}@${t || ''}:${r?.schemaUrl || ''}`;
                    return (
                        this._sharedState.loggers.has(o) || this._sharedState.loggers.set(o, new O({ name: s, version: t, schemaUrl: r?.schemaUrl }, this._sharedState)),
                        this._sharedState.loggers.get(o)
                    );
                }
                forceFlush() {
                    return this._shutdownOnce.isCalled
                        ? (h.s.warn('invalid attempt to force flush after LoggerProvider shutdown'), this._shutdownOnce.promise)
                        : this._sharedState.activeProcessor.forceFlush();
                }
                shutdown() {
                    return this._shutdownOnce.isCalled
                        ? (h.s.warn('shutdown may only be called once per LoggerProvider'), this._shutdownOnce.promise)
                        : this._shutdownOnce.call();
                }
                _shutdown() {
                    return this._sharedState.activeProcessor.shutdown();
                }
            }
            async function $(e, t, s) {
                let o = Array.isArray(t) ? t.map((e) => f(e)).filter((e) => !!e) : [f(t)].filter((e) => !!e);
                if (s) {
                    let { ObfuscatingLogRecordProcessor: e } = await r.e(6991).then(r.bind(r, 96991));
                    o.unshift(new e(s.searchers));
                }
                let i = new U({ resource: e, logRecordLimits: {}, processors: o });
                return (y.K9.setGlobalLoggerProvider(i), i);
            }
        },
        78763: (e, t, r) => {
            r.d(t, { t: () => s });
            function s({ key: e, project: t, cluster: r, service: s }) {
                return { Authorization: `Application-Key ${e}`, 'x-monium-project': t, 'x-monium-cluster': r, 'x-monium-service': s };
            }
        },
    },
]);

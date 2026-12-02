'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1736],
    {
        15489: (e, t, r) => {
            r.d(t, { t: () => i });
            function i({ key: e, project: t, cluster: r, service: i }) {
                return { Authorization: `Application-Key ${e}`, 'x-monium-project': t, 'x-monium-cluster': r, 'x-monium-service': i };
            }
        },
        51736: (e, t, r) => {
            r.d(t, { initBrowserMetrics: () => ec });
            var i = r(77107),
                s = r(20700);
            class a {
                _shutdown = !1;
                _temporalitySelector;
                constructor(e) {
                    this._temporalitySelector = e?.temporalitySelector ?? s.u;
                }
                export(e, t) {
                    return this._shutdown ? void t({ code: i.V.FAILED }) : a._sendMetrics(e, t);
                }
                forceFlush() {
                    return Promise.resolve();
                }
                selectAggregationTemporality(e) {
                    return this._temporalitySelector(e);
                }
                shutdown() {
                    return ((this._shutdown = !0), Promise.resolve());
                }
                static _sendMetrics(e, t) {
                    for (let t of e.scopeMetrics)
                        for (let e of t.metrics) console.dir({ descriptor: e.descriptor, dataPointType: e.dataPointType, dataPoints: e.dataPoints }, { depth: null });
                    t({ code: i.V.SUCCESS });
                }
            }
            var n = r(86650),
                o = r(72337),
                l = r(23733),
                c = class extends n.D {
                    selectAggregationTemporality(e) {
                        return e === o.O.COUNTER || e === o.O.OBSERVABLE_COUNTER ? l.h.DELTA : l.h.CUMULATIVE;
                    }
                },
                h = r(15489),
                u = r(28961),
                m = r(85853),
                g = r(72886),
                d = r(87125),
                _ = r(42195);
            class p {
                _registeredViews = [];
                addView(e) {
                    this._registeredViews.push(e);
                }
                findViews(e, t) {
                    return this._registeredViews.filter((r) => this._matchInstrument(r.instrumentSelector, e) && this._matchMeter(r.meterSelector, t));
                }
                _matchInstrument(e, t) {
                    return (void 0 === e.getType() || t.type === e.getType()) && e.getNameFilter().match(t.name) && e.getUnitFilter().match(t.unit);
                }
                _matchMeter(e, t) {
                    return (
                        e.getNameFilter().match(t.name) &&
                        (void 0 === t.version || e.getVersionFilter().match(t.version)) &&
                        (void 0 === t.schemaUrl || e.getSchemaUrlFilter().match(t.schemaUrl))
                    );
                }
            }
            var v = r(233);
            function S(e, t, r) {
                return (
                    y.test(e) || m.s.warn(`Invalid metric name: "${e}". The metric name should be a ASCII string with a length no greater than 255 characters.`),
                    { name: e, type: t, description: r?.description ?? '', unit: r?.unit ?? '', valueType: r?.valueType ?? v.e.DOUBLE, advice: r?.advice ?? {} }
                );
            }
            let y = /^[a-z][a-z0-9_.\-/]{0,254}$/i;
            var f = r(95855),
                w = r(88223);
            class b {
                _writableMetricStorage;
                _descriptor;
                constructor(e, t) {
                    ((this._writableMetricStorage = e), (this._descriptor = t));
                }
                _record(e, t = {}, r = f._.active()) {
                    if ('number' != typeof e) return void m.s.warn(`non-number value provided to metric ${this._descriptor.name}: ${e}`);
                    (this._descriptor.valueType !== v.e.INT ||
                        Number.isInteger(e) ||
                        (m.s.warn(`INT value type cannot accept a floating-point value for ${this._descriptor.name}, ignoring the fractional digits.`),
                        Number.isInteger((e = Math.trunc(e))))) &&
                        this._writableMetricStorage.record(e, t, r, (0, w.lg)(Date.now()));
                }
            }
            class M extends b {
                add(e, t, r) {
                    this._record(e, t, r);
                }
            }
            class C extends b {
                add(e, t, r) {
                    if (e < 0) return void m.s.warn(`negative value provided to counter ${this._descriptor.name}: ${e}`);
                    this._record(e, t, r);
                }
            }
            class A extends b {
                record(e, t, r) {
                    this._record(e, t, r);
                }
            }
            class T extends b {
                record(e, t, r) {
                    if (e < 0) return void m.s.warn(`negative value provided to histogram ${this._descriptor.name}: ${e}`);
                    this._record(e, t, r);
                }
            }
            class k {
                _metricStorages;
                _descriptor;
                _observableRegistry;
                constructor(e, t, r) {
                    ((this._descriptor = e), (this._metricStorages = t), (this._observableRegistry = r));
                }
                addCallback(e) {
                    this._observableRegistry.addCallback(e, this);
                }
                removeCallback(e) {
                    this._observableRegistry.removeCallback(e, this);
                }
            }
            class R extends k {}
            class U extends k {}
            class O extends k {}
            function $(e) {
                return e instanceof k;
            }
            class P {
                _meterSharedState;
                constructor(e) {
                    this._meterSharedState = e;
                }
                createGauge(e, t) {
                    let r = S(e, o.O.GAUGE, t);
                    return new A(this._meterSharedState.registerMetricStorage(r), r);
                }
                createHistogram(e, t) {
                    let r = S(e, o.O.HISTOGRAM, t);
                    return new T(this._meterSharedState.registerMetricStorage(r), r);
                }
                createCounter(e, t) {
                    let r = S(e, o.O.COUNTER, t);
                    return new C(this._meterSharedState.registerMetricStorage(r), r);
                }
                createUpDownCounter(e, t) {
                    let r = S(e, o.O.UP_DOWN_COUNTER, t);
                    return new M(this._meterSharedState.registerMetricStorage(r), r);
                }
                createObservableGauge(e, t) {
                    let r = S(e, o.O.OBSERVABLE_GAUGE, t),
                        i = this._meterSharedState.registerAsyncMetricStorage(r);
                    return new U(r, i, this._meterSharedState.observableRegistry);
                }
                createObservableCounter(e, t) {
                    let r = S(e, o.O.OBSERVABLE_COUNTER, t),
                        i = this._meterSharedState.registerAsyncMetricStorage(r);
                    return new R(r, i, this._meterSharedState.observableRegistry);
                }
                createObservableUpDownCounter(e, t) {
                    let r = S(e, o.O.OBSERVABLE_UP_DOWN_COUNTER, t),
                        i = this._meterSharedState.registerAsyncMetricStorage(r);
                    return new O(r, i, this._meterSharedState.observableRegistry);
                }
                addBatchObservableCallback(e, t) {
                    this._meterSharedState.observableRegistry.addBatchCallback(e, t);
                }
                removeBatchObservableCallback(e, t) {
                    this._meterSharedState.observableRegistry.removeBatchCallback(e, t);
                }
            }
            class N {
                _instrumentDescriptor;
                constructor(e) {
                    this._instrumentDescriptor = e;
                }
                getInstrumentDescriptor() {
                    return this._instrumentDescriptor;
                }
                updateDescription(e) {
                    this._instrumentDescriptor = S(this._instrumentDescriptor.name, this._instrumentDescriptor.type, {
                        description: e,
                        valueType: this._instrumentDescriptor.valueType,
                        unit: this._instrumentDescriptor.unit,
                        advice: this._instrumentDescriptor.advice,
                    });
                }
            }
            class E {
                _valueMap = new Map();
                _keyMap = new Map();
                _hash;
                constructor(e) {
                    this._hash = e;
                }
                get(e, t) {
                    return ((t ??= this._hash(e)), this._valueMap.get(t));
                }
                getOrDefault(e, t) {
                    let r = this._hash(e);
                    if (this._valueMap.has(r)) return this._valueMap.get(r);
                    let i = t();
                    return (this._keyMap.has(r) || this._keyMap.set(r, e), this._valueMap.set(r, i), i);
                }
                set(e, t, r) {
                    ((r ??= this._hash(e)), this._keyMap.has(r) || this._keyMap.set(r, e), this._valueMap.set(r, t));
                }
                has(e, t) {
                    return ((t ??= this._hash(e)), this._valueMap.has(t));
                }
                *keys() {
                    let e = this._keyMap.entries(),
                        t = e.next();
                    for (; !0 !== t.done;) (yield [t.value[1], t.value[0]], (t = e.next()));
                }
                *entries() {
                    let e = this._valueMap.entries(),
                        t = e.next();
                    for (; !0 !== t.done;) (yield [this._keyMap.get(t.value[0]), t.value[1], t.value[0]], (t = e.next()));
                }
                get size() {
                    return this._valueMap.size;
                }
            }
            class x extends E {
                constructor() {
                    super(_.eM);
                }
            }
            class D {
                _activeCollectionStorage = new x();
                _cumulativeMemoStorage = new x();
                _cardinalityLimit;
                _overflowAttributes = { 'otel.metric.overflow': !0 };
                _overflowHashCode;
                _aggregator;
                constructor(e, t) {
                    ((this._aggregator = e), (this._cardinalityLimit = (t ?? 2e3) - 1), (this._overflowHashCode = (0, _.eM)(this._overflowAttributes)));
                }
                record(e, t, r, i) {
                    let s = this._activeCollectionStorage.get(t);
                    if (!s) {
                        if (this._activeCollectionStorage.size >= this._cardinalityLimit) {
                            let t = this._activeCollectionStorage.getOrDefault(this._overflowAttributes, () => this._aggregator.createAccumulation(i));
                            t?.record(e);
                            return;
                        }
                        ((s = this._aggregator.createAccumulation(i)), this._activeCollectionStorage.set(t, s));
                    }
                    s?.record(e);
                }
                batchCumulate(e, t) {
                    for (let [r, i, s] of e.entries()) {
                        let e = r,
                            a = s,
                            n = this._aggregator.createAccumulation(t);
                        n?.record(i);
                        let o = n;
                        if (this._cumulativeMemoStorage.has(e, a)) {
                            let t = this._cumulativeMemoStorage.get(e, a);
                            o = this._aggregator.diff(t, n);
                        } else if (
                            this._cumulativeMemoStorage.size >= this._cardinalityLimit &&
                            ((e = this._overflowAttributes), (a = this._overflowHashCode), this._cumulativeMemoStorage.has(e, a))
                        ) {
                            let t = this._cumulativeMemoStorage.get(e, a);
                            o = this._aggregator.diff(t, n);
                        }
                        if (this._activeCollectionStorage.has(e, a)) {
                            let t = this._activeCollectionStorage.get(e, a);
                            o = this._aggregator.merge(t, o);
                        }
                        (this._cumulativeMemoStorage.set(e, n, a), this._activeCollectionStorage.set(e, o, a));
                    }
                }
                collect() {
                    let e = this._activeCollectionStorage;
                    return ((this._activeCollectionStorage = new x()), e);
                }
            }
            class F {
                _aggregator;
                _unreportedAccumulations = new Map();
                _reportHistory = new Map();
                constructor(e, t) {
                    ((this._aggregator = e),
                        t.forEach((e) => {
                            this._unreportedAccumulations.set(e, []);
                        }));
                }
                buildMetrics(e, t, r, i) {
                    let s;
                    this._stashAccumulations(r);
                    let a = this._getMergedUnreportedAccumulations(e),
                        n = a;
                    if (this._reportHistory.has(e)) {
                        let t = this._reportHistory.get(e),
                            r = t.collectionTime;
                        n =
                            (s = t.aggregationTemporality) === l.h.CUMULATIVE
                                ? F.merge(t.accumulations, a, this._aggregator)
                                : F.calibrateStartTime(t.accumulations, a, r);
                    } else s = e.selectAggregationTemporality(t.type);
                    this._reportHistory.set(e, { accumulations: n, collectionTime: i, aggregationTemporality: s });
                    let o = Array.from(n.entries());
                    if (0 !== o.length) return this._aggregator.toMetricData(t, s, o, i);
                }
                _stashAccumulations(e) {
                    for (let t of this._unreportedAccumulations.keys()) {
                        let r = this._unreportedAccumulations.get(t);
                        (void 0 === r && ((r = []), this._unreportedAccumulations.set(t, r)), r.push(e));
                    }
                }
                _getMergedUnreportedAccumulations(e) {
                    let t = new x(),
                        r = this._unreportedAccumulations.get(e);
                    if ((this._unreportedAccumulations.set(e, []), void 0 === r)) return t;
                    for (let e of r) t = F.merge(t, e, this._aggregator);
                    return t;
                }
                static merge(e, t, r) {
                    let i = t.entries(),
                        s = i.next();
                    for (; !0 !== s.done;) {
                        let [t, a, n] = s.value;
                        if (e.has(t, n)) {
                            let i = e.get(t, n),
                                s = r.merge(i, a);
                            e.set(t, s, n);
                        } else e.set(t, a, n);
                        s = i.next();
                    }
                    return e;
                }
                static calibrateStartTime(e, t, r) {
                    for (let [i, s] of e.keys()) {
                        let e = t.get(i, s);
                        e?.setStartTime(r);
                    }
                    return t;
                }
            }
            class I extends N {
                _aggregationCardinalityLimit;
                _deltaMetricStorage;
                _temporalMetricStorage;
                _attributesProcessor;
                constructor(e, t, r, i, s) {
                    (super(e),
                        (this._aggregationCardinalityLimit = s),
                        (this._deltaMetricStorage = new D(t, this._aggregationCardinalityLimit)),
                        (this._temporalMetricStorage = new F(t, i)),
                        (this._attributesProcessor = r));
                }
                record(e, t) {
                    let r = new x();
                    for (let [t, i] of e.entries()) r.set(this._attributesProcessor.process(t), i);
                    this._deltaMetricStorage.batchCumulate(r, t);
                }
                collect(e, t) {
                    let r = this._deltaMetricStorage.collect();
                    return this._temporalMetricStorage.buildMetrics(e, this._instrumentDescriptor, r, t);
                }
            }
            function L(e, t) {
                let r = '';
                return (
                    e.unit !== t.unit &&
                        (r += `	- Unit '${e.unit}' does not match '${t.unit}'
`),
                    e.type !== t.type &&
                        (r += `	- Type '${e.type}' does not match '${t.type}'
`),
                    e.valueType !== t.valueType &&
                        (r += `	- Value Type '${e.valueType}' does not match '${t.valueType}'
`),
                    e.description !== t.description &&
                        (r += `	- Description '${e.description}' does not match '${t.description}'
`),
                    r
                );
            }
            function B(e, t) {
                if (e.valueType !== t.valueType) return `	- use valueType '${e.valueType}' on instrument creation or use an instrument name other than '${t.name}'`;
                if (e.unit !== t.unit) return `	- use unit '${e.unit}' on instrument creation or use an instrument name other than '${t.name}'`;
                if (e.type !== t.type) {
                    let r = JSON.stringify({ name: t.name, type: t.type, unit: t.unit });
                    return `	- create a new view with a name other than '${e.name}' and InstrumentSelector '${r}'`;
                }
                if (e.description !== t.description) {
                    let r = JSON.stringify({ name: t.name, type: t.type, unit: t.unit });
                    return `	- create a new view with a name other than '${e.name}' and InstrumentSelector '${r}'
    	- OR - create a new view with the name ${e.name} and description '${e.description}' and InstrumentSelector ${r}
    	- OR - create a new view with the name ${t.name} and description '${e.description}' and InstrumentSelector ${r}`;
                }
                return '';
            }
            class V {
                _sharedRegistry = new Map();
                _perCollectorRegistry = new Map();
                static create() {
                    return new V();
                }
                getStorages(e) {
                    let t = [];
                    for (let e of this._sharedRegistry.values()) t = t.concat(e);
                    let r = this._perCollectorRegistry.get(e);
                    if (null != r) for (let e of r.values()) t = t.concat(e);
                    return t;
                }
                register(e) {
                    this._registerStorage(e, this._sharedRegistry);
                }
                registerForCollector(e, t) {
                    let r = this._perCollectorRegistry.get(e);
                    (null == r && ((r = new Map()), this._perCollectorRegistry.set(e, r)), this._registerStorage(t, r));
                }
                findOrUpdateCompatibleStorage(e) {
                    let t = this._sharedRegistry.get(e.name);
                    return void 0 === t ? null : this._findOrUpdateCompatibleStorage(e, t);
                }
                findOrUpdateCompatibleCollectorStorage(e, t) {
                    let r = this._perCollectorRegistry.get(e);
                    if (void 0 === r) return null;
                    let i = r.get(t.name);
                    return void 0 === i ? null : this._findOrUpdateCompatibleStorage(t, i);
                }
                _registerStorage(e, t) {
                    let r = e.getInstrumentDescriptor(),
                        i = t.get(r.name);
                    if (void 0 === i) return void t.set(r.name, [e]);
                    i.push(e);
                }
                _findOrUpdateCompatibleStorage(e, t) {
                    let r = null;
                    for (let i of t) {
                        let t = i.getInstrumentDescriptor();
                        (0, _.Pz)(t.name, e.name) && t.unit === e.unit && t.type === e.type && t.valueType === e.valueType
                            ? (t.description !== e.description &&
                                  (e.description.length > t.description.length && i.updateDescription(e.description),
                                  m.s.warn(
                                      'A view or instrument with the name ',
                                      e.name,
                                      ' has already been registered, but has a different description and is incompatible with another registered view.\n',
                                      'Details:\n',
                                      L(t, e),
                                      'The longer description will be used.\nTo resolve the conflict:',
                                      B(t, e),
                                  )),
                              (r = i))
                            : m.s.warn(
                                  'A view or instrument with the name ',
                                  e.name,
                                  ' has already been registered and is incompatible with another registered view.\n',
                                  'Details:\n',
                                  L(t, e),
                                  'To resolve the conflict:\n',
                                  B(t, e),
                              );
                    }
                    return r;
                }
            }
            class z {
                _backingStorages;
                constructor(e) {
                    this._backingStorages = e;
                }
                record(e, t, r, i) {
                    let s = this._backingStorages;
                    for (let a = 0; a < s.length; a++) s[a].record(e, t, r, i);
                }
            }
            class H {
                _buffer = new x();
                _instrumentName;
                _valueType;
                constructor(e, t) {
                    ((this._instrumentName = e), (this._valueType = t));
                }
                observe(e, t = {}) {
                    if ('number' != typeof e) return void m.s.warn(`non-number value provided to metric ${this._instrumentName}: ${e}`);
                    (this._valueType !== v.e.INT ||
                        Number.isInteger(e) ||
                        (m.s.warn(`INT value type cannot accept a floating-point value for ${this._instrumentName}, ignoring the fractional digits.`),
                        Number.isInteger((e = Math.trunc(e))))) &&
                        this._buffer.set(t, e);
                }
            }
            class G {
                _buffer = new Map();
                observe(e, t, r = {}) {
                    if (!$(e)) return;
                    let i = this._buffer.get(e);
                    if ((null == i && ((i = new x()), this._buffer.set(e, i)), 'number' != typeof t))
                        return void m.s.warn(`non-number value provided to metric ${e._descriptor.name}: ${t}`);
                    (e._descriptor.valueType !== v.e.INT ||
                        Number.isInteger(t) ||
                        (m.s.warn(`INT value type cannot accept a floating-point value for ${e._descriptor.name}, ignoring the fractional digits.`),
                        Number.isInteger((t = Math.trunc(t))))) &&
                        i.set(r, t);
                }
            }
            class W {
                _callbacks = [];
                _batchCallbacks = [];
                addCallback(e, t) {
                    this._findCallback(e, t) >= 0 || this._callbacks.push({ callback: e, instrument: t });
                }
                removeCallback(e, t) {
                    let r = this._findCallback(e, t);
                    r < 0 || this._callbacks.splice(r, 1);
                }
                addBatchCallback(e, t) {
                    let r = new Set(t.filter($));
                    if (0 === r.size) return void m.s.error('BatchObservableCallback is not associated with valid instruments', t);
                    this._findBatchCallback(e, r) >= 0 || this._batchCallbacks.push({ callback: e, instruments: r });
                }
                removeBatchCallback(e, t) {
                    let r = new Set(t.filter($)),
                        i = this._findBatchCallback(e, r);
                    i < 0 || this._batchCallbacks.splice(i, 1);
                }
                async observe(e, t) {
                    let r = this._observeCallbacks(e, t),
                        i = this._observeBatchCallbacks(e, t);
                    return (await Promise.allSettled([...r, ...i])).filter((e) => 'rejected' === e.status).map((e) => e.reason);
                }
                _observeCallbacks(e, t) {
                    return this._callbacks.map(async ({ callback: r, instrument: i }) => {
                        let s = new H(i._descriptor.name, i._descriptor.valueType),
                            a = Promise.resolve(r(s));
                        (null != t && (a = (0, _.od)(a, t)),
                            await a,
                            i._metricStorages.forEach((t) => {
                                t.record(s._buffer, e);
                            }));
                    });
                }
                _observeBatchCallbacks(e, t) {
                    return this._batchCallbacks.map(async ({ callback: r, instruments: i }) => {
                        let s = new G(),
                            a = Promise.resolve(r(s));
                        (null != t && (a = (0, _.od)(a, t)),
                            await a,
                            i.forEach((t) => {
                                let r = s._buffer.get(t);
                                null != r &&
                                    t._metricStorages.forEach((t) => {
                                        t.record(r, e);
                                    });
                            }));
                    });
                }
                _findCallback(e, t) {
                    return this._callbacks.findIndex((r) => r.callback === e && r.instrument === t);
                }
                _findBatchCallback(e, t) {
                    return this._batchCallbacks.findIndex((r) => r.callback === e && (0, _.yZ)(r.instruments, t));
                }
            }
            class j extends N {
                _aggregationCardinalityLimit;
                _deltaMetricStorage;
                _temporalMetricStorage;
                _attributesProcessor;
                constructor(e, t, r, i, s) {
                    (super(e),
                        (this._aggregationCardinalityLimit = s),
                        (this._deltaMetricStorage = new D(t, this._aggregationCardinalityLimit)),
                        (this._temporalMetricStorage = new F(t, i)),
                        (this._attributesProcessor = r));
                }
                record(e, t, r, i) {
                    ((t = this._attributesProcessor.process(t, r)), this._deltaMetricStorage.record(e, t, r, i));
                }
                collect(e, t) {
                    let r = this._deltaMetricStorage.collect();
                    return this._temporalMetricStorage.buildMetrics(e, this._instrumentDescriptor, r, t);
                }
            }
            class J {
                process(e, t) {
                    return e;
                }
            }
            class q {
                _processors;
                constructor(e) {
                    this._processors = e;
                }
                process(e, t) {
                    let r = e;
                    for (let e of this._processors) r = e.process(r, t);
                    return r;
                }
            }
            let K = new J();
            class Y {
                metricStorageRegistry = new V();
                observableRegistry = new W();
                meter;
                _meterProviderSharedState;
                _instrumentationScope;
                constructor(e, t) {
                    ((this.meter = new P(this)), (this._meterProviderSharedState = e), (this._instrumentationScope = t));
                }
                registerMetricStorage(e) {
                    let t = this._registerMetricStorage(e, j);
                    return 1 === t.length ? t[0] : new z(t);
                }
                registerAsyncMetricStorage(e) {
                    return this._registerMetricStorage(e, I);
                }
                async collect(e, t, r) {
                    let i = await this.observableRegistry.observe(t, r?.timeoutMillis),
                        s = this.metricStorageRegistry.getStorages(e);
                    if (0 === s.length) return null;
                    let a = [];
                    return (s.forEach((r) => {
                        let i = r.collect(e, t);
                        null != i && a.push(i);
                    }),
                    0 === a.length)
                        ? { errors: i }
                        : { scopeMetrics: { scope: this._instrumentationScope, metrics: a }, errors: i };
                }
                _registerMetricStorage(e, t) {
                    let r = this._meterProviderSharedState.viewRegistry.findViews(e, this._instrumentationScope).map((r) => {
                        let i = {
                                name: r.name ?? e.name,
                                description: r.description ?? e.description,
                                type: e.type,
                                unit: e.unit,
                                valueType: e.valueType,
                                advice: e.advice,
                            },
                            s = this.metricStorageRegistry.findOrUpdateCompatibleStorage(i);
                        if (null != s) return s;
                        let a = r.aggregation.createAggregator(i),
                            n = new t(i, a, r.attributesProcessor, this._meterProviderSharedState.metricCollectors, r.aggregationCardinalityLimit);
                        return (this.metricStorageRegistry.register(n), n);
                    });
                    if (0 === r.length) {
                        let i = this._meterProviderSharedState.selectAggregations(e.type).map(([r, i]) => {
                            let s = this.metricStorageRegistry.findOrUpdateCompatibleCollectorStorage(r, e);
                            if (null != s) return s;
                            let a = i.createAggregator(e),
                                n = r.selectCardinalityLimit(e.type),
                                o = new t(e, a, K, [r], n);
                            return (this.metricStorageRegistry.registerForCollector(r, o), o);
                        });
                        r = r.concat(i);
                    }
                    return r;
                }
            }
            var Z = r(44503);
            class Q {
                viewRegistry = new p();
                metricCollectors = [];
                meterSharedStates = new Map();
                resource;
                constructor(e) {
                    this.resource = e;
                }
                getMeterSharedState(e) {
                    let t = (0, _.UY)(e),
                        r = this.meterSharedStates.get(t);
                    return (null == r && ((r = new Y(this, e)), this.meterSharedStates.set(t, r)), r);
                }
                selectAggregations(e) {
                    let t = [];
                    for (let r of this.metricCollectors) t.push([r, (0, Z.E)(r.selectAggregation(e))]);
                    return t;
                }
            }
            class X {
                _sharedState;
                _metricReader;
                constructor(e, t) {
                    ((this._sharedState = e), (this._metricReader = t));
                }
                async collect(e) {
                    let t = (0, w.lg)(Date.now()),
                        r = [],
                        i = [],
                        s = Array.from(this._sharedState.meterSharedStates.values()).map(async (s) => {
                            let a = await s.collect(this, t, e);
                            (a?.scopeMetrics != null && r.push(a.scopeMetrics), a?.errors != null && i.push(...a.errors));
                        });
                    return (await Promise.all(s), { resourceMetrics: { resource: this._sharedState.resource, scopeMetrics: r }, errors: i });
                }
                async forceFlush(e) {
                    await this._metricReader.forceFlush(e);
                }
                async shutdown(e) {
                    await this._metricReader.shutdown(e);
                }
                selectAggregationTemporality(e) {
                    return this._metricReader.selectAggregationTemporality(e);
                }
                selectAggregation(e) {
                    return this._metricReader.selectAggregation(e);
                }
                selectCardinalityLimit(e) {
                    return this._metricReader.selectCardinalityLimit?.(e) ?? 2e3;
                }
            }
            let ee = /[\^$\\.+?()[\]{}|]/g;
            class et {
                _matchAll;
                _regexp;
                constructor(e) {
                    '*' === e ? ((this._matchAll = !0), (this._regexp = /.*/)) : ((this._matchAll = !1), (this._regexp = new RegExp(et.escapePattern(e))));
                }
                match(e) {
                    return !!this._matchAll || this._regexp.test(e);
                }
                static escapePattern(e) {
                    return `^${e.replace(ee, '\\$&').replace('*', '.*')}$`;
                }
                static hasWildcard(e) {
                    return e.includes('*');
                }
            }
            class er {
                _matchAll;
                _pattern;
                constructor(e) {
                    ((this._matchAll = void 0 === e), (this._pattern = e));
                }
                match(e) {
                    return !!this._matchAll || e === this._pattern;
                }
            }
            class ei {
                _nameFilter;
                _type;
                _unitFilter;
                constructor(e) {
                    ((this._nameFilter = new et(e?.name ?? '*')), (this._type = e?.type), (this._unitFilter = new er(e?.unit)));
                }
                getType() {
                    return this._type;
                }
                getNameFilter() {
                    return this._nameFilter;
                }
                getUnitFilter() {
                    return this._unitFilter;
                }
            }
            class es {
                _nameFilter;
                _versionFilter;
                _schemaUrlFilter;
                constructor(e) {
                    ((this._nameFilter = new er(e?.name)), (this._versionFilter = new er(e?.version)), (this._schemaUrlFilter = new er(e?.schemaUrl)));
                }
                getNameFilter() {
                    return this._nameFilter;
                }
                getVersionFilter() {
                    return this._versionFilter;
                }
                getSchemaUrlFilter() {
                    return this._schemaUrlFilter;
                }
            }
            class ea {
                name;
                description;
                aggregation;
                attributesProcessor;
                instrumentSelector;
                meterSelector;
                aggregationCardinalityLimit;
                constructor(e) {
                    ((!(function (e) {
                        if (
                            null == e.instrumentName &&
                            null == e.instrumentType &&
                            null == e.instrumentUnit &&
                            null == e.meterName &&
                            null == e.meterVersion &&
                            null == e.meterSchemaUrl
                        )
                            throw Error('Cannot create view with no selector arguments supplied');
                        if (null != e.name && (e?.instrumentName == null || et.hasWildcard(e.instrumentName)))
                            throw Error('Views with a specified name must be declared with an instrument selector that selects at most one instrument per meter.');
                    })(e),
                    null != e.attributesProcessors)
                        ? (this.attributesProcessor = new q(e.attributesProcessors))
                        : (this.attributesProcessor = K),
                        (this.name = e.name),
                        (this.description = e.description),
                        (this.aggregation = (0, Z.E)(e.aggregation ?? { type: Z.D.DEFAULT })),
                        (this.instrumentSelector = new ei({ name: e.instrumentName, type: e.instrumentType, unit: e.instrumentUnit })),
                        (this.meterSelector = new es({ name: e.meterName, version: e.meterVersion, schemaUrl: e.meterSchemaUrl })),
                        (this.aggregationCardinalityLimit = e.aggregationCardinalityLimit));
                }
            }
            class en {
                _sharedState;
                _shutdown = !1;
                constructor(e) {
                    if (((this._sharedState = new Q(e?.resource ?? (0, d.gk)())), e?.views != null && e.views.length > 0))
                        for (let t of e.views) this._sharedState.viewRegistry.addView(new ea(t));
                    if (e?.readers != null && e.readers.length > 0)
                        for (let t of e.readers) {
                            let e = new X(this._sharedState, t);
                            (t.setMetricProducer(e), this._sharedState.metricCollectors.push(e));
                        }
                }
                getMeter(e, t = '', r = {}) {
                    return this._shutdown
                        ? (m.s.warn('A shutdown MeterProvider cannot provide a Meter'), (0, g.Ac)())
                        : this._sharedState.getMeterSharedState({ name: e, version: t, schemaUrl: r.schemaUrl }).meter;
                }
                async shutdown(e) {
                    if (this._shutdown) return void m.s.warn('shutdown may only be called once per MeterProvider');
                    ((this._shutdown = !0), await Promise.all(this._sharedState.metricCollectors.map((t) => t.shutdown(e))));
                }
                async forceFlush(e) {
                    if (this._shutdown) return void m.s.warn('invalid attempt to force flush after MeterProvider shutdown');
                    await Promise.all(this._sharedState.metricCollectors.map((t) => t.forceFlush(e)));
                }
            }
            var eo = r(99103),
                el = (e) =>
                    'type' in e && 'otlp' === e.type
                        ? new c({ exporter: new eo.r({ url: e.url, headers: (0, h.t)(e.auth) }) })
                        : ((e) =>
                              'metricReader' in e
                                  ? e.metricReader
                                  : 'metricExporter' in e
                                    ? new c({ exporter: e.metricExporter })
                                    : 'console' === e.type
                                      ? new c({ exporter: new a(), exportIntervalMillis: e.printPeriodMs })
                                      : void 0)(e);
            function ec(e, t) {
                let r = new en({ resource: e, views: [], readers: Array.isArray(t) ? t.map((e) => el(e)).filter(Boolean) : [el(t)].filter(Boolean) });
                return (u.q.setGlobalMeterProvider(r), r);
            }
        },
    },
]);

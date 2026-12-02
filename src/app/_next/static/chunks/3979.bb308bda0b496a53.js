(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3979],
    {
        233: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { e: () => i }),
                (function (e) {
                    ((e[(e.INT = 0)] = 'INT'), (e[(e.DOUBLE = 1)] = 'DOUBLE'));
                })(i || (i = {})));
        },
        355: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => s });
            var i = r(63695),
                s = (function () {
                    function e(e) {
                        (void 0 === e && (e = i.dM), (this._spanContext = e));
                    }
                    return (
                        (e.prototype.spanContext = function () {
                            return this._spanContext;
                        }),
                        (e.prototype.setAttribute = function (e, t) {
                            return this;
                        }),
                        (e.prototype.setAttributes = function (e) {
                            return this;
                        }),
                        (e.prototype.addEvent = function (e, t) {
                            return this;
                        }),
                        (e.prototype.addLink = function (e) {
                            return this;
                        }),
                        (e.prototype.addLinks = function (e) {
                            return this;
                        }),
                        (e.prototype.setStatus = function (e) {
                            return this;
                        }),
                        (e.prototype.updateName = function (e) {
                            return this;
                        }),
                        (e.prototype.end = function (e) {}),
                        (e.prototype.isRecording = function () {
                            return !1;
                        }),
                        (e.prototype.recordException = function (e, t) {}),
                        e
                    );
                })();
        },
        3097: (e, t, r) => {
            'use strict';
            r.d(t, { Q: () => s });
            var i = r(27992);
            class s extends i.t {
                name = 'InvalidArgumentException';
                constructor(e, t) {
                    (super(`Invalid argument "${e}": ${t}`, { code: 'E_TAG_SANDBOX_INVALID_ARGUMENT', data: { argument: e, reason: t } }),
                        Object.setPrototypeOf(this, s.prototype));
                }
            }
        },
        4724: (e, t, r) => {
            'use strict';
            r.d(t, { l: () => a });
            var i = r(14808),
                s = r(56566),
                n = r(83312);
            let o = [...r(57861).p, 'fbclid'];
            class a {
                iframe;
                constructor({ pixelId: e, ...t }) {
                    this.iframe = new s.K({ ...t, connection: { tagSystem: i.d.FbqV1, args: { pixelId: e } }, prepareIframeUrl: this.prepareIframeUrl.bind(this) });
                }
                connect() {
                    this.iframe.connect();
                }
                send(e, t) {
                    this.iframe.send({ event: e, data: t });
                }
                dispose() {
                    this.iframe.dispose();
                }
                prepareIframeUrl(e) {
                    (0, n.B)(new URL(window.location.href), e, o);
                }
            }
        },
        5360: (e, t, r) => {
            'use strict';
            function i(e, ...t) {
                let r = e('i18n-jwt-token', t[0]);
                return r ? { 'X-Authorization': r } : {};
            }
            r.d(t, { e: () => i });
        },
        8819: (e, t, r) => {
            'use strict';
            r.d(t, { S: () => o });
            var i = r(17017),
                s = r(91136),
                n = r(20969);
            class o {
                requestDoneHooks = [];
                beforeRequestHooks = [];
                beforeErrorHooks = [];
                beforeRetryHooks = [];
                defaultOptions;
                constructor(e = {}) {
                    ((this.defaultOptions = e),
                        (this.beforeRequestHooks = e.hooks?.beforeRequest ?? []),
                        (this.beforeErrorHooks = e.hooks?.beforeError ?? []),
                        (this.beforeRetryHooks = e.hooks?.beforeRetry ?? []),
                        (this.requestDoneHooks = e.hooks?.onRequestDone ?? []));
                }
                async get(e) {
                    let t = new s.m('GET method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.', {
                        code: i.Z.METHOD_NOT_SUPPORTED,
                        cause: { method: 'GET', supportedMethods: ['POST'] },
                    });
                    return (await this.executeBeforeErrorHooks(t), this.executeRequestDoneHooks(e, { method: 'GET' }, void 0, t), Promise.reject(t));
                }
                async put(e) {
                    let t = new s.m('PUT method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.', {
                        code: i.Z.METHOD_NOT_SUPPORTED,
                        cause: { method: 'PUT', supportedMethods: ['POST'] },
                    });
                    return (await this.executeBeforeErrorHooks(t), this.executeRequestDoneHooks(e, { method: 'PUT' }, void 0, t), Promise.reject(t));
                }
                async patch(e) {
                    let t = new s.m('PATCH method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.', {
                        code: i.Z.METHOD_NOT_SUPPORTED,
                        cause: { method: 'PATCH', supportedMethods: ['POST'] },
                    });
                    return (await this.executeBeforeErrorHooks(t), this.executeRequestDoneHooks(e, { method: 'PATCH' }, void 0, t), Promise.reject(t));
                }
                async delete(e) {
                    let t = new s.m('DELETE method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.', {
                        code: i.Z.METHOD_NOT_SUPPORTED,
                        cause: { method: 'DELETE', supportedMethods: ['POST'] },
                    });
                    return (await this.executeBeforeErrorHooks(t), this.executeRequestDoneHooks(e, { method: 'DELETE' }, void 0, t), Promise.reject(t));
                }
                async head(e) {
                    let t = new s.m('HEAD method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.', {
                        code: i.Z.METHOD_NOT_SUPPORTED,
                        cause: { method: 'HEAD', supportedMethods: ['POST'] },
                    });
                    return (await this.executeBeforeErrorHooks(t), this.executeRequestDoneHooks(e, { method: 'HEAD' }, void 0, t), Promise.reject(t));
                }
                async post(e, t = {}) {
                    return this.request(e, { ...t, method: 'POST' });
                }
                async request(e, t) {
                    let r,
                        n,
                        o = t.method || 'GET';
                    if ('POST' !== o)
                        throw new s.m(`${o} method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.`, {
                            code: i.Z.METHOD_NOT_SUPPORTED,
                            cause: { method: o, supportedMethods: ['POST'] },
                        });
                    if ('undefined' == typeof navigator || 'function' != typeof navigator.sendBeacon)
                        throw new s.m('navigator.sendBeacon is not available in this environment', { code: i.Z.NOT_AVAILABLE });
                    try {
                        let i = this.mergeOptions(t),
                            s = this.buildUrl(e, i);
                        await this.executeBeforeRequestHooks(s, i);
                        let n = this.prepareBeaconData(i);
                        return (r = await this.executeWithRetries(s, n, i));
                    } catch (e) {
                        throw ((n = e), await this.executeBeforeErrorHooks(e, t), e);
                    } finally {
                        this.executeRequestDoneHooks(e, t, r, n);
                    }
                }
                mergeOptions(e) {
                    return { ...this.defaultOptions, ...e, headers: { ...this.defaultOptions.headers, ...e.headers } };
                }
                buildUrl(e, t) {
                    let r = e;
                    if (t.prefixUrl) {
                        let i = t.prefixUrl.toString().replace(/\/$/, ''),
                            s = e.replace(/^\//, '');
                        r = `${i}/${s}`;
                    }
                    if (t.searchParams) {
                        let e = new URL(r);
                        (('string' == typeof t.searchParams ? new URLSearchParams(t.searchParams) : t.searchParams).forEach((t, r) => {
                            e.searchParams.set(r, t);
                        }),
                            (r = e.toString()));
                    }
                    return r;
                }
                async executeBeforeRequestHooks(e, t) {
                    for (let r of [...this.beforeRequestHooks, ...(t.hooks?.beforeRequest ?? [])]) {
                        let i = {
                            url: e,
                            method: t.method,
                            headers: new Headers(t.headers || {}),
                            searchParams: t.searchParams
                                ? 'string' == typeof t.searchParams
                                    ? new URLSearchParams(t.searchParams)
                                    : t.searchParams
                                : new URLSearchParams(),
                            json: t.json,
                            timeout: t.timeout,
                        };
                        await r(i);
                    }
                }
                async executeBeforeErrorHooks(e, t) {
                    let r = [...this.beforeErrorHooks, ...(t?.hooks?.beforeError ?? [])],
                        i = e instanceof s.m ? e : new s.m(e instanceof Error ? e.message : 'Unknown error', { cause: e });
                    for (let e of r) {
                        let t = await e(i);
                        t instanceof s.m && Object.assign(i, t);
                    }
                }
                executeRequestDoneHooks(e, t, r, i) {
                    this.requestDoneHooks.forEach((s) => {
                        s({ url: e, options: t, response: r, error: i });
                    });
                }
                prepareBeaconData(e) {
                    return void 0 !== e.body
                        ? e.body instanceof Blob ||
                          e.body instanceof ArrayBuffer ||
                          e.body instanceof FormData ||
                          e.body instanceof URLSearchParams ||
                          'string' == typeof e.body
                            ? e.body
                            : String(e.body)
                        : void 0 !== e.json
                          ? JSON.stringify(e.json)
                          : null;
                }
                createMockResponse(e, t) {
                    let r = {};
                    return (
                        void 0 !== t.json
                            ? (r['content-type'] = 'application/json')
                            : t.body instanceof FormData
                              ? (r['content-type'] = 'multipart/form-data')
                              : t.body instanceof URLSearchParams && (r['content-type'] = 'application/x-www-form-urlencoded'),
                        {
                            headers: r,
                            statusCode: 204,
                            statusMessage: 'No Content',
                            url: e,
                            json: async () =>
                                Promise.reject(
                                    new s.m('BeaconHttpClient does not receive response data. navigator.sendBeacon() is a fire-and-forget API.', {
                                        code: i.Z.NO_RESPONSE_DATA,
                                    }),
                                ),
                            text: async () =>
                                Promise.reject(
                                    new s.m('BeaconHttpClient does not receive response data. navigator.sendBeacon() is a fire-and-forget API.', {
                                        code: i.Z.NO_RESPONSE_DATA,
                                    }),
                                ),
                            arrayBuffer: async () =>
                                Promise.reject(
                                    new s.m('BeaconHttpClient does not receive response data. navigator.sendBeacon() is a fire-and-forget API.', {
                                        code: i.Z.NO_RESPONSE_DATA,
                                    }),
                                ),
                            clone: () => this.createMockResponse(e, t),
                            request: { prefixUrl: t.prefixUrl, headers: t.headers, searchParams: t.searchParams, method: t.method },
                        }
                    );
                }
                async executeWithRetries(e, t, r) {
                    let n = r.retry?.config,
                        o = n?.totalRequestsLimit ?? 1,
                        a = new s.m('All retry attempts failed', { code: i.Z.RETRY_EXHAUSTED });
                    for (let a = 1; a <= o; a++)
                        try {
                            if (!navigator.sendBeacon(e, t)) {
                                let e = new s.m('Failed to queue beacon request.', { code: i.Z.QUEUE_FAILED });
                                if (await this.handleRetryableError(e, a, o, n)) continue;
                                throw e;
                            }
                            return this.createMockResponse(e, r);
                        } catch (t) {
                            let e = t instanceof s.m ? t : new s.m(t instanceof Error ? t.message : 'Unknown error', { cause: t, code: i.Z.RETRY_EXHAUSTED });
                            if (await this.handleRetryableError(e, a, o, n, r)) continue;
                            throw e;
                        }
                    throw a;
                }
                async handleRetryableError(e, t, r, i, s) {
                    if (t < r && this.shouldRetryForError(e, i)) {
                        await this.executeBeforeRetryHooks(e, t, s);
                        let r = this.getRetryDelay(e, t - 1, i);
                        return (r > 0 && (await (0, n.c)(r)), !0);
                    }
                    return !1;
                }
                async executeBeforeRetryHooks(e, t, r) {
                    for (let i of [...this.beforeRetryHooks, ...(r?.hooks?.beforeRetry ?? [])]) await i(e, t);
                }
                shouldRetryForError(e, t) {
                    return !!t && !!t.statusCodes.NON_HTTP_ERROR && e.code === i.Z.QUEUE_FAILED;
                }
                getRetryDelay(e, t, r) {
                    if (!r) return 0;
                    let i = r.statusCodes.NON_HTTP_ERROR,
                        s = i?.attempts;
                    return !s || t >= s.length ? 0 : (s[t] ?? 0);
                }
            }
        },
        11107: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => l });
            var i = r(94114),
                s = r(77096),
                n = r(89525),
                o = r(69629);
            function a(e, t, r) {
                let i = {};
                if (void 0 === e) return i;
                for (let [s, n] of Object.entries(e)) {
                    let e = r ? `${r}.${s}` : s;
                    switch (typeof n) {
                        case 'string':
                        case 'number':
                        case 'boolean':
                            i[e] = n;
                            break;
                        case 'object': {
                            if (Array.isArray(n)) {
                                i[e] = n.map((e) => ('object' == typeof e ? u(e) : String(e)));
                                break;
                            }
                            let r = u(n);
                            if (r.includes('[Circular]')) {
                                i[e] = '[Circular]';
                                break;
                            }
                            if (t <= 0 || null === n) {
                                i[e] = r;
                                break;
                            }
                            Object.assign(i, a(n, t - 1, e));
                            break;
                        }
                        case 'undefined':
                            i[e] = 'undefined';
                            break;
                        default:
                            i[e] = void 0;
                    }
                }
                return i;
            }
            function u(e) {
                return null === e ? 'null' : o(e);
            }
            var c = { trace: n.F.TRACE, debug: n.F.DEBUG, info: n.F.INFO, warn: n.F.WARN, error: n.F.ERROR, fatal: n.F.FATAL },
                l = class e {
                    level;
                    maxAttributesDepth;
                    name;
                    attributes;
                    pendingLogs = [];
                    pendingLogsBufferMaxSize;
                    internalLogger;
                    constructor(e = {}) {
                        ((this.attributes = e.commonAttributes),
                            (this.maxAttributesDepth = e.maxAttributesDepth || 0),
                            (this.name = e.name || 'otel-sdk'),
                            (this.level = this.getLogLevel(e.level)),
                            (this.pendingLogsBufferMaxSize = void 0 === e.pendingLogsBufferMaxSize ? 1e3 : Math.max(0, e.pendingLogsBufferMaxSize)));
                        let t = (0, i.n)();
                        t.internalLogger
                            ? (this.internalLogger = t.internalLogger)
                            : t.sdkReady || t.onReadyCallbacks?.push(({ logger: e }) => this.setInternalLogger(e));
                    }
                    getLogLevel(e) {
                        return 'string' == typeof e ? c[e] || n.F.INFO : (e ?? n.F.INFO);
                    }
                    child(t = {}) {
                        let r = 'function' == typeof this.attributes || 'function' == typeof t.commonAttributes,
                            i = () => ({ ...this.getAttributes(this.attributes), ...this.getAttributes(t.commonAttributes) });
                        return new e({
                            commonAttributes: void 0 === this.attributes && void 0 === t.commonAttributes ? void 0 : r ? i : i(),
                            name: t.name || `${this.name}-child`,
                            level: t.level ?? this.level,
                            maxAttributesDepth: t.maxAttributesDepth ?? this.maxAttributesDepth,
                            pendingLogsBufferMaxSize: t.pendingLogsBufferMaxSize ?? this.pendingLogsBufferMaxSize,
                        });
                    }
                    getAttributes(e) {
                        return void 0 === e ? {} : 'function' == typeof e ? e() : e;
                    }
                    log(e, t, r) {
                        let i = 'object' == typeof e || t >= n.F.ERROR ? this.processErrorInput(e) : {};
                        if (t >= this.level) {
                            let s = this.getAttributes(this.attributes),
                                o = { 'labels.logger': this.name, ...s, ...i, ...r },
                                u = {
                                    severityNumber: t,
                                    severityText: n.F[t],
                                    body: 'string' == typeof e ? e : e.message,
                                    attributes: this.maxAttributesDepth ? a(o, this.maxAttributesDepth) : o,
                                    timestamp: Date.now(),
                                };
                            this.internalLogger
                                ? this.internalLogger.emit(u)
                                : this.pendingLogs.length < this.pendingLogsBufferMaxSize
                                  ? this.pendingLogs.push(u)
                                  : console.warn(`[OtelLogger:${this.name}] Pending logs buffer overflow (max ${this.pendingLogsBufferMaxSize}), dropping log:`, u.body);
                        }
                    }
                    setInternalLogger(e) {
                        if (((this.internalLogger = e), 0 !== this.pendingLogs.length)) {
                            for (let t of this.pendingLogs) e.emit(t);
                            this.pendingLogs.length = 0;
                        }
                    }
                    fatal(e, t) {
                        this.log(e, n.F.FATAL, t);
                    }
                    error(e, t) {
                        this.log(e, n.F.ERROR, t);
                    }
                    warn(e, t) {
                        this.log(e, n.F.WARN, t);
                    }
                    info(e, t) {
                        this.log(e, n.F.INFO, t);
                    }
                    debug(e, t) {
                        this.log(e, n.F.DEBUG, t);
                    }
                    trace(e, t) {
                        this.log(e, n.F.TRACE, t);
                    }
                    extractCauseStack(e, t = 0) {
                        if (e && 'object' == typeof e && !(t >= 10)) {
                            if ('stack' in e && 'string' == typeof e.stack) return e.stack;
                            if ('cause' in e) return this.extractCauseStack(e.cause, t + 1);
                        }
                    }
                    processErrorInput(e) {
                        let t = {};
                        return (
                            'string' == typeof e
                                ? ((t[s.wL] = e), (t[s.Mb] = Error('noop').stack))
                                : ((t[s.oJ] = e.name),
                                  (t[s.d6] = e.name),
                                  (t[s.wL] = e.message),
                                  (t[s.Mb] = e.stack || this.extractCauseStack(e?.cause) || Error('noop').stack),
                                  e?.cause && (t['error.cause'] = a(e?.cause, 3))),
                            t
                        );
                    }
                };
        },
        12990: (e, t, r) => {
            'use strict';
            r.d(t, { K9: () => h });
            let i = Symbol.for('io.opentelemetry.js.api.logs'),
                s = globalThis;
            var n = r(66832);
            class o {
                getLogger(e, t, r) {
                    return new n.P();
                }
            }
            let a = new o();
            class u {
                constructor(e, t, r, i) {
                    ((this._provider = e), (this.name = t), (this.version = r), (this.options = i));
                }
                emit(e) {
                    this._getLogger().emit(e);
                }
                enabled(e) {
                    return this._getLogger().enabled(e);
                }
                _getLogger() {
                    if (this._delegate) return this._delegate;
                    let e = this._provider._getDelegateLogger(this.name, this.version, this.options);
                    return e ? ((this._delegate = e), this._delegate) : n.G;
                }
            }
            class c {
                getLogger(e, t, r) {
                    var i;
                    return null != (i = this._getDelegateLogger(e, t, r)) ? i : new u(this, e, t, r);
                }
                _getDelegate() {
                    var e;
                    return null != (e = this._delegate) ? e : a;
                }
                _setDelegate(e) {
                    this._delegate = e;
                }
                _getDelegateLogger(e, t, r) {
                    var i;
                    return null == (i = this._delegate) ? void 0 : i.getLogger(e, t, r);
                }
            }
            class l {
                constructor() {
                    this._proxyLoggerProvider = new c();
                }
                static getInstance() {
                    return (this._instance || (this._instance = new l()), this._instance);
                }
                setGlobalLoggerProvider(e) {
                    return s[i] ? this.getLoggerProvider() : ((s[i] = (t) => (1 === t ? e : a)), this._proxyLoggerProvider._setDelegate(e), e);
                }
                getLoggerProvider() {
                    var e, t;
                    return null != (t = null == (e = s[i]) ? void 0 : e.call(s, 1)) ? t : this._proxyLoggerProvider;
                }
                getLogger(e, t, r) {
                    return this.getLoggerProvider().getLogger(e, t, r);
                }
                disable() {
                    (delete s[i], (this._proxyLoggerProvider = new c()));
                }
            }
            let h = l.getInstance();
        },
        13218: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => T });
            let i = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/,
                s = new Set(['service', 'service.name', 'app.id']);
            function n(e = {}) {
                let t = new Map();
                for (let [r, i] of Object.entries(e))
                    if (!s.has(r)) {
                        if (!Array.isArray(i) || i.some((e) => 'string' != typeof e)) throw TypeError(`Список кодов label ${r} должен быть массивом строк`);
                        t.set(r, new Set(i));
                    }
                return t;
            }
            var o = r(72337),
                a = r(23733);
            let u = ['millis', 'bytes', 'quantity'];
            function c(e) {
                if ('object' != typeof e || null === e) return;
                let { min: t, max: r, count: i } = e;
                if (!Number.isFinite(t) || !Number.isFinite(r) || t <= 0 || t >= r || !Number.isInteger(i) || i < 2 || i > 1e4) return;
                let s = [t],
                    n = r / t,
                    o = i - 1,
                    a = (function (e, t, r) {
                        if (!Number.isSafeInteger(e) || !Number.isSafeInteger(t)) return;
                        let i = Math.round((t / e) ** (1 / r));
                        if (i < 2) return;
                        let s = t;
                        for (let e = 0; e < r; e += 1) {
                            if (s % i != 0) return;
                            s /= i;
                        }
                        return s === e ? i : void 0;
                    })(t, r, o),
                    u = t;
                for (let e = 1; e < o; e += 1) {
                    let i = void 0 === a ? t * n ** (e / o) : u * a;
                    if (!Number.isFinite(i) || i <= u || i >= r) return;
                    (s.push(i), (u = i));
                }
                return (s.push(r), { profile: { min: t, max: r, count: i }, boundaries: s });
            }
            function l(e, t) {
                return e?.min === t.min && e?.max === t.max && e?.count === t.count;
            }
            function h(e) {
                let t = c({ min: 1, max: e, count: 20 });
                if (!t) throw Error('Некорректный профиль гистограммы по умолчанию');
                return t;
            }
            let d = { millis: h(6e4), bytes: h(0x4000000), quantity: h(1e4) };
            function p(e) {
                let t = { ...d },
                    r = [];
                for (let i of u) {
                    let s = e?.[i];
                    if (void 0 === s) continue;
                    let n = c(s);
                    if (void 0 === n) {
                        r.push({ kind: i, profile: s });
                        continue;
                    }
                    t[i] = n;
                }
                return { grids: t, invalidProfiles: r };
            }
            function f(e, t) {
                for (let { kind: r, profile: i } of t) e('Некорректный профиль бакетов репортёра', { kind: r, profile: i });
            }
            let m = { [o.O.COUNTER]: a.h.DELTA, [o.O.HISTOGRAM]: a.h.DELTA };
            class g {
                namesByService = new Map();
                routesByInternalName = new Map();
                register(e, t) {
                    let r = this.namesByService.get(e);
                    r || ((r = new Map()), this.namesByService.set(e, r));
                    let i = r.get(t);
                    if (void 0 !== i) return i;
                    let s = `tech_metric_${this.routesByInternalName.size + 1}`;
                    return (r.set(t, s), this.routesByInternalName.set(s, { service: e, publicName: t }), s);
                }
                resolve(e) {
                    return this.routesByInternalName.get(e);
                }
            }
            var y = r(77107),
                b = r(87125);
            function _(e) {
                return { code: y.V.FAILED, error: e instanceof Error ? e : Error(String(e)) };
            }
            class v {
                registry;
                transport;
                debugSink;
                pendingOperation = Promise.resolve();
                shutdownPromise;
                constructor(e, t, r) {
                    ((this.registry = e), (this.transport = t), (this.debugSink = r));
                }
                selectAggregationTemporality(e) {
                    return m[e] ?? a.h.CUMULATIVE;
                }
                export(e, t) {
                    if (this.shutdownPromise) return void t(_(Error('Транспорт метрик уже завершает работу')));
                    this.enqueue(this.exportServiceBatches.bind(this, e)).then(t, (e) => t(_(e)));
                }
                async forceFlush() {
                    await (this.shutdownPromise ?? this.enqueue(this.transport.forceFlush.bind(this.transport)));
                }
                async shutdown() {
                    ((this.shutdownPromise ??= this.enqueue(this.transport.shutdown.bind(this.transport))), await this.shutdownPromise);
                }
                async enqueue(e) {
                    let t = this.pendingOperation,
                        { promise: r, resolve: i } = Promise.withResolvers();
                    this.pendingOperation = r;
                    try {
                        return (await t, await e());
                    } finally {
                        i();
                    }
                }
                async exportServiceBatches(e) {
                    let t = { code: y.V.SUCCESS };
                    for (let r of this.splitByService(e)) {
                        this.reportDebugServiceBatch(r);
                        let e = await new Promise((e) => {
                            this.transport.export(r, e);
                        }).catch(_);
                        e.code === y.V.FAILED && (t = e);
                    }
                    return t;
                }
                reportDebugServiceBatch(e) {
                    try {
                        let t = this.debugSink?.(e);
                        void 0 !== t && Promise.resolve(t).catch(() => void 0);
                    } catch {}
                }
                splitByService(e) {
                    let { resource: t, scopeMetrics: r } = e,
                        i = new Map();
                    for (let { scope: e, metrics: t } of r) {
                        let r = new Map();
                        for (let e of t) {
                            let t = this.registry.resolve(e.descriptor.name);
                            if (!t) continue;
                            let i = r.get(t.service) ?? [];
                            (i.push({ ...e, descriptor: { ...e.descriptor, name: t.publicName } }), r.set(t.service, i));
                        }
                        for (let [t, s] of r) {
                            let r = i.get(t) ?? [];
                            (r.push({ scope: e, metrics: s }), i.set(t, r));
                        }
                    }
                    return Array.from(i, ([e, r]) => {
                        let i = { ...t.attributes };
                        return ((i['service.name'] = e), delete i['service.version'], { resource: (0, b.QZ)(i, { schemaUrl: t.schemaUrl }), scopeMetrics: r });
                    });
                }
            }
            var w = r(86650);
            class E extends w.D {
                exporter;
                activeCollections = new Set();
                pendingFlush = Promise.resolve();
                constructor(e, t) {
                    (super({ exporter: e, exportIntervalMillis: t }), (this.exporter = e));
                }
                async collect(e) {
                    let t = super.collect(e);
                    this.activeCollections.add(t);
                    try {
                        return await t;
                    } finally {
                        this.activeCollections.delete(t);
                    }
                }
                async onForceFlush() {
                    let e = this.flushAfter(this.pendingFlush);
                    ((this.pendingFlush = e.catch(() => void 0)), await e);
                }
                async onShutdown() {
                    try {
                        await super.onShutdown();
                    } catch (e) {
                        throw (await this.exporter.shutdown().catch(() => void 0), e);
                    }
                }
                async flushAfter(e) {
                    (await e, await Promise.allSettled(this.activeCollections), await super.onForceFlush());
                }
            }
            class T {
                registry = new g();
                reporters = new Map();
                factoriesByKind;
                factories;
                attributes;
                diagnostics;
                sdkMetricsOptions;
                shutdownPromise;
                constructor({ meter: e, appId: t, transport: r, exportIntervalMillis: i = 12e4, isDebugBuild: s, debugSink: n, diagnostics: o }) {
                    ((this.factoriesByKind = (function (e) {
                        let t = (function (e) {
                                let t = new Map();
                                return {
                                    record({ registerMetric: r }, i, s, n) {
                                        let o = r(s),
                                            a = t.get(o);
                                        (a || ((a = e.createRateCounter(o)), t.set(o, a)), a.add(1, n));
                                    },
                                };
                            })(e),
                            r = (function (e) {
                                let t = new Map(),
                                    r = new Map();
                                return {
                                    configureReporter({ service: e, reportDiagnostic: r }, { buckets: i }) {
                                        if (void 0 === i) return void t.delete(e);
                                        let { grids: s, invalidProfiles: n } = p(i);
                                        return (t.set(e, s), n.length > 0 ? () => f(r, n) : void 0);
                                    },
                                    checkReporterOptions({ service: e, reportDiagnostic: r }, { buckets: i }) {
                                        if (void 0 === i) return;
                                        let s = t.get(e) ?? d,
                                            n = p(i);
                                        (u.some((e) => !l(s[e].profile, n.grids[e].profile)) && r('Профили бакетов уже заданы для репортёра'), f(r, n.invalidProfiles));
                                    },
                                    record({ service: i, registerMetric: s, reportDiagnostic: n }, o, a, h) {
                                        var p;
                                        if (!u.some((e) => e === o.kind)) return;
                                        let { kind: f, name: m, value: g, buckets: y } = o;
                                        if (!Number.isSafeInteger(g) || g < 0) return void n('Недопустимое значение гистограммы', { name: m, value: g });
                                        let b = s(a),
                                            _ = r.get(b),
                                            v = (t.get(i) ?? d)[f],
                                            w = ((p = _?.grid), void 0 === y ? v : p && l(y, p.profile) ? p : l(y, v.profile) ? v : c(y));
                                        void 0 === w && (n('Некорректный профиль бакетов замера', { name: a, profile: y }), (_ = r.get(b)));
                                        let E = w ?? v;
                                        (_ && !l(E.profile, _.grid.profile) && n('Профиль бакетов уже закреплён за метрикой', { name: a }),
                                            _ ||
                                                ((_ = { instrument: e.createHistogram(b, { advice: { explicitBucketBoundaries: [...E.boundaries] } }), grid: E }),
                                                r.set(b, _)),
                                            _.instrument.record(g, h));
                                    },
                                };
                            })(e);
                        return new Map(Object.entries({ count: t, millis: r, bytes: r, quantity: r }));
                    })(e)),
                        (this.factories = new Set(this.factoriesByKind.values())),
                        (this.attributes = { 'app.id': t }),
                        (this.diagnostics = o));
                    let a = new v(this.registry, r, !0 === s ? n : void 0);
                    this.sdkMetricsOptions = { metricReader: new E(a, i) };
                }
                getSdkMetricsOptions() {
                    return this.sdkMetricsOptions;
                }
                createReporter(e, t = {}) {
                    let r = e.trim().toLowerCase();
                    if (!r) throw TypeError('Имя сервиса должно быть непустым');
                    let { allowedLabels: i } = t,
                        s = this.reporters.get(r);
                    if (s) return (this.checkReporterOptions(s, i, t), s.reporter);
                    let o = n(i),
                        a = {
                            service: r,
                            registerMetric: (e) => this.registry.register(r, e),
                            reportDiagnostic: (e, t) => this.reportDiagnostic(e, { service: r, ...t }),
                        },
                        u = Array.from(this.factories, (e) => e.configureReporter?.(a, t)),
                        c = { send: (e) => this.recordObservations(a, e, o) };
                    for (let e of (this.reporters.set(r, { reporter: c, labelAllowlist: o, context: a }), u)) e?.();
                    return c;
                }
                async forceFlush() {
                    await (this.shutdownPromise ?? this.sdkMetricsOptions.metricReader.forceFlush());
                }
                async shutdown() {
                    ((this.shutdownPromise ??= this.sdkMetricsOptions.metricReader.shutdown()), await this.shutdownPromise);
                }
                checkReporterOptions({ context: e, labelAllowlist: t }, r, i) {
                    for (let s of (void 0 !== r &&
                        !(function (e, t) {
                            if (e.size !== t.size) return !1;
                            for (let [r, i] of e) {
                                let e = t.get(r);
                                if (!e || i.size !== e.size || [...i].some((t) => !e.has(t))) return !1;
                            }
                            return !0;
                        })(t, n(r)) &&
                        e.reportDiagnostic('Схема labels уже задана для репортёра'),
                    this.factories))
                        s.checkReporterOptions?.(e, i);
                }
                recordObservations(e, t, r) {
                    for (let i of t)
                        try {
                            this.recordObservation(e, i, r);
                        } catch (t) {
                            e.reportDiagnostic('Не удалось записать измерение', { error: t });
                        }
                }
                recordObservation(e, t, r) {
                    let n = t?.kind,
                        o = void 0 === n ? void 0 : this.factoriesByKind.get(n);
                    if (!o) return void e.reportDiagnostic('Неподдерживаемый вид измерения');
                    let { name: a, labels: u } = t,
                        c = `_${n}`;
                    if ('string' != typeof a || a.length + c.length > 255 || !i.test(a)) return void e.reportDiagnostic('Недопустимое имя метрики', { name: a });
                    let l = this.attributes;
                    if (void 0 !== u) {
                        let t = (function (e, t) {
                            if ('object' != typeof e || null === e || Array.isArray(e)) return;
                            let r = [];
                            for (let [i, n] of Object.entries(e))
                                if (!s.has(i) && void 0 !== n) {
                                    if ('string' != typeof n || !t.get(i)?.has(n)) return;
                                    r.push([i, n]);
                                }
                            return Object.fromEntries(r);
                        })(u, r);
                        if (void 0 === t) return void e.reportDiagnostic('Недопустимые labels метрики', { name: a });
                        l = { ...t, ...this.attributes };
                    }
                    o.record(e, t, `${a}${c}`, l);
                }
                reportDiagnostic(e, t) {
                    try {
                        let r = this.diagnostics?.(e, t);
                        void 0 !== r && Promise.resolve(r).catch(() => void 0);
                    } catch {}
                }
            }
        },
        14808: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => i });
            let i = { YtmV1: 'ytm-1', GtagV1: 'gtag-1', FbqV1: 'fbq-1', TtqV1: 'ttq-1' };
        },
        16399: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => s });
            var i = r(42668);
            let s = `https://api.music.qa.yandex.${i.B}`;
        },
        16936: (e, t, r) => {
            'use strict';
            r.d(t, { r: () => o });
            var i = r(94114),
                s = r(77096),
                n = r(87125),
                o = async ({ app: e, environment: t, traces: o, logs: a, metrics: u, instrumentations: c, traceparent: l }) => {
                    let h,
                        d,
                        p,
                        f = (0, n.QZ)({
                            'service.instance.id': e.hostname,
                            'host.name': e.hostname,
                            [s.HZ]: e.version,
                            'deployment.environment.name': t,
                            [s.UX]: e.name,
                        });
                    if (o) {
                        let { initBrowserTraces: e } = await r.e(6178).then(r.bind(r, 96178));
                        h = await e(f, o, l);
                    }
                    if (a) {
                        let { initBrowserLogs: e } = await r.e(7860).then(r.bind(r, 37860));
                        d = e(f, a);
                    }
                    if (u) {
                        let { initBrowserMetrics: e } = await r.e(1736).then(r.bind(r, 51736));
                        p = e(f, u);
                    }
                    let m = () => {};
                    if (c) {
                        let { enableInstrumentations: e } = await r.e(6092).then(r.bind(r, 26092));
                        m = e(c, h, p, d);
                    }
                    return ((0, i.r)(), { shutdown: m });
                };
        },
        20700: (e, t, r) => {
            'use strict';
            r.d(t, { P: () => n, u: () => o });
            var i = r(23733),
                s = r(44503);
            let n = (e) => ({ type: s.D.DEFAULT }),
                o = (e) => i.h.CUMULATIVE;
        },
        20969: (e, t, r) => {
            'use strict';
            r.d(t, { c: () => i });
            let i = async (e) => new Promise((t) => setTimeout(t, e));
        },
        23733: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { h: () => i }),
                (function (e) {
                    ((e[(e.DELTA = 0)] = 'DELTA'), (e[(e.CUMULATIVE = 1)] = 'CUMULATIVE'));
                })(i || (i = {})));
        },
        27992: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => i });
            class i extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: r = 'E_INTERNAL', data: s = {}, ...n } = t,
                        o = e || 'Internal error';
                    (super(o, n), (this.message = o), (this.code = r), (this.data = s), (this.stack = Error(o).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        28961: (e, t, r) => {
            'use strict';
            r.d(t, { q: () => u });
            var i = r(72886),
                s = new ((function () {
                    function e() {}
                    return (
                        (e.prototype.getMeter = function (e, t, r) {
                            return i.Dq;
                        }),
                        e
                    );
                })())(),
                n = r(39160),
                o = r(58785),
                a = 'metrics',
                u = (function () {
                    function e() {}
                    return (
                        (e.getInstance = function () {
                            return (this._instance || (this._instance = new e()), this._instance);
                        }),
                        (e.prototype.setGlobalMeterProvider = function (e) {
                            return (0, n.$G)(a, e, o.K.instance());
                        }),
                        (e.prototype.getMeterProvider = function () {
                            return (0, n.mS)(a) || s;
                        }),
                        (e.prototype.getMeter = function (e, t, r) {
                            return this.getMeterProvider().getMeter(e, t, r);
                        }),
                        (e.prototype.disable = function () {
                            (0, n.kv)(a, o.K.instance());
                        }),
                        e
                    );
                })().getInstance();
        },
        29518: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { X: () => i }),
                (function (e) {
                    ((e[(e.NONE = 0)] = 'NONE'), (e[(e.SAMPLED = 1)] = 'SAMPLED'));
                })(i || (i = {})));
        },
        32813: (e, t, r) => {
            'use strict';
            r.d(t, { Q: () => C });
            class i extends Error {
                constructor(e, t, r) {
                    let i = e.status || 0 === e.status ? e.status : '',
                        s = e.statusText || '',
                        n = `${i} ${s}`.trim();
                    (super(`Request failed with ${n ? `status code ${n}` : 'an unknown error'}`),
                        Object.defineProperty(this, 'response', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'request', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'options', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.name = 'HTTPError'),
                        (this.response = e),
                        (this.request = t),
                        (this.options = r));
                }
            }
            class s extends Error {
                constructor(e) {
                    (super('Request timed out'),
                        Object.defineProperty(this, 'request', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.name = 'TimeoutError'),
                        (this.request = e));
                }
            }
            let n = (e) => null !== e && 'object' == typeof e,
                o = (...e) => {
                    for (let t of e) if ((!n(t) || Array.isArray(t)) && void 0 !== t) throw TypeError('The `options` argument must be an object');
                    return u({}, ...e);
                },
                a = (e = {}, t = {}) => {
                    let r = new globalThis.Headers(e),
                        i = t instanceof globalThis.Headers;
                    for (let [e, s] of new globalThis.Headers(t).entries()) (i && 'undefined' === s) || void 0 === s ? r.delete(e) : r.set(e, s);
                    return r;
                },
                u = (...e) => {
                    let t = {},
                        r = {};
                    for (let i of e)
                        if (Array.isArray(i)) (Array.isArray(t) || (t = []), (t = [...t, ...i]));
                        else if (n(i)) {
                            for (let [e, r] of Object.entries(i)) (n(r) && e in t && (r = u(t[e], r)), (t = { ...t, [e]: r }));
                            n(i.headers) && ((r = a(r, i.headers)), (t.headers = r));
                        }
                    return t;
                },
                c = (() => {
                    let e = !1,
                        t = !1,
                        r = 'function' == typeof globalThis.Request;
                    return (
                        'function' == typeof globalThis.ReadableStream &&
                            r &&
                            (t = new globalThis.Request('https://a.com', {
                                body: new globalThis.ReadableStream(),
                                method: 'POST',
                                get duplex() {
                                    return ((e = !0), 'half');
                                },
                            }).headers.has('Content-Type')),
                        e && !t
                    );
                })(),
                l = 'function' == typeof globalThis.AbortController,
                h = 'function' == typeof globalThis.ReadableStream,
                d = 'function' == typeof globalThis.FormData,
                p = ['get', 'post', 'put', 'patch', 'head', 'delete'],
                f = { json: 'application/json', text: 'text/*', formData: 'multipart/form-data', arrayBuffer: '*/*', blob: '*/*' },
                m = Symbol('stop'),
                g = [413, 429, 503],
                y = {
                    limit: 2,
                    methods: ['get', 'put', 'head', 'delete', 'options', 'trace'],
                    statusCodes: [408, 413, 429, 500, 502, 503, 504],
                    afterStatusCodes: g,
                    maxRetryAfter: 1 / 0,
                    backoffLimit: 1 / 0,
                };
            async function b(e, t, r) {
                return new Promise((i, n) => {
                    let o = setTimeout(() => {
                        (t && t.abort(), n(new s(e)));
                    }, r.timeout);
                    r.fetch(e)
                        .then(i)
                        .catch(n)
                        .then(() => {
                            clearTimeout(o);
                        });
                });
            }
            let _ = !!globalThis.DOMException;
            function v(e) {
                if (_) return new DOMException(e?.reason ?? 'The operation was aborted.', 'AbortError');
                let t = Error(e?.reason ?? 'The operation was aborted.');
                return ((t.name = 'AbortError'), t);
            }
            async function w(e, { signal: t }) {
                return new Promise((r, i) => {
                    if (t) {
                        if (t.aborted) return void i(v(t));
                        t.addEventListener('abort', s, { once: !0 });
                    }
                    function s() {
                        (i(v(t)), clearTimeout(n));
                    }
                    let n = setTimeout(() => {
                        (t?.removeEventListener('abort', s), r());
                    }, e);
                });
            }
            class E {
                static create(e, t) {
                    let r = new E(e, t),
                        s = async () => {
                            if (r._options.timeout > 0x7fffffff) throw RangeError('The `timeout` option cannot be greater than 2147483647');
                            await Promise.resolve();
                            let e = await r._fetch();
                            for (let t of r._options.hooks.afterResponse) {
                                let i = await t(r.request, r._options, r._decorateResponse(e.clone()));
                                i instanceof globalThis.Response && (e = i);
                            }
                            if ((r._decorateResponse(e), !e.ok && r._options.throwHttpErrors)) {
                                let t = new i(e, r.request, r._options);
                                for (let e of r._options.hooks.beforeError) t = await e(t);
                                throw t;
                            }
                            if (r._options.onDownloadProgress) {
                                if ('function' != typeof r._options.onDownloadProgress) throw TypeError('The `onDownloadProgress` option must be a function');
                                if (!h) throw Error('Streams are not supported in your environment. `ReadableStream` is missing.');
                                return r._stream(e.clone(), r._options.onDownloadProgress);
                            }
                            return e;
                        },
                        n = r._options.retry.methods.includes(r.request.method.toLowerCase()) ? r._retry(s) : s();
                    for (let [e, i] of Object.entries(f))
                        n[e] = async () => {
                            r.request.headers.set('accept', r.request.headers.get('accept') || i);
                            let s = (await n).clone();
                            if ('json' === e) {
                                if (204 === s.status || 0 === (await s.clone().arrayBuffer()).byteLength) return '';
                                if (t.parseJson) return t.parseJson(await s.text());
                            }
                            return s[e]();
                        };
                    return n;
                }
                constructor(e, t = {}) {
                    if (
                        (Object.defineProperty(this, 'request', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'abortController', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, '_retryCount', { enumerable: !0, configurable: !0, writable: !0, value: 0 }),
                        Object.defineProperty(this, '_input', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, '_options', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this._input = e),
                        (this._options = {
                            credentials: this._input.credentials || 'same-origin',
                            ...t,
                            headers: a(this._input.headers, t.headers),
                            hooks: u({ beforeRequest: [], beforeRetry: [], beforeError: [], afterResponse: [] }, t.hooks),
                            method: ((e) => (p.includes(e) ? e.toUpperCase() : e))(t.method ?? this._input.method),
                            prefixUrl: String(t.prefixUrl || ''),
                            retry: ((e = {}) => {
                                if ('number' == typeof e) return { ...y, limit: e };
                                if (e.methods && !Array.isArray(e.methods)) throw Error('retry.methods must be an array');
                                if (e.statusCodes && !Array.isArray(e.statusCodes)) throw Error('retry.statusCodes must be an array');
                                return { ...y, ...e, afterStatusCodes: g };
                            })(t.retry),
                            throwHttpErrors: !1 !== t.throwHttpErrors,
                            timeout: void 0 === t.timeout ? 1e4 : t.timeout,
                            fetch: t.fetch ?? globalThis.fetch.bind(globalThis),
                        }),
                        'string' != typeof this._input && !(this._input instanceof URL || this._input instanceof globalThis.Request))
                    )
                        throw TypeError('`input` must be a string, URL, or Request');
                    if (this._options.prefixUrl && 'string' == typeof this._input) {
                        if (this._input.startsWith('/')) throw Error('`input` must not begin with a slash when using `prefixUrl`');
                        (this._options.prefixUrl.endsWith('/') || (this._options.prefixUrl += '/'), (this._input = this._options.prefixUrl + this._input));
                    }
                    if (l) {
                        if (((this.abortController = new globalThis.AbortController()), this._options.signal)) {
                            let e = this._options.signal;
                            this._options.signal.addEventListener('abort', () => {
                                this.abortController.abort(e.reason);
                            });
                        }
                        this._options.signal = this.abortController.signal;
                    }
                    if ((c && (this._options.duplex = 'half'), (this.request = new globalThis.Request(this._input, this._options)), this._options.searchParams)) {
                        let e =
                                'string' == typeof this._options.searchParams
                                    ? this._options.searchParams.replace(/^\?/, '')
                                    : new URLSearchParams(this._options.searchParams).toString(),
                            t = this.request.url.replace(/(?:\?.*?)?(?=#|$)/, '?' + e);
                        (((d && this._options.body instanceof globalThis.FormData) || this._options.body instanceof URLSearchParams) &&
                            !(this._options.headers && this._options.headers['content-type']) &&
                            this.request.headers.delete('content-type'),
                            (this.request = new globalThis.Request(new globalThis.Request(t, { ...this.request }), this._options)));
                    }
                    void 0 !== this._options.json &&
                        ((this._options.body = JSON.stringify(this._options.json)),
                        this.request.headers.set('content-type', this._options.headers.get('content-type') ?? 'application/json'),
                        (this.request = new globalThis.Request(this.request, { body: this._options.body })));
                }
                _calculateRetryDelay(e) {
                    if ((this._retryCount++, this._retryCount < this._options.retry.limit && !(e instanceof s))) {
                        if (e instanceof i) {
                            if (!this._options.retry.statusCodes.includes(e.response.status)) return 0;
                            let t = e.response.headers.get('Retry-After');
                            if (t && this._options.retry.afterStatusCodes.includes(e.response.status)) {
                                let e = Number(t);
                                return (Number.isNaN(e) ? (e = Date.parse(t) - Date.now()) : (e *= 1e3),
                                void 0 !== this._options.retry.maxRetryAfter && e > this._options.retry.maxRetryAfter)
                                    ? 0
                                    : e;
                            }
                            if (413 === e.response.status) return 0;
                        }
                        return Math.min(this._options.retry.backoffLimit, 0.3 * 2 ** (this._retryCount - 1) * 1e3);
                    }
                    return 0;
                }
                _decorateResponse(e) {
                    return (this._options.parseJson && (e.json = async () => this._options.parseJson(await e.text())), e);
                }
                async _retry(e) {
                    try {
                        return await e();
                    } catch (r) {
                        let t = Math.min(this._calculateRetryDelay(r), 0x7fffffff);
                        if (0 !== t && this._retryCount > 0) {
                            for (let e of (await w(t, { signal: this._options.signal }), this._options.hooks.beforeRetry))
                                if ((await e({ request: this.request, options: this._options, error: r, retryCount: this._retryCount })) === m) return;
                            return this._retry(e);
                        }
                        throw r;
                    }
                }
                async _fetch() {
                    for (let e of this._options.hooks.beforeRequest) {
                        let t = await e(this.request, this._options);
                        if (t instanceof Request) {
                            this.request = t;
                            break;
                        }
                        if (t instanceof Response) return t;
                    }
                    return !1 === this._options.timeout ? this._options.fetch(this.request.clone()) : b(this.request.clone(), this.abortController, this._options);
                }
                _stream(e, t) {
                    let r = Number(e.headers.get('content-length')) || 0,
                        i = 0;
                    return 204 === e.status
                        ? (t && t({ percent: 1, totalBytes: r, transferredBytes: i }, new Uint8Array()),
                          new globalThis.Response(null, { status: e.status, statusText: e.statusText, headers: e.headers }))
                        : new globalThis.Response(
                              new globalThis.ReadableStream({
                                  async start(s) {
                                      let n = e.body.getReader();
                                      async function o() {
                                          let { done: e, value: a } = await n.read();
                                          if (e) return void s.close();
                                          (t && ((i += a.byteLength), t({ percent: 0 === r ? 0 : i / r, transferredBytes: i, totalBytes: r }, a)),
                                              s.enqueue(a),
                                              await o());
                                      }
                                      (t && t({ percent: 0, transferredBytes: 0, totalBytes: r }, new Uint8Array()), await o());
                                  },
                              }),
                              { status: e.status, statusText: e.statusText, headers: e.headers },
                          );
                }
            }
            let T = (e) => {
                    let t = (t, r) => E.create(t, o(e, r));
                    for (let r of p) t[r] = (t, i) => E.create(t, o(e, i, { method: r }));
                    return ((t.create = (e) => T(o(e))), (t.extend = (t) => T(o(e, t))), (t.stop = m), t);
                },
                A = T();
            var O = r(46606),
                S = r(91136),
                x = r(19840);
            let R = { retryLimit: 0, retryDelay: 0 };
            var M = r(20969);
            let L = async ({ options: e, error: t, retryAttempt: r, clientRetryConfig: i }) => {
                    if (t?.response?.headers?.get('Retry-After')) return;
                    let s = (({ retryAttempt: e, error: t, retryAfter: r, retryPolicyConfig: i }) => {
                        if (!i) return R;
                        if (r) return i.totalRequestsLimit > e ? { retryLimit: i.totalRequestsLimit, retryDelay: r } : R;
                        if (i.statusCodes[t]) {
                            let r = i.statusCodes[t];
                            if (r?.attempts?.length && r.attempts.length >= e) return { retryLimit: r.attempts.length + 1, retryDelay: r.attempts[e - 1] || 1 };
                        }
                        return R;
                    })({
                        error: ((e) => (e?.code === 'ETIMEDOUT' ? 'TIMEOUT' : (e.response && (e.response.status || e.response.statusCode)) || 'NON_HTTP_ERROR'))(t),
                        retryAttempt: r,
                        retryPolicyConfig: i?.config,
                    });
                    ((e.retry.limit = s.retryLimit), await (0, M.c)(s.retryDelay));
                },
                I = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'get', 'post', 'put', 'patch', 'delete', 'head'];
            class C {
                client;
                afterTimeoutHooks = [];
                requestDoneHooks = [];
                constructor(e = {}) {
                    ((this.client = A.create(this.optionsConverter(e))),
                        (this.afterTimeoutHooks = e.hooks?.afterTimeout ?? []),
                        (this.requestDoneHooks = e.hooks?.onRequestDone ?? []));
                }
                async get(e, t = {}) {
                    return this.request(e, { ...t, method: 'GET' });
                }
                async post(e, t = {}) {
                    return this.request(e, { ...t, method: 'POST' });
                }
                async put(e, t = {}) {
                    return this.request(e, { ...t, method: 'PUT' });
                }
                async patch(e, t = {}) {
                    return this.request(e, { ...t, method: 'PATCH' });
                }
                async delete(e, t = {}) {
                    return this.request(e, { ...t, method: 'DELETE' });
                }
                async head(e, t = {}) {
                    return this.request(e, { ...t, method: 'HEAD' });
                }
                async request(e, t) {
                    let r, n;
                    try {
                        let i = Date.now(),
                            s = await this.client(e, this.optionsConverter(t)),
                            n = Date.now() - i;
                        return (r = this.responseConverter(s, t, { start: i, response: n }));
                    } catch (e) {
                        if (e instanceof i) throw (n = this.errorConverter(e));
                        if (e instanceof s)
                            throw (
                                this.afterTimeoutHooks.forEach((t) => {
                                    t(this.errorConverter(e));
                                }),
                                (n = this.errorConverter(e))
                            );
                        throw ((n = e), e);
                    } finally {
                        this.requestDoneHooks.forEach((i) => {
                            i({ url: e, options: t, response: r, error: n });
                        });
                    }
                }
                optionsConverter(e) {
                    let {
                            prefixUrl: t,
                            method: r,
                            searchParams: i,
                            headers: s,
                            json: n,
                            hooks: o,
                            retry: a,
                            timeout: u,
                            body: c,
                            credentials: l,
                            signal: h,
                            excludeHeaders: d,
                        } = e,
                        p = {};
                    if (
                        (void 0 !== l && (p.credentials = l),
                        void 0 !== t && (p.prefixUrl = t),
                        void 0 !== r && (p.method = r),
                        void 0 !== s && (p.headers = { ...s, 'user-agent': s['user-agent'] ?? s['User-Agent'] }),
                        void 0 !== i && (p.searchParams = i),
                        void 0 !== n && (p.json = n),
                        'number' == typeof u && (p.timeout = u),
                        void 0 !== c && (p.body = c),
                        void 0 !== h && (p.signal = h),
                        a?.config &&
                            ((p.retry = {
                                limit: a.config.totalRequestsLimit,
                                backoffLimit: 1,
                                statusCodes: Object.keys(a.config.statusCodes)
                                    .filter((e) => !isNaN(Number(e)))
                                    .map((e) => parseInt(e, 10)),
                                methods: I,
                            }),
                            (p.hooks = p.hooks || {}),
                            (p.hooks.beforeRetry = p.hooks.beforeRetry || []),
                            p.hooks.beforeRetry.push(async (e) => {
                                await L({ request: e.request, options: e.options, error: e.error, retryAttempt: e.retryCount, clientRetryConfig: a });
                            })),
                        o)
                    ) {
                        let e,
                            { beforeRequest: t, beforeRetry: r, beforeError: i, afterResponse: s } = o;
                        (void 0 === p.hooks && (p.hooks = {}),
                            Array.isArray(t) &&
                                (p.hooks.beforeRequest = t.map((t) => async (r, i) => {
                                    e = Date.now();
                                    let s = { ...this.normalizeOptions(r, i), headers: r.headers };
                                    await t(s);
                                })),
                            Array.isArray(r) &&
                                ((p.hooks.beforeRetry = p.hooks.beforeRetry || []),
                                (p.hooks.beforeRetry = p.hooks.beforeRetry.concat(
                                    r.map((e) => async ({ request: t, options: r, error: i, retryCount: s }) => {
                                        await e(this.errorConverter(i, t, r), s);
                                    }),
                                ))),
                            Array.isArray(i) && (p.hooks.beforeError = i.map((e) => async (t) => (await e(this.errorConverter(t)), t))),
                            Array.isArray(s) &&
                                (p.hooks.afterResponse = s.map((t) => async (r, i, s) => {
                                    let n = this.normalizeOptions(r, i),
                                        o = Date.now();
                                    return (await t(this.responseConverter(s, n, { start: e, response: o })), s);
                                })));
                    }
                    return (
                        void 0 !== d &&
                            (void 0 === p.hooks && (p.hooks = {}),
                            void 0 === p.hooks.beforeRequest && (p.hooks.beforeRequest = []),
                            p.hooks.beforeRequest.push((e) => {
                                if (d) for (let t of d) e.headers.has(t) && e.headers.delete(t);
                            })),
                        p
                    );
                }
                responseConverter(e, t, r) {
                    return {
                        headers: Object.fromEntries(e.headers.entries()),
                        statusCode: e.status,
                        statusMessage: e.statusText,
                        url: e.url,
                        json: e.json.bind(e),
                        text: e.text.bind(e),
                        arrayBuffer: e.arrayBuffer.bind(e),
                        timings: r,
                        clone: () => this.responseConverter(e.clone(), t, r),
                        request: { prefixUrl: t.prefixUrl, headers: t.headers, searchParams: t.searchParams, method: t.method },
                    };
                }
                normalizeOptions(e, t) {
                    let r = new URL(e.url);
                    return {
                        headers: this.normalizeHeaders(t.headers),
                        searchParams: new URLSearchParams(r.search),
                        json: e.json,
                        url: e.url,
                        method: this.convertMethod(t.method),
                        timeout: void 0,
                    };
                }
                normalizeHeaders(e) {
                    return void 0 === e ? {} : e instanceof Headers ? Object.fromEntries(e.entries()) : Array.isArray(e) ? Object.fromEntries(e) : e;
                }
                errorConverter(e, t, r) {
                    if (e instanceof i || e instanceof s) return new x.G(e.message, { statusCode: e instanceof s ? O.X.REQUEST_TIMEOUT : e.response.status, cause: e });
                    let n = null;
                    return (
                        t && r && (n = { headers: r?.headers, originalRequestHeaders: t.headers, url: t?.url, method: t?.method }),
                        new S.m(e.message, { cause: { error: e, request: n } })
                    );
                }
                convertMethod(e) {
                    return void 0 !== e && I.includes(e) ? e.toUpperCase() : 'GET';
                }
                convertMethods(e) {
                    let t = new Set();
                    return (
                        e.forEach((e) => {
                            I.includes(e) && t.add(e.toUpperCase());
                        }),
                        [...t]
                    );
                }
            }
        },
        38937: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => u });
            var i = r(94114),
                s = class {
                    name;
                    options;
                    store = [];
                    sdkMetric;
                    type;
                    constructor(e, t, r) {
                        ((this.name = e), (this.options = r), (this.type = t));
                    }
                    add(e, t) {
                        if (this.sdkMetric) return void this.sdkMetric.add(e, t);
                        this.store.push({ value: e, attributes: t });
                    }
                    setSdkMetric(e) {
                        if (!this.sdkMetric) {
                            switch (this.type) {
                                case 'counter':
                                default:
                                    this.sdkMetric = e.createCounter(this.name, this.options);
                                    break;
                                case 'upDownCounter':
                                    this.sdkMetric = e.createUpDownCounter(this.name, this.options);
                            }
                            for (let e of this.store) this.sdkMetric.add(e.value, e.attributes);
                        }
                    }
                },
                n = class {
                    addCallback(e) {}
                    removeCallback(e) {}
                },
                o = class {
                    name;
                    options;
                    store = [];
                    sdkMetric;
                    type;
                    constructor(e, t, r) {
                        ((this.name = e), (this.options = r), (this.type = t));
                    }
                    record(e, t) {
                        if (this.sdkMetric) return void this.sdkMetric.record(e, t);
                        this.store.push({ value: e, attributes: t });
                    }
                    setSdkMetric(e) {
                        if (!this.sdkMetric) {
                            switch (this.type) {
                                case 'gauge':
                                default:
                                    this.sdkMetric = e.createGauge(this.name, this.options);
                                    break;
                                case 'histogram':
                                    this.sdkMetric = e.createHistogram(this.name, this.options);
                            }
                            for (let e of this.store) this.sdkMetric.record(e.value, e.attributes);
                        }
                    }
                },
                a = class {
                    createGauge(e, t) {
                        return new o(e, 'gauge', t);
                    }
                    createHistogram(e, t) {
                        return new o(e, 'histogram', t);
                    }
                    createCounter(e, t) {
                        return new s(e, 'counter', t);
                    }
                    createUpDownCounter(e, t) {
                        return new s(e, 'upDownCounter', t);
                    }
                    createObservableGauge(e, t) {
                        return new n();
                    }
                    createObservableCounter(e, t) {
                        return new n();
                    }
                    createObservableUpDownCounter(e, t) {
                        return new n();
                    }
                    addBatchObservableCallback(e, t) {}
                    removeBatchObservableCallback(e) {}
                },
                u = class {
                    internalMeter;
                    state;
                    customMetrics = [];
                    constructor() {
                        if (((this.state = (0, i.n)()), this.state.internalMeter && this.state.sdkReady)) {
                            this.internalMeter = this.state.internalMeter;
                            return;
                        }
                        ((this.internalMeter = new a()), this.state.onReadyCallbacks?.push(({ meter: e }) => this.setInternalMeter(e)));
                    }
                    setInternalMeter(e) {
                        for (let t of ((this.internalMeter = e), this.customMetrics)) t.setSdkMetric(e);
                    }
                    createRateCounter(e, t) {
                        let r = this.internalMeter.createCounter(e, t);
                        return (r instanceof s && this.customMetrics.push(r), r);
                    }
                    createCounter(e, t) {
                        let r = this.internalMeter.createUpDownCounter(e, t);
                        return (r instanceof s && this.customMetrics.push(r), r);
                    }
                    createHistogram(e, t) {
                        let r = this.internalMeter.createHistogram(e, t);
                        return (r instanceof o && this.customMetrics.push(r), r);
                    }
                    createGauge(e, t) {
                        let r = this.internalMeter.createGauge(e, t);
                        return (r instanceof o && this.customMetrics.push(r), r);
                    }
                    createUpDownCounter(e, t) {
                        let r = this.internalMeter.createUpDownCounter(e, t);
                        return (r instanceof s && this.customMetrics.push(r), r);
                    }
                    createObservableGauge(e, t) {
                        return this.internalMeter.createObservableGauge(e, t);
                    }
                    createObservableRateCounter(e, t) {
                        return this.internalMeter.createObservableCounter(e, t);
                    }
                    createObservableCounter(e, t) {
                        return this.internalMeter.createObservableUpDownCounter(e, t);
                    }
                    createObservableUpDownCounter(e, t) {
                        return this.internalMeter.createObservableUpDownCounter(e, t);
                    }
                    addBatchObservableCallback(e, t) {
                        return this.internalMeter.addBatchObservableCallback(e, t);
                    }
                    removeBatchObservableCallback(e, t) {
                        return this.internalMeter.removeBatchObservableCallback(e, t);
                    }
                };
        },
        39160: (e, t, r) => {
            'use strict';
            r.d(t, { mS: () => c, $G: () => u, kv: () => l });
            var i = 'object' == typeof globalThis ? globalThis : 'object' == typeof self ? self : 'object' == typeof window ? window : 'object' == typeof r.g ? r.g : {},
                s = '1.9.0',
                n = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/,
                o = (function (e) {
                    var t = new Set([e]),
                        r = new Set(),
                        i = e.match(n);
                    if (!i)
                        return function () {
                            return !1;
                        };
                    var s = { major: +i[1], minor: +i[2], patch: +i[3], prerelease: i[4] };
                    if (null != s.prerelease)
                        return function (t) {
                            return t === e;
                        };
                    function o(e) {
                        return (r.add(e), !1);
                    }
                    return function (e) {
                        if (t.has(e)) return !0;
                        if (r.has(e)) return !1;
                        var i = e.match(n);
                        if (!i) return o(e);
                        var a = { major: +i[1], minor: +i[2], patch: +i[3], prerelease: i[4] };
                        if (null != a.prerelease || s.major !== a.major) return o(e);
                        if (0 === s.major) return s.minor === a.minor && s.patch <= a.patch ? (t.add(e), !0) : o(e);
                        return s.minor <= a.minor ? (t.add(e), !0) : o(e);
                    };
                })(s),
                a = Symbol.for('opentelemetry.js.api.' + s.split('.')[0]);
            function u(e, t, r, n) {
                void 0 === n && (n = !1);
                var o,
                    u = (i[a] = null != (o = i[a]) ? o : { version: s });
                if (!n && u[e]) {
                    var c = Error('@opentelemetry/api: Attempted duplicate registration of API: ' + e);
                    return (r.error(c.stack || c.message), !1);
                }
                if (u.version !== s) {
                    var c = Error('@opentelemetry/api: Registration of version v' + u.version + ' for ' + e + ' does not match previously registered API v' + s);
                    return (r.error(c.stack || c.message), !1);
                }
                return ((u[e] = t), r.debug('@opentelemetry/api: Registered a global for ' + e + ' v' + s + '.'), !0);
            }
            function c(e) {
                var t,
                    r,
                    s = null == (t = i[a]) ? void 0 : t.version;
                if (s && o(s)) return null == (r = i[a]) ? void 0 : r[e];
            }
            function l(e, t) {
                t.debug('@opentelemetry/api: Unregistering a global for ' + e + ' v' + s + '.');
                var r = i[a];
                r && delete r[e];
            }
        },
        42195: (e, t, r) => {
            'use strict';
            function i(e) {
                let t = Object.keys(e);
                return 0 === t.length ? '' : JSON.stringify((t = t.sort()).map((t) => [t, e[t]]));
            }
            function s(e) {
                return `${e.name}:${e.version ?? ''}:${e.schemaUrl ?? ''}`;
            }
            r.d(t, { Dm: () => u, MU: () => n, Pz: () => c, UY: () => s, eM: () => i, od: () => o, yZ: () => a });
            class n extends Error {
                constructor(e) {
                    (super(e), Object.setPrototypeOf(this, n.prototype));
                }
            }
            function o(e, t) {
                let r;
                return Promise.race([
                    e,
                    new Promise(function (e, i) {
                        r = setTimeout(function () {
                            i(new n('Operation timed out.'));
                        }, t);
                    }),
                ]).then(
                    (e) => (clearTimeout(r), e),
                    (e) => {
                        throw (clearTimeout(r), e);
                    },
                );
            }
            function a(e, t) {
                if (e.size !== t.size) return !1;
                for (let r of e) if (!t.has(r)) return !1;
                return !0;
            }
            function u(e, t) {
                let r = 0,
                    i = e.length - 1,
                    s = e.length;
                for (; i >= r;) {
                    let n = r + Math.trunc((i - r) / 2);
                    e[n] < t ? (r = n + 1) : ((s = n), (i = n - 1));
                }
                return s;
            }
            function c(e, t) {
                return e.toLowerCase() === t.toLowerCase();
            }
        },
        44503: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => s, E: () => G });
            var i,
                s,
                n = r(85853);
            !(function (e) {
                ((e[(e.DROP = 0)] = 'DROP'),
                    (e[(e.SUM = 1)] = 'SUM'),
                    (e[(e.LAST_VALUE = 2)] = 'LAST_VALUE'),
                    (e[(e.HISTOGRAM = 3)] = 'HISTOGRAM'),
                    (e[(e.EXPONENTIAL_HISTOGRAM = 4)] = 'EXPONENTIAL_HISTOGRAM'));
            })(i || (i = {}));
            class o {
                kind = i.DROP;
                createAccumulation() {}
                merge(e, t) {}
                diff(e, t) {}
                toMetricData(e, t, r, i) {}
            }
            var a = r(72337);
            class u {
                startTime;
                monotonic;
                _current;
                reset;
                constructor(e, t, r = 0, i = !1) {
                    ((this.startTime = e), (this.monotonic = t), (this._current = r), (this.reset = i));
                }
                record(e) {
                    (this.monotonic && e < 0) || (this._current += e);
                }
                setStartTime(e) {
                    this.startTime = e;
                }
                toPointValue() {
                    return this._current;
                }
            }
            class c {
                kind = i.SUM;
                monotonic;
                constructor(e) {
                    this.monotonic = e;
                }
                createAccumulation(e) {
                    return new u(e, this.monotonic);
                }
                merge(e, t) {
                    let r = e.toPointValue(),
                        i = t.toPointValue();
                    return t.reset ? new u(t.startTime, this.monotonic, i, t.reset) : new u(e.startTime, this.monotonic, r + i);
                }
                diff(e, t) {
                    let r = e.toPointValue(),
                        i = t.toPointValue();
                    return this.monotonic && r > i ? new u(t.startTime, this.monotonic, i, !0) : new u(t.startTime, this.monotonic, i - r);
                }
                toMetricData(e, t, r, i) {
                    return {
                        descriptor: e,
                        aggregationTemporality: t,
                        dataPointType: a.n.SUM,
                        dataPoints: r.map(([e, t]) => ({ attributes: e, startTime: t.startTime, endTime: i, value: t.toPointValue() })),
                        isMonotonic: this.monotonic,
                    };
                }
            }
            var l = r(88223);
            class h {
                startTime;
                _current;
                sampleTime;
                constructor(e, t = 0, r = [0, 0]) {
                    ((this.startTime = e), (this._current = t), (this.sampleTime = r));
                }
                record(e) {
                    ((this._current = e), (this.sampleTime = (0, l.lg)(Date.now())));
                }
                setStartTime(e) {
                    this.startTime = e;
                }
                toPointValue() {
                    return this._current;
                }
            }
            class d {
                kind = i.LAST_VALUE;
                createAccumulation(e) {
                    return new h(e);
                }
                merge(e, t) {
                    let r = (0, l.w_)(t.sampleTime) >= (0, l.w_)(e.sampleTime) ? t : e;
                    return new h(e.startTime, r.toPointValue(), r.sampleTime);
                }
                diff(e, t) {
                    let r = (0, l.w_)(t.sampleTime) >= (0, l.w_)(e.sampleTime) ? t : e;
                    return new h(t.startTime, r.toPointValue(), r.sampleTime);
                }
                toMetricData(e, t, r, i) {
                    return {
                        descriptor: e,
                        aggregationTemporality: t,
                        dataPointType: a.n.GAUGE,
                        dataPoints: r.map(([e, t]) => ({ attributes: e, startTime: t.startTime, endTime: i, value: t.toPointValue() })),
                    };
                }
            }
            var p = r(42195);
            class f {
                startTime;
                _boundaries;
                _recordMinMax;
                _current;
                constructor(
                    e,
                    t,
                    r = !0,
                    i = (function (e) {
                        let t = e.map(() => 0);
                        return (t.push(0), { buckets: { boundaries: e, counts: t }, sum: 0, count: 0, hasMinMax: !1, min: 1 / 0, max: -1 / 0 });
                    })(t),
                ) {
                    ((this.startTime = e), (this._boundaries = t), (this._recordMinMax = r), (this._current = i));
                }
                record(e) {
                    if (Number.isNaN(e)) return;
                    ((this._current.count += 1),
                        (this._current.sum += e),
                        this._recordMinMax &&
                            ((this._current.min = Math.min(e, this._current.min)), (this._current.max = Math.max(e, this._current.max)), (this._current.hasMinMax = !0)));
                    let t = (0, p.Dm)(this._boundaries, e);
                    this._current.buckets.counts[t] += 1;
                }
                setStartTime(e) {
                    this.startTime = e;
                }
                toPointValue() {
                    return this._current;
                }
            }
            class m {
                kind = i.HISTOGRAM;
                _boundaries;
                _recordMinMax;
                constructor(e, t) {
                    ((this._boundaries = e), (this._recordMinMax = t));
                }
                createAccumulation(e) {
                    return new f(e, this._boundaries, this._recordMinMax);
                }
                merge(e, t) {
                    let r = e.toPointValue(),
                        i = t.toPointValue(),
                        s = r.buckets.counts,
                        n = i.buckets.counts,
                        o = Array(s.length);
                    for (let e = 0; e < s.length; e++) o[e] = s[e] + n[e];
                    let a = 1 / 0,
                        u = -1 / 0;
                    return (
                        this._recordMinMax &&
                            (r.hasMinMax && i.hasMinMax
                                ? ((a = Math.min(r.min, i.min)), (u = Math.max(r.max, i.max)))
                                : r.hasMinMax
                                  ? ((a = r.min), (u = r.max))
                                  : i.hasMinMax && ((a = i.min), (u = i.max))),
                        new f(e.startTime, r.buckets.boundaries, this._recordMinMax, {
                            buckets: { boundaries: r.buckets.boundaries, counts: o },
                            count: r.count + i.count,
                            sum: r.sum + i.sum,
                            hasMinMax: this._recordMinMax && (r.hasMinMax || i.hasMinMax),
                            min: a,
                            max: u,
                        })
                    );
                }
                diff(e, t) {
                    let r = e.toPointValue(),
                        i = t.toPointValue(),
                        s = r.buckets.counts,
                        n = i.buckets.counts,
                        o = Array(s.length);
                    for (let e = 0; e < s.length; e++) o[e] = n[e] - s[e];
                    return new f(t.startTime, r.buckets.boundaries, this._recordMinMax, {
                        buckets: { boundaries: r.buckets.boundaries, counts: o },
                        count: i.count - r.count,
                        sum: i.sum - r.sum,
                        hasMinMax: !1,
                        min: 1 / 0,
                        max: -1 / 0,
                    });
                }
                toMetricData(e, t, r, i) {
                    return {
                        descriptor: e,
                        aggregationTemporality: t,
                        dataPointType: a.n.HISTOGRAM,
                        dataPoints: r.map(([t, r]) => {
                            let s = r.toPointValue(),
                                n =
                                    e.type === a.O.GAUGE ||
                                    e.type === a.O.UP_DOWN_COUNTER ||
                                    e.type === a.O.OBSERVABLE_GAUGE ||
                                    e.type === a.O.OBSERVABLE_UP_DOWN_COUNTER;
                            return {
                                attributes: t,
                                startTime: r.startTime,
                                endTime: i,
                                value: {
                                    min: s.hasMinMax ? s.min : void 0,
                                    max: s.hasMinMax ? s.max : void 0,
                                    sum: n ? void 0 : s.sum,
                                    buckets: s.buckets,
                                    count: s.count,
                                },
                            };
                        }),
                    };
                }
            }
            class g {
                backing;
                indexBase;
                indexStart;
                indexEnd;
                constructor(e = new y(), t = 0, r = 0, i = 0) {
                    ((this.backing = e), (this.indexBase = t), (this.indexStart = r), (this.indexEnd = i));
                }
                get offset() {
                    return this.indexStart;
                }
                get length() {
                    return 0 === this.backing.length || (this.indexEnd === this.indexStart && 0 === this.at(0)) ? 0 : this.indexEnd - this.indexStart + 1;
                }
                counts() {
                    return Array.from({ length: this.length }, (e, t) => this.at(t));
                }
                at(e) {
                    let t = this.indexBase - this.indexStart;
                    return (e < t && (e += this.backing.length), (e -= t), this.backing.countAt(e));
                }
                incrementBucket(e, t) {
                    this.backing.increment(e, t);
                }
                decrementBucket(e, t) {
                    this.backing.decrement(e, t);
                }
                trim() {
                    for (let e = 0; e < this.length; e++)
                        if (0 !== this.at(e)) {
                            this.indexStart += e;
                            break;
                        } else if (e === this.length - 1) {
                            this.indexStart = this.indexEnd = this.indexBase = 0;
                            return;
                        }
                    for (let e = this.length - 1; e >= 0; e--)
                        if (0 !== this.at(e)) {
                            this.indexEnd -= this.length - e - 1;
                            break;
                        }
                    this._rotate();
                }
                downscale(e) {
                    this._rotate();
                    let t = 1 + this.indexEnd - this.indexStart,
                        r = 1 << e,
                        i = 0,
                        s = 0;
                    for (let e = this.indexStart; e <= this.indexEnd;) {
                        let n = e % r;
                        n < 0 && (n += r);
                        for (let o = n; o < r && i < t; o++) (this._relocateBucket(s, i), i++, e++);
                        s++;
                    }
                    ((this.indexStart >>= e), (this.indexEnd >>= e), (this.indexBase = this.indexStart));
                }
                clone() {
                    return new g(this.backing.clone(), this.indexBase, this.indexStart, this.indexEnd);
                }
                _rotate() {
                    let e = this.indexBase - this.indexStart;
                    0 !== e &&
                        (e > 0
                            ? (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, e), this.backing.reverse(e, this.backing.length))
                            : (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, this.backing.length + e)),
                        (this.indexBase = this.indexStart));
                }
                _relocateBucket(e, t) {
                    e !== t && this.incrementBucket(e, this.backing.emptyBucket(t));
                }
            }
            class y {
                _counts;
                constructor(e = [0]) {
                    this._counts = e;
                }
                get length() {
                    return this._counts.length;
                }
                countAt(e) {
                    return this._counts[e];
                }
                growTo(e, t, r) {
                    let i = Array(e).fill(0);
                    (i.splice(r, this._counts.length - t, ...this._counts.slice(t)), i.splice(0, t, ...this._counts.slice(0, t)), (this._counts = i));
                }
                reverse(e, t) {
                    let r = Math.floor((e + t) / 2) - e;
                    for (let i = 0; i < r; i++) {
                        let r = this._counts[e + i];
                        ((this._counts[e + i] = this._counts[t - i - 1]), (this._counts[t - i - 1] = r));
                    }
                }
                emptyBucket(e) {
                    let t = this._counts[e];
                    return ((this._counts[e] = 0), t);
                }
                increment(e, t) {
                    this._counts[e] += t;
                }
                decrement(e, t) {
                    this._counts[e] >= t ? (this._counts[e] -= t) : (this._counts[e] = 0);
                }
                clone() {
                    return new y([...this._counts]);
                }
            }
            function b(e) {
                let t = new DataView(new ArrayBuffer(8));
                return (t.setFloat64(0, e), ((0x7ff00000 & t.getUint32(0)) >> 20) - 1023);
            }
            function _(e) {
                let t = new DataView(new ArrayBuffer(8));
                t.setFloat64(0, e);
                let r = t.getUint32(0);
                return (1048575 & r) * 0x100000000 + t.getUint32(4);
            }
            function v(e, t) {
                return 0 === e || e === 1 / 0 || e === -1 / 0 || Number.isNaN(e) ? e : e * Math.pow(2, t);
            }
            class w extends Error {}
            class E {
                _shift;
                constructor(e) {
                    this._shift = -e;
                }
                mapToIndex(e) {
                    return e < 22250738585072014e-324 ? this._minNormalLowerBoundaryIndex() : (b(e) + this._rightShift(_(e) - 1, 52)) >> this._shift;
                }
                lowerBoundary(e) {
                    let t = this._minNormalLowerBoundaryIndex();
                    if (e < t) throw new w(`underflow: ${e} is < minimum lower boundary: ${t}`);
                    let r = this._maxNormalLowerBoundaryIndex();
                    if (e > r) throw new w(`overflow: ${e} is > maximum lower boundary: ${r}`);
                    return v(1, e << this._shift);
                }
                get scale() {
                    return 0 === this._shift ? 0 : -this._shift;
                }
                _minNormalLowerBoundaryIndex() {
                    let e = -1022 >> this._shift;
                    return (this._shift < 2 && e--, e);
                }
                _maxNormalLowerBoundaryIndex() {
                    return 1023 >> this._shift;
                }
                _rightShift(e, t) {
                    return Math.floor(e * Math.pow(2, -t));
                }
            }
            class T {
                _scale;
                _scaleFactor;
                _inverseFactor;
                constructor(e) {
                    ((this._scale = e), (this._scaleFactor = v(Math.LOG2E, e)), (this._inverseFactor = v(Math.LN2, -e)));
                }
                mapToIndex(e) {
                    if (e <= 22250738585072014e-324) return this._minNormalLowerBoundaryIndex() - 1;
                    if (0 === _(e)) return (b(e) << this._scale) - 1;
                    let t = Math.floor(Math.log(e) * this._scaleFactor),
                        r = this._maxNormalLowerBoundaryIndex();
                    return t >= r ? r : t;
                }
                lowerBoundary(e) {
                    let t = this._maxNormalLowerBoundaryIndex();
                    if (e >= t) {
                        if (e === t) return 2 * Math.exp((e - (1 << this._scale)) / this._scaleFactor);
                        throw new w(`overflow: ${e} is > maximum lower boundary: ${t}`);
                    }
                    let r = this._minNormalLowerBoundaryIndex();
                    if (e <= r) {
                        if (e === r) return 22250738585072014e-324;
                        if (e === r - 1) return Math.exp((e + (1 << this._scale)) / this._scaleFactor) / 2;
                        throw new w(`overflow: ${e} is < minimum lower boundary: ${r}`);
                    }
                    return Math.exp(e * this._inverseFactor);
                }
                get scale() {
                    return this._scale;
                }
                _minNormalLowerBoundaryIndex() {
                    return -1022 << this._scale;
                }
                _maxNormalLowerBoundaryIndex() {
                    return (1024 << this._scale) - 1;
                }
            }
            let A = Array.from({ length: 31 }, (e, t) => (t > 10 ? new T(t - 10) : new E(t - 10)));
            function O(e) {
                if (e > 20 || e < -10) throw new w(`expected scale >= -10 && <= 20, got: ${e}`);
                return A[e + 10];
            }
            class S {
                static combine(e, t) {
                    return new S(Math.min(e.low, t.low), Math.max(e.high, t.high));
                }
                low;
                high;
                constructor(e, t) {
                    ((this.low = e), (this.high = t));
                }
            }
            class x {
                startTime;
                _maxSize;
                _recordMinMax;
                _sum;
                _count;
                _zeroCount;
                _min;
                _max;
                _positive;
                _negative;
                _mapping;
                constructor(e, t = 160, r = !0, i = 0, s = 0, o = 0, a = 1 / 0, u = -1 / 0, c = new g(), l = new g(), h = O(20)) {
                    ((this.startTime = e),
                        (this._maxSize = t),
                        (this._recordMinMax = r),
                        (this._sum = i),
                        (this._count = s),
                        (this._zeroCount = o),
                        (this._min = a),
                        (this._max = u),
                        (this._positive = c),
                        (this._negative = l),
                        (this._mapping = h),
                        this._maxSize < 2 &&
                            (n.s.warn(`Exponential Histogram Max Size set to ${this._maxSize}, \
                changing to the minimum size of: 2`),
                            (this._maxSize = 2)));
                }
                record(e) {
                    this.updateByIncrement(e, 1);
                }
                setStartTime(e) {
                    this.startTime = e;
                }
                toPointValue() {
                    return {
                        hasMinMax: this._recordMinMax,
                        min: this.min,
                        max: this.max,
                        sum: this.sum,
                        positive: { offset: this.positive.offset, bucketCounts: this.positive.counts() },
                        negative: { offset: this.negative.offset, bucketCounts: this.negative.counts() },
                        count: this.count,
                        scale: this.scale,
                        zeroCount: this.zeroCount,
                    };
                }
                get sum() {
                    return this._sum;
                }
                get min() {
                    return this._min;
                }
                get max() {
                    return this._max;
                }
                get count() {
                    return this._count;
                }
                get zeroCount() {
                    return this._zeroCount;
                }
                get scale() {
                    return this._count === this._zeroCount ? 0 : this._mapping.scale;
                }
                get positive() {
                    return this._positive;
                }
                get negative() {
                    return this._negative;
                }
                updateByIncrement(e, t) {
                    if (!Number.isNaN(e)) {
                        if ((e > this._max && (this._max = e), e < this._min && (this._min = e), (this._count += t), 0 === e)) {
                            this._zeroCount += t;
                            return;
                        }
                        ((this._sum += e * t), e > 0 ? this._updateBuckets(this._positive, e, t) : this._updateBuckets(this._negative, -e, t));
                    }
                }
                merge(e) {
                    (0 === this._count
                        ? ((this._min = e.min), (this._max = e.max))
                        : 0 !== e.count && (e.min < this.min && (this._min = e.min), e.max > this.max && (this._max = e.max)),
                        (this.startTime = e.startTime),
                        (this._sum += e.sum),
                        (this._count += e.count),
                        (this._zeroCount += e.zeroCount));
                    let t = this._minScale(e);
                    (this._downscale(this.scale - t), this._mergeBuckets(this.positive, e, e.positive, t), this._mergeBuckets(this.negative, e, e.negative, t));
                }
                diff(e) {
                    ((this._min = 1 / 0), (this._max = -1 / 0), (this._sum -= e.sum), (this._count -= e.count), (this._zeroCount -= e.zeroCount));
                    let t = this._minScale(e);
                    (this._downscale(this.scale - t), this._diffBuckets(this.positive, e, e.positive, t), this._diffBuckets(this.negative, e, e.negative, t));
                }
                clone() {
                    return new x(
                        this.startTime,
                        this._maxSize,
                        this._recordMinMax,
                        this._sum,
                        this._count,
                        this._zeroCount,
                        this._min,
                        this._max,
                        this.positive.clone(),
                        this.negative.clone(),
                        this._mapping,
                    );
                }
                _updateBuckets(e, t, r) {
                    let i = this._mapping.mapToIndex(t),
                        s = !1,
                        n = 0,
                        o = 0;
                    if (
                        (0 === e.length
                            ? ((e.indexStart = i), (e.indexEnd = e.indexStart), (e.indexBase = e.indexStart))
                            : i < e.indexStart && e.indexEnd - i >= this._maxSize
                              ? ((s = !0), (o = i), (n = e.indexEnd))
                              : i > e.indexEnd && i - e.indexStart >= this._maxSize && ((s = !0), (o = e.indexStart), (n = i)),
                        s)
                    ) {
                        let e = this._changeScale(n, o);
                        (this._downscale(e), (i = this._mapping.mapToIndex(t)));
                    }
                    this._incrementIndexBy(e, i, r);
                }
                _incrementIndexBy(e, t, r) {
                    if (0 === r) return;
                    if ((0 === e.length && (e.indexStart = e.indexEnd = e.indexBase = t), t < e.indexStart)) {
                        let r = e.indexEnd - t;
                        (r >= e.backing.length && this._grow(e, r + 1), (e.indexStart = t));
                    } else if (t > e.indexEnd) {
                        let r = t - e.indexStart;
                        (r >= e.backing.length && this._grow(e, r + 1), (e.indexEnd = t));
                    }
                    let i = t - e.indexBase;
                    (i < 0 && (i += e.backing.length), e.incrementBucket(i, r));
                }
                _grow(e, t) {
                    var r;
                    let i = e.backing.length,
                        s = e.indexBase - e.indexStart,
                        n = ((r = t), r--, (r |= r >> 1), (r |= r >> 2), (r |= r >> 4), (r |= r >> 8), (r |= r >> 16), ++r);
                    n > this._maxSize && (n = this._maxSize);
                    let o = n - s;
                    e.backing.growTo(n, i - s, o);
                }
                _changeScale(e, t) {
                    let r = 0;
                    for (; e - t >= this._maxSize;) ((e >>= 1), (t >>= 1), r++);
                    return r;
                }
                _downscale(e) {
                    if (0 === e) return;
                    if (e < 0) throw Error(`impossible change of scale: ${this.scale}`);
                    let t = this._mapping.scale - e;
                    (this._positive.downscale(e), this._negative.downscale(e), (this._mapping = O(t)));
                }
                _minScale(e) {
                    let t = Math.min(this.scale, e.scale),
                        r = S.combine(this._highLowAtScale(this.positive, this.scale, t), this._highLowAtScale(e.positive, e.scale, t)),
                        i = S.combine(this._highLowAtScale(this.negative, this.scale, t), this._highLowAtScale(e.negative, e.scale, t));
                    return Math.min(t - this._changeScale(r.high, r.low), t - this._changeScale(i.high, i.low));
                }
                _highLowAtScale(e, t, r) {
                    if (0 === e.length) return new S(0, -1);
                    let i = t - r;
                    return new S(e.indexStart >> i, e.indexEnd >> i);
                }
                _mergeBuckets(e, t, r, i) {
                    let s = r.offset,
                        n = t.scale - i;
                    for (let t = 0; t < r.length; t++) this._incrementIndexBy(e, (s + t) >> n, r.at(t));
                }
                _diffBuckets(e, t, r, i) {
                    let s = r.offset,
                        n = t.scale - i;
                    for (let t = 0; t < r.length; t++) {
                        let i = ((s + t) >> n) - e.indexBase;
                        (i < 0 && (i += e.backing.length), e.decrementBucket(i, r.at(t)));
                    }
                    e.trim();
                }
            }
            class R {
                kind = i.EXPONENTIAL_HISTOGRAM;
                _maxSize;
                _recordMinMax;
                constructor(e, t) {
                    ((this._maxSize = e), (this._recordMinMax = t));
                }
                createAccumulation(e) {
                    return new x(e, this._maxSize, this._recordMinMax);
                }
                merge(e, t) {
                    let r = t.clone();
                    return (r.merge(e), r);
                }
                diff(e, t) {
                    let r = t.clone();
                    return (r.diff(e), r);
                }
                toMetricData(e, t, r, i) {
                    return {
                        descriptor: e,
                        aggregationTemporality: t,
                        dataPointType: a.n.EXPONENTIAL_HISTOGRAM,
                        dataPoints: r.map(([t, r]) => {
                            let s = r.toPointValue(),
                                n =
                                    e.type === a.O.GAUGE ||
                                    e.type === a.O.UP_DOWN_COUNTER ||
                                    e.type === a.O.OBSERVABLE_GAUGE ||
                                    e.type === a.O.OBSERVABLE_UP_DOWN_COUNTER;
                            return {
                                attributes: t,
                                startTime: r.startTime,
                                endTime: i,
                                value: {
                                    min: s.hasMinMax ? s.min : void 0,
                                    max: s.hasMinMax ? s.max : void 0,
                                    sum: n ? void 0 : s.sum,
                                    positive: { offset: s.positive.offset, bucketCounts: s.positive.bucketCounts },
                                    negative: { offset: s.negative.offset, bucketCounts: s.negative.bucketCounts },
                                    count: s.count,
                                    scale: s.scale,
                                    zeroCount: s.zeroCount,
                                },
                            };
                        }),
                    };
                }
            }
            class M {
                static DEFAULT_INSTANCE = new o();
                createAggregator(e) {
                    return M.DEFAULT_INSTANCE;
                }
            }
            class L {
                static MONOTONIC_INSTANCE = new c(!0);
                static NON_MONOTONIC_INSTANCE = new c(!1);
                createAggregator(e) {
                    switch (e.type) {
                        case a.O.COUNTER:
                        case a.O.OBSERVABLE_COUNTER:
                        case a.O.HISTOGRAM:
                            return L.MONOTONIC_INSTANCE;
                        default:
                            return L.NON_MONOTONIC_INSTANCE;
                    }
                }
            }
            class I {
                static DEFAULT_INSTANCE = new d();
                createAggregator(e) {
                    return I.DEFAULT_INSTANCE;
                }
            }
            class C {
                static DEFAULT_INSTANCE = new m([0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4], !0);
                createAggregator(e) {
                    return C.DEFAULT_INSTANCE;
                }
            }
            class D {
                _boundaries;
                _recordMinMax;
                constructor(e, t = !0) {
                    if (null == e)
                        throw Error(
                            'ExplicitBucketHistogramAggregation should be created with explicit boundaries, if a single bucket histogram is required, please pass an empty array',
                        );
                    let r = (e = (e = e.concat()).sort((e, t) => e - t)).lastIndexOf(-1 / 0),
                        i = e.indexOf(1 / 0);
                    (-1 === i && (i = void 0), (this._boundaries = e.slice(r + 1, i)), (this._recordMinMax = t));
                }
                createAggregator(e) {
                    return new m(this._boundaries, this._recordMinMax);
                }
            }
            class P {
                _maxSize;
                _recordMinMax;
                constructor(e = 160, t = !0) {
                    ((this._maxSize = e), (this._recordMinMax = t));
                }
                createAggregator(e) {
                    return new R(this._maxSize, this._recordMinMax);
                }
            }
            class N {
                _resolve(e) {
                    switch (e.type) {
                        case a.O.COUNTER:
                        case a.O.UP_DOWN_COUNTER:
                        case a.O.OBSERVABLE_COUNTER:
                        case a.O.OBSERVABLE_UP_DOWN_COUNTER:
                            return U;
                        case a.O.GAUGE:
                        case a.O.OBSERVABLE_GAUGE:
                            return B;
                        case a.O.HISTOGRAM:
                            if (e.advice.explicitBucketBoundaries) return new D(e.advice.explicitBucketBoundaries);
                            return F;
                    }
                    return (n.s.warn(`Unable to recognize instrument type: ${e.type}`), k);
                }
                createAggregator(e) {
                    return this._resolve(e).createAggregator(e);
                }
            }
            let k = new M(),
                U = new L(),
                B = new I(),
                F = new C();
            new P();
            let q = new N();
            function G(e) {
                switch (e.type) {
                    case s.DEFAULT:
                        return q;
                    case s.DROP:
                        return k;
                    case s.SUM:
                        return U;
                    case s.LAST_VALUE:
                        return B;
                    case s.EXPONENTIAL_HISTOGRAM:
                        return new P(e.options?.maxSize, e.options?.recordMinMax);
                    case s.EXPLICIT_BUCKET_HISTOGRAM:
                        if (null == e.options) return F;
                        return new D(e.options?.boundaries, e.options?.recordMinMax);
                    default:
                        throw Error('Unsupported Aggregation');
                }
            }
            !(function (e) {
                ((e[(e.DEFAULT = 0)] = 'DEFAULT'),
                    (e[(e.DROP = 1)] = 'DROP'),
                    (e[(e.SUM = 2)] = 'SUM'),
                    (e[(e.LAST_VALUE = 3)] = 'LAST_VALUE'),
                    (e[(e.EXPLICIT_BUCKET_HISTOGRAM = 4)] = 'EXPLICIT_BUCKET_HISTOGRAM'),
                    (e[(e.EXPONENTIAL_HISTOGRAM = 5)] = 'EXPONENTIAL_HISTOGRAM'));
            })(s || (s = {}));
        },
        48769: (e, t, r) => {
            'use strict';
            r.d(t, { OO: () => o, kY: () => s });
            let i = { NO_HANDLER: 40401, INTERNAL: 5e4 };
            function s(e) {
                return null != e && 'object' == typeof e && 'code' in e && 'message' in e;
            }
            function n() {
                return 'u' > typeof crypto && 'randomUUID' in crypto
                    ? crypto.randomUUID()
                    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (e) => {
                          let t = (16 * Math.random()) | 0;
                          return ('x' === e ? t : (3 & t) | 8).toString(16);
                      });
            }
            function o(e) {
                let { timeout: t, transport: r, compatibility: o } = e,
                    a = t ?? 1e4,
                    u = new Map(),
                    c = (function () {
                        let e = new Map();
                        return {
                            enqueue(t, r) {
                                let i,
                                    s,
                                    n = e.get(t);
                                if (n) return n.promise;
                                let o = new Promise((e, t) => {
                                    let n,
                                        o = (e, t) => {
                                            (n && (n(), (n = void 0)), e(t));
                                        };
                                    ((i = (t) => o(e, t)),
                                        (s = (e) => o(t, e)),
                                        r?.signal &&
                                            (n = (function (e, t) {
                                                if (e.aborted) return (t(e.reason ?? new DOMException('Aborted', 'AbortError')), () => {});
                                                let r = () => {
                                                    t(e.reason ?? new DOMException('Aborted', 'AbortError'));
                                                };
                                                return (
                                                    e.addEventListener('abort', r, { once: !0 }),
                                                    () => {
                                                        e.removeEventListener('abort', r);
                                                    }
                                                );
                                            })(r.signal, s)));
                                }).finally(() => {
                                    e.delete(t);
                                });
                                return (e.set(t, { promise: o, resolve: i, reject: s }), o);
                            },
                            resolve(t, r) {
                                let i = e.get(t);
                                return !!i && (i.resolve(r), !0);
                            },
                            reject(t, r) {
                                let i = e.get(t);
                                return !!i && (i.reject(r), !0);
                            },
                            clear() {
                                if (!e.size) return;
                                let t = new DOMException('Aborted', 'AbortError');
                                for (let r of e.values()) r.reject(t);
                            },
                        };
                    })(),
                    l = async (e) => {
                        let t = JSON.parse(e);
                        if (!('object' == typeof t && 'id' in t && 'refId' in t && 'type' in t && 'action' in t && 'payload' in t && 'error' in t)) return;
                        if ('res' === t.type && t.refId) return void (t.error ? c.reject(t.refId, t.error) : c.resolve(t.refId, t.payload));
                        let r = u.get(t.action);
                        if (!r || r.type !== t.type) {
                            if ('req' !== t.type) return;
                            let e = { code: i.NO_HANDLER, message: `No handler for action "${t.action}"` };
                            h({ id: n(), type: 'res', refId: t.id, action: t.action, payload: null, error: e });
                            return;
                        }
                        if ('cmd' === t.type) return void r.callback(t.payload);
                        try {
                            let e = await r.callback(t.payload);
                            h({ id: n(), type: 'res', refId: t.id, action: t.action, payload: e, error: null });
                        } catch (r) {
                            let e;
                            ((e = s(r) ? { code: r.code, message: r.message, details: r.details } : { code: i.INTERNAL, message: 'Internal error' }),
                                h({ id: n(), type: 'res', refId: t.id, action: t.action, payload: null, error: e }));
                        }
                    },
                    h = (e) => {
                        let t = JSON.stringify(e);
                        r.post(t);
                    },
                    d = (e, t) => o?.supports(e, t) ?? !0,
                    p = !1;
                return {
                    registerRequest: (e, t) => (u.set(e, { type: 'req', action: e, callback: t }), () => u.delete(e)),
                    sendRequest(e, t, r) {
                        if (!d(e, 'req')) return Promise.reject(Error(`Bridge request is not supported: ${e}`));
                        let i = n();
                        h({ id: i, refId: null, error: null, type: 'req', action: e, payload: t });
                        let s = [];
                        return (
                            r?.timeout !== 0 && s.push(AbortSignal.timeout(r?.timeout ?? a)), r?.signal && s.push(r.signal), c.enqueue(i, { signal: AbortSignal.any(s) })
                        );
                    },
                    registerCommand: (e, t) => (u.set(e, { type: 'cmd', action: e, callback: t }), () => u.delete(e)),
                    sendCommand(e, t) {
                        d(e, 'cmd') && h({ id: n(), refId: null, error: null, type: 'cmd', action: e, payload: t });
                    },
                    start() {
                        p || (r.onMessage(l), r.start(), (p = !0));
                    },
                    stop() {
                        p && (r.stop(), c.clear(), (p = !1));
                    },
                    supports: d,
                };
            }
        },
        51342: (e, t, r) => {
            'use strict';
            r.d(t, { M1: () => s, Zf: () => n });
            let i = (0, r(52490).n)('OpenTelemetry SDK Context Key SUPPRESS_TRACING');
            function s(e) {
                return e.setValue(i, !0);
            }
            function n(e) {
                return !0 === e.getValue(i);
            }
        },
        52490: (e, t, r) => {
            'use strict';
            function i(e) {
                return Symbol.for(e);
            }
            r.d(t, { l: () => s, n: () => i });
            var s = new (function e(t) {
                var r = this;
                ((r._currentContext = t ? new Map(t) : new Map()),
                    (r.getValue = function (e) {
                        return r._currentContext.get(e);
                    }),
                    (r.setValue = function (t, i) {
                        var s = new e(r._currentContext);
                        return (s._currentContext.set(t, i), s);
                    }),
                    (r.deleteValue = function (t) {
                        var i = new e(r._currentContext);
                        return (i._currentContext.delete(t), i);
                    }));
            })();
        },
        54625: (e, t, r) => {
            'use strict';
            r.d(t, { u: () => T });
            var i = r(39160),
                s = r(63820),
                n = r(52490),
                o = r(355),
                a = (0, n.n)('OpenTelemetry Context Key SPAN');
            function u(e) {
                return e.getValue(a) || void 0;
            }
            function c() {
                return u(s._.getInstance().active());
            }
            function l(e, t) {
                return e.setValue(a, t);
            }
            function h(e) {
                return e.deleteValue(a);
            }
            function d(e, t) {
                return l(e, new o.d(t));
            }
            function p(e) {
                var t;
                return null == (t = u(e)) ? void 0 : t.spanContext();
            }
            var f = r(76704),
                m = s._.getInstance(),
                g = (function () {
                    function e() {}
                    return (
                        (e.prototype.startSpan = function (e, t, r) {
                            if ((void 0 === r && (r = m.active()), null == t ? void 0 : t.root)) return new o.d();
                            var i,
                                s = r && p(r);
                            return 'object' == typeof (i = s) &&
                                'string' == typeof i.spanId &&
                                'string' == typeof i.traceId &&
                                'number' == typeof i.traceFlags &&
                                (0, f.YA)(s)
                                ? new o.d(s)
                                : new o.d();
                        }),
                        (e.prototype.startActiveSpan = function (e, t, r, i) {
                            if (!(arguments.length < 2)) {
                                2 == arguments.length ? (o = t) : 3 == arguments.length ? ((s = t), (o = r)) : ((s = t), (n = r), (o = i));
                                var s,
                                    n,
                                    o,
                                    a = null != n ? n : m.active(),
                                    u = this.startSpan(e, s, a),
                                    c = l(a, u);
                                return m.with(c, o, void 0, u);
                            }
                        }),
                        e
                    );
                })(),
                y = new g(),
                b = (function () {
                    function e(e, t, r, i) {
                        ((this._provider = e), (this.name = t), (this.version = r), (this.options = i));
                    }
                    return (
                        (e.prototype.startSpan = function (e, t, r) {
                            return this._getTracer().startSpan(e, t, r);
                        }),
                        (e.prototype.startActiveSpan = function (e, t, r, i) {
                            var s = this._getTracer();
                            return Reflect.apply(s.startActiveSpan, s, arguments);
                        }),
                        (e.prototype._getTracer = function () {
                            if (this._delegate) return this._delegate;
                            var e = this._provider.getDelegateTracer(this.name, this.version, this.options);
                            return e ? ((this._delegate = e), this._delegate) : y;
                        }),
                        e
                    );
                })(),
                _ = new ((function () {
                    function e() {}
                    return (
                        (e.prototype.getTracer = function (e, t, r) {
                            return new g();
                        }),
                        e
                    );
                })())(),
                v = (function () {
                    function e() {}
                    return (
                        (e.prototype.getTracer = function (e, t, r) {
                            var i;
                            return null != (i = this.getDelegateTracer(e, t, r)) ? i : new b(this, e, t, r);
                        }),
                        (e.prototype.getDelegate = function () {
                            var e;
                            return null != (e = this._delegate) ? e : _;
                        }),
                        (e.prototype.setDelegate = function (e) {
                            this._delegate = e;
                        }),
                        (e.prototype.getDelegateTracer = function (e, t, r) {
                            var i;
                            return null == (i = this._delegate) ? void 0 : i.getTracer(e, t, r);
                        }),
                        e
                    );
                })(),
                w = r(58785),
                E = 'trace',
                T = (function () {
                    function e() {
                        ((this._proxyTracerProvider = new v()),
                            (this.wrapSpanContext = f.IP),
                            (this.isSpanContextValid = f.YA),
                            (this.deleteSpan = h),
                            (this.getSpan = u),
                            (this.getActiveSpan = c),
                            (this.getSpanContext = p),
                            (this.setSpan = l),
                            (this.setSpanContext = d));
                    }
                    return (
                        (e.getInstance = function () {
                            return (this._instance || (this._instance = new e()), this._instance);
                        }),
                        (e.prototype.setGlobalTracerProvider = function (e) {
                            var t = (0, i.$G)(E, this._proxyTracerProvider, w.K.instance());
                            return (t && this._proxyTracerProvider.setDelegate(e), t);
                        }),
                        (e.prototype.getTracerProvider = function () {
                            return (0, i.mS)(E) || this._proxyTracerProvider;
                        }),
                        (e.prototype.getTracer = function (e, t) {
                            return this.getTracerProvider().getTracer(e, t);
                        }),
                        (e.prototype.disable = function () {
                            ((0, i.kv)(E, w.K.instance()), (this._proxyTracerProvider = new v()));
                        }),
                        e
                    );
                })().getInstance();
        },
        55818: (e, t, r) => {
            'use strict';
            r.d(t, { S: () => i });
            class i {
                _delegate;
                constructor(e) {
                    this._delegate = e;
                }
                export(e, t) {
                    this._delegate.export(e, t);
                }
                forceFlush() {
                    return this._delegate.forceFlush();
                }
                shutdown() {
                    return this._delegate.shutdown();
                }
            }
        },
        56566: (e, t, r) => {
            'use strict';
            (r.d(t, { K: () => D }),
                r(61610),
                r(80565),
                !(function (e) {
                    ((e.INVALID_URL = 'invalid-url'), (e.DISALLOWED_PROTOCOL = 'disallowed-protocol'), (e.CREDENTIALS_NOT_ALLOWED = 'credentials-not-allowed'));
                })(i || (i = {})),
                !(function (e) {
                    ((e.HTTP = 'http:'), (e.HTTPS = 'https:'), (e.MAILTO = 'mailto:'), (e.TEL = 'tel:'));
                })(s || (s = {})));
            var i,
                s,
                n,
                o,
                a,
                u,
                c,
                l = r(27992);
            !(function (e) {
                ((e.COMMAND = 'cmd'), (e.REQUEST = 'req'));
            })(n || (n = {}));
            let h = { name: 'tag-sandbox:connect', type: n.REQUEST },
                d = { name: 'tag-sandbox:events', type: n.COMMAND },
                p = [h, d];
            class f extends l.t {
                name = 'ConnectionTimeoutException';
                constructor(e) {
                    (super('connection timed out', { code: 'E_TAG_SANDBOX_CONNECTION_TIMEOUT', data: { timeoutMs: e } }), Object.setPrototypeOf(this, f.prototype));
                }
            }
            class m extends l.t {
                name = 'IframeInitializationException';
                constructor(e) {
                    (super(e, { code: 'E_TAG_SANDBOX_IFRAME_INITIALIZATION' }), Object.setPrototypeOf(this, m.prototype));
                }
            }
            class g extends l.t {
                name = 'IframeRuntimeException';
                constructor(e) {
                    (super(e, { code: 'E_TAG_SANDBOX_IFRAME_RUNTIME' }), Object.setPrototypeOf(this, g.prototype));
                }
            }
            var y = r(3097);
            class b extends l.t {
                name = 'InvalidIframeUrlException';
                constructor(e) {
                    (super(`invalid iframe URL: ${e}`, { code: 'E_TAG_SANDBOX_INVALID_IFRAME_URL', data: { reason: e } }), Object.setPrototypeOf(this, b.prototype));
                }
            }
            class _ extends l.t {
                name = 'UnsupportedActionException';
                constructor(e) {
                    (super(`Tag sandbox does not support the action "${e}"`, { code: 'E_TAG_SANDBOX_UNSUPPORTED_ACTION', data: { action: e } }),
                        Object.setPrototypeOf(this, _.prototype));
                }
            }
            !(function (e) {
                ((e.OPEN = 'session:open'), (e.INIT = 'session:init'));
            })(o || (o = {}));
            var v = r(48769);
            !(function (e) {
                ((e[(e.NOT_READY = 40001)] = 'NOT_READY'),
                    (e[(e.INVALID_CONFIGURATION = 40003)] = 'INVALID_CONFIGURATION'),
                    (e[(e.DISPOSED = 40004)] = 'DISPOSED'),
                    (e[(e.INVALID_HANDSHAKE = 40005)] = 'INVALID_HANDSHAKE'),
                    (e[(e.NO_HANDLER = 40401)] = 'NO_HANDLER'),
                    (e[(e.TIMEOUT = 40801)] = 'TIMEOUT'),
                    (e[(e.INTERNAL = 5e4)] = 'INTERNAL'),
                    (e[(e.TRANSPORT_UNAVAILABLE = 50301)] = 'TRANSPORT_UNAVAILABLE'));
            })(a || (a = {}));
            let w =
                    (e, t, { session: r, logger: i }) =>
                    async (s) => {
                        try {
                            r.assertReady();
                            let e = await t(s);
                            return void 0 === e ? null : e;
                        } catch (t) {
                            if ((i?.error('WebView SDK request handler failed', { ...r.getLogData(t), action: e }), t instanceof l.t))
                                throw Object.assign(new l.t(t.message, { code: t.code, cause: t }), { details: t.data });
                            throw t;
                        }
                    },
                E = (e, t, { session: r, logger: i }) => {
                    let s = (t) => {
                        i?.error('WebView SDK command handler failed', { ...r.getLogData(t), action: e });
                    };
                    return (e) => {
                        try {
                            (r.assertReady(), Promise.resolve(t(e)).catch(s));
                        } catch (e) {
                            s(e);
                        }
                    };
                },
                T = (e, t, r) => {
                    let i,
                        s = new AbortController(),
                        n = AbortSignal.any(r ? [s.signal, t, r] : [s.signal, t]),
                        o = () => {
                            (void 0 !== i && clearTimeout(i), (i = void 0), n.removeEventListener('abort', o));
                        };
                    return (
                        n.aborted ||
                            (n.addEventListener('abort', o, { once: !0 }), (i = setTimeout(() => s.abort(new l.t('Request timed out', { code: a.TIMEOUT })), e))),
                        {
                            signal: n,
                            cleanup: o,
                            get timedOut() {
                                return s.signal.aborted;
                            },
                        }
                    );
                },
                A = async (e, t, r, i) => {
                    try {
                        return await e.sendRequest(t, r, { timeout: 0, signal: i });
                    } catch (e) {
                        if (i?.aborted) throw i.reason;
                        if (e instanceof l.t) throw e;
                        if ((0, v.kY)(e)) throw new l.t(e.message, { code: e.code, cause: e });
                        throw e;
                    }
                },
                O = (e) => ({
                    client: { ...e.client },
                    theme: e.theme,
                    locale: e.locale,
                    safeArea: { ...e.safeArea },
                    capabilities: [...e.capabilities],
                    appSessionId: e.appSessionId,
                });
            !(function (e) {
                ((e.CREATED = 'created'), (e.STARTING = 'starting'), (e.READY = 'ready'), (e.FAILED = 'failed'), (e.DISPOSED = 'disposed'));
            })(u || (u = {}));
            class S {
                constructor(e) {
                    ((this.options = e),
                        (this.lifetime = new AbortController()),
                        (this.state = u.CREATED),
                        (this.peerCapabilities = []),
                        (this.startedAt = 0),
                        (this.resolveStartup = () => {}),
                        (this.rejectStartup = () => {}),
                        (this.removeStartupAbort = () => {}));
                }
                get signal() {
                    return this.lifetime.signal;
                }
                get handshakeSignal() {
                    return this.handshakeScope?.signal;
                }
                start() {
                    if (this.state === u.DISPOSED) return Promise.reject(new l.t('SDK is disposed', { code: a.DISPOSED }));
                    if (
                        this.startup ||
                        ((this.state = u.STARTING),
                        (this.startedAt = Date.now()),
                        (this.startup = new Promise((e, t) => {
                            ((this.resolveStartup = e), (this.rejectStartup = t));
                        })),
                        this.options.logger?.info('WebView SDK starting'),
                        this.lifetime.signal.aborted)
                    )
                        return this.startup;
                    try {
                        this.handshakeScope = T(this.options.timeout, this.lifetime.signal);
                        let e = this.handshakeScope.signal,
                            t = () => this.fail(e.reason);
                        (e.addEventListener('abort', t, { once: !0 }), (this.removeStartupAbort = () => e.removeEventListener('abort', t)), this.onStart?.());
                    } catch (e) {
                        this.fail(e);
                    }
                    return this.startup;
                }
                ready() {
                    this.state === u.STARTING &&
                        this.context &&
                        ((this.state = u.READY),
                        this.removeStartupAbort(),
                        this.handshakeScope?.cleanup(),
                        this.resolveStartup(this.context),
                        this.options.logger?.info('WebView SDK ready', { ...this.getLogData(), elapsedMs: Date.now() - this.startedAt }));
                }
                fail(e) {
                    this.state === u.STARTING &&
                        ((this.state = u.FAILED),
                        this.lifetime.abort(e),
                        this.rejectStartup(e),
                        this.cleanup(),
                        this.options.logger?.error('WebView SDK startup failed', { ...this.getLogData(e), elapsedMs: Date.now() - this.startedAt }));
                }
                dispose() {
                    if (this.state === u.DISPOSED) return;
                    this.state = u.DISPOSED;
                    let e = new l.t('SDK is disposed', { code: a.DISPOSED });
                    (this.lifetime.abort(e), this.rejectStartup(e), this.cleanup(), this.options.logger?.info('WebView SDK disposed', this.getLogData()));
                }
                acceptContext(e, t) {
                    ((this.context = O(e)), (this.peerCapabilities = [...t]));
                }
                assertReady() {
                    if (this.state === u.DISPOSED) throw new l.t('SDK is disposed', { code: a.DISPOSED });
                    if (this.state !== u.READY) throw new l.t('SDK is not ready', { code: a.NOT_READY });
                }
                supports(e) {
                    return this.state === u.READY && this.peerCapabilities.includes(e);
                }
                getLogData(e) {
                    return { ...(this.context && { appSessionId: this.context.appSessionId }), ...(e instanceof l.t && { code: e.code }) };
                }
                cleanup() {
                    (this.removeStartupAbort(), this.handshakeScope?.cleanup(), this.onStop?.());
                }
            }
            class x {
                constructor(e) {
                    ((this.options = e), (this.pending = new Set()), (this.active = !1));
                }
                start() {
                    if (!this.active) {
                        this.active = !0;
                        try {
                            this.options.transport.start();
                        } catch (e) {
                            throw (this.options.onFailure(e), e);
                        }
                    }
                }
                stop() {
                    if (!this.active) return;
                    for (let e of ((this.active = !1), this.pending)) clearTimeout(e);
                    this.pending.clear();
                    let e = this.unsubscribe;
                    this.unsubscribe = void 0;
                    try {
                        e?.();
                    } catch (e) {
                        this.options.onFailure(e);
                    } finally {
                        try {
                            this.options.transport.stop();
                        } catch (e) {
                            this.options.onFailure(e);
                        }
                    }
                }
                post(e) {
                    if (this.active) {
                        try {
                            this.options.transport.post(e);
                        } catch (e) {
                            throw (this.options.onFailure(e), e);
                        }
                        this.onPosted?.();
                    }
                }
                onMessage(e) {
                    let t = this.options.transport.onMessage((t) => {
                        if (!this.active) return;
                        let r = setTimeout(() => {
                            (this.pending.delete(r),
                                this.active &&
                                    Promise.resolve()
                                        .then(() => e(t))
                                        .catch(this.options.onFailure));
                        }, 0);
                        this.pending.add(r);
                    });
                    return (
                        (this.unsubscribe = () => {
                            ((this.unsubscribe = void 0), t());
                        }),
                        this.unsubscribe
                    );
                }
            }
            class R {
                constructor(e, t) {
                    this.handshakeRegistrations = [];
                    let { handshakeTimeout: r = 1e4, requestTimeout: i = 1e4, logger: s } = e,
                        { actions: u, handlers: c } = ((e) => {
                            let t = new Map();
                            for (let r of e.actions ?? []) {
                                if (t.has(r.name) || r.name === o.OPEN || r.name === o.INIT)
                                    throw new l.t(`Duplicate or reserved action: ${r.name}`, { code: a.INVALID_CONFIGURATION });
                                t.set(r.name, { ...r });
                            }
                            let r = new Map();
                            for (let [i, s] of Object.entries(e.handlers ?? {}))
                                if (void 0 !== s) {
                                    if (!t.has(i)) throw new l.t(`Invalid incoming handler: ${i}`, { code: a.INVALID_CONFIGURATION });
                                    r.set(i, s);
                                }
                            return { actions: t, handlers: r };
                        })(e);
                    ((this.command = this.command.bind(this)),
                        (this.supports = this.supports.bind(this)),
                        (this.actions = u),
                        (this.logger = s),
                        (this.session = new S({ timeout: r, logger: s })),
                        (this.transport = new x({ transport: e.transport, onFailure: this.onTransportFailure.bind(this) })),
                        (this.bridge = (0, v.OO)({ transport: this.transport, compatibility: { supports: this.supportsBridgeAction.bind(this) } })),
                        (this.unregisterHandlers = ((e) => {
                            let { bridge: t, actions: r, handlers: i } = e,
                                s = [];
                            for (let [o, a] of i)
                                if (r.get(o)?.type === n.REQUEST) {
                                    let r = w(o, a, e);
                                    s.push(t.registerRequest(o, r));
                                } else {
                                    let r = E(o, a, e);
                                    s.push(t.registerCommand(o, r));
                                }
                            return () => {
                                for (let e of s.splice(0)) e();
                            };
                        })({ bridge: this.bridge, actions: u, handlers: c, session: this.session, logger: s })),
                        (this.handshake = t(this.createSessionController([...c.keys()]))),
                        (this.session.onStart = this.onStart.bind(this)),
                        (this.session.onStop = this.onStop.bind(this)),
                        (this.transport.onPosted = this.handshake.posted),
                        (this.start = this.session.start.bind(this.session)),
                        (this.dispose = this.session.dispose.bind(this.session)),
                        (this.request = (
                            ({ bridge: e, session: t, timeout: r, supports: i, logger: s }) =>
                            async (o, u, c = {}) => {
                                let h,
                                    d = Date.now();
                                try {
                                    if ((t.assertReady(), !i(o, n.REQUEST))) throw new l.t(`Bridge request is not supported: ${o}`, { code: a.NO_HANDLER });
                                    if ((h = T(void 0 === c.timeout ? r : c.timeout, t.signal, c.signal)).signal.aborted) throw h.signal.reason;
                                    let p = await A(e, o, u, h.signal);
                                    return (s?.debug('WebView SDK request completed', { ...t.getLogData(), action: o, elapsedMs: Date.now() - d }), p);
                                } catch (r) {
                                    let e = 'WebView SDK request failed';
                                    throw (
                                        h?.timedOut ? (e = 'WebView SDK request timed out') : h?.signal.aborted && (e = 'WebView SDK request cancelled'),
                                        s?.error(e, { ...t.getLogData(r), action: o, elapsedMs: Date.now() - d }),
                                        r
                                    );
                                } finally {
                                    h?.cleanup();
                                }
                            }
                        )({ bridge: this.bridge, session: this.session, timeout: i, supports: this.supports, logger: s })));
                }
                command(e, t) {
                    (this.session.assertReady(), this.supports(e, n.COMMAND) && this.bridge.sendCommand(e, t));
                }
                supports(e, t) {
                    let r = this.actions.get(e);
                    return void 0 !== r && (void 0 === t || r.type === t) && this.session.supports(e);
                }
                supportsBridgeAction(e, t) {
                    return e === o.OPEN || e === o.INIT || this.supports(e, t);
                }
                onStart() {
                    (this.bridge.start(), this.handshake.start?.());
                }
                onStop() {
                    for (let e of (this.bridge.stop(), this.transport.stop(), this.unregisterHandlers(), this.handshakeRegistrations.splice(0))) e();
                }
                onTransportFailure(e) {
                    (this.logger?.error('WebView SDK transport failed', this.session.getLogData(e)), this.session.fail(e));
                }
                createSessionController(e) {
                    return {
                        capabilities: e,
                        registerCommand: (e, t) => {
                            this.handshakeRegistrations.push(this.bridge.registerCommand(e, t));
                        },
                        registerRequest: (e, t) => {
                            this.handshakeRegistrations.push(this.bridge.registerRequest(e, async (e) => await t(e)));
                        },
                        sendCommand: (e, t) => this.bridge.sendCommand(e, t),
                        sendRequest: async (e, t) => await A(this.bridge, e, t, this.session.handshakeSignal),
                        acceptContext: this.session.acceptContext.bind(this.session),
                        ready: this.session.ready.bind(this.session),
                        fail: this.session.fail.bind(this.session),
                    };
                }
            }
            let M = () => !0;
            class L {
                constructor({ targetWindow: e, expectedOrigin: t = M }) {
                    if (
                        ((this.listeners = new Set()),
                        'function' != typeof e?.postMessage ||
                            ('function' != typeof t &&
                                !((e) => {
                                    try {
                                        let t = new URL(e).origin;
                                        return 'null' !== t && t === e;
                                    } catch {
                                        return !1;
                                    }
                                })(t)))
                    )
                        throw new l.t('Invalid iframe transport configuration', { code: a.INVALID_CONFIGURATION });
                    ((this.targetWindow = e),
                        (this.targetOrigin = 'string' == typeof t ? t : void 0),
                        (this.expectedOrigin =
                            'string' == typeof t
                                ? ((...e) => {
                                      let t = new Set(e);
                                      return (e) => t.has(e);
                                  })(t)
                                : t),
                        (this.handleMessage = this.handleMessage.bind(this)));
                }
                start() {
                    window.addEventListener('message', this.handleMessage);
                }
                stop() {
                    (window.removeEventListener('message', this.handleMessage), this.listeners.clear(), (this.origin = void 0));
                }
                post(e) {
                    this.targetWindow.postMessage(e, this.origin ?? this.targetOrigin ?? '*');
                }
                onMessage(e) {
                    return (this.listeners.add(e), () => this.listeners.delete(e));
                }
                handleMessage(e) {
                    if (e.source !== this.targetWindow || 'string' != typeof e.data) return;
                    let { origin: t } = e;
                    if (void 0 !== this.origin) {
                        if (t !== this.origin) return;
                    } else {
                        if (
                            (void 0 === this.targetOrigin &&
                                (!t ||
                                    'null' === t ||
                                    !((e) => {
                                        try {
                                            let t = JSON.parse(e);
                                            return 'object' == typeof t && null !== t && 'type' in t && t.type === n.REQUEST && 'action' in t && t.action === o.INIT;
                                        } catch {
                                            return !1;
                                        }
                                    })(e.data))) ||
                            !(0, this.expectedOrigin)(t)
                        )
                            return;
                        this.origin = t;
                    }
                    for (let t of this.listeners) t(e.data);
                }
            }
            let I = { production: 'music-frontend-static', testing: 'music-frontend-static-unstable' },
                C = new Set([s.HTTP, s.HTTPS]);
            !(function (e) {
                ((e.Init = 'init'), (e.Connecting = 'connecting'), (e.Ready = 'ready'), (e.Disposed = 'disposed'));
            })(c || (c = {}));
            class D {
                state = c.Init;
                logger;
                iframeUrl;
                connection;
                prepareIframeUrl;
                connectionTimeoutMs;
                queue = [];
                queueLimit;
                host;
                iframe;
                timeout;
                connectionStartedAt = 0;
                constructor({ environment: e = 'production', logger: t, connection: r, prepareIframeUrl: i, queueLimit: s = 100, connectionTimeoutMs: n = 3e4 }) {
                    let o;
                    if (
                        ((this.iframeUrl = ((o = r.tagSystem), `https://yastatic-net.ru/s3/${I[e]}/tag-sandbox/${o}/index.html`)),
                        (this.logger = t),
                        (this.connection = r),
                        (this.prepareIframeUrl = i),
                        (this.queueLimit = s),
                        !Number.isInteger(this.queueLimit) || this.queueLimit < 0)
                    )
                        throw new y.Q('queueLimit', 'must be a non-negative integer');
                    ((this.connectionTimeoutMs = n), (this.openIframe = this.openIframe.bind(this)), (this.onIframeLoadError = this.onIframeLoadError.bind(this)));
                }
                connect() {
                    this.state === c.Init &&
                        'undefined' != typeof window &&
                        'undefined' != typeof document &&
                        ((this.state = c.Connecting),
                        (this.connectionStartedAt = Date.now()),
                        (this.timeout = setTimeout(() => this.fail(new f(this.connectionTimeoutMs)), this.connectionTimeoutMs)),
                        document.body ? this.openIframe() : document.addEventListener('DOMContentLoaded', this.openIframe, { once: !0 }));
                }
                send(e) {
                    if (this.state !== c.Disposed) {
                        if ('undefined' == typeof window) return void this.logger?.warn('Tag sandbox send called on the server; event dropped');
                        if (this.state === c.Ready) return void this.sendEvents([e]);
                        (this.queue.length < this.queueLimit
                            ? this.queue.push(e)
                            : this.logger?.warn('Tag sandbox event queue limit reached; event dropped', { queueLimit: this.queueLimit }),
                            this.connect());
                    }
                }
                dispose() {
                    this.state !== c.Disposed && ((this.state = c.Disposed), this.cleanup());
                }
                openIframe() {
                    if (this.state !== c.Connecting) return;
                    let e = ((e, t) => {
                        let r;
                        try {
                            r = void 0 === t.baseUrl ? new URL(e) : new URL(e, t.baseUrl);
                        } catch {
                            return { isAllowed: !1, reason: i.INVALID_URL };
                        }
                        return t.allowedProtocols.has(r.protocol)
                            ? t.allowCredentials || ('' === r.username && '' === r.password)
                                ? { isAllowed: !0, url: r }
                                : { isAllowed: !1, reason: i.CREDENTIALS_NOT_ALLOWED }
                            : { isAllowed: !1, reason: i.DISALLOWED_PROTOCOL };
                    })(this.iframeUrl, { allowedProtocols: C });
                    if (!e.isAllowed) return void this.fail(new b(e.reason));
                    let { url: t } = e;
                    if ((this.prepareIframeUrl(t), t.origin === window.location.origin)) return void this.fail(new b('must be cross-origin'));
                    let r = this.createPixelIframe();
                    if (((this.iframe = r), r.addEventListener('error', this.onIframeLoadError), document.body.appendChild(r), !r.contentWindow))
                        return void this.fail(new m('iframe has no content window'));
                    ((this.host = (({ targetWindow: e, expectedOrigin: t, timeoutMs: r, logger: i }) => {
                        let s;
                        return new R(
                            (s = {
                                transport: new L({ targetWindow: e, expectedOrigin: t }),
                                context: {
                                    client: { name: 'tag-sandbox-bridge', version: '0.1.0' },
                                    theme: 'system',
                                    locale: 'en',
                                    safeArea: { top: 0, right: 0, bottom: 0, left: 0 },
                                    appSessionId: crypto.randomUUID(),
                                },
                                actions: p,
                                handshakeTimeout: r,
                                requestTimeout: r,
                                logger: i,
                            }),
                            (e) => {
                                let t = O({ ...s.context, capabilities: e.capabilities }),
                                    r = !1;
                                return (
                                    e.registerCommand(o.OPEN, (i) => {
                                        r || ((r = !0), e.acceptContext(t, i.capabilities), e.sendRequest(o.INIT, t).then(e.ready, e.fail));
                                    }),
                                    {}
                                );
                            },
                        );
                    })({ targetWindow: r.contentWindow, expectedOrigin: t.origin, timeoutMs: this.connectionTimeoutMs, logger: this.logger })),
                        this.initialize(this.host).catch((e) => this.fail(e)),
                        (r.src = t.href));
                }
                async initialize(e) {
                    if ((await e.start(), this.state === c.Connecting)) {
                        if (!e.supports(d.name)) throw new _(d.name);
                        (await e.request(h.name, this.connection),
                            this.state === c.Connecting &&
                                (clearTimeout(this.timeout),
                                (this.timeout = void 0),
                                (this.state = c.Ready),
                                this.queue.length > 0 && this.sendEvents(this.queue.splice(0))));
                    }
                }
                sendEvents(e) {
                    try {
                        this.host?.command(d.name, { events: e });
                    } catch (e) {
                        this.fail(e);
                    }
                }
                onIframeLoadError() {
                    this.fail(new g('iframe failed to load'));
                }
                fail(e) {
                    if (this.state === c.Disposed) return;
                    let t = this.state,
                        r = Date.now() - this.connectionStartedAt;
                    (this.dispose(),
                        this.logger?.error('tag-sandbox-bridge failure', {
                            ...(e instanceof Error && { message: e.message }),
                            ...(e instanceof l.t && { code: e.code }),
                            tagSystem: this.connection.tagSystem,
                            iframeUrl: this.iframeUrl,
                            connectionTimeoutMs: this.connectionTimeoutMs,
                            state: t,
                            elapsedMs: r,
                        }));
                }
                createPixelIframe() {
                    let e = document.createElement('iframe');
                    ((e.width = '1'), (e.height = '1'), (e.ariaHidden = 'true'), (e.tabIndex = -1));
                    let t = e.style;
                    return (
                        (t.position = 'absolute'),
                        (t.top = '0'),
                        (t.left = '0'),
                        (t.width = '1px'),
                        (t.height = '1px'),
                        (t.border = '0'),
                        (t.opacity = '0'),
                        (t.pointerEvents = 'none'),
                        e
                    );
                }
                cleanup() {
                    (clearTimeout(this.timeout),
                        (this.timeout = void 0),
                        'undefined' != typeof document && document.removeEventListener('DOMContentLoaded', this.openIframe),
                        this.host?.dispose(),
                        (this.host = void 0),
                        this.iframe?.removeEventListener('error', this.onIframeLoadError),
                        this.iframe?.remove(),
                        (this.iframe = void 0),
                        (this.queue.length = 0));
                }
            }
        },
        57861: (e, t, r) => {
            'use strict';
            r.d(t, { p: () => i });
            let i = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_term', 'utm_content', 'clid', 'ref_id'];
        },
        58785: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => h });
            var i,
                s = r(39160),
                n = function (e, t) {
                    var r = 'function' == typeof Symbol && e[Symbol.iterator];
                    if (!r) return e;
                    var i,
                        s,
                        n = r.call(e),
                        o = [];
                    try {
                        for (; (void 0 === t || t-- > 0) && !(i = n.next()).done;) o.push(i.value);
                    } catch (e) {
                        s = { error: e };
                    } finally {
                        try {
                            i && !i.done && (r = n.return) && r.call(n);
                        } finally {
                            if (s) throw s.error;
                        }
                    }
                    return o;
                },
                o = function (e, t, r) {
                    if (r || 2 == arguments.length)
                        for (var i, s = 0, n = t.length; s < n; s++) (!i && s in t) || (i || (i = Array.prototype.slice.call(t, 0, s)), (i[s] = t[s]));
                    return e.concat(i || Array.prototype.slice.call(t));
                },
                a = (function () {
                    function e(e) {
                        this._namespace = e.namespace || 'DiagComponentLogger';
                    }
                    return (
                        (e.prototype.debug = function () {
                            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                            return u('debug', this._namespace, e);
                        }),
                        (e.prototype.error = function () {
                            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                            return u('error', this._namespace, e);
                        }),
                        (e.prototype.info = function () {
                            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                            return u('info', this._namespace, e);
                        }),
                        (e.prototype.warn = function () {
                            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                            return u('warn', this._namespace, e);
                        }),
                        (e.prototype.verbose = function () {
                            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                            return u('verbose', this._namespace, e);
                        }),
                        e
                    );
                })();
            function u(e, t, r) {
                var i = (0, s.mS)('diag');
                if (i) return (r.unshift(t), i[e].apply(i, o([], n(r), !1)));
            }
            !(function (e) {
                ((e[(e.NONE = 0)] = 'NONE'),
                    (e[(e.ERROR = 30)] = 'ERROR'),
                    (e[(e.WARN = 50)] = 'WARN'),
                    (e[(e.INFO = 60)] = 'INFO'),
                    (e[(e.DEBUG = 70)] = 'DEBUG'),
                    (e[(e.VERBOSE = 80)] = 'VERBOSE'),
                    (e[(e.ALL = 9999)] = 'ALL'));
            })(i || (i = {}));
            var c = function (e, t) {
                    var r = 'function' == typeof Symbol && e[Symbol.iterator];
                    if (!r) return e;
                    var i,
                        s,
                        n = r.call(e),
                        o = [];
                    try {
                        for (; (void 0 === t || t-- > 0) && !(i = n.next()).done;) o.push(i.value);
                    } catch (e) {
                        s = { error: e };
                    } finally {
                        try {
                            i && !i.done && (r = n.return) && r.call(n);
                        } finally {
                            if (s) throw s.error;
                        }
                    }
                    return o;
                },
                l = function (e, t, r) {
                    if (r || 2 == arguments.length)
                        for (var i, s = 0, n = t.length; s < n; s++) (!i && s in t) || (i || (i = Array.prototype.slice.call(t, 0, s)), (i[s] = t[s]));
                    return e.concat(i || Array.prototype.slice.call(t));
                },
                h = (function () {
                    function e() {
                        function e(e) {
                            return function () {
                                for (var t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                var i = (0, s.mS)('diag');
                                if (i) return i[e].apply(i, l([], c(t), !1));
                            };
                        }
                        var t = this;
                        ((t.setLogger = function (e, r) {
                            if ((void 0 === r && (r = { logLevel: i.INFO }), e === t)) {
                                var n,
                                    o,
                                    a,
                                    u = Error(
                                        'Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation',
                                    );
                                return (t.error(null != (n = u.stack) ? n : u.message), !1);
                            }
                            'number' == typeof r && (r = { logLevel: r });
                            var c = (0, s.mS)('diag'),
                                l = (function (e, t) {
                                    function r(r, i) {
                                        var s = t[r];
                                        return 'function' == typeof s && e >= i ? s.bind(t) : function () {};
                                    }
                                    return (
                                        e < i.NONE ? (e = i.NONE) : e > i.ALL && (e = i.ALL),
                                        (t = t || {}),
                                        {
                                            error: r('error', i.ERROR),
                                            warn: r('warn', i.WARN),
                                            info: r('info', i.INFO),
                                            debug: r('debug', i.DEBUG),
                                            verbose: r('verbose', i.VERBOSE),
                                        }
                                    );
                                })(null != (o = r.logLevel) ? o : i.INFO, e);
                            if (c && !r.suppressOverrideMessage) {
                                var h = null != (a = Error().stack) ? a : '<failed to generate stacktrace>';
                                (c.warn('Current logger will be overwritten from ' + h), l.warn('Current logger will overwrite one already registered from ' + h));
                            }
                            return (0, s.$G)('diag', l, t, !0);
                        }),
                            (t.disable = function () {
                                (0, s.kv)('diag', t);
                            }),
                            (t.createComponentLogger = function (e) {
                                return new a(e);
                            }),
                            (t.verbose = e('verbose')),
                            (t.debug = e('debug')),
                            (t.info = e('info')),
                            (t.warn = e('warn')),
                            (t.error = e('error')));
                    }
                    return (
                        (e.instance = function () {
                            return (this._instance || (this._instance = new e()), this._instance);
                        }),
                        e
                    );
                })();
        },
        59412: (e, t, r) => {
            'use strict';
            r.d(t, { h: () => i });
            class i {
                sinks;
                constructor(e) {
                    this.sinks = [...e];
                }
                connect() {
                    for (let e of this.sinks) e.connect();
                }
                send(e, t) {
                    for (let r of this.sinks) r.send(e, t);
                }
                dispose() {
                    for (let e of this.sinks) e.dispose();
                }
            }
        },
        62413: (e, t, r) => {
            'use strict';
            r.d(t, { s: () => s });
            var i = r(85853);
            function s(e) {
                try {
                    var t;
                    i.s.error(
                        ((t = e),
                        'string' == typeof t
                            ? t
                            : JSON.stringify(
                                  (function (e) {
                                      let t = {},
                                          r = e;
                                      for (; null !== r;)
                                          (Object.getOwnPropertyNames(r).forEach((e) => {
                                              if (t[e]) return;
                                              let i = r[e];
                                              i && (t[e] = String(i));
                                          }),
                                              (r = Object.getPrototypeOf(r)));
                                      return t;
                                  })(t),
                              )),
                    );
                } catch {}
            }
        },
        63695: (e, t, r) => {
            'use strict';
            r.d(t, { RH: () => n, dM: () => o, w9: () => s });
            var i = r(29518),
                s = '0000000000000000',
                n = '00000000000000000000000000000000',
                o = { traceId: n, spanId: s, traceFlags: i.X.NONE };
        },
        63820: (e, t, r) => {
            'use strict';
            r.d(t, { _: () => p });
            var i = r(52490),
                s = function (e, t) {
                    var r = 'function' == typeof Symbol && e[Symbol.iterator];
                    if (!r) return e;
                    var i,
                        s,
                        n = r.call(e),
                        o = [];
                    try {
                        for (; (void 0 === t || t-- > 0) && !(i = n.next()).done;) o.push(i.value);
                    } catch (e) {
                        s = { error: e };
                    } finally {
                        try {
                            i && !i.done && (r = n.return) && r.call(n);
                        } finally {
                            if (s) throw s.error;
                        }
                    }
                    return o;
                },
                n = function (e, t, r) {
                    if (r || 2 == arguments.length)
                        for (var i, s = 0, n = t.length; s < n; s++) (!i && s in t) || (i || (i = Array.prototype.slice.call(t, 0, s)), (i[s] = t[s]));
                    return e.concat(i || Array.prototype.slice.call(t));
                },
                o = (function () {
                    function e() {}
                    return (
                        (e.prototype.active = function () {
                            return i.l;
                        }),
                        (e.prototype.with = function (e, t, r) {
                            for (var i = [], o = 3; o < arguments.length; o++) i[o - 3] = arguments[o];
                            return t.call.apply(t, n([r], s(i), !1));
                        }),
                        (e.prototype.bind = function (e, t) {
                            return t;
                        }),
                        (e.prototype.enable = function () {
                            return this;
                        }),
                        (e.prototype.disable = function () {
                            return this;
                        }),
                        e
                    );
                })(),
                a = r(39160),
                u = r(58785),
                c = function (e, t) {
                    var r = 'function' == typeof Symbol && e[Symbol.iterator];
                    if (!r) return e;
                    var i,
                        s,
                        n = r.call(e),
                        o = [];
                    try {
                        for (; (void 0 === t || t-- > 0) && !(i = n.next()).done;) o.push(i.value);
                    } catch (e) {
                        s = { error: e };
                    } finally {
                        try {
                            i && !i.done && (r = n.return) && r.call(n);
                        } finally {
                            if (s) throw s.error;
                        }
                    }
                    return o;
                },
                l = function (e, t, r) {
                    if (r || 2 == arguments.length)
                        for (var i, s = 0, n = t.length; s < n; s++) (!i && s in t) || (i || (i = Array.prototype.slice.call(t, 0, s)), (i[s] = t[s]));
                    return e.concat(i || Array.prototype.slice.call(t));
                },
                h = 'context',
                d = new o(),
                p = (function () {
                    function e() {}
                    return (
                        (e.getInstance = function () {
                            return (this._instance || (this._instance = new e()), this._instance);
                        }),
                        (e.prototype.setGlobalContextManager = function (e) {
                            return (0, a.$G)(h, e, u.K.instance());
                        }),
                        (e.prototype.active = function () {
                            return this._getContextManager().active();
                        }),
                        (e.prototype.with = function (e, t, r) {
                            for (var i, s = [], n = 3; n < arguments.length; n++) s[n - 3] = arguments[n];
                            return (i = this._getContextManager()).with.apply(i, l([e, t, r], c(s), !1));
                        }),
                        (e.prototype.bind = function (e, t) {
                            return this._getContextManager().bind(e, t);
                        }),
                        (e.prototype._getContextManager = function () {
                            return (0, a.mS)(h) || d;
                        }),
                        (e.prototype.disable = function () {
                            (this._getContextManager().disable(), (0, a.kv)(h, u.K.instance()));
                        }),
                        e
                    );
                })();
        },
        66832: (e, t, r) => {
            'use strict';
            r.d(t, { G: () => s, P: () => i });
            class i {
                emit(e) {}
                enabled() {
                    return !1;
                }
            }
            let s = new i();
        },
        70844: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => o });
            var i = r(43297),
                s = (function () {
                    function e(e) {
                        ((this.observableValue = (0, i.vP)(e)), (this.prevValueByListener = new Map()));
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
                            var r = this;
                            void 0 === t && (t = { skipFirstChange: !1 });
                            var i = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (s) {
                                    if (s !== r.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && i) {
                                            i = !1;
                                            return;
                                        }
                                        (r.prevValueByListener.set(e, s), e(s));
                                    }
                                })
                            );
                        }),
                        e
                    );
                })();
            !(function () {
                function e(e) {
                    ((this.observableValue = (0, i.EW)(e)), (this.prevValueByListener = new Map()));
                }
                (Object.defineProperty(e.prototype, 'value', {
                    get: function () {
                        return this.observableValue.value;
                    },
                    enumerable: !1,
                    configurable: !0,
                }),
                    (e.prototype.onChange = function (e, t) {
                        var r = this;
                        void 0 === t && (t = { skipFirstChange: !1 });
                        var i = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (s) {
                                if (s !== r.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && i) {
                                        i = !1;
                                        return;
                                    }
                                    (r.prevValueByListener.set(e, s), e(s));
                                }
                            })
                        );
                    }));
            })();
            let n = 'counter',
                o = () => {
                    let e = null,
                        t = new s(!1),
                        r = [];
                    return {
                        isLoaded: t,
                        init: (i) => {
                            if ('undefined' != typeof window && void 0 !== window.Ya?.Metrika2 && !t.value)
                                try {
                                    var s;
                                    ((e = new window.Ya.Metrika2({ ...i })),
                                        (t.value = !0),
                                        (s = e),
                                        r.forEach((e) => {
                                            e(s);
                                        }),
                                        (r.length = 0));
                                } catch (e) {
                                    ('string' == typeof e || e instanceof Error) && i.logger.error(e);
                                }
                        },
                        count: (t, i = n) => {
                            e
                                ? e.params({ [i]: t })
                                : r.push((e) => {
                                      e.params({ [i]: t });
                                  });
                        },
                        hit: (t) => {
                            e
                                ? e.hit(t)
                                : r.push((e) => {
                                      e.hit(t);
                                  });
                        },
                        reachGoal: (t, i) => {
                            if (!e) return void r.push((e) => e.reachGoal(t, i));
                            e.reachGoal(t, i);
                        },
                    };
                };
            r(53548);
        },
        72337: (e, t, r) => {
            'use strict';
            var i, s;
            (r.d(t, { O: () => i, n: () => s }),
                (function (e) {
                    ((e.COUNTER = 'COUNTER'),
                        (e.GAUGE = 'GAUGE'),
                        (e.HISTOGRAM = 'HISTOGRAM'),
                        (e.UP_DOWN_COUNTER = 'UP_DOWN_COUNTER'),
                        (e.OBSERVABLE_COUNTER = 'OBSERVABLE_COUNTER'),
                        (e.OBSERVABLE_GAUGE = 'OBSERVABLE_GAUGE'),
                        (e.OBSERVABLE_UP_DOWN_COUNTER = 'OBSERVABLE_UP_DOWN_COUNTER'));
                })(i || (i = {})),
                (function (e) {
                    ((e[(e.HISTOGRAM = 0)] = 'HISTOGRAM'),
                        (e[(e.EXPONENTIAL_HISTOGRAM = 1)] = 'EXPONENTIAL_HISTOGRAM'),
                        (e[(e.GAUGE = 2)] = 'GAUGE'),
                        (e[(e.SUM = 3)] = 'SUM'));
                })(s || (s = {})));
        },
        72886: (e, t, r) => {
            'use strict';
            r.d(t, { Ac: () => E, Dq: () => f });
            var i = (function () {
                    var e = function (t, r) {
                        return (e =
                            Object.setPrototypeOf ||
                            ({ __proto__: [] } instanceof Array &&
                                function (e, t) {
                                    e.__proto__ = t;
                                }) ||
                            function (e, t) {
                                for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
                            })(t, r);
                    };
                    return function (t, r) {
                        if ('function' != typeof r && null !== r) throw TypeError('Class extends value ' + String(r) + ' is not a constructor or null');
                        function i() {
                            this.constructor = t;
                        }
                        (e(t, r), (t.prototype = null === r ? Object.create(r) : ((i.prototype = r.prototype), new i())));
                    };
                })(),
                s = (function () {
                    function e() {}
                    return (
                        (e.prototype.createGauge = function (e, t) {
                            return g;
                        }),
                        (e.prototype.createHistogram = function (e, t) {
                            return y;
                        }),
                        (e.prototype.createCounter = function (e, t) {
                            return m;
                        }),
                        (e.prototype.createUpDownCounter = function (e, t) {
                            return b;
                        }),
                        (e.prototype.createObservableGauge = function (e, t) {
                            return v;
                        }),
                        (e.prototype.createObservableCounter = function (e, t) {
                            return _;
                        }),
                        (e.prototype.createObservableUpDownCounter = function (e, t) {
                            return w;
                        }),
                        (e.prototype.addBatchObservableCallback = function (e, t) {}),
                        (e.prototype.removeBatchObservableCallback = function (e) {}),
                        e
                    );
                })(),
                n = function () {},
                o = (function (e) {
                    function t() {
                        return (null !== e && e.apply(this, arguments)) || this;
                    }
                    return (i(t, e), (t.prototype.add = function (e, t) {}), t);
                })(n),
                a = (function (e) {
                    function t() {
                        return (null !== e && e.apply(this, arguments)) || this;
                    }
                    return (i(t, e), (t.prototype.add = function (e, t) {}), t);
                })(n),
                u = (function (e) {
                    function t() {
                        return (null !== e && e.apply(this, arguments)) || this;
                    }
                    return (i(t, e), (t.prototype.record = function (e, t) {}), t);
                })(n),
                c = (function (e) {
                    function t() {
                        return (null !== e && e.apply(this, arguments)) || this;
                    }
                    return (i(t, e), (t.prototype.record = function (e, t) {}), t);
                })(n),
                l = (function () {
                    function e() {}
                    return ((e.prototype.addCallback = function (e) {}), (e.prototype.removeCallback = function (e) {}), e);
                })(),
                h = (function (e) {
                    function t() {
                        return (null !== e && e.apply(this, arguments)) || this;
                    }
                    return (i(t, e), t);
                })(l),
                d = (function (e) {
                    function t() {
                        return (null !== e && e.apply(this, arguments)) || this;
                    }
                    return (i(t, e), t);
                })(l),
                p = (function (e) {
                    function t() {
                        return (null !== e && e.apply(this, arguments)) || this;
                    }
                    return (i(t, e), t);
                })(l),
                f = new s(),
                m = new o(),
                g = new u(),
                y = new c(),
                b = new a(),
                _ = new h(),
                v = new d(),
                w = new p();
            function E() {
                return f;
            }
        },
        73898: (e, t, r) => {
            'use strict';
            function i(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = arguments[t];
                    for (var i in r) e[i] = r[i];
                }
                return e;
            }
            r.d(t, { pL: () => n });
            var s = (function e(t, r) {
                function s(e, s, n) {
                    if ('undefined' != typeof document) {
                        ('number' == typeof (n = i({}, r, n)).expires && (n.expires = new Date(Date.now() + 864e5 * n.expires)),
                            n.expires && (n.expires = n.expires.toUTCString()),
                            (e = encodeURIComponent(e)
                                .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
                                .replace(/[()]/g, escape)));
                        var o = '';
                        for (var a in n) n[a] && ((o += '; ' + a), !0 !== n[a] && (o += '=' + n[a].split(';')[0]));
                        return (document.cookie = e + '=' + t.write(s, e) + o);
                    }
                }
                return Object.create(
                    {
                        set: s,
                        get: function (e) {
                            if ('undefined' != typeof document && (!arguments.length || e)) {
                                for (var r = document.cookie ? document.cookie.split('; ') : [], i = {}, s = 0; s < r.length; s++) {
                                    var n = r[s].split('='),
                                        o = n.slice(1).join('=');
                                    try {
                                        var a = decodeURIComponent(n[0]);
                                        if (((i[a] = t.read(o, a)), e === a)) break;
                                    } catch (e) {}
                                }
                                return e ? i[e] : i;
                            }
                        },
                        remove: function (e, t) {
                            s(e, '', i({}, t, { expires: -1 }));
                        },
                        withAttributes: function (t) {
                            return e(this.converter, i({}, this.attributes, t));
                        },
                        withConverter: function (t) {
                            return e(i({}, this.converter, t), this.attributes);
                        },
                    },
                    { attributes: { value: Object.freeze(r) }, converter: { value: Object.freeze(t) } },
                );
            })(
                {
                    read: function (e) {
                        return ('"' === e[0] && (e = e.slice(1, -1)), e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent));
                    },
                    write: function (e) {
                        return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent);
                    },
                },
                { path: '/' },
            );
            let n = (e) => {
                if (!(typeof window > 'u')) return s.get(e);
            };
        },
        75675: (e, t, r) => {
            'use strict';
            r.d(t, { ug: () => i });
            let i = performance;
        },
        75994: (e, t, r) => {
            'use strict';
            r.d(t, { cm: () => i.c });
            var i = r(23877);
            r(74021);
        },
        76704: (e, t, r) => {
            'use strict';
            r.d(t, { IP: () => c, YA: () => u, hX: () => a });
            var i = r(63695),
                s = r(355),
                n = /^([0-9a-f]{32})$/i,
                o = /^[0-9a-f]{16}$/i;
            function a(e) {
                return n.test(e) && e !== i.RH;
            }
            function u(e) {
                var t;
                return a(e.traceId) && ((t = e.spanId), o.test(t) && t !== i.w9);
            }
            function c(e) {
                return new s.d(e);
            }
        },
        77096: (e, t, r) => {
            'use strict';
            r.d(t, { E$: () => c, HZ: () => u, Mb: () => n, UX: () => a, aJ: () => d, aO: () => h, d6: () => o, oJ: () => i, qV: () => l, wL: () => s });
            var i = 'error.type',
                s = 'exception.message',
                n = 'exception.stacktrace',
                o = 'exception.type',
                a = 'service.name',
                u = 'service.version',
                c = 'telemetry.sdk.language',
                l = 'webjs',
                h = 'telemetry.sdk.name',
                d = 'telemetry.sdk.version';
        },
        77107: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { V: () => i }),
                (function (e) {
                    ((e[(e.SUCCESS = 0)] = 'SUCCESS'), (e[(e.FAILED = 1)] = 'FAILED'));
                })(i || (i = {})));
        },
        77728: (e, t, r) => {
            'use strict';
            function i(e, t) {
                let r = { attributes: n(e.attributes, t), droppedAttributesCount: 0 },
                    i = e.schemaUrl;
                return (i && '' !== i && (r.schemaUrl = i), r);
            }
            function s(e) {
                return { name: e.name, version: e.version };
            }
            function n(e, t) {
                return Object.keys(e).map((r) => o(r, e[r], t));
            }
            function o(e, t, r) {
                return { key: e, value: a(t, r) };
            }
            function a(e, t) {
                let r = typeof e;
                if ('string' === r) return { stringValue: e };
                if ('number' === r) return Number.isInteger(e) ? { intValue: e } : { doubleValue: e };
                if ('boolean' === r) return { boolValue: e };
                if (e instanceof Uint8Array) return { bytesValue: t.encodeUint8Array(e) };
                if (Array.isArray(e)) {
                    let r = Array(e.length);
                    for (let i = 0; i < e.length; i++) r[i] = a(e[i], t);
                    return { arrayValue: { values: r } };
                }
                if ('object' === r && null != e) {
                    let r = Object.keys(e),
                        i = Array(r.length);
                    for (let s = 0; s < r.length; s++) i[s] = { key: r[s], value: a(e[r[s]], t) };
                    return { kvlistValue: { values: i } };
                }
                return {};
            }
            r.d(t, { EB: () => o, Ff: () => a, Zg: () => i, Zs: () => n, d1: () => s });
        },
        79306: (e, t, r) => {
            'use strict';
            function i(e) {}
            function s(e) {}
            r.d(t, { HF: () => i, Jk: () => s });
        },
        83081: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => d });
            var i = r(85853);
            class s {
                _transport;
                constructor(e) {
                    this._transport = e;
                }
                retry(e, t, r) {
                    return new Promise((i, s) => {
                        setTimeout(() => {
                            this._transport.send(e, t).then(i, s);
                        }, r);
                    });
                }
                async send(e, t) {
                    let r = 5,
                        s = 1e3,
                        n = Date.now() + t,
                        o = await this._transport.send(e, t);
                    for (; 'retryable' === o.status && r > 0;) {
                        r--;
                        let t = Math.max(Math.min(s * (1 + (0.4 * Math.random() - 0.2)), 5e3), 0);
                        s *= 1.5;
                        let a = o.retryInMillis ?? t,
                            u = n - Date.now();
                        if (a > u) return (i.s.info(`Export retry time ${Math.round(a)}ms exceeds remaining timeout ${Math.round(u)}ms, not retrying further.`), o);
                        (i.s.verbose(`Scheduling export retry in ${Math.round(a)}ms`), (o = await this.retry(e, u, a)));
                    }
                    return (
                        'success' === o.status
                            ? i.s.verbose(`Export succeeded after ${5 - r} retry attempts.`)
                            : 'retryable' === o.status
                              ? i.s.info('Export failed after maximum retry attempts (5).')
                              : i.s.info(`Export failed with non-retryable error: ${o.error}`),
                        o
                    );
                }
                shutdown() {
                    return this._transport.shutdown();
                }
            }
            class n {
                _concurrencyLimit;
                _sendingPromises = [];
                constructor(e) {
                    this._concurrencyLimit = e;
                }
                pushPromise(e) {
                    if (this.hasReachedLimit()) throw Error('Concurrency Limit reached');
                    this._sendingPromises.push(e);
                    let t = () => {
                        let t = this._sendingPromises.indexOf(e);
                        this._sendingPromises.splice(t, 1);
                    };
                    e.then(t, t);
                }
                hasReachedLimit() {
                    return this._sendingPromises.length >= this._concurrencyLimit;
                }
                async awaitAll() {
                    await Promise.all(this._sendingPromises);
                }
            }
            var o = r(77107);
            class a extends Error {
                code;
                name = 'OTLPExporterError';
                data;
                constructor(e, t, r) {
                    (super(e), (this.data = r), (this.code = t));
                }
            }
            class u {
                _diagLogger;
                _transport;
                _serializer;
                _responseHandler;
                _promiseQueue;
                _timeout;
                constructor(e, t, r, s, n) {
                    ((this._transport = e),
                        (this._serializer = t),
                        (this._responseHandler = r),
                        (this._promiseQueue = s),
                        (this._timeout = n),
                        (this._diagLogger = i.s.createComponentLogger({ namespace: 'OTLPExportDelegate' })));
                }
                export(e, t) {
                    if ((this._diagLogger.debug('items to be sent', e), this._promiseQueue.hasReachedLimit()))
                        return void t({ code: o.V.FAILED, error: Error('Concurrent export limit reached') });
                    let r = this._serializer.serializeRequest(e);
                    if (null == r) return void t({ code: o.V.FAILED, error: Error('Nothing to send') });
                    this._promiseQueue.pushPromise(
                        this._transport.send(r, this._timeout).then(
                            (e) => {
                                if ('success' === e.status) {
                                    if (null != e.data)
                                        try {
                                            this._responseHandler.handleResponse(this._serializer.deserializeResponse(e.data));
                                        } catch (t) {
                                            this._diagLogger.warn(
                                                'Export succeeded but could not deserialize response - is the response specification compliant?',
                                                t,
                                                e.data,
                                            );
                                        }
                                    t({ code: o.V.SUCCESS });
                                    return;
                                }
                                if ('failure' === e.status && e.error) return void t({ code: o.V.FAILED, error: e.error });
                                'retryable' === e.status
                                    ? t({ code: o.V.FAILED, error: e.error ?? new a('Export failed with retryable status') })
                                    : t({ code: o.V.FAILED, error: new a('Export failed with unknown error') });
                            },
                            (e) => t({ code: o.V.FAILED, error: e }),
                        ),
                    );
                }
                forceFlush() {
                    return this._promiseQueue.awaitAll();
                }
                async shutdown() {
                    (this._diagLogger.debug('shutdown started'), await this.forceFlush(), this._transport.shutdown());
                }
            }
            let c = 0,
                l = 0;
            class h {
                _parameters;
                constructor(e) {
                    this._parameters = e;
                }
                async send(e, t) {
                    var r, s;
                    let n = new AbortController(),
                        o = setTimeout(() => n.abort(), t),
                        a = globalThis.fetch;
                    'function' == typeof a.__original && (a = a.__original);
                    let u = e.byteLength,
                        h = c + u > 61440,
                        d = l >= 9,
                        p = !h && !d;
                    p ? ((c += u), l++) : i.s.debug(`keepalive disabled: ${(u / 1024).toFixed(1)}KB payload, ${l} pending (${h ? 'size limit' : 'count limit'})`);
                    try {
                        let t = new URL(this._parameters.url),
                            s = await a(t.href, {
                                method: 'POST',
                                headers: await this._parameters.headers(),
                                body: e,
                                signal: n.signal,
                                keepalive: p,
                                mode: globalThis.location ? (globalThis.location.origin === t.origin ? 'same-origin' : 'cors') : 'no-cors',
                            });
                        if (s.status >= 200 && s.status <= 299) return (i.s.debug(`export response success (status: ${s.status})`), { status: 'success' });
                        if (((r = s.status), 429 === r || 502 === r || 503 === r || 504 === r)) {
                            i.s.warn(`export response retryable (status: ${s.status})`);
                            let e = s.headers.get('Retry-After'),
                                t = (function (e) {
                                    if (null == e) return;
                                    let t = Number.parseInt(e, 10);
                                    if (Number.isInteger(t)) return t > 0 ? 1e3 * t : -1;
                                    let r = new Date(e).getTime() - Date.now();
                                    return r >= 0 ? r : 0;
                                })(e);
                            return { status: 'retryable', retryInMillis: t };
                        }
                        return (
                            i.s.error(`export response failure (status: ${s.status})`),
                            { status: 'failure', error: Error(`Fetch request failed with non-retryable status ${s.status}`) }
                        );
                    } catch (e) {
                        if ((s = e) instanceof TypeError && !s.cause)
                            return (
                                i.s.warn(`export request retryable (network error: ${e})`),
                                { status: 'retryable', error: Error('Fetch request encountered a network error', { cause: e }) }
                            );
                        return (i.s.error(`export request failure (error: ${e})`), { status: 'failure', error: Error('Fetch request errored', { cause: e }) });
                    } finally {
                        (clearTimeout(o), p && ((c -= u), l--));
                    }
                }
                shutdown() {}
            }
            function d(e, t, r, o) {
                var a, c, l, d, p, f, m, g, y, b;
                return (
                    (m =
                        ((a = {
                            url: e.url,
                            timeoutMillis: e.timeoutMillis,
                            headers: (function (e) {
                                if ('function' == typeof e.headers) return e.headers;
                                var t = e.headers;
                                return null != t ? async () => t : void 0;
                            })(e),
                            concurrencyLimit: e.concurrencyLimit,
                        }),
                        {
                            ...((c = {}),
                            (l = { timeoutMillis: 1e4, concurrencyLimit: 30, compression: 'none', headers: async () => o, url: 'http://localhost:4318/' + r }),
                            {
                                timeoutMillis: (function (e) {
                                    if (Number.isFinite(e) && e > 0) return e;
                                    throw Error(`Configuration: timeoutMillis is invalid, expected number greater than 0 (actual: '${e}')`);
                                })(a.timeoutMillis ?? c.timeoutMillis ?? l.timeoutMillis),
                                concurrencyLimit: a.concurrencyLimit ?? c.concurrencyLimit ?? l.concurrencyLimit,
                                compression: a.compression ?? c.compression ?? l.compression,
                            }),
                            headers:
                                ((d = a.headers),
                                (p = c.headers),
                                (f = l.headers),
                                async () => {
                                    let e = { ...(await f()) },
                                        t = {};
                                    return (
                                        null != p && Object.assign(t, await p()),
                                        null != d &&
                                            Object.assign(
                                                t,
                                                (function (e) {
                                                    let t = {};
                                                    return (
                                                        Object.entries(e ?? {}).forEach(([e, r]) => {
                                                            void 0 !== r ? (t[e] = String(r)) : i.s.warn(`Header "${e}" has invalid value (${r}) and will be ignored`);
                                                        }),
                                                        t
                                                    );
                                                })(await d()),
                                            ),
                                        Object.assign(t, e)
                                    );
                                }),
                            url:
                                (function (e) {
                                    if (null != e)
                                        try {
                                            let t = globalThis.location?.href;
                                            return new URL(e, t).href;
                                        } catch {
                                            throw Error(`Configuration: Could not parse user-provided export URL: '${e}'`);
                                        }
                                })(a.url) ??
                                c.url ??
                                l.url,
                        })),
                    (g = t),
                    (y = { transport: new s({ transport: new h(m) }.transport), serializer: g, promiseHandler: new n(m.concurrencyLimit) }),
                    (b = { timeout: m.timeoutMillis }),
                    new u(
                        y.transport,
                        y.serializer,
                        {
                            handleResponse(e) {
                                null != e &&
                                    Object.prototype.hasOwnProperty.call(e, 'partialSuccess') &&
                                    null != e.partialSuccess &&
                                    0 !== Object.keys(e.partialSuccess).length &&
                                    i.s.warn('Received Partial Success response:', JSON.stringify(e.partialSuccess));
                            },
                        },
                        y.promiseHandler,
                        b.timeout,
                    )
                );
            }
        },
        83312: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => i });
            let i = (e, t, r) => {
                for (let i of r) {
                    let r = e.searchParams.get(i);
                    null !== r && t.searchParams.set(i, r);
                }
            };
        },
        83579: (e) => {
            function t() {}
            ((t.prototype = {
                on: function (e, t, r) {
                    var i = this.e || (this.e = {});
                    return ((i[e] || (i[e] = [])).push({ fn: t, ctx: r }), this);
                },
                once: function (e, t, r) {
                    var i = this;
                    function s() {
                        (i.off(e, s), t.apply(r, arguments));
                    }
                    return ((s._ = t), this.on(e, s, r));
                },
                emit: function (e) {
                    for (var t = [].slice.call(arguments, 1), r = ((this.e || (this.e = {}))[e] || []).slice(), i = 0, s = r.length; i < s; i++)
                        r[i].fn.apply(r[i].ctx, t);
                    return this;
                },
                off: function (e, t) {
                    var r = this.e || (this.e = {}),
                        i = r[e],
                        s = [];
                    if (i && t) for (var n = 0, o = i.length; n < o; n++) i[n].fn !== t && i[n].fn._ !== t && s.push(i[n]);
                    return (s.length ? (r[e] = s) : delete r[e], this);
                },
            }),
                (e.exports = t),
                (e.exports.TinyEmitter = t));
        },
        85853: (e, t, r) => {
            'use strict';
            r.d(t, { s: () => i });
            var i = r(58785).K.instance();
        },
        86650: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => h });
            var i = r(85853),
                s = r(62413),
                n = r(91618),
                o = r(77107),
                a = r(42195),
                u = r(20700);
            class c {
                _shutdown = !1;
                _metricProducers;
                _sdkMetricProducer;
                _aggregationTemporalitySelector;
                _aggregationSelector;
                _cardinalitySelector;
                constructor(e) {
                    ((this._aggregationSelector = e?.aggregationSelector ?? u.P),
                        (this._aggregationTemporalitySelector = e?.aggregationTemporalitySelector ?? u.u),
                        (this._metricProducers = e?.metricProducers ?? []),
                        (this._cardinalitySelector = e?.cardinalitySelector));
                }
                setMetricProducer(e) {
                    if (this._sdkMetricProducer) throw Error('MetricReader can not be bound to a MeterProvider again.');
                    ((this._sdkMetricProducer = e), this.onInitialized());
                }
                selectAggregation(e) {
                    return this._aggregationSelector(e);
                }
                selectAggregationTemporality(e) {
                    return this._aggregationTemporalitySelector(e);
                }
                selectCardinalityLimit(e) {
                    return this._cardinalitySelector ? this._cardinalitySelector(e) : 2e3;
                }
                onInitialized() {}
                async collect(e) {
                    if (void 0 === this._sdkMetricProducer) throw Error('MetricReader is not bound to a MetricProducer');
                    if (this._shutdown) throw Error('MetricReader is shutdown');
                    let [t, ...r] = await Promise.all([
                            this._sdkMetricProducer.collect({ timeoutMillis: e?.timeoutMillis }),
                            ...this._metricProducers.map((t) => t.collect({ timeoutMillis: e?.timeoutMillis })),
                        ]),
                        i = t.errors.concat(r.flatMap((e) => e.errors));
                    return {
                        resourceMetrics: {
                            resource: t.resourceMetrics.resource,
                            scopeMetrics: t.resourceMetrics.scopeMetrics.concat(r.flatMap((e) => e.resourceMetrics.scopeMetrics)),
                        },
                        errors: i,
                    };
                }
                async shutdown(e) {
                    if (this._shutdown) return void i.s.error('Cannot call shutdown twice.');
                    (e?.timeoutMillis == null ? await this.onShutdown() : await (0, a.od)(this.onShutdown(), e.timeoutMillis), (this._shutdown = !0));
                }
                async forceFlush(e) {
                    return this._shutdown
                        ? void i.s.warn('Cannot forceFlush on already shutdown MetricReader.')
                        : e?.timeoutMillis == null
                          ? void (await this.onForceFlush())
                          : void (await (0, a.od)(this.onForceFlush(), e.timeoutMillis));
                }
            }
            var l = r(72337);
            class h extends c {
                _interval;
                _exporter;
                _exportInterval;
                _exportTimeout;
                constructor(e) {
                    let { exporter: t, exportIntervalMillis: r = 6e4, metricProducers: s, cardinalityLimits: n } = e,
                        { exportTimeoutMillis: o = 3e4 } = e;
                    if (
                        (super({
                            aggregationSelector: t.selectAggregation?.bind(t),
                            aggregationTemporalitySelector: t.selectAggregationTemporality?.bind(t),
                            metricProducers: s,
                            cardinalitySelector: (e) => {
                                let t = { default: 2e3, ...n };
                                switch (e) {
                                    case l.O.COUNTER:
                                        return t.counter ?? t.default;
                                    case l.O.GAUGE:
                                        return t.gauge ?? t.default;
                                    case l.O.HISTOGRAM:
                                        return t.histogram ?? t.default;
                                    case l.O.OBSERVABLE_COUNTER:
                                        return t.observableCounter ?? t.default;
                                    case l.O.OBSERVABLE_UP_DOWN_COUNTER:
                                        return t.observableUpDownCounter ?? t.default;
                                    case l.O.OBSERVABLE_GAUGE:
                                        return t.observableGauge ?? t.default;
                                    case l.O.UP_DOWN_COUNTER:
                                        return t.upDownCounter ?? t.default;
                                    default:
                                        return t.default;
                                }
                            },
                        }),
                        r <= 0)
                    )
                        throw Error('exportIntervalMillis must be greater than 0');
                    if (o <= 0) throw Error('exportTimeoutMillis must be greater than 0');
                    if (r < o)
                        if ('exportIntervalMillis' in e && 'exportTimeoutMillis' in e)
                            throw Error('exportIntervalMillis must be greater than or equal to exportTimeoutMillis');
                        else (i.s.info(`Timeout of ${o} exceeds the interval of ${r}. Clamping timeout to interval duration.`), (o = r));
                    ((this._exportInterval = r), (this._exportTimeout = o), (this._exporter = t));
                }
                async _runOnce() {
                    try {
                        await (0, a.od)(this._doRun(), this._exportTimeout);
                    } catch (e) {
                        if (e instanceof a.MU) return void i.s.error('Export took longer than %s milliseconds and timed out.', this._exportTimeout);
                        (0, s.s)(e);
                    }
                }
                async _doRun() {
                    let { resourceMetrics: e, errors: t } = await this.collect({ timeoutMillis: this._exportTimeout });
                    if ((t.length > 0 && i.s.error('PeriodicExportingMetricReader: metrics collection errors', ...t), e.resource.asyncAttributesPending))
                        try {
                            await e.resource.waitForAsyncAttributes?.();
                        } catch (e) {
                            (i.s.debug('Error while resolving async portion of resource: ', e), (0, s.s)(e));
                        }
                    if (0 === e.scopeMetrics.length) return;
                    let r = await n.mM._export(this._exporter, e);
                    if (r.code !== o.V.SUCCESS) throw Error(`PeriodicExportingMetricReader: metrics export failed (error ${r.error})`);
                }
                onInitialized() {
                    ((this._interval = setInterval(() => {
                        this._runOnce();
                    }, this._exportInterval)),
                        'number' != typeof this._interval && this._interval.unref());
                }
                async onForceFlush() {
                    (await this._runOnce(), await this._exporter.forceFlush());
                }
                async onShutdown() {
                    (this._interval && clearInterval(this._interval), await this.onForceFlush(), await this._exporter.shutdown());
                }
            }
        },
        87125: (e, t, r) => {
            'use strict';
            let i;
            r.d(t, { gk: () => l, QZ: () => c });
            var s = r(85853),
                n = r(77096);
            let o = { [n.aO]: 'opentelemetry', 'process.runtime.name': 'browser', [n.E$]: n.qV, [n.aJ]: '2.7.1' },
                a = (e) => null !== e && 'object' == typeof e && 'function' == typeof e.then;
            class u {
                _rawAttributes;
                _asyncAttributesPending = !1;
                _schemaUrl;
                _memoizedAttributes;
                static FromAttributeList(e, t) {
                    let r = new u({}, t);
                    return ((r._rawAttributes = h(e)), (r._asyncAttributesPending = e.filter(([e, t]) => a(t)).length > 0), r);
                }
                constructor(e, t) {
                    let r = e.attributes ?? {};
                    ((this._rawAttributes = Object.entries(r).map(([e, t]) => (a(t) && (this._asyncAttributesPending = !0), [e, t]))),
                        (this._rawAttributes = h(this._rawAttributes)),
                        (this._schemaUrl = (function (e) {
                            if ('string' == typeof e || void 0 === e) return e;
                            s.s.warn('Schema URL must be string or undefined, got %s. Schema URL will be ignored.', e);
                        })(t?.schemaUrl)));
                }
                get asyncAttributesPending() {
                    return this._asyncAttributesPending;
                }
                async waitForAsyncAttributes() {
                    if (this.asyncAttributesPending) {
                        for (let e = 0; e < this._rawAttributes.length; e++) {
                            let [t, r] = this._rawAttributes[e];
                            this._rawAttributes[e] = [t, a(r) ? await r : r];
                        }
                        this._asyncAttributesPending = !1;
                    }
                }
                get attributes() {
                    if ((this.asyncAttributesPending && s.s.error('Accessing resource attributes before async attributes settled'), this._memoizedAttributes))
                        return this._memoizedAttributes;
                    let e = {};
                    for (let [t, r] of this._rawAttributes) {
                        if (a(r)) {
                            s.s.debug(`Unsettled resource attribute ${t} skipped`);
                            continue;
                        }
                        null != r && (e[t] ??= r);
                    }
                    return (this._asyncAttributesPending || (this._memoizedAttributes = e), e);
                }
                getRawAttributes() {
                    return this._rawAttributes;
                }
                get schemaUrl() {
                    return this._schemaUrl;
                }
                merge(e) {
                    if (null == e) return this;
                    let t = (function (e, t) {
                        let r = e?.schemaUrl,
                            i = t?.schemaUrl,
                            n = void 0 === i || '' === i;
                        return void 0 === r || '' === r
                            ? i
                            : n || r === i
                              ? r
                              : void s.s.warn(
                                    'Schema URL merge conflict: old resource has "%s", updating resource has "%s". Resulting resource will have undefined Schema URL.',
                                    r,
                                    i,
                                );
                    })(this, e);
                    return u.FromAttributeList([...e.getRawAttributes(), ...this.getRawAttributes()], t ? { schemaUrl: t } : void 0);
                }
            }
            function c(e, t) {
                return u.FromAttributeList(Object.entries(e), t);
            }
            function l() {
                return c({
                    [n.UX]: (function () {
                        if (void 0 === i)
                            try {
                                let e = globalThis.process.argv0;
                                i = e ? `unknown_service:${e}` : 'unknown_service';
                            } catch {
                                i = 'unknown_service';
                            }
                        return i;
                    })(),
                    [n.E$]: o[n.E$],
                    [n.aO]: o[n.aO],
                    [n.aJ]: o[n.aJ],
                });
            }
            function h(e) {
                return e.map(([e, t]) =>
                    a(t)
                        ? [
                              e,
                              t.catch((t) => {
                                  s.s.debug('promise rejection for resource attribute: %s - %s', e, t);
                              }),
                          ]
                        : [e, t],
                );
            }
        },
        88223: (e, t, r) => {
            'use strict';
            r.d(t, { Ir: () => h, KJ: () => o, VL: () => l, W5: () => a, _5: () => n, lg: () => s, mw: () => d, u5: () => u, w_: () => c });
            var i = r(75675);
            function s(e) {
                return [Math.trunc(e / 1e3), Math.round((e % 1e3) * 1e6)];
            }
            function n(e) {
                return d(s(i.ug.timeOrigin), s('number' == typeof e ? e : i.ug.now()));
            }
            function o(e) {
                if (l(e)) return e;
                if ('number' == typeof e)
                    if (e < i.ug.timeOrigin) return n(e);
                    else return s(e);
                if (e instanceof Date) return s(e.getTime());
                throw TypeError('Invalid input type');
            }
            function a(e, t) {
                let r = t[0] - e[0],
                    i = t[1] - e[1];
                return (i < 0 && ((r -= 1), (i += 1e9)), [r, i]);
            }
            function u(e) {
                return 1e9 * e[0] + e[1];
            }
            function c(e) {
                return 1e6 * e[0] + e[1] / 1e3;
            }
            function l(e) {
                return Array.isArray(e) && 2 === e.length && 'number' == typeof e[0] && 'number' == typeof e[1];
            }
            function h(e) {
                return l(e) || 'number' == typeof e || e instanceof Date;
            }
            function d(e, t) {
                let r = [e[0] + t[0], e[1] + t[1]];
                return (r[1] >= 1e9 && ((r[1] -= 1e9), (r[0] += 1)), r);
            }
        },
        89468: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => u });
            var i = r(14808),
                s = r(56566),
                n = r(3097),
                o = r(83312);
            let a = [...r(57861).p, 'gclid', 'gbraid', 'wbraid'];
            class u {
                iframe;
                conversionId;
                measurementId;
                conversionLabels;
                constructor({ conversionId: e, measurementId: t, conversionLabels: r, ...o }) {
                    if (!e && !t) throw new n.Q('conversionId/measurementId', 'at least one ID must be provided');
                    if (void 0 !== r && !e) throw new n.Q('conversionLabels', 'requires conversionId');
                    ((this.conversionId = e),
                        (this.measurementId = t),
                        (this.conversionLabels = { ...r }),
                        (this.iframe = new s.K({
                            ...o,
                            connection: { tagSystem: i.d.GtagV1, args: { tagId: e, measurementId: t } },
                            prepareIframeUrl: this.prepareIframeUrl.bind(this),
                        })));
                }
                connect() {
                    this.iframe.connect();
                }
                send(e, t) {
                    let r = e,
                        i = { ...t },
                        s = Object.hasOwn(this.conversionLabels, e) ? this.conversionLabels[e] : void 0;
                    (void 0 !== this.conversionId && void 0 !== s
                        ? ((r = 'conversion'), (i.send_to = `${this.conversionId}/${s}`))
                        : void 0 !== this.measurementId && (i.send_to = this.measurementId),
                        this.iframe.send({ event: r, data: i }));
                }
                dispose() {
                    this.iframe.dispose();
                }
                prepareIframeUrl(e) {
                    (0, o.B)(new URL(window.location.href), e, a);
                }
            }
        },
        89525: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { F: () => i }),
                (function (e) {
                    ((e[(e.UNSPECIFIED = 0)] = 'UNSPECIFIED'),
                        (e[(e.TRACE = 1)] = 'TRACE'),
                        (e[(e.TRACE2 = 2)] = 'TRACE2'),
                        (e[(e.TRACE3 = 3)] = 'TRACE3'),
                        (e[(e.TRACE4 = 4)] = 'TRACE4'),
                        (e[(e.DEBUG = 5)] = 'DEBUG'),
                        (e[(e.DEBUG2 = 6)] = 'DEBUG2'),
                        (e[(e.DEBUG3 = 7)] = 'DEBUG3'),
                        (e[(e.DEBUG4 = 8)] = 'DEBUG4'),
                        (e[(e.INFO = 9)] = 'INFO'),
                        (e[(e.INFO2 = 10)] = 'INFO2'),
                        (e[(e.INFO3 = 11)] = 'INFO3'),
                        (e[(e.INFO4 = 12)] = 'INFO4'),
                        (e[(e.WARN = 13)] = 'WARN'),
                        (e[(e.WARN2 = 14)] = 'WARN2'),
                        (e[(e.WARN3 = 15)] = 'WARN3'),
                        (e[(e.WARN4 = 16)] = 'WARN4'),
                        (e[(e.ERROR = 17)] = 'ERROR'),
                        (e[(e.ERROR2 = 18)] = 'ERROR2'),
                        (e[(e.ERROR3 = 19)] = 'ERROR3'),
                        (e[(e.ERROR4 = 20)] = 'ERROR4'),
                        (e[(e.FATAL = 21)] = 'FATAL'),
                        (e[(e.FATAL2 = 22)] = 'FATAL2'),
                        (e[(e.FATAL3 = 23)] = 'FATAL3'),
                        (e[(e.FATAL4 = 24)] = 'FATAL4'));
                })(i || (i = {})));
        },
        91618: (e, t, r) => {
            'use strict';
            r.d(t, { W3CTraceContextPropagator: () => i.lm, mM: () => o });
            var i = r(98339),
                s = r(95855),
                n = r(51342);
            let o = {
                _export: function (e, t) {
                    return new Promise((r) => {
                        s._.with((0, n.M1)(s._.active()), () => {
                            e.export(t, r);
                        });
                    });
                },
            };
        },
        94114: (e, t, r) => {
            'use strict';
            r.d(t, { n: () => a, r: () => u });
            var i = r(28961),
                s = r(12990),
                n = '__OtelSdk',
                o = void 0 === globalThis.window ? globalThis : globalThis.window;
            function a() {
                return (
                    o.__OtelSdk || (o[n] = {}),
                    o.__OtelSdk.sdkReady || (o[n].sdkReady = !1),
                    Array.isArray(o.__OtelSdk.onReadyCallbacks) || (o[n].onReadyCallbacks = []),
                    o[n]
                );
            }
            function u() {
                let e = a();
                if (((e.internalLogger = s.K9.getLogger('otel-sdk')), (e.internalMeter = i.q.getMeter('otel-sdk')), (e.sdkReady = !0), e.onReadyCallbacks?.length)) {
                    let t = { logger: e.internalLogger, meter: e.internalMeter };
                    for (let r of e.onReadyCallbacks) 'function' == typeof r && r(t);
                    e.onReadyCallbacks.length = 0;
                }
            }
        },
        94846: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => s });
            var i = r(42668);
            let s = `https://api.music.yandex.${i.B}`;
        },
        95855: (e, t, r) => {
            'use strict';
            r.d(t, { _: () => i });
            var i = r(63820)._.getInstance();
        },
        98339: (e, t, r) => {
            'use strict';
            r.d(t, { lm: () => b });
            var i = r(54625),
                s = r(76704),
                n = r(29518),
                o = r(51342);
            let a = '[_0-9a-z-*/]',
                u = `[a-z]${a}{0,255}`,
                c = `[a-z0-9]${a}{0,240}@[a-z]${a}{0,13}`,
                l = RegExp(`^(?:${u}|${c})$`),
                h = /^[ -~]{0,255}[!-~]$/,
                d = /,|=/;
            function p(e) {
                return h.test(e) && !d.test(e);
            }
            class f {
                _length;
                _rawTraceState;
                _internalState;
                constructor(e) {
                    ((this._rawTraceState = 'string' == typeof e ? e : ''), (this._length = this._rawTraceState.length));
                }
                set(e, t) {
                    if (!l.test(e) || !p(t)) return this;
                    let r = this._getState(),
                        i = r.get(e),
                        s = this._length;
                    if (('string' == typeof i ? (s += t.length - i.length) : (s += e.length + t.length + (r.size > 0 ? 2 : 1)), s > 512)) return this;
                    let n = new Map(r);
                    return (n.delete(e), n.set(e, t), this._fromState(n, s));
                }
                unset(e) {
                    let t = this._getState(),
                        r = t.get(e);
                    if ('string' != typeof r) return this;
                    let i = this._length - (e.length + r.length + 1);
                    t.size > 1 && (i -= 1);
                    let s = new Map(t);
                    return (s.delete(e), this._fromState(s, i));
                }
                get(e) {
                    return this._getState().get(e);
                }
                serialize() {
                    let e = '',
                        t = 0;
                    for (let r of this._getState()) (t > 0 && (e = ',' + e), (e = `${r[0]}=${r[1]}` + e), t++);
                    return e;
                }
                _getState() {
                    if (this._internalState) return this._internalState;
                    let e = this._rawTraceState.split(','),
                        t = new Map(),
                        r = 0;
                    for (let i of e) {
                        let e = i.trim(),
                            s = e.indexOf('=');
                        if (-1 === s) continue;
                        let n = e.slice(0, s),
                            o = e.slice(s + 1);
                        if (!l.test(n) || !p(o)) continue;
                        let a = r + e.length + +(t.size > 0);
                        if (!(a > 512) && (t.set(n, o), (r = a), t.size >= 32)) break;
                    }
                    return ((this._length = r), (this._internalState = new Map(Array.from(t.entries()).reverse())), this._internalState);
                }
                _fromState(e, t) {
                    let r = Object.create(f.prototype);
                    return ((r._internalState = e), (r._length = t), r);
                }
            }
            let m = 'traceparent',
                g = 'tracestate',
                y = RegExp('^\\s?((?!ff)[\\da-f]{2})-((?![0]{32})[\\da-f]{32})-((?![0]{16})[\\da-f]{16})-([\\da-f]{2})(-.*)?\\s?$');
            class b {
                inject(e, t, r) {
                    let a = i.u.getSpanContext(e);
                    if (!a || (0, o.Zf)(e) || !(0, s.YA)(a)) return;
                    let u = `00-${a.traceId}-${a.spanId}-0${Number(a.traceFlags || n.X.NONE).toString(16)}`;
                    (r.set(t, m, u), a.traceState && r.set(t, g, a.traceState.serialize()));
                }
                extract(e, t, r) {
                    let s = r.get(t, m);
                    if (!s) return e;
                    let n = Array.isArray(s) ? s[0] : s;
                    if ('string' != typeof n) return e;
                    let o = (function (e) {
                        let t = y.exec(e);
                        return !t || ('00' === t[1] && t[5]) ? null : { traceId: t[2], spanId: t[3], traceFlags: parseInt(t[4], 16) };
                    })(n);
                    if (!o) return e;
                    o.isRemote = !0;
                    let a = r.get(t, g);
                    if (a) {
                        let e = Array.isArray(a) ? a.join(',') : a;
                        o.traceState = new f('string' == typeof e ? e : void 0);
                    }
                    return i.u.setSpanContext(e, o);
                }
                fields() {
                    return [m, g];
                }
            }
        },
        99092: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => u });
            var i = r(14808),
                s = r(57861),
                n = r(83312),
                o = r(56566);
            let a = [...s.p, 'ttclid', 'tt_test_id'];
            class u {
                iframe;
                constructor({ pixelId: e, ...t }) {
                    this.iframe = new o.K({ ...t, connection: { tagSystem: i.d.TtqV1, args: { pixelId: e } }, prepareIframeUrl: this.prepareIframeUrl.bind(this) });
                }
                connect() {
                    this.iframe.connect();
                }
                send(e, t) {
                    this.iframe.send({ event: e, data: t });
                }
                dispose() {
                    this.iframe.dispose();
                }
                prepareIframeUrl(e) {
                    (0, n.B)(new URL(window.location.href), e, a);
                }
            }
        },
        99103: (e, t, r) => {
            'use strict';
            r.d(t, { r: () => E });
            var i,
                s,
                n = r(79306),
                o = r(23733),
                a = r(72337),
                u = r(44503);
            !(function (e) {
                ((e[(e.DELTA = 0)] = 'DELTA'), (e[(e.CUMULATIVE = 1)] = 'CUMULATIVE'), (e[(e.LOWMEMORY = 2)] = 'LOWMEMORY'));
            })(i || (i = {}));
            var c = r(55818),
                l = r(85853);
            let h = () => o.h.CUMULATIVE,
                d = (e) => {
                    switch (e) {
                        case a.O.COUNTER:
                        case a.O.OBSERVABLE_COUNTER:
                        case a.O.GAUGE:
                        case a.O.HISTOGRAM:
                        case a.O.OBSERVABLE_GAUGE:
                            return o.h.DELTA;
                        case a.O.UP_DOWN_COUNTER:
                        case a.O.OBSERVABLE_UP_DOWN_COUNTER:
                            return o.h.CUMULATIVE;
                    }
                },
                p = (e) => {
                    switch (e) {
                        case a.O.COUNTER:
                        case a.O.HISTOGRAM:
                            return o.h.DELTA;
                        case a.O.GAUGE:
                        case a.O.UP_DOWN_COUNTER:
                        case a.O.OBSERVABLE_UP_DOWN_COUNTER:
                        case a.O.OBSERVABLE_COUNTER:
                        case a.O.OBSERVABLE_GAUGE:
                            return o.h.CUMULATIVE;
                    }
                },
                f = Object.freeze({ type: u.D.DEFAULT });
            class m extends c.S {
                _aggregationTemporalitySelector;
                _aggregationSelector;
                constructor(e, t) {
                    (super(e),
                        (this._aggregationSelector = t?.aggregationPreference ?? (() => f)),
                        (this._aggregationTemporalitySelector = (function (e) {
                            if (null != e) return e === i.DELTA ? d : e === i.LOWMEMORY ? p : h;
                            let t = ((0, n.HF)('OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE') ?? 'cumulative').toLowerCase();
                            return 'cumulative' === t
                                ? h
                                : 'delta' === t
                                  ? d
                                  : 'lowmemory' === t
                                    ? p
                                    : (l.s.warn(
                                          `OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE is set to '${t}', but only 'cumulative' and 'delta' are allowed. Using default ('cumulative') instead.`,
                                      ),
                                      h);
                        })(t?.temporalityPreference)));
                }
                selectAggregation(e) {
                    return this._aggregationSelector(e);
                }
                selectAggregationTemporality(e) {
                    return this._aggregationTemporalitySelector(e);
                }
            }
            var g = r(233);
            !(function (e) {
                ((e[(e.AGGREGATION_TEMPORALITY_UNSPECIFIED = 0)] = 'AGGREGATION_TEMPORALITY_UNSPECIFIED'),
                    (e[(e.AGGREGATION_TEMPORALITY_DELTA = 1)] = 'AGGREGATION_TEMPORALITY_DELTA'),
                    (e[(e.AGGREGATION_TEMPORALITY_CUMULATIVE = 2)] = 'AGGREGATION_TEMPORALITY_CUMULATIVE'));
            })(s || (s = {}));
            var y = r(77728);
            function b(e, t) {
                return e.dataPoints.map((r) =>
                    (function (e, t, r) {
                        let i = { attributes: (0, y.Zs)(e.attributes, r), startTimeUnixNano: r.encodeHrTime(e.startTime), timeUnixNano: r.encodeHrTime(e.endTime) };
                        switch (t) {
                            case g.e.INT:
                                i.asInt = e.value;
                                break;
                            case g.e.DOUBLE:
                                i.asDouble = e.value;
                        }
                        return i;
                    })(r, e.descriptor.valueType, t),
                );
            }
            var _ = r(99240);
            let v = {
                serializeRequest: (e) => {
                    var t, r;
                    let i =
                        ((t = [e]),
                        (r = _.w9),
                        {
                            resourceMetrics: t.map((e) =>
                                (function (e, t) {
                                    var r, i;
                                    let n = (0, y.Zg)(e.resource, t);
                                    return {
                                        resource: n,
                                        schemaUrl: n.schemaUrl,
                                        scopeMetrics:
                                            ((r = e.scopeMetrics),
                                            (i = t),
                                            Array.from(
                                                r.map((e) => ({
                                                    scope: (0, y.d1)(e.scope),
                                                    metrics: e.metrics.map((e) =>
                                                        (function (e, t) {
                                                            var r, i, n, u;
                                                            let c = { name: e.descriptor.name, description: e.descriptor.description, unit: e.descriptor.unit },
                                                                l = (function (e) {
                                                                    switch (e) {
                                                                        case o.h.DELTA:
                                                                            return s.AGGREGATION_TEMPORALITY_DELTA;
                                                                        case o.h.CUMULATIVE:
                                                                            return s.AGGREGATION_TEMPORALITY_CUMULATIVE;
                                                                    }
                                                                })(e.aggregationTemporality);
                                                            switch (e.dataPointType) {
                                                                case a.n.SUM:
                                                                    c.sum = { aggregationTemporality: l, isMonotonic: e.isMonotonic, dataPoints: b(e, t) };
                                                                    break;
                                                                case a.n.GAUGE:
                                                                    c.gauge = { dataPoints: b(e, t) };
                                                                    break;
                                                                case a.n.HISTOGRAM:
                                                                    c.histogram = {
                                                                        aggregationTemporality: l,
                                                                        dataPoints:
                                                                            ((r = e),
                                                                            (i = t),
                                                                            r.dataPoints.map((e) => {
                                                                                let t = e.value;
                                                                                return {
                                                                                    attributes: (0, y.Zs)(e.attributes, i),
                                                                                    bucketCounts: t.buckets.counts,
                                                                                    explicitBounds: t.buckets.boundaries,
                                                                                    count: t.count,
                                                                                    sum: t.sum,
                                                                                    min: t.min,
                                                                                    max: t.max,
                                                                                    startTimeUnixNano: i.encodeHrTime(e.startTime),
                                                                                    timeUnixNano: i.encodeHrTime(e.endTime),
                                                                                };
                                                                            })),
                                                                    };
                                                                    break;
                                                                case a.n.EXPONENTIAL_HISTOGRAM:
                                                                    c.exponentialHistogram = {
                                                                        aggregationTemporality: l,
                                                                        dataPoints:
                                                                            ((n = e),
                                                                            (u = t),
                                                                            n.dataPoints.map((e) => {
                                                                                let t = e.value;
                                                                                return {
                                                                                    attributes: (0, y.Zs)(e.attributes, u),
                                                                                    count: t.count,
                                                                                    min: t.min,
                                                                                    max: t.max,
                                                                                    sum: t.sum,
                                                                                    positive: { offset: t.positive.offset, bucketCounts: t.positive.bucketCounts },
                                                                                    negative: { offset: t.negative.offset, bucketCounts: t.negative.bucketCounts },
                                                                                    scale: t.scale,
                                                                                    zeroCount: t.zeroCount,
                                                                                    startTimeUnixNano: u.encodeHrTime(e.startTime),
                                                                                    timeUnixNano: u.encodeHrTime(e.endTime),
                                                                                };
                                                                            })),
                                                                    };
                                                            }
                                                            return c;
                                                        })(e, i),
                                                    ),
                                                    schemaUrl: e.scope.schemaUrl,
                                                })),
                                            )),
                                    };
                                })(e, r),
                            ),
                        });
                    return new TextEncoder().encode(JSON.stringify(i));
                },
                deserializeResponse: (e) => {
                    if (0 === e.length) return {};
                    let t = new TextDecoder();
                    try {
                        return JSON.parse(t.decode(e));
                    } catch (e) {
                        return (l.s.warn(`Failed to parse metrics export response: ${e.message}. Returning empty response`), {});
                    }
                },
            };
            var w = r(83081);
            class E extends m {
                constructor(e) {
                    super((0, w.M)(e ?? {}, v, 'v1/metrics', { 'Content-Type': 'application/json' }), e);
                }
            }
        },
        99240: (e, t, r) => {
            'use strict';
            r.d(t, { w9: () => o });
            var i = r(88223),
                s = r(66261).Buffer;
            function n(e) {
                return e;
            }
            let o = {
                encodeHrTime:
                    'undefined' != typeof BigInt
                        ? function (e) {
                              return (function (e) {
                                  let t = BigInt(1e9);
                                  return BigInt(Math.trunc(e[0])) * t + BigInt(Math.trunc(e[1]));
                              })(e).toString();
                          }
                        : i.u5,
                encodeSpanContext: n,
                encodeOptionalSpanContext: n,
                encodeUint8Array: (e) => {
                    if (void 0 !== s) return s.from(e).toString('base64');
                    let t = Array(e.length);
                    for (let r = 0; r < e.length; r++) t[r] = String.fromCharCode(e[r]);
                    return btoa(t.join(''));
                },
            };
        },
    },
]);

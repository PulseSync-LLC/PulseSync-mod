(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3594],
    {
        233: (t, e, r) => {
            'use strict';
            var s;
            (r.d(e, { e: () => s }),
                (function (t) {
                    ((t[(t.INT = 0)] = 'INT'), (t[(t.DOUBLE = 1)] = 'DOUBLE'));
                })(s || (s = {})));
        },
        355: (t, e, r) => {
            'use strict';
            r.d(e, { d: () => i });
            var s = r(63695),
                i = (function () {
                    function t(t) {
                        (void 0 === t && (t = s.dM), (this._spanContext = t));
                    }
                    return (
                        (t.prototype.spanContext = function () {
                            return this._spanContext;
                        }),
                        (t.prototype.setAttribute = function (t, e) {
                            return this;
                        }),
                        (t.prototype.setAttributes = function (t) {
                            return this;
                        }),
                        (t.prototype.addEvent = function (t, e) {
                            return this;
                        }),
                        (t.prototype.addLink = function (t) {
                            return this;
                        }),
                        (t.prototype.addLinks = function (t) {
                            return this;
                        }),
                        (t.prototype.setStatus = function (t) {
                            return this;
                        }),
                        (t.prototype.updateName = function (t) {
                            return this;
                        }),
                        (t.prototype.end = function (t) {}),
                        (t.prototype.isRecording = function () {
                            return !1;
                        }),
                        (t.prototype.recordException = function (t, e) {}),
                        t
                    );
                })();
        },
        2705: (t, e, r) => {
            'use strict';
            r.d(e, { t: () => u });
            var s = r(67272),
                i = r(77096),
                n = r(89525),
                o = r(69629);
            function a(t, e, r) {
                let s = {};
                if (void 0 === t) return s;
                for (let [i, n] of Object.entries(t)) {
                    let t = r ? `${r}.${i}` : i;
                    switch (typeof n) {
                        case 'string':
                        case 'number':
                        case 'boolean':
                            s[t] = n;
                            break;
                        case 'object': {
                            if (Array.isArray(n)) {
                                s[t] = n.map((t) => ('object' == typeof t ? c(t) : String(t)));
                                break;
                            }
                            let r = c(n);
                            if (r.includes('[Circular]')) {
                                s[t] = '[Circular]';
                                break;
                            }
                            if (e <= 0 || null === n) {
                                s[t] = r;
                                break;
                            }
                            Object.assign(s, a(n, e - 1, t));
                        }
                    }
                }
                return s;
            }
            function c(t) {
                return null === t ? 'null' : o(t);
            }
            var l = { trace: n.F.TRACE, debug: n.F.DEBUG, info: n.F.INFO, warn: n.F.WARN, error: n.F.ERROR, fatal: n.F.FATAL },
                u = class t {
                    level;
                    maxAttributesDepth;
                    name;
                    attributes;
                    pendingLogs = [];
                    pendingLogsBufferMaxSize;
                    internalLogger;
                    constructor(t = {}) {
                        ((this.attributes = t.commonAttributes),
                            (this.maxAttributesDepth = t.maxAttributesDepth || 0),
                            (this.name = t.name || 'otel-sdk'),
                            (this.level = this.getLogLevel(t.level)),
                            (this.pendingLogsBufferMaxSize = void 0 === t.pendingLogsBufferMaxSize ? 1e3 : Math.max(0, t.pendingLogsBufferMaxSize)));
                        let e = (0, s.n)();
                        e.internalLogger
                            ? (this.internalLogger = e.internalLogger)
                            : e.sdkReady || e.onReadyCallbacks?.push(({ logger: t }) => this.setInternalLogger(t));
                    }
                    getLogLevel(t) {
                        return 'string' == typeof t ? l[t] || n.F.INFO : (t ?? n.F.INFO);
                    }
                    child(e = {}) {
                        let r = 'function' == typeof this.attributes || 'function' == typeof e.commonAttributes,
                            s = () => ({ ...this.getAttributes(this.attributes), ...this.getAttributes(e.commonAttributes) });
                        return new t({
                            commonAttributes: void 0 === this.attributes && void 0 === e.commonAttributes ? void 0 : r ? s : s(),
                            name: e.name || `${this.name}-child`,
                            level: e.level ?? this.level,
                            maxAttributesDepth: e.maxAttributesDepth ?? this.maxAttributesDepth,
                            pendingLogsBufferMaxSize: e.pendingLogsBufferMaxSize ?? this.pendingLogsBufferMaxSize,
                        });
                    }
                    getAttributes(t) {
                        return void 0 === t ? {} : 'function' == typeof t ? t() : t;
                    }
                    log(t, e, r) {
                        if (e >= this.level) {
                            let s = 'object' == typeof t || e >= n.F.ERROR ? this.processErrorInput(t) : {},
                                i = this.getAttributes(this.attributes),
                                o = { 'labels.logger': this.name, ...i, ...s, ...r },
                                c = {
                                    severityNumber: e,
                                    severityText: n.F[e],
                                    body: 'string' == typeof t ? t : t.message,
                                    attributes: this.maxAttributesDepth ? a(o, this.maxAttributesDepth) : o,
                                    timestamp: Date.now(),
                                };
                            this.internalLogger
                                ? this.internalLogger.emit(c)
                                : this.pendingLogs.length < this.pendingLogsBufferMaxSize
                                  ? this.pendingLogs.push(c)
                                  : console.warn(`[OtelLogger:${this.name}] Pending logs buffer overflow (max ${this.pendingLogsBufferMaxSize}), dropping log:`, c.body);
                        }
                    }
                    setInternalLogger(t) {
                        if (((this.internalLogger = t), 0 !== this.pendingLogs.length)) {
                            for (let e of this.pendingLogs) t.emit(e);
                            this.pendingLogs.length = 0;
                        }
                    }
                    fatal(t, e) {
                        this.log(t, n.F.FATAL, e);
                    }
                    error(t, e) {
                        this.log(t, n.F.ERROR, e);
                    }
                    warn(t, e) {
                        this.log(t, n.F.WARN, e);
                    }
                    info(t, e) {
                        this.log(t, n.F.INFO, e);
                    }
                    debug(t, e) {
                        this.log(t, n.F.DEBUG, e);
                    }
                    trace(t, e) {
                        this.log(t, n.F.TRACE, e);
                    }
                    extractCauseStack(t, e = 0) {
                        if (t && 'object' == typeof t && !(e >= 10)) {
                            if ('stack' in t && 'string' == typeof t.stack) return t.stack;
                            if ('cause' in t) return this.extractCauseStack(t.cause, e + 1);
                        }
                    }
                    processErrorInput(t) {
                        let e = {};
                        return (
                            'string' == typeof t
                                ? ((e[i.wL] = t), (e[i.Mb] = Error('noop').stack))
                                : ((e[i.oJ] = t.name),
                                  (e[i.d6] = t.name),
                                  (e[i.wL] = t.message),
                                  (e[i.Mb] = t.stack || this.extractCauseStack(t?.cause) || Error('noop').stack),
                                  t?.cause && (e['error.cause'] = a(t?.cause, 3))),
                            e
                        );
                    }
                };
        },
        3388: (t, e, r) => {
            'use strict';
            r.d(e, { l: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getTopArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            'personal/top/artists/month',
                            this.createHttpOptions({ timeoutKey: 'getTopArtists', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        5360: (t, e, r) => {
            'use strict';
            function s(t, ...e) {
                let r = t('i18n-jwt-token', e[0]);
                return r ? { 'X-Authorization': r } : {};
            }
            r.d(e, { e: () => s });
        },
        7123: (t, e, r) => {
            'use strict';
            r.d(e, { l: () => a });
            var s = r(11555),
                i = r(30628),
                n = r(34817);
            let o = [...r(9130).p, 'fbclid'];
            class a {
                iframe;
                constructor({ pixelId: t, ...e }) {
                    this.iframe = new i.K({ ...e, connection: { tagSystem: s.d.FbqV1, args: { pixelId: t } }, prepareIframeUrl: this.prepareIframeUrl.bind(this) });
                }
                connect() {
                    this.iframe.connect();
                }
                send(t, e) {
                    this.iframe.send({ event: t, data: e });
                }
                dispose() {
                    this.iframe.dispose();
                }
                prepareIframeUrl(t) {
                    (0, n.B)(new URL(window.location.href), t, o);
                }
            }
        },
        7726: (t, e, r) => {
            'use strict';
            r.d(e, { s: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async uploadFile(t, e) {
                    return (
                        await this.httpClient.post(
                            t.url,
                            this.createHttpOptions(
                                {
                                    timeoutKey: 'uploadFile',
                                    params: t,
                                    body: t.formData,
                                    excludeHeaders: ['x-request-id', 'x-retry-count'],
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                },
                                { withoutHeaders: !0 },
                            ),
                        )
                    ).json();
                }
                async reportForPromo(t, e) {
                    await this.httpClient.get(
                        t,
                        this.createHttpOptions(
                            { timeoutKey: 'reportForPromo', excludeHeaders: ['x-request-id', 'x-retry-count'], signal: e?.signal, cacheControl: e?.cacheControl },
                            { withoutHeaders: !0 },
                        ),
                    );
                }
                async getLyricsText(t, e) {
                    return (
                        await this.httpClient.get(
                            t,
                            this.createHttpOptions(
                                { timeoutKey: 'getLyricsText', excludeHeaders: ['x-request-id', 'x-retry-count'], signal: e?.signal, cacheControl: e?.cacheControl },
                                { withoutHeaders: !0 },
                            ),
                        )
                    ).text();
                }
            }
        },
        8489: (t, e, r) => {
            'use strict';
            r.d(e, { j: () => l });
            var s,
                i = r(32234);
            function n(t) {
                return (n =
                    'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
                        ? function (t) {
                              return typeof t;
                          }
                        : function (t) {
                              return t && 'function' == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? 'symbol' : typeof t;
                          })(t);
            }
            function o(t, e, r) {
                var s;
                return (
                    ((s = (function (t, e) {
                        if ('object' != n(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var s = r.call(t, e || 'default');
                            if ('object' != n(s)) return s;
                            throw TypeError('@@toPrimitive must return a primitive value.');
                        }
                        return ('string' === e ? String : Number)(t);
                    })(e, 'string')),
                    (e = 'symbol' == n(s) ? s : s + '') in t)
                        ? Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 })
                        : (t[e] = r),
                    t
                );
            }
            !(function (t) {
                ((t[(t.UNSPECIFIED = 0)] = 'UNSPECIFIED'),
                    (t[(t.TRACE = 1)] = 'TRACE'),
                    (t[(t.TRACE2 = 2)] = 'TRACE2'),
                    (t[(t.TRACE3 = 3)] = 'TRACE3'),
                    (t[(t.TRACE4 = 4)] = 'TRACE4'),
                    (t[(t.DEBUG = 5)] = 'DEBUG'),
                    (t[(t.DEBUG2 = 6)] = 'DEBUG2'),
                    (t[(t.DEBUG3 = 7)] = 'DEBUG3'),
                    (t[(t.DEBUG4 = 8)] = 'DEBUG4'),
                    (t[(t.INFO = 9)] = 'INFO'),
                    (t[(t.INFO2 = 10)] = 'INFO2'),
                    (t[(t.INFO3 = 11)] = 'INFO3'),
                    (t[(t.INFO4 = 12)] = 'INFO4'),
                    (t[(t.WARN = 13)] = 'WARN'),
                    (t[(t.WARN2 = 14)] = 'WARN2'),
                    (t[(t.WARN3 = 15)] = 'WARN3'),
                    (t[(t.WARN4 = 16)] = 'WARN4'),
                    (t[(t.ERROR = 17)] = 'ERROR'),
                    (t[(t.ERROR2 = 18)] = 'ERROR2'),
                    (t[(t.ERROR3 = 19)] = 'ERROR3'),
                    (t[(t.ERROR4 = 20)] = 'ERROR4'),
                    (t[(t.FATAL = 21)] = 'FATAL'),
                    (t[(t.FATAL2 = 22)] = 'FATAL2'),
                    (t[(t.FATAL3 = 23)] = 'FATAL3'),
                    (t[(t.FATAL4 = 24)] = 'FATAL4'));
            })(s || (s = {}));
            var a = { qa: 'testing', stress: 'prestable' },
                c = (t) => {
                    if ('function' != typeof t) return t ?? ('undefined' == typeof window ? '' : window.location?.href);
                    try {
                        return t();
                    } catch {
                        return !1;
                    }
                },
                l = class {
                    constructor({ clickdaemonClient: t, rum: e, errorSeverityThreshold: r = s.ERROR }) {
                        (o(this, 'client', void 0),
                            o(this, 'errorSeverityThreshold', void 0),
                            o(this, 'rumProject', void 0),
                            o(this, 'rumService', void 0),
                            o(this, 'rumPlatform', void 0),
                            o(this, 'rumPage', void 0),
                            o(this, 'rumExperiments', void 0),
                            o(this, 'rumReqid', void 0),
                            o(this, 'rumSlots', void 0),
                            o(this, 'rumYandexuid', void 0),
                            o(this, 'rumEnv', void 0),
                            o(this, 'rumVersion', void 0),
                            o(this, 'rumReferrer', void 0),
                            o(this, 'rumAdditionalsFormatter', void 0),
                            (this.errorSeverityThreshold = r),
                            (this.client = t || (0, i.s)()),
                            (this.rumYandexuid = e.yandexuid || ''),
                            (this.rumProject = e.project),
                            (this.rumService = e.service),
                            (this.rumPlatform = e.platform || ''),
                            (this.rumEnv = e.env || ''),
                            (this.rumVersion = e.version || ''),
                            (this.rumReferrer = e.referrer),
                            (this.rumReqid = e.reqid || ''),
                            (this.rumSlots = e.slots || []),
                            (this.rumPage = e.page || ''),
                            (this.rumExperiments = e.experiments || ''),
                            (this.rumAdditionalsFormatter = e.additionalsFormatter || ((t) => t)));
                    }
                    export(t) {
                        for (let e of t)
                            try {
                                let { severityNumber: t = s.INFO, attributes: r = {}, body: i, resource: n } = e,
                                    o = { ...(n.attributes ?? {}), ...r },
                                    l = this.rumAdditionalsFormatter(o),
                                    u = c(this.rumReferrer),
                                    h = 'string' == typeof i ? i : JSON.stringify(i),
                                    p = this.rumReqid || o.request_id || o.requestId || '',
                                    d = this.rumEnv || o.environment || o['deployment.environment'] || o['deployment.environment.name'] || '',
                                    g = {
                                        '-env': a[String(d)] || d,
                                        '-project': this.rumProject,
                                        '-service': this.rumService,
                                        '-platform': this.rumPlatform,
                                        '-page': this.rumPage || o.page || '',
                                        '-version': this.rumVersion || o.version || o['service.version'] || '',
                                        '-experiments': this.rumExperiments || o.experiments || '',
                                        '-yandexuid': this.rumYandexuid || o.yandexuid || '',
                                        '-ts': e.hrTime[0],
                                        ...(!1 !== u && { '-referrer': u }),
                                        '-ua': 'undefined' == typeof window ? '' : window.navigator?.userAgent,
                                        '-additional': (function (t) {
                                            if (!t || 0 === Object.keys(t).length) return '';
                                            try {
                                                return JSON.stringify(t);
                                            } catch {
                                                return '';
                                            }
                                        })(l),
                                    };
                                t >= this.errorSeverityThreshold
                                    ? this.client.send({
                                          path: '690.2354',
                                          reqid: String(p),
                                          slots: this.rumSlots,
                                          variables: {
                                              ...g,
                                              '-msg': h,
                                              '-type': o['exception.type'] || 'Error',
                                              '-level': e.severityText?.toLowerCase() || 'error',
                                              '-stack': o['exception.stacktrace'],
                                              '-url': o.file || '',
                                              '-line': o.lineno ?? '',
                                              '-col': o.column ?? '',
                                          },
                                      })
                                    : this.client.send({
                                          path: '690.32',
                                          reqid: String(p),
                                          slots: this.rumSlots,
                                          variables: { ...g, '-type': 'number' == typeof o.value ? 'float' : 'string', '-name': h, '-value': o.value ?? '' },
                                          counterParameters: ['table=rum_events'],
                                      });
                            } catch (t) {
                                console.error('Failed to export log to RUM:', t);
                            }
                    }
                    async shutdown() {}
                    async forceFlush() {}
                };
        },
        8819: (t, e, r) => {
            'use strict';
            r.d(e, { S: () => o });
            var s = r(17017),
                i = r(91136),
                n = r(20969);
            class o {
                requestDoneHooks = [];
                beforeRequestHooks = [];
                beforeErrorHooks = [];
                beforeRetryHooks = [];
                defaultOptions;
                constructor(t = {}) {
                    ((this.defaultOptions = t),
                        (this.beforeRequestHooks = t.hooks?.beforeRequest ?? []),
                        (this.beforeErrorHooks = t.hooks?.beforeError ?? []),
                        (this.beforeRetryHooks = t.hooks?.beforeRetry ?? []),
                        (this.requestDoneHooks = t.hooks?.onRequestDone ?? []));
                }
                async get(t) {
                    let e = new i.m('GET method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.', {
                        code: s.Z.METHOD_NOT_SUPPORTED,
                        cause: { method: 'GET', supportedMethods: ['POST'] },
                    });
                    return (await this.executeBeforeErrorHooks(e), this.executeRequestDoneHooks(t, { method: 'GET' }, void 0, e), Promise.reject(e));
                }
                async put(t) {
                    let e = new i.m('PUT method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.', {
                        code: s.Z.METHOD_NOT_SUPPORTED,
                        cause: { method: 'PUT', supportedMethods: ['POST'] },
                    });
                    return (await this.executeBeforeErrorHooks(e), this.executeRequestDoneHooks(t, { method: 'PUT' }, void 0, e), Promise.reject(e));
                }
                async patch(t) {
                    let e = new i.m('PATCH method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.', {
                        code: s.Z.METHOD_NOT_SUPPORTED,
                        cause: { method: 'PATCH', supportedMethods: ['POST'] },
                    });
                    return (await this.executeBeforeErrorHooks(e), this.executeRequestDoneHooks(t, { method: 'PATCH' }, void 0, e), Promise.reject(e));
                }
                async delete(t) {
                    let e = new i.m('DELETE method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.', {
                        code: s.Z.METHOD_NOT_SUPPORTED,
                        cause: { method: 'DELETE', supportedMethods: ['POST'] },
                    });
                    return (await this.executeBeforeErrorHooks(e), this.executeRequestDoneHooks(t, { method: 'DELETE' }, void 0, e), Promise.reject(e));
                }
                async head(t) {
                    let e = new i.m('HEAD method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.', {
                        code: s.Z.METHOD_NOT_SUPPORTED,
                        cause: { method: 'HEAD', supportedMethods: ['POST'] },
                    });
                    return (await this.executeBeforeErrorHooks(e), this.executeRequestDoneHooks(t, { method: 'HEAD' }, void 0, e), Promise.reject(e));
                }
                async post(t, e = {}) {
                    return this.request(t, { ...e, method: 'POST' });
                }
                async request(t, e) {
                    let r,
                        n,
                        o = e.method || 'GET';
                    if ('POST' !== o)
                        throw new i.m(`${o} method is not supported by BeaconHttpClient. navigator.sendBeacon() only supports POST requests.`, {
                            code: s.Z.METHOD_NOT_SUPPORTED,
                            cause: { method: o, supportedMethods: ['POST'] },
                        });
                    if ('undefined' == typeof navigator || 'function' != typeof navigator.sendBeacon)
                        throw new i.m('navigator.sendBeacon is not available in this environment', { code: s.Z.NOT_AVAILABLE });
                    try {
                        let s = this.mergeOptions(e),
                            i = this.buildUrl(t, s);
                        await this.executeBeforeRequestHooks(i, s);
                        let n = this.prepareBeaconData(s);
                        return (r = await this.executeWithRetries(i, n, s));
                    } catch (t) {
                        throw ((n = t), await this.executeBeforeErrorHooks(t, e), t);
                    } finally {
                        this.executeRequestDoneHooks(t, e, r, n);
                    }
                }
                mergeOptions(t) {
                    return { ...this.defaultOptions, ...t, headers: { ...this.defaultOptions.headers, ...t.headers } };
                }
                buildUrl(t, e) {
                    let r = t;
                    if (e.prefixUrl) {
                        let s = e.prefixUrl.toString().replace(/\/$/, ''),
                            i = t.replace(/^\//, '');
                        r = `${s}/${i}`;
                    }
                    if (e.searchParams) {
                        let t = new URL(r);
                        (('string' == typeof e.searchParams ? new URLSearchParams(e.searchParams) : e.searchParams).forEach((e, r) => {
                            t.searchParams.set(r, e);
                        }),
                            (r = t.toString()));
                    }
                    return r;
                }
                async executeBeforeRequestHooks(t, e) {
                    for (let r of [...this.beforeRequestHooks, ...(e.hooks?.beforeRequest ?? [])]) {
                        let s = {
                            url: t,
                            method: e.method,
                            headers: new Headers(e.headers || {}),
                            searchParams: e.searchParams
                                ? 'string' == typeof e.searchParams
                                    ? new URLSearchParams(e.searchParams)
                                    : e.searchParams
                                : new URLSearchParams(),
                            json: e.json,
                            timeout: e.timeout,
                        };
                        await r(s);
                    }
                }
                async executeBeforeErrorHooks(t, e) {
                    let r = [...this.beforeErrorHooks, ...(e?.hooks?.beforeError ?? [])],
                        s = t instanceof i.m ? t : new i.m(t instanceof Error ? t.message : 'Unknown error', { cause: t });
                    for (let t of r) {
                        let e = await t(s);
                        e instanceof i.m && Object.assign(s, e);
                    }
                }
                executeRequestDoneHooks(t, e, r, s) {
                    this.requestDoneHooks.forEach((i) => {
                        i({ url: t, options: e, response: r, error: s });
                    });
                }
                prepareBeaconData(t) {
                    return void 0 !== t.body
                        ? t.body instanceof Blob ||
                          t.body instanceof ArrayBuffer ||
                          t.body instanceof FormData ||
                          t.body instanceof URLSearchParams ||
                          'string' == typeof t.body
                            ? t.body
                            : String(t.body)
                        : void 0 !== t.json
                          ? JSON.stringify(t.json)
                          : null;
                }
                createMockResponse(t, e) {
                    let r = {};
                    return (
                        void 0 !== e.json
                            ? (r['content-type'] = 'application/json')
                            : e.body instanceof FormData
                              ? (r['content-type'] = 'multipart/form-data')
                              : e.body instanceof URLSearchParams && (r['content-type'] = 'application/x-www-form-urlencoded'),
                        {
                            headers: r,
                            statusCode: 204,
                            statusMessage: 'No Content',
                            url: t,
                            json: async () =>
                                Promise.reject(
                                    new i.m('BeaconHttpClient does not receive response data. navigator.sendBeacon() is a fire-and-forget API.', {
                                        code: s.Z.NO_RESPONSE_DATA,
                                    }),
                                ),
                            text: async () =>
                                Promise.reject(
                                    new i.m('BeaconHttpClient does not receive response data. navigator.sendBeacon() is a fire-and-forget API.', {
                                        code: s.Z.NO_RESPONSE_DATA,
                                    }),
                                ),
                            arrayBuffer: async () =>
                                Promise.reject(
                                    new i.m('BeaconHttpClient does not receive response data. navigator.sendBeacon() is a fire-and-forget API.', {
                                        code: s.Z.NO_RESPONSE_DATA,
                                    }),
                                ),
                            clone: () => this.createMockResponse(t, e),
                            request: { prefixUrl: e.prefixUrl, headers: e.headers, searchParams: e.searchParams, method: e.method },
                        }
                    );
                }
                async executeWithRetries(t, e, r) {
                    let n = r.retry?.config,
                        o = n?.totalRequestsLimit ?? 1,
                        a = new i.m('All retry attempts failed', { code: s.Z.RETRY_EXHAUSTED });
                    for (let a = 1; a <= o; a++)
                        try {
                            if (!navigator.sendBeacon(t, e)) {
                                let t = new i.m('Failed to queue beacon request.', { code: s.Z.QUEUE_FAILED });
                                if (await this.handleRetryableError(t, a, o, n)) continue;
                                throw t;
                            }
                            return this.createMockResponse(t, r);
                        } catch (e) {
                            let t = e instanceof i.m ? e : new i.m(e instanceof Error ? e.message : 'Unknown error', { cause: e, code: s.Z.RETRY_EXHAUSTED });
                            if (await this.handleRetryableError(t, a, o, n, r)) continue;
                            throw t;
                        }
                    throw a;
                }
                async handleRetryableError(t, e, r, s, i) {
                    if (e < r && this.shouldRetryForError(t, s)) {
                        await this.executeBeforeRetryHooks(t, e, i);
                        let r = this.getRetryDelay(t, e - 1, s);
                        return (r > 0 && (await (0, n.c)(r)), !0);
                    }
                    return !1;
                }
                async executeBeforeRetryHooks(t, e, r) {
                    for (let s of [...this.beforeRetryHooks, ...(r?.hooks?.beforeRetry ?? [])]) await s(t, e);
                }
                shouldRetryForError(t, e) {
                    return !!e && !!e.statusCodes.NON_HTTP_ERROR && t.code === s.Z.QUEUE_FAILED;
                }
                getRetryDelay(t, e, r) {
                    if (!r) return 0;
                    let s = r.statusCodes.NON_HTTP_ERROR,
                        i = s?.attempts;
                    return !i || e >= i.length ? 0 : (i[e] ?? 0);
                }
            }
        },
        9130: (t, e, r) => {
            'use strict';
            r.d(e, { p: () => s });
            let s = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_term', 'utm_content', 'clid', 'ref_id'];
        },
        10621: (t, e, r) => {
            'use strict';
            r.d(e, { c: () => n });
            var s = r(9666),
                i = r(42028);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async sendViews(t, e) {
                    let r = (0, i.F)({ lyricViews: t.lyricViews });
                    await this.httpClient.post(
                        'lyric-views',
                        this.createHttpOptions({ timeoutKey: 'sendViews', params: t, signal: e?.signal, cacheControl: e?.cacheControl, json: r }),
                    );
                }
            }
        },
        11138: (t, e, r) => {
            'use strict';
            r.d(e, { L: () => o });
            var s = r(89916),
                i = r(9666),
                n = r(91426);
            class o extends i.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getStorageData(t, e) {
                    let { formatFlags: r, direct: s, preview: i, canUseStreaming: o, tsInSeconds: a, sign: c, debug: l, isAliceRequester: u, requireMp3Link: h } = t;
                    return (
                        await this.httpClient.get(
                            `tracks/${t.trackId}/download-info`,
                            this.createHttpOptions({
                                timeoutKey: 'getStorageData',
                                params: t,
                                searchParams: (0, n.P)({
                                    formatFlags: r,
                                    debug: l,
                                    preview: i,
                                    direct: s,
                                    isAliceRequester: u,
                                    requireMp3Link: h,
                                    canUseStreaming: o,
                                    ts: a,
                                    sign: c,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getTracksMeta(t, e) {
                    // for PulseSync: BEGIN restore substituted track fields and intercept tracks.getTracksMeta
                    // for PulseSync: BEGIN wrap the upstream track metadata request for substitution and addon hooks
                    const pulseSyncOriginal = async (t, e) => {
                        let pulseSyncTracks = await (
                            await this.httpClient.post(
                                'tracks',
                                this.createHttpOptions({
                                    timeoutKey: 'getTracksMeta',
                                    params: t,
                                    body: (function (t) {
                                        let e = new FormData();
                                        return (
                                            Object.getOwnPropertyNames(t).forEach((r) => {
                                                let s = t[r];
                                                (('number' == typeof s || 'string' == typeof s || 'boolean' == typeof s) && e.append(r, String(s)),
                                                    Array.isArray(s) &&
                                                        s.forEach((t) => {
                                                            ('number' == typeof t || 'string' == typeof t) && e.append(r, String(t));
                                                        }));
                                            }),
                                            e
                                        );
                                    })({ trackIds: t.trackIds, removeDuplicates: t.removeDuplicates || !1, withProgress: t.withProgress, withMixData: t.withMixData }),
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                }),
                            )
                        ).json();
                        pulseSyncTracks = pulseSyncTracks.map((t) => ({ ...t }));
                        return (
                            pulseSyncTracks.forEach((t) => {
                                (t.substituted &&
                                    ((t.isSubstituted = !0),
                                    (t.artists = t.substituted.artists ?? t.artists),
                                    (t.ogImage = t.substituted.ogImage ?? t.substituted.coverUri ?? t.ogImage),
                                    (t.title = t.substituted.title ?? t.title),
                                    (t.derivedColors = t.substituted.derivedColors ?? t.derivedColors),
                                    (t.version = t.substituted.version ?? t.version),
                                    (t.disclaimers = Array.from(
                                        new Set([...(t.disclaimers ?? []), 'substitutedIcon:pulsesync-substituted', 'descriptionText:pulsesync-substituted']),
                                    ))),
                                    (t.coverUri =
                                        t.substituted?.coverUri ||
                                        t.substituted?.ogImage ||
                                        t.substituted?.cover?.uri ||
                                        t.substituted?.albums?.[0]?.coverUri ||
                                        t.albums?.[0]?.coverUri ||
                                        t.ogImage ||
                                        t.cover?.uri ||
                                        t.coverUri));
                            }),
                            pulseSyncTracks
                        );
                    };
                    // for PulseSync: END wrap the upstream track metadata request for substitution and addon hooks
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('tracks', 'getTracksMeta', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END restore substituted track fields and intercept tracks.getTracksMeta
                }
                async getTrack(t, e) {
                    return (
                        await this.httpClient.get(
                            `tracks/v2/tracks/${t.trackId}`,
                            this.createHttpOptions({ timeoutKey: 'getTrack', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getTracksBatch(t, e) {
                    return (
                        await this.httpClient.put(
                            'tracks/v2/tracks/get-batch',
                            this.createHttpOptions({
                                timeoutKey: 'getTracksBatch',
                                params: t,
                                json: { trackIds: t.trackIds },
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getFullInfoTrack(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let r = t.albumId ? `${t.trackId}:${t.albumId}` : t.trackId;
                        return (
                            await this.httpClient.get(
                                `tracks/${r}/full-info`,
                                this.createHttpOptions({ timeoutKey: 'getFullInfoTrack', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept tracks.getFullInfoTrack for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('tracks', 'getFullInfoTrack', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept tracks.getFullInfoTrack for addons
                }
                async getFullInfoTrackWithEtag(t, e) {
                    // for PulseSync: BEGIN intercept tracks.getFullInfoTrackWithEtag for addons
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let r = t.albumId ? `${t.trackId}:${t.albumId}` : t.trackId,
                            i = this.createHttpOptions({ timeoutKey: 'getFullInfoTrackWithEtag', params: t, signal: e?.signal, cacheControl: e?.cacheControl });
                        t.ifNoneMatch && i.headers && (i.headers['if-none-match'] = t.ifNoneMatch);
                        let n = await this.httpClient.get(`tracks/${r}/full-info`, i);
                        return n.statusCode === s.X1.NOT_MODIFIED
                            ? { notModified: !0, etag: n.headers.etag }
                            : { notModified: !1, data: await n.json(), etag: n.headers.etag };
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('tracks', 'getFullInfoTrackWithEtag', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept tracks.getFullInfoTrackWithEtag for addons
                }
                async getFullDescriptionTrack(t, e) {
                    return (
                        await this.httpClient.get(
                            `tracks/${t.trackId}/supplement`,
                            this.createHttpOptions({ timeoutKey: 'getFullDescriptionTrack', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getCredits(t, e) {
                    return (
                        await this.httpClient.get(
                            `tracks/${t.trackId}/credits`,
                            this.createHttpOptions({ timeoutKey: 'getCredits', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getDisclaimer(t, e) {
                    return (
                        await this.httpClient.get(
                            `tracks/${t.trackId}/disclaimer`,
                            this.createHttpOptions({ timeoutKey: 'getDisclaimer', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getTrailer(t, e) {
                    return (
                        await this.httpClient.get(
                            `tracks/${t.trackId}/trailer`,
                            this.createHttpOptions({ timeoutKey: 'getTrailer', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getLyrics(t, e) {
                    return (
                        await this.httpClient.get(
                            `tracks/${t.trackId}/lyrics`,
                            this.createHttpOptions({
                                timeoutKey: 'getLyrics',
                                params: t,
                                searchParams: (0, n.P)({ sign: t.sign, timeStamp: t.timeStamp, format: t.format }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        11555: (t, e, r) => {
            'use strict';
            r.d(e, { d: () => s });
            let s = { YtmV1: 'ytm-1', GtagV1: 'gtag-1', FbqV1: 'fbq-1', TtqV1: 'ttq-1' };
        },
        11710: (t, e, r) => {
            'use strict';
            r.d(e, { o: () => n });
            var s = r(9666),
                i = r(42028);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async pinAlbum(t, e) {
                    let r = (0, i.F)({ id: t.id });
                    return (
                        await this.httpClient.put(
                            'pin/album',
                            this.createHttpOptions({ timeoutKey: 'pinAlbum', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async unpinAlbum(t, e) {
                    let r = (0, i.F)({ id: t.id });
                    return (
                        await this.httpClient.delete(
                            'pin/album',
                            this.createHttpOptions({ timeoutKey: 'unpinAlbum', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async pinPlaylist(t, e) {
                    let r = (0, i.F)({ uid: t.uid, kind: t.kind });
                    return (
                        await this.httpClient.put(
                            'pin/playlist',
                            this.createHttpOptions({ timeoutKey: 'pinPlaylist', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async unpinPlaylist(t, e) {
                    let r = (0, i.F)({ uid: t.uid, kind: t.kind });
                    return (
                        await this.httpClient.delete(
                            'pin/playlist',
                            this.createHttpOptions({ timeoutKey: 'unpinPlaylist', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async pinArtist(t, e) {
                    let r = (0, i.F)({ id: t.id });
                    return (
                        await this.httpClient.put(
                            'pin/artist',
                            this.createHttpOptions({ timeoutKey: 'pinArtist', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async unpinArtist(t, e) {
                    let r = (0, i.F)({ id: t.id });
                    return (
                        await this.httpClient.delete(
                            'pin/artist',
                            this.createHttpOptions({ timeoutKey: 'unpinArtist', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async pinWave(t, e) {
                    let r = (0, i.F)({ seeds: t.seeds });
                    return (
                        await this.httpClient.put(
                            'pin/wave',
                            this.createHttpOptions({ timeoutKey: 'pinWave', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async unpinWave(t, e) {
                    let r = (0, i.F)({ seeds: t.seeds });
                    return (
                        await this.httpClient.delete(
                            'pin/wave',
                            this.createHttpOptions({ timeoutKey: 'unpinWave', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        12862: (t, e, r) => {
            'use strict';
            r.d(e, { k: () => a });
            var s = r(11555),
                i = r(30628),
                n = r(34817);
            let o = [...r(9130).p, 'yclid', 'ysclid', '_ytm_preview'];
            class a {
                iframe;
                constructor({ counterId: t, ...e }) {
                    this.iframe = new i.K({ ...e, connection: { tagSystem: s.d.YtmV1, args: { counterId: t } }, prepareIframeUrl: this.prepareIframeUrl.bind(this) });
                }
                connect() {
                    this.iframe.connect();
                }
                send(t, e) {
                    this.iframe.send({ event: t, data: e });
                }
                dispose() {
                    this.iframe.dispose();
                }
                prepareIframeUrl(t) {
                    (0, n.B)(new URL(window.location.href), t, o);
                }
            }
        },
        12990: (t, e, r) => {
            'use strict';
            r.d(e, { K9: () => h });
            let s = Symbol.for('io.opentelemetry.js.api.logs'),
                i = globalThis;
            var n = r(66832);
            class o {
                getLogger(t, e, r) {
                    return new n.P();
                }
            }
            let a = new o();
            class c {
                constructor(t, e, r, s) {
                    ((this._provider = t), (this.name = e), (this.version = r), (this.options = s));
                }
                emit(t) {
                    this._getLogger().emit(t);
                }
                enabled(t) {
                    return this._getLogger().enabled(t);
                }
                _getLogger() {
                    if (this._delegate) return this._delegate;
                    let t = this._provider._getDelegateLogger(this.name, this.version, this.options);
                    return t ? ((this._delegate = t), this._delegate) : n.G;
                }
            }
            class l {
                getLogger(t, e, r) {
                    var s;
                    return null != (s = this._getDelegateLogger(t, e, r)) ? s : new c(this, t, e, r);
                }
                _getDelegate() {
                    var t;
                    return null != (t = this._delegate) ? t : a;
                }
                _setDelegate(t) {
                    this._delegate = t;
                }
                _getDelegateLogger(t, e, r) {
                    var s;
                    return null == (s = this._delegate) ? void 0 : s.getLogger(t, e, r);
                }
            }
            class u {
                constructor() {
                    this._proxyLoggerProvider = new l();
                }
                static getInstance() {
                    return (this._instance || (this._instance = new u()), this._instance);
                }
                setGlobalLoggerProvider(t) {
                    return i[s] ? this.getLoggerProvider() : ((i[s] = (e) => (1 === e ? t : a)), this._proxyLoggerProvider._setDelegate(t), t);
                }
                getLoggerProvider() {
                    var t, e;
                    return null != (e = null == (t = i[s]) ? void 0 : t.call(i, 1)) ? e : this._proxyLoggerProvider;
                }
                getLogger(t, e, r) {
                    return this.getLoggerProvider().getLogger(t, e, r);
                }
                disable() {
                    (delete i[s], (this._proxyLoggerProvider = new l()));
                }
            }
            let h = u.getInstance();
        },
        14110: (t, e, r) => {
            'use strict';
            r.d(e, { H: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getDisclaimers(t, e) {
                    // for PulseSync: BEGIN add the substituted-track informational disclaimer
                    // for PulseSync: BEGIN capture native disclaimers before adding the substituted-track notice
                    const disclaimers = await (
                        await this.httpClient.get(
                            'disclaimers',
                            this.createHttpOptions({ timeoutKey: 'getDisclaimers', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                    // for PulseSync: END capture native disclaimers before adding the substituted-track notice
                    const notice = {
                        id: 'pulsesync-substituted',
                        type: 'informational',
                        title: 'Подменённые данные трека были восстановлены',
                    };
                    return Array.isArray(disclaimers) && !disclaimers.some((item) => item.id === notice.id) ? [...disclaimers, notice] : disclaimers;
                    // for PulseSync: END add the substituted-track informational disclaimer
                }
            }
        },
        15228: (t, e, r) => {
            'use strict';
            r.d(e, { D: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getShelfRecentlyPlayed(t, e) {
                    return (
                        await this.httpClient.get(
                            'non-music/bookshelf/recently-played',
                            this.createHttpOptions({
                                timeoutKey: 'getShelfRecentlyPlayed',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, i.P)({ page: t?.page, pageSize: t?.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getShelfLiked(t, e) {
                    return (
                        await this.httpClient.get(
                            'non-music/bookshelf/liked',
                            this.createHttpOptions({
                                timeoutKey: 'getShelfLiked',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, i.P)({ page: t?.page, pageSize: t?.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getPlaylists(t, e) {
                    return (
                        await this.httpClient.get(
                            `non-music/editorial/playlist/${t.categoryId}/`,
                            this.createHttpOptions({ timeoutKey: 'getPlaylists', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getNewEpisodes(t, e) {
                    return (
                        await this.httpClient.get(
                            'non-music/new-episodes',
                            this.createHttpOptions({ timeoutKey: 'getNewEpisodes', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getEditorialAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            `non-music/editorial/album/${t.id}`,
                            this.createHttpOptions({ timeoutKey: 'getEditorialAlbums', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getCategory(t, e) {
                    return (
                        await this.httpClient.get(
                            `non-music/category/${t.categoryId}`,
                            this.createHttpOptions({ timeoutKey: 'getCategory', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getCategoryAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            `non-music/category/${t.id}/albums`,
                            this.createHttpOptions({ timeoutKey: 'getCategoryAlbums', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        15601: (t, e, r) => {
            'use strict';
            r.d(e, { D: () => o });
            var s = r(33396),
                i = r(243),
                n = r(4199);
            let o = ({ secureFields: t, excludedAttributes: e }) => {
                let r = t.flatMap((t) => [[t], t.split('.')]);
                return {
                    onEmit: (t) => {
                        let o = ((t, e, r) => {
                            let o = (0, s.A)(t);
                            for (let t of r) delete o[t];
                            for (let t of e) void 0 !== (0, i.A)(o, t) && (0, n.A)(o, t, 'SECRET');
                            return o;
                        })(t.attributes, r, e);
                        for (let e of Object.keys(t.attributes)) delete t.attributes[e];
                        Object.assign(t.attributes, o);
                    },
                    forceFlush: async () => {},
                    shutdown: async () => {},
                };
            };
        },
        15990: (t, e, r) => {
            'use strict';
            r.d(e, { _: () => n });
            var s = r(91426),
                i = r(9666);
            class n extends i.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getClip(t, e) {
                    return (
                        await this.httpClient.get(
                            'clips',
                            this.createHttpOptions({
                                timeoutKey: 'getClip',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ clipIds: t.clipIds.join(',') }),
                            }),
                        )
                    ).json();
                }
                async getCredits(t, e) {
                    return (
                        await this.httpClient.get(
                            `clips/${t.clipId}/credits`,
                            this.createHttpOptions({ timeoutKey: 'getCredits', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getDisclaimer(t, e) {
                    return (
                        await this.httpClient.get(
                            `clips/${t.clipId}/disclaimer`,
                            this.createHttpOptions({ timeoutKey: 'getDisclaimer', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        16399: (t, e, r) => {
            'use strict';
            r.d(e, { Y: () => i });
            var s = r(42668);
            let i = `https://api.music.qa.yandex.${s.B}`;
        },
        20700: (t, e, r) => {
            'use strict';
            r.d(e, { P: () => n, u: () => o });
            var s = r(23733),
                i = r(44503);
            let n = (t) => ({ type: i.D.DEFAULT }),
                o = (t) => s.h.CUMULATIVE;
        },
        20969: (t, e, r) => {
            'use strict';
            r.d(e, { c: () => s });
            let s = async (t) => new Promise((e) => setTimeout(e, t));
        },
        23733: (t, e, r) => {
            'use strict';
            var s;
            (r.d(e, { h: () => s }),
                (function (t) {
                    ((t[(t.DELTA = 0)] = 'DELTA'), (t[(t.CUMULATIVE = 1)] = 'CUMULATIVE'));
                })(s || (s = {})));
        },
        24806: (t, e, r) => {
            'use strict';
            r.d(e, { w: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getAllIds(t, e) {
                    return (
                        await this.httpClient.get(
                            'library/all-ids',
                            this.createHttpOptions({ timeoutKey: 'getAllIds', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        24870: (t, e, r) => {
            'use strict';
            r.d(e, { q: () => o });
            var s = r(9666),
                i = r(42028),
                n = r(91426);
            class o extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getBlockBanners(t, e) {
                    return (
                        await this.httpClient.get(
                            'promo/block/banners',
                            this.createHttpOptions({
                                timeoutKey: 'getBlockBanners',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, n.P)({ deduplicateNewReleases: t.deduplicateNewReleases, impId: t.impId }),
                            }),
                        )
                    ).json();
                }
                async getPromoAlbumInfo(t, e) {
                    return (
                        await this.httpClient.get(
                            `promo/albums/${t.albumId}`,
                            this.createHttpOptions({
                                timeoutKey: 'getPromoAlbumInfo',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, n.P)({ campaignId: t.campaignId }),
                            }),
                        )
                    ).json();
                }
                async getAlbumCpaId(t, e) {
                    return (
                        await this.httpClient.get(
                            `promo/albums/${t.albumId}/cpa-id`,
                            this.createHttpOptions({ timeoutKey: 'getAlbumCpaId', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async sendFeedback(t, e) {
                    await this.httpClient.post(
                        'promo/feedback',
                        this.createHttpOptions({
                            timeoutKey: 'sendFeedback',
                            params: t,
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                            json: (0, i.F)({ reaction: t.reaction, yclid: t.yclid, campaignId: t.campaignId, trackId: t.trackId }),
                        }),
                    );
                }
            }
        },
        28961: (t, e, r) => {
            'use strict';
            r.d(e, { q: () => c });
            var s = r(72886),
                i = new ((function () {
                    function t() {}
                    return (
                        (t.prototype.getMeter = function (t, e, r) {
                            return s.Dq;
                        }),
                        t
                    );
                })())(),
                n = r(39160),
                o = r(58785),
                a = 'metrics',
                c = (function () {
                    function t() {}
                    return (
                        (t.getInstance = function () {
                            return (this._instance || (this._instance = new t()), this._instance);
                        }),
                        (t.prototype.setGlobalMeterProvider = function (t) {
                            return (0, n.$G)(a, t, o.K.instance());
                        }),
                        (t.prototype.getMeterProvider = function () {
                            return (0, n.mS)(a) || i;
                        }),
                        (t.prototype.getMeter = function (t, e, r) {
                            return this.getMeterProvider().getMeter(t, e, r);
                        }),
                        (t.prototype.disable = function () {
                            (0, n.kv)(a, o.K.instance());
                        }),
                        t
                    );
                })().getInstance();
        },
        29518: (t, e, r) => {
            'use strict';
            var s;
            (r.d(e, { X: () => s }),
                (function (t) {
                    ((t[(t.NONE = 0)] = 'NONE'), (t[(t.SAMPLED = 1)] = 'SAMPLED'));
                })(s || (s = {})));
        },
        30628: (t, e, r) => {
            'use strict';
            (r.d(e, { K: () => T }),
                r(61610),
                r(80565),
                !(function (t) {
                    ((t.INVALID_URL = 'invalid-url'), (t.DISALLOWED_PROTOCOL = 'disallowed-protocol'), (t.CREDENTIALS_NOT_ALLOWED = 'credentials-not-allowed'));
                })(s || (s = {})),
                !(function (t) {
                    ((t.HTTP = 'http:'), (t.HTTPS = 'https:'), (t.MAILTO = 'mailto:'), (t.TEL = 'tel:'));
                })(i || (i = {})));
            var s,
                i,
                n,
                o = r(40763),
                a = r(88475);
            let c = { name: 'tag-sandbox:connect', type: o.X.REQUEST },
                l = (0, a.N)()('tag-sandbox:events'),
                u = [c, l];
            var h = r(25126);
            class p extends h.t {
                name = 'ConnectionTimeoutException';
                constructor(t) {
                    (super('connection timed out', { code: 'E_TAG_SANDBOX_CONNECTION_TIMEOUT', data: { timeoutMs: t } }), Object.setPrototypeOf(this, p.prototype));
                }
            }
            class d extends h.t {
                name = 'IframeInitializationException';
                constructor(t) {
                    (super(t, { code: 'E_TAG_SANDBOX_IFRAME_INITIALIZATION' }), Object.setPrototypeOf(this, d.prototype));
                }
            }
            class g extends h.t {
                name = 'IframeRuntimeException';
                constructor(t) {
                    (super(t, { code: 'E_TAG_SANDBOX_IFRAME_RUNTIME' }), Object.setPrototypeOf(this, g.prototype));
                }
            }
            var m = r(52534);
            class f extends h.t {
                name = 'InvalidIframeUrlException';
                constructor(t) {
                    (super(`invalid iframe URL: ${t}`, { code: 'E_TAG_SANDBOX_INVALID_IFRAME_URL', data: { reason: t } }), Object.setPrototypeOf(this, f.prototype));
                }
            }
            class y extends h.t {
                static CODE = 'E_TAG_SANDBOX_SCRIPT_LOAD';
                name = 'ScriptLoadException';
                constructor(t, e) {
                    (super(`Failed to load ${t} script: ${e}`, { code: y.CODE, data: { tagSystem: t, src: e } }), Object.setPrototypeOf(this, y.prototype));
                }
            }
            class C extends h.t {
                static CODE = 'E_TAG_SANDBOX_SCRIPT_LOAD_TIMEOUT';
                name = 'ScriptLoadTimeoutException';
                constructor(t, e, r) {
                    (super(`Loading ${t} script timed out after ${r} ms: ${e}`, { code: C.CODE, data: { tagSystem: t, src: e, timeoutMs: r } }),
                        Object.setPrototypeOf(this, C.prototype));
                }
            }
            class w extends h.t {
                name = 'UnsupportedActionException';
                constructor(t) {
                    (super(`Tag sandbox does not support the action "${t}"`, { code: 'E_TAG_SANDBOX_UNSUPPORTED_ACTION', data: { action: t } }),
                        Object.setPrototypeOf(this, w.prototype));
                }
            }
            var b = r(48565),
                v = r(87917);
            let _ = { production: 'music-frontend-static', testing: 'music-frontend-static-unstable' },
                O = new Set([i.HTTP, i.HTTPS]);
            !(function (t) {
                ((t.Init = 'init'), (t.Connecting = 'connecting'), (t.Ready = 'ready'), (t.Disposed = 'disposed'));
            })(n || (n = {}));
            class T {
                state = n.Init;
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
                connectRequestStartedAt;
                constructor({ environment: t = 'production', logger: e, connection: r, prepareIframeUrl: s, queueLimit: i = 100, connectionTimeoutMs: n = 3e4 }) {
                    let o;
                    if (
                        ((this.iframeUrl = ((o = r.tagSystem), `https://yastatic-net.ru/s3/${_[t]}/tag-sandbox/${o}/index.html`)),
                        (this.logger = e),
                        (this.connection = r),
                        (this.prepareIframeUrl = s),
                        (this.queueLimit = i),
                        !Number.isInteger(this.queueLimit) || this.queueLimit < 0)
                    )
                        throw new m.Q('queueLimit', 'must be a non-negative integer');
                    ((this.connectionTimeoutMs = n), (this.openIframe = this.openIframe.bind(this)), (this.onIframeLoadError = this.onIframeLoadError.bind(this)));
                }
                connect() {
                    this.state === n.Init &&
                        'undefined' != typeof window &&
                        'undefined' != typeof document &&
                        ((this.state = n.Connecting),
                        (this.connectionStartedAt = Date.now()),
                        (this.timeout = setTimeout(() => this.fail(new p(this.connectionTimeoutMs)), this.connectionTimeoutMs)),
                        document.body ? this.openIframe() : document.addEventListener('DOMContentLoaded', this.openIframe, { once: !0 }));
                }
                send(t) {
                    if (this.state !== n.Disposed) {
                        if ('undefined' == typeof window) return void this.logger?.warn('[tag-sandbox-bridge] Dropped an event because send() was called on the server');
                        if (this.state === n.Ready) return void this.sendEvents([t]);
                        (this.queue.length < this.queueLimit
                            ? this.queue.push(t)
                            : this.logger?.warn('[tag-sandbox-bridge] Dropped an event because the queue is full', { queueLimit: this.queueLimit }),
                            this.connect());
                    }
                }
                dispose() {
                    this.state !== n.Disposed && ((this.state = n.Disposed), this.cleanup());
                }
                openIframe() {
                    if (this.state !== n.Connecting) return;
                    let t = ((t, e) => {
                        let r;
                        try {
                            r = void 0 === e.baseUrl ? new URL(t) : new URL(t, e.baseUrl);
                        } catch {
                            return { isAllowed: !1, reason: s.INVALID_URL };
                        }
                        return e.allowedProtocols.has(r.protocol)
                            ? e.allowCredentials || ('' === r.username && '' === r.password)
                                ? { isAllowed: !0, url: r }
                                : { isAllowed: !1, reason: s.CREDENTIALS_NOT_ALLOWED }
                            : { isAllowed: !1, reason: s.DISALLOWED_PROTOCOL };
                    })(this.iframeUrl, { allowedProtocols: O });
                    if (!t.isAllowed) return void this.fail(new f(t.reason));
                    let { url: e } = t;
                    if ((this.prepareIframeUrl(e), e.origin === window.location.origin)) return void this.fail(new f('must be cross-origin'));
                    let r = this.createPixelIframe();
                    if (((this.iframe = r), r.addEventListener('error', this.onIframeLoadError), document.body.appendChild(r), !r.contentWindow))
                        return void this.fail(new d('iframe has no content window'));
                    this.host = (({ targetWindow: t, expectedOrigin: e, timeoutMs: r, logger: s }) => {
                        let i = (0, b._)({ targetWindow: t, expectedOrigin: e });
                        return (0, v.D)({
                            transport: i,
                            context: {
                                client: { name: 'tag-sandbox-bridge', version: '0.1.0' },
                                theme: 'system',
                                locale: 'en',
                                safeArea: { top: 0, right: 0, bottom: 0, left: 0 },
                                appSessionId: crypto.randomUUID(),
                            },
                            actions: u,
                            handshakeTimeout: r,
                            requestTimeout: r,
                            logger: s,
                        });
                    })({ targetWindow: r.contentWindow, expectedOrigin: e.origin, timeoutMs: this.connectionTimeoutMs, logger: this.logger });
                    let i = Date.now();
                    (this.initialize(this.host).catch((t) => this.fail(t, i)), (r.src = e.href));
                }
                async initialize(t) {
                    if ((await t.start(), this.state === n.Connecting)) {
                        if (!t.supports(l.name)) throw new w(l.name);
                        ((this.connectRequestStartedAt = Date.now()),
                            await t.request(c.name, this.connection),
                            (this.connectRequestStartedAt = void 0),
                            this.state === n.Connecting &&
                                (clearTimeout(this.timeout),
                                (this.timeout = void 0),
                                (this.state = n.Ready),
                                this.queue.length > 0 && this.sendEvents(this.queue.splice(0))));
                    }
                }
                sendEvents(t) {
                    try {
                        this.host?.command(l.name, { events: t });
                    } catch (t) {
                        this.fail(t);
                    }
                }
                onIframeLoadError() {
                    this.fail(new g('iframe failed to load'));
                }
                fail(t, e) {
                    if (this.state === n.Disposed) return;
                    let r = this.state,
                        s = Date.now(),
                        i = this.host?.appSessionId,
                        o = this.connectRequestStartedAt;
                    this.dispose();
                    let a = 'object' != typeof t || null === t || Array.isArray(t) ? void 0 : t.code,
                        l = {
                            ...(t instanceof Error && { message: t.message }),
                            ...(('string' == typeof a || 'number' == typeof a) && { code: a }),
                            tagSystem: this.connection.tagSystem,
                            iframeUrl: this.iframeUrl,
                            connectionTimeoutMs: this.connectionTimeoutMs,
                            state: r,
                            elapsedMs: s - this.connectionStartedAt,
                            ...(i && { appSessionId: i }),
                            ...(void 0 !== o && { action: c.name, requestElapsedMs: s - o }),
                            ...(void 0 === o && void 0 !== e && { initializationElapsedMs: s - e }),
                        },
                        u = a === y.CODE || a === C.CODE ? '[tag-sandbox] Failed to load the pixel script' : '[tag-sandbox] Cannot deliver pixel events';
                    this.logger?.error(u, l);
                }
                createPixelIframe() {
                    let t = document.createElement('iframe');
                    ((t.width = '1'), (t.height = '1'), (t.ariaHidden = 'true'), (t.tabIndex = -1));
                    let e = t.style;
                    return (
                        (e.position = 'absolute'),
                        (e.top = '0'),
                        (e.left = '0'),
                        (e.width = '1px'),
                        (e.height = '1px'),
                        (e.border = '0'),
                        (e.opacity = '0'),
                        (e.pointerEvents = 'none'),
                        t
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
        32234: (t, e) => {
            'use strict';
            function r(t) {
                var e, r, s;
                return {
                    maxBatchCounters: null != (e = t.maxBatchCounters) ? e : 42,
                    maxBatchLength: null != (r = t.maxBatchLength) ? r : 4e4,
                    countersBatchTimeoutMs: null != (s = t.countersBatchTimeoutMs) ? s : 15,
                };
            }
            function s(t) {
                var e;
                return null != (e = t.clckUrl) ? e : 'https://yandex.ru/clck/click';
            }
            e.s = function (t) {
                void 0 === t && (t = {});
                var e = [],
                    i = null != (n = t.countersInitialDelayMs) ? n : 0;
                if (i > 0) {
                    var n,
                        o,
                        a,
                        c = function () {
                            (removeEventListener('visibilitychange', l), clearTimeout(a), (i = 0), h());
                        },
                        l = function () {
                            'undefined' != typeof document && document.hidden && c();
                        };
                    ((a = setTimeout(c, i)), 'undefined' != typeof addEventListener && addEventListener('visibilitychange', l));
                }
                function u(e, r) {
                    var s,
                        i = null != (s = t.useBeacon) ? s : 'undefined' != typeof navigator && !!navigator.sendBeacon;
                    if (!('undefined' != typeof navigator && navigator.sendBeacon && i && navigator.sendBeacon(e, r))) {
                        var n = new XMLHttpRequest();
                        (n.open('POST', e), (n.withCredentials = !!t.sendCookie), n.send(r));
                    }
                }
                function h() {
                    var i = r(t),
                        n = i.maxBatchCounters,
                        a = i.maxBatchLength,
                        c = i.countersBatchTimeoutMs,
                        l = s(t);
                    if (!l || 0 === e.length) {
                        e.length = 0;
                        return;
                    }
                    for (var p = 0, d = 0, g = 0; g < e.length && !(p >= n); g++) {
                        var m = e[g],
                            f = d + 2 * (g > 0) + m.length;
                        if (f <= a) (p++, (d = f));
                        else break;
                    }
                    (u(l, e.splice(0, p).join('\r\n')), e.length > 0 && (o = setTimeout(h, c)));
                }
                return {
                    send: function (n) {
                        var a = n.reqid,
                            c = n.counterParameters,
                            l = n.path,
                            p = n.tree,
                            d = n.slots,
                            g = n.experiments,
                            m = n.variables,
                            f = n.href,
                            y = n.additionalParameters,
                            C = n.overrideClckUrl,
                            w = r(t),
                            b = w.maxBatchCounters,
                            v = w.maxBatchLength,
                            _ = w.countersBatchTimeoutMs;
                        clearTimeout(o);
                        var O =
                                null == m
                                    ? ''
                                    : 'string' == typeof m
                                      ? m
                                      : (function (t) {
                                            for (var e = [], r = 0, s = Object.keys(t); r < s.length; r++) {
                                                var i = s[r];
                                                if (Object.prototype.hasOwnProperty.call(t, i)) {
                                                    var n = t[i];
                                                    (n || 0 === n) &&
                                                        e.push(
                                                            i +
                                                                '=' +
                                                                (function (t) {
                                                                    try {
                                                                        return encodeURIComponent(t);
                                                                    } catch (e) {
                                                                        if (e instanceof URIError)
                                                                            return encodeURIComponent(
                                                                                (function (t) {
                                                                                    var e = t.toWellFormed;
                                                                                    if ('function' == typeof e) return e.call(t);
                                                                                    for (var r = t.length, s = [], i = 0; i < r; i++) {
                                                                                        var n = t.charCodeAt(i);
                                                                                        if ((63488 & n) != 55296) {
                                                                                            s.push(t.charAt(i));
                                                                                            continue;
                                                                                        }
                                                                                        if (n >= 56320 || i + 1 >= r || (64512 & t.charCodeAt(i + 1)) != 56320) {
                                                                                            s.push('�');
                                                                                            continue;
                                                                                        }
                                                                                        (s.push(t.charAt(i)), i++, s.push(t.charAt(i)));
                                                                                    }
                                                                                    return s.join('');
                                                                                })(t),
                                                                            );
                                                                        throw e;
                                                                    }
                                                                })(String(n)).replace(/\*/g, '%2A'),
                                                        );
                                                }
                                            }
                                            return e.join(',');
                                        })(m),
                            T = [
                                a ? '/reqid=' + a : '',
                                c && c.length > 0 ? '/' + c.join('/') : '',
                                l ? '/path=' + l : '',
                                p ? '/events=' + p : '',
                                d && d.length > 0 ? '/slots=' + d.join(';') : '',
                                g && g.length > 0 ? '/experiments=' + g.join(';') : '',
                                O ? '/vars=' + O : '',
                                '/cts=' + Date.now(),
                                null != y ? y : '',
                                '/*' + (null != f ? f : ''),
                            ].join('');
                        if (T.length > v) {
                            'undefined' != typeof console && console.error && console.error('Counter length ' + T.length + ' is more than allowed ' + v, T);
                            return;
                        }
                        var k = s(t);
                        if (C && C !== k) return void u(C, T);
                        (e.push(T),
                            i > 0 ||
                                ((function (t, r) {
                                    if (e.length >= t) return !0;
                                    for (var s = 0, i = 0; i < e.length; i++) {
                                        var n = e[i];
                                        if ((s += 2 * (i > 0) + n.length) >= r) return !0;
                                    }
                                    return !1;
                                })(b, v)
                                    ? h()
                                    : (o = setTimeout(h, _))));
                    },
                };
            };
        },
        32286: (t, e, r) => {
            'use strict';
            r.d(e, { E: () => n });
            var s = r(9666),
                i = r(42028);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async changeTrack(t, e) {
                    return (
                        await this.httpClient.post(
                            `ugc/tracks/${t.trackId}/change`,
                            this.createHttpOptions({
                                timeoutKey: 'changeTrack',
                                params: t,
                                json: (0, i.F)({ artist: t.artist, title: t.title }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        32566: (t, e, r) => {
            'use strict';
            r.d(e, { _: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getAfterTrack(t, e) {
                    return (
                        await this.httpClient.get(
                            'after-track',
                            this.createHttpOptions({
                                timeoutKey: 'getAfterTrack',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, i.P)({ from: t.from, types: t.types, nextTrackId: t.nextTrackId, prevTrackId: t.prevTrackId }),
                            }),
                        )
                    ).json();
                }
            }
        },
        32813: (t, e, r) => {
            'use strict';
            r.d(e, { Q: () => R });
            class s extends Error {
                constructor(t, e, r) {
                    let s = t.status || 0 === t.status ? t.status : '',
                        i = t.statusText || '',
                        n = `${s} ${i}`.trim();
                    (super(`Request failed with ${n ? `status code ${n}` : 'an unknown error'}`),
                        Object.defineProperty(this, 'response', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'request', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'options', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.name = 'HTTPError'),
                        (this.response = t),
                        (this.request = e),
                        (this.options = r));
                }
            }
            class i extends Error {
                constructor(t) {
                    (super('Request timed out'),
                        Object.defineProperty(this, 'request', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.name = 'TimeoutError'),
                        (this.request = t));
                }
            }
            let n = (t) => null !== t && 'object' == typeof t,
                o = (...t) => {
                    for (let e of t) if ((!n(e) || Array.isArray(e)) && void 0 !== e) throw TypeError('The `options` argument must be an object');
                    return c({}, ...t);
                },
                a = (t = {}, e = {}) => {
                    let r = new globalThis.Headers(t),
                        s = e instanceof globalThis.Headers;
                    for (let [t, i] of new globalThis.Headers(e).entries()) (s && 'undefined' === i) || void 0 === i ? r.delete(t) : r.set(t, i);
                    return r;
                },
                c = (...t) => {
                    let e = {},
                        r = {};
                    for (let s of t)
                        if (Array.isArray(s)) (Array.isArray(e) || (e = []), (e = [...e, ...s]));
                        else if (n(s)) {
                            for (let [t, r] of Object.entries(s)) (n(r) && t in e && (r = c(e[t], r)), (e = { ...e, [t]: r }));
                            n(s.headers) && ((r = a(r, s.headers)), (e.headers = r));
                        }
                    return e;
                },
                l = (() => {
                    let t = !1,
                        e = !1,
                        r = 'function' == typeof globalThis.Request;
                    return (
                        'function' == typeof globalThis.ReadableStream &&
                            r &&
                            (e = new globalThis.Request('https://a.com', {
                                body: new globalThis.ReadableStream(),
                                method: 'POST',
                                get duplex() {
                                    return ((t = !0), 'half');
                                },
                            }).headers.has('Content-Type')),
                        t && !e
                    );
                })(),
                u = 'function' == typeof globalThis.AbortController,
                h = 'function' == typeof globalThis.ReadableStream,
                p = 'function' == typeof globalThis.FormData,
                d = ['get', 'post', 'put', 'patch', 'head', 'delete'],
                g = { json: 'application/json', text: 'text/*', formData: 'multipart/form-data', arrayBuffer: '*/*', blob: '*/*' },
                m = Symbol('stop'),
                f = [413, 429, 503],
                y = {
                    limit: 2,
                    methods: ['get', 'put', 'head', 'delete', 'options', 'trace'],
                    statusCodes: [408, 413, 429, 500, 502, 503, 504],
                    afterStatusCodes: f,
                    maxRetryAfter: 1 / 0,
                    backoffLimit: 1 / 0,
                };
            async function C(t, e, r) {
                return new Promise((s, n) => {
                    let o = setTimeout(() => {
                        (e && e.abort(), n(new i(t)));
                    }, r.timeout);
                    r.fetch(t)
                        .then(s)
                        .catch(n)
                        .then(() => {
                            clearTimeout(o);
                        });
                });
            }
            let w = !!globalThis.DOMException;
            function b(t) {
                if (w) return new DOMException(t?.reason ?? 'The operation was aborted.', 'AbortError');
                let e = Error(t?.reason ?? 'The operation was aborted.');
                return ((e.name = 'AbortError'), e);
            }
            async function v(t, { signal: e }) {
                return new Promise((r, s) => {
                    if (e) {
                        if (e.aborted) return void s(b(e));
                        e.addEventListener('abort', i, { once: !0 });
                    }
                    function i() {
                        (s(b(e)), clearTimeout(n));
                    }
                    let n = setTimeout(() => {
                        (e?.removeEventListener('abort', i), r());
                    }, t);
                });
            }
            class _ {
                static create(t, e) {
                    let r = new _(t, e),
                        i = async () => {
                            if (r._options.timeout > 0x7fffffff) throw RangeError('The `timeout` option cannot be greater than 2147483647');
                            await Promise.resolve();
                            let t = await r._fetch();
                            for (let e of r._options.hooks.afterResponse) {
                                let s = await e(r.request, r._options, r._decorateResponse(t.clone()));
                                s instanceof globalThis.Response && (t = s);
                            }
                            if ((r._decorateResponse(t), !t.ok && r._options.throwHttpErrors)) {
                                let e = new s(t, r.request, r._options);
                                for (let t of r._options.hooks.beforeError) e = await t(e);
                                throw e;
                            }
                            if (r._options.onDownloadProgress) {
                                if ('function' != typeof r._options.onDownloadProgress) throw TypeError('The `onDownloadProgress` option must be a function');
                                if (!h) throw Error('Streams are not supported in your environment. `ReadableStream` is missing.');
                                return r._stream(t.clone(), r._options.onDownloadProgress);
                            }
                            return t;
                        },
                        n = r._options.retry.methods.includes(r.request.method.toLowerCase()) ? r._retry(i) : i();
                    for (let [t, s] of Object.entries(g))
                        n[t] = async () => {
                            r.request.headers.set('accept', r.request.headers.get('accept') || s);
                            let i = (await n).clone();
                            if ('json' === t) {
                                if (204 === i.status || 0 === (await i.clone().arrayBuffer()).byteLength) return '';
                                if (e.parseJson) return e.parseJson(await i.text());
                            }
                            return i[t]();
                        };
                    return n;
                }
                constructor(t, e = {}) {
                    if (
                        (Object.defineProperty(this, 'request', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'abortController', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, '_retryCount', { enumerable: !0, configurable: !0, writable: !0, value: 0 }),
                        Object.defineProperty(this, '_input', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, '_options', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this._input = t),
                        (this._options = {
                            credentials: this._input.credentials || 'same-origin',
                            ...e,
                            headers: a(this._input.headers, e.headers),
                            hooks: c({ beforeRequest: [], beforeRetry: [], beforeError: [], afterResponse: [] }, e.hooks),
                            method: ((t) => (d.includes(t) ? t.toUpperCase() : t))(e.method ?? this._input.method),
                            prefixUrl: String(e.prefixUrl || ''),
                            retry: ((t = {}) => {
                                if ('number' == typeof t) return { ...y, limit: t };
                                if (t.methods && !Array.isArray(t.methods)) throw Error('retry.methods must be an array');
                                if (t.statusCodes && !Array.isArray(t.statusCodes)) throw Error('retry.statusCodes must be an array');
                                return { ...y, ...t, afterStatusCodes: f };
                            })(e.retry),
                            throwHttpErrors: !1 !== e.throwHttpErrors,
                            timeout: void 0 === e.timeout ? 1e4 : e.timeout,
                            fetch: e.fetch ?? globalThis.fetch.bind(globalThis),
                        }),
                        'string' != typeof this._input && !(this._input instanceof URL || this._input instanceof globalThis.Request))
                    )
                        throw TypeError('`input` must be a string, URL, or Request');
                    if (this._options.prefixUrl && 'string' == typeof this._input) {
                        if (this._input.startsWith('/')) throw Error('`input` must not begin with a slash when using `prefixUrl`');
                        (this._options.prefixUrl.endsWith('/') || (this._options.prefixUrl += '/'), (this._input = this._options.prefixUrl + this._input));
                    }
                    if (u) {
                        if (((this.abortController = new globalThis.AbortController()), this._options.signal)) {
                            let t = this._options.signal;
                            this._options.signal.addEventListener('abort', () => {
                                this.abortController.abort(t.reason);
                            });
                        }
                        this._options.signal = this.abortController.signal;
                    }
                    if ((l && (this._options.duplex = 'half'), (this.request = new globalThis.Request(this._input, this._options)), this._options.searchParams)) {
                        let t =
                                'string' == typeof this._options.searchParams
                                    ? this._options.searchParams.replace(/^\?/, '')
                                    : new URLSearchParams(this._options.searchParams).toString(),
                            e = this.request.url.replace(/(?:\?.*?)?(?=#|$)/, '?' + t);
                        (((p && this._options.body instanceof globalThis.FormData) || this._options.body instanceof URLSearchParams) &&
                            !(this._options.headers && this._options.headers['content-type']) &&
                            this.request.headers.delete('content-type'),
                            (this.request = new globalThis.Request(new globalThis.Request(e, { ...this.request }), this._options)));
                    }
                    void 0 !== this._options.json &&
                        ((this._options.body = JSON.stringify(this._options.json)),
                        this.request.headers.set('content-type', this._options.headers.get('content-type') ?? 'application/json'),
                        (this.request = new globalThis.Request(this.request, { body: this._options.body })));
                }
                _calculateRetryDelay(t) {
                    if ((this._retryCount++, this._retryCount < this._options.retry.limit && !(t instanceof i))) {
                        if (t instanceof s) {
                            if (!this._options.retry.statusCodes.includes(t.response.status)) return 0;
                            let e = t.response.headers.get('Retry-After');
                            if (e && this._options.retry.afterStatusCodes.includes(t.response.status)) {
                                let t = Number(e);
                                return (Number.isNaN(t) ? (t = Date.parse(e) - Date.now()) : (t *= 1e3),
                                void 0 !== this._options.retry.maxRetryAfter && t > this._options.retry.maxRetryAfter)
                                    ? 0
                                    : t;
                            }
                            if (413 === t.response.status) return 0;
                        }
                        return Math.min(this._options.retry.backoffLimit, 0.3 * 2 ** (this._retryCount - 1) * 1e3);
                    }
                    return 0;
                }
                _decorateResponse(t) {
                    return (this._options.parseJson && (t.json = async () => this._options.parseJson(await t.text())), t);
                }
                async _retry(t) {
                    try {
                        return await t();
                    } catch (r) {
                        let e = Math.min(this._calculateRetryDelay(r), 0x7fffffff);
                        if (0 !== e && this._retryCount > 0) {
                            for (let t of (await v(e, { signal: this._options.signal }), this._options.hooks.beforeRetry))
                                if ((await t({ request: this.request, options: this._options, error: r, retryCount: this._retryCount })) === m) return;
                            return this._retry(t);
                        }
                        throw r;
                    }
                }
                async _fetch() {
                    for (let t of this._options.hooks.beforeRequest) {
                        let e = await t(this.request, this._options);
                        if (e instanceof Request) {
                            this.request = e;
                            break;
                        }
                        if (e instanceof Response) return e;
                    }
                    return !1 === this._options.timeout ? this._options.fetch(this.request.clone()) : C(this.request.clone(), this.abortController, this._options);
                }
                _stream(t, e) {
                    let r = Number(t.headers.get('content-length')) || 0,
                        s = 0;
                    return 204 === t.status
                        ? (e && e({ percent: 1, totalBytes: r, transferredBytes: s }, new Uint8Array()),
                          new globalThis.Response(null, { status: t.status, statusText: t.statusText, headers: t.headers }))
                        : new globalThis.Response(
                              new globalThis.ReadableStream({
                                  async start(i) {
                                      let n = t.body.getReader();
                                      async function o() {
                                          let { done: t, value: a } = await n.read();
                                          if (t) return void i.close();
                                          (e && ((s += a.byteLength), e({ percent: 0 === r ? 0 : s / r, transferredBytes: s, totalBytes: r }, a)),
                                              i.enqueue(a),
                                              await o());
                                      }
                                      (e && e({ percent: 0, transferredBytes: 0, totalBytes: r }, new Uint8Array()), await o());
                                  },
                              }),
                              { status: t.status, statusText: t.statusText, headers: t.headers },
                          );
                }
            }
            let O = (t) => {
                    let e = (e, r) => _.create(e, o(t, r));
                    for (let r of d) e[r] = (e, s) => _.create(e, o(t, s, { method: r }));
                    return ((e.create = (t) => O(o(t))), (e.extend = (e) => O(o(t, e))), (e.stop = m), e);
                },
                T = O();
            var k = r(46606),
                E = r(91136),
                A = r(19840);
            let x = { retryLimit: 0, retryDelay: 0 };
            var S = r(20969);
            let P = async ({ options: t, error: e, retryAttempt: r, clientRetryConfig: s }) => {
                    if (e?.response?.headers?.get('Retry-After')) return;
                    let i = (({ retryAttempt: t, error: e, retryAfter: r, retryPolicyConfig: s }) => {
                        if (!s) return x;
                        if (r) return s.totalRequestsLimit > t ? { retryLimit: s.totalRequestsLimit, retryDelay: r } : x;
                        if (s.statusCodes[e]) {
                            let r = s.statusCodes[e];
                            if (r?.attempts?.length && r.attempts.length >= t) return { retryLimit: r.attempts.length + 1, retryDelay: r.attempts[t - 1] || 1 };
                        }
                        return x;
                    })({
                        error: ((t) => (t?.code === 'ETIMEDOUT' ? 'TIMEOUT' : (t.response && (t.response.status || t.response.statusCode)) || 'NON_HTTP_ERROR'))(e),
                        retryAttempt: r,
                        retryPolicyConfig: s?.config,
                    });
                    ((t.retry.limit = i.retryLimit), await (0, S.c)(i.retryDelay));
                },
                I = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'get', 'post', 'put', 'patch', 'delete', 'head'];
            class R {
                client;
                afterTimeoutHooks = [];
                requestDoneHooks = [];
                constructor(t = {}) {
                    ((this.client = T.create(this.optionsConverter(t))),
                        (this.afterTimeoutHooks = t.hooks?.afterTimeout ?? []),
                        (this.requestDoneHooks = t.hooks?.onRequestDone ?? []));
                }
                async get(t, e = {}) {
                    return this.request(t, { ...e, method: 'GET' });
                }
                async post(t, e = {}) {
                    return this.request(t, { ...e, method: 'POST' });
                }
                async put(t, e = {}) {
                    return this.request(t, { ...e, method: 'PUT' });
                }
                async patch(t, e = {}) {
                    return this.request(t, { ...e, method: 'PATCH' });
                }
                async delete(t, e = {}) {
                    return this.request(t, { ...e, method: 'DELETE' });
                }
                async head(t, e = {}) {
                    return this.request(t, { ...e, method: 'HEAD' });
                }
                async request(t, e) {
                    let r, n;
                    try {
                        let s = Date.now(),
                            i = await this.client(t, this.optionsConverter(e)),
                            n = Date.now() - s;
                        return (r = this.responseConverter(i, e, { start: s, response: n }));
                    } catch (t) {
                        if (t instanceof s) throw (n = this.errorConverter(t));
                        if (t instanceof i)
                            throw (
                                this.afterTimeoutHooks.forEach((e) => {
                                    e(this.errorConverter(t));
                                }),
                                (n = this.errorConverter(t))
                            );
                        throw ((n = t), t);
                    } finally {
                        this.requestDoneHooks.forEach((s) => {
                            s({ url: t, options: e, response: r, error: n });
                        });
                    }
                }
                optionsConverter(t) {
                    let {
                            prefixUrl: e,
                            method: r,
                            searchParams: s,
                            headers: i,
                            json: n,
                            hooks: o,
                            retry: a,
                            timeout: c,
                            body: l,
                            credentials: u,
                            signal: h,
                            excludeHeaders: p,
                        } = t,
                        d = {};
                    if (
                        (void 0 !== u && (d.credentials = u),
                        void 0 !== e && (d.prefixUrl = e),
                        void 0 !== r && (d.method = r),
                        void 0 !== i && (d.headers = { ...i, 'user-agent': i['user-agent'] ?? i['User-Agent'] }),
                        void 0 !== s && (d.searchParams = s),
                        void 0 !== n && (d.json = n),
                        'number' == typeof c && (d.timeout = c),
                        void 0 !== l && (d.body = l),
                        void 0 !== h && (d.signal = h),
                        a?.config &&
                            ((d.retry = {
                                limit: a.config.totalRequestsLimit,
                                backoffLimit: 1,
                                statusCodes: Object.keys(a.config.statusCodes)
                                    .filter((t) => !isNaN(Number(t)))
                                    .map((t) => parseInt(t, 10)),
                                methods: I,
                            }),
                            (d.hooks = d.hooks || {}),
                            (d.hooks.beforeRetry = d.hooks.beforeRetry || []),
                            d.hooks.beforeRetry.push(async (t) => {
                                await P({ request: t.request, options: t.options, error: t.error, retryAttempt: t.retryCount, clientRetryConfig: a });
                            })),
                        o)
                    ) {
                        let t,
                            { beforeRequest: e, beforeRetry: r, beforeError: s, afterResponse: i } = o;
                        (void 0 === d.hooks && (d.hooks = {}),
                            Array.isArray(e) &&
                                (d.hooks.beforeRequest = e.map((e) => async (r, s) => {
                                    t = Date.now();
                                    let i = { ...this.normalizeOptions(r, s), headers: r.headers };
                                    await e(i);
                                })),
                            Array.isArray(r) &&
                                ((d.hooks.beforeRetry = d.hooks.beforeRetry || []),
                                (d.hooks.beforeRetry = d.hooks.beforeRetry.concat(
                                    r.map((t) => async ({ request: e, options: r, error: s, retryCount: i }) => {
                                        await t(this.errorConverter(s, e, r), i);
                                    }),
                                ))),
                            Array.isArray(s) && (d.hooks.beforeError = s.map((t) => async (e) => (await t(this.errorConverter(e)), e))),
                            Array.isArray(i) &&
                                (d.hooks.afterResponse = i.map((e) => async (r, s, i) => {
                                    let n = this.normalizeOptions(r, s),
                                        o = Date.now();
                                    return (await e(this.responseConverter(i, n, { start: t, response: o })), i);
                                })));
                    }
                    return (
                        void 0 !== p &&
                            (void 0 === d.hooks && (d.hooks = {}),
                            void 0 === d.hooks.beforeRequest && (d.hooks.beforeRequest = []),
                            d.hooks.beforeRequest.push((t) => {
                                if (p) for (let e of p) t.headers.has(e) && t.headers.delete(e);
                            })),
                        d
                    );
                }
                responseConverter(t, e, r) {
                    return {
                        headers: Object.fromEntries(t.headers.entries()),
                        statusCode: t.status,
                        statusMessage: t.statusText,
                        url: t.url,
                        json: t.json.bind(t),
                        text: t.text.bind(t),
                        arrayBuffer: t.arrayBuffer.bind(t),
                        timings: r,
                        clone: () => this.responseConverter(t.clone(), e, r),
                        request: { prefixUrl: e.prefixUrl, headers: e.headers, searchParams: e.searchParams, method: e.method },
                    };
                }
                normalizeOptions(t, e) {
                    let r = new URL(t.url);
                    return {
                        headers: this.normalizeHeaders(e.headers),
                        searchParams: new URLSearchParams(r.search),
                        json: t.json,
                        url: t.url,
                        method: this.convertMethod(e.method),
                        timeout: void 0,
                    };
                }
                normalizeHeaders(t) {
                    return void 0 === t ? {} : t instanceof Headers ? Object.fromEntries(t.entries()) : Array.isArray(t) ? Object.fromEntries(t) : t;
                }
                errorConverter(t, e, r) {
                    if (t instanceof s || t instanceof i) return new A.G(t.message, { statusCode: t instanceof i ? k.X.REQUEST_TIMEOUT : t.response.status, cause: t });
                    let n = null;
                    return (
                        e && r && (n = { headers: r?.headers, originalRequestHeaders: e.headers, url: e?.url, method: e?.method }),
                        new E.m(t.message, { cause: { error: t, request: n } })
                    );
                }
                convertMethod(t) {
                    return void 0 !== t && I.includes(t) ? t.toUpperCase() : 'GET';
                }
                convertMethods(t) {
                    let e = new Set();
                    return (
                        t.forEach((t) => {
                            I.includes(t) && e.add(t.toUpperCase());
                        }),
                        [...e]
                    );
                }
            }
        },
        33484: (t, e, r) => {
            'use strict';
            r.d(e, { H: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getMetatags(t, e) {
                    return (
                        await this.httpClient.get(
                            'landing3/metatags',
                            this.createHttpOptions({ timeoutKey: 'getMetatags', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getChart(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                'landing3/chart',
                                this.createHttpOptions({ timeoutKey: 'getChart', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept landing3.getChart for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('landing3', 'getChart', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept landing3.getChart for addons
                }
            }
        },
        33968: (t, e, r) => {
            'use strict';
            r.d(e, { l: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getPins(t, e) {
                    return (
                        await this.httpClient.get('pins', this.createHttpOptions({ timeoutKey: 'getPins', params: t, signal: e?.signal, cacheControl: e?.cacheControl }))
                    ).json();
                }
            }
        },
        34378: (t, e, r) => {
            'use strict';
            r.d(e, { z: () => n });
            var s = r(91426),
                i = r(9666);
            class n extends i.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async saveAds(t, e) {
                    return (
                        await this.httpClient.post(
                            'ads/save-ads',
                            this.createHttpOptions({
                                timeoutKey: 'saveAds',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ from: t.from, trackId: t.trackId, type: t.type }),
                            }),
                        )
                    ).json();
                }
            }
        },
        34405: (t, e, r) => {
            'use strict';
            r.d(e, { Z: () => a });
            let s = (t) => ({ sessionId: t.radioSessionId, seeds: t.seeds, feedbacks: t.feedbacks });
            var i = r(91426),
                n = r(42028),
                o = r(9666);
            class a extends o.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                createSessionRequestHeaders(t) {
                    let e = this.createRequestHeaders({ params: t });
                    return (
                        void 0 !== t.contentType && (e['X-Yandex-Music-Content-Type'] = t.contentType),
                        t.aiContentReductionEnabled && (e['X-Yandex-Music-AI-Content-Rate'] = 'reduced'),
                        e
                    );
                }
                async getStationInfo(t, e) {
                    return (
                        await this.httpClient.get(
                            `rotor/station/${t.stationId}/info`,
                            this.createHttpOptions({ timeoutKey: 'getStationInfo', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async sessionNew(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let r = t.sessions?.map(s),
                            i = (0, n.F)({
                                seeds: t.seeds,
                                queue: t.queue,
                                includeTracksInResponse: t.includeTracksInResponse,
                                trackToStartFrom: t.trackToStartFrom,
                                clientRemoteType: t.clientRemoteType,
                                incognito: t.incognito,
                                child: t.child,
                                allowExplicit: t.allowExplicit,
                                aliceExperiments: t.aliceExperiments,
                                djData: t.djData,
                                useIchwill: t.useIchwill,
                                includeWaveModel: t.includeWaveModel,
                                interactive: t.interactive,
                                sessions: r,
                            });
                        return (
                            await this.httpClient.post(
                                'rotor/session/new',
                                this.createHttpOptions({
                                    timeoutKey: 'sessionNew',
                                    params: t,
                                    headers: this.createSessionRequestHeaders(t),
                                    json: i,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept rotor.sessionNew for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionNew', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept rotor.sessionNew for addons
                }
                async sessionClone(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let r = t.sessions?.map(s),
                            i = (0, n.F)({
                                queue: t.queue,
                                includeTracksInResponse: t.includeTracksInResponse,
                                trackToStartFrom: t.trackToStartFrom,
                                clientRemoteType: t.clientRemoteType,
                                incognito: t.incognito,
                                child: t.child,
                                allowExplicit: t.allowExplicit,
                                aliceExperiments: t.aliceExperiments,
                                djData: t.djData,
                                useIchwill: t.useIchwill,
                                includeWaveModel: t.includeWaveModel,
                                interactive: t.interactive,
                                sessions: r,
                            });
                        return (
                            await this.httpClient.post(
                                `rotor/session/${t.radioSessionId}/clone`,
                                this.createHttpOptions({
                                    timeoutKey: 'sessionClone',
                                    params: t,
                                    headers: this.createSessionRequestHeaders(t),
                                    json: i,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept rotor.sessionClone for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionClone', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept rotor.sessionClone for addons
                }
                async sessionTracks(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let r = (0, n.F)({
                            queue: t.queue,
                            aliceExperiments: t.aliceExperiments,
                            djData: t.djData,
                            useIchwill: t.useIchwill,
                            feedbacks: t.feedbacks,
                            sessions: t.sessions?.length ? t.sessions.map(s) : void 0,
                        });
                        return (
                            await this.httpClient.post(
                                `rotor/session/${t.radioSessionId}/tracks`,
                                this.createHttpOptions({
                                    timeoutKey: 'sessionTracks',
                                    params: t,
                                    headers: this.createSessionRequestHeaders(t),
                                    json: r,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept rotor.sessionTracks for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionTracks', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept rotor.sessionTracks for addons
                }
                async sessionFeedback(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let r = (0, n.F)({ event: t.feedback.event, batchId: t.feedback.batchId, from: t.feedback.from });
                        return (
                            await this.httpClient.post(
                                `rotor/session/${t.radioSessionId}/feedback/`,
                                this.createHttpOptions({ timeoutKey: 'sessionFeedback', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept rotor.sessionFeedback for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionFeedback', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept rotor.sessionFeedback for addons
                }
                async sessionFeedbacks(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let r = { feedbacks: t.feedbacks.map(({ event: t, batchId: e, from: r }) => (0, n.F)({ event: t, batchId: e, from: r })) };
                        return (
                            await this.httpClient.post(
                                `rotor/session/${t.radioSessionId}/feedbacks/`,
                                this.createHttpOptions({ timeoutKey: 'sessionFeedbacks', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept rotor.sessionFeedbacks for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionFeedbacks', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept rotor.sessionFeedbacks for addons
                }
                async sessionsFeedbacks(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let r = t.sessions.map(s);
                        return (
                            await this.httpClient.post(
                                'rotor/sessions/feedbacks/',
                                this.createHttpOptions({
                                    timeoutKey: 'sessionsFeedbacks',
                                    params: t,
                                    json: { sessions: r },
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept rotor.sessionsFeedbacks for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'sessionsFeedbacks', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept rotor.sessionsFeedbacks for addons
                }
                async waveLast(t, e) {
                    return (
                        await this.httpClient.get(
                            'rotor/wave/last',
                            this.createHttpOptions({ timeoutKey: 'waveLast', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async waveSettings(t, e) {
                    return (
                        await this.httpClient.get(
                            'rotor/wave/settings',
                            this.createHttpOptions({
                                timeoutKey: 'waveSettings',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, i.P)({ seeds: t?.seeds }),
                            }),
                        )
                    ).json();
                }
                async waveLastReset(t, e) {
                    return (
                        await this.httpClient.post(
                            'rotor/wave/last/reset',
                            this.createHttpOptions({ timeoutKey: 'waveLastReset', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getGenerativeInfo(t, e) {
                    return (
                        await this.httpClient.get(
                            `rotor/station/${t.stationId}/stream`,
                            this.createHttpOptions({ timeoutKey: 'getGenerativeInfo', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async stationFeedback(t, e) {
                    return (
                        await this.httpClient.post(
                            `rotor/station/${t.stationId}/feedback`,
                            this.createHttpOptions({
                                timeoutKey: 'stationFeedback',
                                params: t,
                                json: (0, n.F)({ type: t.type, timestamp: t.timestamp }),
                                searchParams: (0, i.P)({ streamId: t.streamId }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async combinedLanding(t, e) {
                    return (
                        await this.httpClient.post(
                            'rotor/combined/session/landing',
                            this.createHttpOptions({
                                timeoutKey: 'combinedLanding',
                                params: t,
                                json: (0, n.F)({ supportedTypes: t.supportedTypes, child: t.child, allowExplicit: t.allowExplicit }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async combinedSessionNew(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.post(
                                'rotor/combined/session/new',
                                this.createHttpOptions({
                                    timeoutKey: 'combinedSessionNew',
                                    params: t,
                                    json: (0, n.F)({ supportedTypes: t.supportedTypes, child: t.child, allowExplicit: t.allowExplicit, queue: t.queue }),
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept rotor.combinedSessionNew for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'combinedSessionNew', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept rotor.combinedSessionNew for addons
                }
                async combinedSessionNext(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.post(
                                `rotor/combined/session/${t.sessionid}/next`,
                                this.createHttpOptions({
                                    timeoutKey: 'combinedSessionNext',
                                    params: t,
                                    json: (0, n.F)({ queue: t.queue }),
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept rotor.combinedSessionNext for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('rotor', 'combinedSessionNext', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept rotor.combinedSessionNext for addons
                }
                async stationsDashboard(t, e) {
                    return (
                        await this.httpClient.get(
                            'rotor/stations/dashboard',
                            this.createHttpOptions({
                                timeoutKey: 'stationsDashboard',
                                params: t,
                                searchParams: (0, i.P)({ limit: t.limit }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        34817: (t, e, r) => {
            'use strict';
            r.d(e, { B: () => s });
            let s = (t, e, r) => {
                for (let s of r) {
                    let r = t.searchParams.get(s);
                    null !== r && e.searchParams.set(s, r);
                }
            };
        },
        34946: (t, e, r) => {
            'use strict';
            r.d(e, { _: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getAvailabilityTracks(t, e) {
                    return (
                        await this.httpClient.post(
                            'availability/tracks',
                            this.createHttpOptions({
                                timeoutKey: 'getAvailabilityTracks',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, i.P)({ trackIds: t.trackIds }),
                            }),
                        )
                    ).json();
                }
            }
        },
        36050: (t, e, r) => {
            'use strict';
            r.d(e, { p: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getPlaylistIds(t, e) {
                    return (
                        await this.httpClient.get(
                            `tags/${t.id}/playlist-ids`,
                            this.createHttpOptions({ timeoutKey: 'getPlaylistIds', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        36674: (t, e, r) => {
            'use strict';
            r.d(e, { i: () => s });
            let s = ({ resource: t, scopeMetrics: e }) => {
                let r = e.flatMap(({ metrics: t }) =>
                        t.flatMap(({ descriptor: t, dataPoints: e }) =>
                            e.map(({ attributes: e, value: r }) => ({
                                name: t.name,
                                labels: Object.entries(e)
                                    .map((t) => t.join('='))
                                    .join(', '),
                                value: r,
                            })),
                        ),
                    ),
                    s = r.map(({ name: t, labels: e, value: r }) => {
                        let s = { Метрика: t, Метки: e };
                        return 'number' == typeof r ? { ...s, Значение: r } : { ...s, Замеров: r.count, Сумма: r.sum, Минимум: r.min, Максимум: r.max };
                    }),
                    i = t.attributes['service.name'],
                    n = 'string' == typeof i ? `${i}_metrics` : 'tech_metrics',
                    o = JSON.stringify({ type: n, resource: t.attributes, scopeMetrics: e });
                for (let { name: t, labels: e, value: o } of (console.group(`${'player' === i ? 'Метрики плеера' : 'Технические метрики'} [${n}]`),
                console.table(s, ['Метрика', 'Значение', 'Замеров', 'Сумма', 'Минимум', 'Максимум', 'Метки']),
                r)) {
                    if ('number' == typeof o || !('buckets' in o)) continue;
                    let { boundaries: r, counts: s } = o.buckets;
                    (console.groupCollapsed('Бакеты', t, e),
                        console.table(
                            s.flatMap((t, e) => {
                                if (0 === t) return [];
                                let s = r[e - 1]?.toFixed(2) ?? '−∞',
                                    i = r[e]?.toFixed(2) ?? '+∞',
                                    n = e === r.length ? ')' : ']';
                                return [{ Бакет: e + 1, Интервал: `(${s}, ${i}${n}`, 'Замеров в бакете': t }];
                            }),
                        ),
                        console.groupEnd());
                }
                (console.groupCollapsed('Данные пакета'), console.info(o), console.groupEnd(), console.groupEnd());
            };
        },
        39160: (t, e, r) => {
            'use strict';
            r.d(e, { mS: () => l, $G: () => c, kv: () => u });
            var s = 'object' == typeof globalThis ? globalThis : 'object' == typeof self ? self : 'object' == typeof window ? window : 'object' == typeof r.g ? r.g : {},
                i = '1.9.0',
                n = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/,
                o = (function (t) {
                    var e = new Set([t]),
                        r = new Set(),
                        s = t.match(n);
                    if (!s)
                        return function () {
                            return !1;
                        };
                    var i = { major: +s[1], minor: +s[2], patch: +s[3], prerelease: s[4] };
                    if (null != i.prerelease)
                        return function (e) {
                            return e === t;
                        };
                    function o(t) {
                        return (r.add(t), !1);
                    }
                    return function (t) {
                        if (e.has(t)) return !0;
                        if (r.has(t)) return !1;
                        var s = t.match(n);
                        if (!s) return o(t);
                        var a = { major: +s[1], minor: +s[2], patch: +s[3], prerelease: s[4] };
                        if (null != a.prerelease || i.major !== a.major) return o(t);
                        if (0 === i.major) return i.minor === a.minor && i.patch <= a.patch ? (e.add(t), !0) : o(t);
                        return i.minor <= a.minor ? (e.add(t), !0) : o(t);
                    };
                })(i),
                a = Symbol.for('opentelemetry.js.api.' + i.split('.')[0]);
            function c(t, e, r, n) {
                void 0 === n && (n = !1);
                var o,
                    c = (s[a] = null != (o = s[a]) ? o : { version: i });
                if (!n && c[t]) {
                    var l = Error('@opentelemetry/api: Attempted duplicate registration of API: ' + t);
                    return (r.error(l.stack || l.message), !1);
                }
                if (c.version !== i) {
                    var l = Error('@opentelemetry/api: Registration of version v' + c.version + ' for ' + t + ' does not match previously registered API v' + i);
                    return (r.error(l.stack || l.message), !1);
                }
                return ((c[t] = e), r.debug('@opentelemetry/api: Registered a global for ' + t + ' v' + i + '.'), !0);
            }
            function l(t) {
                var e,
                    r,
                    i = null == (e = s[a]) ? void 0 : e.version;
                if (i && o(i)) return null == (r = s[a]) ? void 0 : r[t];
            }
            function u(t, e) {
                e.debug('@opentelemetry/api: Unregistering a global for ' + t + ' v' + i + '.');
                var r = s[a];
                r && delete r[t];
            }
        },
        41750: (t, e, r) => {
            'use strict';
            r.d(e, { b: () => n });
            var s = r(91426),
                i = r(9666);
            class n extends i.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getArtistTracks(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                `artists/${t.artistId}/tracks`,
                                this.createHttpOptions({
                                    timeoutKey: 'getArtistTracks',
                                    params: t,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                    searchParams: (0, s.P)({ 'sort-by': t.sort?.sortBy, 'sort-order': t.sort?.sortOrder, page: t.page, pageSize: t.pageSize }),
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept artists.getArtistTracks for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getArtistTracks', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept artists.getArtistTracks for addons
                }
                async getArtistTrackIds(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                `artists/${t.artistId}/track-ids`,
                                this.createHttpOptions({
                                    timeoutKey: 'getArtistTrackIds',
                                    params: t,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                    searchParams: (0, s.P)({ page: t.page, pageSize: t.pageSize }),
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept artists.getArtistTrackIds for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getArtistTrackIds', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept artists.getArtistTrackIds for addons
                }
                async getSafeDirectAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/safe-direct-albums`,
                            this.createHttpOptions({
                                timeoutKey: 'getSafeDirectAlbums',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ 'sort-by': t.sort?.sortBy, 'sort-order': t.sort?.sortOrder, limit: t.limit }),
                            }),
                        )
                    ).json();
                }
                // for PulseSync: BEGIN let the active page resolver publish requested artist details
                async getBriefInfo(t, e, pulseSyncPublish = !0) {
                    // for PulseSync: END let the active page resolver publish requested artist details
                    // for PulseSync: BEGIN intercept artists.getBriefInfo and publish artist metadata
                    // for PulseSync: BEGIN wrap the upstream entity request for addon interception and publication
                    const pulseSyncOriginal = async (t, e) => {
                        let pulseSyncEntity = await (
                            await this.httpClient.get(
                                `artists/${t.artistId}/brief-info`,
                                this.createHttpOptions({
                                    timeoutKey: 'getBriefInfo',
                                    params: t,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                    searchParams: (0, s.P)({
                                        popularTracksCount: t.popularTracksCount,
                                        useClipDataFormat: t.useClipDataFormat,
                                        discographyBlockEnabled: t.discographyBlockEnabled,
                                        fetchPlaylistLikesCounts: t.fetchPlaylistLikesCounts,
                                    }),
                                }),
                            )
                        ).json();
                        return pulseSyncEntity;
                    };
                    // for PulseSync: END wrap the upstream entity request for addon interception and publication
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getBriefInfo', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    if (pulseSyncPublish && !window.pulsesyncApi?.isInternalResourceCall?.(e)) window.pulsesyncApi?.publishPageEntity?.('artist', pulseSyncResponse, void 0, !0);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept artists.getBriefInfo and publish artist metadata
                }
                async getAboutArtist(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/about-artist`,
                            this.createHttpOptions({ timeoutKey: 'getAboutArtist', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getSimilarArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/similar`,
                            this.createHttpOptions({ timeoutKey: 'getSimilarArtists', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getDiscographyAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/discography-albums`,
                            this.createHttpOptions({
                                timeoutKey: 'getDiscographyAlbums',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ page: t.page, pageSize: t.pageSize, 'sort-by': t.sort?.sortBy, 'sort-order': t.sort?.sortOrder }),
                            }),
                        )
                    ).json();
                }
                async getDirectAlbums(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                `artists/${t.artistId}/direct-albums`,
                                this.createHttpOptions({
                                    timeoutKey: 'getDirectAlbums',
                                    params: t,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                    searchParams: (0, s.P)({ page: t.page, pageSize: t.pageSize, 'sort-by': t.sort?.sortBy, 'sort-order': t.sort?.sortOrder }),
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept artists.getDirectAlbums for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getDirectAlbums', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept artists.getDirectAlbums for addons
                }
                async getAlsoAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/also-albums`,
                            this.createHttpOptions({
                                timeoutKey: 'getAlsoAlbums',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ page: t.page, pageSize: t.pageSize, 'sort-by': t.sort?.sortBy, 'sort-order': t.sort?.sortOrder }),
                            }),
                        )
                    ).json();
                }
                async getConcerts(t, e) {
                    let r = await this.httpClient.get(
                        `artists/${t.artistId}/concerts`,
                        this.createHttpOptions({
                            timeoutKey: 'getConcerts',
                            params: { ...t, common: { ...t, withoutInvocationInfo: !1 } },
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                            searchParams: (0, s.P)({ locations: t.locations }),
                        }),
                    );
                    return (await r.json()).result;
                }
                async getFamiliarYouInfo(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/familiar-you/info`,
                            this.createHttpOptions({
                                timeoutKey: 'getFamiliarYouInfo',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ withWaveInfo: t.withWaveInfo, withCollectionInfo: t.withCollectionInfo }),
                            }),
                        )
                    ).json();
                }
                async getFamiliarYou(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                `artists/${t.artistId}/familiar-you`,
                                this.createHttpOptions({
                                    timeoutKey: 'getFamiliarYou',
                                    params: t,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                    searchParams: (0, s.P)({
                                        waveTracksLimit: t.waveTracksLimit,
                                        collectionTracksLimit: t.collectionTracksLimit,
                                        collectionAlbumsLimit: t.collectionAlbumsLimit,
                                        withIds: t.withIds,
                                    }),
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept artists.getFamiliarYou for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getFamiliarYou', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept artists.getFamiliarYou for addons
                }
                async getDisclaimer(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/disclaimer`,
                            this.createHttpOptions({ timeoutKey: 'getDisclaimer', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getTrailer(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/trailer`,
                            this.createHttpOptions({ timeoutKey: 'getTrailer', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getInfo(t, e) {
                    // for PulseSync: BEGIN intercept artists.getInfo and publish artist metadata
                    // for PulseSync: BEGIN wrap the upstream entity request for addon interception and publication
                    const pulseSyncOriginal = async (t, e) => {
                        let pulseSyncEntity = await (
                            await this.httpClient.get(
                                `artists/${t.artistId}/info`,
                                this.createHttpOptions({ timeoutKey: 'getInfo', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                            )
                        ).json();
                        return pulseSyncEntity;
                    };
                    // for PulseSync: END wrap the upstream entity request for addon interception and publication
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getInfo', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    if (!window.pulsesyncApi?.isInternalResourceCall?.(e))
                        window.pulsesyncApi?.publishPageEntity?.('artist', pulseSyncResponse, () => this.getBriefInfo(t, e, !1));
                    return pulseSyncResponse;
                    // for PulseSync: END intercept artists.getInfo and publish artist metadata
                }
                async getSkeleton(t, e) {
                    // for PulseSync: BEGIN intercept artists.getSkeleton for addons
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                `artists/${t.artistId}/skeletons/${t.skeletonId}`,
                                this.createHttpOptions({ timeoutKey: 'getSkeleton', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                            )
                        ).json();
                    };
                    return window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('artists', 'getSkeleton', [t, e], pulseSyncOriginal, (method, request, options) =>
                              this[method](request, options),
                          )
                        : await pulseSyncOriginal(t, e);
                    // for PulseSync: END intercept artists.getSkeleton for addons
                }
                async getClips(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/blocks/artist-clips`,
                            this.createHttpOptions({
                                timeoutKey: 'getClips',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getDonation(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/blocks/artist-donation`,
                            this.createHttpOptions({ timeoutKey: 'getDonation', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getArtistLinks(t, e) {
                    return (
                        await this.httpClient.get(
                            `artists/${t.artistId}/artist-links`,
                            this.createHttpOptions({ timeoutKey: 'getArtistLinks', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        42028: (t, e, r) => {
            'use strict';
            function s(t) {
                let e = {};
                return (
                    Object.getOwnPropertyNames(t)
                        .filter((e) => void 0 !== t[e] && null !== t[e])
                        .forEach((r) => {
                            e[r] = t[r];
                        }),
                    e
                );
            }
            r.d(e, { F: () => s });
        },
        42195: (t, e, r) => {
            'use strict';
            function s(t) {
                let e = Object.keys(t);
                return 0 === e.length ? '' : JSON.stringify((e = e.sort()).map((e) => [e, t[e]]));
            }
            function i(t) {
                return `${t.name}:${t.version ?? ''}:${t.schemaUrl ?? ''}`;
            }
            r.d(e, { Dm: () => c, MU: () => n, Pz: () => l, UY: () => i, eM: () => s, od: () => o, yZ: () => a });
            class n extends Error {
                constructor(t) {
                    (super(t), Object.setPrototypeOf(this, n.prototype));
                }
            }
            function o(t, e) {
                let r;
                return Promise.race([
                    t,
                    new Promise(function (t, s) {
                        r = setTimeout(function () {
                            s(new n('Operation timed out.'));
                        }, e);
                    }),
                ]).then(
                    (t) => (clearTimeout(r), t),
                    (t) => {
                        throw (clearTimeout(r), t);
                    },
                );
            }
            function a(t, e) {
                if (t.size !== e.size) return !1;
                for (let r of t) if (!e.has(r)) return !1;
                return !0;
            }
            function c(t, e) {
                let r = 0,
                    s = t.length - 1,
                    i = t.length;
                for (; s >= r;) {
                    let n = r + Math.trunc((s - r) / 2);
                    t[n] < e ? (r = n + 1) : ((i = n), (s = n - 1));
                }
                return i;
            }
            function l(t, e) {
                return t.toLowerCase() === e.toLowerCase();
            }
        },
        44503: (t, e, r) => {
            'use strict';
            r.d(e, { D: () => i, E: () => F });
            var s,
                i,
                n = r(85853);
            !(function (t) {
                ((t[(t.DROP = 0)] = 'DROP'),
                    (t[(t.SUM = 1)] = 'SUM'),
                    (t[(t.LAST_VALUE = 2)] = 'LAST_VALUE'),
                    (t[(t.HISTOGRAM = 3)] = 'HISTOGRAM'),
                    (t[(t.EXPONENTIAL_HISTOGRAM = 4)] = 'EXPONENTIAL_HISTOGRAM'));
            })(s || (s = {}));
            class o {
                kind = s.DROP;
                createAccumulation() {}
                merge(t, e) {}
                diff(t, e) {}
                toMetricData(t, e, r, s) {}
            }
            var a = r(72337);
            class c {
                startTime;
                monotonic;
                _current;
                reset;
                constructor(t, e, r = 0, s = !1) {
                    ((this.startTime = t), (this.monotonic = e), (this._current = r), (this.reset = s));
                }
                record(t) {
                    (this.monotonic && t < 0) || (this._current += t);
                }
                setStartTime(t) {
                    this.startTime = t;
                }
                toPointValue() {
                    return this._current;
                }
            }
            class l {
                kind = s.SUM;
                monotonic;
                constructor(t) {
                    this.monotonic = t;
                }
                createAccumulation(t) {
                    return new c(t, this.monotonic);
                }
                merge(t, e) {
                    let r = t.toPointValue(),
                        s = e.toPointValue();
                    return e.reset ? new c(e.startTime, this.monotonic, s, e.reset) : new c(t.startTime, this.monotonic, r + s);
                }
                diff(t, e) {
                    let r = t.toPointValue(),
                        s = e.toPointValue();
                    return this.monotonic && r > s ? new c(e.startTime, this.monotonic, s, !0) : new c(e.startTime, this.monotonic, s - r);
                }
                toMetricData(t, e, r, s) {
                    return {
                        descriptor: t,
                        aggregationTemporality: e,
                        dataPointType: a.n.SUM,
                        dataPoints: r.map(([t, e]) => ({ attributes: t, startTime: e.startTime, endTime: s, value: e.toPointValue() })),
                        isMonotonic: this.monotonic,
                    };
                }
            }
            var u = r(88223);
            class h {
                startTime;
                _current;
                sampleTime;
                constructor(t, e = 0, r = [0, 0]) {
                    ((this.startTime = t), (this._current = e), (this.sampleTime = r));
                }
                record(t) {
                    ((this._current = t), (this.sampleTime = (0, u.lg)(Date.now())));
                }
                setStartTime(t) {
                    this.startTime = t;
                }
                toPointValue() {
                    return this._current;
                }
            }
            class p {
                kind = s.LAST_VALUE;
                createAccumulation(t) {
                    return new h(t);
                }
                merge(t, e) {
                    let r = (0, u.w_)(e.sampleTime) >= (0, u.w_)(t.sampleTime) ? e : t;
                    return new h(t.startTime, r.toPointValue(), r.sampleTime);
                }
                diff(t, e) {
                    let r = (0, u.w_)(e.sampleTime) >= (0, u.w_)(t.sampleTime) ? e : t;
                    return new h(e.startTime, r.toPointValue(), r.sampleTime);
                }
                toMetricData(t, e, r, s) {
                    return {
                        descriptor: t,
                        aggregationTemporality: e,
                        dataPointType: a.n.GAUGE,
                        dataPoints: r.map(([t, e]) => ({ attributes: t, startTime: e.startTime, endTime: s, value: e.toPointValue() })),
                    };
                }
            }
            var d = r(42195);
            class g {
                startTime;
                _boundaries;
                _recordMinMax;
                _current;
                constructor(
                    t,
                    e,
                    r = !0,
                    s = (function (t) {
                        let e = t.map(() => 0);
                        return (e.push(0), { buckets: { boundaries: t, counts: e }, sum: 0, count: 0, hasMinMax: !1, min: 1 / 0, max: -1 / 0 });
                    })(e),
                ) {
                    ((this.startTime = t), (this._boundaries = e), (this._recordMinMax = r), (this._current = s));
                }
                record(t) {
                    if (Number.isNaN(t)) return;
                    ((this._current.count += 1),
                        (this._current.sum += t),
                        this._recordMinMax &&
                            ((this._current.min = Math.min(t, this._current.min)), (this._current.max = Math.max(t, this._current.max)), (this._current.hasMinMax = !0)));
                    let e = (0, d.Dm)(this._boundaries, t);
                    this._current.buckets.counts[e] += 1;
                }
                setStartTime(t) {
                    this.startTime = t;
                }
                toPointValue() {
                    return this._current;
                }
            }
            class m {
                kind = s.HISTOGRAM;
                _boundaries;
                _recordMinMax;
                constructor(t, e) {
                    ((this._boundaries = t), (this._recordMinMax = e));
                }
                createAccumulation(t) {
                    return new g(t, this._boundaries, this._recordMinMax);
                }
                merge(t, e) {
                    let r = t.toPointValue(),
                        s = e.toPointValue(),
                        i = r.buckets.counts,
                        n = s.buckets.counts,
                        o = Array(i.length);
                    for (let t = 0; t < i.length; t++) o[t] = i[t] + n[t];
                    let a = 1 / 0,
                        c = -1 / 0;
                    return (
                        this._recordMinMax &&
                            (r.hasMinMax && s.hasMinMax
                                ? ((a = Math.min(r.min, s.min)), (c = Math.max(r.max, s.max)))
                                : r.hasMinMax
                                  ? ((a = r.min), (c = r.max))
                                  : s.hasMinMax && ((a = s.min), (c = s.max))),
                        new g(t.startTime, r.buckets.boundaries, this._recordMinMax, {
                            buckets: { boundaries: r.buckets.boundaries, counts: o },
                            count: r.count + s.count,
                            sum: r.sum + s.sum,
                            hasMinMax: this._recordMinMax && (r.hasMinMax || s.hasMinMax),
                            min: a,
                            max: c,
                        })
                    );
                }
                diff(t, e) {
                    let r = t.toPointValue(),
                        s = e.toPointValue(),
                        i = r.buckets.counts,
                        n = s.buckets.counts,
                        o = Array(i.length);
                    for (let t = 0; t < i.length; t++) o[t] = n[t] - i[t];
                    return new g(e.startTime, r.buckets.boundaries, this._recordMinMax, {
                        buckets: { boundaries: r.buckets.boundaries, counts: o },
                        count: s.count - r.count,
                        sum: s.sum - r.sum,
                        hasMinMax: !1,
                        min: 1 / 0,
                        max: -1 / 0,
                    });
                }
                toMetricData(t, e, r, s) {
                    return {
                        descriptor: t,
                        aggregationTemporality: e,
                        dataPointType: a.n.HISTOGRAM,
                        dataPoints: r.map(([e, r]) => {
                            let i = r.toPointValue(),
                                n =
                                    t.type === a.O.GAUGE ||
                                    t.type === a.O.UP_DOWN_COUNTER ||
                                    t.type === a.O.OBSERVABLE_GAUGE ||
                                    t.type === a.O.OBSERVABLE_UP_DOWN_COUNTER;
                            return {
                                attributes: e,
                                startTime: r.startTime,
                                endTime: s,
                                value: {
                                    min: i.hasMinMax ? i.min : void 0,
                                    max: i.hasMinMax ? i.max : void 0,
                                    sum: n ? void 0 : i.sum,
                                    buckets: i.buckets,
                                    count: i.count,
                                },
                            };
                        }),
                    };
                }
            }
            class f {
                backing;
                indexBase;
                indexStart;
                indexEnd;
                constructor(t = new y(), e = 0, r = 0, s = 0) {
                    ((this.backing = t), (this.indexBase = e), (this.indexStart = r), (this.indexEnd = s));
                }
                get offset() {
                    return this.indexStart;
                }
                get length() {
                    return 0 === this.backing.length || (this.indexEnd === this.indexStart && 0 === this.at(0)) ? 0 : this.indexEnd - this.indexStart + 1;
                }
                counts() {
                    return Array.from({ length: this.length }, (t, e) => this.at(e));
                }
                at(t) {
                    let e = this.indexBase - this.indexStart;
                    return (t < e && (t += this.backing.length), (t -= e), this.backing.countAt(t));
                }
                incrementBucket(t, e) {
                    this.backing.increment(t, e);
                }
                decrementBucket(t, e) {
                    this.backing.decrement(t, e);
                }
                trim() {
                    for (let t = 0; t < this.length; t++)
                        if (0 !== this.at(t)) {
                            this.indexStart += t;
                            break;
                        } else if (t === this.length - 1) {
                            this.indexStart = this.indexEnd = this.indexBase = 0;
                            return;
                        }
                    for (let t = this.length - 1; t >= 0; t--)
                        if (0 !== this.at(t)) {
                            this.indexEnd -= this.length - t - 1;
                            break;
                        }
                    this._rotate();
                }
                downscale(t) {
                    this._rotate();
                    let e = 1 + this.indexEnd - this.indexStart,
                        r = 1 << t,
                        s = 0,
                        i = 0;
                    for (let t = this.indexStart; t <= this.indexEnd;) {
                        let n = t % r;
                        n < 0 && (n += r);
                        for (let o = n; o < r && s < e; o++) (this._relocateBucket(i, s), s++, t++);
                        i++;
                    }
                    ((this.indexStart >>= t), (this.indexEnd >>= t), (this.indexBase = this.indexStart));
                }
                clone() {
                    return new f(this.backing.clone(), this.indexBase, this.indexStart, this.indexEnd);
                }
                _rotate() {
                    let t = this.indexBase - this.indexStart;
                    0 !== t &&
                        (t > 0
                            ? (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, t), this.backing.reverse(t, this.backing.length))
                            : (this.backing.reverse(0, this.backing.length), this.backing.reverse(0, this.backing.length + t)),
                        (this.indexBase = this.indexStart));
                }
                _relocateBucket(t, e) {
                    t !== e && this.incrementBucket(t, this.backing.emptyBucket(e));
                }
            }
            class y {
                _counts;
                constructor(t = [0]) {
                    this._counts = t;
                }
                get length() {
                    return this._counts.length;
                }
                countAt(t) {
                    return this._counts[t];
                }
                growTo(t, e, r) {
                    let s = Array(t).fill(0);
                    (s.splice(r, this._counts.length - e, ...this._counts.slice(e)), s.splice(0, e, ...this._counts.slice(0, e)), (this._counts = s));
                }
                reverse(t, e) {
                    let r = Math.floor((t + e) / 2) - t;
                    for (let s = 0; s < r; s++) {
                        let r = this._counts[t + s];
                        ((this._counts[t + s] = this._counts[e - s - 1]), (this._counts[e - s - 1] = r));
                    }
                }
                emptyBucket(t) {
                    let e = this._counts[t];
                    return ((this._counts[t] = 0), e);
                }
                increment(t, e) {
                    this._counts[t] += e;
                }
                decrement(t, e) {
                    this._counts[t] >= e ? (this._counts[t] -= e) : (this._counts[t] = 0);
                }
                clone() {
                    return new y([...this._counts]);
                }
            }
            function C(t) {
                let e = new DataView(new ArrayBuffer(8));
                return (e.setFloat64(0, t), ((0x7ff00000 & e.getUint32(0)) >> 20) - 1023);
            }
            function w(t) {
                let e = new DataView(new ArrayBuffer(8));
                e.setFloat64(0, t);
                let r = e.getUint32(0);
                return (1048575 & r) * 0x100000000 + e.getUint32(4);
            }
            function b(t, e) {
                return 0 === t || t === 1 / 0 || t === -1 / 0 || Number.isNaN(t) ? t : t * Math.pow(2, e);
            }
            class v extends Error {}
            class _ {
                _shift;
                constructor(t) {
                    this._shift = -t;
                }
                mapToIndex(t) {
                    return t < 22250738585072014e-324 ? this._minNormalLowerBoundaryIndex() : (C(t) + this._rightShift(w(t) - 1, 52)) >> this._shift;
                }
                lowerBoundary(t) {
                    let e = this._minNormalLowerBoundaryIndex();
                    if (t < e) throw new v(`underflow: ${t} is < minimum lower boundary: ${e}`);
                    let r = this._maxNormalLowerBoundaryIndex();
                    if (t > r) throw new v(`overflow: ${t} is > maximum lower boundary: ${r}`);
                    return b(1, t << this._shift);
                }
                get scale() {
                    return 0 === this._shift ? 0 : -this._shift;
                }
                _minNormalLowerBoundaryIndex() {
                    let t = -1022 >> this._shift;
                    return (this._shift < 2 && t--, t);
                }
                _maxNormalLowerBoundaryIndex() {
                    return 1023 >> this._shift;
                }
                _rightShift(t, e) {
                    return Math.floor(t * Math.pow(2, -e));
                }
            }
            class O {
                _scale;
                _scaleFactor;
                _inverseFactor;
                constructor(t) {
                    ((this._scale = t), (this._scaleFactor = b(Math.LOG2E, t)), (this._inverseFactor = b(Math.LN2, -t)));
                }
                mapToIndex(t) {
                    if (t <= 22250738585072014e-324) return this._minNormalLowerBoundaryIndex() - 1;
                    if (0 === w(t)) return (C(t) << this._scale) - 1;
                    let e = Math.floor(Math.log(t) * this._scaleFactor),
                        r = this._maxNormalLowerBoundaryIndex();
                    return e >= r ? r : e;
                }
                lowerBoundary(t) {
                    let e = this._maxNormalLowerBoundaryIndex();
                    if (t >= e) {
                        if (t === e) return 2 * Math.exp((t - (1 << this._scale)) / this._scaleFactor);
                        throw new v(`overflow: ${t} is > maximum lower boundary: ${e}`);
                    }
                    let r = this._minNormalLowerBoundaryIndex();
                    if (t <= r) {
                        if (t === r) return 22250738585072014e-324;
                        if (t === r - 1) return Math.exp((t + (1 << this._scale)) / this._scaleFactor) / 2;
                        throw new v(`overflow: ${t} is < minimum lower boundary: ${r}`);
                    }
                    return Math.exp(t * this._inverseFactor);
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
            let T = Array.from({ length: 31 }, (t, e) => (e > 10 ? new O(e - 10) : new _(e - 10)));
            function k(t) {
                if (t > 20 || t < -10) throw new v(`expected scale >= -10 && <= 20, got: ${t}`);
                return T[t + 10];
            }
            class E {
                static combine(t, e) {
                    return new E(Math.min(t.low, e.low), Math.max(t.high, e.high));
                }
                low;
                high;
                constructor(t, e) {
                    ((this.low = t), (this.high = e));
                }
            }
            class A {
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
                constructor(t, e = 160, r = !0, s = 0, i = 0, o = 0, a = 1 / 0, c = -1 / 0, l = new f(), u = new f(), h = k(20)) {
                    ((this.startTime = t),
                        (this._maxSize = e),
                        (this._recordMinMax = r),
                        (this._sum = s),
                        (this._count = i),
                        (this._zeroCount = o),
                        (this._min = a),
                        (this._max = c),
                        (this._positive = l),
                        (this._negative = u),
                        (this._mapping = h),
                        this._maxSize < 2 &&
                            (n.s.warn(`Exponential Histogram Max Size set to ${this._maxSize}, \
                changing to the minimum size of: 2`),
                            (this._maxSize = 2)));
                }
                record(t) {
                    this.updateByIncrement(t, 1);
                }
                setStartTime(t) {
                    this.startTime = t;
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
                updateByIncrement(t, e) {
                    if (!Number.isNaN(t)) {
                        if ((t > this._max && (this._max = t), t < this._min && (this._min = t), (this._count += e), 0 === t)) {
                            this._zeroCount += e;
                            return;
                        }
                        ((this._sum += t * e), t > 0 ? this._updateBuckets(this._positive, t, e) : this._updateBuckets(this._negative, -t, e));
                    }
                }
                merge(t) {
                    (0 === this._count
                        ? ((this._min = t.min), (this._max = t.max))
                        : 0 !== t.count && (t.min < this.min && (this._min = t.min), t.max > this.max && (this._max = t.max)),
                        (this.startTime = t.startTime),
                        (this._sum += t.sum),
                        (this._count += t.count),
                        (this._zeroCount += t.zeroCount));
                    let e = this._minScale(t);
                    (this._downscale(this.scale - e), this._mergeBuckets(this.positive, t, t.positive, e), this._mergeBuckets(this.negative, t, t.negative, e));
                }
                diff(t) {
                    ((this._min = 1 / 0), (this._max = -1 / 0), (this._sum -= t.sum), (this._count -= t.count), (this._zeroCount -= t.zeroCount));
                    let e = this._minScale(t);
                    (this._downscale(this.scale - e), this._diffBuckets(this.positive, t, t.positive, e), this._diffBuckets(this.negative, t, t.negative, e));
                }
                clone() {
                    return new A(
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
                _updateBuckets(t, e, r) {
                    let s = this._mapping.mapToIndex(e),
                        i = !1,
                        n = 0,
                        o = 0;
                    if (
                        (0 === t.length
                            ? ((t.indexStart = s), (t.indexEnd = t.indexStart), (t.indexBase = t.indexStart))
                            : s < t.indexStart && t.indexEnd - s >= this._maxSize
                              ? ((i = !0), (o = s), (n = t.indexEnd))
                              : s > t.indexEnd && s - t.indexStart >= this._maxSize && ((i = !0), (o = t.indexStart), (n = s)),
                        i)
                    ) {
                        let t = this._changeScale(n, o);
                        (this._downscale(t), (s = this._mapping.mapToIndex(e)));
                    }
                    this._incrementIndexBy(t, s, r);
                }
                _incrementIndexBy(t, e, r) {
                    if (0 === r) return;
                    if ((0 === t.length && (t.indexStart = t.indexEnd = t.indexBase = e), e < t.indexStart)) {
                        let r = t.indexEnd - e;
                        (r >= t.backing.length && this._grow(t, r + 1), (t.indexStart = e));
                    } else if (e > t.indexEnd) {
                        let r = e - t.indexStart;
                        (r >= t.backing.length && this._grow(t, r + 1), (t.indexEnd = e));
                    }
                    let s = e - t.indexBase;
                    (s < 0 && (s += t.backing.length), t.incrementBucket(s, r));
                }
                _grow(t, e) {
                    var r;
                    let s = t.backing.length,
                        i = t.indexBase - t.indexStart,
                        n = ((r = e), r--, (r |= r >> 1), (r |= r >> 2), (r |= r >> 4), (r |= r >> 8), (r |= r >> 16), ++r);
                    n > this._maxSize && (n = this._maxSize);
                    let o = n - i;
                    t.backing.growTo(n, s - i, o);
                }
                _changeScale(t, e) {
                    let r = 0;
                    for (; t - e >= this._maxSize;) ((t >>= 1), (e >>= 1), r++);
                    return r;
                }
                _downscale(t) {
                    if (0 === t) return;
                    if (t < 0) throw Error(`impossible change of scale: ${this.scale}`);
                    let e = this._mapping.scale - t;
                    (this._positive.downscale(t), this._negative.downscale(t), (this._mapping = k(e)));
                }
                _minScale(t) {
                    let e = Math.min(this.scale, t.scale),
                        r = E.combine(this._highLowAtScale(this.positive, this.scale, e), this._highLowAtScale(t.positive, t.scale, e)),
                        s = E.combine(this._highLowAtScale(this.negative, this.scale, e), this._highLowAtScale(t.negative, t.scale, e));
                    return Math.min(e - this._changeScale(r.high, r.low), e - this._changeScale(s.high, s.low));
                }
                _highLowAtScale(t, e, r) {
                    if (0 === t.length) return new E(0, -1);
                    let s = e - r;
                    return new E(t.indexStart >> s, t.indexEnd >> s);
                }
                _mergeBuckets(t, e, r, s) {
                    let i = r.offset,
                        n = e.scale - s;
                    for (let e = 0; e < r.length; e++) this._incrementIndexBy(t, (i + e) >> n, r.at(e));
                }
                _diffBuckets(t, e, r, s) {
                    let i = r.offset,
                        n = e.scale - s;
                    for (let e = 0; e < r.length; e++) {
                        let s = ((i + e) >> n) - t.indexBase;
                        (s < 0 && (s += t.backing.length), t.decrementBucket(s, r.at(e)));
                    }
                    t.trim();
                }
            }
            class x {
                kind = s.EXPONENTIAL_HISTOGRAM;
                _maxSize;
                _recordMinMax;
                constructor(t, e) {
                    ((this._maxSize = t), (this._recordMinMax = e));
                }
                createAccumulation(t) {
                    return new A(t, this._maxSize, this._recordMinMax);
                }
                merge(t, e) {
                    let r = e.clone();
                    return (r.merge(t), r);
                }
                diff(t, e) {
                    let r = e.clone();
                    return (r.diff(t), r);
                }
                toMetricData(t, e, r, s) {
                    return {
                        descriptor: t,
                        aggregationTemporality: e,
                        dataPointType: a.n.EXPONENTIAL_HISTOGRAM,
                        dataPoints: r.map(([e, r]) => {
                            let i = r.toPointValue(),
                                n =
                                    t.type === a.O.GAUGE ||
                                    t.type === a.O.UP_DOWN_COUNTER ||
                                    t.type === a.O.OBSERVABLE_GAUGE ||
                                    t.type === a.O.OBSERVABLE_UP_DOWN_COUNTER;
                            return {
                                attributes: e,
                                startTime: r.startTime,
                                endTime: s,
                                value: {
                                    min: i.hasMinMax ? i.min : void 0,
                                    max: i.hasMinMax ? i.max : void 0,
                                    sum: n ? void 0 : i.sum,
                                    positive: { offset: i.positive.offset, bucketCounts: i.positive.bucketCounts },
                                    negative: { offset: i.negative.offset, bucketCounts: i.negative.bucketCounts },
                                    count: i.count,
                                    scale: i.scale,
                                    zeroCount: i.zeroCount,
                                },
                            };
                        }),
                    };
                }
            }
            class S {
                static DEFAULT_INSTANCE = new o();
                createAggregator(t) {
                    return S.DEFAULT_INSTANCE;
                }
            }
            class P {
                static MONOTONIC_INSTANCE = new l(!0);
                static NON_MONOTONIC_INSTANCE = new l(!1);
                createAggregator(t) {
                    switch (t.type) {
                        case a.O.COUNTER:
                        case a.O.OBSERVABLE_COUNTER:
                        case a.O.HISTOGRAM:
                            return P.MONOTONIC_INSTANCE;
                        default:
                            return P.NON_MONOTONIC_INSTANCE;
                    }
                }
            }
            class I {
                static DEFAULT_INSTANCE = new p();
                createAggregator(t) {
                    return I.DEFAULT_INSTANCE;
                }
            }
            class R {
                static DEFAULT_INSTANCE = new m([0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4], !0);
                createAggregator(t) {
                    return R.DEFAULT_INSTANCE;
                }
            }
            class L {
                _boundaries;
                _recordMinMax;
                constructor(t, e = !0) {
                    if (null == t)
                        throw Error(
                            'ExplicitBucketHistogramAggregation should be created with explicit boundaries, if a single bucket histogram is required, please pass an empty array',
                        );
                    let r = (t = (t = t.concat()).sort((t, e) => t - e)).lastIndexOf(-1 / 0),
                        s = t.indexOf(1 / 0);
                    (-1 === s && (s = void 0), (this._boundaries = t.slice(r + 1, s)), (this._recordMinMax = e));
                }
                createAggregator(t) {
                    return new m(this._boundaries, this._recordMinMax);
                }
            }
            class M {
                _maxSize;
                _recordMinMax;
                constructor(t = 160, e = !0) {
                    ((this._maxSize = t), (this._recordMinMax = e));
                }
                createAggregator(t) {
                    return new x(this._maxSize, this._recordMinMax);
                }
            }
            class j {
                _resolve(t) {
                    switch (t.type) {
                        case a.O.COUNTER:
                        case a.O.UP_DOWN_COUNTER:
                        case a.O.OBSERVABLE_COUNTER:
                        case a.O.OBSERVABLE_UP_DOWN_COUNTER:
                            return U;
                        case a.O.GAUGE:
                        case a.O.OBSERVABLE_GAUGE:
                            return D;
                        case a.O.HISTOGRAM:
                            if (t.advice.explicitBucketBoundaries) return new L(t.advice.explicitBucketBoundaries);
                            return B;
                    }
                    return (n.s.warn(`Unable to recognize instrument type: ${t.type}`), H);
                }
                createAggregator(t) {
                    return this._resolve(t).createAggregator(t);
                }
            }
            let H = new S(),
                U = new P(),
                D = new I(),
                B = new R();
            new M();
            let N = new j();
            function F(t) {
                switch (t.type) {
                    case i.DEFAULT:
                        return N;
                    case i.DROP:
                        return H;
                    case i.SUM:
                        return U;
                    case i.LAST_VALUE:
                        return D;
                    case i.EXPONENTIAL_HISTOGRAM:
                        return new M(t.options?.maxSize, t.options?.recordMinMax);
                    case i.EXPLICIT_BUCKET_HISTOGRAM:
                        if (null == t.options) return B;
                        return new L(t.options?.boundaries, t.options?.recordMinMax);
                    default:
                        throw Error('Unsupported Aggregation');
                }
            }
            !(function (t) {
                ((t[(t.DEFAULT = 0)] = 'DEFAULT'),
                    (t[(t.DROP = 1)] = 'DROP'),
                    (t[(t.SUM = 2)] = 'SUM'),
                    (t[(t.LAST_VALUE = 3)] = 'LAST_VALUE'),
                    (t[(t.EXPLICIT_BUCKET_HISTOGRAM = 4)] = 'EXPLICIT_BUCKET_HISTOGRAM'),
                    (t[(t.EXPONENTIAL_HISTOGRAM = 5)] = 'EXPONENTIAL_HISTOGRAM'));
            })(i || (i = {}));
        },
        45576: (t, e, r) => {
            'use strict';
            r.d(e, { L: () => o });
            var s = r(9666),
                i = r(42028),
                n = r(91426);
            class o extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async sync(t, e) {
                    return (
                        await this.httpClient.post(
                            'collection/sync',
                            this.createHttpOptions({
                                timeoutKey: 'sync',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                json: (0, i.F)({
                                    likedAlbums: t.likedAlbums,
                                    likedArtists: t.likedArtists,
                                    likedClips: t.likedClips,
                                    likedTracks: t.likedTracks,
                                    likedWaves: t.likedWaves,
                                    presavedAlbums: t.presavedAlbums,
                                    ownPlaylists: t.ownPlaylists,
                                    likedPlaylists: t.likedPlaylists,
                                }),
                            }),
                        )
                    ).json();
                }
                async likeWaves(t, e) {
                    return (
                        await this.httpClient.post(
                            'collection/v1/waves/like',
                            this.createHttpOptions({
                                timeoutKey: 'likeWaves',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                json: (0, i.F)({ waves: t.waves }),
                            }),
                        )
                    ).json();
                }
                async unlikeWaves(t, e) {
                    return (
                        await this.httpClient.post(
                            'collection/v1/waves/unlike',
                            this.createHttpOptions({
                                timeoutKey: 'unlikeWaves',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                json: (0, i.F)({ waves: t.waves }),
                            }),
                        )
                    ).json();
                }
                async getWaves(t, e) {
                    return (
                        await this.httpClient.get(
                            'collection/v1/waves',
                            this.createHttpOptions({
                                timeoutKey: 'getWaves',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, n.P)({ filter: t?.filter, size: t?.size, pageToken: t?.pageToken }),
                            }),
                        )
                    ).json();
                }
            }
        },
        47142: (t, e, r) => {
            'use strict';
            r.d(e, { C: () => n });
            var s = r(9666),
                i = r(42028);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async wheelNew(t, e) {
                    let r = (0, i.F)({ context: t.context, feedbacks: t.feedbacks });
                    return (
                        await this.httpClient.post(
                            'wheel/new',
                            this.createHttpOptions({ timeoutKey: 'wheelNew', params: t, signal: e?.signal, cacheControl: e?.cacheControl, json: r }),
                        )
                    ).json();
                }
                async feedbacks(t, e) {
                    let r = (0, i.F)({ feedbacks: t.feedbacks });
                    await this.httpClient.post(
                        'wheel/feedbacks',
                        this.createHttpOptions({ timeoutKey: 'feedbacks', params: t, signal: e?.signal, cacheControl: e?.cacheControl, json: r }),
                    );
                }
            }
        },
        47856: (t, e, r) => {
            'use strict';
            r.d(e, { B: () => o });
            var s = r(89916),
                i = r(91426),
                n = r(9666);
            class o extends n.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getAlbumWithRichTracks(t, e) {
                    // for PulseSync: BEGIN intercept albums.getAlbumWithRichTracks and publish album metadata
                    // for PulseSync: BEGIN wrap the upstream entity request for addon interception and publication
                    const pulseSyncOriginal = async (t, e) => {
                        let pulseSyncEntity = await (
                            await this.httpClient.get(
                                `albums/${t.albumId}/with-tracks`,
                                this.createHttpOptions({
                                    timeoutKey: 'getAlbumWithRichTracks',
                                    params: t,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                    searchParams: (0, i.P)({
                                        resumeStream: t.resumeStream,
                                        page: t.page,
                                        pageSize: t.pageSize,
                                        'sort-order': t.sortOrder,
                                        richTracks: !0,
                                        withListeningFinished: !0,
                                    }),
                                }),
                            )
                        ).json();
                        return pulseSyncEntity;
                    };
                    // for PulseSync: END wrap the upstream entity request for addon interception and publication
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('albums', 'getAlbumWithRichTracks', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    if (!window.pulsesyncApi?.isInternalResourceCall?.(e)) window.pulsesyncApi?.publishPageEntity?.('album', pulseSyncResponse);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept albums.getAlbumWithRichTracks and publish album metadata
                }
                async getAlbumWithTracksIds(t, e) {
                    // for PulseSync: BEGIN intercept albums.getAlbumWithTracksIds and publish album metadata
                    // for PulseSync: BEGIN wrap the upstream entity request for addon interception and publication
                    const pulseSyncOriginal = async (t, e) => {
                        let pulseSyncEntity = await (
                            await this.httpClient.get(
                                `albums/${t.albumId}/with-tracks`,
                                this.createHttpOptions({
                                    timeoutKey: 'getAlbumWithTracksIds',
                                    params: t,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                    searchParams: (0, i.P)({
                                        resumeStream: t.resumeStream,
                                        page: t.page,
                                        pageSize: t.pageSize,
                                        'sort-order': t.sortOrder,
                                        richTracks: !1,
                                        withListeningFinished: !0,
                                    }),
                                }),
                            )
                        ).json();
                        return pulseSyncEntity;
                    };
                    // for PulseSync: END wrap the upstream entity request for addon interception and publication
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('albums', 'getAlbumWithTracksIds', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    if (!window.pulsesyncApi?.isInternalResourceCall?.(e)) window.pulsesyncApi?.publishPageEntity?.('album', pulseSyncResponse);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept albums.getAlbumWithTracksIds and publish album metadata
                }
                async getAlbumWithTracksIdsWithEtag(t, e) {
                    // for PulseSync: BEGIN intercept albums.getAlbumWithTracksIdsWithEtag for addons
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        let r = this.createHttpOptions({
                            timeoutKey: 'getAlbumWithTracksIdsWithEtag',
                            params: t,
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                            searchParams: (0, i.P)({
                                resumeStream: t.resumeStream,
                                page: t.page,
                                pageSize: t.pageSize,
                                'sort-order': t.sortOrder,
                                richTracks: !1,
                                withListeningFinished: !0,
                            }),
                        });
                        t.ifNoneMatch && r.headers && (r.headers['if-none-match'] = t.ifNoneMatch);
                        let n = await this.httpClient.get(`albums/${t.albumId}/with-tracks`, r);
                        return n.statusCode === s.X1.NOT_MODIFIED
                            ? { notModified: !0, etag: n.headers.etag }
                            : { notModified: !1, data: await n.json(), etag: n.headers.etag };
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('albums', 'getAlbumWithTracksIdsWithEtag', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept albums.getAlbumWithTracksIdsWithEtag for addons
                }
                async getDisclaimer(t, e) {
                    return (
                        await this.httpClient.get(
                            `albums/${t.albumId}/disclaimer`,
                            this.createHttpOptions({ timeoutKey: 'getDisclaimer', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getTrailer(t, e) {
                    return (
                        await this.httpClient.get(
                            `albums/${t.albumId}/trailer`,
                            this.createHttpOptions({ timeoutKey: 'getTrailer', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getRelatedContent(t, e) {
                    return (
                        await this.httpClient.get(
                            `albums/${t.albumId}/related-content`,
                            this.createHttpOptions({ timeoutKey: 'getRelatedContent', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getAlbums(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                'albums',
                                this.createHttpOptions({
                                    timeoutKey: 'getAlbums',
                                    params: t,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                    searchParams: (0, i.P)({ albumIds: t.albumIds.join(',') }),
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept albums.getAlbums for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('albums', 'getAlbums', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept albums.getAlbums for addons
                }
                async getSimilarEntities(t, e) {
                    return (
                        await this.httpClient.get(
                            `albums/${t.albumId}/similar-entities`,
                            this.createHttpOptions({ timeoutKey: 'getSimilarEntities', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getExternalStreamingLinks(t, e) {
                    return (
                        await this.httpClient.get(
                            `albums/${t.albumId}/external-streaming-links`,
                            this.createHttpOptions({ timeoutKey: 'getExternalStreamingLinks', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        51342: (t, e, r) => {
            'use strict';
            r.d(e, { M1: () => i, Zf: () => n });
            let s = (0, r(52490).n)('OpenTelemetry SDK Context Key SUPPRESS_TRACING');
            function i(t) {
                return t.setValue(s, !0);
            }
            function n(t) {
                return !0 === t.getValue(s);
            }
        },
        52490: (t, e, r) => {
            'use strict';
            function s(t) {
                return Symbol.for(t);
            }
            r.d(e, { l: () => i, n: () => s });
            var i = new (function t(e) {
                var r = this;
                ((r._currentContext = e ? new Map(e) : new Map()),
                    (r.getValue = function (t) {
                        return r._currentContext.get(t);
                    }),
                    (r.setValue = function (e, s) {
                        var i = new t(r._currentContext);
                        return (i._currentContext.set(e, s), i);
                    }),
                    (r.deleteValue = function (e) {
                        var s = new t(r._currentContext);
                        return (s._currentContext.delete(e), s);
                    }));
            })();
        },
        52534: (t, e, r) => {
            'use strict';
            r.d(e, { Q: () => i });
            var s = r(25126);
            class i extends s.t {
                name = 'InvalidArgumentException';
                constructor(t, e) {
                    (super(`Invalid argument "${t}": ${e}`, { code: 'E_TAG_SANDBOX_INVALID_ARGUMENT', data: { argument: t, reason: e } }),
                        Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        52607: (t, e, r) => {
            'use strict';
            r.d(e, { F: () => c });
            var s = r(11555),
                i = r(9130),
                n = r(34817),
                o = r(30628);
            let a = [...i.p, 'ttclid', 'tt_test_id'];
            class c {
                iframe;
                constructor({ pixelId: t, ...e }) {
                    this.iframe = new o.K({ ...e, connection: { tagSystem: s.d.TtqV1, args: { pixelId: t } }, prepareIframeUrl: this.prepareIframeUrl.bind(this) });
                }
                connect() {
                    this.iframe.connect();
                }
                send(t, e) {
                    this.iframe.send({ event: t, data: e });
                }
                dispose() {
                    this.iframe.dispose();
                }
                prepareIframeUrl(t) {
                    (0, n.B)(new URL(window.location.href), t, a);
                }
            }
        },
        52750: (t, e, r) => {
            'use strict';
            r.d(e, { Q: () => o });
            var s = r(9666),
                i = r(42028),
                n = r(91426);
            class o extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async cards(t, e) {
                    let r = (0, i.F)({
                            trackIds: t.trackIds,
                            viewedCards: t.viewedCards,
                            viewedBigCards: t.viewedBigCards,
                            locations: t.locations,
                            actionProvider: t.actionProvider,
                            waveContext: t.waveContext,
                        }),
                        s = await this.httpClient.post(
                            'words/cards',
                            this.createHttpOptions({
                                timeoutKey: 'cards',
                                params: t,
                                json: r,
                                searchParams: (0, n.P)({ locations: t.locations }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        );
                    return (await s.json()).result;
                }
                async bigCards(t, e) {
                    let r = (0, i.F)({ bigCardIds: t.bigCardIds, bigCardContexts: t.bigCardContexts, actionProvider: t.actionProvider }),
                        s = await this.httpClient.post(
                            'words/big-cards',
                            this.createHttpOptions({ timeoutKey: 'bigCards', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        );
                    return (await s.json()).result;
                }
                async cardsFeedback(t, e) {
                    let r = (0, i.F)({ feedback: t.feedback });
                    await this.httpClient.put(
                        'words/cards/feedback',
                        this.createHttpOptions({ timeoutKey: 'cardsFeedback', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                }
            }
        },
        53078: (t, e, r) => {
            'use strict';
            r.d(e, { F: () => c });
            var s = r(11555),
                i = r(30628),
                n = r(52534),
                o = r(34817);
            let a = [...r(9130).p, 'gclid', 'gbraid', 'wbraid'];
            class c {
                iframe;
                conversionId;
                measurementId;
                conversionLabels;
                constructor({ conversionId: t, measurementId: e, conversionLabels: r, ...o }) {
                    if (!t && !e) throw new n.Q('conversionId/measurementId', 'at least one ID must be provided');
                    if (void 0 !== r && !t) throw new n.Q('conversionLabels', 'requires conversionId');
                    ((this.conversionId = t),
                        (this.measurementId = e),
                        (this.conversionLabels = { ...r }),
                        (this.iframe = new i.K({
                            ...o,
                            connection: { tagSystem: s.d.GtagV1, args: { tagId: t, measurementId: e } },
                            prepareIframeUrl: this.prepareIframeUrl.bind(this),
                        })));
                }
                connect() {
                    this.iframe.connect();
                }
                send(t, e) {
                    let r = t,
                        s = { ...e },
                        i = Object.hasOwn(this.conversionLabels, t) ? this.conversionLabels[t] : void 0;
                    (void 0 !== this.conversionId && void 0 !== i
                        ? ((r = 'conversion'), (s.send_to = `${this.conversionId}/${i}`))
                        : void 0 !== this.measurementId && (s.send_to = this.measurementId),
                        this.iframe.send({ event: r, data: s }));
                }
                dispose() {
                    this.iframe.dispose();
                }
                prepareIframeUrl(t) {
                    (0, o.B)(new URL(window.location.href), t, a);
                }
            }
        },
        53470: (t, e, r) => {
            'use strict';
            var s;
            (r.d(e, { $: () => s }),
                (function (t) {
                    ((t.RU = 'ru'),
                        (t.EN = 'en'),
                        (t.UK = 'uk'),
                        (t.BE = 'be'),
                        (t.KK = 'kk'),
                        (t.HY = 'hy'),
                        (t.AZ = 'az'),
                        (t.KA = 'ka'),
                        (t.HE = 'he'),
                        (t.UZ = 'uz'),
                        (t.TG = 'tg'),
                        (t.TR = 'tr'),
                        (t.JA = 'ja'),
                        (t.ZH = 'zh'),
                        (t.KO = 'ko'),
                        (t.TH = 'th'),
                        (t.ID = 'id'),
                        (t.DE = 'de'),
                        (t.EL = 'el'),
                        (t.RO = 'ro'),
                        (t.MO = 'mo'),
                        (t.AR = 'ar'));
                })(s || (s = {})));
        },
        54625: (t, e, r) => {
            'use strict';
            r.d(e, { u: () => O });
            var s = r(39160),
                i = r(63820),
                n = r(52490),
                o = r(355),
                a = (0, n.n)('OpenTelemetry Context Key SPAN');
            function c(t) {
                return t.getValue(a) || void 0;
            }
            function l() {
                return c(i._.getInstance().active());
            }
            function u(t, e) {
                return t.setValue(a, e);
            }
            function h(t) {
                return t.deleteValue(a);
            }
            function p(t, e) {
                return u(t, new o.d(e));
            }
            function d(t) {
                var e;
                return null == (e = c(t)) ? void 0 : e.spanContext();
            }
            var g = r(76704),
                m = i._.getInstance(),
                f = (function () {
                    function t() {}
                    return (
                        (t.prototype.startSpan = function (t, e, r) {
                            if ((void 0 === r && (r = m.active()), null == e ? void 0 : e.root)) return new o.d();
                            var s,
                                i = r && d(r);
                            return 'object' == typeof (s = i) &&
                                'string' == typeof s.spanId &&
                                'string' == typeof s.traceId &&
                                'number' == typeof s.traceFlags &&
                                (0, g.YA)(i)
                                ? new o.d(i)
                                : new o.d();
                        }),
                        (t.prototype.startActiveSpan = function (t, e, r, s) {
                            if (!(arguments.length < 2)) {
                                2 == arguments.length ? (o = e) : 3 == arguments.length ? ((i = e), (o = r)) : ((i = e), (n = r), (o = s));
                                var i,
                                    n,
                                    o,
                                    a = null != n ? n : m.active(),
                                    c = this.startSpan(t, i, a),
                                    l = u(a, c);
                                return m.with(l, o, void 0, c);
                            }
                        }),
                        t
                    );
                })(),
                y = new f(),
                C = (function () {
                    function t(t, e, r, s) {
                        ((this._provider = t), (this.name = e), (this.version = r), (this.options = s));
                    }
                    return (
                        (t.prototype.startSpan = function (t, e, r) {
                            return this._getTracer().startSpan(t, e, r);
                        }),
                        (t.prototype.startActiveSpan = function (t, e, r, s) {
                            var i = this._getTracer();
                            return Reflect.apply(i.startActiveSpan, i, arguments);
                        }),
                        (t.prototype._getTracer = function () {
                            if (this._delegate) return this._delegate;
                            var t = this._provider.getDelegateTracer(this.name, this.version, this.options);
                            return t ? ((this._delegate = t), this._delegate) : y;
                        }),
                        t
                    );
                })(),
                w = new ((function () {
                    function t() {}
                    return (
                        (t.prototype.getTracer = function (t, e, r) {
                            return new f();
                        }),
                        t
                    );
                })())(),
                b = (function () {
                    function t() {}
                    return (
                        (t.prototype.getTracer = function (t, e, r) {
                            var s;
                            return null != (s = this.getDelegateTracer(t, e, r)) ? s : new C(this, t, e, r);
                        }),
                        (t.prototype.getDelegate = function () {
                            var t;
                            return null != (t = this._delegate) ? t : w;
                        }),
                        (t.prototype.setDelegate = function (t) {
                            this._delegate = t;
                        }),
                        (t.prototype.getDelegateTracer = function (t, e, r) {
                            var s;
                            return null == (s = this._delegate) ? void 0 : s.getTracer(t, e, r);
                        }),
                        t
                    );
                })(),
                v = r(58785),
                _ = 'trace',
                O = (function () {
                    function t() {
                        ((this._proxyTracerProvider = new b()),
                            (this.wrapSpanContext = g.IP),
                            (this.isSpanContextValid = g.YA),
                            (this.deleteSpan = h),
                            (this.getSpan = c),
                            (this.getActiveSpan = l),
                            (this.getSpanContext = d),
                            (this.setSpan = u),
                            (this.setSpanContext = p));
                    }
                    return (
                        (t.getInstance = function () {
                            return (this._instance || (this._instance = new t()), this._instance);
                        }),
                        (t.prototype.setGlobalTracerProvider = function (t) {
                            var e = (0, s.$G)(_, this._proxyTracerProvider, v.K.instance());
                            return (e && this._proxyTracerProvider.setDelegate(t), e);
                        }),
                        (t.prototype.getTracerProvider = function () {
                            return (0, s.mS)(_) || this._proxyTracerProvider;
                        }),
                        (t.prototype.getTracer = function (t, e) {
                            return this.getTracerProvider().getTracer(t, e);
                        }),
                        (t.prototype.disable = function () {
                            ((0, s.kv)(_, v.K.instance()), (this._proxyTracerProvider = new b()));
                        }),
                        t
                    );
                })().getInstance();
        },
        55157: (t, e, r) => {
            'use strict';
            r.d(e, { u: () => n });
            var s = r(91426),
                i = r(9666);
            class n extends i.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getCollectionKidsTracksLiked(t, e) {
                    return (
                        await this.httpClient.get(
                            'landing-blocks/collection/kids/tracks-liked',
                            this.createHttpOptions({
                                timeoutKey: 'getCollectionKidsTracksLiked',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getCollectionKidsPlaylistsLiked(t, e) {
                    return (
                        await this.httpClient.get(
                            'landing-blocks/collection/kids/playlists-liked',
                            this.createHttpOptions({
                                timeoutKey: 'getCollectionKidsPlaylistsLiked',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getCollectionKidsAlbumsLiked(t, e) {
                    return (
                        await this.httpClient.get(
                            'landing-blocks/collection/kids/albums-liked',
                            this.createHttpOptions({
                                timeoutKey: 'getCollectionKidsAlbumsLiked',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
            }
        },
        55818: (t, e, r) => {
            'use strict';
            r.d(e, { S: () => s });
            class s {
                _delegate;
                constructor(t) {
                    this._delegate = t;
                }
                export(t, e) {
                    this._delegate.export(t, e);
                }
                forceFlush() {
                    return this._delegate.forceFlush();
                }
                shutdown() {
                    return this._delegate.shutdown();
                }
            }
        },
        56233: (t, e, r) => {
            'use strict';
            r.d(e, { g: () => n });
            var s = r(42028),
                i = r(9666);
            class n extends i.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getTracksFilters(t, e) {
                    let r = (0, s.F)({ trackIds: t.trackIds });
                    return (
                        await this.httpClient.post(
                            'filters/tracks',
                            this.createHttpOptions({ timeoutKey: 'getTracksFilters', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getFilterName(t, e) {
                    return (
                        await this.httpClient.get(
                            `filters/${t.filterId}`,
                            this.createHttpOptions({ timeoutKey: 'getFilterName', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        56472: (t, e, r) => {
            'use strict';
            r.d(e, { p: () => o });
            var s = r(9666),
                i = r(42028),
                n = r(91426);
            class o extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getInstantMixedSearch(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        return (
                            await this.httpClient.get(
                                'search/instant/mixed',
                                this.createHttpOptions({
                                    timeoutKey: 'getInstantMixedSearch',
                                    params: t,
                                    searchParams: (0, n.P)({
                                        text: t.text,
                                        type: t.type,
                                        page: t.page,
                                        filter: t.filter,
                                        pageSize: t.pageSize,
                                        nocorrect: t.nocorrent,
                                        onlyCounters: t.onlyCounters,
                                        withLikesCount: t.withLikesCount,
                                        from: t.from,
                                        inputType: t.inputType,
                                        vocalTypes: t.vocalTypes,
                                        releaseYears: t.releaseYears,
                                        epochs: t.epochs,
                                        moods: t.moods,
                                        activities: t.activities,
                                        genres: t.genres,
                                        lyricsLanguages: t.lyricsLanguages,
                                        moodScoresFrom: t.moodScoresFrom,
                                        moodScoresTo: t.moodScoresTo,
                                        activityScoresFrom: t.activityScoresFrom,
                                        activityScoresTo: t.activityScoresTo,
                                        withBestResults: t.withBestResults,
                                        locations: t.locations,
                                    }),
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN intercept search.getInstantMixedSearch for addons
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('search', 'getInstantMixedSearch', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END intercept search.getInstantMixedSearch for addons
                }
                async sendFeedback(t, e) {
                    let r = (0, i.F)({
                        blockType: t.blockType,
                        entityId: t.entityId,
                        timestamp: t.timestamp,
                        blockPosition: t.blockPosition,
                        position: t.position,
                        searchRequestId: t.searchRequestId,
                        query: t.query,
                        page: t.page,
                        clickType: t.clickType,
                        clientNow: t.clientNow,
                        absolutePosition: t.absoluteBlockPosition,
                        clientSearchContext: t.clientSearchContext,
                        searchType: t.searchType,
                    });
                    return (
                        await this.httpClient.post(
                            'search/feedback',
                            this.createHttpOptions({ timeoutKey: 'sendFeedback', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async sendQ2vSuggestionsFeedback(t, e) {
                    let r = (0, i.F)({ events: t.events });
                    return (
                        await this.httpClient.post(
                            'search/suggestions/q2v/feedback',
                            this.createHttpOptions({ timeoutKey: 'sendQ2vSuggestionsFeedback', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        57574: (t, e, r) => {
            'use strict';
            r.d(e, { g: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async log(t) {
                    await this.httpClient.post(
                        'log',
                        this.createHttpOptions(
                            {
                                timeoutKey: 'log',
                                params: t,
                                body: t.payload,
                                excludeHeaders: ['x-request-id', 'x-retry-count', 'x-retpath-y'],
                                searchParams: (0, i.P)(t.urlParams),
                            },
                            { withoutHeaders: !0 },
                        ),
                    );
                }
                async perfLog(t) {
                    await this.httpClient.post(
                        'perf',
                        this.createHttpOptions(
                            {
                                timeoutKey: 'perfLog',
                                params: t,
                                json: t.payload,
                                excludeHeaders: ['x-request-id', 'x-retry-count', 'x-retpath-y'],
                                searchParams: (0, i.P)(t.urlParams),
                            },
                            { withoutHeaders: !0 },
                        ),
                    );
                }
            }
        },
        57860: (t, e, r) => {
            'use strict';
            r.d(e, { N: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getAlbumDonations(t, e) {
                    let r = await this.httpClient.get(
                        `donation/albums/${t.albumId}`,
                        this.createHttpOptions({ timeoutKey: 'getAlbumDonations', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                    return await r.json();
                }
            }
        },
        58122: (t, e, r) => {
            'use strict';
            r.d(e, { N: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async sendMetrics(t) {
                    let { varsString: e, reqid: r, table: s, path: i, slots: n, experimentsSetting: o } = t,
                        a = [
                            `/reqid=${r}`,
                            `/table=${s}`,
                            i ? `/path=${i}` : '',
                            n ? `/slots=${Array.isArray(n) ? n.join(';') : n}` : '',
                            o ? `/experiments=${Array.isArray(o) ? o.join(';') : o}` : '',
                            `/vars=${e}`,
                            `/cts=${Date.now()}`,
                            '/*',
                        ]
                            .filter(Boolean)
                            .join('');
                    return await this.httpClient.post('', {
                        prefixUrl: this.config.prefixUrl,
                        body: a,
                        retry: this.config.retryPolicyConfig ? { config: this.config.retryPolicyConfig } : void 0,
                    });
                }
            }
        },
        58785: (t, e, r) => {
            'use strict';
            r.d(e, { K: () => h });
            var s,
                i = r(39160),
                n = function (t, e) {
                    var r = 'function' == typeof Symbol && t[Symbol.iterator];
                    if (!r) return t;
                    var s,
                        i,
                        n = r.call(t),
                        o = [];
                    try {
                        for (; (void 0 === e || e-- > 0) && !(s = n.next()).done;) o.push(s.value);
                    } catch (t) {
                        i = { error: t };
                    } finally {
                        try {
                            s && !s.done && (r = n.return) && r.call(n);
                        } finally {
                            if (i) throw i.error;
                        }
                    }
                    return o;
                },
                o = function (t, e, r) {
                    if (r || 2 == arguments.length)
                        for (var s, i = 0, n = e.length; i < n; i++) (!s && i in e) || (s || (s = Array.prototype.slice.call(e, 0, i)), (s[i] = e[i]));
                    return t.concat(s || Array.prototype.slice.call(e));
                },
                a = (function () {
                    function t(t) {
                        this._namespace = t.namespace || 'DiagComponentLogger';
                    }
                    return (
                        (t.prototype.debug = function () {
                            for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
                            return c('debug', this._namespace, t);
                        }),
                        (t.prototype.error = function () {
                            for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
                            return c('error', this._namespace, t);
                        }),
                        (t.prototype.info = function () {
                            for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
                            return c('info', this._namespace, t);
                        }),
                        (t.prototype.warn = function () {
                            for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
                            return c('warn', this._namespace, t);
                        }),
                        (t.prototype.verbose = function () {
                            for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
                            return c('verbose', this._namespace, t);
                        }),
                        t
                    );
                })();
            function c(t, e, r) {
                var s = (0, i.mS)('diag');
                if (s) return (r.unshift(e), s[t].apply(s, o([], n(r), !1)));
            }
            !(function (t) {
                ((t[(t.NONE = 0)] = 'NONE'),
                    (t[(t.ERROR = 30)] = 'ERROR'),
                    (t[(t.WARN = 50)] = 'WARN'),
                    (t[(t.INFO = 60)] = 'INFO'),
                    (t[(t.DEBUG = 70)] = 'DEBUG'),
                    (t[(t.VERBOSE = 80)] = 'VERBOSE'),
                    (t[(t.ALL = 9999)] = 'ALL'));
            })(s || (s = {}));
            var l = function (t, e) {
                    var r = 'function' == typeof Symbol && t[Symbol.iterator];
                    if (!r) return t;
                    var s,
                        i,
                        n = r.call(t),
                        o = [];
                    try {
                        for (; (void 0 === e || e-- > 0) && !(s = n.next()).done;) o.push(s.value);
                    } catch (t) {
                        i = { error: t };
                    } finally {
                        try {
                            s && !s.done && (r = n.return) && r.call(n);
                        } finally {
                            if (i) throw i.error;
                        }
                    }
                    return o;
                },
                u = function (t, e, r) {
                    if (r || 2 == arguments.length)
                        for (var s, i = 0, n = e.length; i < n; i++) (!s && i in e) || (s || (s = Array.prototype.slice.call(e, 0, i)), (s[i] = e[i]));
                    return t.concat(s || Array.prototype.slice.call(e));
                },
                h = (function () {
                    function t() {
                        function t(t) {
                            return function () {
                                for (var e = [], r = 0; r < arguments.length; r++) e[r] = arguments[r];
                                var s = (0, i.mS)('diag');
                                if (s) return s[t].apply(s, u([], l(e), !1));
                            };
                        }
                        var e = this;
                        ((e.setLogger = function (t, r) {
                            if ((void 0 === r && (r = { logLevel: s.INFO }), t === e)) {
                                var n,
                                    o,
                                    a,
                                    c = Error(
                                        'Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation',
                                    );
                                return (e.error(null != (n = c.stack) ? n : c.message), !1);
                            }
                            'number' == typeof r && (r = { logLevel: r });
                            var l = (0, i.mS)('diag'),
                                u = (function (t, e) {
                                    function r(r, s) {
                                        var i = e[r];
                                        return 'function' == typeof i && t >= s ? i.bind(e) : function () {};
                                    }
                                    return (
                                        t < s.NONE ? (t = s.NONE) : t > s.ALL && (t = s.ALL),
                                        (e = e || {}),
                                        {
                                            error: r('error', s.ERROR),
                                            warn: r('warn', s.WARN),
                                            info: r('info', s.INFO),
                                            debug: r('debug', s.DEBUG),
                                            verbose: r('verbose', s.VERBOSE),
                                        }
                                    );
                                })(null != (o = r.logLevel) ? o : s.INFO, t);
                            if (l && !r.suppressOverrideMessage) {
                                var h = null != (a = Error().stack) ? a : '<failed to generate stacktrace>';
                                (l.warn('Current logger will be overwritten from ' + h), u.warn('Current logger will overwrite one already registered from ' + h));
                            }
                            return (0, i.$G)('diag', u, e, !0);
                        }),
                            (e.disable = function () {
                                (0, i.kv)('diag', e);
                            }),
                            (e.createComponentLogger = function (t) {
                                return new a(t);
                            }),
                            (e.verbose = t('verbose')),
                            (e.debug = t('debug')),
                            (e.info = t('info')),
                            (e.warn = t('warn')),
                            (e.error = t('error')));
                    }
                    return (
                        (t.instance = function () {
                            return (this._instance || (this._instance = new t()), this._instance);
                        }),
                        t
                    );
                })();
        },
        59233: (t, e, r) => {
            'use strict';
            r.d(e, { c: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getRedAlerts(t, e) {
                    let r = t.common?.language || this.config.params.common.language;
                    return (
                        await this.httpClient.get(
                            'proxy/plus-red-alert/v1/alerts',
                            this.createHttpOptions({
                                timeoutKey: 'getRedAlerts',
                                params: t,
                                searchParams: (0, i.P)({ service: t.service, client: t.client, platform: t.platform, countryId: t.countryId, language: r }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        60582: (t, e, r) => {
            'use strict';
            r.d(e, { a: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getTopByGenre(t, e) {
                    return (
                        await this.httpClient.get(
                            `top/${t.category}`,
                            this.createHttpOptions({
                                timeoutKey: 'getTopByGenre',
                                params: t,
                                searchParams: (0, i.P)({
                                    genre: t.genre,
                                    period: t.period,
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    popularTracksPerArtist: t.popularTracksPerArtist,
                                    chartRegion: t.chartRegion,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        62413: (t, e, r) => {
            'use strict';
            r.d(e, { s: () => i });
            var s = r(85853);
            function i(t) {
                try {
                    var e;
                    s.s.error(
                        ((e = t),
                        'string' == typeof e
                            ? e
                            : JSON.stringify(
                                  (function (t) {
                                      let e = {},
                                          r = t;
                                      for (; null !== r;)
                                          (Object.getOwnPropertyNames(r).forEach((t) => {
                                              if (e[t]) return;
                                              let s = r[t];
                                              s && (e[t] = String(s));
                                          }),
                                              (r = Object.getPrototypeOf(r)));
                                      return e;
                                  })(e),
                              )),
                    );
                } catch {}
            }
        },
        63090: (t, e, r) => {
            'use strict';
            r.d(e, { d: () => a });
            var s = r(19388),
                i = r(76978),
                n = r(91426),
                o = r(9666);
            class a extends o.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getLikedAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/likes/albums/page`,
                            this.createHttpOptions({
                                timeoutKey: 'getLikedAlbums',
                                params: t,
                                searchParams: (0, n.P)({
                                    rich: !0,
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    'sort-by': t.sortBy,
                                    'sort-order': t.sortOrder,
                                    metaType: t.metaType,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getLikedArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/likes/artists/page`,
                            this.createHttpOptions({
                                timeoutKey: 'getLikedArtists',
                                params: t,
                                searchParams: (0, n.P)({
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    'sort-by': t.sortBy,
                                    'sort-order': t.sortOrder,
                                    withTimestamps: t.withTimestamps,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getDislikedArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/dislikes/artists`,
                            this.createHttpOptions({
                                timeoutKey: 'getDislikedArtists',
                                params: t,
                                searchParams: (0, n.P)({ 'sort-by': t.sortBy, 'sort-order': t.sortOrder }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getLikedPlaylists(t, e) {
                    let r = await this.httpClient.get(
                            `users/${t.userId}/likes/playlists`,
                            this.createHttpOptions({
                                timeoutKey: 'getLikedPlaylists',
                                params: { ...t, common: { ...t.common, withoutInvocationInfo: !1 } },
                                searchParams: (0, n.P)({
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    'sort-by': t.sortBy,
                                    'sort-order': t.sortOrder,
                                    playlistMetaType: t.playlistMetaType,
                                    withTracks: t.withTracks,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        ),
                        s = await r.json();
                    return { likedPlaylists: s.result, pager: s.pager };
                }
                async getPlaylistsKinds(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/playlists/list/kinds`,
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylistsKinds',
                                params: t,
                                searchParams: (0, n.P)({ addPlaylistWithLikes: t.addPlaylistWithLikes }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async createPlaylist(t, e) {
                    return (
                        await this.httpClient.post(
                            `users/${t.userId}/playlists/create`,
                            this.createHttpOptions({
                                timeoutKey: 'createPlaylist',
                                params: t,
                                searchParams: (0, n.P)({ visibility: t.visibility, title: t.title, description: t.description }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getPlaylistsByKinds(t, e) {
                    return (
                        await this.httpClient.post(
                            `users/${t.userId}/playlists`,
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylistsByKinds',
                                params: t,
                                searchParams: (0, n.P)({ kinds: t.kinds, withLikesCount: t.withLikesCount, withTracks: t.withTracks }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getCreatedPlaylists(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/playlists/list`,
                            this.createHttpOptions({
                                timeoutKey: 'getCreatedPlaylists',
                                params: t,
                                searchParams: (0, n.P)({
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    'sort-by': t.sortBy,
                                    'sort-order': t.sortOrder,
                                    withLikesCount: t.withLikesCount,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getPlaylistWithRichTracks(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/playlists/${t.playlistKind}`,
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylistWithRichTracks',
                                params: t,
                                searchParams: (0, n.P)({
                                    resumeStream: t.resumeStream,
                                    trackMetaType: t.trackMetaType,
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    trackPlayCounts: t.trackPlayCounts,
                                    withSimilarsLikesCount: t.withSimilarsLikesCount,
                                    richTracks: !0,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async changePlaylistTitle(t, e) {
                    return (
                        await this.httpClient.post(
                            `users/${t.userId}/playlists/${t.playlistKind}/name`,
                            this.createHttpOptions({
                                timeoutKey: 'changePlaylistTitle',
                                params: t,
                                searchParams: (0, n.P)({ value: t.title }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async changePlaylistPosition(t, e) {
                    return (
                        await this.httpClient.post(
                            `users/${t.userId}/playlists/${t.playlistKind}/change-position`,
                            this.createHttpOptions({
                                timeoutKey: 'changePlaylistPosition',
                                params: t,
                                searchParams: (0, n.P)({ from: t.from, to: t.to }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async deletePlaylist(t, e) {
                    return (
                        await this.httpClient.post(
                            `users/${t.userId}/playlists/${t.playlistKind}/delete`,
                            this.createHttpOptions({ timeoutKey: 'deletePlaylist', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async changePlaylistDescription(t, e) {
                    return (
                        await this.httpClient.post(
                            `users/${t.userId}/playlists/${t.playlistKind}/description`,
                            this.createHttpOptions({
                                timeoutKey: 'changePlaylistDescription',
                                params: t,
                                searchParams: (0, n.P)({ value: t.description }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getPlaylistWithTracksIds(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/playlists/${t.playlistKind}`,
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylistWithTracksIds',
                                params: t,
                                searchParams: (0, n.P)({
                                    resumeStream: t.resumeStream,
                                    trackMetaType: t.trackMetaType,
                                    page: t.page,
                                    pageSize: t.pageSize,
                                    trackPlayCounts: t.trackPlayCounts,
                                    withSimilarsLikesCount: t.withSimilarsLikesCount,
                                    richTracks: !1,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async likeTrack(t, e) {
                    let r = await this.httpClient.post(
                            `users/${t.userId}/likes/tracks/add`,
                            this.createHttpOptions({
                                timeoutKey: 'likeTrack',
                                params: t,
                                searchParams: (0, n.P)({ 'track-id': t.entityId }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        ),
                        i = await r.json();
                    return i?.revision ? s.f.OK : s.f.ERROR;
                }
                async unlikeTrack(t, e) {
                    let r = await this.httpClient.post(
                            `users/${t.userId}/likes/tracks/${t.entityId}/remove`,
                            this.createHttpOptions({ timeoutKey: 'unlikeTrack', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        ),
                        i = await r.json();
                    return i?.revision ? s.f.OK : s.f.ERROR;
                }
                async getDislikedTracks(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/dislikes/tracks`,
                            this.createHttpOptions({ timeoutKey: 'getDislikedTracks', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async dislikeTrack(t, e) {
                    let r = await this.httpClient.post(
                            `users/${t.userId}/dislikes/tracks/add`,
                            this.createHttpOptions({
                                timeoutKey: 'dislikeTrack',
                                params: t,
                                searchParams: (0, n.P)({ 'track-id': t.entityId }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        ),
                        i = await r.json();
                    return i?.revision ? s.f.OK : s.f.ERROR;
                }
                async undislikeTrack(t, e) {
                    let r = await this.httpClient.post(
                            `users/${t.userId}/dislikes/tracks/${t.entityId}/remove`,
                            this.createHttpOptions({ timeoutKey: 'undislikeTrack', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        ),
                        i = await r.json();
                    return i?.revision ? s.f.OK : s.f.ERROR;
                }
                async likeArtist(t, e) {
                    let r = await this.httpClient.post(
                        `users/${t.userId}/likes/artists/add`,
                        this.createHttpOptions({
                            timeoutKey: 'likeArtist',
                            params: t,
                            searchParams: (0, n.P)({ 'artist-id': t.entityId }),
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                    return (await r.json()) === s.f.OK ? s.f.OK : s.f.ERROR;
                }
                async unlikeArtist(t, e) {
                    let r = await this.httpClient.post(
                        `users/${t.userId}/likes/artists/${t.entityId}/remove`,
                        this.createHttpOptions({ timeoutKey: 'unlikeArtist', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                    return (await r.json()) === s.f.OK ? s.f.OK : s.f.ERROR;
                }
                async dislikeArtist(t, e) {
                    let r = await this.httpClient.post(
                        `users/${t.userId}/dislikes/artists/add`,
                        this.createHttpOptions({
                            timeoutKey: 'dislikeArtist',
                            params: t,
                            searchParams: (0, n.P)({ 'artist-id': t.entityId }),
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                    return (await r.json()) === s.f.OK ? s.f.OK : s.f.ERROR;
                }
                async undislikeArtist(t, e) {
                    let r = await this.httpClient.post(
                        `users/${t.userId}/dislikes/artists/${t.entityId}/remove`,
                        this.createHttpOptions({ timeoutKey: 'undislikeArtist', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                    return (await r.json()) === s.f.OK ? s.f.OK : s.f.ERROR;
                }
                async likeAlbum(t, e) {
                    let r = await this.httpClient.post(
                        `users/${t.userId}/likes/albums/add`,
                        this.createHttpOptions({
                            timeoutKey: 'likeAlbum',
                            params: t,
                            searchParams: (0, n.P)({ 'album-id': t.entityId }),
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                    return (await r.json()) === s.f.OK ? s.f.OK : s.f.ERROR;
                }
                async unlikeAlbum(t, e) {
                    let r = await this.httpClient.post(
                        `users/${t.userId}/likes/albums/${t.entityId}/remove`,
                        this.createHttpOptions({ timeoutKey: 'unlikeAlbum', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                    return (await r.json()) === s.f.OK ? s.f.OK : s.f.ERROR;
                }
                async likePlaylist(t, e) {
                    let r = await this.httpClient.post(
                        `users/${t.userId}/likes/playlists/add`,
                        this.createHttpOptions({
                            timeoutKey: 'likePlaylist',
                            params: t,
                            searchParams: (0, n.P)({ 'owner-uid': t.ownerId, kind: t.kindId }),
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                    return (await r.json()) === s.f.OK ? s.f.OK : s.f.ERROR;
                }
                async unlikePlaylist(t, e) {
                    let r = await this.httpClient.post(
                        `users/${t.userId}/likes/playlists/${t.ownerId}-${t.kindId}/remove`,
                        this.createHttpOptions({ timeoutKey: 'unlikePlaylist', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                    return (await r.json()) === s.f.OK ? s.f.OK : s.f.ERROR;
                }
                async getLikedClips(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/likes/clips`,
                            this.createHttpOptions({
                                timeoutKey: 'getLikedClips',
                                params: t,
                                searchParams: (0, n.P)({ page: t.page, pageSize: t.pageSize }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async likeClip(t, e) {
                    await this.httpClient.post(
                        `users/${t.userId}/likes/clips/add`,
                        this.createHttpOptions({
                            timeoutKey: 'likeClip',
                            params: t,
                            searchParams: (0, n.P)({ 'clip-id': t.entityId }),
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                }
                async unlikeClip(t, e) {
                    await this.httpClient.post(
                        `users/${t.userId}/likes/clips/${t.entityId}/remove`,
                        this.createHttpOptions({ timeoutKey: 'unlikeClip', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                }
                async presaveAlbum(t, e) {
                    let r = await this.httpClient.post(
                        `users/${t.userId}/presaves/add`,
                        this.createHttpOptions({
                            timeoutKey: 'presaveAlbum',
                            params: t,
                            searchParams: (0, n.P)({ albumId: t.albumId, likeAfterRelease: t.likeAfterRelease }),
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                    return (await r.json()) === i.J.OK ? i.J.OK : i.J.ERROR;
                }
                async removePresaveAlbum(t, e) {
                    let r = await this.httpClient.post(
                        `users/${t.userId}/presaves/remove`,
                        this.createHttpOptions({
                            timeoutKey: 'removePresaveAlbum',
                            params: t,
                            searchParams: (0, n.P)({ albumId: t.albumId }),
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                    return (await r.json()) === i.J.OK ? i.J.OK : i.J.ERROR;
                }
                async getPresaves(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/presaves`,
                            this.createHttpOptions({
                                timeoutKey: 'getPresaves',
                                params: t,
                                searchParams: (0, n.P)({ includeReleased: t.includeReleased, includeUpcoming: t.includeUpcoming }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getSearchHistory(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/search-history`,
                            this.createHttpOptions({
                                timeoutKey: 'getSearchHistory',
                                params: t,
                                searchParams: (0, n.P)({ clientSearchContext: t.clientSearchContext, contentType: t.contentType, supportedTypes: t.supportedTypes }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async clearSearchHistory(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/search-history/clear`,
                            this.createHttpOptions({ timeoutKey: 'clearSearchHistory', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async changePlaylistRelative(t, e) {
                    return (
                        await this.httpClient.post(
                            `users/${t.userId}/playlists/${t.playlistKind}/change-relative`,
                            this.createHttpOptions({
                                timeoutKey: 'changePlaylistRelative',
                                params: t,
                                body: (0, n.P)({ diff: t.diff, revision: t.revision }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async uploadPlaylistCover(t, e) {
                    return (
                        await this.httpClient.post(
                            `users/${t.userId}/playlists/${t.playlistKind}/cover/upload`,
                            this.createHttpOptions({ timeoutKey: 'uploadPlaylistCover', params: t, body: t.formData, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getPlaylistTrailer(t, e) {
                    return (
                        await this.httpClient.get(
                            `users/${t.userId}/playlists/${t.playlistKind}/trailer`,
                            this.createHttpOptions({ timeoutKey: 'getPlaylistTrailer', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async togglePlaylistVisibility(t, e) {
                    return (
                        await this.httpClient.post(
                            `users/${t.userId}/playlists/${t.playlistKind}/visibility`,
                            this.createHttpOptions({
                                timeoutKey: 'createPlaylist',
                                params: t,
                                searchParams: (0, n.P)({ value: t.visibility }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        63695: (t, e, r) => {
            'use strict';
            r.d(e, { RH: () => n, dM: () => o, w9: () => i });
            var s = r(29518),
                i = '0000000000000000',
                n = '00000000000000000000000000000000',
                o = { traceId: n, spanId: i, traceFlags: s.X.NONE };
        },
        63820: (t, e, r) => {
            'use strict';
            r.d(e, { _: () => d });
            var s = r(52490),
                i = function (t, e) {
                    var r = 'function' == typeof Symbol && t[Symbol.iterator];
                    if (!r) return t;
                    var s,
                        i,
                        n = r.call(t),
                        o = [];
                    try {
                        for (; (void 0 === e || e-- > 0) && !(s = n.next()).done;) o.push(s.value);
                    } catch (t) {
                        i = { error: t };
                    } finally {
                        try {
                            s && !s.done && (r = n.return) && r.call(n);
                        } finally {
                            if (i) throw i.error;
                        }
                    }
                    return o;
                },
                n = function (t, e, r) {
                    if (r || 2 == arguments.length)
                        for (var s, i = 0, n = e.length; i < n; i++) (!s && i in e) || (s || (s = Array.prototype.slice.call(e, 0, i)), (s[i] = e[i]));
                    return t.concat(s || Array.prototype.slice.call(e));
                },
                o = (function () {
                    function t() {}
                    return (
                        (t.prototype.active = function () {
                            return s.l;
                        }),
                        (t.prototype.with = function (t, e, r) {
                            for (var s = [], o = 3; o < arguments.length; o++) s[o - 3] = arguments[o];
                            return e.call.apply(e, n([r], i(s), !1));
                        }),
                        (t.prototype.bind = function (t, e) {
                            return e;
                        }),
                        (t.prototype.enable = function () {
                            return this;
                        }),
                        (t.prototype.disable = function () {
                            return this;
                        }),
                        t
                    );
                })(),
                a = r(39160),
                c = r(58785),
                l = function (t, e) {
                    var r = 'function' == typeof Symbol && t[Symbol.iterator];
                    if (!r) return t;
                    var s,
                        i,
                        n = r.call(t),
                        o = [];
                    try {
                        for (; (void 0 === e || e-- > 0) && !(s = n.next()).done;) o.push(s.value);
                    } catch (t) {
                        i = { error: t };
                    } finally {
                        try {
                            s && !s.done && (r = n.return) && r.call(n);
                        } finally {
                            if (i) throw i.error;
                        }
                    }
                    return o;
                },
                u = function (t, e, r) {
                    if (r || 2 == arguments.length)
                        for (var s, i = 0, n = e.length; i < n; i++) (!s && i in e) || (s || (s = Array.prototype.slice.call(e, 0, i)), (s[i] = e[i]));
                    return t.concat(s || Array.prototype.slice.call(e));
                },
                h = 'context',
                p = new o(),
                d = (function () {
                    function t() {}
                    return (
                        (t.getInstance = function () {
                            return (this._instance || (this._instance = new t()), this._instance);
                        }),
                        (t.prototype.setGlobalContextManager = function (t) {
                            return (0, a.$G)(h, t, c.K.instance());
                        }),
                        (t.prototype.active = function () {
                            return this._getContextManager().active();
                        }),
                        (t.prototype.with = function (t, e, r) {
                            for (var s, i = [], n = 3; n < arguments.length; n++) i[n - 3] = arguments[n];
                            return (s = this._getContextManager()).with.apply(s, u([t, e, r], l(i), !1));
                        }),
                        (t.prototype.bind = function (t, e) {
                            return this._getContextManager().bind(t, e);
                        }),
                        (t.prototype._getContextManager = function () {
                            return (0, a.mS)(h) || p;
                        }),
                        (t.prototype.disable = function () {
                            (this._getContextManager().disable(), (0, a.kv)(h, c.K.instance()));
                        }),
                        t
                    );
                })();
        },
        65143: (t, e, r) => {
            'use strict';
            r.d(e, { h: () => s });
            class s {
                sinks;
                constructor(t) {
                    this.sinks = [...t];
                }
                connect() {
                    for (let t of this.sinks) t.connect();
                }
                send(t, e) {
                    for (let r of this.sinks) r.send(t, e);
                }
                dispose() {
                    for (let t of this.sinks) t.dispose();
                }
            }
        },
        65954: (t, e, r) => {
            'use strict';
            r.d(e, { c: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async progressSync(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/sync',
                            this.createHttpOptions({
                                timeoutKey: 'progressSync',
                                params: t,
                                json: { lastSyncTimestamp: t.lastSyncTimestamp, trackStreams: t.trackStreams },
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async markAlbumFinished(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-album-finished',
                            this.createHttpOptions({
                                timeoutKey: 'markAlbumFinished',
                                params: t,
                                searchParams: (0, i.P)({ albumId: t.albumId }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async markAlbumUnfinished(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-album-unfinished',
                            this.createHttpOptions({
                                timeoutKey: 'markAlbumUnfinished',
                                params: t,
                                searchParams: (0, i.P)({ albumId: t.albumId }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async markFinished(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-finished',
                            this.createHttpOptions({
                                timeoutKey: 'markFinished',
                                params: t,
                                searchParams: (0, i.P)({ trackId: t.trackId }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async markUnfinished(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-unfinished',
                            this.createHttpOptions({
                                timeoutKey: 'markUnfinished',
                                params: t,
                                searchParams: (0, i.P)({ trackId: t.trackId }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async progressSaveCurrent(t, e) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/save-current',
                            this.createHttpOptions({
                                timeoutKey: 'progressSaveCurrent',
                                params: t,
                                searchParams: (0, i.P)({
                                    trackId: t.trackId,
                                    positionSec: t.positionSec,
                                    trackLengthSec: t.trackLengthSec,
                                    finished: t.finished,
                                    timestamp: t.timestamp,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        66832: (t, e, r) => {
            'use strict';
            r.d(e, { G: () => i, P: () => s });
            class s {
                emit(t) {}
                enabled() {
                    return !1;
                }
            }
            let i = new s();
        },
        67272: (t, e, r) => {
            'use strict';
            r.d(e, { n: () => a, r: () => c });
            var s = r(28961),
                i = r(12990),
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
            function c() {
                let t = a();
                if (
                    ((t.internalLogger = i.K9.getLogger('otel-sdk')),
                    (t.internalMeter = s.q.getMeter('otel-sdk')),
                    (t.getLogger = (t) => i.K9.getLogger(t)),
                    (t.sdkReady = !0),
                    t.onReadyCallbacks?.length)
                ) {
                    let e = { logger: t.internalLogger, meter: t.internalMeter };
                    for (let r of t.onReadyCallbacks) 'function' == typeof r && r(e);
                    t.onReadyCallbacks.length = 0;
                }
            }
        },
        70844: (t, e, r) => {
            'use strict';
            r.d(e, { a: () => o });
            var s = r(43297),
                i = (function () {
                    function t(t) {
                        ((this.observableValue = (0, s.vP)(t)), (this.prevValueByListener = new Map()));
                    }
                    return (
                        Object.defineProperty(t.prototype, 'value', {
                            get: function () {
                                return this.observableValue.value;
                            },
                            set: function (t) {
                                this.observableValue.value = t;
                            },
                            enumerable: !1,
                            configurable: !0,
                        }),
                        (t.prototype.onChange = function (t, e) {
                            var r = this;
                            void 0 === e && (e = { skipFirstChange: !1 });
                            var s = !0;
                            return (
                                this.prevValueByListener.has(t) || this.prevValueByListener.set(t, void 0),
                                this.observableValue.subscribe(function (i) {
                                    if (i !== r.prevValueByListener.get(t)) {
                                        if (e.skipFirstChange && s) {
                                            s = !1;
                                            return;
                                        }
                                        (r.prevValueByListener.set(t, i), t(i));
                                    }
                                })
                            );
                        }),
                        t
                    );
                })();
            !(function () {
                function t(t) {
                    ((this.observableValue = (0, s.EW)(t)), (this.prevValueByListener = new Map()));
                }
                (Object.defineProperty(t.prototype, 'value', {
                    get: function () {
                        return this.observableValue.value;
                    },
                    enumerable: !1,
                    configurable: !0,
                }),
                    (t.prototype.onChange = function (t, e) {
                        var r = this;
                        void 0 === e && (e = { skipFirstChange: !1 });
                        var s = !0;
                        return (
                            this.prevValueByListener.has(t) || this.prevValueByListener.set(t, void 0),
                            this.observableValue.subscribe(function (i) {
                                if (i !== r.prevValueByListener.get(t)) {
                                    if (e.skipFirstChange && s) {
                                        s = !1;
                                        return;
                                    }
                                    (r.prevValueByListener.set(t, i), t(i));
                                }
                            })
                        );
                    }));
            })();
            let n = 'counter',
                o = () => {
                    let t = null,
                        e = new i(!1),
                        r = [];
                    return {
                        isLoaded: e,
                        init: (s) => {
                            if ('undefined' != typeof window && void 0 !== window.Ya?.Metrika2 && !e.value)
                                try {
                                    var i;
                                    ((t = new window.Ya.Metrika2({ ...s })),
                                        (e.value = !0),
                                        (i = t),
                                        r.forEach((t) => {
                                            t(i);
                                        }),
                                        (r.length = 0));
                                } catch (t) {
                                    ('string' == typeof t || t instanceof Error) && s.logger.error(t);
                                }
                        },
                        count: (e, s = n) => {
                            t
                                ? t.params({ [s]: e })
                                : r.push((t) => {
                                      t.params({ [s]: e });
                                  });
                        },
                        hit: (e) => {
                            t
                                ? t.hit(e)
                                : r.push((t) => {
                                      t.hit(e);
                                  });
                        },
                        reachGoal: (e, s) => {
                            if (!t) return void r.push((t) => t.reachGoal(e, s));
                            t.reachGoal(e, s);
                        },
                    };
                };
            r(53548);
        },
        72337: (t, e, r) => {
            'use strict';
            var s, i;
            (r.d(e, { O: () => s, n: () => i }),
                (function (t) {
                    ((t.COUNTER = 'COUNTER'),
                        (t.GAUGE = 'GAUGE'),
                        (t.HISTOGRAM = 'HISTOGRAM'),
                        (t.UP_DOWN_COUNTER = 'UP_DOWN_COUNTER'),
                        (t.OBSERVABLE_COUNTER = 'OBSERVABLE_COUNTER'),
                        (t.OBSERVABLE_GAUGE = 'OBSERVABLE_GAUGE'),
                        (t.OBSERVABLE_UP_DOWN_COUNTER = 'OBSERVABLE_UP_DOWN_COUNTER'));
                })(s || (s = {})),
                (function (t) {
                    ((t[(t.HISTOGRAM = 0)] = 'HISTOGRAM'),
                        (t[(t.EXPONENTIAL_HISTOGRAM = 1)] = 'EXPONENTIAL_HISTOGRAM'),
                        (t[(t.GAUGE = 2)] = 'GAUGE'),
                        (t[(t.SUM = 3)] = 'SUM'));
                })(i || (i = {})));
        },
        72886: (t, e, r) => {
            'use strict';
            r.d(e, { Ac: () => _, Dq: () => g });
            var s = (function () {
                    var t = function (e, r) {
                        return (t =
                            Object.setPrototypeOf ||
                            ({ __proto__: [] } instanceof Array &&
                                function (t, e) {
                                    t.__proto__ = e;
                                }) ||
                            function (t, e) {
                                for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
                            })(e, r);
                    };
                    return function (e, r) {
                        if ('function' != typeof r && null !== r) throw TypeError('Class extends value ' + String(r) + ' is not a constructor or null');
                        function s() {
                            this.constructor = e;
                        }
                        (t(e, r), (e.prototype = null === r ? Object.create(r) : ((s.prototype = r.prototype), new s())));
                    };
                })(),
                i = (function () {
                    function t() {}
                    return (
                        (t.prototype.createGauge = function (t, e) {
                            return f;
                        }),
                        (t.prototype.createHistogram = function (t, e) {
                            return y;
                        }),
                        (t.prototype.createCounter = function (t, e) {
                            return m;
                        }),
                        (t.prototype.createUpDownCounter = function (t, e) {
                            return C;
                        }),
                        (t.prototype.createObservableGauge = function (t, e) {
                            return b;
                        }),
                        (t.prototype.createObservableCounter = function (t, e) {
                            return w;
                        }),
                        (t.prototype.createObservableUpDownCounter = function (t, e) {
                            return v;
                        }),
                        (t.prototype.addBatchObservableCallback = function (t, e) {}),
                        (t.prototype.removeBatchObservableCallback = function (t) {}),
                        t
                    );
                })(),
                n = function () {},
                o = (function (t) {
                    function e() {
                        return (null !== t && t.apply(this, arguments)) || this;
                    }
                    return (s(e, t), (e.prototype.add = function (t, e) {}), e);
                })(n),
                a = (function (t) {
                    function e() {
                        return (null !== t && t.apply(this, arguments)) || this;
                    }
                    return (s(e, t), (e.prototype.add = function (t, e) {}), e);
                })(n),
                c = (function (t) {
                    function e() {
                        return (null !== t && t.apply(this, arguments)) || this;
                    }
                    return (s(e, t), (e.prototype.record = function (t, e) {}), e);
                })(n),
                l = (function (t) {
                    function e() {
                        return (null !== t && t.apply(this, arguments)) || this;
                    }
                    return (s(e, t), (e.prototype.record = function (t, e) {}), e);
                })(n),
                u = (function () {
                    function t() {}
                    return ((t.prototype.addCallback = function (t) {}), (t.prototype.removeCallback = function (t) {}), t);
                })(),
                h = (function (t) {
                    function e() {
                        return (null !== t && t.apply(this, arguments)) || this;
                    }
                    return (s(e, t), e);
                })(u),
                p = (function (t) {
                    function e() {
                        return (null !== t && t.apply(this, arguments)) || this;
                    }
                    return (s(e, t), e);
                })(u),
                d = (function (t) {
                    function e() {
                        return (null !== t && t.apply(this, arguments)) || this;
                    }
                    return (s(e, t), e);
                })(u),
                g = new i(),
                m = new o(),
                f = new c(),
                y = new l(),
                C = new a(),
                w = new h(),
                b = new p(),
                v = new d();
            function _() {
                return g;
            }
        },
        73267: (t, e, r) => {
            'use strict';
            r.d(e, { i: () => C, r: () => b, s: () => y, t: () => v, u: () => f });
            var s = r(89525),
                i = r(84625),
                n = r(91618),
                o = r(77107),
                a = r(62413);
            class c {
                _exporter;
                _shutdownOnce;
                _unresolvedExports;
                constructor(t) {
                    ((this._exporter = t), (this._shutdownOnce = new i.I(this._shutdown, this)), (this._unresolvedExports = new Set()));
                }
                onEmit(t, e) {
                    if (this._shutdownOnce.isCalled) return;
                    let r = () =>
                        n.mM
                            ._export(this._exporter, [t])
                            .then((t) => {
                                t.code !== o.V.SUCCESS && (0, a.s)(t.error ?? Error(`SimpleLogRecordProcessor: log record export failed (status ${t})`));
                            })
                            .catch(a.s);
                    if (t.resource.asyncAttributesPending) {
                        let e = t.resource.waitForAsyncAttributes?.().then(() => (this._unresolvedExports.delete(e), r()), a.s);
                        null != e && this._unresolvedExports.add(e);
                    } else r();
                }
                async forceFlush() {
                    await Promise.all(Array.from(this._unresolvedExports));
                }
                shutdown() {
                    return this._shutdownOnce.call();
                }
                _shutdown() {
                    return this._exporter.shutdown();
                }
            }
            var l = r(95855),
                u = r(85853),
                h = r(51342);
            async function p(t) {
                let e = [];
                for (let r = 0, s = t.length; r < s; r++) {
                    let s = t[r];
                    s.resource.asyncAttributesPending && s.resource.waitForAsyncAttributes && e.push(s.resource.waitForAsyncAttributes());
                }
                null != e && e.length > 0 && (await Promise.all(e));
            }
            class d {
                _exportCompleted;
                _exportScheduledPromise;
                _exportScheduledResolve;
                constructor(t, e, r) {
                    ((this._exportScheduledPromise = new Promise((t) => {
                        this._exportScheduledResolve = t;
                    })),
                        (this._exportCompleted = this._executeExport(t, e, r)));
                }
                get exportCompleted() {
                    return this._exportCompleted;
                }
                get exportScheduled() {
                    return this._exportScheduledPromise;
                }
                async _executeExport(t, e, r) {
                    try {
                        (await p(e), await l._.with((0, h.M1)(l._.active()), async () => this._exportWithTimeout(t, e, r)));
                    } catch (t) {
                        ((0, a.s)(t), this._exportScheduledResolve());
                    }
                }
                async _exportWithTimeout(t, e, r) {
                    return new Promise((s, i) => {
                        let n = setTimeout(() => {
                            i(Error('Timeout'));
                        }, r);
                        (t.export(e, (t) => {
                            (clearTimeout(n), t.code === o.V.SUCCESS ? s() : i(t.error ?? Error('BatchLogRecordProcessor: log record export failed')));
                        }),
                            this._exportScheduledResolve());
                    });
                }
            }
            class g {
                _maxExportBatchSize;
                _maxQueueSize;
                _scheduledDelayMillis;
                _exportTimeoutMillis;
                _exporter;
                _currentExport = null;
                _finishedLogRecords = [];
                _timer;
                _shutdownOnce;
                _flushing = !1;
                constructor(t, e) {
                    ((this._exporter = t),
                        (this._maxExportBatchSize = e?.maxExportBatchSize ?? 512),
                        (this._maxQueueSize = e?.maxQueueSize ?? 2048),
                        (this._scheduledDelayMillis = e?.scheduledDelayMillis ?? 5e3),
                        (this._exportTimeoutMillis = e?.exportTimeoutMillis ?? 3e4),
                        (this._shutdownOnce = new i.I(this._shutdown, this)),
                        this._maxExportBatchSize > this._maxQueueSize &&
                            (u.s.warn(
                                'BatchLogRecordProcessor: maxExportBatchSize must be smaller or equal to maxQueueSize, setting maxExportBatchSize to match maxQueueSize',
                            ),
                            (this._maxExportBatchSize = this._maxQueueSize)));
                }
                onEmit(t) {
                    this._shutdownOnce.isCalled || this._addToBuffer(t);
                }
                forceFlush() {
                    return this._shutdownOnce.isCalled ? this._shutdownOnce.promise : this._flushAll();
                }
                _addToBuffer(t) {
                    this._finishedLogRecords.length >= this._maxQueueSize || (this._finishedLogRecords.push(t), this._maybeStartTimer());
                }
                shutdown() {
                    return this._shutdownOnce.call();
                }
                async _shutdown() {
                    (this.onShutdown(), await this._flushAll(), await this._exporter.shutdown());
                }
                async _flushAll() {
                    if (this._flushing) return;
                    this._flushing = !0;
                    let t = this._finishedLogRecords;
                    for (
                        this._finishedLogRecords = [],
                            this._clearTimer(),
                            null !== this._currentExport && (await this._exporter.forceFlush(), await this._currentExport.exportCompleted, (this._currentExport = null));
                        t.length > 0;
                    ) {
                        let e;
                        t.length <= this._maxExportBatchSize ? ((e = t), (t = [])) : (e = t.splice(0, this._maxExportBatchSize));
                        let r = new d(this._exporter, e, this._exportTimeoutMillis);
                        this._currentExport = r;
                        try {
                            (await r.exportScheduled, await this._exporter.forceFlush(), await r.exportCompleted);
                        } catch (t) {
                            (0, a.s)(t);
                        } finally {
                            this._currentExport = null;
                        }
                    }
                    ((this._flushing = !1), this._maybeStartTimer());
                }
                _extractBatch() {
                    if (0 === this._finishedLogRecords.length) return null;
                    if (!(this._finishedLogRecords.length <= this._maxExportBatchSize)) return this._finishedLogRecords.splice(0, this._maxExportBatchSize);
                    {
                        let t = this._finishedLogRecords;
                        return ((this._finishedLogRecords = []), t);
                    }
                }
                _exportOneBatch() {
                    this._clearTimer();
                    let t = this._extractBatch();
                    if (null === t) return;
                    let e = new d(this._exporter, t, this._exportTimeoutMillis);
                    ((this._currentExport = e),
                        e.exportCompleted
                            .then(() => {
                                ((this._currentExport = null), this._maybeStartTimer());
                            })
                            .catch((t) => {
                                ((this._currentExport = null), (0, a.s)(t), this._maybeStartTimer());
                            }));
                }
                _maybeStartTimer() {
                    if (!this._shutdownOnce.isCalled && !this._flushing && 0 !== this._finishedLogRecords.length && null === this._currentExport) {
                        if (this._finishedLogRecords.length >= this._maxExportBatchSize) return void this._exportOneBatch();
                        void 0 === this._timer &&
                            ((this._timer = setTimeout(() => {
                                ((this._timer = void 0), this._exportOneBatch());
                            }, this._scheduledDelayMillis)),
                            'number' != typeof this._timer && this._timer.unref());
                    }
                }
                _clearTimer() {
                    void 0 !== this._timer && (clearTimeout(this._timer), (this._timer = void 0));
                }
            }
            class m extends g {
                _visibilityChangeListener;
                _pageHideListener;
                constructor(t, e) {
                    (super(t, e), this._onInit(e));
                }
                onShutdown() {
                    'undefined' != typeof document &&
                        (this._visibilityChangeListener && document.removeEventListener('visibilitychange', this._visibilityChangeListener),
                        this._pageHideListener && document.removeEventListener('pagehide', this._pageHideListener));
                }
                _onInit(t) {
                    t?.disableAutoFlushOnDocumentHide !== !0 &&
                        'undefined' != typeof document &&
                        ((this._visibilityChangeListener = () => {
                            'hidden' === document.visibilityState && this.forceFlush();
                        }),
                        (this._pageHideListener = () => {
                            this.forceFlush();
                        }),
                        document.addEventListener('visibilitychange', this._visibilityChangeListener),
                        document.addEventListener('pagehide', this._pageHideListener));
                }
            }
            var f = 'service.instance.id',
                y = 'host.name',
                C = 'deployment.environment.name',
                w = (t, e) =>
                    void 0 === e
                        ? t
                        : {
                              ...(t.enabled && { enabled: t.enabled.bind(t) }),
                              onEmit(r, i) {
                                  (r.severityNumber ?? s.F.UNSPECIFIED) >= e && t.onEmit(r, i);
                              },
                              forceFlush: () => t.forceFlush(),
                              shutdown: () => t.shutdown(),
                          },
                b = (t, e) => {
                    let { logRecordProcessor: r, minSeverity: s } = t;
                    if (r || ('logRecordProcessor' in t && void 0 === s)) return r && w(r, s);
                    if ('type' in t && 'none' === t.type) return;
                    let i = e(t),
                        { batch: n } = t;
                    return w(!1 === n ? new c(i) : new m(i, 'object' == typeof n ? n : void 0), s);
                },
                v = class {
                    constructor(t = {}) {
                        this.showAttributes = t.showAttributes ?? !1;
                    }
                    showAttributes;
                    logAnyValue(t) {
                        return 'object' == typeof t ? JSON.stringify(t) : t;
                    }
                    shutdown() {
                        return Promise.resolve();
                    }
                    forceFlush() {
                        return Promise.resolve();
                    }
                    createConsoleMethodByLevel(t = s.F.ERROR) {
                        return t < s.F.INFO ? 'debug' : t < s.F.WARN ? 'info' : t < s.F.ERROR ? 'warn' : 'error';
                    }
                };
        },
        73898: (t, e, r) => {
            'use strict';
            function s(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = arguments[e];
                    for (var s in r) t[s] = r[s];
                }
                return t;
            }
            r.d(e, { pL: () => n });
            var i = (function t(e, r) {
                function i(t, i, n) {
                    if ('undefined' != typeof document) {
                        ('number' == typeof (n = s({}, r, n)).expires && (n.expires = new Date(Date.now() + 864e5 * n.expires)),
                            n.expires && (n.expires = n.expires.toUTCString()),
                            (t = encodeURIComponent(t)
                                .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
                                .replace(/[()]/g, escape)));
                        var o = '';
                        for (var a in n) n[a] && ((o += '; ' + a), !0 !== n[a] && (o += '=' + n[a].split(';')[0]));
                        return (document.cookie = t + '=' + e.write(i, t) + o);
                    }
                }
                return Object.create(
                    {
                        set: i,
                        get: function (t) {
                            if ('undefined' != typeof document && (!arguments.length || t)) {
                                for (var r = document.cookie ? document.cookie.split('; ') : [], s = {}, i = 0; i < r.length; i++) {
                                    var n = r[i].split('='),
                                        o = n.slice(1).join('=');
                                    try {
                                        var a = decodeURIComponent(n[0]);
                                        if (((s[a] = e.read(o, a)), t === a)) break;
                                    } catch (t) {}
                                }
                                return t ? s[t] : s;
                            }
                        },
                        remove: function (t, e) {
                            i(t, '', s({}, e, { expires: -1 }));
                        },
                        withAttributes: function (e) {
                            return t(this.converter, s({}, this.attributes, e));
                        },
                        withConverter: function (e) {
                            return t(s({}, this.converter, e), this.attributes);
                        },
                    },
                    { attributes: { value: Object.freeze(r) }, converter: { value: Object.freeze(e) } },
                );
            })(
                {
                    read: function (t) {
                        return ('"' === t[0] && (t = t.slice(1, -1)), t.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent));
                    },
                    write: function (t) {
                        return encodeURIComponent(t).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent);
                    },
                },
                { path: '/' },
            );
            let n = (t) => {
                if (!(typeof window > 'u')) return i.get(t);
            };
        },
        74704: (t, e, r) => {
            'use strict';
            r.d(e, { t: () => c });
            var s = r(67272),
                i = class {
                    name;
                    options;
                    store = [];
                    sdkMetric;
                    type;
                    constructor(t, e, r) {
                        ((this.name = t), (this.options = r), (this.type = e));
                    }
                    add(t, e) {
                        if (this.sdkMetric) return void this.sdkMetric.add(t, e);
                        this.store.push({ value: t, attributes: e });
                    }
                    setSdkMetric(t) {
                        if (!this.sdkMetric) {
                            switch (this.type) {
                                case 'counter':
                                default:
                                    this.sdkMetric = t.createCounter(this.name, this.options);
                                    break;
                                case 'upDownCounter':
                                    this.sdkMetric = t.createUpDownCounter(this.name, this.options);
                            }
                            for (let t of this.store) this.sdkMetric.add(t.value, t.attributes);
                        }
                    }
                },
                n = class {
                    addCallback(t) {}
                    removeCallback(t) {}
                },
                o = class {
                    name;
                    options;
                    store = [];
                    sdkMetric;
                    type;
                    constructor(t, e, r) {
                        ((this.name = t), (this.options = r), (this.type = e));
                    }
                    record(t, e) {
                        if (this.sdkMetric) return void this.sdkMetric.record(t, e);
                        this.store.push({ value: t, attributes: e });
                    }
                    setSdkMetric(t) {
                        if (!this.sdkMetric) {
                            switch (this.type) {
                                case 'gauge':
                                default:
                                    this.sdkMetric = t.createGauge(this.name, this.options);
                                    break;
                                case 'histogram':
                                    this.sdkMetric = t.createHistogram(this.name, this.options);
                            }
                            for (let t of this.store) this.sdkMetric.record(t.value, t.attributes);
                        }
                    }
                },
                a = class {
                    createGauge(t, e) {
                        return new o(t, 'gauge', e);
                    }
                    createHistogram(t, e) {
                        return new o(t, 'histogram', e);
                    }
                    createCounter(t, e) {
                        return new i(t, 'counter', e);
                    }
                    createUpDownCounter(t, e) {
                        return new i(t, 'upDownCounter', e);
                    }
                    createObservableGauge(t, e) {
                        return new n();
                    }
                    createObservableCounter(t, e) {
                        return new n();
                    }
                    createObservableUpDownCounter(t, e) {
                        return new n();
                    }
                    addBatchObservableCallback(t, e) {}
                    removeBatchObservableCallback(t) {}
                },
                c = class {
                    internalMeter;
                    state;
                    customMetrics = [];
                    constructor() {
                        if (((this.state = (0, s.n)()), this.state.internalMeter && this.state.sdkReady)) {
                            this.internalMeter = this.state.internalMeter;
                            return;
                        }
                        ((this.internalMeter = new a()), this.state.onReadyCallbacks?.push(({ meter: t }) => this.setInternalMeter(t)));
                    }
                    setInternalMeter(t) {
                        for (let e of ((this.internalMeter = t), this.customMetrics)) e.setSdkMetric(t);
                    }
                    createRateCounter(t, e) {
                        let r = this.internalMeter.createCounter(t, e);
                        return (r instanceof i && this.customMetrics.push(r), r);
                    }
                    createCounter(t, e) {
                        let r = this.internalMeter.createUpDownCounter(t, e);
                        return (r instanceof i && this.customMetrics.push(r), r);
                    }
                    createHistogram(t, e) {
                        let r = this.internalMeter.createHistogram(t, e);
                        return (r instanceof o && this.customMetrics.push(r), r);
                    }
                    createGauge(t, e) {
                        let r = this.internalMeter.createGauge(t, e);
                        return (r instanceof o && this.customMetrics.push(r), r);
                    }
                    createUpDownCounter(t, e) {
                        let r = this.internalMeter.createUpDownCounter(t, e);
                        return (r instanceof i && this.customMetrics.push(r), r);
                    }
                    createObservableGauge(t, e) {
                        return this.internalMeter.createObservableGauge(t, e);
                    }
                    createObservableRateCounter(t, e) {
                        return this.internalMeter.createObservableCounter(t, e);
                    }
                    createObservableCounter(t, e) {
                        return this.internalMeter.createObservableUpDownCounter(t, e);
                    }
                    createObservableUpDownCounter(t, e) {
                        return this.internalMeter.createObservableUpDownCounter(t, e);
                    }
                    addBatchObservableCallback(t, e) {
                        return this.internalMeter.addBatchObservableCallback(t, e);
                    }
                    removeBatchObservableCallback(t, e) {
                        return this.internalMeter.removeBatchObservableCallback(t, e);
                    }
                };
        },
        75232: (t, e, r) => {
            'use strict';
            r.d(e, { T: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getPlaylist(t, e) {
                    // for PulseSync: BEGIN capture native playlist metadata for addon publication
                    let pulseSyncEntity = await (
                        await this.httpClient.get(
                            `playlist/${t.playlistUuid}`,
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylist',
                                params: t,
                                searchParams: (0, i.P)({
                                    resumeStream: t.resumeStream,
                                    richTracks: t.richTracks,
                                    trackPlayCounts: t.trackPlayCounts,
                                    withSimilarsLikesCount: t.withSimilarsLikesCount,
                                    page: t.page,
                                    pageSize: t.pageSize,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                    // for PulseSync: END capture native playlist metadata for addon publication
                    // for PulseSync: BEGIN publish playlist page metadata to addons
                    return (window.pulsesyncApi?.publishPageEntity?.('playlist', pulseSyncEntity), pulseSyncEntity);
                    // for PulseSync: END publish playlist page metadata to addons
                }
                async getSimilarEntities(t, e) {
                    return (
                        await this.httpClient.get(
                            `playlist/${t.playlistUuid}/similar-entities`,
                            this.createHttpOptions({ timeoutKey: 'getSimilarEntities', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        75675: (t, e, r) => {
            'use strict';
            r.d(e, { ug: () => s });
            let s = performance;
        },
        75994: (t, e, r) => {
            'use strict';
            r.d(e, { cm: () => s.c });
            var s = r(23877);
            r(74021);
        },
        76064: (t, e, r) => {
            'use strict';
            r.d(e, { V: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getUserSlides(t, e) {
                    return (
                        await this.httpClient.get(
                            'recap-slides/user',
                            this.createHttpOptions({ timeoutKey: 'getUserSlides', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getArtistSlides(t, e) {
                    return (
                        await this.httpClient.get(
                            `recap-slides/artist/${t.artistId}`,
                            this.createHttpOptions({ timeoutKey: 'getArtistSlides', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getPodcastSlides(t, e) {
                    return (
                        await this.httpClient.get(
                            `recap-slides/podcast/${t.podcastId}`,
                            this.createHttpOptions({ timeoutKey: 'getPodcastSlides', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getSpecialSlides(t, e) {
                    return (
                        await this.httpClient.get(
                            `recap-slides/special/${t.campaignId}`,
                            this.createHttpOptions({ timeoutKey: 'getSpecialSlides', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getKidsSlides(t, e) {
                    return (
                        await this.httpClient.get(
                            'recap-slides/kids',
                            this.createHttpOptions({ timeoutKey: 'getKidsSlides', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        76394: (t, e, r) => {
            'use strict';
            r.d(e, { O: () => n });
            var s = r(91426),
                i = r(9666);
            class n extends i.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getTabConfig(t, e) {
                    let r = await this.httpClient.get(
                        'concerts/tab-config',
                        this.createHttpOptions({ timeoutKey: 'getTabConfig', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                    return await r.json();
                }
                async getFeed(t, e) {
                    let r = await this.httpClient.get(
                        'concerts/feed',
                        this.createHttpOptions({
                            timeoutKey: 'getFeed',
                            params: t,
                            searchParams: (0, s.P)({ locations: t.locations }),
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                    return await r.json();
                }
                async getInfo(t, e) {
                    let r = await this.httpClient.get(
                        `concerts/${t.concertId}/info`,
                        this.createHttpOptions({ timeoutKey: 'getInfo', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                    return await r.json();
                }
                async getSkeleton(t, e) {
                    return (
                        await this.httpClient.get(
                            `concerts/${t.concertId}/skeletons/${t.skeletonId}`,
                            this.createHttpOptions({ timeoutKey: 'getSkeleton', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getConcertsDetails(t, e) {
                    return (
                        await this.httpClient.get(
                            `concerts/details/${t.type}/${t.id}`,
                            this.createHttpOptions({
                                timeoutKey: 'getConcertsDetails',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ locations: t.locations }),
                            }),
                        )
                    ).json();
                }
                async getLocations(t, e) {
                    return (
                        await this.httpClient.get(
                            'concerts/locations',
                            this.createHttpOptions({ timeoutKey: 'getLocations', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        76704: (t, e, r) => {
            'use strict';
            r.d(e, { IP: () => l, YA: () => c, hX: () => a });
            var s = r(63695),
                i = r(355),
                n = /^([0-9a-f]{32})$/i,
                o = /^[0-9a-f]{16}$/i;
            function a(t) {
                return n.test(t) && t !== s.RH;
            }
            function c(t) {
                var e;
                return a(t.traceId) && ((e = t.spanId), o.test(e) && e !== s.w9);
            }
            function l(t) {
                return new i.d(t);
            }
        },
        77096: (t, e, r) => {
            'use strict';
            r.d(e, { E$: () => l, HZ: () => c, Mb: () => n, UX: () => a, aJ: () => p, aO: () => h, d6: () => o, oJ: () => s, qV: () => u, wL: () => i });
            var s = 'error.type',
                i = 'exception.message',
                n = 'exception.stacktrace',
                o = 'exception.type',
                a = 'service.name',
                c = 'service.version',
                l = 'telemetry.sdk.language',
                u = 'webjs',
                h = 'telemetry.sdk.name',
                p = 'telemetry.sdk.version';
        },
        77107: (t, e, r) => {
            'use strict';
            var s;
            (r.d(e, { V: () => s }),
                (function (t) {
                    ((t[(t.SUCCESS = 0)] = 'SUCCESS'), (t[(t.FAILED = 1)] = 'FAILED'));
                })(s || (s = {})));
        },
        77728: (t, e, r) => {
            'use strict';
            function s(t, e) {
                let r = { attributes: n(t.attributes, e), droppedAttributesCount: 0 },
                    s = t.schemaUrl;
                return (s && '' !== s && (r.schemaUrl = s), r);
            }
            function i(t) {
                return { name: t.name, version: t.version };
            }
            function n(t, e) {
                return Object.keys(t).map((r) => o(r, t[r], e));
            }
            function o(t, e, r) {
                return { key: t, value: a(e, r) };
            }
            function a(t, e) {
                let r = typeof t;
                if ('string' === r) return { stringValue: t };
                if ('number' === r) return Number.isInteger(t) ? { intValue: t } : { doubleValue: t };
                if ('boolean' === r) return { boolValue: t };
                if (t instanceof Uint8Array) return { bytesValue: e.encodeUint8Array(t) };
                if (Array.isArray(t)) {
                    let r = Array(t.length);
                    for (let s = 0; s < t.length; s++) r[s] = a(t[s], e);
                    return { arrayValue: { values: r } };
                }
                if ('object' === r && null != t) {
                    let r = Object.keys(t),
                        s = Array(r.length);
                    for (let i = 0; i < r.length; i++) s[i] = { key: r[i], value: a(t[r[i]], e) };
                    return { kvlistValue: { values: s } };
                }
                return {};
            }
            r.d(e, { EB: () => o, Ff: () => a, Zg: () => s, Zs: () => n, d1: () => i });
        },
        79306: (t, e, r) => {
            'use strict';
            function s(t) {}
            function i(t) {}
            r.d(e, { HF: () => s, Jk: () => i });
        },
        82146: (t, e, r) => {
            'use strict';
            r.d(e, { U: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getLumen(t, e) {
                    return (
                        await this.httpClient.get(
                            'lumen',
                            this.createHttpOptions({
                                timeoutKey: 'getLumen',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, i.P)({ hash: t?.hash }),
                            }),
                        )
                    ).json();
                }
            }
        },
        83081: (t, e, r) => {
            'use strict';
            r.d(e, { M: () => p });
            var s = r(85853);
            class i {
                _transport;
                constructor(t) {
                    this._transport = t;
                }
                retry(t, e, r) {
                    return new Promise((s, i) => {
                        setTimeout(() => {
                            this._transport.send(t, e).then(s, i);
                        }, r);
                    });
                }
                async send(t, e) {
                    let r = 5,
                        i = 1e3,
                        n = Date.now() + e,
                        o = await this._transport.send(t, e);
                    for (; 'retryable' === o.status && r > 0;) {
                        r--;
                        let e = Math.max(Math.min(i * (1 + (0.4 * Math.random() - 0.2)), 5e3), 0);
                        i *= 1.5;
                        let a = o.retryInMillis ?? e,
                            c = n - Date.now();
                        if (a > c) return (s.s.info(`Export retry time ${Math.round(a)}ms exceeds remaining timeout ${Math.round(c)}ms, not retrying further.`), o);
                        (s.s.verbose(`Scheduling export retry in ${Math.round(a)}ms`), (o = await this.retry(t, c, a)));
                    }
                    return (
                        'success' === o.status
                            ? s.s.verbose(`Export succeeded after ${5 - r} retry attempts.`)
                            : 'retryable' === o.status
                              ? s.s.info('Export failed after maximum retry attempts (5).')
                              : s.s.info(`Export failed with non-retryable error: ${o.error}`),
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
                constructor(t) {
                    this._concurrencyLimit = t;
                }
                pushPromise(t) {
                    if (this.hasReachedLimit()) throw Error('Concurrency Limit reached');
                    this._sendingPromises.push(t);
                    let e = () => {
                        let e = this._sendingPromises.indexOf(t);
                        this._sendingPromises.splice(e, 1);
                    };
                    t.then(e, e);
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
                constructor(t, e, r) {
                    (super(t), (this.data = r), (this.code = e));
                }
            }
            class c {
                _diagLogger;
                _transport;
                _serializer;
                _responseHandler;
                _promiseQueue;
                _timeout;
                constructor(t, e, r, i, n) {
                    ((this._transport = t),
                        (this._serializer = e),
                        (this._responseHandler = r),
                        (this._promiseQueue = i),
                        (this._timeout = n),
                        (this._diagLogger = s.s.createComponentLogger({ namespace: 'OTLPExportDelegate' })));
                }
                export(t, e) {
                    if ((this._diagLogger.debug('items to be sent', t), this._promiseQueue.hasReachedLimit()))
                        return void e({ code: o.V.FAILED, error: Error('Concurrent export limit reached') });
                    let r = this._serializer.serializeRequest(t);
                    if (null == r) return void e({ code: o.V.FAILED, error: Error('Nothing to send') });
                    this._promiseQueue.pushPromise(
                        this._transport.send(r, this._timeout).then(
                            (t) => {
                                if ('success' === t.status) {
                                    if (null != t.data)
                                        try {
                                            this._responseHandler.handleResponse(this._serializer.deserializeResponse(t.data));
                                        } catch (e) {
                                            this._diagLogger.warn(
                                                'Export succeeded but could not deserialize response - is the response specification compliant?',
                                                e,
                                                t.data,
                                            );
                                        }
                                    e({ code: o.V.SUCCESS });
                                    return;
                                }
                                if ('failure' === t.status && t.error) return void e({ code: o.V.FAILED, error: t.error });
                                'retryable' === t.status
                                    ? e({ code: o.V.FAILED, error: t.error ?? new a('Export failed with retryable status') })
                                    : e({ code: o.V.FAILED, error: new a('Export failed with unknown error') });
                            },
                            (t) => e({ code: o.V.FAILED, error: t }),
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
            let l = 0,
                u = 0;
            class h {
                _parameters;
                constructor(t) {
                    this._parameters = t;
                }
                async send(t, e) {
                    var r, i;
                    let n = new AbortController(),
                        o = setTimeout(() => n.abort(), e),
                        a = globalThis.fetch;
                    'function' == typeof a.__original && (a = a.__original);
                    let c = t.byteLength,
                        h = l + c > 61440,
                        p = u >= 9,
                        d = !h && !p;
                    d ? ((l += c), u++) : s.s.debug(`keepalive disabled: ${(c / 1024).toFixed(1)}KB payload, ${u} pending (${h ? 'size limit' : 'count limit'})`);
                    try {
                        let e = new URL(this._parameters.url),
                            i = await a(e.href, {
                                method: 'POST',
                                headers: await this._parameters.headers(),
                                body: t,
                                signal: n.signal,
                                keepalive: d,
                                mode: globalThis.location ? (globalThis.location.origin === e.origin ? 'same-origin' : 'cors') : 'no-cors',
                            });
                        if (i.status >= 200 && i.status <= 299) return (s.s.debug(`export response success (status: ${i.status})`), { status: 'success' });
                        if (((r = i.status), 429 === r || 502 === r || 503 === r || 504 === r)) {
                            s.s.warn(`export response retryable (status: ${i.status})`);
                            let t = i.headers.get('Retry-After'),
                                e = (function (t) {
                                    if (null == t) return;
                                    let e = Number.parseInt(t, 10);
                                    if (Number.isInteger(e)) return e > 0 ? 1e3 * e : -1;
                                    let r = new Date(t).getTime() - Date.now();
                                    return r >= 0 ? r : 0;
                                })(t);
                            return { status: 'retryable', retryInMillis: e };
                        }
                        return (
                            s.s.error(`export response failure (status: ${i.status})`),
                            { status: 'failure', error: Error(`Fetch request failed with non-retryable status ${i.status}`) }
                        );
                    } catch (t) {
                        if ((i = t) instanceof TypeError && !i.cause)
                            return (
                                s.s.warn(`export request retryable (network error: ${t})`),
                                { status: 'retryable', error: Error('Fetch request encountered a network error', { cause: t }) }
                            );
                        return (s.s.error(`export request failure (error: ${t})`), { status: 'failure', error: Error('Fetch request errored', { cause: t }) });
                    } finally {
                        (clearTimeout(o), d && ((l -= c), u--));
                    }
                }
                shutdown() {}
            }
            function p(t, e, r, o) {
                var a, l, u, p, d, g, m, f, y, C;
                return (
                    (m =
                        ((a = {
                            url: t.url,
                            timeoutMillis: t.timeoutMillis,
                            headers: (function (t) {
                                if ('function' == typeof t.headers) return t.headers;
                                var e = t.headers;
                                return null != e ? async () => e : void 0;
                            })(t),
                            concurrencyLimit: t.concurrencyLimit,
                        }),
                        {
                            ...((l = {}),
                            (u = { timeoutMillis: 1e4, concurrencyLimit: 30, compression: 'none', headers: async () => o, url: 'http://localhost:4318/' + r }),
                            {
                                timeoutMillis: (function (t) {
                                    if (Number.isFinite(t) && t > 0) return t;
                                    throw Error(`Configuration: timeoutMillis is invalid, expected number greater than 0 (actual: '${t}')`);
                                })(a.timeoutMillis ?? l.timeoutMillis ?? u.timeoutMillis),
                                concurrencyLimit: a.concurrencyLimit ?? l.concurrencyLimit ?? u.concurrencyLimit,
                                compression: a.compression ?? l.compression ?? u.compression,
                            }),
                            headers:
                                ((p = a.headers),
                                (d = l.headers),
                                (g = u.headers),
                                async () => {
                                    let t = { ...(await g()) },
                                        e = {};
                                    return (
                                        null != d && Object.assign(e, await d()),
                                        null != p &&
                                            Object.assign(
                                                e,
                                                (function (t) {
                                                    let e = {};
                                                    return (
                                                        Object.entries(t ?? {}).forEach(([t, r]) => {
                                                            void 0 !== r ? (e[t] = String(r)) : s.s.warn(`Header "${t}" has invalid value (${r}) and will be ignored`);
                                                        }),
                                                        e
                                                    );
                                                })(await p()),
                                            ),
                                        Object.assign(e, t)
                                    );
                                }),
                            url:
                                (function (t) {
                                    if (null != t)
                                        try {
                                            let e = globalThis.location?.href;
                                            return new URL(t, e).href;
                                        } catch {
                                            throw Error(`Configuration: Could not parse user-provided export URL: '${t}'`);
                                        }
                                })(a.url) ??
                                l.url ??
                                u.url,
                        })),
                    (f = e),
                    (y = { transport: new i({ transport: new h(m) }.transport), serializer: f, promiseHandler: new n(m.concurrencyLimit) }),
                    (C = { timeout: m.timeoutMillis }),
                    new c(
                        y.transport,
                        y.serializer,
                        {
                            handleResponse(t) {
                                null != t &&
                                    Object.prototype.hasOwnProperty.call(t, 'partialSuccess') &&
                                    null != t.partialSuccess &&
                                    0 !== Object.keys(t.partialSuccess).length &&
                                    s.s.warn('Received Partial Success response:', JSON.stringify(t.partialSuccess));
                            },
                        },
                        y.promiseHandler,
                        C.timeout,
                    )
                );
            }
        },
        83190: (t, e, r) => {
            'use strict';
            r.d(e, { w: () => n });
            var s = r(9666),
                i = r(42028);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async createRoom(t, e) {
                    return (
                        await this.httpClient.post(
                            'wave/rooms',
                            this.createHttpOptions({ timeoutKey: 'createRoom', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getRooms(t, e) {
                    return (
                        await this.httpClient.get(
                            'wave/rooms',
                            this.createHttpOptions({ timeoutKey: 'getRooms', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getRoomById(t, e) {
                    return (
                        await this.httpClient.get(
                            `wave/rooms/${t.roomId}`,
                            this.createHttpOptions({ timeoutKey: 'getRoomById', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async resolveRoomBySeeds(t, e) {
                    return (
                        await this.httpClient.put(
                            'wave/rooms/resolve',
                            this.createHttpOptions({
                                timeoutKey: 'resolveRoomBySeeds',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                json: (0, i.F)({ seeds: t.seeds }),
                            }),
                        )
                    ).json();
                }
                async editRoom(t, e) {
                    let r = (0, i.F)({ name: t.name });
                    return (
                        await this.httpClient.put(
                            `wave/rooms/${t.roomId}`,
                            this.createHttpOptions({ timeoutKey: 'editRoom', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async enterRoom(t, e) {
                    return (
                        await this.httpClient.put(
                            `wave/rooms/${t.roomId}/enter`,
                            this.createHttpOptions({ timeoutKey: 'enterRoom', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async exitRoom(t, e) {
                    await this.httpClient.put(
                        `wave/rooms/${t.roomId}/exit`,
                        this.createHttpOptions({ timeoutKey: 'exitRoom', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                }
                async getWavesBatch(t, e) {
                    return (
                        await this.httpClient.put(
                            'wave/v1/waves/get-batch',
                            this.createHttpOptions({
                                timeoutKey: 'getWavesBatch',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                json: (0, i.F)({ waves: t.waves }),
                            }),
                        )
                    ).json();
                }
                async createShare(t, e) {
                    return (
                        await this.httpClient.put(
                            'wave/v1/shares',
                            this.createHttpOptions({
                                timeoutKey: 'createShare',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                json: (0, i.F)({ seeds: t.seeds }),
                            }),
                        )
                    ).json();
                }
                async getShare(t, e) {
                    return (
                        await this.httpClient.get(
                            `wave/v1/shares/${encodeURIComponent(t.shareId)}`,
                            this.createHttpOptions({ timeoutKey: 'getShare', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        83318: (t, e, r) => {
            'use strict';
            r.d(e, { e: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getPlaylists(t, e) {
                    return (
                        await this.httpClient.get(
                            'playlists',
                            this.createHttpOptions({
                                timeoutKey: 'getPlaylists',
                                params: t,
                                searchParams: (0, i.P)({ resumeStream: t.resumeStream, page: t.page, pageSize: t.pageSize, playlistIds: t.playlistIds }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getPlaylistPersonal(t, e) {
                    return (
                        await this.httpClient.get(
                            `playlists/personal/${t.playlistId}`,
                            this.createHttpOptions({ timeoutKey: 'getPlaylistPersonal', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        83579: (t) => {
            function e() {}
            ((e.prototype = {
                on: function (t, e, r) {
                    var s = this.e || (this.e = {});
                    return ((s[t] || (s[t] = [])).push({ fn: e, ctx: r }), this);
                },
                once: function (t, e, r) {
                    var s = this;
                    function i() {
                        (s.off(t, i), e.apply(r, arguments));
                    }
                    return ((i._ = e), this.on(t, i, r));
                },
                emit: function (t) {
                    for (var e = [].slice.call(arguments, 1), r = ((this.e || (this.e = {}))[t] || []).slice(), s = 0, i = r.length; s < i; s++)
                        r[s].fn.apply(r[s].ctx, e);
                    return this;
                },
                off: function (t, e) {
                    var r = this.e || (this.e = {}),
                        s = r[t],
                        i = [];
                    if (s && e) for (var n = 0, o = s.length; n < o; n++) s[n].fn !== e && s[n].fn._ !== e && i.push(s[n]);
                    return (i.length ? (r[t] = i) : delete r[t], this);
                },
            }),
                (t.exports = e),
                (t.exports.TinyEmitter = e));
        },
        84554: (t, e, r) => {
            'use strict';
            r.d(e, { B: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getChartPodcasts(t, e) {
                    return (
                        await this.httpClient.get(
                            'chart/podcasts',
                            this.createHttpOptions({ timeoutKey: 'getChartPodcasts', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getChartPodcastsCategory(t, e) {
                    return (
                        await this.httpClient.get(
                            `chart/podcasts/category/${t.categoryId}`,
                            this.createHttpOptions({ timeoutKey: 'getChartPodcastsCategory', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        84625: (t, e, r) => {
            'use strict';
            r.d(e, { I: () => i });
            class s {
                _promise;
                _resolve;
                _reject;
                constructor() {
                    this._promise = new Promise((t, e) => {
                        ((this._resolve = t), (this._reject = e));
                    });
                }
                get promise() {
                    return this._promise;
                }
                resolve(t) {
                    this._resolve(t);
                }
                reject(t) {
                    this._reject(t);
                }
            }
            class i {
                _isCalled = !1;
                _deferred = new s();
                _callback;
                _that;
                constructor(t, e) {
                    ((this._callback = t), (this._that = e));
                }
                get isCalled() {
                    return this._isCalled;
                }
                get promise() {
                    return this._deferred.promise;
                }
                call(...t) {
                    if (!this._isCalled) {
                        this._isCalled = !0;
                        try {
                            Promise.resolve(this._callback.call(this._that, ...t)).then(
                                (t) => this._deferred.resolve(t),
                                (t) => this._deferred.reject(t),
                            );
                        } catch (t) {
                            this._deferred.reject(t);
                        }
                    }
                    return this._deferred.promise;
                }
            }
        },
        85853: (t, e, r) => {
            'use strict';
            r.d(e, { s: () => s });
            var s = r(58785).K.instance();
        },
        86076: (t, e, r) => {
            'use strict';
            r.d(e, { D: () => o });
            var s = r(9666),
                i = r(91426),
                n = r(42028);
            class o extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getPromotionsById(t, e) {
                    return (
                        await this.httpClient.get(
                            `feed/promotions/${t.promoId}`,
                            this.createHttpOptions({
                                timeoutKey: 'getPromotionsById',
                                params: t,
                                searchParams: (0, i.P)({ checkContent: t.checkContent }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getWizardGenres(t, e) {
                    return (
                        await this.httpClient.get(
                            'feed/wizard2-new/get-genres',
                            this.createHttpOptions({ timeoutKey: 'getWizardGenres', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getWizardArtistsByGenre(t, e) {
                    let r = (0, n.F)({
                        genre: t.genre,
                        showedArtists: t.showedArtists,
                        likedArtists: t.likedArtists,
                        unlikedArtists: t.unlikedArtists,
                        countOfNewArtists: t.countOfNewArtists,
                    });
                    return (
                        await this.httpClient.post(
                            'feed/wizard2-new/get-artists-by-genre',
                            this.createHttpOptions({ timeoutKey: 'getWizardArtistsByGenre', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async finishWizard(t, e) {
                    let r = (0, n.F)({ genre: t.genre, likedArtists: t.likedArtists, unlikedArtists: t.unlikedArtists });
                    await this.httpClient.post(
                        'feed/wizard2-new/finish',
                        this.createHttpOptions({ timeoutKey: 'finishWizard', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                }
                async infiniteFeed(t, e) {
                    return (
                        await this.httpClient.get(
                            'infinite-feed',
                            this.createHttpOptions({
                                timeoutKey: 'infiniteFeed',
                                params: t,
                                searchParams: (0, i.P)({ batchNumber: t.batchNumber, landingType: t.landingType, supportedBlocks: 'generic' }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        86387: (t, e, r) => {
            'use strict';
            r.d(e, { Y: () => O });
            let s = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/,
                i = new Set(['service', 'service.name', 'app.id']);
            function n(t = {}) {
                let e = new Map();
                for (let [r, s] of Object.entries(t))
                    if (!i.has(r)) {
                        if ('object' == typeof s && null !== s && !Array.isArray(s) && 'kind' in s && 'string' === s.kind) {
                            e.set(r, 'string');
                            continue;
                        }
                        if (!Array.isArray(s) || !s.every((t) => 'string' == typeof t))
                            throw TypeError(`Правило label ${r} должно быть массивом строк или объектом { kind: 'string' }`);
                        e.set(r, new Set(s.map((t) => t.trim())));
                    }
                return e;
            }
            var o = r(72337),
                a = r(23733);
            let c = ['millis', 'bytes', 'quantity'];
            function l(t) {
                if ('object' != typeof t || null === t) return;
                let { min: e, max: r, count: s } = t;
                if (!Number.isFinite(e) || !Number.isFinite(r) || e <= 0 || e >= r || !Number.isInteger(s) || s < 2 || s > 1e4) return;
                let i = [e],
                    n = r / e,
                    o = s - 1,
                    a = (function (t, e, r) {
                        if (!Number.isSafeInteger(t) || !Number.isSafeInteger(e)) return;
                        let s = Math.round((e / t) ** (1 / r));
                        if (s < 2) return;
                        let i = e;
                        for (let t = 0; t < r; t += 1) {
                            if (i % s != 0) return;
                            i /= s;
                        }
                        return i === t ? s : void 0;
                    })(e, r, o),
                    c = e;
                for (let t = 1; t < o; t += 1) {
                    let s = void 0 === a ? e * n ** (t / o) : c * a;
                    if (!Number.isFinite(s) || s <= c || s >= r) return;
                    (i.push(s), (c = s));
                }
                return (i.push(r), { profile: { min: e, max: r, count: s }, boundaries: i });
            }
            function u(t, e) {
                return t?.min === e.min && t?.max === e.max && t?.count === e.count;
            }
            function h(t) {
                let e = l({ min: 1, max: t, count: 20 });
                if (!e) throw Error('Некорректный профиль гистограммы по умолчанию');
                return e;
            }
            let p = { millis: h(6e4), bytes: h(0x4000000), quantity: h(1e4) };
            function d(t) {
                let e = { ...p },
                    r = [];
                for (let s of c) {
                    let i = t?.[s];
                    if (void 0 === i) continue;
                    let n = l(i);
                    if (void 0 === n) {
                        r.push({ kind: s, profile: i });
                        continue;
                    }
                    e[s] = n;
                }
                return { grids: e, invalidProfiles: r };
            }
            function g(t, e) {
                for (let { kind: r, profile: s } of e) t('Некорректный профиль бакетов репортёра', { kind: r, profile: s });
            }
            let m = { [o.O.COUNTER]: a.h.DELTA, [o.O.HISTOGRAM]: a.h.DELTA };
            class f {
                namesByService = new Map();
                routesByInternalName = new Map();
                register(t, e) {
                    let r = this.namesByService.get(t);
                    r || ((r = new Map()), this.namesByService.set(t, r));
                    let s = r.get(e);
                    if (void 0 !== s) return s;
                    let i = `tech_metric_${this.routesByInternalName.size + 1}`;
                    return (r.set(e, i), this.routesByInternalName.set(i, { service: t, publicName: e }), i);
                }
                resolve(t) {
                    return this.routesByInternalName.get(t);
                }
            }
            var y = r(77107),
                C = r(87125);
            function w(t) {
                return { code: y.V.FAILED, error: t instanceof Error ? t : Error(String(t)) };
            }
            class b {
                registry;
                transport;
                debugSink;
                pendingOperation = Promise.resolve();
                shutdownPromise;
                constructor(t, e, r) {
                    ((this.registry = t), (this.transport = e), (this.debugSink = r));
                }
                selectAggregationTemporality(t) {
                    return m[t] ?? a.h.CUMULATIVE;
                }
                export(t, e) {
                    if (this.shutdownPromise) return void e(w(Error('Транспорт метрик уже завершает работу')));
                    this.enqueue(this.exportServiceBatches.bind(this, t)).then(e, (t) => e(w(t)));
                }
                async forceFlush() {
                    await (this.shutdownPromise ?? this.enqueue(this.transport.forceFlush.bind(this.transport)));
                }
                async shutdown() {
                    ((this.shutdownPromise ??= this.enqueue(this.transport.shutdown.bind(this.transport))), await this.shutdownPromise);
                }
                async enqueue(t) {
                    let e = this.pendingOperation,
                        { promise: r, resolve: s } = Promise.withResolvers();
                    this.pendingOperation = r;
                    try {
                        return (await e, await t());
                    } finally {
                        s();
                    }
                }
                async exportServiceBatches(t) {
                    let e = { code: y.V.SUCCESS };
                    for (let r of this.splitByService(t)) {
                        this.reportDebugServiceBatch(r);
                        let t = await new Promise((t) => {
                            this.transport.export(r, t);
                        }).catch(w);
                        t.code === y.V.FAILED && (e = t);
                    }
                    return e;
                }
                reportDebugServiceBatch(t) {
                    try {
                        let e = this.debugSink?.(t);
                        void 0 !== e && Promise.resolve(e).catch(() => void 0);
                    } catch {}
                }
                splitByService(t) {
                    let { resource: e, scopeMetrics: r } = t,
                        s = new Map();
                    for (let { scope: t, metrics: e } of r) {
                        let r = new Map();
                        for (let t of e) {
                            let e = this.registry.resolve(t.descriptor.name);
                            if (!e) continue;
                            let s = r.get(e.service) ?? [];
                            (s.push({ ...t, descriptor: { ...t.descriptor, name: e.publicName } }), r.set(e.service, s));
                        }
                        for (let [e, i] of r) {
                            let r = s.get(e) ?? [];
                            (r.push({ scope: t, metrics: i }), s.set(e, r));
                        }
                    }
                    return Array.from(s, ([t, r]) => {
                        let s = { ...e.attributes };
                        return ((s['service.name'] = t), delete s['service.version'], { resource: (0, C.QZ)(s, { schemaUrl: e.schemaUrl }), scopeMetrics: r });
                    });
                }
            }
            var v = r(86650);
            class _ extends v.D {
                exporter;
                activeCollections = new Set();
                pendingFlush = Promise.resolve();
                constructor(t, e) {
                    (super({ exporter: t, exportIntervalMillis: e }), (this.exporter = t));
                }
                async collect(t) {
                    let e = super.collect(t);
                    this.activeCollections.add(e);
                    try {
                        return await e;
                    } finally {
                        this.activeCollections.delete(e);
                    }
                }
                async onForceFlush() {
                    let t = this.flushAfter(this.pendingFlush);
                    ((this.pendingFlush = t.catch(() => void 0)), await t);
                }
                async onShutdown() {
                    try {
                        await super.onShutdown();
                    } catch (t) {
                        throw (await this.exporter.shutdown().catch(() => void 0), t);
                    }
                }
                async flushAfter(t) {
                    (await t, await Promise.allSettled(this.activeCollections), await super.onForceFlush());
                }
            }
            class O {
                registry = new f();
                reporters = new Map();
                factoriesByKind;
                factories;
                attributes;
                diagnostics;
                sdkMetricsOptions;
                shutdownPromise;
                constructor({ meter: t, appId: e, transport: r, exportIntervalMillis: s = 12e4, isDebugBuild: i, debugSink: n, diagnostics: o }) {
                    ((this.factoriesByKind = (function (t) {
                        let e = (function (t) {
                                let e = new Map();
                                return {
                                    record({ registerMetric: r }, s, i, n) {
                                        let o = r(i),
                                            a = e.get(o);
                                        (a || ((a = t.createRateCounter(o)), e.set(o, a)), a.add(1, n));
                                    },
                                };
                            })(t),
                            r = (function (t) {
                                let e = new Map(),
                                    r = new Map();
                                return {
                                    configureReporter({ service: t, reportDiagnostic: r }, { buckets: s }) {
                                        if (void 0 === s) return void e.delete(t);
                                        let { grids: i, invalidProfiles: n } = d(s);
                                        return (e.set(t, i), n.length > 0 ? () => g(r, n) : void 0);
                                    },
                                    checkReporterOptions({ service: t, reportDiagnostic: r }, { buckets: s }) {
                                        if (void 0 === s) return;
                                        let i = e.get(t) ?? p,
                                            n = d(s);
                                        (c.some((t) => !u(i[t].profile, n.grids[t].profile)) && r('Профили бакетов уже заданы для репортёра'), g(r, n.invalidProfiles));
                                    },
                                    record({ service: s, registerMetric: i, reportDiagnostic: n }, o, a, h) {
                                        var d;
                                        if (!c.some((t) => t === o.kind)) return;
                                        let { kind: g, name: m, value: f, buckets: y } = o;
                                        if (!Number.isSafeInteger(f) || f < 0) return void n('Недопустимое значение гистограммы', { name: m, value: f });
                                        let C = i(a),
                                            w = r.get(C),
                                            b = (e.get(s) ?? p)[g],
                                            v = ((d = w?.grid), void 0 === y ? b : d && u(y, d.profile) ? d : u(y, b.profile) ? b : l(y));
                                        void 0 === v && (n('Некорректный профиль бакетов замера', { name: a, profile: y }), (w = r.get(C)));
                                        let _ = v ?? b;
                                        (w && !u(_.profile, w.grid.profile) && n('Профиль бакетов уже закреплён за метрикой', { name: a }),
                                            w ||
                                                ((w = { instrument: t.createHistogram(C, { advice: { explicitBucketBoundaries: [..._.boundaries] } }), grid: _ }),
                                                r.set(C, w)),
                                            w.instrument.record(f, h));
                                    },
                                };
                            })(t);
                        return new Map(Object.entries({ count: e, millis: r, bytes: r, quantity: r }));
                    })(t)),
                        (this.factories = new Set(this.factoriesByKind.values())),
                        (this.attributes = { 'app.id': e }),
                        (this.diagnostics = o));
                    let a = new b(this.registry, r, !0 === i ? n : void 0);
                    this.sdkMetricsOptions = { metricReader: new _(a, s) };
                }
                getSdkMetricsOptions() {
                    return this.sdkMetricsOptions;
                }
                createReporter(t, e = {}) {
                    let r = t.trim().toLowerCase();
                    if (!r) throw TypeError('Имя сервиса должно быть непустым');
                    let { allowedLabels: s } = e,
                        i = this.reporters.get(r);
                    if (i) return (this.checkReporterOptions(i, s, e), i.reporter);
                    let o = n(s),
                        a = {
                            service: r,
                            registerMetric: (t) => this.registry.register(r, t),
                            reportDiagnostic: (t, e) => this.reportDiagnostic(t, { service: r, ...e }),
                        },
                        c = Array.from(this.factories, (t) => t.configureReporter?.(a, e)),
                        l = { send: (t) => this.recordObservations(a, t, o) };
                    for (let t of (this.reporters.set(r, { reporter: l, labelAllowlist: o, context: a }), c)) t?.();
                    return l;
                }
                async forceFlush() {
                    await (this.shutdownPromise ?? this.sdkMetricsOptions.metricReader.forceFlush());
                }
                async shutdown() {
                    ((this.shutdownPromise ??= this.sdkMetricsOptions.metricReader.shutdown()), await this.shutdownPromise);
                }
                checkReporterOptions({ context: t, labelAllowlist: e }, r, s) {
                    for (let i of (void 0 !== r &&
                        !(function (t, e) {
                            if (t.size !== e.size) return !1;
                            for (let [r, s] of t) {
                                let t = e.get(r);
                                if (s !== t && (!t || 'string' === s || 'string' === t || s.size !== t.size || [...s].some((e) => !t.has(e)))) return !1;
                            }
                            return !0;
                        })(e, n(r)) &&
                        t.reportDiagnostic('Схема labels уже задана для репортёра'),
                    this.factories))
                        i.checkReporterOptions?.(t, s);
                }
                recordObservations(t, e, r) {
                    for (let s of e)
                        try {
                            this.recordObservation(t, s, r);
                        } catch (e) {
                            t.reportDiagnostic('Не удалось записать измерение', { error: e });
                        }
                }
                recordObservation(t, e, r) {
                    let n = e?.kind,
                        o = void 0 === n ? void 0 : this.factoriesByKind.get(n);
                    if (!o) return void t.reportDiagnostic('Неподдерживаемый вид измерения');
                    let { name: a, labels: c } = e,
                        l = `_${n}`;
                    if ('string' != typeof a || a.length + l.length > 255 || !s.test(a)) return void t.reportDiagnostic('Недопустимое имя метрики', { name: a });
                    let u = this.attributes;
                    if (void 0 !== c) {
                        let e = (function (t, e) {
                            if ('object' != typeof t || null === t || Array.isArray(t)) return;
                            let r = [];
                            for (let [s, n] of Object.entries(t)) {
                                if (i.has(s) || void 0 === n) continue;
                                if ('string' != typeof n) return;
                                let t = e.get(s),
                                    o = n.trim();
                                if (!('string' === t ? o.length > 0 : t?.has(o))) return;
                                r.push([s, o]);
                            }
                            return Object.fromEntries(r);
                        })(c, r);
                        if (void 0 === e) return void t.reportDiagnostic('Недопустимые labels метрики', { name: a });
                        u = { ...e, ...this.attributes };
                    }
                    o.record(t, e, `${a}${l}`, u);
                }
                reportDiagnostic(t, e) {
                    try {
                        let r = this.diagnostics?.(t, e);
                        void 0 !== r && Promise.resolve(r).catch(() => void 0);
                    } catch {}
                }
            }
        },
        86650: (t, e, r) => {
            'use strict';
            r.d(e, { D: () => h });
            var s = r(85853),
                i = r(62413),
                n = r(91618),
                o = r(77107),
                a = r(42195),
                c = r(20700);
            class l {
                _shutdown = !1;
                _metricProducers;
                _sdkMetricProducer;
                _aggregationTemporalitySelector;
                _aggregationSelector;
                _cardinalitySelector;
                constructor(t) {
                    ((this._aggregationSelector = t?.aggregationSelector ?? c.P),
                        (this._aggregationTemporalitySelector = t?.aggregationTemporalitySelector ?? c.u),
                        (this._metricProducers = t?.metricProducers ?? []),
                        (this._cardinalitySelector = t?.cardinalitySelector));
                }
                setMetricProducer(t) {
                    if (this._sdkMetricProducer) throw Error('MetricReader can not be bound to a MeterProvider again.');
                    ((this._sdkMetricProducer = t), this.onInitialized());
                }
                selectAggregation(t) {
                    return this._aggregationSelector(t);
                }
                selectAggregationTemporality(t) {
                    return this._aggregationTemporalitySelector(t);
                }
                selectCardinalityLimit(t) {
                    return this._cardinalitySelector ? this._cardinalitySelector(t) : 2e3;
                }
                onInitialized() {}
                async collect(t) {
                    if (void 0 === this._sdkMetricProducer) throw Error('MetricReader is not bound to a MetricProducer');
                    if (this._shutdown) throw Error('MetricReader is shutdown');
                    let [e, ...r] = await Promise.all([
                            this._sdkMetricProducer.collect({ timeoutMillis: t?.timeoutMillis }),
                            ...this._metricProducers.map((e) => e.collect({ timeoutMillis: t?.timeoutMillis })),
                        ]),
                        s = e.errors.concat(r.flatMap((t) => t.errors));
                    return {
                        resourceMetrics: {
                            resource: e.resourceMetrics.resource,
                            scopeMetrics: e.resourceMetrics.scopeMetrics.concat(r.flatMap((t) => t.resourceMetrics.scopeMetrics)),
                        },
                        errors: s,
                    };
                }
                async shutdown(t) {
                    if (this._shutdown) return void s.s.error('Cannot call shutdown twice.');
                    (t?.timeoutMillis == null ? await this.onShutdown() : await (0, a.od)(this.onShutdown(), t.timeoutMillis), (this._shutdown = !0));
                }
                async forceFlush(t) {
                    return this._shutdown
                        ? void s.s.warn('Cannot forceFlush on already shutdown MetricReader.')
                        : t?.timeoutMillis == null
                          ? void (await this.onForceFlush())
                          : void (await (0, a.od)(this.onForceFlush(), t.timeoutMillis));
                }
            }
            var u = r(72337);
            class h extends l {
                _interval;
                _exporter;
                _exportInterval;
                _exportTimeout;
                constructor(t) {
                    let { exporter: e, exportIntervalMillis: r = 6e4, metricProducers: i, cardinalityLimits: n } = t,
                        { exportTimeoutMillis: o = 3e4 } = t;
                    if (
                        (super({
                            aggregationSelector: e.selectAggregation?.bind(e),
                            aggregationTemporalitySelector: e.selectAggregationTemporality?.bind(e),
                            metricProducers: i,
                            cardinalitySelector: (t) => {
                                let e = { default: 2e3, ...n };
                                switch (t) {
                                    case u.O.COUNTER:
                                        return e.counter ?? e.default;
                                    case u.O.GAUGE:
                                        return e.gauge ?? e.default;
                                    case u.O.HISTOGRAM:
                                        return e.histogram ?? e.default;
                                    case u.O.OBSERVABLE_COUNTER:
                                        return e.observableCounter ?? e.default;
                                    case u.O.OBSERVABLE_UP_DOWN_COUNTER:
                                        return e.observableUpDownCounter ?? e.default;
                                    case u.O.OBSERVABLE_GAUGE:
                                        return e.observableGauge ?? e.default;
                                    case u.O.UP_DOWN_COUNTER:
                                        return e.upDownCounter ?? e.default;
                                    default:
                                        return e.default;
                                }
                            },
                        }),
                        r <= 0)
                    )
                        throw Error('exportIntervalMillis must be greater than 0');
                    if (o <= 0) throw Error('exportTimeoutMillis must be greater than 0');
                    if (r < o)
                        if ('exportIntervalMillis' in t && 'exportTimeoutMillis' in t)
                            throw Error('exportIntervalMillis must be greater than or equal to exportTimeoutMillis');
                        else (s.s.info(`Timeout of ${o} exceeds the interval of ${r}. Clamping timeout to interval duration.`), (o = r));
                    ((this._exportInterval = r), (this._exportTimeout = o), (this._exporter = e));
                }
                async _runOnce() {
                    try {
                        await (0, a.od)(this._doRun(), this._exportTimeout);
                    } catch (t) {
                        if (t instanceof a.MU) return void s.s.error('Export took longer than %s milliseconds and timed out.', this._exportTimeout);
                        (0, i.s)(t);
                    }
                }
                async _doRun() {
                    let { resourceMetrics: t, errors: e } = await this.collect({ timeoutMillis: this._exportTimeout });
                    if ((e.length > 0 && s.s.error('PeriodicExportingMetricReader: metrics collection errors', ...e), t.resource.asyncAttributesPending))
                        try {
                            await t.resource.waitForAsyncAttributes?.();
                        } catch (t) {
                            (s.s.debug('Error while resolving async portion of resource: ', t), (0, i.s)(t));
                        }
                    if (0 === t.scopeMetrics.length) return;
                    let r = await n.mM._export(this._exporter, t);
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
        87125: (t, e, r) => {
            'use strict';
            let s;
            r.d(e, { gk: () => u, QZ: () => l });
            var i = r(85853),
                n = r(77096);
            let o = { [n.aO]: 'opentelemetry', 'process.runtime.name': 'browser', [n.E$]: n.qV, [n.aJ]: '2.7.1' },
                a = (t) => null !== t && 'object' == typeof t && 'function' == typeof t.then;
            class c {
                _rawAttributes;
                _asyncAttributesPending = !1;
                _schemaUrl;
                _memoizedAttributes;
                static FromAttributeList(t, e) {
                    let r = new c({}, e);
                    return ((r._rawAttributes = h(t)), (r._asyncAttributesPending = t.filter(([t, e]) => a(e)).length > 0), r);
                }
                constructor(t, e) {
                    let r = t.attributes ?? {};
                    ((this._rawAttributes = Object.entries(r).map(([t, e]) => (a(e) && (this._asyncAttributesPending = !0), [t, e]))),
                        (this._rawAttributes = h(this._rawAttributes)),
                        (this._schemaUrl = (function (t) {
                            if ('string' == typeof t || void 0 === t) return t;
                            i.s.warn('Schema URL must be string or undefined, got %s. Schema URL will be ignored.', t);
                        })(e?.schemaUrl)));
                }
                get asyncAttributesPending() {
                    return this._asyncAttributesPending;
                }
                async waitForAsyncAttributes() {
                    if (this.asyncAttributesPending) {
                        for (let t = 0; t < this._rawAttributes.length; t++) {
                            let [e, r] = this._rawAttributes[t];
                            this._rawAttributes[t] = [e, a(r) ? await r : r];
                        }
                        this._asyncAttributesPending = !1;
                    }
                }
                get attributes() {
                    if ((this.asyncAttributesPending && i.s.error('Accessing resource attributes before async attributes settled'), this._memoizedAttributes))
                        return this._memoizedAttributes;
                    let t = {};
                    for (let [e, r] of this._rawAttributes) {
                        if (a(r)) {
                            i.s.debug(`Unsettled resource attribute ${e} skipped`);
                            continue;
                        }
                        null != r && (t[e] ??= r);
                    }
                    return (this._asyncAttributesPending || (this._memoizedAttributes = t), t);
                }
                getRawAttributes() {
                    return this._rawAttributes;
                }
                get schemaUrl() {
                    return this._schemaUrl;
                }
                merge(t) {
                    if (null == t) return this;
                    let e = (function (t, e) {
                        let r = t?.schemaUrl,
                            s = e?.schemaUrl,
                            n = void 0 === s || '' === s;
                        return void 0 === r || '' === r
                            ? s
                            : n || r === s
                              ? r
                              : void i.s.warn(
                                    'Schema URL merge conflict: old resource has "%s", updating resource has "%s". Resulting resource will have undefined Schema URL.',
                                    r,
                                    s,
                                );
                    })(this, t);
                    return c.FromAttributeList([...t.getRawAttributes(), ...this.getRawAttributes()], e ? { schemaUrl: e } : void 0);
                }
            }
            function l(t, e) {
                return c.FromAttributeList(Object.entries(t), e);
            }
            function u() {
                return l({
                    [n.UX]: (function () {
                        if (void 0 === s)
                            try {
                                let t = globalThis.process.argv0;
                                s = t ? `unknown_service:${t}` : 'unknown_service';
                            } catch {
                                s = 'unknown_service';
                            }
                        return s;
                    })(),
                    [n.E$]: o[n.E$],
                    [n.aO]: o[n.aO],
                    [n.aJ]: o[n.aJ],
                });
            }
            function h(t) {
                return t.map(([t, e]) =>
                    a(e)
                        ? [
                              t,
                              e.catch((e) => {
                                  i.s.debug('promise rejection for resource attribute: %s - %s', t, e);
                              }),
                          ]
                        : [t, e],
                );
            }
        },
        87656: (t, e, r) => {
            'use strict';
            r.d(e, { $: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getMetatagById(t, e) {
                    return (
                        await this.httpClient.get(
                            `metatags/${t.id}`,
                            this.createHttpOptions({
                                timeoutKey: 'getMetatagById',
                                params: t,
                                searchParams: (0, i.P)({
                                    tracksCount: t.tracksCount,
                                    artistsCount: t.artistsCount,
                                    composersCount: t.composersCount,
                                    albumsCount: t.albumsCount,
                                    promotionsCount: t.promotionsCount,
                                    featuresCount: t.featuresCount,
                                    playlistsCount: t.playlistsCount,
                                    concertsCount: t.concertsCount,
                                    tracksSortBy: t.tracksSortBy,
                                    albumsSortBy: t.albumsSortBy,
                                    withLikesCount: t.withLikesCount,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getMetatagAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            `metatags/${t.id}/albums`,
                            this.createHttpOptions({
                                timeoutKey: 'getMetatagAlbums',
                                params: t,
                                searchParams: (0, i.P)({ period: t.period, sortBy: t.sortBy, offset: t.offset, limit: t.limit }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getMetatagArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            `metatags/${t.id}/artists`,
                            this.createHttpOptions({
                                timeoutKey: 'getMetatagArtists',
                                params: t,
                                searchParams: (0, i.P)({ period: t.period, sortBy: t.sortBy, offset: t.offset, limit: t.limit, tracksPerArtist: t.tracksPerArtist }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getMetatagPlaylists(t, e) {
                    return (
                        await this.httpClient.get(
                            `metatags/${t.id}/playlists`,
                            this.createHttpOptions({
                                timeoutKey: 'getMetatagPlaylists',
                                params: t,
                                searchParams: (0, i.P)({ sortBy: t.sortBy, offset: t.offset, limit: t.limit, withLikesCount: t.withLikesCount }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        88223: (t, e, r) => {
            'use strict';
            r.d(e, { Ir: () => h, KJ: () => o, VL: () => u, W5: () => a, _5: () => n, lg: () => i, mw: () => p, u5: () => c, w_: () => l });
            var s = r(75675);
            function i(t) {
                return [Math.trunc(t / 1e3), Math.round((t % 1e3) * 1e6)];
            }
            function n(t) {
                return p(i(s.ug.timeOrigin), i('number' == typeof t ? t : s.ug.now()));
            }
            function o(t) {
                if (u(t)) return t;
                if ('number' == typeof t)
                    if (t < s.ug.timeOrigin) return n(t);
                    else return i(t);
                if (t instanceof Date) return i(t.getTime());
                throw TypeError('Invalid input type');
            }
            function a(t, e) {
                let r = e[0] - t[0],
                    s = e[1] - t[1];
                return (s < 0 && ((r -= 1), (s += 1e9)), [r, s]);
            }
            function c(t) {
                return 1e9 * t[0] + t[1];
            }
            function l(t) {
                return 1e6 * t[0] + t[1] / 1e3;
            }
            function u(t) {
                return Array.isArray(t) && 2 === t.length && 'number' == typeof t[0] && 'number' == typeof t[1];
            }
            function h(t) {
                return u(t) || 'number' == typeof t || t instanceof Date;
            }
            function p(t, e) {
                let r = [t[0] + e[0], t[1] + e[1]];
                return (r[1] >= 1e9 && ((r[1] -= 1e9), (r[0] += 1)), r);
            }
        },
        89175: (t, e, r) => {
            'use strict';
            r.d(e, { o: () => o });
            var s = r(4436);
            let i = ['x-request-id', 'x-retry-count', 'X-Requested-With', 'X-Retpath-Y'],
                n = { statusCodes: {}, totalRequestsLimit: 0 };
            class o extends s.Y {
                httpClient;
                url;
                constructor(t, e) {
                    (super(t), (this.httpClient = t), (this.url = e));
                }
                async ping(t) {
                    let e = new URL(this.url, window.location.origin);
                    (e.searchParams.set('_', String(Date.now())),
                        await this.httpClient.head(String(e), { credentials: 'omit', excludeHeaders: i, retry: { config: n }, signal: t?.signal }));
                }
            }
        },
        89389: (t, e, r) => {
            'use strict';
            r.d(e, { s: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getMainPageCommunication(t, e) {
                    let r = await this.httpClient.get(
                        'dynamic-pages/main-page-communication',
                        this.createHttpOptions({ timeoutKey: 'getMainPageCommunication', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                    return 204 === r.statusCode ? null : r.json();
                }
                async getTriggers(t, e) {
                    return (
                        await this.httpClient.post(
                            'dynamic-pages/trigger/polling',
                            this.createHttpOptions({
                                timeoutKey: 'getTriggers',
                                params: t,
                                json: { anchorIds: t.anchorIds },
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getTrigger(t, e) {
                    return (
                        await this.httpClient.get(
                            `dynamic-pages/trigger/polling/${t.anchorId}`,
                            this.createHttpOptions({ timeoutKey: 'getTrigger', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async shown(t, e) {
                    await this.httpClient.post(
                        'dynamic-pages/trigger/shown',
                        this.createHttpOptions({
                            timeoutKey: 'shown',
                            params: t,
                            json: { anchorIds: t.anchorIds, screenId: t.screenId },
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                }
                async action(t, e) {
                    await this.httpClient.post(
                        'dynamic-pages/trigger/action',
                        this.createHttpOptions({
                            timeoutKey: 'action',
                            params: t,
                            json: { anchorIds: t.anchorIds, screenId: t.screenId, actionId: t.actionId },
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                }
                async getTriggersV2(t, e) {
                    return (
                        await this.httpClient.post(
                            'dynamic-pages/v2/trigger/polling',
                            this.createHttpOptions({
                                timeoutKey: 'getTriggers',
                                params: t,
                                json: { anchorIds: t.anchorIds },
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async shownV2(t, e) {
                    await this.httpClient.post(
                        'dynamic-pages/v2/trigger/shown',
                        this.createHttpOptions({
                            timeoutKey: 'shown',
                            params: t,
                            json: { anchorIds: t.anchorIds, feedbackToken: t.feedbackToken },
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                }
                async actionV2(t, e) {
                    await this.httpClient.post(
                        'dynamic-pages/v2/trigger/action',
                        this.createHttpOptions({
                            timeoutKey: 'action',
                            params: t,
                            json: { anchorIds: t.anchorIds, actionId: t.actionId, feedbackToken: t.feedbackToken },
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                }
            }
        },
        89525: (t, e, r) => {
            'use strict';
            var s;
            (r.d(e, { F: () => s }),
                (function (t) {
                    ((t[(t.UNSPECIFIED = 0)] = 'UNSPECIFIED'),
                        (t[(t.TRACE = 1)] = 'TRACE'),
                        (t[(t.TRACE2 = 2)] = 'TRACE2'),
                        (t[(t.TRACE3 = 3)] = 'TRACE3'),
                        (t[(t.TRACE4 = 4)] = 'TRACE4'),
                        (t[(t.DEBUG = 5)] = 'DEBUG'),
                        (t[(t.DEBUG2 = 6)] = 'DEBUG2'),
                        (t[(t.DEBUG3 = 7)] = 'DEBUG3'),
                        (t[(t.DEBUG4 = 8)] = 'DEBUG4'),
                        (t[(t.INFO = 9)] = 'INFO'),
                        (t[(t.INFO2 = 10)] = 'INFO2'),
                        (t[(t.INFO3 = 11)] = 'INFO3'),
                        (t[(t.INFO4 = 12)] = 'INFO4'),
                        (t[(t.WARN = 13)] = 'WARN'),
                        (t[(t.WARN2 = 14)] = 'WARN2'),
                        (t[(t.WARN3 = 15)] = 'WARN3'),
                        (t[(t.WARN4 = 16)] = 'WARN4'),
                        (t[(t.ERROR = 17)] = 'ERROR'),
                        (t[(t.ERROR2 = 18)] = 'ERROR2'),
                        (t[(t.ERROR3 = 19)] = 'ERROR3'),
                        (t[(t.ERROR4 = 20)] = 'ERROR4'),
                        (t[(t.FATAL = 21)] = 'FATAL'),
                        (t[(t.FATAL2 = 22)] = 'FATAL2'),
                        (t[(t.FATAL3 = 23)] = 'FATAL3'),
                        (t[(t.FATAL4 = 24)] = 'FATAL4'));
                })(s || (s = {})));
        },
        91618: (t, e, r) => {
            'use strict';
            r.d(e, { W3CTraceContextPropagator: () => s.lm, mM: () => o });
            var s = r(98339),
                i = r(95855),
                n = r(51342);
            let o = {
                _export: function (t, e) {
                    return new Promise((r) => {
                        i._.with((0, n.M1)(i._.active()), () => {
                            t.export(e, r);
                        });
                    });
                },
            };
        },
        92314: (t, e, r) => {
            'use strict';
            r.d(e, { S: () => n });
            var s = r(91426),
                i = r(9666);
            class n extends i.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getUploadUrl(t, e) {
                    return (
                        await this.httpClient.post(
                            'loader/upload-url',
                            this.createHttpOptions({
                                timeoutKey: 'getUploadUrl',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ uid: t.uid, 'playlist-id': t.playlistId, visibility: t.visibility, path: t.path }),
                            }),
                        )
                    ).json();
                }
            }
        },
        92946: (t, e, r) => {
            'use strict';
            r.d(e, { w: () => n });
            var s = r(91426),
                i = r(9666);
            class n extends i.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getData(t, e) {
                    return (
                        await this.httpClient.get(
                            `labels/${t.labelId}`,
                            this.createHttpOptions({ timeoutKey: 'getData', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getAlbums(t, e) {
                    return (
                        await this.httpClient.get(
                            `labels/${t.labelId}/albums`,
                            this.createHttpOptions({
                                timeoutKey: 'getAlbums',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ page: t.page, pageSize: t.pageSize, sortBy: t.sortBy, sortOrder: t.sortOrder }),
                            }),
                        )
                    ).json();
                }
                async getArtists(t, e) {
                    return (
                        await this.httpClient.get(
                            `labels/${t.labelId}/artists`,
                            this.createHttpOptions({
                                timeoutKey: 'getArtists',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, s.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
            }
        },
        93493: (t, e, r) => {
            'use strict';
            r.d(e, { I: () => o });
            var s = r(9666),
                i = r(91426),
                n = r(42028);
            class o extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getMusicHistory(t, e) {
                    return (
                        await this.httpClient.get(
                            'music-history',
                            this.createHttpOptions({
                                timeoutKey: 'getMusicHistory',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, i.P)({ fullModelsCount: t.fullModelsCount }),
                            }),
                        )
                    ).json();
                }
                async getMusicHistoryItems(t, e) {
                    return (
                        await this.httpClient.post(
                            'music-history/items',
                            this.createHttpOptions({
                                timeoutKey: 'getMusicHistoryItems',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                json: (0, n.F)({ items: t.items }),
                            }),
                        )
                    ).json();
                }
            }
        },
        94846: (t, e, r) => {
            'use strict';
            r.d(e, { $: () => i });
            var s = r(42668);
            let i = `https://api.music.yandex.${s.B}`;
        },
        95855: (t, e, r) => {
            'use strict';
            r.d(e, { _: () => s });
            var s = r(63820)._.getInstance();
        },
        96462: (t, e, r) => {
            'use strict';
            r.d(e, { F: () => n });
            var s = r(9666),
                i = r(42028);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getInitialArtists(t, e) {
                    let r = (0, i.F)({ genre: t.genre, matrixHeight: t.matrixHeight, matrixWidth: t.matrixWidth, wizardType: t.wizardType });
                    return (
                        await this.httpClient.post(
                            'wizard3/initial-artists',
                            this.createHttpOptions({ timeoutKey: 'getInitialArtists', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getSimilarArtists(t, e) {
                    let r = (0, i.F)({ genre: t.genre, currentArtists: t.currentArtists, wizardType: t.wizardType });
                    return (
                        await this.httpClient.post(
                            'wizard3/similar-artists',
                            this.createHttpOptions({ timeoutKey: 'getSimilarArtists', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getSimilarArtistsByTap(t, e) {
                    let r = (0, i.F)({ genre: t.genre, selectedArtist: t.selectedArtist, currentArtists: t.currentArtists, wizardType: t.wizardType });
                    return (
                        await this.httpClient.post(
                            'wizard3/similar-artists-by-tap',
                            this.createHttpOptions({ timeoutKey: 'getSimilarArtistsByTap', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async likeArtist(t, e) {
                    let r = (0, i.F)({ selectedArtist: t.selectedArtist });
                    return (
                        await this.httpClient.post(
                            'wizard3/like',
                            this.createHttpOptions({ timeoutKey: 'likeArtist', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async unlikeArtist(t, e) {
                    let r = (0, i.F)({ selectedArtist: t.selectedArtist });
                    return (
                        await this.httpClient.post(
                            'wizard3/unlike',
                            this.createHttpOptions({ timeoutKey: 'unlikeArtist', params: t, json: r, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async isNeedToPass(t, e) {
                    return (
                        await this.httpClient.get(
                            'wizard3/is-need-to-pass',
                            this.createHttpOptions({ timeoutKey: 'isNeedToPass', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async finish(t, e) {
                    await this.httpClient.get(
                        'wizard3/finish',
                        this.createHttpOptions({ timeoutKey: 'finish', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                }
                async close(t, e) {
                    await this.httpClient.put(
                        'wizard3/close',
                        this.createHttpOptions({ timeoutKey: 'close', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                    );
                }
            }
        },
        98339: (t, e, r) => {
            'use strict';
            r.d(e, { lm: () => C });
            var s = r(54625),
                i = r(76704),
                n = r(29518),
                o = r(51342);
            let a = '[_0-9a-z-*/]',
                c = `[a-z]${a}{0,255}`,
                l = `[a-z0-9]${a}{0,240}@[a-z]${a}{0,13}`,
                u = RegExp(`^(?:${c}|${l})$`),
                h = /^[ -~]{0,255}[!-~]$/,
                p = /,|=/;
            function d(t) {
                return h.test(t) && !p.test(t);
            }
            class g {
                _length;
                _rawTraceState;
                _internalState;
                constructor(t) {
                    ((this._rawTraceState = 'string' == typeof t ? t : ''), (this._length = this._rawTraceState.length));
                }
                set(t, e) {
                    if (!u.test(t) || !d(e)) return this;
                    let r = this._getState(),
                        s = r.get(t),
                        i = this._length;
                    if (('string' == typeof s ? (i += e.length - s.length) : (i += t.length + e.length + (r.size > 0 ? 2 : 1)), i > 512)) return this;
                    let n = new Map(r);
                    return (n.delete(t), n.set(t, e), this._fromState(n, i));
                }
                unset(t) {
                    let e = this._getState(),
                        r = e.get(t);
                    if ('string' != typeof r) return this;
                    let s = this._length - (t.length + r.length + 1);
                    e.size > 1 && (s -= 1);
                    let i = new Map(e);
                    return (i.delete(t), this._fromState(i, s));
                }
                get(t) {
                    return this._getState().get(t);
                }
                serialize() {
                    let t = '',
                        e = 0;
                    for (let r of this._getState()) (e > 0 && (t = ',' + t), (t = `${r[0]}=${r[1]}` + t), e++);
                    return t;
                }
                _getState() {
                    if (this._internalState) return this._internalState;
                    let t = this._rawTraceState.split(','),
                        e = new Map(),
                        r = 0;
                    for (let s of t) {
                        let t = s.trim(),
                            i = t.indexOf('=');
                        if (-1 === i) continue;
                        let n = t.slice(0, i),
                            o = t.slice(i + 1);
                        if (!u.test(n) || !d(o)) continue;
                        let a = r + t.length + +(e.size > 0);
                        if (!(a > 512) && (e.set(n, o), (r = a), e.size >= 32)) break;
                    }
                    return ((this._length = r), (this._internalState = new Map(Array.from(e.entries()).reverse())), this._internalState);
                }
                _fromState(t, e) {
                    let r = Object.create(g.prototype);
                    return ((r._internalState = t), (r._length = e), r);
                }
            }
            let m = 'traceparent',
                f = 'tracestate',
                y = RegExp('^\\s?((?!ff)[\\da-f]{2})-((?![0]{32})[\\da-f]{32})-((?![0]{16})[\\da-f]{16})-([\\da-f]{2})(-.*)?\\s?$');
            class C {
                inject(t, e, r) {
                    let a = s.u.getSpanContext(t);
                    if (!a || (0, o.Zf)(t) || !(0, i.YA)(a)) return;
                    let c = `00-${a.traceId}-${a.spanId}-0${Number(a.traceFlags || n.X.NONE).toString(16)}`;
                    (r.set(e, m, c), a.traceState && r.set(e, f, a.traceState.serialize()));
                }
                extract(t, e, r) {
                    let i = r.get(e, m);
                    if (!i) return t;
                    let n = Array.isArray(i) ? i[0] : i;
                    if ('string' != typeof n) return t;
                    let o = (function (t) {
                        let e = y.exec(t);
                        return !e || ('00' === e[1] && e[5]) ? null : { traceId: e[2], spanId: e[3], traceFlags: parseInt(e[4], 16) };
                    })(n);
                    if (!o) return t;
                    o.isRemote = !0;
                    let a = r.get(e, f);
                    if (a) {
                        let t = Array.isArray(a) ? a.join(',') : a;
                        o.traceState = new g('string' == typeof t ? t : void 0);
                    }
                    return s.u.setSpanContext(t, o);
                }
                fields() {
                    return [m, f];
                }
            }
        },
        98798: (t, e, r) => {
            'use strict';
            r.d(e, { r: () => a });
            var s = r(73267),
                i = r(67272),
                n = r(77096),
                o = r(87125),
                a = async ({ app: t, environment: e, traces: a, logs: c, obfuscation: l, metrics: u, instrumentations: h, traceparent: p }) => {
                    let d,
                        g,
                        m,
                        f = (0, o.QZ)({ [s.u]: t.hostname, [s.s]: t.hostname, [n.HZ]: t.version, [s.i]: e, [n.UX]: t.name });
                    if (a) {
                        let { initBrowserTraces: t } = await r.e(7592).then(r.bind(r, 47592));
                        d = await t(f, a, p);
                    }
                    if (c) {
                        let { initBrowserLogs: t } = await r.e(4562).then(r.bind(r, 14562));
                        g = await t(f, c, l?.logs);
                    }
                    if (u) {
                        let { initBrowserMetrics: t } = await r.e(8922).then(r.bind(r, 68922));
                        m = t(f, u);
                    }
                    if (h) {
                        let { enableInstrumentations: t } = await r.e(2054).then(r.bind(r, 72054));
                        t(h, d, m, g);
                    }
                    return (
                        ((t) => {
                            (document.addEventListener('visibilitychange', () => {
                                'hidden' === document.visibilityState && t();
                            }),
                                window.addEventListener('pagehide', () => {
                                    t();
                                }));
                        })(async () => {
                            await Promise.allSettled([g?.forceFlush(), m?.forceFlush(), d?.forceFlush?.()]);
                        }),
                        (0, i.r)(),
                        { shutdown: () => {} }
                    );
                };
        },
        99036: (t, e, r) => {
            'use strict';
            r.d(e, { J: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getInviteInfo(t) {
                    return (
                        await this.httpClient.get(`account/family/invite-info/${t.inviteId}/`, this.createHttpOptions({ timeoutKey: 'getInviteInfo', params: t }))
                    ).json();
                }
                async acceptInvite(t) {
                    await this.httpClient.post(`account/family/accept-invite/${t.inviteId}`, this.createHttpOptions({ timeoutKey: 'acceptInvite', params: t }));
                }
            }
        },
        99103: (t, e, r) => {
            'use strict';
            r.d(e, { r: () => _ });
            var s,
                i,
                n = r(79306),
                o = r(23733),
                a = r(72337),
                c = r(44503);
            !(function (t) {
                ((t[(t.DELTA = 0)] = 'DELTA'), (t[(t.CUMULATIVE = 1)] = 'CUMULATIVE'), (t[(t.LOWMEMORY = 2)] = 'LOWMEMORY'));
            })(s || (s = {}));
            var l = r(55818),
                u = r(85853);
            let h = () => o.h.CUMULATIVE,
                p = (t) => {
                    switch (t) {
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
                d = (t) => {
                    switch (t) {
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
                g = Object.freeze({ type: c.D.DEFAULT });
            class m extends l.S {
                _aggregationTemporalitySelector;
                _aggregationSelector;
                constructor(t, e) {
                    (super(t),
                        (this._aggregationSelector = e?.aggregationPreference ?? (() => g)),
                        (this._aggregationTemporalitySelector = (function (t) {
                            if (null != t) return t === s.DELTA ? p : t === s.LOWMEMORY ? d : h;
                            let e = ((0, n.HF)('OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE') ?? 'cumulative').toLowerCase();
                            return 'cumulative' === e
                                ? h
                                : 'delta' === e
                                  ? p
                                  : 'lowmemory' === e
                                    ? d
                                    : (u.s.warn(
                                          `OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE is set to '${e}', but only 'cumulative' and 'delta' are allowed. Using default ('cumulative') instead.`,
                                      ),
                                      h);
                        })(e?.temporalityPreference)));
                }
                selectAggregation(t) {
                    return this._aggregationSelector(t);
                }
                selectAggregationTemporality(t) {
                    return this._aggregationTemporalitySelector(t);
                }
            }
            var f = r(233);
            !(function (t) {
                ((t[(t.AGGREGATION_TEMPORALITY_UNSPECIFIED = 0)] = 'AGGREGATION_TEMPORALITY_UNSPECIFIED'),
                    (t[(t.AGGREGATION_TEMPORALITY_DELTA = 1)] = 'AGGREGATION_TEMPORALITY_DELTA'),
                    (t[(t.AGGREGATION_TEMPORALITY_CUMULATIVE = 2)] = 'AGGREGATION_TEMPORALITY_CUMULATIVE'));
            })(i || (i = {}));
            var y = r(77728);
            function C(t, e) {
                return t.dataPoints.map((r) =>
                    (function (t, e, r) {
                        let s = { attributes: (0, y.Zs)(t.attributes, r), startTimeUnixNano: r.encodeHrTime(t.startTime), timeUnixNano: r.encodeHrTime(t.endTime) };
                        switch (e) {
                            case f.e.INT:
                                s.asInt = t.value;
                                break;
                            case f.e.DOUBLE:
                                s.asDouble = t.value;
                        }
                        return s;
                    })(r, t.descriptor.valueType, e),
                );
            }
            var w = r(99240);
            let b = {
                serializeRequest: (t) => {
                    var e, r;
                    let s =
                        ((e = [t]),
                        (r = w.w9),
                        {
                            resourceMetrics: e.map((t) =>
                                (function (t, e) {
                                    var r, s;
                                    let n = (0, y.Zg)(t.resource, e);
                                    return {
                                        resource: n,
                                        schemaUrl: n.schemaUrl,
                                        scopeMetrics:
                                            ((r = t.scopeMetrics),
                                            (s = e),
                                            Array.from(
                                                r.map((t) => ({
                                                    scope: (0, y.d1)(t.scope),
                                                    metrics: t.metrics.map((t) =>
                                                        (function (t, e) {
                                                            var r, s, n, c;
                                                            let l = { name: t.descriptor.name, description: t.descriptor.description, unit: t.descriptor.unit },
                                                                u = (function (t) {
                                                                    switch (t) {
                                                                        case o.h.DELTA:
                                                                            return i.AGGREGATION_TEMPORALITY_DELTA;
                                                                        case o.h.CUMULATIVE:
                                                                            return i.AGGREGATION_TEMPORALITY_CUMULATIVE;
                                                                    }
                                                                })(t.aggregationTemporality);
                                                            switch (t.dataPointType) {
                                                                case a.n.SUM:
                                                                    l.sum = { aggregationTemporality: u, isMonotonic: t.isMonotonic, dataPoints: C(t, e) };
                                                                    break;
                                                                case a.n.GAUGE:
                                                                    l.gauge = { dataPoints: C(t, e) };
                                                                    break;
                                                                case a.n.HISTOGRAM:
                                                                    l.histogram = {
                                                                        aggregationTemporality: u,
                                                                        dataPoints:
                                                                            ((r = t),
                                                                            (s = e),
                                                                            r.dataPoints.map((t) => {
                                                                                let e = t.value;
                                                                                return {
                                                                                    attributes: (0, y.Zs)(t.attributes, s),
                                                                                    bucketCounts: e.buckets.counts,
                                                                                    explicitBounds: e.buckets.boundaries,
                                                                                    count: e.count,
                                                                                    sum: e.sum,
                                                                                    min: e.min,
                                                                                    max: e.max,
                                                                                    startTimeUnixNano: s.encodeHrTime(t.startTime),
                                                                                    timeUnixNano: s.encodeHrTime(t.endTime),
                                                                                };
                                                                            })),
                                                                    };
                                                                    break;
                                                                case a.n.EXPONENTIAL_HISTOGRAM:
                                                                    l.exponentialHistogram = {
                                                                        aggregationTemporality: u,
                                                                        dataPoints:
                                                                            ((n = t),
                                                                            (c = e),
                                                                            n.dataPoints.map((t) => {
                                                                                let e = t.value;
                                                                                return {
                                                                                    attributes: (0, y.Zs)(t.attributes, c),
                                                                                    count: e.count,
                                                                                    min: e.min,
                                                                                    max: e.max,
                                                                                    sum: e.sum,
                                                                                    positive: { offset: e.positive.offset, bucketCounts: e.positive.bucketCounts },
                                                                                    negative: { offset: e.negative.offset, bucketCounts: e.negative.bucketCounts },
                                                                                    scale: e.scale,
                                                                                    zeroCount: e.zeroCount,
                                                                                    startTimeUnixNano: c.encodeHrTime(t.startTime),
                                                                                    timeUnixNano: c.encodeHrTime(t.endTime),
                                                                                };
                                                                            })),
                                                                    };
                                                            }
                                                            return l;
                                                        })(t, s),
                                                    ),
                                                    schemaUrl: t.scope.schemaUrl,
                                                })),
                                            )),
                                    };
                                })(t, r),
                            ),
                        });
                    return new TextEncoder().encode(JSON.stringify(s));
                },
                deserializeResponse: (t) => {
                    if (0 === t.length) return {};
                    let e = new TextDecoder();
                    try {
                        return JSON.parse(e.decode(t));
                    } catch (t) {
                        return (u.s.warn(`Failed to parse metrics export response: ${t.message}. Returning empty response`), {});
                    }
                },
            };
            var v = r(83081);
            class _ extends m {
                constructor(t) {
                    super((0, v.M)(t ?? {}, b, 'v1/metrics', { 'Content-Type': 'application/json' }), t);
                }
            }
        },
        99111: (t, e, r) => {
            'use strict';
            r.d(e, { L: () => i });
            var s = r(9666);
            class i extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getSkeleton(t, e) {
                    return (
                        await this.httpClient.get(
                            `children-landing/category/${t.categoryId}`,
                            this.createHttpOptions({ timeoutKey: 'getSkeleton', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getEditorialPlaylist(t, e) {
                    return (
                        await this.httpClient.get(
                            `children-landing/editorial/playlist/${t.id}`,
                            this.createHttpOptions({ timeoutKey: 'getEditorialPlaylist', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getEditorialAlbum(t, e) {
                    return (
                        await this.httpClient.get(
                            `children-landing/editorial/album/${t.id}`,
                            this.createHttpOptions({ timeoutKey: 'getEditorialAlbum', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        99240: (t, e, r) => {
            'use strict';
            r.d(e, { w9: () => o });
            var s = r(88223),
                i = r(50111).Buffer;
            function n(t) {
                return t;
            }
            let o = {
                encodeHrTime:
                    'undefined' != typeof BigInt
                        ? function (t) {
                              return (function (t) {
                                  let e = BigInt(1e9);
                                  return BigInt(Math.trunc(t[0])) * e + BigInt(Math.trunc(t[1]));
                              })(t).toString();
                          }
                        : s.u5,
                encodeSpanContext: n,
                encodeOptionalSpanContext: n,
                encodeUint8Array: (t) => {
                    if (void 0 !== i) return i.from(t).toString('base64');
                    let e = Array(t.length);
                    for (let r = 0; r < t.length; r++) e[r] = String.fromCharCode(t[r]);
                    return btoa(e.join(''));
                },
            };
        },
        99663: (t, e, r) => {
            'use strict';
            r.d(e, { v: () => n });
            var s = r(9666),
                i = r(91426);
            class n extends s.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getTrackIds(t, e) {
                    return (
                        await this.httpClient.get(
                            `search-playlist/${t.uid}/${t.kind}`,
                            this.createHttpOptions({
                                timeoutKey: 'getTrackIds',
                                params: t,
                                searchParams: (0, i.P)({ part: t.part }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
    },
]);

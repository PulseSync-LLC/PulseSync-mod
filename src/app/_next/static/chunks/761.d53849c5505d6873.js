(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [761],
    {
        3017: (e, t, r) => {
            var i = { './en.json': [28606, 8606], './kk.json': [29687, 9687], './ru.json': [66400, 6400], './uz.json': [39002, 9002] };
            function s(e) {
                if (!r.o(i, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = i[e],
                    s = t[0];
                return r.e(t[1]).then(() => r.t(s, 19));
            }
            ((s.keys = () => Object.keys(i)), (s.id = 3017), (e.exports = s));
        },
        3744: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => o });
            var i = r(62837),
                s = r(9519);
            class n {
                async loadAll() {
                    return (await this.resource.getDisclaimers()).map((e) => ({
                        id: e.id,
                        type: e.type,
                        title: e.title,
                        description: e.description,
                        details: e.details ? { text: e.details.text, url: e.details.url } : void 0,
                    }));
                }
                constructor(e) {
                    ((0, s._)(this, 'resource', void 0), (this.resource = e));
                }
            }
            let o = (e) => new i.AS({ dataSource: new n(e) });
        },
        6147: (e, t, r) => {
            'use strict';
            r.d(t, { i: () => s });
            var i = r(89175);
            let s = (e) => {
                let { httpClientFactory: t, publicConfig: r } = e,
                    s = t({ credentials: 'omit' }),
                    n = r.resources.networkReachability.url;
                return new i.o(s, n);
            };
        },
        8193: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => l });
            var i = r(65143),
                s = r(53078),
                n = r(7123),
                o = r(52607),
                a = r(12862);
            let l = (e) =>
                new i.h([
                    new s.F({ measurementId: 'G-TVP6E5VSV4', logger: e }),
                    new n.l({ pixelId: '391539463491699', logger: e }),
                    new o.F({ pixelId: 'DBPHQ6BC77U0QK5QHAO0', logger: e }),
                    new a.k({ counterId: 0x65cd571, logger: e }),
                ]);
        },
        10466: (e, t, r) => {
            'use strict';
            r.d(t, { n: () => n });
            var i = r(30282),
                s = r(33580);
            let n = (e, t) => async (r) => {
                let n = await e.post(r.url, {
                    json: void 0 === r.body ? void 0 : (0, s.UL)(r.body, t),
                    headers: r.headers,
                    signal: r.signal,
                    credentials: r.credentials,
                    retry: { config: i.tk },
                });
                return await n.json();
            };
        },
        18033: (e, t, r) => {
            'use strict';
            r.d(t, { _: () => n });
            var i = r(57574),
                s = r(85230);
            let n = (e) => {
                let { httpClient: t, musicExternalApi: r, publicConfig: n } = e,
                    o = n.player.telemetry.telemetryUrl;
                return new i.g(t, {
                    prefixUrl: o,
                    retryPolicyConfig: r.retryPolicyConfig,
                    timeouts: r.timeouts.telemetryResouce,
                    params: { common: { client: (0, s._)() } },
                });
            };
        },
        20049: (e, t, r) => {
            'use strict';
            r.d(t, { PW: () => n, uY: () => l, xW: () => a, ie: () => u });
            var i = r(5360),
                s = r(73898);
            let n = (e) => {
                let t = (0, i.e)(s.pL);
                for (let [r, i] of Object.entries(t)) e.headers.set(r, i);
            };
            var o = r(54020);
            let a = (e) => {
                    e.headers.has('x-request-id') || e.headers.set('x-request-id', (0, o.A)());
                },
                l = (e) => (t) => {
                    'string' == typeof e && e.length > 0 && t.headers.set('X-Yandex-Music-Crowdtest-Token', e);
                };
            var c = r(98939);
            let u = (e, t) => {
                let { cause: r } = e;
                if (((e) => 'object' == typeof e && null !== e && 'response' in e && 'request' in e)(r) || (0, c.Nh)(r)) {
                    var i;
                    let e = (null == (i = r.request.options) ? void 0 : i.headers) || r.request.originalRequestHeaders;
                    if (e instanceof Headers) {
                        e.set('x-retry-count', String(t));
                        let [r] = (e.get('x-request-id') || (0, o.A)()).split('.');
                        e.set('x-request-id', ''.concat(r, '.').concat(t));
                    }
                }
            };
        },
        21424: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => i });
            let i = (e, t) => (e.langs.includes(t) ? t : e.defaultLang);
        },
        23405: (e, t, r) => {
            'use strict';
            async function i(e) {
                let { config: t } = await r(55256)('./'.concat(e, '.ts'));
                return t();
            }
            r.d(t, { B: () => i });
        },
        29726: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => n });
            var i = r(58122),
                s = r(85230);
            let n = (e) => {
                let { httpClient: t, publicConfig: r } = e,
                    n = r.resources.musicExternalApi,
                    o = r.player.telemetry.rumUrl;
                return new i.N(t, { prefixUrl: o, retryPolicyConfig: n.retryPolicyConfig, params: { common: { client: (0, s._)() } } });
            };
        },
        42159: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => o });
            var i = r(33580),
                s = r(51646),
                n = r(94746);
            let o = (e, t, r) => {
                let o,
                    a = (e) => {
                        o = void 0;
                        try {
                            r.error('[PlayerMetricsReporter] Failed to initialize player metrics reporter', { error: (0, i.y0)(e) });
                        } catch (e) {}
                    };
                null == e || e.catch(a);
                try {
                    e &&
                        (o =
                            null == t
                                ? void 0
                                : t.createReporter('player', {
                                      allowedLabels: { content_type: Object.values(s.r), extra_track_type: Object.values(n.p).map((e) => e.toLowerCase()) },
                                  }));
                } catch (e) {
                    a(e);
                }
                return {
                    send: (e) => {
                        null == o || o.send(e);
                    },
                };
            };
        },
        42953: (e, t, r) => {
            'use strict';
            r.d(t, { P: () => s });
            let i = [5e3, 1e4, 2e4, 3e4];
            function s(e) {
                let t,
                    r,
                    { probe: s, probeTimeoutMs: n = 5e3 } = e,
                    o = !1 === navigator.onLine ? 'offline' : 'unknown',
                    a = !1,
                    l = 0,
                    c = new Set();
                function u(e) {
                    o !== e && ((o = e), c.forEach((e) => e(o)));
                }
                function d() {
                    t && (clearTimeout(t), (t = void 0));
                }
                function h() {
                    r && (clearTimeout(r.timeout), r.controller.abort(), (r = void 0));
                }
                function g() {
                    if (a) return;
                    d();
                    let e = i[Math.min(l, i.length - 1)];
                    ((l += 1),
                        (t = setTimeout(() => {
                            ((t = void 0), v());
                        }, e)));
                }
                function v() {
                    if (a || r) return;
                    d();
                    let e = new AbortController(),
                        t = {
                            controller: e,
                            timeout: setTimeout(() => {
                                r === t && (e.abort(), (r = void 0), u('offline'), g());
                            }, n),
                        };
                    ((r = t),
                        s(e.signal)
                            .then(() => {
                                a || r !== t || (clearTimeout(t.timeout), (r = void 0), (l = 0), u('online'));
                            })
                            .catch(() => {
                                a || r !== t || (clearTimeout(t.timeout), (r = void 0), u('offline'), g());
                            }));
                }
                function p() {
                    (d(), h(), u('offline'));
                }
                function f() {
                    (d(), v());
                }
                return (
                    window.addEventListener('offline', p),
                    window.addEventListener('online', f),
                    'unknown' === o && v(),
                    {
                        getStatus: () => o,
                        subscribe: (e) => (
                            c.add(e),
                            () => {
                                c.delete(e);
                            }
                        ),
                        dispose: () => {
                            ((a = !0), window.removeEventListener('offline', p), window.removeEventListener('online', f), d(), h(), c.clear());
                        },
                    }
                );
            }
        },
        43540: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => s });
            var i = r(9519);
            class s {
                setPassportUid(e) {
                    let t = this.executionContext.getStore();
                    (void 0 !== t && (t.puid = e), (this.passportUid = e));
                }
                getPassportUid() {
                    return this.passportUid;
                }
                constructor(e) {
                    ((0, i._)(this, 'executionContext', void 0), (0, i._)(this, 'passportUid', void 0), (this.executionContext = e));
                }
            }
        },
        44698: (e, t, r) => {
            'use strict';
            r.d(t, { P: () => o });
            var i = r(9519),
                s = r(10285),
                n = r(42668);
            class o {
                setRedirectUrl(e) {
                    let { pathname: t, host: r, searchParams: i, tld: s } = e;
                    ((this.host = null != r ? r : this.host),
                        (this.tld = null != s ? s : this.tld),
                        (this.searchParams = null != i ? i : this.searchParams),
                        (this.pathname = null != t ? t : this.pathname));
                }
                setRedirectHandler(e) {
                    this.redirect = e;
                }
                setPassportOriginResolver(e) {
                    this.passportOriginResolver = e;
                }
                get passportOrigin() {
                    var e, t;
                    return null != (t = null == (e = this.passportOriginResolver) ? void 0 : e.call(this)) ? t : this.config.passportCredentials.origin;
                }
                getPassportHostWithTld(e, t) {
                    if (!e || !t) return;
                    let {
                        passportCredentials: { host: r },
                    } = this.config;
                    return (0, s.r)(r, this.tld, n.B);
                }
                get passportLogin() {}
                get yandexUid() {}
                observe(e) {}
                disconnect() {}
                constructor(e, t) {
                    ((0, i._)(this, 'storage', void 0),
                        (0, i._)(this, 'config', void 0),
                        (0, i._)(this, 'pathname', void 0),
                        (0, i._)(this, 'searchParams', void 0),
                        (0, i._)(this, 'host', void 0),
                        (0, i._)(this, 'tld', void 0),
                        (0, i._)(this, 'redirect', void 0),
                        (0, i._)(this, 'passportOriginResolver', void 0),
                        (this.storage = e),
                        (this.config = t),
                        (this.pathname = ''),
                        (this.searchParams = ''),
                        (this.host = ''),
                        (this.tld = ''),
                        (this.redirect = () => {}));
                }
            }
        },
        46646: (e, t, r) => {
            var i = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function s(e) {
                if (!r.o(i, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = i[e],
                    s = t[0];
                return r.e(t[1]).then(() => r.t(s, 19));
            }
            ((s.keys = () => Object.keys(i)), (s.id = 46646), (e.exports = s));
        },
        52028: (e, t, r) => {
            'use strict';
            r.d(t, { GY: () => n, BP: () => o });
            var i = r(9519),
                s = r(39499);
            class n {
                async send(e, t) {
                    var r, i, n, o, a, l, c;
                    let { name: u, data: d } = e,
                        h = this.rum._errorSettings,
                        g = this.rum._buildAdditional(h.additional, d),
                        v = this.rum._buildExperiments(null != (c = h.experiments) ? c : []),
                        p = {
                            ...this.rum._vars,
                            '-project': 'music.frontend',
                            '-service': t.service,
                            '-experiments': v,
                            '-yandexuid': h.yandexuid,
                            '-loggedin': h.loggedin,
                            '-referrer': this.rum._getReferrer(h),
                            '-additional': g,
                            '-ts': Date.now(),
                            '-type': 'string',
                            '-name': u,
                            '-value': this.clientType,
                        },
                        f = this.rum._createVarsString(p),
                        m = (null == (r = (i = this.rum).getSetting) ? void 0 : r.call(i, 'reqid')) || '',
                        y = null == (n = (o = this.rum).getSetting) ? void 0 : n.call(o, 'slots'),
                        w = null == (a = (l = this.rum).getSetting) ? void 0 : a.call(l, 'experiments');
                    try {
                        await this.rumResource.sendMetrics({
                            varsString: f,
                            reqid: m,
                            table: 'rum_events',
                            slots: y,
                            experimentsSetting: w,
                            name: u,
                            clientType: this.clientType,
                        });
                    } catch (e) {
                        throw new s.t('Failed to send metrics to RUM', { code: 'E_RUM_METRICS_SEND', cause: e });
                    }
                }
                constructor(e, t, r) {
                    ((0, i._)(this, 'clientType', void 0),
                        (0, i._)(this, 'rumResource', void 0),
                        (0, i._)(this, 'rum', void 0),
                        (this.clientType = e),
                        (this.rumResource = t),
                        (this.rum = r));
                }
            }
            class o {
                async send(e, t) {
                    return new Promise((r) => {
                        let i = { [e.name]: { ...e.data } };
                        (this.yaMetrika.count(i, t.topLevelParameter), r());
                    });
                }
                constructor(e) {
                    ((0, i._)(this, 'yaMetrika', void 0), (this.yaMetrika = e));
                }
            }
        },
        55256: (e, t, r) => {
            var i = {
                './default.ts': [84971, 4971],
                './development.ts': [20911, 3292],
                './production.ts': [43389, 3389],
                './qa.ts': [95452, 3071],
                './stress.ts': [50490, 490],
                './tokens/DevToolsTokens.ts': [3629],
            };
            function s(e) {
                if (!r.o(i, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = i[e],
                    s = t[0];
                return Promise.all(t.slice(1).map(r.e)).then(() => r(s));
            }
            ((s.keys = () => Object.keys(i)), (s.id = 55256), (e.exports = s));
        },
        55267: (e, t, r) => {
            'use strict';
            r.d(t, { o: () => n });
            var i = r(98939),
                s = r(99890);
            let n = (e, t) => async (r) => {
                let n = r.cause;
                if (
                    (0, i.Nh)(n) &&
                    401 ===
                        ((e) => {
                            var t, r, s, n;
                            if ((0, i.Nh)(e.cause))
                                return (
                                    (null == (r = e.cause) || null == (t = r.response) ? void 0 : t.statusCode) ||
                                    (null == (n = e.cause) || null == (s = n.response) ? void 0 : s.status)
                                );
                        })(r)
                )
                    try {
                        let e = await t.about(void 0, { cacheControl: 'no-cache' });
                        (0, s.uV)({ stage: 'account-validation', result: (0, s.UC)(e), decision: 'keep-session' });
                    } catch (r) {
                        let t = (0, s.dM)(r);
                        '401' === t
                            ? ((0, s.uV)({ stage: 'attempt-start', trigger: 'confirmed-401' }),
                              (0, s.uV)({ stage: 'account-validation', result: t, decision: 'redirect-authorization' }),
                              e.redirectToAuthorizationUrl())
                            : (0, s.uV)({ stage: 'account-validation', result: t, decision: 'none' });
                    }
                return r;
            };
        },
        59174: (e, t, r) => {
            'use strict';
            r.d(t, { p: () => n });
            var i = r(10285),
                s = r(42668);
            let n = (e) => {
                let { serviceWorkerPath: t, config: r, urlCapturePattern: n, musicExternalApiPrefixUrl: o, tld: a } = e,
                    l = (0, i.r)(n || ''.concat(o, '/*'), a, s.B);
                l.endsWith('*') || (l += '*');
                let c = new URLSearchParams({ config: JSON.stringify(r), capture: l });
                return ''.concat(t, '?').concat(c.toString());
            };
        },
        66059: (e, t, r) => {
            'use strict';
            r.d(t, { b: () => n });
            var i = r(89916),
                s = r(16992);
            let n = (e) => {
                let t = e.error.bind(e),
                    r = function () {
                        for (var e = arguments.length, r = Array(e), n = 0; n < e; n++) r[n] = arguments[n];
                        let [o, a, l] = r;
                        if (!(o instanceof i.m5)) {
                            if ('string' == typeof a) {
                                let [e, r] = (0, s.$)(a, o);
                                t(e, { ...l, ...r });
                                return;
                            }
                            (o instanceof Error || 'string' == typeof o) && t(o, a);
                        }
                    };
                return new Proxy(e, { get: (e, t, i) => ('error' === t ? r : Reflect.get(e, t, i)) });
            };
        },
        72694: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => s });
            var i = r(9519);
            class s {
                getStore() {
                    return this.store;
                }
                constructor(e) {
                    ((0, i._)(this, 'store', void 0), (this.store = e));
                }
            }
        },
        77348: (e, t, r) => {
            'use strict';
            r.d(t, { q: () => s });
            var i = r(9519);
            class s {
                get(e) {
                    return this.config.get(e);
                }
                set(e, t) {
                    this.config.set(e, t);
                }
                constructor(e) {
                    ((0, i._)(this, 'config', void 0), (this.config = e));
                }
            }
        },
        80643: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => s });
            var i = r(2705);
            let s = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return new i.t({ ...e, name: 'Music Tech Metrics', level: 'info' });
            };
        },
        80750: (e, t, r) => {
            'use strict';
            r.d(t, { s: () => u });
            var i = r(8489),
                s = r(98798),
                n = r(89525),
                o = r(15601);
            let a = { secureFields: r(98939).xW.flatMap((e) => [e, 'http.'.concat(e)]), excludedAttributes: ['error.cause'] };
            var l = r(30282),
                c = r(24794);
            let u = (e) => {
                var t;
                let { environment: r, appVersion: u, requestId: d, disableLogToConsole: h, metrics: g } = e,
                    v = (0, s.r)({
                        app: { name: 'music-frontend', hostname: window.location.hostname, version: null != (t = null != u ? u : c.env.APP_VERSION) ? t : 'unknown' },
                        environment: r,
                        logs: [
                            { logRecordProcessor: (0, o.D)(a) },
                            h ? { type: 'none' } : { type: 'console', showAttributes: !0, batch: !1 },
                            {
                                logRecordExporter: new i.j({
                                    rum: ((e) => {
                                        var t, r;
                                        let { appVersion: i, requestId: s } = e,
                                            { errorBooster: n } = (0, l.$5)();
                                        return {
                                            project: "'".concat(n.project, "'"),
                                            service: null != (r = n.service) ? r : '',
                                            env: n.environment,
                                            platform: (null == (t = window.musicDesktop) ? void 0 : t.runtime.platform) || n.platform,
                                            version: i || n.version,
                                            page: window.location.pathname,
                                            referrer: () => window.location.href.replace(/[?#].*$/, ''),
                                            reqid: s,
                                        };
                                    })({ appVersion: u, requestId: d }),
                                    errorSeverityThreshold: n.F.WARN,
                                }),
                                minSeverity: n.F.WARN,
                                batch: !1,
                            },
                        ],
                        metrics: g,
                    });
                return (
                    v.catch((e) => {
                        console.error('[ClientOtelSdk] Failed to initialize SDK', e);
                    }),
                    v
                );
            };
        },
        83602: (e, t, r) => {
            'use strict';
            r.d(t, { E: () => d });
            var i = r(9519),
                s = r(72542),
                n = r(21424),
                o = r(4653);
            let a = (e) => o.U.parseAcceptLanguage(null != e ? e : void 0);
            var l = r(53470);
            let c = (e) => {
                var t;
                return null != (t = { ru: l.$.RU, en: l.$.EN, uz: l.$.UZ, kk: l.$.KK }[e]) ? t : l.$.RU;
            };
            var u = r(95330);
            class d {
                static getDefaultLocale() {
                    return new Intl.Locale(s.Xn);
                }
                getLocale() {
                    let e;
                    try {
                        e = new Intl.Locale(this.serverDetectedLocale).region;
                    } catch (t) {
                        e = d.getDefaultLocale().region;
                    }
                    return new Intl.Locale(this.language, { region: e });
                }
                getDefaultLanguage() {
                    return c((0, n.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return c((0, n.k)(this.config, this.language));
                }
                setLanguage(e) {
                    var t, r, i;
                    let s = (0, n.k)(this.config, e);
                    s !== (null == (t = this.storage) ? void 0 : t.get()) &&
                        (null == (r = this.storage) || r.set(s), null == (i = this.changeLanguageHandler) || i.onChangeLanguage(s));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((e) => c((0, n.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, n.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, u.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: r, changeLanguageHandler: l, logger: c }) {
                    let u;
                    if (
                        ((0, i._)(this, 'language', void 0),
                        (0, i._)(this, 'storage', void 0),
                        (0, i._)(this, 'dictionary', void 0),
                        (0, i._)(this, 'config', void 0),
                        (0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'changeLanguageHandler', void 0),
                        (0, i._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = r),
                        (this.logger = c),
                        (this.changeLanguageHandler = l),
                        (this.serverDetectedLocale = e),
                        (this.config = s.pE[s.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var d;
                            let e;
                            u = ((e = this.config), new o.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (d = this.storage) ? void 0 : d.get()) || void 0,
                                acceptLangs: a(navigator.languages.join()),
                            });
                        }
                    } else [u] = a(e) || [];
                    this.language = (0, n.k)(this.config, u);
                }
            }
        },
        90692: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => d });
            var i = r(74704),
                s = r(99103),
                n = r(56717),
                o = r(86387),
                a = r(36674),
                l = r(8438),
                c = r(85230),
                u = r(15253);
            let d = (e, t, r) => {
                let { defaultExportIntervalSeconds: d, otlp: h } = e,
                    g = r ? t.get(u.c.TechMetricsExportIntervalSeconds) : null,
                    v = (0, n.F)(g) ? g : d,
                    p = new s.r({ url: h.url, headers: { 'X-Yandex-Music-Client': (0, c._)() }, timeoutMillis: Math.min(h.timeoutMillis, 1e3 * v) });
                return new o.Y({
                    meter: new i.t(),
                    appId: (0, l.y)(),
                    transport: p,
                    exportIntervalMillis: 1e3 * v,
                    isDebugBuild: r && !0 === t.get(u.c.EnableMetricsPluginDebugMode),
                    debugSink: a.i,
                });
            };
        },
        93979: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => s });
            var i = r(2705);
            let s = (e) => new i.t({ name: 'Music App Client', level: 'debug', commonAttributes: () => ({ puid: e.getPassportUid() }) });
        },
        95330: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => c, X: () => l });
            var i = r(39499),
                s = r(72542);
            let n = async (e) => e.then((e) => e.default),
                o = s.pE[s.cy],
                a = o.langs.reduce((e, t) => (e.set(t, async () => n(r(3017)('./'.concat(t, '.json')))), e), new Map()),
                l = o.langs.reduce((e, t) => (e.set(t, async () => n(r(46646)('./'.concat(t, '.json')))), e), new Map()),
                c = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a,
                        r = t.get(e),
                        s = t.get('ru');
                    if (r) return r();
                    if (s) return s();
                    throw new i.t('No translations for '.concat(e, ' or ru languages'));
                };
        },
    },
]);

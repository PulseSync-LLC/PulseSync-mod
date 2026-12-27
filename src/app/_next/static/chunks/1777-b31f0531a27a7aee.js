(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1777],
    {
        7628: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => p });
            var s = r(88800),
                o = r(74648),
                n = r(58390),
                i = r(17392),
                a = r(18755),
                u = r(31006),
                c = r(24767),
                l = r(99890),
                d = r(4086),
                h = r(41928);
            let p = (e) => {
                let { size: t = 'm', variant: r = 'default', color: p = 'primary', withRipple: f = !0, buttonText: E, isBlock: _, key: m, className: y } = e,
                    v = (0, n.useRouter)(),
                    O = (0, h.N)().get(d.QG),
                    g = (0, a.c)(() => {
                        O.authorizationUrl && ((0, l.uV)({ stage: 'attempt-start', trigger: 'user' }), v.push(O.authorizationUrl));
                    });
                return (0, s.jsx)(
                    u.t,
                    {
                        onClick: g,
                        className: y,
                        isBlock: _,
                        color: p,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: f,
                        'data-test-id': i.S7.UNAUTHORIZED_BUTTON,
                        children: E || (0, s.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, s.jsx)(o.A, { id: 'authorization.enter-button' }) }),
                    },
                    m,
                );
            };
        },
        16992: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => u });
            var s = r(95958),
                o = r(3176),
                n = r(50273),
                i = r(57276);
            let a = function (e) {
                if (!(0, n.A)(e)) return !1;
                var t = (0, o.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, i.A)(e));
            };
            function u(e, t) {
                let r = ((e) => {
                        try {
                            return a(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    o = { [s.R8]: r.message };
                return ('code' in r && ('string' == typeof r.code || 'number' == typeof r.code) && (o[s.Vj] = r.code), [{ name: r.name, message: e, stack: r.stack }, o]);
            }
        },
        17017: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { Z: () => s }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(s || (s = {})));
        },
        19840: (e, t, r) => {
            'use strict';
            (r.d(t, { G: () => o }), r(46606));
            var s = r(91136);
            class o extends s.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, o.prototype));
                }
            }
        },
        31777: (e, t, r) => {
            'use strict';
            r.d(t, { SlidesWebView: () => d });
            var s = r(88800),
                o = r(84961),
                n = r(33580),
                i = r(57328),
                a = r(42940),
                u = r(4086),
                c = r(41928),
                l = r(72131);
            let d = (0, o.PA)((e) => {
                let { consumer: t, entityId: r } = e,
                    o = (0, c.N)().get(u.V4),
                    d = (0, l._)(o.webHost),
                    h = '/apps/slides/'.concat(t),
                    { href: p } = (0, n.no)(void 0 === r ? h : ''.concat(h, '/:entityId'), {
                        params: void 0 === r ? void 0 : { entityId: r },
                        options: { host: 'https://'.concat(d) },
                    });
                return (0, s.jsx)(i.WithAuth, { withRedirectToMainPage: !1, children: (0, s.jsx)(a.WebViewPage, { url: p }) });
            });
        },
        42674: (e) => {
            e.exports = {
                root: 'Login_root__VtFg_',
                title: 'Login_title__dqQz1',
                important: 'Login_important__Z8S9I',
                text: 'Login_text__1uju5',
                button: 'Login_button__ZYvZY',
            };
        },
        46606: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { X: () => s }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(s || (s = {})));
        },
        57276: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => l });
            var s = r(3176),
                o = r(1812),
                n = r(50273),
                i = Object.prototype,
                a = Function.prototype.toString,
                u = i.hasOwnProperty,
                c = a.call(Object);
            let l = function (e) {
                if (!(0, n.A)(e) || '[object Object]' != (0, s.A)(e)) return !1;
                var t = (0, o.A)(e);
                if (null === t) return !0;
                var r = u.call(t, 'constructor') && t.constructor;
                return 'function' == typeof r && r instanceof r && a.call(r) == c;
            };
        },
        57328: (e, t, r) => {
            'use strict';
            r.d(t, { WithAuth: () => m });
            var s = r(88800),
                o = r(84961),
                n = r(58390),
                i = r(65724),
                a = r(74648),
                u = r(17392),
                c = r(97674),
                l = r(24767),
                d = r(7628),
                h = r(42674),
                p = r.n(h);
            let f = (0, o.PA)(() =>
                (0, s.jsxs)('div', {
                    className: p().root,
                    'data-test-id': u.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, s.jsx)(c.t, {
                            className: (0, i.$)(p().title, p().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': u.e8.login.LOGIN_TITLE,
                            children: (0, s.jsx)(a.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, s.jsx)(l.t, {
                            className: (0, i.$)(p().text, p().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': u.e8.login.LOGIN_TEXT,
                            children: (0, s.jsx)(a.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, s.jsx)(d.H, { size: 'l', className: p().button }),
                    ],
                }),
            );
            var E = r(4370),
                _ = r(72288);
            let m = (0, o.PA)((e) => {
                let { children: t, withRedirectToMainPage: r } = e,
                    { user: o } = (0, _.g)();
                return o.isAuthorized ? t : (r && (0, n.redirect)(E.Z.main.href), (0, s.jsx)(f, {}));
            });
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function r(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function s(e) {
                var s = [];
                return (function e(o) {
                    if (null === o || 'object' != typeof o) return o;
                    if (-1 !== s.indexOf(o)) return '[Circular]';
                    if ((s.push(o), 'function' == typeof o.toJSON))
                        try {
                            var n = e(o.toJSON());
                            return (s.pop(), n);
                        } catch (e) {
                            return r(e);
                        }
                    if (Array.isArray(o)) {
                        var i = o.map(e);
                        return (s.pop(), i);
                    }
                    var a = Object.keys(o).reduce(function (s, n) {
                        return (
                            (s[n] = e(
                                (function (e, s) {
                                    if (t.call(e, s))
                                        try {
                                            return e[s];
                                        } catch (e) {
                                            return r(e);
                                        }
                                    return e[s];
                                })(o, n),
                            )),
                            s
                        );
                    }, {});
                    return (s.pop(), a);
                })(e);
            }
            ((e.exports = function (e, t, r) {
                return JSON.stringify(s(e), t, r);
            }),
                (e.exports.ensureProperties = s));
        },
        72131: (e, t, r) => {
            'use strict';
            r.d(t, { _: () => i });
            var s = r(10285),
                o = r(42668),
                n = r(72288);
            let i = (e) => {
                let { location: t } = (0, n.g)();
                return (0, s.r)(e, t.tld, o.B);
            };
        },
        89916: (e, t, r) => {
            'use strict';
            r.d(t, { GX: () => n.G, X1: () => s.X, m5: () => o.m });
            var s = r(46606),
                o = r(91136),
                n = r(19840);
            r(17017);
        },
        91136: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => o });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: r = 'E_INTERNAL', data: o = {}, ...n } = t,
                        i = e || 'Internal error';
                    (super(i, n), (this.message = i), (this.code = r), (this.data = o), (this.stack = Error(i).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
            class o extends s {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...r } = {}) {
                    (super(e, { code: t, ...r }), Object.setPrototypeOf(this, o.prototype));
                }
            }
        },
        95958: (e, t, r) => {
            'use strict';
            r.d(t, { J9: () => a, NU: () => n, R8: () => l, U_: () => o, VT: () => i, Vj: () => d, n4: () => c, uU: () => s, z9: () => u });
            var s = 'http.method',
                o = 'http.url',
                n = 'http.url.query',
                i = 'http.request.headers',
                a = 'http.response.headers',
                u = 'http.status_code',
                c = 'http.response.duration',
                l = 'exception.message',
                d = 'exception.code';
        },
        98331: (e, t, r) => {
            'use strict';
            function s({ component: e, status: t, method: r, path: s, host: o }) {
                let n = o ? `${o} ` : '';
                return `[${e}] Request ${t} ${r} ${n}${s}`;
            }
            r.d(t, { n: () => s });
        },
        98939: (e, t, r) => {
            'use strict';
            r.d(t, { dZ: () => E, Nh: () => _, xW: () => l });
            var s = r(9519),
                o = r(98331),
                n = r(95958),
                i = r(33580),
                a = r(16992),
                u = r(69629);
            function c(e, t, r) {
                let s = (function (e) {
                    try {
                        switch (typeof e) {
                            case 'string':
                            case 'number':
                            case 'boolean':
                                return e;
                            case 'object':
                                if (null === e) return;
                                if (Array.isArray(e))
                                    return e.flatMap((e) => {
                                        switch (typeof e) {
                                            case 'string':
                                            case 'number':
                                            case 'boolean':
                                                return [String(e)];
                                            case 'object':
                                                return [null === e ? 'null' : u(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return u(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(r);
                void 0 !== s && (e[t] = s);
            }
            let l = [
                'request.headers.cookie',
                'request.headers.x-ya-service-ticket',
                'request.headers.x-ya-user-ticket',
                'request.headers.authorization',
                'request.headers.x-authorization',
                'request.headers.x-yandex-music-crowdtest-token',
                'request.headers.content-security-policy',
                'request.headers.x-ya-balancer-service-ticket',
                'request.headers.x-balancer-tvm-service-ticket',
                'response.headers.cookie',
                'response.headers.set-cookie',
                'response.headers.x-ya-service-ticket',
                'response.headers.x-ya-user-ticket',
                'response.headers.x-ya-balancer-service-ticket',
                'response.headers.x-balancer-tvm-service-ticket',
                'response.headers.x-authorization',
                'response.headers.content-security-policy',
            ];
            function d(e, t) {
                let r = {},
                    s = e instanceof Headers ? e.entries() : Object.entries((0, i.u4)(e) ? e : {}),
                    o = 'request' === t ? n.VT : n.J9;
                for (let [e, t] of s) {
                    let s = e.toLowerCase(),
                        n = l.includes('request.headers.'.concat(s)) || l.includes('response.headers.'.concat(s)) ? 'SECRET' : t;
                    c(r, ''.concat(o, '.').concat(s), n);
                }
                return r;
            }
            function h(e) {
                return (0, i.u4)(e) ? e : {};
            }
            function p(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function f(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class E {
                logError(e, t, r, s) {
                    var o, n, i;
                    let a = h(r.cause),
                        u = h(a.request),
                        c = h(a.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (o = u.method) ? o : c.method,
                            url: p(u.url) || p(u.requestUrl) || p(c.url),
                            headers: null != (n = u.headers) ? n : c.headers,
                            body: 'function' == typeof u.json ? void 0 : null != (i = u.json) ? i : c.json,
                        },
                        response: void 0 === a.response ? void 0 : h(a.response),
                        error: r,
                        retryCount: s,
                    });
                }
                log(e) {
                    var t, r;
                    let { level: s, status: i, request: u, error: l } = e,
                        E = p(u.url),
                        _ = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(E),
                        m = (function (e, t, r) {
                            let { request: s, response: o, retryCount: i } = e,
                                a = {};
                            if (
                                (c(a, n.uU, s.method),
                                c(a, n.U_, t),
                                c(a, n.NU, (null == r ? void 0 : r.search) ? r.search.slice(1) : void 0),
                                c(a, 'http.request.body', s.body),
                                c(a, 'http.request.retries', i),
                                Object.assign(a, d(s.headers, 'request')),
                                o)
                            ) {
                                let e = h(o.timings);
                                (c(a, n.z9, f(o)), c(a, n.n4, h(e.phases).total), Object.assign(a, d(o.headers, 'response')));
                            }
                            return a;
                        })(e, E, _),
                        y = 'string' == typeof u.method && u.method ? u.method : 'unknown',
                        v = (0, o.n)({
                            component: 'Resource',
                            status: i,
                            method: y,
                            host: null != (t = null == _ ? void 0 : _.origin) ? t : 'unknown',
                            path: null != (r = null == _ ? void 0 : _.pathname) ? r : 'unknown',
                        });
                    if (!l) return void this.logger[s](v, m);
                    let [O, g] = (0, a.$)(v, l),
                        x = { ...m, ...g };
                    (c(x, 'exception.data', l.data), this.logger[s](O, x));
                }
                constructor(e) {
                    ((0, s._)(this, 'logger', void 0),
                        (0, s._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, s._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, s._)(this, 'afterResponseHook', (e) => {
                            let t = h(e),
                                r = f(t);
                            if (void 0 !== r && r >= 200 && r <= 299) {
                                let r = h(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: r.method, url: e.url, headers: r.headers, body: r.body }, response: t });
                            }
                            return e;
                        }),
                        (0, s._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let _ = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99890: (e, t, r) => {
            'use strict';
            r.d(t, { C8: () => n, UC: () => i, dM: () => a, uV: () => u });
            var s = r(89916),
                o = r(98939);
            let n = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                i = (e) => (e.uid ? 'authorized' : 'no-uid'),
                a = (e) => {
                    if (!(e instanceof s.m5) || !(0, o.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, o.Nh)(e.cause)) return;
                        let t = e.cause.response;
                        if ('object' == typeof t && null !== t) {
                            if ('statusCode' in t && 'number' == typeof t.statusCode) return t.statusCode;
                            if ('status' in t && 'number' == typeof t.status) return t.status;
                        }
                    })(e);
                    return void 0 === t ? 'transport' : 401 === t ? '401' : t >= 400 && t < 500 ? '4xx' : t >= 500 && t < 600 ? '5xx' : 'unexpected';
                },
                u = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
]);

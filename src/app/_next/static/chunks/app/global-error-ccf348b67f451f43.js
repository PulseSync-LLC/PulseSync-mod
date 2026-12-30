(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4219],
    {
        22834: () => {},
        41207: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 92814));
        },
        92814: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { default: () => u }));
            var s = r(88800),
                o = r(53548),
                n = r(75994),
                a = r(44084),
                i = r(98939);
            let l = new a.r({ maxLogLevel: n.cm.DEBUG, secureFields: i.xW, disableLogToConsole: !0 }),
                c = (e) => {
                    let { error: t, logPrefix: r, assetPrefix: n } = e;
                    return (
                        (0, o.useEffect)(() => {
                            l.error('['.concat(r, '] ').concat(t.message), { additional: t, type: 'error-boundary' });
                        }, [t, r]),
                        (0, s.jsxs)('html', {
                            children: [
                                (0, s.jsxs)('head', {
                                    children: [
                                        (0, s.jsx)('link', {
                                            rel: 'preload',
                                            as: 'font',
                                            href: ''.concat(n, '/fonts/YSText-Regular.woff2'),
                                            type: 'font/woff2',
                                            crossOrigin: '',
                                        }),
                                        (0, s.jsx)('link', {
                                            rel: 'preload',
                                            as: 'font',
                                            href: ''.concat(n, '/fonts/YSText-Medium.woff2'),
                                            type: 'font/woff2',
                                            crossOrigin: '',
                                        }),
                                        (0, s.jsx)('link', {
                                            rel: 'preload',
                                            as: 'font',
                                            href: ''.concat(n, '/fonts/YSText-Bold.woff2'),
                                            type: 'font/woff2',
                                            crossOrigin: '',
                                        }),
                                        (0, s.jsx)('link', {
                                            rel: 'preload',
                                            as: 'font',
                                            href: ''.concat(n, '/fonts/YSMusic-HeadlineBold.woff2'),
                                            type: 'font/woff2',
                                            crossOrigin: '',
                                        }),
                                        (0, s.jsx)('link', { rel: 'stylesheet', href: ''.concat(n, '/styles/fonts.css') }),
                                    ],
                                }),
                                (0, s.jsx)('body', {
                                    className: 'ym-font-music',
                                    children: (0, s.jsx)('div', {
                                        style: { display: 'grid', placeItems: 'center', height: '100dvh', textAlign: 'center', margin: '0.5rem' },
                                        children: '\xabApplication error: a client-side exception has occurred (see the browser console for more information)\xbb',
                                    }),
                                }),
                            ],
                        })
                    );
                };
            function u(e) {
                let { error: t } = e;
                return (0, s.jsx)(c, { error: t, logPrefix: 'Desktop application fatal error', assetPrefix: '' });
            }
            r(22834);
        },
        98939: (e, t, r) => {
            'use strict';
            r.d(t, { dZ: () => y, Nh: () => g, xW: () => u });
            var s = r(9519),
                o = r(98331),
                n = r(95958),
                a = r(33580),
                i = r(16992),
                l = r(69629);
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
                                                return [null === e ? 'null' : l(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return l(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(r);
                void 0 !== s && (e[t] = s);
            }
            let u = [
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
                    s = e instanceof Headers ? e.entries() : Object.entries((0, a.u4)(e) ? e : {}),
                    o = 'request' === t ? n.VT : n.J9;
                for (let [e, t] of s) {
                    let s = e.toLowerCase(),
                        n = u.includes('request.headers.'.concat(s)) || u.includes('response.headers.'.concat(s)) ? 'SECRET' : t;
                    c(r, ''.concat(o, '.').concat(s), n);
                }
                return r;
            }
            function h(e) {
                return (0, a.u4)(e) ? e : {};
            }
            function f(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function p(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class y {
                logError(e, t, r, s) {
                    var o, n, a;
                    let i = h(r.cause),
                        l = h(i.request),
                        c = h(i.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (o = l.method) ? o : c.method,
                            url: f(l.url) || f(l.requestUrl) || f(c.url),
                            headers: null != (n = l.headers) ? n : c.headers,
                            body: 'function' == typeof l.json ? void 0 : null != (a = l.json) ? a : c.json,
                        },
                        response: void 0 === i.response ? void 0 : h(i.response),
                        error: r,
                        retryCount: s,
                    });
                }
                log(e) {
                    var t, r;
                    let { level: s, status: a, request: l, error: u } = e,
                        y = f(l.url),
                        g = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(y),
                        m = (function (e, t, r) {
                            let { request: s, response: o, retryCount: a } = e,
                                i = {};
                            if (
                                (c(i, n.uU, s.method),
                                c(i, n.U_, t),
                                c(i, n.NU, (null == r ? void 0 : r.search) ? r.search.slice(1) : void 0),
                                c(i, 'http.request.body', s.body),
                                c(i, 'http.request.retries', a),
                                Object.assign(i, d(s.headers, 'request')),
                                o)
                            ) {
                                let e = h(o.timings);
                                (c(i, n.z9, p(o)), c(i, n.n4, h(e.phases).total), Object.assign(i, d(o.headers, 'response')));
                            }
                            return i;
                        })(e, y, g),
                        x = 'string' == typeof l.method && l.method ? l.method : 'unknown',
                        b = (0, o.n)({
                            component: 'Resource',
                            status: a,
                            method: x,
                            host: null != (t = null == g ? void 0 : g.origin) ? t : 'unknown',
                            path: null != (r = null == g ? void 0 : g.pathname) ? r : 'unknown',
                        });
                    if (!u) return void this.logger[s](b, m);
                    let [v, k] = (0, i.$)(b, u),
                        q = { ...m, ...k };
                    (c(q, 'exception.data', u.data), this.logger[s](v, q));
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
                                r = p(t);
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
            let g = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
    },
    (e) => {
        (e.O(0, [9177, 2722, 4505, 4786, 9306, 3654, 763, 2670, 7358], () => e((e.s = 41207))), (_N_E = e.O()));
    },
]);

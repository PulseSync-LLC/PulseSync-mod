'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3037],
    {
        33037: (t, e, r) => {
            r.d(e, { initMocks: () => _ });
            var a = r(91008),
                n = r(99714),
                l = r(95576),
                i = r(57721),
                o = r(25420);
            let u = (t, e) => {
                    var r;
                    return 'string' == typeof t && (null != (r = t.split(';')[0]) ? r : '').trim().toLowerCase() === e.trim().toLowerCase();
                },
                s = async (t, e) => {
                    try {
                        let r = await fetch((0, o.X)(t));
                        if (!r.ok) {
                            let a = 'Failed to load data from URL: '.concat(r.status, ' ').concat(r.statusText);
                            return (null == e || e(a, { url: t, status: r.status, statusText: r.statusText }), null);
                        }
                        if (u(r.headers.get('content-type'), 'application/json')) return await r.json();
                        return await r.text();
                    } catch (r) {
                        return (null == e || e('Failed to load data from URL: '.concat(String(r)), { url: t, error: r }), null);
                    }
                },
                c = (t, e) => {
                    try {
                        return new URL(t);
                    } catch (r) {
                        return (null == e || e('Failed to convert '.concat(t, ' to URL: ').concat(String(r)), { url: t, error: r }), null);
                    }
                },
                f = async (t) => {
                    var e;
                    let { getMocksConfiguration: r, log: a } = t,
                        n = await Promise.resolve(r());
                    if (!n) return null;
                    let l = null == (e = c(n)) ? void 0 : e.href;
                    return l
                        ? await s(l, a)
                        : ((t, e) => {
                              try {
                                  return JSON.parse(t);
                              } catch (r) {
                                  return (null == e || e('Failed to parse configuration', { jsonString: t }), null);
                              }
                          })(n, a);
                };
            var d = r(46419);
            let v = (t) => 'object' == typeof t && null !== t && !Array.isArray(t),
                h = async (t, e) => {
                    if (!u(t.headers.get('content-type'), 'application/json') || t.bodyUsed) return null;
                    try {
                        let e = await t.clone().json();
                        if (!v(e)) return null;
                        let r = {};
                        if (
                            ('string' == typeof e.operationName && (r.operationName = e.operationName),
                            v(e.variables) && (r.variables = e.variables),
                            !r.operationName && !r.variables)
                        )
                            return null;
                        return r;
                    } catch (t) {
                        return (null == e || e('GraphQL payload: failed to parse JSON body', { error: t }), null);
                    }
                },
                p = /^(http|https):\/\//i,
                g = (t) => p.test(t),
                y = /\{(\w+)\}/g,
                w = (t, e, r) => {
                    let a = ((t, e) =>
                        'string' == typeof t && e
                            ? t.replace(y, (t, r) => {
                                  let a = e[r];
                                  return void 0 !== a ? String(a) : t;
                              })
                            : t)(e, r);
                    return String(t) === String(a);
                },
                m = (t) => {
                    if (void 0 === t) return null;
                    if (Array.isArray(t)) {
                        var e;
                        return null != (e = t[0]) ? e : null;
                    }
                    return String(t);
                },
                b = async (t, e, r, a) => {
                    let n,
                        l,
                        i = c(e.url, a);
                    if (!i) return null;
                    let o = async function () {
                        let s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
                            c = t[s];
                        if (!c) return null;
                        let f = g(c.url) || c.url.startsWith('*') ? c.url : '*'.concat(c.url),
                            { matches: v, params: p } = (0, d.Os)(i, f),
                            y = !c.method || c.method.toLowerCase() === e.method.toLowerCase(),
                            b = async () => o(s + 1);
                        if (!v || !y) return b();
                        if (!c.matchers) return c;
                        let { path: S, queryString: N, formData: k, graphQL: j, headers: I } = c.matchers;
                        if (
                            (S &&
                                !((t, e, r) => {
                                    for (let [a, n] of Object.entries(e)) if (!w(m(t[a]), n, r)) return !1;
                                    return !0;
                                })(null != p ? p : {}, S, r)) ||
                            (N &&
                                !((t, e, r) => {
                                    for (let [a, n] of Object.entries(e)) if (!w(t.get(a), n, r)) return !1;
                                    return !0;
                                })(i.searchParams, N, r)) ||
                            (k &&
                                (void 0 === n && (n = u(e.headers.get('content-type'), 'multipart/form-data') ? await e.formData() : null),
                                n &&
                                    !((t, e, r) => {
                                        for (let [a, n] of Object.entries(e)) {
                                            let e = t.getAll(a).map((t) => String(t));
                                            for (let t of n) if (!e.find((e) => w(e, t, r))) return !1;
                                        }
                                        return !0;
                                    })(n, k, r)))
                        )
                            return b();
                        if (j) {
                            var O;
                            if (
                                (void 0 === l && (l = await h(e, a)),
                                !(
                                    (O = l) &&
                                    w(O.operationName, j.operationName, r) &&
                                    (!j.variables ||
                                        (O.variables &&
                                            Object.entries(j.variables).every((t) => {
                                                var e;
                                                let [a, n] = t;
                                                return w(String(null == (e = O.variables) ? void 0 : e[a]), n, r);
                                            })))
                                ))
                            )
                                return b();
                        }
                        return I &&
                            !((t, e, r) => {
                                for (let [a, n] of Object.entries(e)) if (!w(t.get(a), n, r)) return !1;
                                return !0;
                            })(e.headers, I, r)
                            ? b()
                            : c;
                    };
                    return o();
                },
                S = async (t, e, r) => {
                    var a;
                    if (!t) return null;
                    let n =
                        null ==
                        (a = c(
                            ((t, e) => {
                                if (!e || g(t)) return t;
                                let r = e.replace(/\/+$/, ''),
                                    a = t.replace(/^\/+/, '');
                                return ''.concat(r, '/').concat(a);
                            })(t, e),
                            r,
                        ))
                            ? void 0
                            : a.href;
                    return n ? await s(n, r) : null;
                };
            var N = r(57276),
                k = r(33396),
                j = r(93043);
            let I = (t, e) => {
                    if ((0, N.A)(e) && !(0, N.A)(t)) return (0, k.A)(e);
                },
                O = 0x100000000 - 1,
                L = (t) => {
                    let e = Number(t);
                    return Number.isInteger(e) && e >= 0 && e < O && String(e) === t;
                },
                T = new Set([204, 205, 304]),
                _ = async (t) => {
                    if (globalThis.MSW_INIT_PROMISE) return void (await globalThis.MSW_INIT_PROMISE);
                    (await t.getMocksConfiguration()) &&
                        ((globalThis.MSW_INIT_PROMISE = new Promise((e, r) => {
                            let o = ((t) => {
                                    let { urlCapturePattern: e = '*' } = t;
                                    return (e.endsWith('*') || (e += '*'), { ...t, urlCapturePattern: e });
                                })(t),
                                { serviceWorkerUrl: u, urlCapturePattern: s } = o,
                                c = ((t) => [
                                    n.L.all(t.urlCapturePattern, async (e) => {
                                        var r;
                                        let { request: a } = e,
                                            n = await f(t);
                                        if (!n) return (0, l.l)();
                                        let o = await b(n, a, t.variables, t.log);
                                        if (!o) return (0, l.l)();
                                        let { mockUrl: u, status: s = 200, headers: c = {}, delay: d = 0 } = o,
                                            v = await S(u, t.mocksProviderUrl, t.log),
                                            h = o.overrides
                                                ? ((t, e) => {
                                                      let r = Array.isArray(t) && Object.keys(null != e ? e : {}).every(L);
                                                      return (0, j.A)(r ? [] : {}, t, e, I);
                                                  })(v, o.overrides)
                                                : v;
                                        return (d && (await new Promise((t) => setTimeout(t, d))),
                                        null == (r = t.log) || r.call(t, 'URL was mocked: '.concat(a.url), { rule: o, body: h }),
                                        T.has(s))
                                            ? new i.cS(null, { status: s, headers: c })
                                            : i.cS.json(h, { status: s, headers: c });
                                    }),
                                ])(o),
                                d = (0, a.k)(...c),
                                v = new URL(u || '/mockServiceWorker.js', window.location.href);
                            (v.searchParams.set('capture', s),
                                d
                                    .start({ onUnhandledRequest: 'bypass', serviceWorker: { url: v.toString() } })
                                    .then(e)
                                    .catch((t) => r(Error('Client MSW initialization failed: '.concat(String(t))))));
                        })),
                        await globalThis.MSW_INIT_PROMISE);
                };
        },
    },
]);

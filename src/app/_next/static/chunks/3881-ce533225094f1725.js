'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3881],
    {
        4161: (t, e, r) => {
            let n, o;
            r.d(e, { MR: () => f, P2: () => p });
            let i = (t, e) => e.some((e) => t instanceof e),
                s = new WeakMap(),
                a = new WeakMap(),
                c = new WeakMap(),
                u = {
                    get(t, e, r) {
                        if (t instanceof IDBTransaction) {
                            if ('done' === e) return s.get(t);
                            if ('store' === e) return r.objectStoreNames[1] ? void 0 : r.objectStore(r.objectStoreNames[0]);
                        }
                        return l(t[e]);
                    },
                    set: (t, e, r) => ((t[e] = r), !0),
                    has: (t, e) => (t instanceof IDBTransaction && ('done' === e || 'store' === e)) || e in t,
                };
            function l(t) {
                if (t instanceof IDBRequest) {
                    let e = new Promise((e, r) => {
                        let n = () => {
                                (t.removeEventListener('success', o), t.removeEventListener('error', i));
                            },
                            o = () => {
                                (e(l(t.result)), n());
                            },
                            i = () => {
                                (r(t.error), n());
                            };
                        (t.addEventListener('success', o), t.addEventListener('error', i));
                    });
                    return (c.set(e, t), e);
                }
                if (a.has(t)) return a.get(t);
                let e = (function (t) {
                    if ('function' == typeof t)
                        return (o || (o = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(t)
                            ? function (...e) {
                                  return (t.apply(h(this), e), l(this.request));
                              }
                            : function (...e) {
                                  return l(t.apply(h(this), e));
                              };
                    return (t instanceof IDBTransaction &&
                        (function (t) {
                            if (s.has(t)) return;
                            let e = new Promise((e, r) => {
                                let n = () => {
                                        (t.removeEventListener('complete', o), t.removeEventListener('error', i), t.removeEventListener('abort', i));
                                    },
                                    o = () => {
                                        (e(), n());
                                    },
                                    i = () => {
                                        (r(t.error || new DOMException('AbortError', 'AbortError')), n());
                                    };
                                (t.addEventListener('complete', o), t.addEventListener('error', i), t.addEventListener('abort', i));
                            });
                            s.set(t, e);
                        })(t),
                    i(t, n || (n = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])))
                        ? new Proxy(t, u)
                        : t;
                })(t);
                return (e !== t && (a.set(t, e), c.set(e, t)), e);
            }
            let h = (t) => c.get(t);
            function p(t, e, { blocked: r, upgrade: n, blocking: o, terminated: i } = {}) {
                let s = indexedDB.open(t, e),
                    a = l(s);
                return (
                    n &&
                        s.addEventListener('upgradeneeded', (t) => {
                            n(l(s.result), t.oldVersion, t.newVersion, l(s.transaction), t);
                        }),
                    r && s.addEventListener('blocked', (t) => r(t.oldVersion, t.newVersion, t)),
                    a
                        .then((t) => {
                            (i && t.addEventListener('close', () => i()), o && t.addEventListener('versionchange', (t) => o(t.oldVersion, t.newVersion, t)));
                        })
                        .catch(() => {}),
                    a
                );
            }
            function f(t, { blocked: e } = {}) {
                let r = indexedDB.deleteDatabase(t);
                return (e && r.addEventListener('blocked', (t) => e(t.oldVersion, t)), l(r).then(() => void 0));
            }
            let d = ['get', 'getKey', 'getAll', 'getAllKeys', 'count'],
                g = ['put', 'add', 'delete', 'clear'],
                y = new Map();
            function m(t, e) {
                if (!(t instanceof IDBDatabase && !(e in t) && 'string' == typeof e)) return;
                if (y.get(e)) return y.get(e);
                let r = e.replace(/FromIndex$/, ''),
                    n = e !== r,
                    o = g.includes(r);
                if (!(r in (n ? IDBIndex : IDBObjectStore).prototype) || !(o || d.includes(r))) return;
                let i = async function (t, ...e) {
                    let i = this.transaction(t, o ? 'readwrite' : 'readonly'),
                        s = i.store;
                    return (n && (s = s.index(e.shift())), (await Promise.all([s[r](...e), o && i.done]))[0]);
                };
                return (y.set(e, i), i);
            }
            u = ((t) => ({ ...t, get: (e, r, n) => m(e, r) || t.get(e, r, n), has: (e, r) => !!m(e, r) || t.has(e, r) }))(u);
            let b = ['continue', 'continuePrimaryKey', 'advance'],
                v = {},
                j = new WeakMap(),
                _ = new WeakMap(),
                A = {
                    get(t, e) {
                        if (!b.includes(e)) return t[e];
                        let r = v[e];
                        return (
                            r ||
                                (r = v[e] =
                                    function (...t) {
                                        j.set(this, _.get(this)[e](...t));
                                    }),
                            r
                        );
                    },
                };
            async function* w(...t) {
                let e = this;
                if ((e instanceof IDBCursor || (e = await e.openCursor(...t)), !e)) return;
                let r = new Proxy(e, A);
                for (_.set(r, e), c.set(r, h(e)); e;) (yield r, (e = await (j.get(r) || e.continue())), j.delete(r));
            }
            function O(t, e) {
                return (e === Symbol.asyncIterator && i(t, [IDBIndex, IDBObjectStore, IDBCursor])) || ('iterate' === e && i(t, [IDBIndex, IDBObjectStore]));
            }
            u = ((t) => ({ ...t, get: (e, r, n) => (O(e, r) ? w : t.get(e, r, n)), has: (e, r) => O(e, r) || t.has(e, r) }))(u);
        },
        4436: (t, e, r) => {
            r.d(e, { Y: () => n });
            class n {
                httpClient;
                constructor(t) {
                    this.httpClient = t;
                }
            }
        },
        9666: (t, e, r) => {
            r.d(e, { X: () => o });
            var n = r(4436);
            class o extends n.Y {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t), (this.httpClient = t), (this.config = e));
                }
                createHttpOptions(t, e = {}) {
                    let { timeoutKey: r, params: n, headers: o, signal: i, cacheControl: s, ...a } = t,
                        { prefixUrl: c, ...u } = a,
                        { timeouts: l = this.config.timeouts, withoutPrefixUrl: h, withoutHeaders: p } = e,
                        f = l?.[r],
                        d = p ? void 0 : (o ?? this.createRequestHeaders({ params: n, timeout: f }));
                    s && ((d ??= {})['cache-control'] = s);
                    let g = c ?? this.config.prefixUrl,
                        y = { headers: d, retry: this.getRetryPolicyConfig(), timeout: f, signal: i, ...u };
                    return h ? y : { prefixUrl: g, ...y };
                }
                createRequestHeaders(t = {}) {
                    let { params: e, timeout: r } = t,
                        n = this.createRequestHeadersFromParams(e);
                    if ((e?.common?.sendRequestDeadline ?? this.config.params.common.sendRequestDeadline) && void 0 !== r) {
                        let t = Date.now() + r;
                        n['x-request-deadline-ms'] = String(t);
                    }
                    return n;
                }
                createRequestHeadersFromParams(t) {
                    let e = t?.common?.oauth || this.config.params.common.oauth,
                        r = t?.common?.client || this.config.params.common.client,
                        n = t?.common?.language || this.config.params.common.language,
                        o = t?.common?.device || this.config.params.common.device,
                        i = t?.common?.multiAuthUserId || this.config.params.common.multiAuthUserId,
                        s = t?.common?.blackbox?.userTicket || this.config.params.common.blackbox?.userTicket,
                        a = t?.common?.tvm?.serviceTicket || this.config.params.common.tvm?.serviceTicket,
                        c = t?.common?.withoutInvocationInfo ?? !0,
                        u = t?.common?.icookie || this.config.params.common.icookie,
                        l = t?.common?.requestId || this.config.params.common.requestId,
                        h = t?.common?.clientIp || this.config.params.common.clientIp,
                        p = t?.common?.tracestate || this.config.params.common.tracestate,
                        f = t?.common?.traceparent || this.config.params.common.traceparent,
                        d = t?.common?.referer || this.config.params.common.referer,
                        g = {
                            authorization: void 0 !== e ? `OAuth ${e}` : void 0,
                            'x-yandex-music-client': r,
                            'accept-language': n,
                            'x-yandex-music-device': o,
                            'x-yandex-music-multi-auth-user-id': void 0 !== i ? String(i) : void 0,
                        };
                    return (
                        void 0 !== s && (g['x-ya-user-ticket'] = s),
                        void 0 !== a && (g['x-ya-service-ticket'] = a),
                        c && (g['x-yandex-music-without-invocation-info'] = '1'),
                        void 0 !== u && (g['x-yandex-icookie'] = u),
                        void 0 !== l && (g['x-request-id'] = l),
                        void 0 !== h && ((g['x-forwarded-for-y'] = h), (g['x-forwarded-for'] = h)),
                        void 0 !== p && (g.tracestate = p),
                        void 0 !== f && (g.traceparent = f),
                        void 0 !== d && (g.referer = d),
                        g
                    );
                }
                getRetryPolicyConfig() {
                    return { config: this.config.retryPolicyConfig };
                }
            }
        },
        17805: (t, e, r) => {
            r.d(e, { A: () => n });
            var n = r(35121).A.Symbol;
        },
        23706: (t, e, r) => {
            var n;
            (r.d(e, { p: () => n }),
                (function (t) {
                    ((t.WEB_MAIN = 'web_main'),
                        (t.MAIN = 'main'),
                        (t.WEB_COLLECTION = 'web_collection'),
                        (t.NON_MUSIC = 'non_music'),
                        (t.KIDS = 'kids'),
                        (t.MAIN_NOLOGIN = 'main_nologin'),
                        (t.SEARCH = 'Search'),
                        (t.ARTIST = 'artist_web'),
                        (t.CONCERTS = 'concerts'),
                        (t.CONCERT_PAGE = 'concert_page'));
                })(n || (n = {})));
        },
        24183: (t, e, r) => {
            r.d(e, { A: () => n });
            function n(t) {
                var e = typeof t;
                return null != t && ('object' == e || 'function' == e);
            }
        },
        25126: (t, e, r) => {
            r.d(e, { t: () => n });
            class n extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(t, e = {}) {
                    let { code: r = 'E_INTERNAL', data: o = {}, ...i } = e,
                        s = t || 'Internal error';
                    (super(s, i), (this.message = s), (this.code = r), (this.data = o), (this.stack = Error(s).stack), Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        29149: (t, e, r) => {
            r.d(e, { A: () => l });
            var n = r(17805),
                o = Object.prototype,
                i = o.hasOwnProperty,
                s = o.toString,
                a = n.A ? n.A.toStringTag : void 0,
                c = Object.prototype.toString,
                u = n.A ? n.A.toStringTag : void 0;
            function l(t) {
                return null == t
                    ? void 0 === t
                        ? '[object Undefined]'
                        : '[object Null]'
                    : u && u in Object(t)
                      ? (function (t) {
                            var e = i.call(t, a),
                                r = t[a];
                            try {
                                t[a] = void 0;
                                var n = !0;
                            } catch (t) {}
                            var o = s.call(t);
                            return (n && (e ? (t[a] = r) : delete t[a]), o);
                        })(t)
                      : c.call(t);
            }
        },
        35121: (t, e, r) => {
            r.d(e, { A: () => i });
            var n = r(57800),
                o = 'object' == typeof self && self && self.Object === Object && self,
                i = n.A || o || Function('return this')();
        },
        38470: (t, e, r) => {
            r.d(e, { Q: () => i });
            var n = r(9666),
                o = r(91426);
            class i extends n.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async experiments(t, e) {
                    return (
                        await this.httpClient.get(
                            'account/experiments',
                            this.createHttpOptions({ timeoutKey: 'experiments', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async experimentsDetails(t, e) {
                    return (
                        await this.httpClient.get(
                            'account/experiments/details',
                            this.createHttpOptions({ timeoutKey: 'experimentsDetails', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async settings(t, e) {
                    return (
                        await this.httpClient.post(
                            'account/settings',
                            this.createHttpOptions({
                                timeoutKey: 'settings',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, o.P)({
                                    childModEnabled: t?.childModEnabled,
                                    userMusicVisibility: t?.userMusicVisibility,
                                    aiContentReductionEnabled: t?.aiContentReductionEnabled,
                                }),
                            }),
                        )
                    ).json();
                }
                async about(t, e) {
                    return (
                        await this.httpClient.get(
                            'account/about',
                            this.createHttpOptions({ timeoutKey: 'about', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
            }
        },
        40441: (t, e, r) => {
            (r.d(e, { Dt: () => c, P9: () => h, Gr: () => l, do: () => u }),
                (function (t) {
                    ((t.CONSTANT_VALUE = 'constantValue'), (t.TRANSIENT = 'transient'), (t.SINGLETON = 'singleton'), (t.FACTORY = 'factory'));
                })(n || (n = {})));
            var n,
                o = r(14965);
            class i extends o.t {
                name = 'ContainerException';
                constructor(t = 'Internal error', { code: e = 'E_CONTAINER', ...r } = {}) {
                    (super(t, { code: e, ...r }), Object.setPrototypeOf(this, i.prototype));
                }
            }
            class s extends i {
                name = 'AlreadyExistsContainerException';
                constructor(t) {
                    (super(`A binding with the name '${t.toString()}' already exists in the container`, { code: 'E_CONTAINER_ALREADY_EXISTS' }),
                        Object.setPrototypeOf(this, s.prototype));
                }
            }
            class a extends i {
                name = 'NotFoundContainerException';
                constructor(t) {
                    (super(`No entry with the name '${t.toString()}' was found in the container`, { code: 'E_CONTAINER_NOT_FOUND' }),
                        Object.setPrototypeOf(this, a.prototype));
                }
            }
            class c {
                bindings = {};
                shared = new Map();
                register(t, e) {
                    if (this.has(t)) throw new s(t);
                    return ((this.bindings = { ...this.bindings, [t]: e }), this);
                }
                registerMany(t) {
                    for (let e in t) if (this.has(e)) throw new s(e);
                    return ((this.bindings = { ...this.bindings, ...t }), this);
                }
                // for PulseSync: BEGIN register native resource hooks in the shared container
                get(t) {
                    if (this.has('TracksResource') && this.has('AlbumResource') && this.has('ArtistsResource'))
                        window.pulsesyncApi?.registerNativeResourceResolver?.((name) => this.get(name));
                    if (this.shared.has(t)) return this.shared.get(t);
                    let e = this.bindings[t];
                    if (void 0 === e) throw new a(t);
                    let r = this.create(e);
                    return (e.isShared && this.shared.set(t, r), r);
                }
                // for PulseSync: END register native resource hooks in the shared container
                has(t) {
                    return t in this.bindings;
                }
                create(t) {
                    return t.creator(this);
                }
            }
            function u(t) {
                return { type: n.TRANSIENT, creator: t, isShared: !1 };
            }
            function l(t) {
                return { type: n.SINGLETON, creator: t, isShared: !0 };
            }
            function h(t) {
                return { type: n.FACTORY, creator: t, isShared: !1 };
            }
        },
        43420: (t, e, r) => {
            function n(t, e) {
                return t === e || (t != t && e != e);
            }
            function o(t, e) {
                for (var r = t.length; r--;) if (n(t[r][0], e)) return r;
                return -1;
            }
            r.d(e, { A: () => t$ });
            var i = Array.prototype.splice;
            function s(t) {
                var e = -1,
                    r = null == t ? 0 : t.length;
                for (this.clear(); ++e < r;) {
                    var n = t[e];
                    this.set(n[0], n[1]);
                }
            }
            ((s.prototype.clear = function () {
                ((this.__data__ = []), (this.size = 0));
            }),
                (s.prototype.delete = function (t) {
                    var e = this.__data__,
                        r = o(e, t);
                    return !(r < 0) && (r == e.length - 1 ? e.pop() : i.call(e, r, 1), --this.size, !0);
                }),
                (s.prototype.get = function (t) {
                    var e = this.__data__,
                        r = o(e, t);
                    return r < 0 ? void 0 : e[r][1];
                }),
                (s.prototype.has = function (t) {
                    return o(this.__data__, t) > -1;
                }),
                (s.prototype.set = function (t, e) {
                    var r = this.__data__,
                        n = o(r, t);
                    return (n < 0 ? (++this.size, r.push([t, e])) : (r[n][1] = e), this);
                }));
            var a = r(29149),
                c = r(24183);
            function u(t) {
                if (!(0, c.A)(t)) return !1;
                var e = (0, a.A)(t);
                return '[object Function]' == e || '[object GeneratorFunction]' == e || '[object AsyncFunction]' == e || '[object Proxy]' == e;
            }
            var l = r(35121),
                h = l.A['__core-js_shared__'],
                p = (function () {
                    var t = /[^.]+$/.exec((h && h.keys && h.keys.IE_PROTO) || '');
                    return t ? 'Symbol(src)_1.' + t : '';
                })(),
                f = Function.prototype.toString;
            function d(t) {
                if (null != t) {
                    try {
                        return f.call(t);
                    } catch (t) {}
                    try {
                        return t + '';
                    } catch (t) {}
                }
                return '';
            }
            var g = /^\[object .+?Constructor\]$/,
                y = Object.prototype,
                m = Function.prototype.toString,
                b = y.hasOwnProperty,
                v = RegExp(
                    '^' +
                        m
                            .call(b)
                            .replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')
                            .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, '$1.*?') +
                        '$',
                );
            function j(t, e) {
                var r = null == t ? void 0 : t[e];
                return (0, c.A)(r) && (!p || !(p in r)) && (u(r) ? v : g).test(d(r)) ? r : void 0;
            }
            var _ = j(l.A, 'Map'),
                A = j(Object, 'create'),
                w = Object.prototype.hasOwnProperty,
                O = Object.prototype.hasOwnProperty;
            function x(t) {
                var e = -1,
                    r = null == t ? 0 : t.length;
                for (this.clear(); ++e < r;) {
                    var n = t[e];
                    this.set(n[0], n[1]);
                }
            }
            function C(t, e) {
                var r,
                    n = t.__data__;
                return ('string' == (r = typeof e) || 'number' == r || 'symbol' == r || 'boolean' == r ? '__proto__' !== e : null === e)
                    ? n['string' == typeof e ? 'string' : 'hash']
                    : n.map;
            }
            function I(t) {
                var e = -1,
                    r = null == t ? 0 : t.length;
                for (this.clear(); ++e < r;) {
                    var n = t[e];
                    this.set(n[0], n[1]);
                }
            }
            function E(t) {
                var e = (this.__data__ = new s(t));
                this.size = e.size;
            }
            ((x.prototype.clear = function () {
                ((this.__data__ = A ? A(null) : {}), (this.size = 0));
            }),
                (x.prototype.delete = function (t) {
                    var e = this.has(t) && delete this.__data__[t];
                    return ((this.size -= !!e), e);
                }),
                (x.prototype.get = function (t) {
                    var e = this.__data__;
                    if (A) {
                        var r = e[t];
                        return '__lodash_hash_undefined__' === r ? void 0 : r;
                    }
                    return w.call(e, t) ? e[t] : void 0;
                }),
                (x.prototype.has = function (t) {
                    var e = this.__data__;
                    return A ? void 0 !== e[t] : O.call(e, t);
                }),
                (x.prototype.set = function (t, e) {
                    var r = this.__data__;
                    return ((this.size += +!this.has(t)), (r[t] = A && void 0 === e ? '__lodash_hash_undefined__' : e), this);
                }),
                (I.prototype.clear = function () {
                    ((this.size = 0), (this.__data__ = { hash: new x(), map: new (_ || s)(), string: new x() }));
                }),
                (I.prototype.delete = function (t) {
                    var e = C(this, t).delete(t);
                    return ((this.size -= !!e), e);
                }),
                (I.prototype.get = function (t) {
                    return C(this, t).get(t);
                }),
                (I.prototype.has = function (t) {
                    return C(this, t).has(t);
                }),
                (I.prototype.set = function (t, e) {
                    var r = C(this, t),
                        n = r.size;
                    return (r.set(t, e), (this.size += +(r.size != n)), this);
                }),
                (E.prototype.clear = function () {
                    ((this.__data__ = new s()), (this.size = 0));
                }),
                (E.prototype.delete = function (t) {
                    var e = this.__data__,
                        r = e.delete(t);
                    return ((this.size = e.size), r);
                }),
                (E.prototype.get = function (t) {
                    return this.__data__.get(t);
                }),
                (E.prototype.has = function (t) {
                    return this.__data__.has(t);
                }),
                (E.prototype.set = function (t, e) {
                    var r = this.__data__;
                    if (r instanceof s) {
                        var n = r.__data__;
                        if (!_ || n.length < 199) return (n.push([t, e]), (this.size = ++r.size), this);
                        r = this.__data__ = new I(n);
                    }
                    return (r.set(t, e), (this.size = r.size), this);
                }));
            var L = (function () {
                    try {
                        var t = j(Object, 'defineProperty');
                        return (t({}, '', {}), t);
                    } catch (t) {}
                })(),
                P = Object.prototype.hasOwnProperty,
                S = 'object' == typeof exports && exports && !exports.nodeType && exports,
                k = S && 'object' == typeof module && module && !module.nodeType && module,
                B = k && k.exports === S ? l.A.Buffer : void 0;
            B && B.allocUnsafe;
            var N = Array.isArray,
                D = Object.prototype.propertyIsEnumerable,
                M = Object.getOwnPropertySymbols,
                T = M
                    ? function (t) {
                          return null == t
                              ? []
                              : (function (t, e) {
                                    for (var r = -1, n = null == t ? 0 : t.length, o = 0, i = []; ++r < n;) {
                                        var s = t[r];
                                        e(s, r, t) && (i[o++] = s);
                                    }
                                    return i;
                                })(M((t = Object(t))), function (e) {
                                    return D.call(t, e);
                                });
                      }
                    : function () {
                          return [];
                      },
                R = r(47024);
            function U(t) {
                return (0, R.A)(t) && '[object Arguments]' == (0, a.A)(t);
            }
            var F = Object.prototype,
                H = F.hasOwnProperty,
                q = F.propertyIsEnumerable,
                z = U(
                    (function () {
                        return arguments;
                    })(),
                )
                    ? U
                    : function (t) {
                          return (0, R.A)(t) && H.call(t, 'callee') && !q.call(t, 'callee');
                      },
                W = 'object' == typeof exports && exports && !exports.nodeType && exports,
                $ = W && 'object' == typeof module && module && !module.nodeType && module,
                K = $ && $.exports === W ? l.A.Buffer : void 0,
                V =
                    (K ? K.isBuffer : void 0) ||
                    function () {
                        return !1;
                    },
                G = /^(?:0|[1-9]\d*)$/;
            function X(t) {
                return 'number' == typeof t && t > -1 && t % 1 == 0 && t <= 0x1fffffffffffff;
            }
            var Y = {};
            function Q(t) {
                return function (e) {
                    return t(e);
                };
            }
            ((Y['[object Float32Array]'] =
                Y['[object Float64Array]'] =
                Y['[object Int8Array]'] =
                Y['[object Int16Array]'] =
                Y['[object Int32Array]'] =
                Y['[object Uint8Array]'] =
                Y['[object Uint8ClampedArray]'] =
                Y['[object Uint16Array]'] =
                Y['[object Uint32Array]'] =
                    !0),
                (Y['[object Arguments]'] =
                    Y['[object Array]'] =
                    Y['[object ArrayBuffer]'] =
                    Y['[object Boolean]'] =
                    Y['[object DataView]'] =
                    Y['[object Date]'] =
                    Y['[object Error]'] =
                    Y['[object Function]'] =
                    Y['[object Map]'] =
                    Y['[object Number]'] =
                    Y['[object Object]'] =
                    Y['[object RegExp]'] =
                    Y['[object Set]'] =
                    Y['[object String]'] =
                    Y['[object WeakMap]'] =
                        !1));
            var J = r(57800),
                Z = 'object' == typeof exports && exports && !exports.nodeType && exports,
                tt = Z && 'object' == typeof module && module && !module.nodeType && module,
                te = tt && tt.exports === Z && J.A.process,
                tr = (function () {
                    try {
                        var t = tt && tt.require && tt.require('util').types;
                        if (t) return t;
                        return te && te.binding && te.binding('util');
                    } catch (t) {}
                })(),
                tn = tr && tr.isTypedArray,
                to = tn
                    ? Q(tn)
                    : function (t) {
                          return (0, R.A)(t) && X(t.length) && !!Y[(0, a.A)(t)];
                      },
                ti = Object.prototype.hasOwnProperty,
                ts = Object.prototype;
            function ta(t) {
                var e = t && t.constructor;
                return t === (('function' == typeof e && e.prototype) || ts);
            }
            function tc(t, e) {
                return function (r) {
                    return t(e(r));
                };
            }
            var tu = tc(Object.keys, Object),
                tl = Object.prototype.hasOwnProperty;
            function th(t) {
                return null != t && X(t.length) && !u(t)
                    ? (function (t, e) {
                          var r = N(t),
                              n = !r && z(t),
                              o = !r && !n && V(t),
                              i = !r && !n && !o && to(t),
                              s = r || n || o || i,
                              a = s
                                  ? (function (t, e) {
                                        for (var r = -1, n = Array(t); ++r < t;) n[r] = e(r);
                                        return n;
                                    })(t.length, String)
                                  : [],
                              c = a.length;
                          for (var u in t)
                              ti.call(t, u) &&
                                  !(
                                      s &&
                                      ('length' == u ||
                                          (o && ('offset' == u || 'parent' == u)) ||
                                          (i && ('buffer' == u || 'byteLength' == u || 'byteOffset' == u)) ||
                                          (function (t, e) {
                                              var r = typeof t;
                                              return (
                                                  !!(e = null == e ? 0x1fffffffffffff : e) &&
                                                  ('number' == r || ('symbol' != r && G.test(t))) &&
                                                  t > -1 &&
                                                  t % 1 == 0 &&
                                                  t < e
                                              );
                                          })(u, c))
                                  ) &&
                                  a.push(u);
                          return a;
                      })(t)
                    : (function (t) {
                          if (!ta(t)) return tu(t);
                          var e = [];
                          for (var r in Object(t)) tl.call(t, r) && 'constructor' != r && e.push(r);
                          return e;
                      })(t);
            }
            var tp = j(l.A, 'DataView'),
                tf = j(l.A, 'Promise'),
                td = j(l.A, 'Set'),
                tg = j(l.A, 'WeakMap'),
                ty = '[object Map]',
                tm = '[object Promise]',
                tb = '[object Set]',
                tv = '[object WeakMap]',
                tj = '[object DataView]',
                t_ = d(tp),
                tA = d(_),
                tw = d(tf),
                tO = d(td),
                tx = d(tg),
                tC = a.A;
            ((tp && tC(new tp(new ArrayBuffer(1))) != tj) ||
                (_ && tC(new _()) != ty) ||
                (tf && tC(tf.resolve()) != tm) ||
                (td && tC(new td()) != tb) ||
                (tg && tC(new tg()) != tv)) &&
                (tC = function (t) {
                    var e = (0, a.A)(t),
                        r = '[object Object]' == e ? t.constructor : void 0,
                        n = r ? d(r) : '';
                    if (n)
                        switch (n) {
                            case t_:
                                return tj;
                            case tA:
                                return ty;
                            case tw:
                                return tm;
                            case tO:
                                return tb;
                            case tx:
                                return tv;
                        }
                    return e;
                });
            var tI = Object.prototype.hasOwnProperty,
                tE = l.A.Uint8Array;
            function tL(t) {
                var e = new t.constructor(t.byteLength);
                return (new tE(e).set(new tE(t)), e);
            }
            var tP = /\w*$/,
                tS = r(17805),
                tk = tS.A ? tS.A.prototype : void 0,
                tB = tk ? tk.valueOf : void 0,
                tN = Object.create,
                tD = (function () {
                    function t() {}
                    return function (e) {
                        if (!(0, c.A)(e)) return {};
                        if (tN) return tN(e);
                        t.prototype = e;
                        var r = new t();
                        return ((t.prototype = void 0), r);
                    };
                })(),
                tM = tc(Object.getPrototypeOf, Object),
                tT = tr && tr.isMap,
                tR = tT
                    ? Q(tT)
                    : function (t) {
                          return (0, R.A)(t) && '[object Map]' == tC(t);
                      },
                tU = tr && tr.isSet,
                tF = tU
                    ? Q(tU)
                    : function (t) {
                          return (0, R.A)(t) && '[object Set]' == tC(t);
                      },
                tH = '[object Arguments]',
                tq = '[object Function]',
                tz = '[object Object]',
                tW = {};
            function t$(t) {
                return (function t(e, r, o, i, s, a) {
                    if (void 0 !== h) return h;
                    if (!(0, c.A)(e)) return e;
                    var u,
                        l,
                        h,
                        p = N(e);
                    if (p)
                        ((f = e.length),
                            (d = new e.constructor(f)),
                            f && 'string' == typeof e[0] && tI.call(e, 'index') && ((d.index = e.index), (d.input = e.input)),
                            (h = d));
                    else {
                        var f,
                            d,
                            g,
                            y = tC(e),
                            m = y == tq || '[object GeneratorFunction]' == y;
                        if (V(e)) return e.slice();
                        if (y == tz || y == tH || (m && !s)) h = m || 'function' != typeof (g = e).constructor || ta(g) ? {} : tD(tM(g));
                        else {
                            if (!tW[y]) return s ? e : {};
                            h = (function (t, e, r) {
                                var n,
                                    o,
                                    i,
                                    s = t.constructor;
                                switch (e) {
                                    case '[object ArrayBuffer]':
                                        return tL(t);
                                    case '[object Boolean]':
                                    case '[object Date]':
                                        return new s(+t);
                                    case '[object DataView]':
                                        return ((n = tL(t.buffer)), new t.constructor(n, t.byteOffset, t.byteLength));
                                    case '[object Float32Array]':
                                    case '[object Float64Array]':
                                    case '[object Int8Array]':
                                    case '[object Int16Array]':
                                    case '[object Int32Array]':
                                    case '[object Uint8Array]':
                                    case '[object Uint8ClampedArray]':
                                    case '[object Uint16Array]':
                                    case '[object Uint32Array]':
                                        return ((o = tL(t.buffer)), new t.constructor(o, t.byteOffset, t.length));
                                    case '[object Map]':
                                    case '[object Set]':
                                        return new s();
                                    case '[object Number]':
                                    case '[object String]':
                                        return new s(t);
                                    case '[object RegExp]':
                                        return (((i = new t.constructor(t.source, tP.exec(t))).lastIndex = t.lastIndex), i);
                                    case '[object Symbol]':
                                        return tB ? Object(tB.call(t)) : {};
                                }
                            })(e, y);
                        }
                    }
                    a || (a = new E());
                    var b = a.get(e);
                    if (b) return b;
                    (a.set(e, h),
                        tF(e)
                            ? e.forEach(function (n) {
                                  h.add(t(n, r, o, n, e, a));
                              })
                            : tR(e) &&
                              e.forEach(function (n, i) {
                                  h.set(i, t(n, r, o, i, e, a));
                              }));
                    var v = p
                        ? void 0
                        : ((l = th((u = e))),
                          N(u)
                              ? l
                              : (function (t, e) {
                                    for (var r = -1, n = e.length, o = t.length; ++r < n;) t[o + r] = e[r];
                                    return t;
                                })(l, T(u)));
                    return (
                        !(function (t, e) {
                            for (var r = -1, n = null == t ? 0 : t.length; ++r < n && !1 !== e(t[r], r, t););
                        })(v || e, function (i, s) {
                            var c, u, l, p;
                            (v && (i = e[(s = i)]),
                                (c = h),
                                (u = s),
                                (l = t(i, r, o, s, e, a)),
                                (p = c[u]),
                                (P.call(c, u) && n(p, l) && (void 0 !== l || u in c)) ||
                                    ('__proto__' == u && L ? L(c, u, { configurable: !0, enumerable: !0, value: l, writable: !0 }) : (c[u] = l)));
                        }),
                        h
                    );
                })(t, 5);
            }
            ((tW[tH] =
                tW['[object Array]'] =
                tW['[object ArrayBuffer]'] =
                tW['[object DataView]'] =
                tW['[object Boolean]'] =
                tW['[object Date]'] =
                tW['[object Float32Array]'] =
                tW['[object Float64Array]'] =
                tW['[object Int8Array]'] =
                tW['[object Int16Array]'] =
                tW['[object Int32Array]'] =
                tW['[object Map]'] =
                tW['[object Number]'] =
                tW[tz] =
                tW['[object RegExp]'] =
                tW['[object Set]'] =
                tW['[object String]'] =
                tW['[object Symbol]'] =
                tW['[object Uint8Array]'] =
                tW['[object Uint8ClampedArray]'] =
                tW['[object Uint16Array]'] =
                tW['[object Uint32Array]'] =
                    !0),
                (tW['[object Error]'] = tW[tq] = tW['[object WeakMap]'] = !1));
        },
        47024: (t, e, r) => {
            r.d(e, { A: () => n });
            function n(t) {
                return null != t && 'object' == typeof t;
            }
        },
        57800: (t, e, r) => {
            r.d(e, { A: () => n });
            var n = 'object' == typeof global && global && global.Object === Object && global;
        },
        58513: (t, e, r) => {
            r.d(e, { A: () => y });
            var n = /\s/,
                o = /^\s+/,
                i = r(24183),
                s = r(29149),
                a = r(47024),
                c = 0 / 0,
                u = /^[-+]0x[0-9a-f]+$/i,
                l = /^0b[01]+$/i,
                h = /^0o[0-7]+$/i,
                p = parseInt,
                f = 1 / 0,
                d = Math.ceil,
                g = Math.max;
            function y(t, e, r) {
                if (void 0 === e) e = 1;
                else {
                    var y, m, b;
                    e = g(
                        ((b =
                            (m = (y = e)
                                ? (y = (function (t) {
                                      if ('number' == typeof t) return t;
                                      if ('symbol' == typeof (e = t) || ((0, a.A)(e) && '[object Symbol]' == (0, s.A)(e))) return c;
                                      if ((0, i.A)(t)) {
                                          var e,
                                              r,
                                              f = 'function' == typeof t.valueOf ? t.valueOf() : t;
                                          t = (0, i.A)(f) ? f + '' : f;
                                      }
                                      if ('string' != typeof t) return 0 === t ? t : +t;
                                      t = (r = t)
                                          ? r
                                                .slice(
                                                    0,
                                                    (function (t) {
                                                        for (var e = t.length; e-- && n.test(t.charAt(e)););
                                                        return e;
                                                    })(r) + 1,
                                                )
                                                .replace(o, '')
                                          : r;
                                      var d = l.test(t);
                                      return d || h.test(t) ? p(t.slice(2), d ? 2 : 8) : u.test(t) ? c : +t;
                                  })(y)) === f || y === -f
                                    ? (y < 0 ? -1 : 1) * 17976931348623157e292
                                    : y == y
                                      ? y
                                      : 0
                                : 0 === y
                                  ? y
                                  : 0) % 1),
                        m == m ? (b ? m - b : m) : 0),
                        0,
                    );
                }
                var v = null == t ? 0 : t.length;
                if (!v || e < 1) return [];
                for (var j = 0, _ = 0, A = Array(d(v / e)); j < v;)
                    A[_++] = (function (t, e, r) {
                        var n = -1,
                            o = t.length;
                        (e < 0 && (e = -e > o ? 0 : o + e), (r = r > o ? o : r) < 0 && (r += o), (o = e > r ? 0 : (r - e) >>> 0), (e >>>= 0));
                        for (var i = Array(o); ++n < o;) i[n] = t[n + e];
                        return i;
                    })(t, j, (j += e));
                return A;
            }
        },
        59359: (t, e, r) => {
            var n;
            (r.d(e, { e: () => n }),
                (function (t) {
                    ((t.LOSSLESS = 'lossless'), (t.HQ = 'hq'), (t.NQ = 'nq'), (t.LQ = 'lq'), (t.PREVIEW = 'preview'), (t.SMART_PREVIEW = 'smart_preview'));
                })(n || (n = {})));
        },
        60691: (t, e, r) => {
            var n;
            (r.d(e, { o: () => n }),
                (function (t) {
                    ((t.RAW = 'raw'), (t.ENCRAW = 'encraw'));
                })(n || (n = {})));
        },
        61845: (t, e, r) => {
            r.d(e, { G: () => c });
            var n = r(58522),
                o = r(9666),
                i = r(91426),
                s = r(25126);
            class a extends s.t {
                name = 'LandingResourceException';
                constructor(t = 'Landing resource error', e = {}) {
                    (super(t, e), Object.setPrototypeOf(this, a.prototype));
                }
            }
            class c extends o.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getSkeleton(t, e) {
                    return (
                        await this.httpClient.get(
                            `landing/skeleton/${t.id}`,
                            this.createHttpOptions({
                                timeoutKey: 'getSkeleton',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, i.P)({ showWizard: t.showWizard, locations: t.locations }),
                            }),
                        )
                    ).json();
                }
                async getBlock(t, e) {
                    // for PulseSync: BEGIN wrap the upstream resource method for addon interception
                    const pulseSyncOriginal = async (t, e) => {
                        if (!t?.source) throw new a('Landing block source is not defined');
                        let r = t.type === n.t.CHART_TRACKS,
                            o = ((t, { uri: e, count: r, countWeb: n, ...o }, s) => {
                                let a = t + e,
                                    c = (0, i.P)(o);
                                n && c.append(s ? 'limit' : 'count', String(n));
                                let u = c.toString();
                                return u ? `${a}?${u}` : a;
                            })(this.config.prefixUrl, t.source, r);
                        return (
                            await this.httpClient.get(
                                o,
                                this.createHttpOptions({ timeoutKey: 'getBlock', params: t, signal: e?.signal, cacheControl: e?.cacheControl }, { withoutPrefixUrl: !0 }),
                            )
                        ).json();
                    };
                    // for PulseSync: END wrap the upstream resource method for addon interception
                    // for PulseSync: BEGIN run landing.getBlock through addon resource hooks
                    const pulseSyncResponse = window.pulsesyncApi?.executeResourceCall
                        ? await window.pulsesyncApi.executeResourceCall('landing', 'getBlock', [t, e], pulseSyncOriginal)
                        : await pulseSyncOriginal(t, e);
                    return pulseSyncResponse;
                    // for PulseSync: END run landing.getBlock through addon resource hooks
                }
                async getBlockEntities(t, e) {
                    return (
                        await this.httpClient.get(
                            `landing/block/${t.blockId}/entities`,
                            this.createHttpOptions({
                                timeoutKey: 'getBlockEntities',
                                params: t,
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, i.P)({ page: t.page, pageSize: t.pageSize }),
                            }),
                        )
                    ).json();
                }
                async getSpecialHeader(t, e) {
                    return (
                        await this.httpClient.get(
                            'landing/special-header',
                            this.createHttpOptions({ timeoutKey: 'getSpecialHeader', params: t, signal: e?.signal, cacheControl: e?.cacheControl }),
                        )
                    ).json();
                }
                async getPromoPreview(t, e) {
                    return (
                        await this.httpClient.get(
                            'landing/promo/preview',
                            this.createHttpOptions({
                                timeoutKey: 'getPromoPreview',
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                                searchParams: (0, i.P)({ promoId: t.id }),
                            }),
                        )
                    ).json();
                }
            }
        },
        82941: (t, e, r) => {
            r.d(e, { v: () => i });
            var n = class extends Error {
                    constructor(t, e, r) {
                        (super(`Possible EventEmitter memory leak detected. ${r} ${e.toString()} listeners added. Use emitter.setMaxListeners() to increase limit`),
                            (this.emitter = t),
                            (this.type = e),
                            (this.count = r),
                            (this.name = 'MaxListenersExceededWarning'));
                    }
                },
                o = class {
                    static listenerCount(t, e) {
                        return t.listenerCount(e);
                    }
                    constructor() {
                        ((this.events = new Map()), (this.maxListeners = o.defaultMaxListeners), (this.hasWarnedAboutPotentialMemoryLeak = !1));
                    }
                    _emitInternalEvent(t, e, r) {
                        this.emit(t, e, r);
                    }
                    _getListeners(t) {
                        return Array.prototype.concat.apply([], this.events.get(t)) || [];
                    }
                    _removeListener(t, e) {
                        let r = t.indexOf(e);
                        return (r > -1 && t.splice(r, 1), []);
                    }
                    _wrapOnceListener(t, e) {
                        let r = (...n) => (this.removeListener(t, r), e.apply(this, n));
                        return (Object.defineProperty(r, 'name', { value: e.name }), r);
                    }
                    setMaxListeners(t) {
                        return ((this.maxListeners = t), this);
                    }
                    getMaxListeners() {
                        return this.maxListeners;
                    }
                    eventNames() {
                        return Array.from(this.events.keys());
                    }
                    emit(t, ...e) {
                        let r = this._getListeners(t);
                        return (
                            r.forEach((t) => {
                                t.apply(this, e);
                            }),
                            r.length > 0
                        );
                    }
                    addListener(t, e) {
                        this._emitInternalEvent('newListener', t, e);
                        let r = this._getListeners(t).concat(e);
                        return (
                            this.events.set(t, r),
                            this.maxListeners > 0 &&
                                this.listenerCount(t) > this.maxListeners &&
                                !this.hasWarnedAboutPotentialMemoryLeak &&
                                ((this.hasWarnedAboutPotentialMemoryLeak = !0), console.warn(new n(this, t, this.listenerCount(t)))),
                            this
                        );
                    }
                    on(t, e) {
                        return this.addListener(t, e);
                    }
                    once(t, e) {
                        return this.addListener(t, this._wrapOnceListener(t, e));
                    }
                    prependListener(t, e) {
                        let r = this._getListeners(t);
                        if (r.length > 0) {
                            let n = [e].concat(r);
                            this.events.set(t, n);
                        } else this.events.set(t, r.concat(e));
                        return this;
                    }
                    prependOnceListener(t, e) {
                        return this.prependListener(t, this._wrapOnceListener(t, e));
                    }
                    removeListener(t, e) {
                        let r = this._getListeners(t);
                        return (r.length > 0 && (this._removeListener(r, e), this.events.set(t, r), this._emitInternalEvent('removeListener', t, e)), this);
                    }
                    off(t, e) {
                        return this.removeListener(t, e);
                    }
                    removeAllListeners(t) {
                        return (t ? this.events.delete(t) : this.events.clear(), this);
                    }
                    listeners(t) {
                        return Array.from(this._getListeners(t));
                    }
                    listenerCount(t) {
                        return this._getListeners(t).length;
                    }
                    rawListeners(t) {
                        return this.listeners(t);
                    }
                },
                i = o;
            i.defaultMaxListeners = 10;
        },
        85772: (t, e, r) => {
            r.d(e, { K: () => i });
            var n = r(91426),
                o = r(9666);
            class i extends o.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getFileInfo(t, e) {
                    let r = await this.httpClient.get(
                        'resources/v2/file-info',
                        this.createHttpOptions({
                            timeoutKey: 'getFileInfo',
                            params: t,
                            searchParams: (0, n.P)({
                                ts: t.tsInSeconds,
                                trackId: t.trackId,
                                quality: t.quality,
                                codecs: t.codecs.join(','),
                                transports: t.transports.join(','),
                                sign: t.sign,
                                fromPromoLanding: t.fromPromoLanding,
                            }),
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                    return { fileInfo: await r.json(), responseTime: r.timings?.response, url: r.url };
                }
                async getFileInfoBatch(t, e) {
                    return (
                        await this.httpClient.get(
                            'resources/v2/file-info/batch',
                            this.createHttpOptions({
                                timeoutKey: 'getFileInfoBatch',
                                params: t,
                                searchParams: (0, n.P)({
                                    ts: t.tsInSeconds,
                                    trackIds: t.trackIds,
                                    quality: t.quality,
                                    codecs: t.codecs.join(','),
                                    transports: t.transports.join(','),
                                    sign: t.sign,
                                    fromPromoLanding: t.fromPromoLanding,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        88333: (t, e, r) => {
            var n;
            (r.d(e, { _: () => n }),
                (function (t) {
                    ((t.UP = 'up'), (t.DOWN = 'down'), (t.SAME = 'same'), (t.NEW = 'new'));
                })(n || (n = {})));
        },
        91426: (t, e, r) => {
            r.d(e, { P: () => n });
            let n = (t) => {
                let e = {};
                return (
                    Object.getOwnPropertyNames(t)
                        .filter((e) => void 0 !== t[e] && null !== t[e])
                        .forEach((r) => {
                            e[r] = String(t[r]);
                        }),
                    new URLSearchParams(e)
                );
            };
        },
        91577: (t, e, r) => {
            r.d(e, { T: () => n, m: () => o });
            let n = () => Math.floor(Date.now() / 1e3),
                o = async ({ secretKey: t, data: e }) => {
                    let r = new TextEncoder(),
                        n = r.encode(t),
                        o = await crypto.subtle.importKey('raw', n, { name: 'HMAC', hash: { name: 'SHA-256' } }, !0, ['sign', 'verify']),
                        i = r.encode(e);
                    return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign('HMAC', o, i)))).slice(0, -1);
                };
        },
        96922: (t, e, r) => {
            r.d(e, { V: () => o, d: () => n });
            let n = (t) => String(t).split(':'),
                o = (t, e) => (e ? [t, e].join(':') : t);
        },
        98594: (t, e, r) => {
            r.d(e, { v: () => i });
            var n = r(91426),
                o = r(9666);
            class i extends o.X {
                httpClient;
                config;
                constructor(t, e) {
                    (super(t, e), (this.httpClient = t), (this.config = e));
                }
                async getFileInfo(t, e) {
                    let r = await this.httpClient.get(
                        'get-file-info',
                        this.createHttpOptions({
                            timeoutKey: 'getFileInfo',
                            params: t,
                            searchParams: (0, n.P)({
                                ts: t.tsInSeconds,
                                trackId: t.trackId,
                                quality: t.quality,
                                codecs: t.codecs.join(','),
                                transports: t.transports.join(','),
                                sign: t.sign,
                                fromPromoLanding: t.fromPromoLanding,
                            }),
                            signal: e?.signal,
                            cacheControl: e?.cacheControl,
                        }),
                    );
                    return { ...(await r.json()), responseTime: r.timings?.response, url: r.url };
                }
                async getFileInfoBatch(t, e) {
                    return (
                        await this.httpClient.get(
                            'get-file-info/batch',
                            this.createHttpOptions({
                                timeoutKey: 'getFileInfoBatch',
                                params: t,
                                searchParams: (0, n.P)({
                                    ts: t.tsInSeconds,
                                    trackIds: t.trackIds,
                                    quality: t.quality,
                                    codecs: t.codecs.join(','),
                                    transports: t.transports.join(','),
                                    sign: t.sign,
                                    fromPromoLanding: t.fromPromoLanding,
                                }),
                                signal: e?.signal,
                                cacheControl: e?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async getByteRange(t, e) {
                    let r = await this.httpClient.get(
                            t.srcUrl,
                            this.createHttpOptions(
                                {
                                    timeoutKey: 'getByteRange',
                                    params: t,
                                    signal: e?.signal,
                                    cacheControl: e?.cacheControl,
                                    headers: { Range: `bytes=${t.start}-${t.end}` },
                                    excludeHeaders: ['x-request-id', 'x-retry-count'],
                                },
                                { withoutPrefixUrl: !0 },
                            ),
                        ),
                        n = await r.arrayBuffer();
                    return { data: n, contentLength: Number(r.headers['content-length']), contentRange: r.headers['content-range'] };
                }
            }
        },
    },
]);

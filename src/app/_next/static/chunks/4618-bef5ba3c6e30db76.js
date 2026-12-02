(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4618],
    {
        2151: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'setAttributesFromProps', {
                    enumerable: !0,
                    get: function () {
                        return s;
                    },
                }));
            let r = { acceptCharset: 'accept-charset', className: 'class', htmlFor: 'for', httpEquiv: 'http-equiv', noModule: 'noModule' },
                i = ['onLoad', 'onReady', 'dangerouslySetInnerHTML', 'children', 'onError', 'strategy', 'stylesheets'];
            function n(e) {
                return ['async', 'defer', 'noModule'].includes(e);
            }
            function s(e, t) {
                for (let [s, a] of Object.entries(t)) {
                    if (!t.hasOwnProperty(s) || i.includes(s) || void 0 === a) continue;
                    let o = r[s] || s.toLowerCase();
                    ('SCRIPT' === e.tagName && n(o) ? (e[o] = !!a) : e.setAttribute(o, String(a)),
                        (!1 === a || ('SCRIPT' === e.tagName && n(o) && (!a || 'false' === a))) && (e.setAttribute(o, ''), e.removeAttribute(o)));
                }
            }
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        11008: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    default: function () {
                        return y;
                    },
                    handleClientScriptLoad: function () {
                        return p;
                    },
                    initScriptLoader: function () {
                        return g;
                    },
                }));
            let i = r(70405),
                n = r(28854),
                s = r(88800),
                a = i._(r(53405)),
                o = n._(r(53548)),
                l = r(20995),
                d = r(2151),
                u = r(23107),
                c = new Map(),
                h = new Set(),
                f = (e) => {
                    let {
                            src: t,
                            id: r,
                            onLoad: i = () => {},
                            onReady: n = null,
                            dangerouslySetInnerHTML: s,
                            children: o = '',
                            strategy: l = 'afterInteractive',
                            onError: u,
                            stylesheets: f,
                        } = e,
                        p = r || t;
                    if (p && h.has(p)) return;
                    if (c.has(t)) {
                        (h.add(p), c.get(t).then(i, u));
                        return;
                    }
                    let g = () => {
                            (n && n(), h.add(p));
                        },
                        m = document.createElement('script'),
                        y = new Promise((e, t) => {
                            (m.addEventListener('load', function (t) {
                                (e(), i && i.call(this, t), g());
                            }),
                                m.addEventListener('error', function (e) {
                                    t(e);
                                }));
                        }).catch(function (e) {
                            u && u(e);
                        });
                    (s
                        ? ((m.innerHTML = s.__html || ''), g())
                        : o
                          ? ((m.textContent = 'string' == typeof o ? o : Array.isArray(o) ? o.join('') : ''), g())
                          : t && ((m.src = t), c.set(t, y)),
                        (0, d.setAttributesFromProps)(m, e),
                        'worker' === l && m.setAttribute('type', 'text/partytown'),
                        m.setAttribute('data-nscript', l),
                        f &&
                            ((e) => {
                                if (a.default.preinit)
                                    return e.forEach((e) => {
                                        a.default.preinit(e, { as: 'style' });
                                    });
                                {
                                    let t = document.head;
                                    e.forEach((e) => {
                                        let r = document.createElement('link');
                                        ((r.type = 'text/css'), (r.rel = 'stylesheet'), (r.href = e), t.appendChild(r));
                                    });
                                }
                            })(f),
                        document.body.appendChild(m));
                };
            function p(e) {
                let { strategy: t = 'afterInteractive' } = e;
                'lazyOnload' === t
                    ? window.addEventListener('load', () => {
                          (0, u.requestIdleCallback)(() => f(e));
                      })
                    : f(e);
            }
            function g(e) {
                (e.forEach(p),
                    [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(
                        (e) => {
                            let t = e.id || e.getAttribute('src');
                            h.add(t);
                        },
                    ));
            }
            function m(e) {
                let { id: t, src: r = '', onLoad: i = () => {}, onReady: n = null, strategy: d = 'afterInteractive', onError: c, stylesheets: p, ...g } = e,
                    { updateScripts: m, scripts: y, getIsSsr: v, appDir: S, nonce: w } = (0, o.useContext)(l.HeadManagerContext);
                w = g.nonce || w;
                let b = (0, o.useRef)(!1);
                (0, o.useEffect)(() => {
                    let e = t || r;
                    b.current || (n && e && h.has(e) && n(), (b.current = !0));
                }, [n, t, r]);
                let T = (0, o.useRef)(!1);
                if (
                    ((0, o.useEffect)(() => {
                        if (!T.current) {
                            if ('afterInteractive' === d) f(e);
                            else
                                'lazyOnload' === d &&
                                    ('complete' === document.readyState
                                        ? (0, u.requestIdleCallback)(() => f(e))
                                        : window.addEventListener('load', () => {
                                              (0, u.requestIdleCallback)(() => f(e));
                                          }));
                            T.current = !0;
                        }
                    }, [e, d]),
                    ('beforeInteractive' === d || 'worker' === d) &&
                        (m
                            ? ((y[d] = (y[d] || []).concat([{ id: t, src: r, onLoad: i, onReady: n, onError: c, ...g, nonce: w }])), m(y))
                            : v && v()
                              ? h.add(t || r)
                              : v && !v() && f({ ...e, nonce: w })),
                    S)
                ) {
                    if (
                        (p &&
                            p.forEach((e) => {
                                a.default.preinit(e, { as: 'style' });
                            }),
                        'beforeInteractive' === d)
                    )
                        if (!r)
                            return (
                                g.dangerouslySetInnerHTML && ((g.children = g.dangerouslySetInnerHTML.__html), delete g.dangerouslySetInnerHTML),
                                (0, s.jsx)('script', {
                                    nonce: w,
                                    dangerouslySetInnerHTML: { __html: '(self.__next_s=self.__next_s||[]).push(' + JSON.stringify([0, { ...g, id: t }]) + ')' },
                                })
                            );
                        else
                            return (
                                a.default.preload(
                                    r,
                                    g.integrity
                                        ? { as: 'script', integrity: g.integrity, nonce: w, crossOrigin: g.crossOrigin }
                                        : { as: 'script', nonce: w, crossOrigin: g.crossOrigin },
                                ),
                                (0, s.jsx)('script', {
                                    nonce: w,
                                    dangerouslySetInnerHTML: { __html: '(self.__next_s=self.__next_s||[]).push(' + JSON.stringify([r, { ...g, id: t }]) + ')' },
                                })
                            );
                    'afterInteractive' === d &&
                        r &&
                        a.default.preload(
                            r,
                            g.integrity
                                ? { as: 'script', integrity: g.integrity, nonce: w, crossOrigin: g.crossOrigin }
                                : { as: 'script', nonce: w, crossOrigin: g.crossOrigin },
                        );
                }
                return null;
            }
            Object.defineProperty(m, '__nextScript', { value: !0 });
            let y = m;
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        15816: (e, t, r) => {
            'use strict';
            r.d(t, { u: () => h });
            var i = r(53548),
                n = r(32384),
                s = r(92009),
                a = r(90796),
                o = r(6890),
                l = r(62939),
                d = r(19025),
                u = r(58096),
                c = r(84429);
            let h = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, i.useContext)(a.I),
                    { hash: t } = (0, d.g)(),
                    { screen: r, tab: s } = (0, u.j)(),
                    h = (0, i.useContext)(l.k)?.session,
                    { current: f } = (0, i.useRef)(Symbol()),
                    p = !!r,
                    g = (i) => {
                        if (!e || !h || !r?.pageId || void 0 === t || !p) return !1;
                        let a = {
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            skeletonId: r.skeletonId,
                            viewUuid: r.screenViewUuid,
                            ...(s ?? o.Ve),
                        };
                        return (i ? h.open(f, () => (0, n.Fn)(e, a)) : h.close(f, () => (0, n.PO)(e, a)), !0);
                    },
                    [m, y] = (0, i.useState)(() => ({ session: h, send: g, opened: !1 })),
                    v = m;
                (m.session !== h && y((v = { session: h, send: g, opened: !1 })),
                    (0, i.useInsertionEffect)(() => {
                        p && void 0 !== t && (v.send = g);
                    }, [v, t, p, g]));
                let S = (0, c.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, i.useEffect)(
                    () => (
                        S(v, !0),
                        () => {
                            (v.opened && S(v, !1), v.session?.release(f));
                        }
                    ),
                    [f, v, S],
                ),
                    (0, i.useEffect)(() => {
                        S(v, !0);
                    }, [v, t, p, S]));
            });
        },
        16133: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => c });
            var i = r(44114);
            let n = ['', '-webkit-', '-ms-', '-moz-', '-o-'],
                s = {}.toString,
                a = /\[object (\w+)\]/;
            function o(e, t) {
                var r;
                if (
                    'function' != typeof (r = e.matchMedia) &&
                    'Function' !==
                        ((e) => {
                            let t = s.call(e);
                            if (!t) return null;
                            let r = t.match(a);
                            if (!r) return null;
                            let i = r[1];
                            return i || null;
                        })(r)
                )
                    return !1;
                let i = e.matchMedia(t);
                return (
                    (function (e) {
                        let t = typeof e;
                        return !!e && ('object' === t || 'function' === t);
                    })(i) && !!i.matches
                );
            }
            let l = n.map((e) => `(${e}any-pointer:coarse)`).join(','),
                d = n.map((e) => `(${e}touch-enabled)`).join(',');
            var u = r(88485);
            function c(e) {
                let t = '',
                    r = '';
                return (
                    e &&
                        (function (e) {
                            let t = (function (e, t = !0) {
                                if (
                                    (function (e = window) {
                                        return (
                                            ((e = window) => {
                                                let t = (function (e = window) {
                                                    try {
                                                        return (e.navigator || {}).userAgent || '';
                                                    } catch (e) {
                                                        return '';
                                                    }
                                                })(e).toLowerCase();
                                                if (t.indexOf('android') > -1) return !1;
                                                let r = t
                                                    .replace(/\(.+?\)/gi, '')
                                                    .split(' ')
                                                    .map((e) => e.trim().split('/')[0])
                                                    .filter((e) => e && 'mobile' !== e);
                                                return 4 === r.length && 'mozilla' === r[0] && 'applewebkit' === r[1] && 'version' === r[2] && 'safari' === r[3];
                                            })(e) ||
                                            (function (e = window) {
                                                let t = e.navigator.userAgent.toLowerCase();
                                                return /ipad|iphone|ipod/.test(t) && !e.MSStream && !((e = window) => e.navigator.userAgent.indexOf('UCBrowser') > -1)(e);
                                            })(e) ||
                                            (function (e = window) {
                                                return (
                                                    /Apple/.test(e.navigator.vendor) &&
                                                    (function (e = window) {
                                                        var t;
                                                        return (
                                                            (!!(t = e).PointerEvent &&
                                                                (function (e) {
                                                                    let { msMaxTouchPoints: t, maxTouchPoints: r } = e.navigator || {};
                                                                    return t || r || 0;
                                                                })(t) > 0 &&
                                                                !((e = window) =>
                                                                    ((e = window) => {
                                                                        let t = i(e);
                                                                        return 'boolean' == typeof t ? -1 : t;
                                                                    })(e) > 11)(t)) ||
                                                            o(e, l) ||
                                                            o(e, d) ||
                                                            (function (e) {
                                                                let { DocumentTouch: t } = e;
                                                                return !!t && e.document instanceof t;
                                                            })(e) ||
                                                            'ontouchstart' in e
                                                        );
                                                    })(e)
                                                );
                                            })(e)
                                        );
                                    })() &&
                                    t
                                )
                                    return [];
                                let r = [],
                                    n = e;
                                for (;;)
                                    try {
                                        if (!(n = n.ownerDocument.defaultView.frameElement)) return r;
                                        r.push(n);
                                    } catch (e) {
                                        return r;
                                    }
                            })(e.documentElement).map((e) => e.ownerDocument);
                            return (t.unshift(e), t.map((e) => ({ location: (0, u.K)(e.defaultView), referrer: e.referrer })));
                        })(e)
                            .reverse()
                            .forEach(({ location: e, referrer: i }) => {
                                ((t = t || e), (r = r || i));
                            }),
                    { location: t, referrer: r }
                );
            }
        },
        20603: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorageInstance', {
                    enumerable: !0,
                    get: function () {
                        return i;
                    },
                }));
            let i = (0, r(94177).createAsyncLocalStorage)();
        },
        23107: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    cancelIdleCallback: function () {
                        return i;
                    },
                    requestIdleCallback: function () {
                        return r;
                    },
                }));
            let r =
                    ('undefined' != typeof self && self.requestIdleCallback && self.requestIdleCallback.bind(window)) ||
                    function (e) {
                        let t = Date.now();
                        return self.setTimeout(function () {
                            e({
                                didTimeout: !1,
                                timeRemaining: function () {
                                    return Math.max(0, 50 - (Date.now() - t));
                                },
                            });
                        }, 1);
                    },
                i =
                    ('undefined' != typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window)) ||
                    function (e) {
                        return clearTimeout(e);
                    };
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        37531: (e, t, r) => {
            'use strict';
            function i(e) {
                let { reason: t, children: r } = e;
                return r;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'BailoutToCSR', {
                    enumerable: !0,
                    get: function () {
                        return i;
                    },
                }),
                r(36271));
        },
        44114: (e) => {
            e.exports = function () {
                var e = window.navigator.userAgent,
                    t = e.indexOf('MSIE ');
                if (t > 0) return parseInt(e.substring(t + 5, e.indexOf('.', t)), 10);
                if (e.indexOf('Trident/') > 0) {
                    var r = e.indexOf('rv:');
                    return parseInt(e.substring(r + 3, e.indexOf('.', r)), 10);
                }
                var i = e.indexOf('Edge/');
                return i > 0 && parseInt(e.substring(i + 5, e.indexOf('.', i)), 10);
            };
        },
        45028: (e, t, r) => {
            'use strict';
            function i(e) {
                return e;
            }
            function n(e) {
                return Math.max(e, 0);
            }
            function s(e) {
                return n(e);
            }
            function a(e) {
                return n(Math.floor(e));
            }
            r.d(t, { WQ: () => c, Qr: () => p, lw: () => f, gL: () => h, bY: () => d, Wj: () => u, Lp: () => l, fP: () => o, PY: () => s, Pn: () => a });
            let o = i,
                l = i,
                d = i,
                u = i,
                c = (e, ...t) => {
                    let r = e;
                    for (let e = 0; e < t.length; e++) r += t[e];
                    return r;
                };
            c.operator = '+';
            let h = (e, ...t) => {
                let r = e;
                for (let e = 0; e < t.length; e++) r -= t[e];
                return r;
            };
            h.operator = '-';
            let f = (e, ...t) => {
                let r = e;
                for (let e = 0; e < t.length; e++) r *= t[e];
                return r;
            };
            f.operator = '*';
            let p = (e, ...t) => {
                let r = e;
                for (let e = 0; e < t.length; e++) r /= t[e];
                return r;
            };
            p.operator = '/';
        },
        51840: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => f });
            let i = {}.toString,
                n = /\[object (\w+)\]/,
                s = (e) => {
                    let t = i.call(e);
                    if (!t) return null;
                    let r = t.match(n);
                    if (!r) return null;
                    let s = r[1];
                    return s || null;
                };
            function a(e) {
                return 'string' == typeof e;
            }
            function o(e) {
                let t = typeof e;
                return !!e && ('object' === t || 'function' === t);
            }
            let l = [].find,
                d = !(function (e) {
                    if (!(null == e ? void 0 : e.toString)) return !1;
                    try {
                        let t = e.toString();
                        return /\[native code\]/.test(t) || /\/\* source code not available \*\//.test(t);
                    } catch (e) {
                        return !1;
                    }
                })(l)
                    ? (e, t) => {
                          for (let r = 0; r < e.length; r++) {
                              let i = e[r];
                              if (t(i, r, e)) return i;
                          }
                      }
                    : (e, t) => l.call(e, t);
            var u = r(72347),
                c = r.n(u);
            let h = { message: 'DEFAULT_ERROR_MESSAGE', code: '0', details: '', stack: '?:?:?' };
            class f extends Error {
                constructor(...e) {
                    let t = 2 === e.length ? e[0] : void 0,
                        r = 2 === e.length ? e[1] : e[0],
                        i =
                            ((e) => !!o(e) && !!a(e.name) && !!a(e.message))(t) || ('object' == typeof t && t && 'code' in t && 'details' in t)
                                ? t
                                : { message: String(t || h.message) };
                    (super(),
                        Object.defineProperty(this, 'originalError', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'message', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'code', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'details', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'stack', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'toString', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'toJSON', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.originalError = 'object' == typeof t && t ? t : { unknown: t, unknownStr: String(t) }),
                        c()(this, f.prototype));
                    let n = r.code || i.code || i.id || h.code,
                        l = r.message || i.message || h.message;
                    ((this.message = `VAS Error [${n}]` + (l ? `[${l}]` : '')), (this.code = n), (this.details = r.details || i.details || h.details));
                    let u =
                            i.stack ||
                            (function (e) {
                                let { url: t, line: r, col: i, fileName: n, columnNumber: s, lineNumber: a } = e;
                                return `${t || n || '?'}:${r || a || '?'}:${i || s || '?'}`;
                            })(i),
                        p = u === h.stack ? this.stack : u;
                    if (p && p !== h.stack) this.stack = p;
                    else if (!this.stack)
                        try {
                            throw Error(this.message);
                        } catch (e) {
                            this.stack = p = e.stack || h.stack;
                        }
                    ((this.toString = () =>
                        JSON.stringify(
                            this.toJSON(),
                            (function () {
                                let e = [],
                                    t = (function () {
                                        let e = 'undefined' == typeof WeakMap ? void 0 : new WeakMap(),
                                            t = [];
                                        return {
                                            set: (r, i) => {
                                                if (void 0 === e) return void t.push({ path: i, value: r });
                                                try {
                                                    e.set(r, i);
                                                } catch (e) {
                                                    t.push({ path: i, value: r });
                                                }
                                            },
                                            get: (r) => {
                                                let i = d(t, (e) => e.value === r);
                                                return void 0 !== e && void 0 === i ? e.get(r) : i ? i.path : void 0;
                                            },
                                        };
                                    })();
                                return (r, i) => {
                                    if ('function' == typeof i || 'Function' === s(i)) return a(i.name) ? i.name : '[Function]';
                                    if (i instanceof Error || 'Error' === s(i)) return { name: i.name, message: i.message, stack: i.stack };
                                    if (!o(i)) return i;
                                    if (
                                        ((e) => {
                                            try {
                                                let t = (function (e, t = window) {
                                                    return ('function' == typeof t.getComputedStyle ? t.getComputedStyle(e, null) : e.currentStyle) || {};
                                                })(e);
                                                return 'display' in t;
                                            } catch (e) {
                                                return !1;
                                            }
                                        })(i)
                                    ) {
                                        var n;
                                        return (n = i).id ? n.id : n.className ? n.className : 'HTML Element';
                                    }
                                    let l = t.get(i);
                                    if (a(l) && l.length > 0) return `[Circular ${l}]`;
                                    for (; e.length > 0 && e[e.length - 1].value[r] !== i;) e.pop();
                                    let d = (e.length > 0 ? e[e.length - 1].path : '') + (r ? `/${r}` : '~');
                                    return (e.push({ path: d, value: i }), t.set(i, d), i);
                                };
                            })(),
                        )),
                        (this.toJSON = () => ({ originalError: this.originalError, message: this.message, code: this.code, details: this.details, stack: p })));
                }
            }
        },
        55555: (e, t, r) => {
            'use strict';
            r.d(t, { default: () => n.a });
            var i = r(11008),
                n = r.n(i);
        },
        65338: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => f });
            var i = r(88800),
                n = r(53548),
                s = r(62939),
                a = r(92009),
                o = r(67890),
                l = r(7356),
                d = r(32384),
                u = r(19025);
            let c = new WeakMap();
            class h {
                screenViewUuid;
                queue;
                consumers = new Set();
                loadedTabs = new Set();
                opened = !1;
                pendingOpen = !1;
                closed = !1;
                pendingClose = null;
                constructor(e, t) {
                    this.screenViewUuid = e;
                    let r =
                        c.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                r = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                i = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                r();
                                            } finally {
                                                ((t = !1), e.length > 0 && i());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (r(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), i());
                                },
                            };
                        })();
                    (c.set(t, r), (this.queue = r));
                }
                open(e, t) {
                    ((this.pendingClose = null),
                        this.opened ||
                            this.pendingOpen ||
                            ((this.pendingOpen = !0),
                            this.queue.open(() => {
                                try {
                                    (t(), (this.opened = !0));
                                } finally {
                                    this.pendingOpen = !1;
                                }
                            })),
                        this.consumers.add(e));
                }
                close(e, t) {
                    (this.consumers.delete(e), this.closed || this.pendingClose?.scheduled || ((this.pendingClose = { send: t, scheduled: !1 }), this.scheduleClose()));
                }
                release(e) {
                    (this.consumers.delete(e), this.scheduleClose());
                }
                loadTab(e, t) {
                    this.loadedTabs.has(e) || (t(), this.loadedTabs.add(e));
                }
                scheduleClose() {
                    let e = this.pendingClose;
                    !e ||
                        e.scheduled ||
                        this.consumers.size > 0 ||
                        ((e.scheduled = !0),
                        this.queue.defer(() => {
                            this.pendingClose !== e || this.consumers.size > 0 || ((this.pendingClose = null), e.send(), (this.closed = !0));
                        }));
                }
            }
            let f = (0, a.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...r }) => {
                    let a = (0, o.N)(),
                        c = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === l.DomainObjectType.NonApplicable))))(
                            r,
                        ),
                        [f, p] = (0, n.useState)(() => {
                            let e = new h(a.createScreenSession().screenViewUuid, a);
                            return { client: a, input: r, isReady: c, scope: c ? a.createScreenScope(r, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: r, to: i }) => {
                            let { hash: s } = (0, u.g)(),
                                a = (0, n.useRef)(void 0);
                            (0, n.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === a.current) {
                                    let { href: e, search: t } = window.location;
                                    a.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let n = a.current;
                                n &&
                                    r &&
                                    s &&
                                    ((a.current = null),
                                    (0, d.ID)(e, {
                                        pageId: l.AppScreen.Link,
                                        from: l.AppScreen.Link,
                                        to: i,
                                        hash: s,
                                        deepLink: n,
                                        entityType: l.EntityTypes.Deeplink,
                                        entityId: l.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, r, i]);
                        })({ client: a, enabled: t, isScreenReady: c, to: r.pageId }),
                        f.client !== a || f.input.pageId !== r.pageId || f.input.skeletonId !== r.skeletonId)
                    ) {
                        let t = new h(a.createScreenSession().screenViewUuid, a),
                            n = { client: a, input: r, isReady: c, scope: c ? a.createScreenScope(r, t) : null, session: t };
                        return (p(n), (0, i.jsx)(s.k, { value: n, children: e }));
                    }
                    if (
                        f.isReady !== c ||
                        f.input.mainObjectType !== r.mainObjectType ||
                        f.input.mainObjectId !== r.mainObjectId ||
                        f.input.displayReasonId !== r.displayReasonId ||
                        f.input.pageIdForFrom !== r.pageIdForFrom ||
                        f.input.pagePlacement !== r.pagePlacement ||
                        f.input.pageStyle !== r.pageStyle
                    ) {
                        let t = { ...f, input: r, isReady: c, scope: c ? a.createScreenScope(r, f.session) : null };
                        return (p(t), (0, i.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, i.jsx)(s.k, { value: f, children: e });
                },
            );
        },
        66219: (e) => {
            'use strict';
            e.exports = function e(t, r) {
                if (t === r) return !0;
                if (t && r && 'object' == typeof t && 'object' == typeof r) {
                    if (t.constructor !== r.constructor) return !1;
                    if (Array.isArray(t)) {
                        if ((i = t.length) != r.length) return !1;
                        for (n = i; 0 != n--;) if (!e(t[n], r[n])) return !1;
                        return !0;
                    }
                    if (t.constructor === RegExp) return t.source === r.source && t.flags === r.flags;
                    if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === r.valueOf();
                    if (t.toString !== Object.prototype.toString) return t.toString() === r.toString();
                    if ((i = (s = Object.keys(t)).length) !== Object.keys(r).length) return !1;
                    for (n = i; 0 != n--;) if (!Object.prototype.hasOwnProperty.call(r, s[n])) return !1;
                    for (n = i; 0 != n--;) {
                        var i,
                            n,
                            s,
                            a = s[n];
                        if (!e(t[a], r[a])) return !1;
                    }
                    return !0;
                }
                return t != t && r != r;
            };
        },
        68326: (e, t, r) => {
            'use strict';
            function i(e) {
                let { moduleIds: t } = e;
                return null;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'PreloadChunks', {
                    enumerable: !0,
                    get: function () {
                        return i;
                    },
                }),
                r(88800),
                r(53405),
                r(96669),
                r(86900));
        },
        70936: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => o });
            class i {
                kind;
                name;
                value;
                labels;
                buckets;
                constructor(e, { name: t, value: r, labels: i, buckets: n }) {
                    ((this.kind = e), (this.name = t), (this.value = r), (this.labels = i), (this.buckets = n));
                }
            }
            class n extends i {
                constructor(e) {
                    super('bytes', e);
                }
            }
            class s extends i {
                constructor(e) {
                    super('millis', e);
                }
            }
            class a extends i {
                constructor(e) {
                    super('quantity', e);
                }
            }
            let o = { Millis: s, Bytes: n, Quantity: a };
        },
        72347: (e) => {
            'use strict';
            e.exports =
                Object.setPrototypeOf ||
                ({ __proto__: [] } instanceof Array
                    ? function (e, t) {
                          return ((e.__proto__ = t), e);
                      }
                    : function (e, t) {
                          for (var r in t) Object.prototype.hasOwnProperty.call(e, r) || (e[r] = t[r]);
                          return e;
                      });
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
                    function n() {
                        (i.off(e, n), t.apply(r, arguments));
                    }
                    return ((n._ = t), this.on(e, n, r));
                },
                emit: function (e) {
                    for (var t = [].slice.call(arguments, 1), r = ((this.e || (this.e = {}))[e] || []).slice(), i = 0, n = r.length; i < n; i++)
                        r[i].fn.apply(r[i].ctx, t);
                    return this;
                },
                off: function (e, t) {
                    var r = this.e || (this.e = {}),
                        i = r[e],
                        n = [];
                    if (i && t) for (var s = 0, a = i.length; s < a; s++) i[s].fn !== t && i[s].fn._ !== t && n.push(i[s]);
                    return (n.length ? (r[e] = n) : delete r[e], this);
                },
            }),
                (e.exports = t),
                (e.exports.TinyEmitter = t));
        },
        88349: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => i });
            let i = (e) => {
                let t = e?.split(':')[0];
                return (t?.includes('.') && t?.split('.').pop()) || '';
            };
        },
        88485: (e, t, r) => {
            'use strict';
            function i(e) {
                if (e && e.location) {
                    let { location: t } = e;
                    return 'function' == typeof t.toString ? t.toString() : t.href || '';
                }
                return '';
            }
            r.d(t, { K: () => i });
        },
        91954: (e, t, r) => {
            'use strict';
            let i;
            r.d(t, { yv: () => et, YT: () => eF, FM: () => d });
            var n,
                s,
                a,
                o,
                l,
                d = {};
            (r.r(d),
                r.d(d, { g: () => n, r: () => s }),
                (function (e) {
                    ((e.Start = 'Start'),
                        (e.Watched4Sec = '4SecWatched'),
                        (e.Watched10Sec = '10SecWatched'),
                        (e.Watched20Sec = '20SecWatched'),
                        (e.Heartbeat30Sec = '30SecHeartbeat'),
                        (e.End = 'End'));
                })(n || (n = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.PAUSE = 'pause'), (e.BUFFERING = 'buffering'), (e.END = 'end'));
                })(s || (s = {})));
            var u = r(45028);
            function c(e) {
                return Math.floor(e / 30);
            }
            class h {
                params;
                previousWatchedTime = (0, u.fP)(0);
                constructor(e) {
                    this.params = e;
                }
                onWatchedTimeChange(e) {
                    let { previousWatchedTime: t } = this;
                    t !== e &&
                        (0 === t && e > 0
                            ? this.params.onEvent(n.Start)
                            : t < 4 && e >= 4
                              ? this.params.onEvent(n.Watched4Sec)
                              : t < 10 && e >= 10
                                ? this.params.onEvent(n.Watched10Sec)
                                : t < 20 && e >= 20
                                  ? this.params.onEvent(n.Watched20Sec)
                                  : c(t) < c(e) && this.params.onEvent(n.Heartbeat30Sec),
                        (this.previousWatchedTime = e));
                }
                onPlayingStateChange(e) {
                    e === s.END && this.params.onEvent(n.End);
                }
            }
            class f {
                lastSourceIndexWithFatal = null;
                extractSourceIndex(e) {
                    let t = e.split('?')[1];
                    if (t)
                        for (let e of t.split('&')) {
                            let [t, r] = e.split('=');
                            if ('source_index' === t) return r ? Number(r) : null;
                        }
                    return null;
                }
                checkIsFatal(e, t) {
                    if (!e || !t) return e;
                    let r = this.extractSourceIndex(t);
                    return null === r ? e : (null === this.lastSourceIndexWithFatal || r > this.lastSourceIndexWithFatal) && ((this.lastSourceIndexWithFatal = r), !0);
                }
            }
            var p = r(66219);
            let g = (0, u.Wj)(1e4),
                m = (0, u.Wj)(1e3),
                y = (0, u.Wj)(5e3),
                v = (0, u.Wj)(3e4),
                S = {}.toString,
                w = /\[object (\w+)\]/,
                b = (e) => {
                    let t = S.call(e);
                    if (!t) return null;
                    let r = t.match(w);
                    if (!r) return null;
                    let i = r[1];
                    return i || null;
                };
            function T(e) {
                return 'function' == typeof e || 'Function' === b(e);
            }
            let E = Date && T(Date.now) ? () => Date.now() : () => new Date().getTime(),
                I = 'undefined' == typeof window ? void 0 : window.performance,
                x = I && T(I.now),
                P = I && I.timing && I.timing.navigationStart,
                O = I && I.timeOrigin ? I.timeOrigin : P ? I.timing.navigationStart : E(),
                k = 0,
                C = () => (0, u.Wj)(x ? I.now() : (k = Math.max(E() - O, k)));
            class M {
                onTick;
                onFlush;
                wasFirstFlush = !1;
                isDestroyed = !1;
                lastFlushTime;
                startTime;
                timer;
                constructor(e, t) {
                    ((this.onTick = e),
                        (this.onFlush = t),
                        (this.startTime = this.lastFlushTime = C()),
                        (this.timer = window.setTimeout(() => {
                            (this.onTick(), this.nextTick());
                        }, 0)));
                }
                next() {
                    this.isDestroyed || (window.clearTimeout(this.timer), this.handleFlush(), this.nextTick());
                }
                destroy() {
                    (window.clearTimeout(this.timer), (this.isDestroyed = !0));
                }
                nextTick() {
                    this.isDestroyed || (window.clearTimeout(this.timer), (this.timer = window.setTimeout(this.handleTimeout, this.getTimeout())));
                }
                handleTimeout = () => {
                    (this.onTick(), this.handleFlush(), this.nextTick());
                };
                handleFlush() {
                    this.needFlush() && (this.onFlush(), (this.lastFlushTime = this.wasFirstFlush ? C() : this.startTime), (this.wasFirstFlush = !0));
                }
                needFlush() {
                    let e = C();
                    return this.wasFirstFlush ? e - this.lastFlushTime >= v : e - this.startTime >= g;
                }
                getTimeout() {
                    return C() - this.startTime < g ? m : y;
                }
            }
            let L = (0, u.PY)((0, u.fP)(Math.abs(0))),
                j = {
                    remainingBufferedTime: (0, u.PY)((0, u.fP)(Math.abs(0))),
                    state: s.BUFFERING,
                    currentTime: L,
                    watchedTime: (0, u.PY)((0, u.fP)(Math.abs(0))),
                    duration: (0, u.PY)((0, u.fP)(0)),
                },
                A = NaN;
            function _() {}
            (!(function (e) {
                ((e[(e.PLAYING = 1)] = 'PLAYING'), (e[(e.NOT_PLAYING = 2)] = 'NOT_PLAYING'));
            })(a || (a = {})),
                (function (e) {
                    ((e.preroll = 'preroll'), (e.midroll = 'midroll'), (e.postPauseroll = 'postPauseroll'), (e.postroll = 'postroll'), (e.inroll = 'inroll'));
                })(o || (o = {})));
            class N {
                props;
                prevState = void 0;
                states = [];
                timer;
                destroyHandlers = [];
                constructor(e) {
                    ((this.props = e),
                        (this.timer = new M(
                            () => this.writeState(),
                            () => this.flushStates(),
                        )));
                }
                addDestroyHandler(e) {
                    this.destroyHandlers.push(e);
                }
                destroy() {
                    (this.timer.destroy(),
                        this.flushStates(),
                        this.destroyHandlers.forEach((e) => {
                            e();
                        }),
                        (this.destroyHandlers = []));
                }
                getStates() {
                    return [...this.states];
                }
                flushStates() {
                    this.writeStateManually.now();
                    let e = this.getStates();
                    (e.length > 0 && this.props.onFlushStates(e), (this.states.length = 0));
                }
                writeStateManually = (function (e, t, r, i) {
                    3 == arguments.length && 'boolean' != typeof r && ((i = r), (r = !1));
                    let n = null,
                        s = _;
                    function a() {
                        (null !== n && clearTimeout(n), (n = null));
                    }
                    let o = function () {
                        let o = arguments;
                        ((i = i || this),
                            (s = () => {
                                (a(), (s = _), e.apply(i, o));
                            }),
                            r && null === n && e.apply(i, o),
                            a(),
                            (n = window.setTimeout(function () {
                                (r || e.apply(i, o), (n = null));
                            }, t)));
                    };
                    return (
                        (o.cancel = a),
                        (o.now = () => {
                            s();
                        }),
                        o
                    );
                })(() => {
                    (this.writeState(), this.timer.next());
                }, 0);
                writeState() {
                    let e = this.getPlayerAliveState();
                    p(this.prevState, e) || ((this.prevState = e), this.states.push({ ...e, timestamp: (0, u.Wj)(this.props.getTimestamp()) }));
                }
                getPlayerAliveState() {
                    let e = {
                            ...j,
                            saveData: (function (e = window) {
                                let { navigator: t } = e,
                                    { connection: r = {} } = t;
                                return !!r.saveData;
                            })(),
                            rtt: (function (e = window) {
                                var t;
                                if (!e.navigator) return A;
                                let { connection: r = {} } = e.navigator;
                                return 'number' == typeof (t = r.rtt) && isFinite(t) ? r.rtt : A;
                            })(),
                            ...this.props.stalledController.getStalledHistory(),
                        },
                        t = this.props.getState();
                    if (!t) return { ...e };
                    let {
                            currentTime: r,
                            duration: i,
                            muted: n,
                            playingState: s,
                            remainingBufferedTime: o,
                            adState: l,
                            liveLatency: d,
                            videoTracks: c,
                            audioTrack: h,
                            videoSize: f,
                            isVisible: p,
                            capHeight: g,
                            capWidth: m,
                            containerHeight: y,
                            containerWidth: v,
                            bandwidthEstimate: S,
                            bandwidthSource: w,
                            targetBuffer: b,
                            droppedFrames: T,
                            shownFrames: E,
                            isFullscreen: I,
                            isPictureInPicture: x,
                            volume: P,
                            playbackRate: O,
                            loop: k,
                        } = t,
                        C = c.find((e) => e.selected),
                        M = [...c].sort((e, t) => t.bitrate - e.bitrate),
                        L = l?.state === a.PLAYING,
                        _ = !L,
                        N = this.props.getWatchedTime();
                    return {
                        ...e,
                        watchedTime: (0, u.fP)(Math.max(0, N)),
                        currentTime: (0, u.fP)(isNaN(r) ? (0, u.fP)(0) : Math.max(0, r)),
                        duration: (0, u.fP)(isNaN(i) ? (0, u.fP)(0) : Math.max(0, i)),
                        isMuted: n,
                        state: s,
                        remainingBufferedTime: o?.total || (0, u.fP)(0),
                        remainingAudioBufferedTime: o?.audio === void 0 ? void 0 : (0, u.fP)(Math.max(0, o.audio)),
                        remainingVideoBufferedTime: o?.video === void 0 ? void 0 : (0, u.fP)(Math.max(0, o.video)),
                        ad: L ? l?.type : void 0,
                        liveLatency: void 0 === d ? void 0 : (0, u.fP)(Math.max(0, d)),
                        stalledReason: this.props.stalledController.getCurrentStalledReason(),
                        auto: C?.auto === void 0 ? void 0 : C.auto,
                        isVisible: p,
                        bitrate: C?.bitrate ? (0, u.bY)(Math.max(0, Math.floor((0, u.lw)(C.bitrate, 1e3)))) : void 0,
                        width: f?.videoWidth === void 0 || isNaN(f?.videoWidth) ? void 0 : Math.max(0, Math.floor((0, u.Lp)(f?.videoWidth))),
                        height: f?.videoHeight === void 0 || isNaN(f?.videoHeight) ? void 0 : Math.max(0, Math.floor((0, u.Lp)(f?.videoHeight))),
                        maxWidth: _ && M[0]?.width ? Math.max(0, Math.floor((0, u.Lp)(M[0].width))) : void 0,
                        maxHeight: _ && M[0]?.height ? Math.max(0, Math.floor((0, u.Lp)(M[0].height))) : void 0,
                        audioTrack: h?.value || void 0,
                        audioLang: h?.lang || void 0,
                        audioBitrate: h?.bitrate ? (0, u.bY)(Math.max(0, Math.floor((0, u.lw)(h.bitrate, 1e3)))) : void 0,
                        capHeight: _ && g ? Math.max(0, Math.floor((0, u.Lp)(g))) : void 0,
                        capWidth: _ && m ? Math.max(0, Math.floor((0, u.Lp)(m))) : void 0,
                        containerHeight: void 0 !== y ? (0, u.Lp)(Math.max(0, Math.floor(y))) : void 0,
                        containerWidth: void 0 !== v ? Math.max(0, Math.floor(v)) : void 0,
                        bandwidthEstimate: void 0 === S || isNaN(S) ? void 0 : (0, u.bY)(Math.max(0, Math.round(S))),
                        bandwidthSource: w || void 0,
                        targetBuffer: void 0 === b ? void 0 : (0, u.fP)(Math.max(0, b)),
                        droppedFrames: void 0 === T ? void 0 : Math.max(0, Math.floor(T)),
                        shownFrames: void 0 === E ? void 0 : Math.max(0, Math.floor(E)),
                        viewport: I ? 'fullscreen' : x ? 'pip' : 'default',
                        volume: P,
                        playbackRate: O,
                        loop: k,
                    };
                }
            }
            !(function (e) {
                ((e.Init = 'Init'),
                    (e.SetSource = 'SetSource'),
                    (e.Seek = 'Seek'),
                    (e.VideoTrackChange = 'VideoTrackChange'),
                    (e.AudioTrackChange = 'AudioTrackChange'),
                    (e.Recover = 'Recover'),
                    (e.MediaError = 'MediaError'),
                    (e.Offline = 'Offline'),
                    (e.Other = 'Other'),
                    (e.LowBuffer = 'LowBuffer'),
                    (e.Render = 'Render'),
                    (e.RepresentationsChange = 'RepresentationsChange'),
                    (e.LiveEdge = 'LiveEdge'),
                    (e.AdStart = 'AdStart'),
                    (e.AdOther = 'AdOther'),
                    (e.AdBetween = 'AdBetween'),
                    (e.AdEnd = 'AdEnd'));
            })(l || (l = {}));
            let B = [0, 1, 4, 5],
                D = (0, u.fP)(0),
                W = B.map((e) => (D = (0, u.WQ)((0, u.fP)(e), D))),
                F = (0, u.lw)(W[W.length - 1], 1e3),
                R = [l.Init];
            function U(e) {
                setTimeout(() => {
                    throw e;
                }, 0);
            }
            function H(e, t) {
                try {
                    return e();
                } catch (e) {
                    'function' == typeof t && t(e);
                }
            }
            class V {
                setTimeout(e, t) {
                    if (t <= 0) return void H(e, U);
                    let r = window.setTimeout(e, t);
                    return () => window.clearTimeout(r);
                }
                now() {
                    return E();
                }
            }
            class J {
                distributionFunction;
                clock;
                stopped = !0;
                cancel;
                lastNow = 0;
                lastKnockTime;
                lastTimeout = 0;
                restTime = 0;
                destroyed = !1;
                isFirstKnock = !0;
                count = 0;
                constructor(e, t = new V()) {
                    ((this.distributionFunction = e), (this.clock = t));
                }
                setEnabled(e) {
                    return (e ? this.start() : this.stop(), this);
                }
                stop() {
                    return (
                        this.stopped ||
                            ((this.stopped = !0), this.cancelTimeout(), (this.restTime = Math.max(this.restTime - (this.clock.now() - this.lastKnockTime), 0))),
                        this
                    );
                }
                start() {
                    return (
                        this.stopped &&
                            !this.destroyed &&
                            ((this.stopped = !1),
                            (this.lastKnockTime = this.clock.now()),
                            this.setTimeout(() => this.knock(this.lastNow + this.lastTimeout), this.restTime)),
                        this
                    );
                }
                destroy() {
                    (this.cancelTimeout(), (this.stopped = !0), (this.destroyed = !0));
                }
                knock(e) {
                    ((this.lastNow = e), (this.lastKnockTime = this.clock.now()), this.isFirstKnock ? (this.isFirstKnock = !1) : this.count++);
                    let t = (this.restTime = this.lastTimeout = this.distributionFunction({ time: e, count: this.count }));
                    this.stopped || this.destroyed || this.setTimeout(() => this.knock(e + t), t);
                }
                cancelTimeout() {
                    (void 0 !== this.cancel && this.cancel(), (this.cancel = void 0));
                }
                setTimeout(e, t) {
                    this.cancelTimeout();
                    let r = this.clock.setTimeout(e, t);
                    void 0 !== r && (this.cancelTimeout(), (this.cancel = r));
                }
            }
            function Y(e = C) {
                let t = e();
                return () => (0, u.Wj)(Math.max(0, e() - t));
            }
            function q(e, t) {
                return { reason: e, details: t, getElapsedTime: Y() };
            }
            class G {
                isBuffering = !1;
                timer = void 0;
                stalledId = 1;
                stalledDurationRemainder = (0, u.fP)(0);
                getState;
                logEvent;
                expectedStalled = q(l.Init, {});
                currentStalled = void 0;
                stalledTime = (0, u.fP)(0);
                stalledCount = 0;
                constructor({ getState: e, logEvent: t }) {
                    ((this.getState = e), (this.logEvent = t));
                }
                setBuffering(e, t = (0, u.Wj)(0)) {
                    if (e !== this.isBuffering)
                        if (((this.isBuffering = e), this.isBuffering)) {
                            let e = [],
                                r = B.filter((r, i) => {
                                    let n = this.currentStalled ? this.currentStalled.expectedStalled : this.getExpectedStalled(),
                                        s = W[i];
                                    if ((0, u.Qr)(t, 1e3) > s) {
                                        let e = this.currentStalled ? this.currentStalled.id : this.stalledId++;
                                        return (
                                            !this.currentStalled && this.stalledCount++,
                                            (this.currentStalled = { id: e, expectedStalled: n, duration: s, getElapsedTime: Y() }),
                                            this.send(!1, n, s, e),
                                            !1
                                        );
                                    }
                                    return (e.push(s), !0);
                                });
                            (this.currentStalled && (this.stalledDurationRemainder = (0, u.gL)((0, u.Qr)(t, 1e3), this.currentStalled.duration)),
                                r.length && (r[0] = r[0] - this.stalledDurationRemainder),
                                (this.timer = new J(({ count: t }) => {
                                    let i = this.currentStalled ? this.currentStalled.expectedStalled : this.getExpectedStalled();
                                    if (t > 0) {
                                        let r = (0, u.fP)(e[t - 1]),
                                            n = this.currentStalled ? this.currentStalled.id : this.stalledId++;
                                        (!this.currentStalled && this.stalledCount++,
                                            (this.currentStalled = { id: n, expectedStalled: i, duration: r, getElapsedTime: Y() }),
                                            this.send(!1, i, r, n));
                                    }
                                    return t >= r.length ? (this.destroyTimer(), 1 / 0) : 1e3 * r[t];
                                })),
                                this.timer.start());
                        } else {
                            if (this.currentStalled) {
                                var r;
                                let { expectedStalled: e, id: t } = this.currentStalled,
                                    i = (0, u.WQ)(
                                        void 0 === (r = this.currentStalled) ? (0, u.fP)(0) : (0, u.WQ)(r.duration, (0, u.Qr)(r.getElapsedTime(), 1e3)),
                                        this.stalledDurationRemainder,
                                    );
                                (this.send(!0, e, (0, u.WQ)(i), t),
                                    (this.currentStalled = void 0),
                                    (this.stalledDurationRemainder = (0, u.fP)(0)),
                                    (this.stalledTime = (0, u.WQ)(i, this.stalledTime)));
                                let n = this.getState()?.adState?.state === a.PLAYING ? l.AdOther : l.Other;
                                this.setExpectedStalled(q(n, void 0));
                            }
                            this.destroyTimer();
                        }
                }
                getStalledHistory() {
                    let { stalledCount: e, stalledTime: t } = this;
                    return { stalledCount: (0, u.Pn)(e), stalledTime: (0, u.PY)(t) };
                }
                clearStalledHistory() {
                    ((this.stalledCount = 0), (this.stalledTime = (0, u.fP)(0)));
                }
                destroy() {
                    this.setBuffering(!1);
                }
                getCurrentStalledReason() {
                    return this.currentStalled?.expectedStalled.reason;
                }
                setExpectedStalled(e) {
                    this.expectedStalled = e;
                }
                isExpiredStalled(e) {
                    let { getElapsedTime: t, reason: r } = e;
                    return !(R.indexOf(r) > -1) && (!this.currentStalled || this.currentStalled.expectedStalled !== e) && t() >= F;
                }
                getExpectedStalled() {
                    let e = this.expectedStalled;
                    return this.isExpiredStalled(e) ? q(l.Other, void 0) : e;
                }
                destroyTimer() {
                    this.timer && (this.timer.destroy(), (this.timer = void 0));
                }
                send(e, t, r, i) {
                    let { reason: n, details: s } = t,
                        a = { ...s, stalledDuration: r, stalledId: i },
                        o = this.getState();
                    if (o) {
                        let { muted: e, remainingBufferedTime: t, videoTracks: r } = o,
                            i = r.find((e) => e.selected);
                        a = { ...a, remainingBufferedTime: t, videoTrack: i, isMuted: e };
                    }
                    this.logEvent({ name: e ? 'StalledEnd' : 'Stalled', data: a, labels: { reason: n } });
                }
            }
            let Q = (e) => ('hidden' in e ? 'hidden' : 'webkitHidden' in e ? 'webkitHidden' : void 0);
            function $(e, t = !0) {
                let r = Q(e);
                return r ? !e[r] : t;
            }
            let z = ['Start', '4SecWatched', '10SecWatched', '20SecWatched', '30SecHeartbeat', 'End'];
            function K(e, t, r) {
                return e && 'number' == typeof e ? e + t - r : e;
            }
            function X(e) {
                return 'function' == typeof e || 'Function' === b(e);
            }
            function Z(e) {
                let t = e.match(/^(https?:\/\/[^\/\?#]+)/);
                return t ? t[1] : null;
            }
            let ee = (0, u.Wj)(3e4);
            class et {
                config;
                intervalId = void 0;
                contexts = [];
                allowedUrls = new Map();
                static SERVICE_ENDPOINTS_REGEX = /\/(log|perf|jstracer)/;
                static MEDIA_EXTENSION_REGEX = /\.(m4s|ts|mp4|webm|m3u8|mpd)(\?|$)/;
                constructor(e) {
                    this.config = e;
                }
                addAllowedUrl(e) {
                    let t = Z(e);
                    return !!t && (this.allowedUrls.set(e, t), !0);
                }
                addAllowedUrls(e) {
                    for (let t of e) this.addAllowedUrl(t);
                }
                removeAllowedUrl(e) {
                    this.allowedUrls.delete(e);
                }
                getAllowedUrls() {
                    return Array.from(this.allowedUrls.keys());
                }
                clearAllowedUrls() {
                    this.allowedUrls.clear();
                }
                attach(e) {
                    e.performance &&
                        (X(e.performance.getEntriesByType) || X(e.performance.webkitGetEntriesByType)) &&
                        (X(e.performance.clearResourceTimings) || X(e.performance.webkitClearResourceTimings)) &&
                        -1 === this.contexts.indexOf(e) &&
                        (0 === this.contexts.length && (this.intervalId = setInterval(() => this.flush(), ee)), this.contexts.push(e));
                }
                detach(e) {
                    let t = this.contexts.indexOf(e);
                    (-1 !== t && this.contexts.splice(t, 1), 0 === this.contexts.length && clearInterval(this.intervalId));
                }
                destroy() {
                    (this.flush(), (this.contexts.length = 0), clearInterval(this.intervalId), this.clearAllowedUrls());
                }
                flush() {
                    let e = [],
                        t = this.contexts.map(er),
                        r = Math.min(...t),
                        i = this.config.shouldClearTimings?.() ?? !0;
                    if (
                        (this.contexts.forEach((n, s) => {
                            (function (e, t) {
                                try {
                                    let r = (e.performance.getEntriesByType ?? e.performance.webkitGetEntriesByType).call(e.performance, 'resource');
                                    return (t && (e.performance.clearResourceTimings ?? e.performance.webkitClearResourceTimings).call(e.performance), r);
                                } catch {
                                    return [];
                                }
                            })(n, i).forEach((i) => {
                                this.shouldLogResource(i.name) &&
                                    e.push(
                                        (function (e, t, r) {
                                            let {
                                                duration: i,
                                                entryType: n,
                                                name: s,
                                                startTime: a,
                                                connectEnd: o,
                                                connectStart: l,
                                                decodedBodySize: d,
                                                domainLookupEnd: u,
                                                domainLookupStart: c,
                                                encodedBodySize: h,
                                                fetchStart: f,
                                                initiatorType: p,
                                                nextHopProtocol: g,
                                                redirectEnd: m,
                                                redirectStart: y,
                                                requestStart: v,
                                                responseEnd: S,
                                                responseStart: w,
                                                secureConnectionStart: b,
                                                transferSize: T,
                                                workerStart: E,
                                                serverTiming: I,
                                                responseStatus: x,
                                                deliveryType: P,
                                                renderBlockingStatus: O,
                                                firstInterimResponseStart: k,
                                            } = e;
                                            return {
                                                duration: i,
                                                entryType: n,
                                                name: s,
                                                encodedBodySize: h,
                                                decodedBodySize: d,
                                                initiatorType: p,
                                                transferSize: T,
                                                nextHopProtocol: g,
                                                serverTiming: I,
                                                responseStatus: x,
                                                deliveryType: P,
                                                renderBlockingStatus: O,
                                                startTime: K(a, t, r),
                                                connectEnd: K(o, t, r),
                                                connectStart: K(l, t, r),
                                                domainLookupEnd: K(u, t, r),
                                                domainLookupStart: K(c, t, r),
                                                fetchStart: K(f, t, r),
                                                redirectEnd: K(m, t, r),
                                                redirectStart: K(y, t, r),
                                                requestStart: K(v, t, r),
                                                responseEnd: K(S, t, r),
                                                responseStart: K(w, t, r),
                                                secureConnectionStart: K(b, t, r),
                                                workerStart: K(E, t, r),
                                                firstInterimResponseStart: K(k, t, r),
                                            };
                                        })(i, t[s], r),
                                    );
                            });
                        }),
                        0 === e.length)
                    )
                        return;
                    let n = E();
                    (function (e, t = 65536) {
                        let r = new TextEncoder(),
                            i = [],
                            n = [],
                            s = 0;
                        for (let a of e) {
                            let e = JSON.stringify(a),
                                o = r.encode(e).length;
                            s + o > t ? (i.push(n), (n = [a]), (s = o)) : (n.push(a), (s += o));
                        }
                        return (n.length > 0 && i.push(n), i);
                    })(e).forEach((e, t) => {
                        setTimeout(() => {
                            this.config.sendLog(e, { perfnow: String(n), navstart: String(r) });
                        }, 500 * t);
                    });
                }
                shouldLogResource(e) {
                    return (
                        !et.SERVICE_ENDPOINTS_REGEX.test(e) &&
                        (!!(this.config.ignoreWhiteList || et.MEDIA_EXTENSION_REGEX.test(e)) || (!!this.allowedUrls.size && this.hasSameBaseUrl(e)))
                    );
                }
                hasSameBaseUrl(e) {
                    let t = Z(e);
                    if (!t) return !1;
                    for (let e of Array.from(this.allowedUrls.values())) if (e && e === t) return !0;
                    return !1;
                }
            }
            function er(e) {
                return e.performance?.timeOrigin ?? e.performance?.timing?.navigationStart;
            }
            class ei {
                lastUpdate = void 0;
                committed = (0, u.fP)(0);
                pending = [];
                videoCredit = (0, u.fP)(0);
                pendingClock = (0, u.fP)(0);
                watchedTime = (0, u.fP)(0);
                CONFIRM_WINDOW = (0, u.fP)(1.2);
                JUMP_MIN = (0, u.fP)(2);
                SMALL_NEG = (0, u.fP)(0.02);
                calc(e, t, r) {
                    if (void 0 !== this.lastUpdate) {
                        let i = (0, u.Wj)(this.lastUpdate.getElapsedTime()),
                            n = (0, u.Qr)(i, 1e3),
                            s = (0, u.gL)(e, this.lastUpdate.videoTime),
                            a = (0, u.Qr)(s, t),
                            o = n >= (0, u.fP)(0) ? n : (0, u.fP)(0),
                            l = (0, u.gL)((0, u.fP)(0), a) > this.JUMP_MIN,
                            d = a > this.SMALL_NEG ? a : (0, u.fP)(0),
                            c = a > this.JUMP_MIN;
                        r
                            ? ((this.pendingClock = (0, u.WQ)(this.pendingClock, o)),
                              this.dropExpired(),
                              c || l
                                  ? this.resetPending()
                                  : (o > (0, u.fP)(0) && this.pending.push({ amount: o, bornAt: this.pendingClock }),
                                    d > (0, u.fP)(0) && (this.videoCredit = (0, u.WQ)(this.videoCredit, d)),
                                    this.consumeCredit()))
                            : (!(d > (0, u.fP)(0)) || c || l || ((this.videoCredit = (0, u.WQ)(this.videoCredit, d)), this.consumeCredit()), this.resetPending());
                    }
                    this.lastUpdate = r ? { getElapsedTime: Y(), videoTime: e } : void 0;
                }
                get() {
                    return this.watchedTime;
                }
                reset() {
                    ((this.committed = (0, u.fP)(0)), this.resetPending(), (this.watchedTime = (0, u.fP)(0)), (this.lastUpdate = void 0));
                }
                restoreLastUpdate() {
                    this.lastUpdate = void 0;
                }
                consumeCredit() {
                    for (; this.videoCredit > (0, u.fP)(0) && this.pending.length > 0;) {
                        let e = this.pending[0],
                            t = this.videoCredit <= e.amount ? this.videoCredit : e.amount;
                        if (
                            ((e.amount = (0, u.gL)(e.amount, t)),
                            (this.videoCredit = (0, u.gL)(this.videoCredit, t)),
                            (this.committed = (0, u.WQ)(this.committed, t)),
                            e.amount <= (0, u.fP)(0))
                        )
                            this.pending.shift();
                        else break;
                    }
                    this.watchedTime = this.committed;
                }
                dropExpired() {
                    for (; this.pending.length > 0;) {
                        let e = this.pending[0];
                        if ((0, u.gL)(this.pendingClock, e.bornAt) > this.CONFIRM_WINDOW) this.pending.shift();
                        else break;
                    }
                }
                resetPending() {
                    ((this.pending = []), (this.videoCredit = (0, u.fP)(0)), (this.pendingClock = (0, u.fP)(0)), (this.watchedTime = this.committed));
                }
            }
            class en {
                getState;
                onChange;
                onLoop;
                intervalId = void 0;
                watchedTimeCounter;
                previousCurrentTime = (0, u.fP)(0);
                previousDuration = (0, u.fP)(0);
                constructor(e, t, r) {
                    ((this.getState = e),
                        (this.onChange = t),
                        (this.onLoop = r),
                        (this.intervalId = setInterval(this.update, 100)),
                        (this.watchedTimeCounter = this.createWatchedTimeCounter()));
                }
                update = (e) => {
                    let t = this.getState();
                    if (!t) return;
                    let { currentTime: r, playbackRate: i = 1, playingState: n, adState: o, duration: l, loop: d, videoType: c } = t,
                        h = e ?? n,
                        f = o?.state === a.PLAYING,
                        p = this.previousDuration > 0,
                        g = Math.min(1, 0.2 * this.previousDuration),
                        m = Math.min(2, 0.2 * (l || this.previousDuration)),
                        y = p && this.previousCurrentTime >= this.previousDuration - g,
                        v = r <= m,
                        S = r < this.previousCurrentTime;
                    (d && 'VOD' === c && y && v && S && h === s.PLAY && !f && this.onLoop?.(),
                        (this.previousCurrentTime = r),
                        (this.previousDuration = l || (0, u.fP)(0)),
                        this.watchedTimeCounter.calc(r, i, h === s.PLAY && !f),
                        this.onChange?.(this.watchedTimeCounter.get()));
                };
                createWatchedTimeCounter() {
                    return new ei();
                }
                reset() {
                    ((this.watchedTimeCounter = this.createWatchedTimeCounter()),
                        (this.previousCurrentTime = (0, u.fP)(0)),
                        (this.previousDuration = (0, u.fP)(0)),
                        this.onChange?.(this.watchedTimeCounter.get()));
                }
                getWatchedTime() {
                    return this.watchedTimeCounter.get();
                }
                destroy() {
                    (clearInterval(this.intervalId), (this.intervalId = void 0));
                }
            }
            let es = 'vpuid';
            class ea {
                data = {};
                getItem(e) {
                    return this.data[e] || null;
                }
                setItem(e, t) {
                    this.data[e] = t;
                }
                removeItem(e) {
                    delete this.data[e];
                }
                clear() {
                    this.data = {};
                }
                get length() {
                    return Object.keys(this.data).length;
                }
                key(e) {
                    let t = Object.keys(this.data);
                    return e >= 0 && e < t.length ? t[e] : null;
                }
            }
            function eo(e) {
                let t = '__test_storage__';
                try {
                    return (e.setItem(t, 'test'), e.removeItem(t), !0);
                } catch {
                    return !1;
                }
            }
            class el {
                fallbackOrder;
                constructor(e = ['local', 'session', 'memory']) {
                    this.fallbackOrder = e;
                }
                getStorage() {
                    for (let e of this.fallbackOrder)
                        if (
                            (function (e) {
                                try {
                                    switch (e) {
                                        case 'local':
                                            return eo(window.localStorage);
                                        case 'session':
                                            return eo(window.sessionStorage);
                                        case 'memory':
                                            return !0;
                                        default:
                                            throw Error(`Unsupported storage type: ${e}`);
                                    }
                                } catch {
                                    return !1;
                                }
                            })(e)
                        )
                            return this.createStorage(e);
                    return new ea();
                }
                createStorage(e) {
                    switch (e) {
                        case 'local':
                        default:
                            return window.localStorage;
                        case 'session':
                            return window.sessionStorage;
                        case 'memory':
                            return new ea();
                    }
                }
            }
            let ed = new el().getStorage(),
                eu = new el(['local', 'memory']).getStorage(),
                ec = new el(['session', 'memory']).getStorage();
            function eh(e) {
                return {
                    getItem(t) {
                        try {
                            return e.getItem(t);
                        } catch {
                            return null;
                        }
                    },
                    setItem(t, r) {
                        try {
                            e.setItem(t, r);
                        } catch {}
                    },
                    removeItem(t) {
                        try {
                            e.removeItem(t);
                        } catch {}
                    },
                    clear() {
                        try {
                            e.clear();
                        } catch {}
                    },
                    hasItem(t) {
                        try {
                            return null !== e.getItem(t);
                        } catch {
                            return !1;
                        }
                    },
                    get length() {
                        try {
                            return e.length;
                        } catch {
                            return 0;
                        }
                    },
                    key(t) {
                        try {
                            return e.key(t);
                        } catch {
                            return null;
                        }
                    },
                };
            }
            let ef = eh(ed),
                ep = eh(eu);
            function eg(e, t = !1) {
                if (!e) return !1;
                let r = t ? Function.prototype.toString.call(e) : e.toString ? e.toString() : '';
                return /\[native code\]/.test(r) || /\/\* source code not available \*\//.test(r);
            }
            eh(ec);
            let em = !eg(Math.random) || Math.random() === Math.random(),
                ey = (E() * C()) % 0x7fffffff,
                ev = em
                    ? function () {
                          return ((ey = (16807 * ey) % 0x7fffffff) - 1) / 0x7ffffffe;
                      }
                    : function () {
                          return Math.random();
                      },
                eS = 'qwertyuiopasdfghjklzxcvbnm0123456789',
                ew =
                    ef.getItem(es) ??
                    (function () {
                        let e = [];
                        for (let t = 0; t < 10; t++) e.push(eS[Math.floor(ev() * eS.length)]);
                        return e.join('');
                    })();
            function eb() {
                return (0, u.Wj)(E());
            }
            ef.setItem(es, ew);
            class eT {
                lastDateNow;
                lastPerformanceNow;
                total = (0, u.Wj)(0);
                interval;
                getTime;
                constructor(e = C) {
                    ((this.getTime = e), (this.lastDateNow = eb()), (this.lastPerformanceNow = e()), (this.interval = setInterval(this.now, 1e3)));
                }
                now = () => {
                    let e = eb(),
                        t = this.getTime(),
                        r = (0, u.gL)(t, this.lastPerformanceNow),
                        i = (0, u.gL)(e, this.lastDateNow),
                        n = (r) => ((this.lastDateNow = e), (this.lastPerformanceNow = t), (this.total = (0, u.WQ)(this.total, r)), this.total);
                    return n(i <= 0 ? r : i);
                };
                stop() {
                    clearInterval(this.interval);
                }
            }
            async function eE(e, t) {
                try {
                    if (
                        (void 0 === i &&
                            (i =
                                'function' == typeof TextEncoder && 'function' == typeof CompressionStream
                                    ? { encoder: new TextEncoder(), streamConstructor: CompressionStream }
                                    : null),
                        null === i)
                    )
                        return null;
                    let r = new Uint8Array(i.encoder.encode(e)),
                        n = new i.streamConstructor(t),
                        s = n.writable.getWriter(),
                        a = Promise.resolve(s.write(r)).then(() => s.close()),
                        o = eI(n.readable),
                        [, l] = await Promise.all([a, o]),
                        d = l.reduce((e, t) => e + t.byteLength, 0),
                        u = new Uint8Array(d),
                        c = 0;
                    for (let e of l) (u.set(e, c), (c += e.byteLength));
                    return { buffer: u, type: t };
                } catch {
                    return ((i = null), null);
                }
            }
            async function eI(e) {
                let t = e.getReader(),
                    r = [],
                    i = await t.read();
                for (; !i.done;) (r.push(i.value), (i = await t.read()));
                return r;
            }
            let ex = [].find,
                eP = eg(ex)
                    ? (e, t) => ex.call(e, t)
                    : (e, t) => {
                          for (let r = 0; r < e.length; r++) {
                              let i = e[r];
                              if (t(i, r, e)) return i;
                          }
                      },
                eO = (function (e, t) {
                    let r = e[t];
                    if (!eg(r)) {
                        let i = r;
                        try {
                            delete e[t];
                            let n = e[t];
                            ('function' == typeof n && (r = n), (e[t] = i));
                        } catch (e) {}
                    }
                    return r;
                })(Array, 'isArray'),
                ek = eO ? (e) => eO.call(Array, e) : (e) => 'Array' === b(e),
                eC = '[object Window]';
            function eM(e) {
                if (('string' == typeof e && (e = { message: e }), ('object' != typeof e || null === e) && (e = {}), 'function' == typeof e.toJSON))
                    try {
                        return { __stringifyError: e.toJSON() };
                    } catch {}
                let { name: t, message: r, stack: i } = e;
                return { __stringifyError: { name: t, message: r, stack: i } };
            }
            function eL(e, t, r, i) {
                let n = eA(e[t], r + '/' + t, i);
                return void 0 === n ? 'null' : n;
            }
            function ej(e) {
                return JSON.stringify(e);
            }
            function eA(e, t, r) {
                switch (typeof e) {
                    case 'boolean':
                        return e ? 'true' : 'false';
                    case 'string':
                        return ej(e);
                    case 'undefined':
                        break;
                    case 'bigint':
                        return ej(e.toString());
                    case 'function':
                        let i = 'string' == typeof e.name && e.name.length > 0 ? ' ' + e.name : '';
                        return ej(`[Function${i}]`);
                    case 'symbol':
                        return ej('[Symbol]');
                    case 'number':
                        return isNaN(e) || !isFinite(e) ? 'null' : String(e);
                    case 'object':
                        if (null === e) return 'null';
                        if (Object.prototype.toString.call(e) === eC) return ej(eC);
                        if ('string' == typeof e.tagName) return ej(`[DOMNode ${e.tagName}]`);
                        if ('undefined' != typeof ArrayBuffer && 'function' == typeof ArrayBuffer.isView && ArrayBuffer.isView(e)) {
                            let { name: t } = e.constructor;
                            return ej(`[${t || 'TypedArray'}(${e.byteLength || 0})]`);
                        }
                        let n = r.get(e);
                        if (void 0 !== n) return ej(`[Circular ${n}]`);
                        return (
                            r.set(e, t),
                            ek(e)
                                ? (function (e, t, r) {
                                      if (0 === e.length) return '[]';
                                      let i = '[' + eL(e, 0, t, r);
                                      for (let n = 1; n < e.length; n++) i += ',' + eL(e, n, t, r);
                                      return i + ']';
                                  })(e, t, r)
                                : (function (e, t, r) {
                                      if ('function' == typeof e.toJSON) {
                                          let i;
                                          try {
                                              i = e.toJSON();
                                          } catch (e) {
                                              i = eM(e);
                                          }
                                          return eA(i, t + '/toJSON', r);
                                      }
                                      if (e instanceof Error) {
                                          let { name: i, message: n, stack: s } = e;
                                          return eA({ name: i, message: n, stack: s }, t, r);
                                      }
                                      let i = '{',
                                          n = !0;
                                      for (let s in e) {
                                          let a;
                                          if (!Object.prototype.hasOwnProperty.call(e, s)) continue;
                                          try {
                                              a = e[s];
                                          } catch (e) {
                                              a = eM(e);
                                          }
                                          let o = eA(a, t + '/' + s, r);
                                          void 0 !== o && (n ? (n = !1) : (i += ','), (i += ej(s) + ':' + o));
                                      }
                                      return i + '}';
                                  })(e, t, r)
                        );
                }
            }
            let e_ = ['NotAllowedError', 'SecurityError'];
            function eN(e) {
                return 'number' == typeof e && isFinite(e) && e >= 0 ? e : void 0;
            }
            class eB {
                navigatorObject;
                performanceObject;
                batteryManager;
                constructor(e = navigator, t = 'undefined' == typeof performance ? void 0 : performance) {
                    ((this.navigatorObject = e), (this.performanceObject = t), this.initBatteryManager());
                }
                initBatteryManager() {
                    try {
                        let e = this.navigatorObject.getBattery;
                        'function' == typeof e &&
                            e.call(this.navigatorObject).then(
                                (e) => {
                                    this.batteryManager = e;
                                },
                                (e) => this.handleBatteryError(e),
                            );
                    } catch (e) {
                        this.handleBatteryError(e);
                    }
                }
                handleBatteryError(e) {
                    !(function (e) {
                        if ('object' != typeof e || null === e || !('name' in e)) return !1;
                        let { name: t } = e;
                        return 'string' == typeof t && e_.includes(t);
                    })(e) && U(e);
                }
                getState() {
                    let e = {},
                        t = eN(this.performanceObject?.memory?.usedJSHeapSize),
                        r = eN(this.navigatorObject.deviceMemory),
                        i = eN(this.batteryManager?.level);
                    return (
                        void 0 !== t && (e.usedJavaHeap = t),
                        void 0 !== r && r > 0 && (e.totalRAM = Math.round(0x40000000 * r)),
                        void 0 !== i && i <= 1 && (e.batteryLevel = i),
                        'boolean' == typeof this.batteryManager?.charging && (e.isCharging = this.batteryManager.charging),
                        0 === Object.keys(e).length ? void 0 : e
                    );
                }
            }
            let eD = ['CreatePlayer', 'SetSource', 'Start', 'Stalled', 'StalledEnd', 'End'],
                eW = { logVersion: '1.4.1' };
            class eF {
                static getVpuid() {
                    return ew;
                }
                watchedTimeTracker;
                fatalTracker;
                playbackTracker;
                playerAliveController;
                stalledController;
                deviceStateCollector;
                staticParams = {};
                playerInfo;
                useOfDeprecatedMethodIsLogged = !1;
                timer;
                timerStartTime = Date.now();
                sendLog;
                onEventLog;
                compressionEnabled;
                compressionSuspended = !1;
                pendingLogs = new Set();
                getState;
                destroyed = !1;
                wasInitBufferingLogged = !1;
                externalStalledDuration = (0, u.Wj)(0);
                initialStalledDuration = (0, u.Wj)(0);
                wasInitBufferingHandled = !1;
                initBufferingDeferred = !1;
                initialStalledTimestamp;
                initialStalledTimestampStop;
                eventIndex = 0;
                reportNumber = 0;
                sourceIndexes = { current: 0, last: 0 };
                loopEnabled = !1;
                loopIndex = 0;
                constructor({ sendLog: e, playerInfo: t, getState: r, disableCompression: i, onEventLog: n }) {
                    ((this.playerInfo = t),
                        (this.sendLog = e),
                        (this.onEventLog = n),
                        (this.compressionEnabled =
                            !i &&
                            !(function () {
                                let e = ep.getItem('disable-telemetry-compression');
                                return 'true' === e || '1' === e;
                            })()),
                        (this.getState = r),
                        (this.deviceStateCollector = new eB()),
                        (this.loopEnabled = this.getState()?.loop ?? !1),
                        (this.playbackTracker = new h({ onEvent: (e) => this.logEvent({ name: e }) })),
                        (this.stalledController = new G({ getState: this.getState, logEvent: (e) => this.logEvent(e) })),
                        (this.watchedTimeTracker = new en(
                            r,
                            (e) => this.playbackTracker.onWatchedTimeChange(e),
                            () => this.onLoop(),
                        )),
                        (this.playerAliveController = new N({
                            getState: r,
                            onFlushStates: (e) => this.logEvent({ name: 'PlayerAlive', data: { states: e } }),
                            getTimestamp: () => this.getLogTimestamp(),
                            stalledController: this.stalledController,
                            getWatchedTime: () => this.watchedTimeTracker.getWatchedTime(),
                        })),
                        (this.fatalTracker = new f()),
                        this.initOnVisibilityChangeHandling(),
                        (this.timer = new eT()));
                }
                getLogTimestamp() {
                    return Math.round(this.timerStartTime + this.timer.now());
                }
                initOnVisibilityChangeHandling() {
                    let e = () => {
                            let e = this.compressionSuspended;
                            this.compressionSuspended = !0;
                            try {
                                (this.flushPendingLogs(), this.playerAliveController.flushStates());
                            } finally {
                                this.compressionSuspended = e;
                            }
                        },
                        t = (function (e, t) {
                            let r = (function (e) {
                                let t = Q(e);
                                if (t) return t.replace(/hidden/i, 'visibilitychange');
                            })(e);
                            if (!r) return _;
                            let i = () => {
                                t($(e));
                            };
                            return (e.addEventListener(r, i), () => e.removeEventListener(r, i));
                        })(document, (t) => {
                            t || e();
                        });
                    (window.addEventListener('pagehide', e),
                        this.playerAliveController.addDestroyHandler(() => {
                            (t(), window.removeEventListener('pagehide', e));
                        }));
                }
                setStaticParams(e, t) {
                    t ? (this.staticParams = { ...e }) : (this.staticParams = { ...this.staticParams, ...e });
                }
                updateWatchedTime() {
                    (this.useOfDeprecatedMethodIsLogged ||
                        (this.logEvent({ name: 'DeprecatedTelemetryMethodUsed', data: { method: 'updateWatchedTime' } }), (this.useOfDeprecatedMethodIsLogged = !0)),
                        U(Error('Deprecated method used. Method is Telemetry#updateWatchedTime(). Just remove. Telemetry calculates watchedTime itself now.')));
                }
                setPlayingState(e) {
                    (this.playbackTracker.onPlayingStateChange(e),
                        e !== s.PLAY && this.watchedTimeTracker.update(e),
                        this.handleInitialBuffering(),
                        e === s.BUFFERING ? this.setBuffering(!0) : this.setBuffering(!1));
                }
                logEvent(e, t) {
                    if (this.destroyed) return;
                    let r = this.getFullEventLog(e, t),
                        i = this.getUrlParams(r.eventType, r.eventName, e.labels);
                    (this.onEventLog?.(r), this.sendData(r, i));
                }
                logError({ error: e, labels: t, extraRootFields: r }, i) {
                    if (this.destroyed) return;
                    e.isFatal = this.fatalTracker.checkIsFatal(e.isFatal, this.staticParams.streamUrl);
                    let n = this.getFullErrorLog({ error: e, labels: t, extraRootFields: r, sourceIndex: i }),
                        s = this.getUrlParams(n.eventType, n.eventName, t);
                    this.sendData(n, s);
                }
                getUrlParams(e, t, r) {
                    return { ...r, [this.playerInfo.service]: this.playerInfo.version, [e]: String(t) };
                }
                getFullEventLog(e, t) {
                    let r = this.getState(),
                        i = { ...this.staticParams.labels, ...e.labels, videoType: r?.videoType },
                        n = z.includes(e.name) ? { ...e.data, ...this.getDataToSend(r) } : e.data,
                        s = {
                            ...eW,
                            ...this.staticParams,
                            ...e.extraRootFields,
                            ...this.playerInfo,
                            vpuid: ew,
                            eventType: 'event',
                            eventName: e.name,
                            timestamp: this.getLogTimestamp(),
                            documentIsVisible: $(document),
                            eventIndex: this.eventIndex,
                            data: n,
                            labels: i,
                            sourceIndex: t ?? this.sourceIndexes.current,
                        };
                    return eD.includes(e.name) ? this.addDeviceState(s) : s;
                }
                addDeviceState(e) {
                    let t = this.deviceStateCollector.getState();
                    return t ? { ...e, device: { ...e.device, state: t } } : e;
                }
                getFullErrorLog({ error: e, labels: t, extraRootFields: r, sourceIndex: i }) {
                    let n = { ...this.staticParams.labels, ...t };
                    return (
                        (e.details =
                            H(() =>
                                'string' == typeof e.details
                                    ? e.details
                                    : (function (e) {
                                          try {
                                              return eA(
                                                  e,
                                                  '~',
                                                  (function () {
                                                      let e = 'undefined' != typeof WeakMap ? new WeakMap() : void 0,
                                                          t = [];
                                                      return {
                                                          set: (r, i) => {
                                                              if (void 0 === e) return void t.push({ path: i, value: r });
                                                              try {
                                                                  e.set(r, i);
                                                              } catch (e) {
                                                                  t.push({ path: i, value: r });
                                                              }
                                                          },
                                                          get: (r) => {
                                                              let i = eP(t, (e) => e.value === r);
                                                              return void 0 !== e && void 0 === i ? e.get(r) : i ? i.path : void 0;
                                                          },
                                                      };
                                                  })(),
                                              );
                                          } catch (e) {
                                              return JSON.stringify(eM(e));
                                          }
                                      })(e.details),
                            ) || e.details),
                        this.addDeviceState({
                            ...eW,
                            ...this.playerInfo,
                            ...this.staticParams,
                            ...r,
                            vpuid: ew,
                            eventType: e.isFatal ? 'fatal' : 'error',
                            eventName: String(e.code),
                            timestamp: this.getLogTimestamp(),
                            documentIsVisible: $(document),
                            eventIndex: this.eventIndex,
                            data: e,
                            labels: n,
                            sourceIndex: i ?? this.sourceIndexes.current,
                        })
                    );
                }
                getDataToSend(e) {
                    if (!e) return {};
                    let { duration: t, currentTime: r, utcStartTime: i, isFullscreen: n, volume: s, muted: a } = e;
                    return {
                        watchedSec: this.watchedTimeTracker.getWatchedTime(),
                        duration: isNaN(t) ? void 0 : t,
                        time: r,
                        utcTime: void 0 === i ? void 0 : i + r,
                        isFullscreen: n,
                        isMuted: a || 0 === s,
                    };
                }
                sendData(e, t) {
                    if (void 0 === e) return;
                    let r = JSON.stringify(e);
                    if (this.compressionEnabled && !this.compressionSuspended) {
                        let e = { json: r, urlParams: t };
                        (this.pendingLogs.add(e),
                            eE(r, 'gzip').then((t) => {
                                this.sendPendingLog(e, t);
                            }));
                    } else H(() => this.sendLog(r, t), U);
                    this.eventIndex++;
                }
                sendPendingLog(e, t) {
                    if (!this.pendingLogs.delete(e)) return;
                    let { json: r, urlParams: i } = e;
                    H(() => this.sendLog(t ? t.buffer : r, t ? { ...i, enc: t.type } : i), U);
                }
                flushPendingLogs() {
                    this.pendingLogs.forEach((e) => this.sendPendingLog(e, null));
                }
                checkStalledReason(e) {
                    return this.stalledController.getCurrentStalledReason() === e;
                }
                setBuffering(e, t) {
                    this.stalledController.setBuffering(e, t);
                }
                setExpectedBuffering({ reason: e, details: t }) {
                    switch ((this.checkInitBuffering(e), e)) {
                        case l.SetSource:
                            (this.setBuffering(!1), this.clearBufferingHistory());
                            break;
                        case l.Init:
                            break;
                        default:
                            this.checkStalledReason(e) || this.setBuffering(!1);
                    }
                    return this.stalledController.setExpectedStalled(q(e, t));
                }
                checkInitBuffering(e) {
                    this.wasInitBufferingLogged || e === l.Init || this.onInitBuffering();
                }
                setExternalStalledDuration(e) {
                    let t = this.getExpectedStalled();
                    t.reason === l.Init && e && ((t.details = { externalStalledDuration: (0, u.Qr)(e, 1e3) }), this.setExpectedBuffering(t));
                }
                startInitBufferingTimer() {
                    this.initialStalledTimestamp = (0, u.Wj)(C());
                }
                stopInitBufferingTimer() {
                    this.initialStalledTimestampStop = (0, u.Wj)(C());
                }
                deferInitBuffering() {
                    this.initBufferingDeferred = !0;
                }
                undeferInitBuffering() {
                    this.initBufferingDeferred = !1;
                }
                onInitBuffering(e) {
                    if (this.wasInitBufferingLogged) return;
                    let t = this.initialStalledTimestamp && !this.initialStalledTimestampStop,
                        r = this.initialStalledTimestamp && this.initialStalledTimestampStop;
                    ((this.initialStalledDuration = t
                        ? (0, u.gL)((0, u.Wj)(C()), this.initialStalledTimestamp)
                        : r
                          ? (0, u.gL)(this.initialStalledTimestampStop, this.initialStalledTimestamp)
                          : (0, u.Wj)(0)),
                        (this.externalStalledDuration = e ?? (0, u.Wj)(0)));
                    let { playingState: i } = this.getState() || {};
                    ('pause' !== i && this.handleInitialBuffering(),
                        (this.wasInitBufferingLogged = !0),
                        (this.initialStalledTimestamp = void 0),
                        (this.initialStalledTimestampStop = void 0));
                }
                handleInitialBuffering() {
                    this.wasInitBufferingHandled ||
                        this.initBufferingDeferred ||
                        (this.externalStalledDuration && this.setExternalStalledDuration(this.externalStalledDuration),
                        this.setBuffering(!0, this.initialStalledDuration),
                        (this.wasInitBufferingHandled = !0));
                }
                destroy(e) {
                    ((this.compressionSuspended = !0),
                        this.flushPendingLogs(),
                        this.stalledController.destroy(),
                        this.playerAliveController.destroy(),
                        this.watchedTimeTracker.destroy(),
                        this.logEvent({ name: 'DestroyPlayer', data: { reason: e?.reason } }),
                        this.timer.stop(),
                        (this.destroyed = !0));
                }
                getExpectedStalled() {
                    return this.stalledController.getExpectedStalled();
                }
                getWasInitBufferingHandled() {
                    return this.wasInitBufferingHandled;
                }
                clearBufferingHistory() {
                    return this.stalledController.clearStalledHistory();
                }
                setPreloadDetails() {
                    (this.useOfDeprecatedMethodIsLogged ||
                        (this.logEvent({ name: 'DeprecatedTelemetryMethodUsed', data: { method: 'setPreloadDetails' } }), (this.useOfDeprecatedMethodIsLogged = !0)),
                        U(Error('Deprecated method used. Method is Telemetry#setPreloadDetails(). Just remove it.')));
                }
                writePlayerAliveStateManually() {
                    return this.playerAliveController.writeStateManually();
                }
                flushStates() {
                    return this.playerAliveController.flushStates();
                }
                onCreatePlayer(e, t) {
                    this.logEvent({ name: 'CreatePlayer', data: e, extraRootFields: t });
                }
                onBeforePreload() {
                    return ++this.sourceIndexes.last;
                }
                getSourceIndex() {
                    return this.sourceIndexes.current;
                }
                onBeforeSetSource() {
                    return ++this.sourceIndexes.last;
                }
                onSetSource(e, t, r) {
                    if (
                        (this.flushStates(),
                        e && t && this.setExpectedBuffering({ reason: l.SetSource, details: t }),
                        (this.sourceIndexes.current = this.sourceIndexes.last > this.sourceIndexes.current ? this.sourceIndexes.last : ++this.sourceIndexes.last),
                        (this.loopIndex = 0),
                        this.watchedTimeTracker.reset(),
                        r && this.setStaticParams(r),
                        this.logEvent({ name: 'SetSource', data: e ?? void 0 }),
                        !e || !t)
                    )
                        return;
                    let i = this.getState()?.playingState;
                    i !== s.PAUSE && i !== s.END && this.setBuffering(!0);
                }
                sendReportLog(e, t, r = !0) {
                    let i = t ?? this.generateReportId();
                    return (this.logEvent({ name: 'ReportLog', data: { reportId: i, reported: r, reportData: e } }), i);
                }
                generateReportId() {
                    return `${this.playerInfo.vsid}x${this.reportNumber++}`;
                }
                onExpectedBuffering({ reason: e, details: t }) {
                    return (this.checkInitBuffering(e), this.stalledController.setExpectedStalled(q(e, t)));
                }
                onSeek(e) {
                    this.setExpectedBuffering({ reason: l.Seek, details: e });
                }
                onVideoTrackChange(e) {
                    this.setExpectedBuffering({ reason: l.VideoTrackChange, details: e });
                }
                onAudioTrackChange(e) {
                    this.setExpectedBuffering({ reason: l.AudioTrackChange, details: e });
                }
                onRecover(e) {
                    this.setExpectedBuffering({ reason: l.Recover, details: e });
                }
                onMediaError(e) {
                    this.setExpectedBuffering({ reason: l.MediaError, details: e });
                }
                onNetworkStatusChange(e) {
                    this.setExpectedBuffering({ reason: l.Offline, details: e });
                }
                onRepresentationsChange(e) {
                    this.setExpectedBuffering({ reason: l.RepresentationsChange, details: e });
                }
                onLiveEdge(e) {
                    this.setExpectedBuffering({ reason: l.LiveEdge, details: e });
                }
                onAdStart(e) {
                    this.setExpectedBuffering({ reason: l.AdStart, details: e });
                }
                onAdBetween(e) {
                    this.setExpectedBuffering({ reason: l.AdBetween, details: e });
                }
                onAdEnd(e) {
                    this.setExpectedBuffering({ reason: l.AdEnd, details: e });
                }
                onLoop() {
                    this.loopEnabled && (this.logEvent({ name: 'Loop', data: { loopIndex: this.loopIndex } }), this.loopIndex++);
                }
                setLoop(e) {
                    (this.loopEnabled !== e && this.writePlayerAliveStateManually(), e || (this.loopIndex = 0), (this.loopEnabled = e));
                }
            }
        },
        94177: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    bindSnapshot: function () {
                        return a;
                    },
                    createAsyncLocalStorage: function () {
                        return s;
                    },
                    createSnapshot: function () {
                        return o;
                    },
                }));
            let r = Object.defineProperty(Error('Invariant: AsyncLocalStorage accessed in runtime where it is not available'), '__NEXT_ERROR_CODE', {
                value: 'E504',
                enumerable: !1,
                configurable: !0,
            });
            class i {
                disable() {
                    throw r;
                }
                getStore() {}
                run() {
                    throw r;
                }
                exit() {
                    throw r;
                }
                enterWith() {
                    throw r;
                }
                static bind(e) {
                    return e;
                }
            }
            let n = 'undefined' != typeof globalThis && globalThis.AsyncLocalStorage;
            function s() {
                return n ? new n() : new i();
            }
            function a(e) {
                return n ? n.bind(e) : i.bind(e);
            }
            function o() {
                return n
                    ? n.snapshot()
                    : function (e, ...t) {
                          return e(...t);
                      };
            }
        },
        96669: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorage', {
                    enumerable: !0,
                    get: function () {
                        return i.workAsyncStorageInstance;
                    },
                }));
            let i = r(20603);
        },
    },
]);

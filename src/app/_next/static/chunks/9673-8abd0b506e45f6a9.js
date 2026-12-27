(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9673],
    {
        1035: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { J: () => n }),
                (function (e) {
                    ((e.FINISH = 'finish'),
                        (e.SKIP = 'skip'),
                        (e.DISLIKE = 'dislike'),
                        (e.BACK_SKIP = 'back_skip'),
                        (e.OTHER_TRACK = 'other_track'),
                        (e.IN_PROGRESS = 'in_progress'));
                })(n || (n = {})));
        },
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
                n = ['onLoad', 'onReady', 'dangerouslySetInnerHTML', 'children', 'onError', 'strategy', 'stylesheets'];
            function i(e) {
                return ['async', 'defer', 'noModule'].includes(e);
            }
            function s(e, t) {
                for (let [s, a] of Object.entries(t)) {
                    if (!t.hasOwnProperty(s) || n.includes(s) || void 0 === a) continue;
                    let o = r[s] || s.toLowerCase();
                    ('SCRIPT' === e.tagName && i(o) ? (e[o] = !!a) : e.setAttribute(o, String(a)),
                        (!1 === a || ('SCRIPT' === e.tagName && i(o) && (!a || 'false' === a))) && (e.setAttribute(o, ''), e.removeAttribute(o)));
                }
            }
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        4182: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { r: () => n }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(n || (n = {})));
        },
        6801: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { M: () => n }),
                (function (e) {
                    // for PulseSync: BEGIN substituted-track enum extension
                    ((e.MODAL = 'modal'),
                        (e.FOREIGN_AGENT = 'foreignAgent'),
                        (e.INFORMATIONAL = 'informational'),
                        (e.AGE_18 = 'age18'),
                        (e.EXPLICIT = 'explicit'),
                        (e.DESCRIPTION_TEXT = 'descriptionText'),
                        (e.AGE_18_ICON = 'age18Icon'),
                        (e.EXPLICIT_ICON = 'explicitIcon'),
                        (e.EXCLAMATION_ICON = 'exclamationIcon'),
                        (e.SUBSTITUTED_ICON = 'substitutedIcon'));
                    // for PulseSync: END substituted-track enum extension
                })(n || (n = {})));
        },
        11008: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    default: function () {
                        return v;
                    },
                    handleClientScriptLoad: function () {
                        return p;
                    },
                    initScriptLoader: function () {
                        return m;
                    },
                }));
            let n = r(70405),
                i = r(28854),
                s = r(88800),
                a = n._(r(53405)),
                o = i._(r(53548)),
                l = r(20995),
                d = r(2151),
                u = r(23107),
                c = new Map(),
                h = new Set(),
                f = (e) => {
                    let {
                            src: t,
                            id: r,
                            onLoad: n = () => {},
                            onReady: i = null,
                            dangerouslySetInnerHTML: s,
                            children: o = '',
                            strategy: l = 'afterInteractive',
                            onError: u,
                            stylesheets: f,
                        } = e,
                        p = r || t;
                    if (p && h.has(p)) return;
                    if (c.has(t)) {
                        (h.add(p), c.get(t).then(n, u));
                        return;
                    }
                    let m = () => {
                            (i && i(), h.add(p));
                        },
                        g = document.createElement('script'),
                        v = new Promise((e, t) => {
                            (g.addEventListener('load', function (t) {
                                (e(), n && n.call(this, t), m());
                            }),
                                g.addEventListener('error', function (e) {
                                    t(e);
                                }));
                        }).catch(function (e) {
                            u && u(e);
                        });
                    (s
                        ? ((g.innerHTML = s.__html || ''), m())
                        : o
                          ? ((g.textContent = 'string' == typeof o ? o : Array.isArray(o) ? o.join('') : ''), m())
                          : t && ((g.src = t), c.set(t, v)),
                        (0, d.setAttributesFromProps)(g, e),
                        'worker' === l && g.setAttribute('type', 'text/partytown'),
                        g.setAttribute('data-nscript', l),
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
                        document.body.appendChild(g));
                };
            function p(e) {
                let { strategy: t = 'afterInteractive' } = e;
                'lazyOnload' === t
                    ? window.addEventListener('load', () => {
                          (0, u.requestIdleCallback)(() => f(e));
                      })
                    : f(e);
            }
            function m(e) {
                (e.forEach(p),
                    [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(
                        (e) => {
                            let t = e.id || e.getAttribute('src');
                            h.add(t);
                        },
                    ));
            }
            function g(e) {
                let { id: t, src: r = '', onLoad: n = () => {}, onReady: i = null, strategy: d = 'afterInteractive', onError: c, stylesheets: p, ...m } = e,
                    { updateScripts: g, scripts: v, getIsSsr: y, appDir: S, nonce: w } = (0, o.useContext)(l.HeadManagerContext);
                w = m.nonce || w;
                let b = (0, o.useRef)(!1);
                (0, o.useEffect)(() => {
                    let e = t || r;
                    b.current || (i && e && h.has(e) && i(), (b.current = !0));
                }, [i, t, r]);
                let I = (0, o.useRef)(!1);
                if (
                    ((0, o.useEffect)(() => {
                        if (!I.current) {
                            if ('afterInteractive' === d) f(e);
                            else
                                'lazyOnload' === d &&
                                    ('complete' === document.readyState
                                        ? (0, u.requestIdleCallback)(() => f(e))
                                        : window.addEventListener('load', () => {
                                              (0, u.requestIdleCallback)(() => f(e));
                                          }));
                            I.current = !0;
                        }
                    }, [e, d]),
                    ('beforeInteractive' === d || 'worker' === d) &&
                        (g
                            ? ((v[d] = (v[d] || []).concat([{ id: t, src: r, onLoad: n, onReady: i, onError: c, ...m, nonce: w }])), g(v))
                            : y && y()
                              ? h.add(t || r)
                              : y && !y() && f({ ...e, nonce: w })),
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
                                m.dangerouslySetInnerHTML && ((m.children = m.dangerouslySetInnerHTML.__html), delete m.dangerouslySetInnerHTML),
                                (0, s.jsx)('script', {
                                    nonce: w,
                                    dangerouslySetInnerHTML: { __html: '(self.__next_s=self.__next_s||[]).push(' + JSON.stringify([0, { ...m, id: t }]) + ')' },
                                })
                            );
                        else
                            return (
                                a.default.preload(
                                    r,
                                    m.integrity
                                        ? { as: 'script', integrity: m.integrity, nonce: w, crossOrigin: m.crossOrigin }
                                        : { as: 'script', nonce: w, crossOrigin: m.crossOrigin },
                                ),
                                (0, s.jsx)('script', {
                                    nonce: w,
                                    dangerouslySetInnerHTML: { __html: '(self.__next_s=self.__next_s||[]).push(' + JSON.stringify([r, { ...m, id: t }]) + ')' },
                                })
                            );
                    'afterInteractive' === d &&
                        r &&
                        a.default.preload(
                            r,
                            m.integrity
                                ? { as: 'script', integrity: m.integrity, nonce: w, crossOrigin: m.crossOrigin }
                                : { as: 'script', nonce: w, crossOrigin: m.crossOrigin },
                        );
                }
                return null;
            }
            Object.defineProperty(g, '__nextScript', { value: !0 });
            let v = g;
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        16133: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => c });
            var n = r(44114);
            let i = ['', '-webkit-', '-ms-', '-moz-', '-o-'],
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
                            let n = r[1];
                            return n || null;
                        })(r)
                )
                    return !1;
                let n = e.matchMedia(t);
                return (
                    (function (e) {
                        let t = typeof e;
                        return !!e && ('object' === t || 'function' === t);
                    })(n) && !!n.matches
                );
            }
            let l = i.map((e) => `(${e}any-pointer:coarse)`).join(','),
                d = i.map((e) => `(${e}touch-enabled)`).join(',');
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
                                                                        let t = n(e);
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
                                    i = e;
                                for (;;)
                                    try {
                                        if (!(i = i.ownerDocument.defaultView.frameElement)) return r;
                                        r.push(i);
                                    } catch (e) {
                                        return r;
                                    }
                            })(e.documentElement).map((e) => e.ownerDocument);
                            return (t.unshift(e), t.map((e) => ({ location: (0, u.K)(e.defaultView), referrer: e.referrer })));
                        })(e)
                            .reverse()
                            .forEach(({ location: e, referrer: n }) => {
                                ((t = t || e), (r = r || n));
                            }),
                    { location: t, referrer: r }
                );
            }
        },
        16399: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => i });
            var n = r(42668);
            let i = `https://api.music.qa.yandex.${n.B}`;
        },
        17533: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => c });
            var n = r(53548),
                i = r(97342),
                s = r(58779),
                a = r(21450),
                o = r(98504),
                l = r(64179),
                d = r(21646),
                u = r(61647);
            let c = (0, s.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(a.I),
                    { hash: t } = (0, l.g)(),
                    { screen: r, tab: s } = (0, d.j)();
                return (0, u.c)((n) => {
                    e &&
                        r &&
                        void 0 !== t &&
                        (0, i.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            skeletonId: r.skeletonId,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            ...(s ?? o.Ve),
                        });
                });
            });
        },
        20603: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorageInstance', {
                    enumerable: !0,
                    get: function () {
                        return n;
                    },
                }));
            let n = (0, r(94177).createAsyncLocalStorage)();
        },
        23107: (e, t) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                !(function (e, t) {
                    for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
                })(t, {
                    cancelIdleCallback: function () {
                        return n;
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
                n =
                    ('undefined' != typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window)) ||
                    function (e) {
                        return clearTimeout(e);
                    };
            ('function' == typeof t.default || ('object' == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, '__esModule', { value: !0 }), Object.assign(t.default, t), (e.exports = t.default));
        },
        24792: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => f, m: () => m });
            var n = r(12540),
                i = r(24767),
                s = r(53548),
                a = r(98742),
                o = r(88800),
                l = r(87819),
                d = r(85364),
                u = r(12485),
                c = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                h = (e) => {
                    let { className: t, children: r, arrow: a, rootNode: d, forwardRef: u, text: h, ...f } = e;
                    return (0, o.jsx)(l.XF, {
                        root: d,
                        children: (0, o.jsxs)('div', {
                            className: (0, n.t)(c.root, t),
                            ref: u,
                            ...f,
                            children: [
                                (0, s.isValidElement)(a) && a,
                                (0, o.jsx)(i.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: c.text, children: null != r ? r : h }),
                            ],
                        }),
                    });
                },
                f = (0, s.forwardRef)((e, t) => (0, o.jsx)(h, { forwardRef: t, ...e })),
                p = { delay: { open: 200, close: 0 } },
                m = (e) => {
                    let { enableAriaDescribedby: t = !1, text: r, children: n, referenceRef: i, ...c } = e,
                        [h, m] = Array.isArray(n) ? n : [n],
                        g = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: r = 'top',
                                    open: n,
                                    onOpenChange: i,
                                    isHoverEnabled: a = !0,
                                    isFocusEnabled: c = !0,
                                    offsetOptions: h,
                                    flipOptions: f = {},
                                    shiftOptions: m = {},
                                    hoverSettings: g = p,
                                    enabled: v = !0,
                                    arrowProps: y,
                                } = e,
                                [S, w] = (0, s.useState)(t),
                                b = (0, s.useRef)(null),
                                I = null != n ? n : S,
                                T = null != i ? i : w,
                                E = (0, l.we)({
                                    placement: r,
                                    open: I,
                                    onOpenChange: T,
                                    whileElementsMounted: d.ll,
                                    middleware: [(0, u.cY)(h), (0, u.UU)({ crossAxis: r.includes('-'), ...f }), (0, u.BN)(m), (0, u.UE)({ element: b }), (0, u.jD)()],
                                }),
                                A = E.context,
                                x = (0, l.Mk)(A, { move: !1, enabled: a && v, ...g }),
                                P = (0, l.iQ)(A, { enabled: c && v }),
                                C = (0, l.s9)(A),
                                O = (0, l.It)(A, { role: 'tooltip' }),
                                k = (0, l.bv)([x, P, C, O]),
                                _ = (0, s.useMemo)(() => {
                                    if (y) return (0, o.jsx)(l.ie, { ref: b, context: E.context, ...y });
                                }, [y, E.context]);
                            return (0, s.useMemo)(() => {
                                var e;
                                return { open: I, setOpen: T, arrow: _, referenceHidden: null == (e = E.middlewareData.hide) ? void 0 : e.referenceHidden, ...k, ...E };
                            }, [I, T, _, k, E]);
                        })(c),
                        v = (0, s.useId)(),
                        y = (0, s.useId)(),
                        S = (0, s.useId)(),
                        w = (0, l.SV)([g.refs.setReference, i]);
                    return (0, o.jsxs)(o.Fragment, {
                        children: [
                            (0, s.cloneElement)(h, { ref: w, ...(t ? { 'aria-describedby': v } : {}), ...g.getReferenceProps(), ...(0, a.OZ)(c), key: y }),
                            g.context.open
                                ? (0, s.cloneElement)(null != m ? m : (0, o.jsx)(f, {}), {
                                      ref: g.refs.setFloating,
                                      style: { ...g.floatingStyles, visibility: g.referenceHidden ? 'hidden' : 'visible' },
                                      text: r,
                                      arrow: g.arrow,
                                      ...(t ? { id: v } : {}),
                                      ...g.getFloatingProps(),
                                      key: S,
                                  })
                                : null,
                        ],
                    });
                };
        },
        24885: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => u });
            var n = r(86407),
                i = r(51338),
                s = r(84434),
                a = r(88710),
                o = i.A ? i.A.isConcatSpreadable : void 0;
            let l = function (e) {
                    return (0, a.A)(e) || (0, s.A)(e) || !!(o && e && e[o]);
                },
                d = function e(t, r, i, s, a) {
                    var o = -1,
                        d = t.length;
                    for (i || (i = l), a || (a = []); ++o < d;) {
                        var u = t[o];
                        r > 0 && i(u) ? (r > 1 ? e(u, r - 1, i, s, a) : (0, n.A)(a, u)) : s || (a[a.length] = u);
                    }
                    return a;
                },
                u = function (e) {
                    return (null == e ? 0 : e.length) ? d(e, 1) : [];
                };
        },
        32360: (e, t, r) => {
            'use strict';
            r.d(t, { y: () => i });
            var n = r(80629);
            let i = [n.S.AUDIOBOOK, n.S.FAIRY_TALE, n.S.PODCAST, n.S.PRACTICE, n.S.COMMENT];
        },
        37397: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => f });
            var n = r(98920),
                i = r(13873),
                s = r(95392),
                a = r(18994),
                o = r(7188),
                l = r(12734),
                d = r(93609),
                u = r(63780),
                c =
                    l.A && 1 / (0, u.A)(new l.A([, -0]))[1] == 1 / 0
                        ? function (e) {
                              return new l.A(e);
                          }
                        : d.A;
            let h = function (e, t, r) {
                    var n = -1,
                        l = s.A,
                        d = e.length,
                        h = !0,
                        f = [],
                        p = f;
                    if (r) ((h = !1), (l = a.A));
                    else if (d >= 200) {
                        var m = t ? null : c(e);
                        if (m) return (0, u.A)(m);
                        ((h = !1), (l = o.A), (p = new i.A()));
                    } else p = t ? [] : f;
                    e: for (; ++n < d;) {
                        var g = e[n],
                            v = t ? t(g) : g;
                        if (((g = r || 0 !== g ? g : 0), h && v == v)) {
                            for (var y = p.length; y--;) if (p[y] === v) continue e;
                            (t && p.push(v), f.push(g));
                        } else l(p, v, r) || (p !== f && p.push(v), f.push(g));
                    }
                    return f;
                },
                f = function (e, t) {
                    return e && e.length ? h(e, (0, n.A)(t, 2)) : [];
                };
        },
        37531: (e, t, r) => {
            'use strict';
            function n(e) {
                let { reason: t, children: r } = e;
                return r;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'BailoutToCSR', {
                    enumerable: !0,
                    get: function () {
                        return n;
                    },
                }),
                r(36271));
        },
        37848: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => f });
            var n = r(88800),
                i = r(53548),
                s = r(68573),
                a = r(58779),
                o = r(51360),
                l = r(80822),
                d = r(97342),
                u = r(64179);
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
                                n = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                r();
                                            } finally {
                                                ((t = !1), e.length > 0 && n());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (r(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), n());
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
                        [f, p] = (0, i.useState)(() => {
                            let e = new h(a.createScreenSession().screenViewUuid, a);
                            return { client: a, input: r, isReady: c, scope: c ? a.createScreenScope(r, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: r, to: n }) => {
                            let { hash: s } = (0, u.g)(),
                                a = (0, i.useRef)(void 0);
                            (0, i.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === a.current) {
                                    let { href: e, search: t } = window.location;
                                    a.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let i = a.current;
                                i &&
                                    r &&
                                    s &&
                                    ((a.current = null),
                                    (0, d.ID)(e, {
                                        pageId: l.AppScreen.Link,
                                        from: l.AppScreen.Link,
                                        to: n,
                                        hash: s,
                                        deepLink: i,
                                        entityType: l.EntityTypes.Deeplink,
                                        entityId: l.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, r, n]);
                        })({ client: a, enabled: t, isScreenReady: c, to: r.pageId }),
                        f.client !== a || f.input.pageId !== r.pageId || f.input.skeletonId !== r.skeletonId)
                    ) {
                        let t = new h(a.createScreenSession().screenViewUuid, a),
                            i = { client: a, input: r, isReady: c, scope: c ? a.createScreenScope(r, t) : null, session: t };
                        return (p(i), (0, n.jsx)(s.k, { value: i, children: e }));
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
                        return (p(t), (0, n.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, n.jsx)(s.k, { value: f, children: e });
                },
            );
        },
        41747: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { O: () => n }),
                (function (e) {
                    ((e.RADIO_STARTED = 'radioStarted'),
                        (e.TRACK_STARTED = 'trackStarted'),
                        (e.TRACK_FINISHED = 'trackFinished'),
                        (e.SKIP = 'skip'),
                        (e.SKIP_FAILED = 'skipFailed'),
                        (e.LIKE = 'like'),
                        (e.DISLIKE = 'dislike'),
                        (e.AD = 'ad'),
                        (e.JINGLE = 'jingle'),
                        (e.UNLIKE = 'unlike'),
                        (e.UNDISLIKE = 'undislike'),
                        (e.COMBINED_QUEUE_STARTED = 'combinedQueueStarted'),
                        (e.PLAYABLE_ITEM_STARTED = 'playableItemStarted'),
                        (e.PLAYABLE_ITEM_FINISHED = 'playableItemFinished'),
                        (e.PLAYABLE_ITEM_SKIP = 'playableItemSkip'),
                        (e.PLAYABLE_ITEM_LIKE = 'playableItemLike'),
                        (e.PLAYABLE_ITEM_DISLIKE = 'playableItemDislike'),
                        (e.PLAYABLE_ITEM_UNLIKE = 'playableItemUnlike'),
                        (e.PLAYABLE_ITEM_UNDISLIKE = 'playableItemUndislike'));
                })(n || (n = {})));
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
                var n = e.indexOf('Edge/');
                return n > 0 && parseInt(e.substring(n + 5, e.indexOf('.', n)), 10);
            };
        },
        45028: (e, t, r) => {
            'use strict';
            function n(e) {
                return e;
            }
            function i(e) {
                return Math.max(e, 0);
            }
            function s(e) {
                return i(e);
            }
            function a(e) {
                return i(Math.floor(e));
            }
            r.d(t, { WQ: () => c, Qr: () => p, lw: () => f, gL: () => h, bY: () => d, Wj: () => u, Lp: () => l, fP: () => o, PY: () => s, Pn: () => a });
            let o = n,
                l = n,
                d = n,
                u = n,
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
        45330: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { O: () => n }),
                (function (e) {
                    ((e.CROSSFADE = 'crossfade'), (e.MIX = 'mix'), (e.NONE = 'none'));
                })(n || (n = {})));
        },
        49513: (e, t, r) => {
            'use strict';
            r.d(t, { U: () => i });
            var n = r(87928);
            let i = { [n.N.AACMP4]: 'mp4a.40.2', [n.N.HEAACMP4]: 'mp4a.40.5', [n.N.FLACMP4]: 'flac' };
        },
        50749: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { P: () => n }),
                (function (e) {
                    ((e.NONE = 'none'), (e.AD = 'ad'), (e.JINGLE = 'jingle'));
                })(n || (n = {})));
        },
        55555: (e, t, r) => {
            'use strict';
            r.d(t, { default: () => i.a });
            var n = r(11008),
                i = r.n(n);
        },
        55563: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => o });
            var n = r(44073);
            let i = function (e, t, r) {
                    for (var i = -1, s = e.length; ++i < s;) {
                        var a = e[i],
                            o = t(a);
                        if (null != o && (void 0 === l ? o == o && !(0, n.A)(o) : r(o, l)))
                            var l = o,
                                d = a;
                    }
                    return d;
                },
                s = function (e, t) {
                    return e > t;
                };
            var a = r(98920);
            let o = function (e, t) {
                return e && e.length ? i(e, (0, a.A)(t, 2), s) : void 0;
            };
        },
        56128: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { m: () => n }),
                (function (e) {
                    ((e.NONE = 'none'), (e.AD = 'ad'), (e.JINGLE = 'jingle'));
                })(n || (n = {})));
        },
        64702: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => o });
            var n,
                i = r(94729),
                s = r(14351),
                a = r(83169);
            let o =
                ((n = function (e, t) {
                    return e && (0, i.A)(e, t, s.A);
                }),
                function (e, t) {
                    if (null == e) return e;
                    if (!(0, a.A)(e)) return n(e, t);
                    for (var r = e.length, i = -1, s = Object(e); ++i < r && !1 !== t(s[i], i, s););
                    return e;
                });
        },
        65878: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => d });
            var n = r(52611),
                i = r(98920),
                s = r(64702),
                a = r(83169);
            let o = function (e, t) {
                var r = -1,
                    n = (0, a.A)(e) ? Array(e.length) : [];
                return (
                    (0, s.A)(e, function (e, i, s) {
                        n[++r] = t(e, i, s);
                    }),
                    n
                );
            };
            var l = r(88710);
            let d = function (e, t) {
                return ((0, l.A)(e) ? n.A : o)(e, (0, i.A)(t, 3));
            };
        },
        65954: (e, t, r) => {
            'use strict';
            r.d(t, { c: () => s });
            var n = r(9666),
                i = r(91426);
            class s extends n.X {
                httpClient;
                config;
                constructor(e, t) {
                    (super(e, t), (this.httpClient = e), (this.config = t));
                }
                async progressSync(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/sync',
                            this.createHttpOptions({
                                timeoutKey: 'progressSync',
                                params: e,
                                json: { lastSyncTimestamp: e.lastSyncTimestamp, trackStreams: e.trackStreams },
                                signal: t?.signal,
                                cacheControl: t?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async markAlbumFinished(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-album-finished',
                            this.createHttpOptions({
                                timeoutKey: 'markAlbumFinished',
                                params: e,
                                searchParams: (0, i.P)({ albumId: e.albumId }),
                                signal: t?.signal,
                                cacheControl: t?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async markAlbumUnfinished(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-album-unfinished',
                            this.createHttpOptions({
                                timeoutKey: 'markAlbumUnfinished',
                                params: e,
                                searchParams: (0, i.P)({ albumId: e.albumId }),
                                signal: t?.signal,
                                cacheControl: t?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async markFinished(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-finished',
                            this.createHttpOptions({
                                timeoutKey: 'markFinished',
                                params: e,
                                searchParams: (0, i.P)({ trackId: e.trackId }),
                                signal: t?.signal,
                                cacheControl: t?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async markUnfinished(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-unfinished',
                            this.createHttpOptions({
                                timeoutKey: 'markUnfinished',
                                params: e,
                                searchParams: (0, i.P)({ trackId: e.trackId }),
                                signal: t?.signal,
                                cacheControl: t?.cacheControl,
                            }),
                        )
                    ).json();
                }
                async progressSaveCurrent(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/save-current',
                            this.createHttpOptions({
                                timeoutKey: 'progressSaveCurrent',
                                params: e,
                                searchParams: (0, i.P)({
                                    trackId: e.trackId,
                                    positionSec: e.positionSec,
                                    trackLengthSec: e.trackLengthSec,
                                    finished: e.finished,
                                    timestamp: e.timestamp,
                                }),
                                signal: t?.signal,
                                cacheControl: t?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        66219: (e) => {
            'use strict';
            e.exports = function e(t, r) {
                if (t === r) return !0;
                if (t && r && 'object' == typeof t && 'object' == typeof r) {
                    if (t.constructor !== r.constructor) return !1;
                    if (Array.isArray(t)) {
                        if ((n = t.length) != r.length) return !1;
                        for (i = n; 0 != i--;) if (!e(t[i], r[i])) return !1;
                        return !0;
                    }
                    if (t.constructor === RegExp) return t.source === r.source && t.flags === r.flags;
                    if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === r.valueOf();
                    if (t.toString !== Object.prototype.toString) return t.toString() === r.toString();
                    if ((n = (s = Object.keys(t)).length) !== Object.keys(r).length) return !1;
                    for (i = n; 0 != i--;) if (!Object.prototype.hasOwnProperty.call(r, s[i])) return !1;
                    for (i = n; 0 != i--;) {
                        var n,
                            i,
                            s,
                            a = s[i];
                        if (!e(t[a], r[a])) return !1;
                    }
                    return !0;
                }
                return t != t && r != r;
            };
        },
        66859: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { n: () => n }),
                (function (e) {
                    ((e.AD = 'ad'), (e.SHOT = 'shot'));
                })(n || (n = {})));
        },
        68326: (e, t, r) => {
            'use strict';
            function n(e) {
                let { moduleIds: t } = e;
                return null;
            }
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'PreloadChunks', {
                    enumerable: !0,
                    get: function () {
                        return n;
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
            class n {
                kind;
                name;
                value;
                labels;
                buckets;
                constructor(e, { name: t, value: r, labels: n, buckets: i }) {
                    ((this.kind = e), (this.name = t), (this.value = r), (this.labels = n), (this.buckets = i));
                }
            }
            class i extends n {
                constructor(e) {
                    super('bytes', e);
                }
            }
            class s extends n {
                constructor(e) {
                    super('millis', e);
                }
            }
            class a extends n {
                constructor(e) {
                    super('quantity', e);
                }
            }
            let o = { Millis: s, Bytes: i, Quantity: a };
        },
        75596: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { N: () => n }),
                (function (e) {
                    ((e.DEFAULT = 'DEFAULT'), (e.MIX = 'MIX'), (e.Q2V = 'Q2V'), (e.MULTIVIBE = 'MULTIVIBE'));
                })(n || (n = {})));
        },
        78126: (e, t, r) => {
            'use strict';
            r.d(t, { u: () => h });
            var n = r(53548),
                i = r(97342),
                s = r(58779),
                a = r(21450),
                o = r(98504),
                l = r(68573),
                d = r(64179),
                u = r(21646),
                c = r(61647);
            let h = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(a.I),
                    { hash: t } = (0, d.g)(),
                    { screen: r, tab: s } = (0, u.j)(),
                    h = (0, n.useContext)(l.k)?.session,
                    { current: f } = (0, n.useRef)(Symbol()),
                    p = !!r,
                    m = (n) => {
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
                        return (n ? h.open(f, () => (0, i.Fn)(e, a)) : h.close(f, () => (0, i.PO)(e, a)), !0);
                    },
                    [g, v] = (0, n.useState)(() => ({ session: h, send: m, opened: !1 })),
                    y = g;
                (g.session !== h && v((y = { session: h, send: m, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        p && void 0 !== t && (y.send = m);
                    }, [y, t, p, m]));
                let S = (0, c.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        S(y, !0),
                        () => {
                            (y.opened && S(y, !1), y.session?.release(f));
                        }
                    ),
                    [f, y, S],
                ),
                    (0, n.useEffect)(() => {
                        S(y, !0);
                    }, [y, t, p, S]));
            });
        },
        81110: (e, t, r) => {
            'use strict';
            r.d(t, { i: () => s });
            var n = r(9666),
                i = r(91426);
            class s extends n.X {
                httpClient;
                config;
                constructor(e, t) {
                    (super(e, t), (this.httpClient = e), (this.config = t));
                }
                async sendPlays(e, t) {
                    return (
                        await this.httpClient.post(
                            'plays',
                            this.createHttpOptions({
                                timeoutKey: 'sendPlays',
                                params: e,
                                searchParams: (0, i.P)({ clientNow: e.clientNow }),
                                json: { plays: e.plays },
                                signal: t?.signal,
                                cacheControl: t?.cacheControl,
                            }),
                        )
                    ).json();
                }
            }
        },
        83579: (e) => {
            function t() {}
            ((t.prototype = {
                on: function (e, t, r) {
                    var n = this.e || (this.e = {});
                    return ((n[e] || (n[e] = [])).push({ fn: t, ctx: r }), this);
                },
                once: function (e, t, r) {
                    var n = this;
                    function i() {
                        (n.off(e, i), t.apply(r, arguments));
                    }
                    return ((i._ = t), this.on(e, i, r));
                },
                emit: function (e) {
                    for (var t = [].slice.call(arguments, 1), r = ((this.e || (this.e = {}))[e] || []).slice(), n = 0, i = r.length; n < i; n++)
                        r[n].fn.apply(r[n].ctx, t);
                    return this;
                },
                off: function (e, t) {
                    var r = this.e || (this.e = {}),
                        n = r[e],
                        i = [];
                    if (n && t) for (var s = 0, a = n.length; s < a; s++) n[s].fn !== t && n[s].fn._ !== t && i.push(n[s]);
                    return (i.length ? (r[e] = i) : delete r[e], this);
                },
            }),
                (e.exports = t),
                (e.exports.TinyEmitter = t));
        },
        87928: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { N: () => n }),
                (function (e) {
                    ((e.MP3 = 'mp3'),
                        (e.FLAC = 'flac'),
                        (e.AAC = 'aac'),
                        (e.HEAAC = 'he-aac'),
                        (e.FLACMP4 = 'flac-mp4'),
                        (e.AACMP4 = 'aac-mp4'),
                        (e.HEAACMP4 = 'he-aac-mp4'));
                })(n || (n = {})));
        },
        88178: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => y });
            var n = r(52611),
                i = r(50502),
                s = r(55234),
                a = r(81149),
                o = r(24117),
                l = r(27403),
                d = r(63726);
            let u = function (e, t) {
                var r, n;
                return ((t = (0, s.A)(t, e)), (r = e), null == (e = (n = t).length < 2 ? r : (0, o.A)(r, (0, l.A)(n, 0, -1))) || delete e[(0, d.A)((0, a.A)(t))]);
            };
            var c = r(64724),
                h = r(57276);
            let f = function (e) {
                return (0, h.A)(e) ? void 0 : e;
            };
            var p = r(24885),
                m = r(24842),
                g = r(62016),
                v = r(85810);
            let y = (function (e) {
                return (0, g.A)((0, m.A)(e, void 0, p.A), e + '');
            })(function (e, t) {
                var r = {};
                if (null == e) return r;
                var a = !1;
                ((t = (0, n.A)(t, function (t) {
                    return ((t = (0, s.A)(t, e)), a || (a = t.length > 1), t);
                })),
                    (0, c.A)(e, (0, v.A)(e), r),
                    a && (r = (0, i.A)(r, 7, f)));
                for (var o = t.length; o--;) u(r, t[o]);
                return r;
            });
        },
        88349: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => n });
            let n = (e) => {
                let t = e?.split(':')[0];
                return (t?.includes('.') && t?.split('.').pop()) || '';
            };
        },
        88485: (e, t, r) => {
            'use strict';
            function n(e) {
                if (e && e.location) {
                    let { location: t } = e;
                    return 'function' == typeof t.toString ? t.toString() : t.href || '';
                }
                return '';
            }
            r.d(t, { K: () => n });
        },
        88542: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => i });
            var n = r(53548),
                i = () => {
                    let [e, t] = (0, n.useState)(null);
                    return [
                        e,
                        (0, n.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        88623: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => d });
            var n = r(12540),
                i = r(70767),
                s = r(53548),
                a = r(88800),
                o = {
                    root: '_root_ab87p_2',
                    root_disabled: '_root_disabled_ab87p_18',
                    root_size_xxxs: '_root_size_xxxs_ab87p_29',
                    root_size_xxs: '_root_size_xxs_ab87p_32',
                    input: '_input_ab87p_35',
                    root_variant_secondary: '_root_variant_secondary_ab87p_57',
                    textShadowing: '_textShadowing_ab87p_60',
                    actions: '_actions_ab87p_69',
                },
                l = ({
                    containerClassName: e,
                    inputClassName: t,
                    actionsClassName: r,
                    icon: l = null,
                    actions: d = null,
                    disabled: u,
                    forwardRef: c,
                    value: h,
                    size: f = 'xxxs',
                    variant: p = 'primary',
                    ...m
                }) => {
                    let g = (0, i.y)(c, null),
                        v = (0, s.useCallback)(() => {
                            g.current?.focus();
                        }, [g]);
                    return (0, a.jsxs)('div', {
                        className: (0, n.t)(o.root, { [o.root_disabled]: u, [o[`root_size_${f}`]]: f, [o[`root_variant_${p}`]]: p }, e),
                        onClick: v,
                        children: [
                            l,
                            (0, a.jsx)('input', { className: (0, n.t)(o.input, t, { [o.textShadowing]: m.readOnly }), ref: g, value: h, disabled: u, ...m }),
                            (0, a.jsx)('div', { className: (0, n.t)(o.actions, r), children: d }),
                        ],
                    });
                },
                d = (0, s.forwardRef)((e, t) => (0, a.jsx)(l, { forwardRef: t, ...e }));
        },
        89589: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { z: () => n }),
                (function (e) {
                    ((e.PREPARE = 'prepare'), (e.PLAY = 'play'));
                })(n || (n = {})));
        },
        91954: (e, t, r) => {
            'use strict';
            let n;
            r.d(t, { yv: () => et, YT: () => eF, FM: () => d });
            var i,
                s,
                a,
                o,
                l,
                d = {};
            (r.r(d),
                r.d(d, { g: () => i, r: () => s }),
                (function (e) {
                    ((e.Start = 'Start'),
                        (e.Watched4Sec = '4SecWatched'),
                        (e.Watched10Sec = '10SecWatched'),
                        (e.Watched20Sec = '20SecWatched'),
                        (e.Heartbeat30Sec = '30SecHeartbeat'),
                        (e.End = 'End'));
                })(i || (i = {})),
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
                            ? this.params.onEvent(i.Start)
                            : t < 4 && e >= 4
                              ? this.params.onEvent(i.Watched4Sec)
                              : t < 10 && e >= 10
                                ? this.params.onEvent(i.Watched10Sec)
                                : t < 20 && e >= 20
                                  ? this.params.onEvent(i.Watched20Sec)
                                  : c(t) < c(e) && this.params.onEvent(i.Heartbeat30Sec),
                        (this.previousWatchedTime = e));
                }
                onPlayingStateChange(e) {
                    e === s.END && this.params.onEvent(i.End);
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
            let m = (0, u.Wj)(1e4),
                g = (0, u.Wj)(1e3),
                v = (0, u.Wj)(5e3),
                y = (0, u.Wj)(3e4),
                S = {}.toString,
                w = /\[object (\w+)\]/,
                b = (e) => {
                    let t = S.call(e);
                    if (!t) return null;
                    let r = t.match(w);
                    if (!r) return null;
                    let n = r[1];
                    return n || null;
                };
            function I(e) {
                return 'function' == typeof e || 'Function' === b(e);
            }
            let T = Date && I(Date.now) ? () => Date.now() : () => new Date().getTime(),
                E = 'undefined' == typeof window ? void 0 : window.performance,
                A = E && I(E.now),
                x = E && E.timing && E.timing.navigationStart,
                P = E && E.timeOrigin ? E.timeOrigin : x ? E.timing.navigationStart : T(),
                C = 0,
                O = () => (0, u.Wj)(A ? E.now() : (C = Math.max(T() - P, C)));
            class k {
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
                        (this.startTime = this.lastFlushTime = O()),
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
                    this.needFlush() && (this.onFlush(), (this.lastFlushTime = this.wasFirstFlush ? O() : this.startTime), (this.wasFirstFlush = !0));
                }
                needFlush() {
                    let e = O();
                    return this.wasFirstFlush ? e - this.lastFlushTime >= y : e - this.startTime >= m;
                }
                getTimeout() {
                    return O() - this.startTime < m ? g : v;
                }
            }
            let _ = (0, u.PY)((0, u.fP)(Math.abs(0))),
                L = {
                    remainingBufferedTime: (0, u.PY)((0, u.fP)(Math.abs(0))),
                    state: s.BUFFERING,
                    currentTime: _,
                    watchedTime: (0, u.PY)((0, u.fP)(Math.abs(0))),
                    duration: (0, u.PY)((0, u.fP)(0)),
                },
                M = NaN;
            function j() {}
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
                        (this.timer = new k(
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
                writeStateManually = (function (e, t, r, n) {
                    3 == arguments.length && 'boolean' != typeof r && ((n = r), (r = !1));
                    let i = null,
                        s = j;
                    function a() {
                        (null !== i && clearTimeout(i), (i = null));
                    }
                    let o = function () {
                        let o = arguments;
                        ((n = n || this),
                            (s = () => {
                                (a(), (s = j), e.apply(n, o));
                            }),
                            r && null === i && e.apply(n, o),
                            a(),
                            (i = window.setTimeout(function () {
                                (r || e.apply(n, o), (i = null));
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
                            ...L,
                            saveData: (function (e = window) {
                                let { navigator: t } = e,
                                    { connection: r = {} } = t;
                                return !!r.saveData;
                            })(),
                            rtt: (function (e = window) {
                                var t;
                                if (!e.navigator) return M;
                                let { connection: r = {} } = e.navigator;
                                return 'number' == typeof (t = r.rtt) && isFinite(t) ? r.rtt : M;
                            })(),
                            ...this.props.stalledController.getStalledHistory(),
                        },
                        t = this.props.getState();
                    if (!t) return { ...e };
                    let {
                            currentTime: r,
                            duration: n,
                            muted: i,
                            playingState: s,
                            remainingBufferedTime: o,
                            adState: l,
                            liveLatency: d,
                            videoTracks: c,
                            audioTrack: h,
                            videoSize: f,
                            isVisible: p,
                            capHeight: m,
                            capWidth: g,
                            containerHeight: v,
                            containerWidth: y,
                            bandwidthEstimate: S,
                            bandwidthSource: w,
                            targetBuffer: b,
                            droppedFrames: I,
                            shownFrames: T,
                            isFullscreen: E,
                            isPictureInPicture: A,
                            volume: x,
                            playbackRate: P,
                            loop: C,
                        } = t,
                        O = c.find((e) => e.selected),
                        k = [...c].sort((e, t) => t.bitrate - e.bitrate),
                        _ = l?.state === a.PLAYING,
                        j = !_,
                        N = this.props.getWatchedTime();
                    return {
                        ...e,
                        watchedTime: (0, u.fP)(Math.max(0, N)),
                        currentTime: (0, u.fP)(isNaN(r) ? (0, u.fP)(0) : Math.max(0, r)),
                        duration: (0, u.fP)(isNaN(n) ? (0, u.fP)(0) : Math.max(0, n)),
                        isMuted: i,
                        state: s,
                        remainingBufferedTime: o?.total || (0, u.fP)(0),
                        remainingAudioBufferedTime: o?.audio === void 0 ? void 0 : (0, u.fP)(Math.max(0, o.audio)),
                        remainingVideoBufferedTime: o?.video === void 0 ? void 0 : (0, u.fP)(Math.max(0, o.video)),
                        ad: _ ? l?.type : void 0,
                        liveLatency: void 0 === d ? void 0 : (0, u.fP)(Math.max(0, d)),
                        stalledReason: this.props.stalledController.getCurrentStalledReason(),
                        auto: O?.auto === void 0 ? void 0 : O.auto,
                        isVisible: p,
                        bitrate: O?.bitrate ? (0, u.bY)(Math.max(0, Math.floor((0, u.lw)(O.bitrate, 1e3)))) : void 0,
                        width: f?.videoWidth === void 0 || isNaN(f?.videoWidth) ? void 0 : Math.max(0, Math.floor((0, u.Lp)(f?.videoWidth))),
                        height: f?.videoHeight === void 0 || isNaN(f?.videoHeight) ? void 0 : Math.max(0, Math.floor((0, u.Lp)(f?.videoHeight))),
                        maxWidth: j && k[0]?.width ? Math.max(0, Math.floor((0, u.Lp)(k[0].width))) : void 0,
                        maxHeight: j && k[0]?.height ? Math.max(0, Math.floor((0, u.Lp)(k[0].height))) : void 0,
                        audioTrack: h?.value || void 0,
                        audioLang: h?.lang || void 0,
                        audioBitrate: h?.bitrate ? (0, u.bY)(Math.max(0, Math.floor((0, u.lw)(h.bitrate, 1e3)))) : void 0,
                        capHeight: j && m ? Math.max(0, Math.floor((0, u.Lp)(m))) : void 0,
                        capWidth: j && g ? Math.max(0, Math.floor((0, u.Lp)(g))) : void 0,
                        containerHeight: void 0 !== v ? (0, u.Lp)(Math.max(0, Math.floor(v))) : void 0,
                        containerWidth: void 0 !== y ? Math.max(0, Math.floor(y)) : void 0,
                        bandwidthEstimate: void 0 === S || isNaN(S) ? void 0 : (0, u.bY)(Math.max(0, Math.round(S))),
                        bandwidthSource: w || void 0,
                        targetBuffer: void 0 === b ? void 0 : (0, u.fP)(Math.max(0, b)),
                        droppedFrames: void 0 === I ? void 0 : Math.max(0, Math.floor(I)),
                        shownFrames: void 0 === T ? void 0 : Math.max(0, Math.floor(T)),
                        viewport: E ? 'fullscreen' : A ? 'pip' : 'default',
                        volume: x,
                        playbackRate: P,
                        loop: C,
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
            let D = [0, 1, 4, 5],
                B = (0, u.fP)(0),
                R = D.map((e) => (B = (0, u.WQ)((0, u.fP)(e), B))),
                F = (0, u.lw)(R[R.length - 1], 1e3),
                W = [l.Init];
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
            class K {
                setTimeout(e, t) {
                    if (t <= 0) return void H(e, U);
                    let r = window.setTimeout(e, t);
                    return () => window.clearTimeout(r);
                }
                now() {
                    return T();
                }
            }
            class Y {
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
                constructor(e, t = new K()) {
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
            function V(e = O) {
                let t = e();
                return () => (0, u.Wj)(Math.max(0, e() - t));
            }
            function G(e, t) {
                return { reason: e, details: t, getElapsedTime: V() };
            }
            class Q {
                isBuffering = !1;
                timer = void 0;
                stalledId = 1;
                stalledDurationRemainder = (0, u.fP)(0);
                getState;
                logEvent;
                expectedStalled = G(l.Init, {});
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
                                r = D.filter((r, n) => {
                                    let i = this.currentStalled ? this.currentStalled.expectedStalled : this.getExpectedStalled(),
                                        s = R[n];
                                    if ((0, u.Qr)(t, 1e3) > s) {
                                        let e = this.currentStalled ? this.currentStalled.id : this.stalledId++;
                                        return (
                                            !this.currentStalled && this.stalledCount++,
                                            (this.currentStalled = { id: e, expectedStalled: i, duration: s, getElapsedTime: V() }),
                                            this.send(!1, i, s, e),
                                            !1
                                        );
                                    }
                                    return (e.push(s), !0);
                                });
                            (this.currentStalled && (this.stalledDurationRemainder = (0, u.gL)((0, u.Qr)(t, 1e3), this.currentStalled.duration)),
                                r.length && (r[0] = r[0] - this.stalledDurationRemainder),
                                (this.timer = new Y(({ count: t }) => {
                                    let n = this.currentStalled ? this.currentStalled.expectedStalled : this.getExpectedStalled();
                                    if (t > 0) {
                                        let r = (0, u.fP)(e[t - 1]),
                                            i = this.currentStalled ? this.currentStalled.id : this.stalledId++;
                                        (!this.currentStalled && this.stalledCount++,
                                            (this.currentStalled = { id: i, expectedStalled: n, duration: r, getElapsedTime: V() }),
                                            this.send(!1, n, r, i));
                                    }
                                    return t >= r.length ? (this.destroyTimer(), 1 / 0) : 1e3 * r[t];
                                })),
                                this.timer.start());
                        } else {
                            if (this.currentStalled) {
                                var r;
                                let { expectedStalled: e, id: t } = this.currentStalled,
                                    n = (0, u.WQ)(
                                        void 0 === (r = this.currentStalled) ? (0, u.fP)(0) : (0, u.WQ)(r.duration, (0, u.Qr)(r.getElapsedTime(), 1e3)),
                                        this.stalledDurationRemainder,
                                    );
                                (this.send(!0, e, (0, u.WQ)(n), t),
                                    (this.currentStalled = void 0),
                                    (this.stalledDurationRemainder = (0, u.fP)(0)),
                                    (this.stalledTime = (0, u.WQ)(n, this.stalledTime)));
                                let i = this.getState()?.adState?.state === a.PLAYING ? l.AdOther : l.Other;
                                this.setExpectedStalled(G(i, void 0));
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
                    return !(W.indexOf(r) > -1) && (!this.currentStalled || this.currentStalled.expectedStalled !== e) && t() >= F;
                }
                getExpectedStalled() {
                    let e = this.expectedStalled;
                    return this.isExpiredStalled(e) ? G(l.Other, void 0) : e;
                }
                destroyTimer() {
                    this.timer && (this.timer.destroy(), (this.timer = void 0));
                }
                send(e, t, r, n) {
                    let { reason: i, details: s } = t,
                        a = { ...s, stalledDuration: r, stalledId: n },
                        o = this.getState();
                    if (o) {
                        let { muted: e, remainingBufferedTime: t, videoTracks: r } = o,
                            n = r.find((e) => e.selected);
                        a = { ...a, remainingBufferedTime: t, videoTrack: n, isMuted: e };
                    }
                    this.logEvent({ name: e ? 'StalledEnd' : 'Stalled', data: a, labels: { reason: i } });
                }
            }
            let q = (e) => ('hidden' in e ? 'hidden' : 'webkitHidden' in e ? 'webkitHidden' : void 0);
            function J(e, t = !0) {
                let r = q(e);
                return r ? !e[r] : t;
            }
            let z = ['Start', '4SecWatched', '10SecWatched', '20SecWatched', '30SecHeartbeat', 'End'];
            function X(e, t, r) {
                return e && 'number' == typeof e ? e + t - r : e;
            }
            function $(e) {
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
                        ($(e.performance.getEntriesByType) || $(e.performance.webkitGetEntriesByType)) &&
                        ($(e.performance.clearResourceTimings) || $(e.performance.webkitClearResourceTimings)) &&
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
                        n = this.config.shouldClearTimings?.() ?? !0;
                    if (
                        (this.contexts.forEach((i, s) => {
                            (function (e, t) {
                                try {
                                    let r = (e.performance.getEntriesByType ?? e.performance.webkitGetEntriesByType).call(e.performance, 'resource');
                                    return (t && (e.performance.clearResourceTimings ?? e.performance.webkitClearResourceTimings).call(e.performance), r);
                                } catch {
                                    return [];
                                }
                            })(i, n).forEach((n) => {
                                this.shouldLogResource(n.name) &&
                                    e.push(
                                        (function (e, t, r) {
                                            let {
                                                duration: n,
                                                entryType: i,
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
                                                nextHopProtocol: m,
                                                redirectEnd: g,
                                                redirectStart: v,
                                                requestStart: y,
                                                responseEnd: S,
                                                responseStart: w,
                                                secureConnectionStart: b,
                                                transferSize: I,
                                                workerStart: T,
                                                serverTiming: E,
                                                responseStatus: A,
                                                deliveryType: x,
                                                renderBlockingStatus: P,
                                                firstInterimResponseStart: C,
                                            } = e;
                                            return {
                                                duration: n,
                                                entryType: i,
                                                name: s,
                                                encodedBodySize: h,
                                                decodedBodySize: d,
                                                initiatorType: p,
                                                transferSize: I,
                                                nextHopProtocol: m,
                                                serverTiming: E,
                                                responseStatus: A,
                                                deliveryType: x,
                                                renderBlockingStatus: P,
                                                startTime: X(a, t, r),
                                                connectEnd: X(o, t, r),
                                                connectStart: X(l, t, r),
                                                domainLookupEnd: X(u, t, r),
                                                domainLookupStart: X(c, t, r),
                                                fetchStart: X(f, t, r),
                                                redirectEnd: X(g, t, r),
                                                redirectStart: X(v, t, r),
                                                requestStart: X(y, t, r),
                                                responseEnd: X(S, t, r),
                                                responseStart: X(w, t, r),
                                                secureConnectionStart: X(b, t, r),
                                                workerStart: X(T, t, r),
                                                firstInterimResponseStart: X(C, t, r),
                                            };
                                        })(n, t[s], r),
                                    );
                            });
                        }),
                        0 === e.length)
                    )
                        return;
                    let i = T();
                    (function (e, t = 65536) {
                        let r = new TextEncoder(),
                            n = [],
                            i = [],
                            s = 0;
                        for (let a of e) {
                            let e = JSON.stringify(a),
                                o = r.encode(e).length;
                            s + o > t ? (n.push(i), (i = [a]), (s = o)) : (i.push(a), (s += o));
                        }
                        return (i.length > 0 && n.push(i), n);
                    })(e).forEach((e, t) => {
                        setTimeout(() => {
                            this.config.sendLog(e, { perfnow: String(i), navstart: String(r) });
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
            class en {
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
                        let n = (0, u.Wj)(this.lastUpdate.getElapsedTime()),
                            i = (0, u.Qr)(n, 1e3),
                            s = (0, u.gL)(e, this.lastUpdate.videoTime),
                            a = (0, u.Qr)(s, t),
                            o = i >= (0, u.fP)(0) ? i : (0, u.fP)(0),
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
                    this.lastUpdate = r ? { getElapsedTime: V(), videoTime: e } : void 0;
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
            class ei {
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
                    let { currentTime: r, playbackRate: n = 1, playingState: i, adState: o, duration: l, loop: d, videoType: c } = t,
                        h = e ?? i,
                        f = o?.state === a.PLAYING,
                        p = this.previousDuration > 0,
                        m = Math.min(1, 0.2 * this.previousDuration),
                        g = Math.min(2, 0.2 * (l || this.previousDuration)),
                        v = p && this.previousCurrentTime >= this.previousDuration - m,
                        y = r <= g,
                        S = r < this.previousCurrentTime;
                    (d && 'VOD' === c && v && y && S && h === s.PLAY && !f && this.onLoop?.(),
                        (this.previousCurrentTime = r),
                        (this.previousDuration = l || (0, u.fP)(0)),
                        this.watchedTimeCounter.calc(r, n, h === s.PLAY && !f),
                        this.onChange?.(this.watchedTimeCounter.get()));
                };
                createWatchedTimeCounter() {
                    return new en();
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
            function em(e, t = !1) {
                if (!e) return !1;
                let r = t ? Function.prototype.toString.call(e) : e.toString ? e.toString() : '';
                return /\[native code\]/.test(r) || /\/\* source code not available \*\//.test(r);
            }
            eh(ec);
            let eg = !em(Math.random) || Math.random() === Math.random(),
                ev = (T() * O()) % 0x7fffffff,
                ey = eg
                    ? function () {
                          return ((ev = (16807 * ev) % 0x7fffffff) - 1) / 0x7ffffffe;
                      }
                    : function () {
                          return Math.random();
                      },
                eS = 'qwertyuiopasdfghjklzxcvbnm0123456789',
                ew =
                    ef.getItem(es) ??
                    (function () {
                        let e = [];
                        for (let t = 0; t < 10; t++) e.push(eS[Math.floor(ey() * eS.length)]);
                        return e.join('');
                    })();
            function eb() {
                return (0, u.Wj)(T());
            }
            ef.setItem(es, ew);
            class eI {
                lastDateNow;
                lastPerformanceNow;
                total = (0, u.Wj)(0);
                interval;
                getTime;
                constructor(e = O) {
                    ((this.getTime = e), (this.lastDateNow = eb()), (this.lastPerformanceNow = e()), (this.interval = setInterval(this.now, 1e3)));
                }
                now = () => {
                    let e = eb(),
                        t = this.getTime(),
                        r = (0, u.gL)(t, this.lastPerformanceNow),
                        n = (0, u.gL)(e, this.lastDateNow),
                        i = (r) => ((this.lastDateNow = e), (this.lastPerformanceNow = t), (this.total = (0, u.WQ)(this.total, r)), this.total);
                    return i(n <= 0 ? r : n);
                };
                stop() {
                    clearInterval(this.interval);
                }
            }
            async function eT(e, t) {
                try {
                    if (
                        (void 0 === n &&
                            (n =
                                'function' == typeof TextEncoder && 'function' == typeof CompressionStream
                                    ? { encoder: new TextEncoder(), streamConstructor: CompressionStream }
                                    : null),
                        null === n)
                    )
                        return null;
                    let r = new Uint8Array(n.encoder.encode(e)),
                        i = new n.streamConstructor(t),
                        s = i.writable.getWriter(),
                        a = Promise.resolve(s.write(r)).then(() => s.close()),
                        o = eE(i.readable),
                        [, l] = await Promise.all([a, o]),
                        d = l.reduce((e, t) => e + t.byteLength, 0),
                        u = new Uint8Array(d),
                        c = 0;
                    for (let e of l) (u.set(e, c), (c += e.byteLength));
                    return { buffer: u, type: t };
                } catch {
                    return ((n = null), null);
                }
            }
            async function eE(e) {
                let t = e.getReader(),
                    r = [],
                    n = await t.read();
                for (; !n.done;) (r.push(n.value), (n = await t.read()));
                return r;
            }
            let eA = [].find,
                ex = em(eA)
                    ? (e, t) => eA.call(e, t)
                    : (e, t) => {
                          for (let r = 0; r < e.length; r++) {
                              let n = e[r];
                              if (t(n, r, e)) return n;
                          }
                      },
                eP = (function (e, t) {
                    let r = e[t];
                    if (!em(r)) {
                        let n = r;
                        try {
                            delete e[t];
                            let i = e[t];
                            ('function' == typeof i && (r = i), (e[t] = n));
                        } catch (e) {}
                    }
                    return r;
                })(Array, 'isArray'),
                eC = eP ? (e) => eP.call(Array, e) : (e) => 'Array' === b(e),
                eO = '[object Window]';
            function ek(e) {
                if (('string' == typeof e && (e = { message: e }), ('object' != typeof e || null === e) && (e = {}), 'function' == typeof e.toJSON))
                    try {
                        return { __stringifyError: e.toJSON() };
                    } catch {}
                let { name: t, message: r, stack: n } = e;
                return { __stringifyError: { name: t, message: r, stack: n } };
            }
            function e_(e, t, r, n) {
                let i = eM(e[t], r + '/' + t, n);
                return void 0 === i ? 'null' : i;
            }
            function eL(e) {
                return JSON.stringify(e);
            }
            function eM(e, t, r) {
                switch (typeof e) {
                    case 'boolean':
                        return e ? 'true' : 'false';
                    case 'string':
                        return eL(e);
                    case 'undefined':
                        break;
                    case 'bigint':
                        return eL(e.toString());
                    case 'function':
                        let n = 'string' == typeof e.name && e.name.length > 0 ? ' ' + e.name : '';
                        return eL(`[Function${n}]`);
                    case 'symbol':
                        return eL('[Symbol]');
                    case 'number':
                        return isNaN(e) || !isFinite(e) ? 'null' : String(e);
                    case 'object':
                        if (null === e) return 'null';
                        if (Object.prototype.toString.call(e) === eO) return eL(eO);
                        if ('string' == typeof e.tagName) return eL(`[DOMNode ${e.tagName}]`);
                        if ('undefined' != typeof ArrayBuffer && 'function' == typeof ArrayBuffer.isView && ArrayBuffer.isView(e)) {
                            let { name: t } = e.constructor;
                            return eL(`[${t || 'TypedArray'}(${e.byteLength || 0})]`);
                        }
                        let i = r.get(e);
                        if (void 0 !== i) return eL(`[Circular ${i}]`);
                        return (
                            r.set(e, t),
                            eC(e)
                                ? (function (e, t, r) {
                                      if (0 === e.length) return '[]';
                                      let n = '[' + e_(e, 0, t, r);
                                      for (let i = 1; i < e.length; i++) n += ',' + e_(e, i, t, r);
                                      return n + ']';
                                  })(e, t, r)
                                : (function (e, t, r) {
                                      if ('function' == typeof e.toJSON) {
                                          let n;
                                          try {
                                              n = e.toJSON();
                                          } catch (e) {
                                              n = ek(e);
                                          }
                                          return eM(n, t + '/toJSON', r);
                                      }
                                      if (e instanceof Error) {
                                          let { name: n, message: i, stack: s } = e;
                                          return eM({ name: n, message: i, stack: s }, t, r);
                                      }
                                      let n = '{',
                                          i = !0;
                                      for (let s in e) {
                                          let a;
                                          if (!Object.prototype.hasOwnProperty.call(e, s)) continue;
                                          try {
                                              a = e[s];
                                          } catch (e) {
                                              a = ek(e);
                                          }
                                          let o = eM(a, t + '/' + s, r);
                                          void 0 !== o && (i ? (i = !1) : (n += ','), (n += eL(s) + ':' + o));
                                      }
                                      return n + '}';
                                  })(e, t, r)
                        );
                }
            }
            let ej = ['NotAllowedError', 'SecurityError'];
            function eN(e) {
                return 'number' == typeof e && isFinite(e) && e >= 0 ? e : void 0;
            }
            class eD {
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
                        return 'string' == typeof t && ej.includes(t);
                    })(e) && U(e);
                }
                getState() {
                    let e = {},
                        t = eN(this.performanceObject?.memory?.usedJSHeapSize),
                        r = eN(this.navigatorObject.deviceMemory),
                        n = eN(this.batteryManager?.level);
                    return (
                        void 0 !== t && (e.usedJavaHeap = t),
                        void 0 !== r && r > 0 && (e.totalRAM = Math.round(0x40000000 * r)),
                        void 0 !== n && n <= 1 && (e.batteryLevel = n),
                        'boolean' == typeof this.batteryManager?.charging && (e.isCharging = this.batteryManager.charging),
                        0 === Object.keys(e).length ? void 0 : e
                    );
                }
            }
            let eB = ['CreatePlayer', 'SetSource', 'Start', 'Stalled', 'StalledEnd', 'End'],
                eR = { logVersion: '1.4.1' };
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
                constructor({ sendLog: e, playerInfo: t, getState: r, disableCompression: n, onEventLog: i }) {
                    ((this.playerInfo = t),
                        (this.sendLog = e),
                        (this.onEventLog = i),
                        (this.compressionEnabled =
                            !n &&
                            !(function () {
                                let e = ep.getItem('disable-telemetry-compression');
                                return 'true' === e || '1' === e;
                            })()),
                        (this.getState = r),
                        (this.deviceStateCollector = new eD()),
                        (this.loopEnabled = this.getState()?.loop ?? !1),
                        (this.playbackTracker = new h({ onEvent: (e) => this.logEvent({ name: e }) })),
                        (this.stalledController = new Q({ getState: this.getState, logEvent: (e) => this.logEvent(e) })),
                        (this.watchedTimeTracker = new ei(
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
                        (this.timer = new eI()));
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
                                let t = q(e);
                                if (t) return t.replace(/hidden/i, 'visibilitychange');
                            })(e);
                            if (!r) return j;
                            let n = () => {
                                t(J(e));
                            };
                            return (e.addEventListener(r, n), () => e.removeEventListener(r, n));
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
                        n = this.getUrlParams(r.eventType, r.eventName, e.labels);
                    (this.onEventLog?.(r), this.sendData(r, n));
                }
                logError({ error: e, labels: t, extraRootFields: r }, n) {
                    if (this.destroyed) return;
                    e.isFatal = this.fatalTracker.checkIsFatal(e.isFatal, this.staticParams.streamUrl);
                    let i = this.getFullErrorLog({ error: e, labels: t, extraRootFields: r, sourceIndex: n }),
                        s = this.getUrlParams(i.eventType, i.eventName, t);
                    this.sendData(i, s);
                }
                getUrlParams(e, t, r) {
                    return { ...r, [this.playerInfo.service]: this.playerInfo.version, [e]: String(t) };
                }
                getFullEventLog(e, t) {
                    let r = this.getState(),
                        n = { ...this.staticParams.labels, ...e.labels, videoType: r?.videoType },
                        i = z.includes(e.name) ? { ...e.data, ...this.getDataToSend(r) } : e.data,
                        s = {
                            ...eR,
                            ...this.staticParams,
                            ...e.extraRootFields,
                            ...this.playerInfo,
                            vpuid: ew,
                            eventType: 'event',
                            eventName: e.name,
                            timestamp: this.getLogTimestamp(),
                            documentIsVisible: J(document),
                            eventIndex: this.eventIndex,
                            data: i,
                            labels: n,
                            sourceIndex: t ?? this.sourceIndexes.current,
                        };
                    return eB.includes(e.name) ? this.addDeviceState(s) : s;
                }
                addDeviceState(e) {
                    let t = this.deviceStateCollector.getState();
                    return t ? { ...e, device: { ...e.device, state: t } } : e;
                }
                getFullErrorLog({ error: e, labels: t, extraRootFields: r, sourceIndex: n }) {
                    let i = { ...this.staticParams.labels, ...t };
                    return (
                        (e.details =
                            H(() =>
                                'string' == typeof e.details
                                    ? e.details
                                    : (function (e) {
                                          try {
                                              return eM(
                                                  e,
                                                  '~',
                                                  (function () {
                                                      let e = 'undefined' != typeof WeakMap ? new WeakMap() : void 0,
                                                          t = [];
                                                      return {
                                                          set: (r, n) => {
                                                              if (void 0 === e) return void t.push({ path: n, value: r });
                                                              try {
                                                                  e.set(r, n);
                                                              } catch (e) {
                                                                  t.push({ path: n, value: r });
                                                              }
                                                          },
                                                          get: (r) => {
                                                              let n = ex(t, (e) => e.value === r);
                                                              return void 0 !== e && void 0 === n ? e.get(r) : n ? n.path : void 0;
                                                          },
                                                      };
                                                  })(),
                                              );
                                          } catch (e) {
                                              return JSON.stringify(ek(e));
                                          }
                                      })(e.details),
                            ) || e.details),
                        this.addDeviceState({
                            ...eR,
                            ...this.playerInfo,
                            ...this.staticParams,
                            ...r,
                            vpuid: ew,
                            eventType: e.isFatal ? 'fatal' : 'error',
                            eventName: String(e.code),
                            timestamp: this.getLogTimestamp(),
                            documentIsVisible: J(document),
                            eventIndex: this.eventIndex,
                            data: e,
                            labels: i,
                            sourceIndex: n ?? this.sourceIndexes.current,
                        })
                    );
                }
                getDataToSend(e) {
                    if (!e) return {};
                    let { duration: t, currentTime: r, utcStartTime: n, isFullscreen: i, volume: s, muted: a } = e;
                    return {
                        watchedSec: this.watchedTimeTracker.getWatchedTime(),
                        duration: isNaN(t) ? void 0 : t,
                        time: r,
                        utcTime: void 0 === n ? void 0 : n + r,
                        isFullscreen: i,
                        isMuted: a || 0 === s,
                    };
                }
                sendData(e, t) {
                    if (void 0 === e) return;
                    let r = JSON.stringify(e);
                    if (this.compressionEnabled && !this.compressionSuspended) {
                        let e = { json: r, urlParams: t };
                        (this.pendingLogs.add(e),
                            eT(r, 'gzip').then((t) => {
                                this.sendPendingLog(e, t);
                            }));
                    } else H(() => this.sendLog(r, t), U);
                    this.eventIndex++;
                }
                sendPendingLog(e, t) {
                    if (!this.pendingLogs.delete(e)) return;
                    let { json: r, urlParams: n } = e;
                    H(() => this.sendLog(t ? t.buffer : r, t ? { ...n, enc: t.type } : n), U);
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
                    return this.stalledController.setExpectedStalled(G(e, t));
                }
                checkInitBuffering(e) {
                    this.wasInitBufferingLogged || e === l.Init || this.onInitBuffering();
                }
                setExternalStalledDuration(e) {
                    let t = this.getExpectedStalled();
                    t.reason === l.Init && e && ((t.details = { externalStalledDuration: (0, u.Qr)(e, 1e3) }), this.setExpectedBuffering(t));
                }
                startInitBufferingTimer() {
                    this.initialStalledTimestamp = (0, u.Wj)(O());
                }
                stopInitBufferingTimer() {
                    this.initialStalledTimestampStop = (0, u.Wj)(O());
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
                        ? (0, u.gL)((0, u.Wj)(O()), this.initialStalledTimestamp)
                        : r
                          ? (0, u.gL)(this.initialStalledTimestampStop, this.initialStalledTimestamp)
                          : (0, u.Wj)(0)),
                        (this.externalStalledDuration = e ?? (0, u.Wj)(0)));
                    let { playingState: n } = this.getState() || {};
                    ('pause' !== n && this.handleInitialBuffering(),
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
                    let n = this.getState()?.playingState;
                    n !== s.PAUSE && n !== s.END && this.setBuffering(!0);
                }
                sendReportLog(e, t, r = !0) {
                    let n = t ?? this.generateReportId();
                    return (this.logEvent({ name: 'ReportLog', data: { reportId: n, reported: r, reportData: e } }), n);
                }
                generateReportId() {
                    return `${this.playerInfo.vsid}x${this.reportNumber++}`;
                }
                onExpectedBuffering({ reason: e, details: t }) {
                    return (this.checkInitBuffering(e), this.stalledController.setExpectedStalled(G(e, t)));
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
        92511: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => c });
            var n,
                i = r(83367);
            let s = function (e, t, r, n) {
                for (var i = -1, s = null == e ? 0 : e.length; ++i < s;) {
                    var a = e[i];
                    t(n, a, r(a), e);
                }
                return n;
            };
            var a = r(64702);
            let o = function (e, t, r, n) {
                return (
                    (0, a.A)(e, function (e, i, s) {
                        t(n, e, r(e), s);
                    }),
                    n
                );
            };
            var l = r(98920),
                d = r(88710),
                u = Object.prototype.hasOwnProperty;
            let c =
                ((n = function (e, t, r) {
                    u.call(e, r) ? e[r].push(t) : (0, i.A)(e, r, [t]);
                }),
                function (e, t) {
                    return ((0, d.A)(e) ? s : o)(e, n, (0, l.A)(t, 2), {});
                });
        },
        93609: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            let n = function () {};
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
            class n {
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
            let i = 'undefined' != typeof globalThis && globalThis.AsyncLocalStorage;
            function s() {
                return i ? new i() : new n();
            }
            function a(e) {
                return i ? i.bind(e) : n.bind(e);
            }
            function o() {
                return i
                    ? i.snapshot()
                    : function (e, ...t) {
                          return e(...t);
                      };
            }
        },
        94729: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            let n = function (e, t, r) {
                for (var n = -1, i = Object(e), s = r(e), a = s.length; a--;) {
                    var o = s[++n];
                    if (!1 === t(i[o], o, i)) break;
                }
                return e;
            };
        },
        94846: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => i });
            var n = r(42668);
            let i = `https://api.music.yandex.${n.B}`;
        },
        96669: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                Object.defineProperty(t, 'workAsyncStorage', {
                    enumerable: !0,
                    get: function () {
                        return n.workAsyncStorageInstance;
                    },
                }));
            let n = r(20603);
        },
        98920: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => A });
            var n = r(28379),
                i = r(70928);
            let s = function (e, t, r, s) {
                var a = r.length,
                    o = a,
                    l = !s;
                if (null == e) return !o;
                for (e = Object(e); a--;) {
                    var d = r[a];
                    if (l && d[2] ? d[1] !== e[d[0]] : !(d[0] in e)) return !1;
                }
                for (; ++a < o;) {
                    var u = (d = r[a])[0],
                        c = e[u],
                        h = d[1];
                    if (l && d[2]) {
                        if (void 0 === c && !(u in e)) return !1;
                    } else {
                        var f = new n.A();
                        if (s) var p = s(c, h, u, e, t, f);
                        if (!(void 0 === p ? (0, i.A)(h, c, 3, s, f) : p)) return !1;
                    }
                }
                return !0;
            };
            var a = r(30918);
            let o = function (e) {
                return e == e && !(0, a.A)(e);
            };
            var l = r(14351);
            let d = function (e) {
                    for (var t = (0, l.A)(e), r = t.length; r--;) {
                        var n = t[r],
                            i = e[n];
                        t[r] = [n, i, o(i)];
                    }
                    return t;
                },
                u = function (e, t) {
                    return function (r) {
                        return null != r && r[e] === t && (void 0 !== t || e in Object(r));
                    };
                },
                c = function (e) {
                    var t = d(e);
                    return 1 == t.length && t[0][2]
                        ? u(t[0][0], t[0][1])
                        : function (r) {
                              return r === e || s(r, e, t);
                          };
                };
            var h = r(243);
            let f = function (e, t) {
                return null != e && t in Object(e);
            };
            var p = r(55234),
                m = r(84434),
                g = r(88710),
                v = r(19642),
                y = r(82305),
                S = r(63726);
            let w = function (e, t, r) {
                t = (0, p.A)(t, e);
                for (var n = -1, i = t.length, s = !1; ++n < i;) {
                    var a = (0, S.A)(t[n]);
                    if (!(s = null != e && r(e, a))) break;
                    e = e[a];
                }
                return s || ++n != i ? s : !!(i = null == e ? 0 : e.length) && (0, y.A)(i) && (0, v.A)(a, i) && ((0, g.A)(e) || (0, m.A)(e));
            };
            var b = r(12501),
                I = r(86763),
                T = r(24117);
            let E = function (e) {
                    var t;
                    return (0, b.A)(e)
                        ? ((t = (0, S.A)(e)),
                          function (e) {
                              return null == e ? void 0 : e[t];
                          })
                        : function (t) {
                              return (0, T.A)(t, e);
                          };
                },
                A = function (e) {
                    if ('function' == typeof e) return e;
                    if (null == e) return I.A;
                    if ('object' == typeof e) {
                        var t, r;
                        return (0, g.A)(e)
                            ? ((t = e[0]),
                              (r = e[1]),
                              (0, b.A)(t) && o(r)
                                  ? u((0, S.A)(t), r)
                                  : function (e) {
                                        var n = (0, h.A)(e, t);
                                        return void 0 === n && n === r ? null != e && w(e, t, f) : (0, i.A)(r, n, 3);
                                    })
                            : c(e);
                    }
                    return E(e);
                };
        },
    },
]);

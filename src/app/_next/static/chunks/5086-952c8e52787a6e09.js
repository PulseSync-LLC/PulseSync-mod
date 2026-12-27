(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [658, 2837, 3751, 5086, 7860, 9306, 9638],
    {
        243: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            var s = r(24117);
            let n = function (e, t, r) {
                var n = null == e ? void 0 : (0, s.A)(e, t);
                return void 0 === n ? r : n;
            };
        },
        662: (e, t, r) => {
            'use strict';
            r.d(t, { BL: () => d, Gv: () => u, L5: () => c });
            var s = r(53548),
                n = typeof window > 'u',
                i = !n,
                { innerWidth: o = 0, innerHeight: l = 0 } = n ? {} : window,
                a = { threshold: 0, preflightCheck: !0 };
            function c(e, t = 'data-intersection-property-id') {
                return e?.getAttribute?.(t) ?? e.attributes[0];
            }
            function u(e, t) {
                let r = new IntersectionObserver((t) => {
                    t.forEach((t) => {
                        e(t, r);
                    });
                }, t);
                return r;
            }
            function d(e, t, r) {
                let [{ freezeOnceVisible: d, preflightCheck: h, ...p }, f = !1] = 'boolean' == typeof t || void 0 === t ? [a, t] : [{ ...a, ...t }, r],
                    [m, _] = (0, s.useState)({}),
                    v = (0, s.useRef)(new Set()),
                    g = (0, s.useMemo)(
                        () =>
                            f || n
                                ? null
                                : u((e) => {
                                      let t = c(e.target);
                                      if (t && g) {
                                          if (v.current.has(t)) return;
                                          (_((r) => ({ ...r, [t]: { isIntersecting: e.isIntersecting } })),
                                              d && e.isIntersecting && (v.current.add(t), g.unobserve(e.target)));
                                      }
                                  }, p),
                        [f],
                    );
                return (
                    i &&
                        (0, s.useLayoutEffect)(
                            () => (
                                g &&
                                    !f &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                h &&
                                                (t = (function (e) {
                                                    let { top: t, right: r, bottom: s, left: n } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= l) || (s >= 0 && s <= l)) && ((n >= 0 && n <= o) || (r >= 0 && r <= o));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                _((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || g.observe(e.current);
                                        }
                                    }),
                                () => {
                                    g && g.disconnect();
                                }
                            ),
                            [f, g, e.length],
                        ),
                    m
                );
            }
        },
        1812: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => s });
            let s = (0, r(12284).A)(Object.getPrototypeOf, Object);
        },
        1952: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => o });
            var s = r(12540),
                n = r(88800),
                i = {
                    root: '_root_7jbnn_1',
                    root_active: '_root_active_7jbnn_12',
                    'gradient-horizontal': '_gradient-horizontal_7jbnn_1',
                    root_radius_xs: '_root_radius_xs_7jbnn_20',
                    root_radius_s: '_root_radius_s_7jbnn_23',
                    root_radius_m: '_root_radius_m_7jbnn_26',
                    root_radius_l: '_root_radius_l_7jbnn_29',
                    root_radius_xl: '_root_radius_xl_7jbnn_32',
                    root_radius_xxl: '_root_radius_xxl_7jbnn_35',
                    root_radius_xxxl: '_root_radius_xxxl_7jbnn_38',
                    root_radius_round: '_root_radius_round_7jbnn_41',
                };
            function o(e) {
                let { isActive: t, className: r, radius: o = 'm', width: l, height: a, children: c, ...u } = e,
                    d = {};
                return (
                    void 0 !== l && (d.width = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    void 0 !== a && (d.height = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    (0, n.jsx)('div', {
                        className: (0, s.t)(i.root, i['root_radius_'.concat(o)], { [i.root_active]: t }, r),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ...u,
                        style: d,
                        children: c,
                    })
                );
            }
        },
        2111: (e, t, r) => {
            'use strict';
            var s, n;
            (r.d(t, { n: () => n, o: () => s }),
                (function (e) {
                    ((e.ARTIST = 'artist'),
                        (e.ALBUM = 'album'),
                        (e.TRACK = 'track'),
                        (e.PLAYLIST = 'playlist'),
                        (e.USER = 'user'),
                        (e.VIDEO = 'video'),
                        (e.CLIP = 'clip'),
                        (e.PODCAST = 'podcast'),
                        (e.PODCAST_EPISODE = 'podcast_episode'),
                        (e.WAVE = 'wave'),
                        (e.GENRE = 'genre'),
                        (e.SEARCH_PAGE = 'search-page'));
                })(s || (s = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.FRIDGE = 'fridge'), (e.NAVIGATE = 'navigate'), (e.LIKE = 'like'));
                })(n || (n = {})));
        },
        4199: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => c });
            var s = r(17160),
                n = r(55234),
                i = r(19642),
                o = r(30918),
                l = r(63726);
            let a = function (e, t, r, a) {
                    if (!(0, o.A)(e)) return e;
                    t = (0, n.A)(t, e);
                    for (var c = -1, u = t.length, d = u - 1, h = e; null != h && ++c < u;) {
                        var p = (0, l.A)(t[c]),
                            f = r;
                        if ('__proto__' === p || 'constructor' === p || 'prototype' === p) break;
                        if (c != d) {
                            var m = h[p];
                            void 0 === (f = a ? a(m, p, h) : void 0) && (f = (0, o.A)(m) ? m : (0, i.A)(t[c + 1]) ? [] : {});
                        }
                        ((0, s.A)(h, p, f), (h = h[p]));
                    }
                    return e;
                },
                c = function (e, t, r) {
                    return null == e ? e : a(e, t, r);
                };
        },
        5836: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { J: () => s }),
                (function (e) {
                    ((e.OWN = 'OWN'), (e.UGC = 'UGC'), (e.OWN_REPLACED_TO_UGC = 'OWN_REPLACED_TO_UGC'), (e.EXTERNAL = 'EXTERNAL'));
                })(s || (s = {})));
        },
        6740: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => l });
            var s = r(86407),
                n = r(1812),
                i = r(88141),
                o = r(24954);
            let l = Object.getOwnPropertySymbols
                ? function (e) {
                      for (var t = []; e;) ((0, s.A)(t, (0, i.A)(e)), (e = (0, n.A)(e)));
                      return t;
                  }
                : o.A;
        },
        7600: (e, t, r) => {
            'use strict';
            r.d(t, { S: () => a });
            var s = r(53548),
                n = r(58779),
                i = r(51360),
                o = r(74304),
                l = r(61647);
            let a = (0, n.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, o.w)(),
                    r = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        r &&
                        r.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        7887: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { E: () => s }),
                (function (e) {
                    ((e.KIDS = 'kids'), (e.BOOKMATE = 'bookmate'));
                })(s || (s = {})));
        },
        9453: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => d });
            var s = r(51338),
                n = r(52611),
                i = r(88710),
                o = r(44073),
                l = 1 / 0,
                a = s.A ? s.A.prototype : void 0,
                c = a ? a.toString : void 0;
            let u = function e(t) {
                    if ('string' == typeof t) return t;
                    if ((0, i.A)(t)) return (0, n.A)(t, e) + '';
                    if ((0, o.A)(t)) return c ? c.call(t) : '';
                    var r = t + '';
                    return '0' == r && 1 / t == -l ? '-0' : r;
                },
                d = function (e) {
                    return null == e ? '' : u(e);
                };
        },
        10889: (e, t, r) => {
            'use strict';
            r.d(t, { C: () => i });
            var s = r(25005),
                n = r(53548),
                i = ({ isEnabled: e = !0, onClick: t, shouldStartFromUnscale: r }) => {
                    let { state: i, toggleFalse: o, toggleTrue: l } = (0, s.e)(!1),
                        { state: a, toggleFalse: c, toggleTrue: u } = (0, s.e)(!1),
                        d = (0, n.useCallback)(
                            (s) => {
                                (t?.(s), e && (r ? u() : l()), s.stopPropagation(), s.preventDefault());
                            },
                            [e, t, r, l, u],
                        );
                    return {
                        handleAnimationEnd: (0, n.useCallback)(() => {
                            (o(), c());
                        }, [o, c]),
                        handleClick: d,
                        scaleAnimation: i,
                        unscaleAnimation: a,
                    };
                };
        },
        12501: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => l });
            var s = r(88710),
                n = r(44073),
                i = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
                o = /^\w*$/;
            let l = function (e, t) {
                if ((0, s.A)(e)) return !1;
                var r = typeof e;
                return !!('number' == r || 'symbol' == r || 'boolean' == r || null == e || (0, n.A)(e)) || o.test(e) || !i.test(e) || (null != t && e in Object(t));
            };
        },
        14567: (e, t) => {
            (e.exports = function (e, t, s, n) {
                return JSON.stringify(e, r(t, n), s);
            }).getSerialize = r;
            function r(e, t) {
                var r = [],
                    s = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return r[0] === t ? '[Circular ~]' : '[Circular ~.' + s.slice(0, r.indexOf(t)).join('.') + ']';
                        }),
                    function (n, i) {
                        if (r.length > 0) {
                            var o = r.indexOf(this);
                            (~o ? r.splice(o + 1) : r.push(this), ~o ? s.splice(o, 1 / 0, n) : s.push(n), ~r.indexOf(i) && (i = t.call(this, n, i)));
                        } else r.push(i);
                        return null == e ? i : e.call(this, n, i);
                    }
                );
            }
        },
        14902: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => o });
            var s = r(12540),
                n = r(88800),
                i = { root: '_root_1g2z9_1', horizontal: '_horizontal_1g2z9_7', hasLabel: '_hasLabel_1g2z9_10', vertical: '_vertical_1g2z9_14' },
                o = ({ className: e, orientation: t = 'horizontal', children: r, ...o }) => {
                    let l = r && (0, n.jsx)('span', { children: r });
                    return (0, n.jsx)('div', {
                        className: (0, s.t)(i.root, { [i[t]]: t, [i.hasLabel]: l }, e),
                        ...o,
                        role: 'separator',
                        'aria-orientation': t,
                        children: l,
                    });
                };
        },
        14965: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => s });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: r = 'E_INTERNAL', data: n = {}, ...i } = t,
                        o = e || 'Internal error';
                    (super(o, i), (this.message = o), (this.code = r), (this.data = n), (this.stack = Error(o).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
        },
        16992: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => a });
            var s = r(95958),
                n = r(3176),
                i = r(50273),
                o = r(57276);
            let l = function (e) {
                if (!(0, i.A)(e)) return !1;
                var t = (0, n.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, o.A)(e));
            };
            function a(e, t) {
                let r = ((e) => {
                        try {
                            return l(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    n = { [s.R8]: r.message };
                return ('code' in r && ('string' == typeof r.code || 'number' == typeof r.code) && (n[s.Vj] = r.code), [{ name: r.name, message: e, stack: r.stack }, n]);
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
        17160: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => o });
            var s = r(83367),
                n = r(44815),
                i = Object.prototype.hasOwnProperty;
            let o = function (e, t, r) {
                var o = e[t];
                (i.call(e, t) && (0, n.A)(o, r) && (void 0 !== r || t in e)) || (0, s.A)(e, t, r);
            };
        },
        17533: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => d });
            var s = r(53548),
                n = r(97342),
                i = r(58779),
                o = r(21450),
                l = r(98504),
                a = r(64179),
                c = r(21646),
                u = r(61647);
            let d = (0, i.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(o.I),
                    { hash: t } = (0, a.g)(),
                    { screen: r, tab: i } = (0, c.j)();
                return (0, u.c)((s) => {
                    e &&
                        r &&
                        void 0 !== t &&
                        (0, n.rw)(e, {
                            ...s,
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            skeletonId: r.skeletonId,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            ...(i ?? l.Ve),
                        });
                });
            });
        },
        19388: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { f: () => s }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(s || (s = {})));
        },
        19840: (e, t, r) => {
            'use strict';
            (r.d(t, { G: () => n }), r(46606));
            var s = r(91136);
            class n extends s.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        23877: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { Q: () => n, c: () => s }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(s || (s = {})));
            let n = { [s.ERROR]: 'error', [s.WARNING]: 'warn', [s.INFO]: 'info', [s.DEBUG]: 'debug', [s.TRACE]: 'trace' };
        },
        24117: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            var s = r(55234),
                n = r(63726);
            let i = function (e, t) {
                t = (0, s.A)(t, e);
                for (var r = 0, i = t.length; null != e && r < i;) e = e[(0, n.A)(t[r++])];
                return r && r == i ? e : void 0;
            };
        },
        24792: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => p, m: () => m });
            var s = r(12540),
                n = r(24767),
                i = r(53548),
                o = r(98742),
                l = r(88800),
                a = r(87819),
                c = r(85364),
                u = r(12485),
                d = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                h = (e) => {
                    let { className: t, children: r, arrow: o, rootNode: c, forwardRef: u, text: h, ...p } = e;
                    return (0, l.jsx)(a.XF, {
                        root: c,
                        children: (0, l.jsxs)('div', {
                            className: (0, s.t)(d.root, t),
                            ref: u,
                            ...p,
                            children: [
                                (0, i.isValidElement)(o) && o,
                                (0, l.jsx)(n.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: d.text, children: null != r ? r : h }),
                            ],
                        }),
                    });
                },
                p = (0, i.forwardRef)((e, t) => (0, l.jsx)(h, { forwardRef: t, ...e })),
                f = { delay: { open: 200, close: 0 } },
                m = (e) => {
                    let { enableAriaDescribedby: t = !1, text: r, children: s, referenceRef: n, ...d } = e,
                        [h, m] = Array.isArray(s) ? s : [s],
                        _ = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: r = 'top',
                                    open: s,
                                    onOpenChange: n,
                                    isHoverEnabled: o = !0,
                                    isFocusEnabled: d = !0,
                                    offsetOptions: h,
                                    flipOptions: p = {},
                                    shiftOptions: m = {},
                                    hoverSettings: _ = f,
                                    enabled: v = !0,
                                    arrowProps: g,
                                } = e,
                                [b, A] = (0, i.useState)(t),
                                E = (0, i.useRef)(null),
                                I = null != s ? s : b,
                                y = null != n ? n : A,
                                O = (0, a.we)({
                                    placement: r,
                                    open: I,
                                    onOpenChange: y,
                                    whileElementsMounted: c.ll,
                                    middleware: [(0, u.cY)(h), (0, u.UU)({ crossAxis: r.includes('-'), ...p }), (0, u.BN)(m), (0, u.UE)({ element: E }), (0, u.jD)()],
                                }),
                                S = O.context,
                                x = (0, a.Mk)(S, { move: !1, enabled: o && v, ..._ }),
                                C = (0, a.iQ)(S, { enabled: d && v }),
                                T = (0, a.s9)(S),
                                w = (0, a.It)(S, { role: 'tooltip' }),
                                j = (0, a.bv)([x, C, T, w]),
                                N = (0, i.useMemo)(() => {
                                    if (g) return (0, l.jsx)(a.ie, { ref: E, context: O.context, ...g });
                                }, [g, O.context]);
                            return (0, i.useMemo)(() => {
                                var e;
                                return { open: I, setOpen: y, arrow: N, referenceHidden: null == (e = O.middlewareData.hide) ? void 0 : e.referenceHidden, ...j, ...O };
                            }, [I, y, N, j, O]);
                        })(d),
                        v = (0, i.useId)(),
                        g = (0, i.useId)(),
                        b = (0, i.useId)(),
                        A = (0, a.SV)([_.refs.setReference, n]);
                    return (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, i.cloneElement)(h, { ref: A, ...(t ? { 'aria-describedby': v } : {}), ..._.getReferenceProps(), ...(0, o.OZ)(d), key: g }),
                            _.context.open
                                ? (0, i.cloneElement)(null != m ? m : (0, l.jsx)(p, {}), {
                                      ref: _.refs.setFloating,
                                      style: { ..._.floatingStyles, visibility: _.referenceHidden ? 'hidden' : 'visible' },
                                      text: r,
                                      arrow: _.arrow,
                                      ...(t ? { id: v } : {}),
                                      ..._.getFloatingProps(),
                                      key: b,
                                  })
                                : null,
                        ],
                    });
                };
        },
        26630: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            var s = r(51286);
            let n = function (e, t) {
                var r = t ? (0, s.A)(e.buffer) : e.buffer;
                return new e.constructor(r, e.byteOffset, e.length);
            };
        },
        31266: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => u });
            var s = r(88800),
                n = r(53548),
                i = r(58779),
                o = r(68573),
                l = r(86722),
                a = r(51360);
            let c = (e, t, r) => {
                    let s = e.createBlockViewSession(),
                        n = !1;
                    return { claimLoadedSession: () => (n ? null : ((n = !0), s)), client: e, identity: t, loadedSession: s, screenSession: r };
                },
                u = (0, i.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: r, blockPosY: i, blockType: u, children: d, objectsCount: h }) => {
                        let p = (0, a.N)(),
                            f = (0, n.useContext)(o.k)?.session,
                            m = [e, u, r, i].join(':'),
                            [_, v] = (0, n.useState)(() => c(p, m, f));
                        (_.client !== p || _.identity !== m || _.screenSession !== f) && v(c(p, m, f));
                        let g = (0, n.useMemo)(
                            () => ({
                                claimLoadedSession: _.claimLoadedSession,
                                loadedSession: _.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: r, blockPosY: i, blockType: u, objectsCount: h },
                            }),
                            [e, t, r, i, u, h, _.claimLoadedSession, _.loadedSession],
                        );
                        return (0, s.jsx)(l.p, { value: g, children: d });
                    },
                );
        },
        33396: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            var s = r(50502);
            let n = function (e) {
                return (0, s.A)(e, 5);
            };
        },
        37848: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => p });
            var s = r(88800),
                n = r(53548),
                i = r(68573),
                o = r(58779),
                l = r(51360),
                a = r(80822),
                c = r(97342),
                u = r(64179);
            let d = new WeakMap();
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
                        d.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                r = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                s = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                r();
                                            } finally {
                                                ((t = !1), e.length > 0 && s());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (r(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), s());
                                },
                            };
                        })();
                    (d.set(t, r), (this.queue = r));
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
            let p = (0, o.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...r }) => {
                    let o = (0, l.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            r,
                        ),
                        [p, f] = (0, n.useState)(() => {
                            let e = new h(o.createScreenSession().screenViewUuid, o);
                            return { client: o, input: r, isReady: d, scope: d ? o.createScreenScope(r, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: r, to: s }) => {
                            let { hash: i } = (0, u.g)(),
                                o = (0, n.useRef)(void 0);
                            (0, n.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === o.current) {
                                    let { href: e, search: t } = window.location;
                                    o.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let n = o.current;
                                n &&
                                    r &&
                                    i &&
                                    ((o.current = null),
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: s,
                                        hash: i,
                                        deepLink: n,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, i, r, s]);
                        })({ client: o, enabled: t, isScreenReady: d, to: r.pageId }),
                        p.client !== o || p.input.pageId !== r.pageId || p.input.skeletonId !== r.skeletonId)
                    ) {
                        let t = new h(o.createScreenSession().screenViewUuid, o),
                            n = { client: o, input: r, isReady: d, scope: d ? o.createScreenScope(r, t) : null, session: t };
                        return (f(n), (0, s.jsx)(i.k, { value: n, children: e }));
                    }
                    if (
                        p.isReady !== d ||
                        p.input.mainObjectType !== r.mainObjectType ||
                        p.input.mainObjectId !== r.mainObjectId ||
                        p.input.displayReasonId !== r.displayReasonId ||
                        p.input.pageIdForFrom !== r.pageIdForFrom ||
                        p.input.pagePlacement !== r.pagePlacement ||
                        p.input.pageStyle !== r.pageStyle
                    ) {
                        let t = { ...p, input: r, isReady: d, scope: d ? o.createScreenScope(r, p.session) : null };
                        return (f(t), (0, s.jsx)(i.k, { value: t, children: e }));
                    }
                    return (0, s.jsx)(i.k, { value: p, children: e });
                },
            );
        },
        41039: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { Q: () => s }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(s || (s = {})));
        },
        41321: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            var s = r(2374),
                n = 'object' == typeof exports && exports && !exports.nodeType && exports,
                i = n && 'object' == typeof module && module && !module.nodeType && module,
                o = i && i.exports === n ? s.A.Buffer : void 0,
                l = o ? o.allocUnsafe : void 0;
            let a = function (e, t) {
                if (t) return e.slice();
                var r = e.length,
                    s = l ? l(r) : new e.constructor(r);
                return (e.copy(s), s);
            };
        },
        41747: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { O: () => s }),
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
                })(s || (s = {})));
        },
        44084: (e, t, r) => {
            'use strict';
            r.d(t, { r: () => i });
            var s = r(23877),
                n = r(74021);
            class i extends n.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= s.c.INFO && this.logToConsole(s.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= s.c.DEBUG && this.logToConsole(s.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= s.c.TRACE && this.logToConsole(s.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= s.c.WARNING && this.logToConsole(s.c.WARNING, e, t), this.sendToErrorBooster(s.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= s.c.ERROR && this.logToConsole(s.c.ERROR, e, t), this.sendToErrorBooster(s.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(s.c.INFO, e, t);
                }
                logToConsole(e, t, r) {
                    if (this.disableLogToConsole) return;
                    let n = s.Q[e];
                    console[n](...this.formatMessage(e, t, r));
                }
                sendToErrorBooster(e, t, r) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: r ? this.obfuscateData({ ...this.additionalData, ...r }) : {} } });
                }
            }
        },
        45170: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => u });
            var s = r(87070),
                n = r(30918),
                i = r(66888);
            let o = function (e) {
                var t = [];
                if (null != e) for (var r in Object(e)) t.push(r);
                return t;
            };
            var l = Object.prototype.hasOwnProperty;
            let a = function (e) {
                if (!(0, n.A)(e)) return o(e);
                var t = (0, i.A)(e),
                    r = [];
                for (var s in e) ('constructor' == s && (t || !l.call(e, s))) || r.push(s);
                return r;
            };
            var c = r(83169);
            let u = function (e) {
                return (0, c.A)(e) ? (0, s.A)(e, !0) : a(e);
            };
        },
        45361: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { w: () => s }), ((s || (s = {})).SMART_PREVIEW = 'smart_preview'));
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
        46640: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => a });
            var s = r(53548),
                n = r(58779),
                i = r(51360),
                o = r(74304),
                l = r(61647);
            let a = (0, n.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, o.w)(),
                    r = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object && r && r.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        50502: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => V });
            var s = r(28379);
            let n = function (e, t) {
                for (var r = -1, s = null == e ? 0 : e.length; ++r < s && !1 !== t(e[r], r, e););
                return e;
            };
            var i = r(17160),
                o = r(64724),
                l = r(14351),
                a = r(45170),
                c = r(41321),
                u = r(92520),
                d = r(88141),
                h = r(6740),
                p = r(33781),
                f = r(85810),
                m = r(22055),
                _ = Object.prototype.hasOwnProperty;
            let v = function (e) {
                var t = e.length,
                    r = new e.constructor(t);
                return (t && 'string' == typeof e[0] && _.call(e, 'index') && ((r.index = e.index), (r.input = e.input)), r);
            };
            var g = r(51286);
            let b = function (e, t) {
                var r = t ? (0, g.A)(e.buffer) : e.buffer;
                return new e.constructor(r, e.byteOffset, e.byteLength);
            };
            var A = /\w*$/;
            let E = function (e) {
                var t = new e.constructor(e.source, A.exec(e));
                return ((t.lastIndex = e.lastIndex), t);
            };
            var I = r(51338),
                y = I.A ? I.A.prototype : void 0,
                O = y ? y.valueOf : void 0,
                S = r(26630);
            let x = function (e, t, r) {
                var s = e.constructor;
                switch (t) {
                    case '[object ArrayBuffer]':
                        return (0, g.A)(e);
                    case '[object Boolean]':
                    case '[object Date]':
                        return new s(+e);
                    case '[object DataView]':
                        return b(e, r);
                    case '[object Float32Array]':
                    case '[object Float64Array]':
                    case '[object Int8Array]':
                    case '[object Int16Array]':
                    case '[object Int32Array]':
                    case '[object Uint8Array]':
                    case '[object Uint8ClampedArray]':
                    case '[object Uint16Array]':
                    case '[object Uint32Array]':
                        return (0, S.A)(e, r);
                    case '[object Map]':
                    case '[object Set]':
                        return new s();
                    case '[object Number]':
                    case '[object String]':
                        return new s(e);
                    case '[object RegExp]':
                        return E(e);
                    case '[object Symbol]':
                        return O ? Object(O.call(e)) : {};
                }
            };
            var C = r(64824),
                T = r(88710),
                w = r(61759),
                j = r(50273),
                N = r(21022),
                k = r(15966),
                R = k.A && k.A.isMap,
                L = R
                    ? (0, N.A)(R)
                    : function (e) {
                          return (0, j.A)(e) && '[object Map]' == (0, m.A)(e);
                      },
                M = r(30918),
                P = k.A && k.A.isSet,
                D = P
                    ? (0, N.A)(P)
                    : function (e) {
                          return (0, j.A)(e) && '[object Set]' == (0, m.A)(e);
                      },
                B = '[object Arguments]',
                z = '[object Function]',
                F = '[object Object]',
                U = {};
            ((U[B] =
                U['[object Array]'] =
                U['[object ArrayBuffer]'] =
                U['[object DataView]'] =
                U['[object Boolean]'] =
                U['[object Date]'] =
                U['[object Float32Array]'] =
                U['[object Float64Array]'] =
                U['[object Int8Array]'] =
                U['[object Int16Array]'] =
                U['[object Int32Array]'] =
                U['[object Map]'] =
                U['[object Number]'] =
                U[F] =
                U['[object RegExp]'] =
                U['[object Set]'] =
                U['[object String]'] =
                U['[object Symbol]'] =
                U['[object Uint8Array]'] =
                U['[object Uint8ClampedArray]'] =
                U['[object Uint16Array]'] =
                U['[object Uint32Array]'] =
                    !0),
                (U['[object Error]'] = U[z] = U['[object WeakMap]'] = !1));
            let V = function e(t, r, _, g, b, A) {
                var E,
                    I = 1 & r,
                    y = 2 & r,
                    O = 4 & r;
                if ((_ && (E = b ? _(t, g, b, A) : _(t)), void 0 !== E)) return E;
                if (!(0, M.A)(t)) return t;
                var S = (0, T.A)(t);
                if (S) {
                    if (((E = v(t)), !I)) return (0, u.A)(t, E);
                } else {
                    var j,
                        N,
                        k,
                        R,
                        P = (0, m.A)(t),
                        V = P == z || '[object GeneratorFunction]' == P;
                    if ((0, w.A)(t)) return (0, c.A)(t, I);
                    if (P == F || P == B || (V && !b)) {
                        if (((E = y || V ? {} : (0, C.A)(t)), !I))
                            return y
                                ? ((N = (j = E) && (0, o.A)(t, (0, a.A)(t), j)), (0, o.A)(t, (0, h.A)(t), N))
                                : ((R = (k = E) && (0, o.A)(t, (0, l.A)(t), k)), (0, o.A)(t, (0, d.A)(t), R));
                    } else {
                        if (!U[P]) return b ? t : {};
                        E = x(t, P, I);
                    }
                }
                A || (A = new s.A());
                var G = A.get(t);
                if (G) return G;
                (A.set(t, E),
                    D(t)
                        ? t.forEach(function (s) {
                              E.add(e(s, r, _, s, t, A));
                          })
                        : L(t) &&
                          t.forEach(function (s, n) {
                              E.set(n, e(s, r, _, n, t, A));
                          }));
                var W = O ? (y ? f.A : p.A) : y ? a.A : l.A,
                    X = S ? void 0 : W(t);
                return (
                    n(X || t, function (s, n) {
                        (X && (s = t[(n = s)]), (0, i.A)(E, n, e(s, r, _, n, t, A)));
                    }),
                    E
                );
            };
        },
        50524: (e, t, r) => {
            'use strict';
            r.d(t, { q: () => l });
            var s = r(12540),
                n = r(53548),
                i = r(88800),
                o = {
                    wrapper: '_wrapper_y8x8a_1',
                    fullCircle: '_fullCircle_y8x8a_5',
                    progressCircle: '_progressCircle_y8x8a_10',
                    progressCircle_withRoundStroke: '_progressCircle_withRoundStroke_y8x8a_15',
                },
                l = (e) => {
                    let {
                            className: t,
                            value: r,
                            max: l = 100,
                            size: a = 14,
                            strokeWidth: c = 2,
                            withRoundStroke: u,
                            'aria-valuetext': d,
                            'aria-busy': h,
                            progressCircleClassName: p,
                            fullCircleClassName: f,
                            ...m
                        } = e,
                        _ = (a - c) / 2,
                        v = _ + c / 2,
                        g = 2 * Math.PI * _,
                        b = 0.25 * g,
                        A = (0, n.useMemo)(() => {
                            let e = Math.max(Math.min(r, l), 0) / l;
                            return ''.concat(e * g, ' ').concat((1 - e) * g);
                        }, [l, r, g]);
                    return (0, i.jsx)('div', {
                        'aria-busy': h,
                        className: t,
                        'aria-valuetext': d,
                        role: 'progressbar',
                        'aria-valuemin': 0,
                        'aria-valuemax': l,
                        'aria-valuenow': r,
                        'data-test-id': m['data-test-id'],
                        children: (0, i.jsxs)('svg', {
                            className: o.wrapper,
                            width: a,
                            height: a,
                            viewBox: '0 0 '.concat(a, ' ').concat(a),
                            children: [
                                (0, i.jsx)('circle', { className: (0, s.t)(o.fullCircle, f), r: _, strokeWidth: c, cx: v, cy: v, role: 'presentation' }),
                                (0, i.jsx)('circle', {
                                    className: (0, s.t)(o.progressCircle, { [o.progressCircle_withRoundStroke]: u }, p),
                                    r: _,
                                    strokeWidth: c,
                                    cx: v,
                                    cy: v,
                                    strokeDashoffset: b,
                                    strokeDasharray: A,
                                    role: 'presentation',
                                }),
                            ],
                        }),
                    });
                };
        },
        51286: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            var s = r(21991);
            let n = function (e) {
                var t = new e.constructor(e.byteLength);
                return (new s.A(t).set(new s.A(e)), t);
            };
        },
        52104: (e, t, r) => {
            'use strict';
            r.d(t, { g: () => a });
            var s = r(53548),
                n = r(58779),
                i = r(51360),
                o = r(74304),
                l = r(61647);
            let a = (0, n.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, o.w)(),
                    r = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
                    r?.started();
                });
            });
        },
        52611: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => s });
            let s = function (e, t) {
                for (var r = -1, s = null == e ? 0 : e.length, n = Array(s); ++r < s;) n[r] = t(e[r], r, e);
                return n;
            };
        },
        55234: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => d });
            var s = r(88710),
                n = r(12501),
                i = r(69579);
            function o(e, t) {
                if ('function' != typeof e || (null != t && 'function' != typeof t)) throw TypeError('Expected a function');
                var r = function () {
                    var s = arguments,
                        n = t ? t.apply(this, s) : s[0],
                        i = r.cache;
                    if (i.has(n)) return i.get(n);
                    var o = e.apply(this, s);
                    return ((r.cache = i.set(n, o) || i), o);
                };
                return ((r.cache = new (o.Cache || i.A)()), r);
            }
            o.Cache = i.A;
            var l = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
                a = /\\(\\)?/g,
                c = (function (e) {
                    var t = o(e, function (e) {
                            return (500 === r.size && r.clear(), e);
                        }),
                        r = t.cache;
                    return t;
                })(function (e) {
                    var t = [];
                    return (
                        46 === e.charCodeAt(0) && t.push(''),
                        e.replace(l, function (e, r, s, n) {
                            t.push(s ? n.replace(a, '$1') : r || e);
                        }),
                        t
                    );
                }),
                u = r(9453);
            let d = function (e, t) {
                return (0, s.A)(e) ? e : (0, n.A)(e, t) ? [e] : c((0, u.A)(e));
            };
        },
        56949: (e, t, r) => {
            'use strict';
            r.d(t, { Te: () => y, XW: () => O });
            var s = r(53548),
                n = r(53405);
            function i(e, t, r) {
                let s,
                    n = r.initialDeps ?? [];
                function i() {
                    var i, o, l, a;
                    let c, u;
                    r.key && (null == (i = r.debug) ? void 0 : i.call(r)) && (c = Date.now());
                    let d = e();
                    if (!(d.length !== n.length || d.some((e, t) => n[t] !== e))) return s;
                    if (
                        ((n = d),
                        r.key && (null == (o = r.debug) ? void 0 : o.call(r)) && (u = Date.now()),
                        (s = t(...d)),
                        r.key && (null == (l = r.debug) ? void 0 : l.call(r)))
                    ) {
                        let e = Math.round((Date.now() - c) * 100) / 100,
                            t = Math.round((Date.now() - u) * 100) / 100,
                            s = t / 16,
                            n = (e, t) => {
                                for (e = String(e); e.length < t;) e = ' ' + e;
                                return e;
                            };
                        console.info(
                            `%c⏱ ${n(t, 5)} /${n(e, 5)} ms`,
                            `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * s, 120))}deg 100% 31%);`,
                            null == r ? void 0 : r.key,
                        );
                    }
                    return (null == (a = null == r ? void 0 : r.onChange) || a.call(r, s), s);
                }
                return (
                    (i.updateDeps = (e) => {
                        n = e;
                    }),
                    i
                );
            }
            function o(e, t) {
                if (void 0 !== e) return e;
                throw Error(`Unexpected undefined${t ? `: ${t}` : ''}`);
            }
            let l = (e, t, r) => {
                    let s;
                    return function (...n) {
                        (e.clearTimeout(s), (s = e.setTimeout(() => t.apply(this, n), r)));
                    };
                },
                a = (e) => e,
                c = (e) => {
                    let t = Math.max(e.startIndex - e.overscan, 0),
                        r = Math.min(e.endIndex + e.overscan, e.count - 1),
                        s = [];
                    for (let e = t; e <= r; e++) s.push(e);
                    return s;
                },
                u = (e, t) => {
                    let r = e.scrollElement;
                    if (!r) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let n = (e) => {
                        let { width: r, height: s } = e;
                        t({ width: Math.round(r), height: Math.round(s) });
                    };
                    if ((n(r.getBoundingClientRect()), !s.ResizeObserver)) return () => {};
                    let i = new s.ResizeObserver((t) => {
                        let s = () => {
                            let e = t[0];
                            if (null == e ? void 0 : e.borderBoxSize) {
                                let t = e.borderBoxSize[0];
                                if (t) return void n({ width: t.inlineSize, height: t.blockSize });
                            }
                            n(r.getBoundingClientRect());
                        };
                        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(s) : s();
                    });
                    return (
                        i.observe(r, { box: 'border-box' }),
                        () => {
                            i.unobserve(r);
                        }
                    );
                },
                d = { passive: !0 },
                h = (e, t) => {
                    let r = e.scrollElement;
                    if (!r) return;
                    let s = () => {
                        t({ width: r.innerWidth, height: r.innerHeight });
                    };
                    return (
                        s(),
                        r.addEventListener('resize', s, d),
                        () => {
                            r.removeEventListener('resize', s);
                        }
                    );
                },
                p = 'undefined' == typeof window || 'onscrollend' in window,
                f = (e, t) => {
                    let r = e.scrollElement;
                    if (!r) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let n = 0,
                        i =
                            e.options.useScrollendEvent && p
                                ? () => void 0
                                : l(
                                      s,
                                      () => {
                                          t(n, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        o = (s) => () => {
                            let { horizontal: o, isRtl: l } = e.options;
                            ((n = o ? r.scrollLeft * ((l && -1) || 1) : r.scrollTop), i(), t(n, s));
                        },
                        a = o(!0),
                        c = o(!1);
                    (c(), r.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && p;
                    return (
                        u && r.addEventListener('scrollend', c, d),
                        () => {
                            (r.removeEventListener('scroll', a), u && r.removeEventListener('scrollend', c));
                        }
                    );
                },
                m = (e, t) => {
                    let r = e.scrollElement;
                    if (!r) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let n = 0,
                        i =
                            e.options.useScrollendEvent && p
                                ? () => void 0
                                : l(
                                      s,
                                      () => {
                                          t(n, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        o = (s) => () => {
                            ((n = r[e.options.horizontal ? 'scrollX' : 'scrollY']), i(), t(n, s));
                        },
                        a = o(!0),
                        c = o(!1);
                    (c(), r.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && p;
                    return (
                        u && r.addEventListener('scrollend', c, d),
                        () => {
                            (r.removeEventListener('scroll', a), u && r.removeEventListener('scrollend', c));
                        }
                    );
                },
                _ = (e, t, r) => {
                    if (null == t ? void 0 : t.borderBoxSize) {
                        let e = t.borderBoxSize[0];
                        if (e) return Math.round(e[r.options.horizontal ? 'inlineSize' : 'blockSize']);
                    }
                    return Math.round(e.getBoundingClientRect()[r.options.horizontal ? 'width' : 'height']);
                },
                v = (e, { adjustments: t = 0, behavior: r }, s) => {
                    var n, i;
                    null == (i = null == (n = s.scrollElement) ? void 0 : n.scrollTo) || i.call(n, { [s.options.horizontal ? 'left' : 'top']: e + t, behavior: r });
                },
                g = (e, { adjustments: t = 0, behavior: r }, s) => {
                    var n, i;
                    null == (i = null == (n = s.scrollElement) ? void 0 : n.scrollTo) || i.call(n, { [s.options.horizontal ? 'left' : 'top']: e + t, behavior: r });
                };
            class b {
                constructor(e) {
                    ((this.unsubs = []),
                        (this.scrollElement = null),
                        (this.targetWindow = null),
                        (this.isScrolling = !1),
                        (this.scrollToIndexTimeoutId = null),
                        (this.measurementsCache = []),
                        (this.itemSizeCache = new Map()),
                        (this.pendingMeasuredCacheIndexes = []),
                        (this.scrollRect = null),
                        (this.scrollOffset = null),
                        (this.scrollDirection = null),
                        (this.scrollAdjustments = 0),
                        (this.elementsCache = new Map()),
                        (this.observer = (() => {
                            let e = null,
                                t = () =>
                                    e ||
                                    (this.targetWindow && this.targetWindow.ResizeObserver
                                        ? (e = new this.targetWindow.ResizeObserver((e) => {
                                              e.forEach((e) => {
                                                  let t = () => {
                                                      this._measureElement(e.target, e);
                                                  };
                                                  this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t();
                                              });
                                          }))
                                        : null);
                            return {
                                disconnect: () => {
                                    var r;
                                    (null == (r = t()) || r.disconnect(), (e = null));
                                },
                                observe: (e) => {
                                    var r;
                                    return null == (r = t()) ? void 0 : r.observe(e, { box: 'border-box' });
                                },
                                unobserve: (e) => {
                                    var r;
                                    return null == (r = t()) ? void 0 : r.unobserve(e);
                                },
                            };
                        })()),
                        (this.range = null),
                        (this.setOptions = (e) => {
                            (Object.entries(e).forEach(([t, r]) => {
                                void 0 === r && delete e[t];
                            }),
                                (this.options = {
                                    debug: !1,
                                    initialOffset: 0,
                                    overscan: 1,
                                    paddingStart: 0,
                                    paddingEnd: 0,
                                    scrollPaddingStart: 0,
                                    scrollPaddingEnd: 0,
                                    horizontal: !1,
                                    getItemKey: a,
                                    rangeExtractor: c,
                                    onChange: () => {},
                                    measureElement: _,
                                    initialRect: { width: 0, height: 0 },
                                    scrollMargin: 0,
                                    gap: 0,
                                    indexAttribute: 'data-index',
                                    initialMeasurementsCache: [],
                                    lanes: 1,
                                    isScrollingResetDelay: 150,
                                    enabled: !0,
                                    isRtl: !1,
                                    useScrollendEvent: !1,
                                    useAnimationFrameWithResizeObserver: !1,
                                    ...e,
                                }));
                        }),
                        (this.notify = (e) => {
                            var t, r;
                            null == (r = (t = this.options).onChange) || r.call(t, this, e);
                        }),
                        (this.maybeNotify = i(
                            () => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]),
                            (e) => {
                                this.notify(e);
                            },
                            {
                                key: !1,
                                debug: () => this.options.debug,
                                initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null],
                            },
                        )),
                        (this.cleanup = () => {
                            (this.unsubs.filter(Boolean).forEach((e) => e()),
                                (this.unsubs = []),
                                this.observer.disconnect(),
                                (this.scrollElement = null),
                                (this.targetWindow = null));
                        }),
                        (this._didMount = () => () => {
                            this.cleanup();
                        }),
                        (this._willUpdate = () => {
                            var e;
                            let t = this.options.enabled ? this.options.getScrollElement() : null;
                            if (this.scrollElement !== t) {
                                if ((this.cleanup(), !t)) return void this.maybeNotify();
                                ((this.scrollElement = t),
                                    this.scrollElement && 'ownerDocument' in this.scrollElement
                                        ? (this.targetWindow = this.scrollElement.ownerDocument.defaultView)
                                        : (this.targetWindow = (null == (e = this.scrollElement) ? void 0 : e.window) ?? null),
                                    this.elementsCache.forEach((e) => {
                                        this.observer.observe(e);
                                    }),
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: void 0, behavior: void 0 }),
                                    this.unsubs.push(
                                        this.options.observeElementRect(this, (e) => {
                                            ((this.scrollRect = e), this.maybeNotify());
                                        }),
                                    ),
                                    this.unsubs.push(
                                        this.options.observeElementOffset(this, (e, t) => {
                                            ((this.scrollAdjustments = 0),
                                                (this.scrollDirection = t ? (this.getScrollOffset() < e ? 'forward' : 'backward') : null),
                                                (this.scrollOffset = e),
                                                (this.isScrolling = t),
                                                this.maybeNotify());
                                        }),
                                    ));
                            }
                        }),
                        (this.getSize = () =>
                            this.options.enabled
                                ? ((this.scrollRect = this.scrollRect ?? this.options.initialRect), this.scrollRect[this.options.horizontal ? 'width' : 'height'])
                                : ((this.scrollRect = null), 0)),
                        (this.getScrollOffset = () =>
                            this.options.enabled
                                ? ((this.scrollOffset =
                                      this.scrollOffset ?? ('function' == typeof this.options.initialOffset ? this.options.initialOffset() : this.options.initialOffset)),
                                  this.scrollOffset)
                                : ((this.scrollOffset = null), 0)),
                        (this.getFurthestMeasurement = (e, t) => {
                            let r = new Map(),
                                s = new Map();
                            for (let n = t - 1; n >= 0; n--) {
                                let t = e[n];
                                if (r.has(t.lane)) continue;
                                let i = s.get(t.lane);
                                if ((null == i || t.end > i.end ? s.set(t.lane, t) : t.end < i.end && r.set(t.lane, !0), r.size === this.options.lanes)) break;
                            }
                            return s.size === this.options.lanes
                                ? Array.from(s.values()).sort((e, t) => (e.end === t.end ? e.index - t.index : e.end - t.end))[0]
                                : void 0;
                        }),
                        (this.getMeasurementOptions = i(
                            () => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled],
                            (e, t, r, s, n) => ((this.pendingMeasuredCacheIndexes = []), { count: e, paddingStart: t, scrollMargin: r, getItemKey: s, enabled: n }),
                            { key: !1 },
                        )),
                        (this.getMeasurements = i(
                            () => [this.getMeasurementOptions(), this.itemSizeCache],
                            ({ count: e, paddingStart: t, scrollMargin: r, getItemKey: s, enabled: n }, i) => {
                                if (!n) return ((this.measurementsCache = []), this.itemSizeCache.clear(), []);
                                0 === this.measurementsCache.length &&
                                    ((this.measurementsCache = this.options.initialMeasurementsCache),
                                    this.measurementsCache.forEach((e) => {
                                        this.itemSizeCache.set(e.key, e.size);
                                    }));
                                let o = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
                                this.pendingMeasuredCacheIndexes = [];
                                let l = this.measurementsCache.slice(0, o);
                                for (let n = o; n < e; n++) {
                                    let e = s(n),
                                        o = 1 === this.options.lanes ? l[n - 1] : this.getFurthestMeasurement(l, n),
                                        a = o ? o.end + this.options.gap : t + r,
                                        c = i.get(e),
                                        u = 'number' == typeof c ? c : this.options.estimateSize(n),
                                        d = a + u,
                                        h = o ? o.lane : n % this.options.lanes;
                                    l[n] = { index: n, start: a, size: u, end: d, key: e, lane: h };
                                }
                                return ((this.measurementsCache = l), l);
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.calculateRange = i(
                            () => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes],
                            (e, t, r, s) =>
                                (this.range =
                                    e.length > 0 && t > 0
                                        ? (function ({ measurements: e, outerSize: t, scrollOffset: r, lanes: s }) {
                                              let n = e.length - 1,
                                                  i = A(0, n, (t) => e[t].start, r),
                                                  o = i;
                                              if (1 === s) for (; o < n && e[o].end < r + t;) o++;
                                              else if (s > 1) {
                                                  let l = Array(s).fill(0);
                                                  for (; o < n && l.some((e) => e < r + t);) {
                                                      let t = e[o];
                                                      ((l[t.lane] = t.end), o++);
                                                  }
                                                  let a = Array(s).fill(r + t);
                                                  for (; i > 0 && a.some((e) => e >= r);) {
                                                      let t = e[i];
                                                      ((a[t.lane] = t.start), i--);
                                                  }
                                                  ((i = Math.max(0, i - (i % s))), (o = Math.min(n, o + (s - 1 - (o % s)))));
                                              }
                                              return { startIndex: i, endIndex: o };
                                          })({ measurements: e, outerSize: t, scrollOffset: r, lanes: s })
                                        : null),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualIndexes = i(
                            () => {
                                let e = null,
                                    t = null,
                                    r = this.calculateRange();
                                return (
                                    r && ((e = r.startIndex), (t = r.endIndex)),
                                    this.maybeNotify.updateDeps([this.isScrolling, e, t]),
                                    [this.options.rangeExtractor, this.options.overscan, this.options.count, e, t]
                                );
                            },
                            (e, t, r, s, n) => (null === s || null === n ? [] : e({ startIndex: s, endIndex: n, overscan: t, count: r })),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.indexFromElement = (e) => {
                            let t = this.options.indexAttribute,
                                r = e.getAttribute(t);
                            return r ? parseInt(r, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
                        }),
                        (this._measureElement = (e, t) => {
                            let r = this.indexFromElement(e),
                                s = this.measurementsCache[r];
                            if (!s) return;
                            let n = s.key,
                                i = this.elementsCache.get(n);
                            (i !== e && (i && this.observer.unobserve(i), this.observer.observe(e), this.elementsCache.set(n, e)),
                                e.isConnected && this.resizeItem(r, this.options.measureElement(e, t, this)));
                        }),
                        (this.resizeItem = (e, t) => {
                            let r = this.measurementsCache[e];
                            if (!r) return;
                            let s = t - (this.itemSizeCache.get(r.key) ?? r.size);
                            0 !== s &&
                                ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange
                                    ? this.shouldAdjustScrollPositionOnItemSizeChange(r, s, this)
                                    : r.start < this.getScrollOffset() + this.scrollAdjustments) &&
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: (this.scrollAdjustments += s), behavior: void 0 }),
                                this.pendingMeasuredCacheIndexes.push(r.index),
                                (this.itemSizeCache = new Map(this.itemSizeCache.set(r.key, t))),
                                this.notify(!1));
                        }),
                        (this.measureElement = (e) => {
                            if (!e)
                                return void this.elementsCache.forEach((e, t) => {
                                    e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
                                });
                            this._measureElement(e, void 0);
                        }),
                        (this.getVirtualItems = i(
                            () => [this.getVirtualIndexes(), this.getMeasurements()],
                            (e, t) => {
                                let r = [];
                                for (let s = 0, n = e.length; s < n; s++) {
                                    let n = t[e[s]];
                                    r.push(n);
                                }
                                return r;
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualItemForOffset = (e) => {
                            let t = this.getMeasurements();
                            if (0 !== t.length) return o(t[A(0, t.length - 1, (e) => o(t[e]).start, e)]);
                        }),
                        (this.getOffsetForAlignment = (e, t, r = 0) => {
                            let s = this.getSize(),
                                n = this.getScrollOffset();
                            ('auto' === t && (t = e >= n + s ? 'end' : 'start'), 'center' === t ? (e += (r - s) / 2) : 'end' === t && (e -= s));
                            let i = this.options.horizontal ? 'scrollWidth' : 'scrollHeight';
                            return Math.max(
                                Math.min(
                                    (this.scrollElement
                                        ? 'document' in this.scrollElement
                                            ? this.scrollElement.document.documentElement[i]
                                            : this.scrollElement[i]
                                        : 0) - s,
                                    e,
                                ),
                                0,
                            );
                        }),
                        (this.getOffsetForIndex = (e, t = 'auto') => {
                            e = Math.max(0, Math.min(e, this.options.count - 1));
                            let r = this.measurementsCache[e];
                            if (!r) return;
                            let s = this.getSize(),
                                n = this.getScrollOffset();
                            if ('auto' === t)
                                if (r.end >= n + s - this.options.scrollPaddingEnd) t = 'end';
                                else {
                                    if (!(r.start <= n + this.options.scrollPaddingStart)) return [n, t];
                                    t = 'start';
                                }
                            let i = 'end' === t ? r.end + this.options.scrollPaddingEnd : r.start - this.options.scrollPaddingStart;
                            return [this.getOffsetForAlignment(i, t, r.size), t];
                        }),
                        (this.isDynamicMode = () => this.elementsCache.size > 0),
                        (this.cancelScrollToIndex = () => {
                            null !== this.scrollToIndexTimeoutId &&
                                this.targetWindow &&
                                (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), (this.scrollToIndexTimeoutId = null));
                        }),
                        (this.scrollToOffset = (e, { align: t = 'start', behavior: r } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === r && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getOffsetForAlignment(e, t), { adjustments: void 0, behavior: r }));
                        }),
                        (this.scrollToIndex = (e, { align: t = 'auto', behavior: r } = {}) => {
                            ((e = Math.max(0, Math.min(e, this.options.count - 1))),
                                this.cancelScrollToIndex(),
                                'smooth' === r && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'));
                            let s = this.getOffsetForIndex(e, t);
                            if (!s) return;
                            let [n, i] = s;
                            (this._scrollToOffset(n, { adjustments: void 0, behavior: r }),
                                'smooth' !== r &&
                                    this.isDynamicMode() &&
                                    this.targetWindow &&
                                    (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
                                        if (((this.scrollToIndexTimeoutId = null), this.elementsCache.has(this.options.getItemKey(e)))) {
                                            let [t] = o(this.getOffsetForIndex(e, i));
                                            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, { align: i, behavior: r });
                                        } else this.scrollToIndex(e, { align: i, behavior: r });
                                    })));
                        }),
                        (this.scrollBy = (e, { behavior: t } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === t && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getScrollOffset() + e, { adjustments: void 0, behavior: t }));
                        }),
                        (this.getTotalSize = () => {
                            var e;
                            let t,
                                r = this.getMeasurements();
                            if (0 === r.length) t = this.options.paddingStart;
                            else if (1 === this.options.lanes) t = (null == (e = r[r.length - 1]) ? void 0 : e.end) ?? 0;
                            else {
                                let e = Array(this.options.lanes).fill(null),
                                    s = r.length - 1;
                                for (; s > 0 && e.some((e) => null === e);) {
                                    let t = r[s];
                                    (null === e[t.lane] && (e[t.lane] = t.end), s--);
                                }
                                t = Math.max(...e.filter((e) => null !== e));
                            }
                            return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
                        }),
                        (this._scrollToOffset = (e, { adjustments: t, behavior: r }) => {
                            this.options.scrollToFn(e, { behavior: r, adjustments: t }, this);
                        }),
                        (this.measure = () => {
                            ((this.itemSizeCache = new Map()), this.notify(!1));
                        }),
                        this.setOptions(e));
                }
            }
            let A = (e, t, r, s) => {
                    for (; e <= t;) {
                        let n = ((e + t) / 2) | 0,
                            i = r(n);
                        if (i < s) e = n + 1;
                        else {
                            if (!(i > s)) return n;
                            t = n - 1;
                        }
                    }
                    return e > 0 ? e - 1 : 0;
                },
                E = 'undefined' != typeof document ? s.useLayoutEffect : s.useEffect;
            function I(e) {
                let t = s.useReducer(() => ({}), {})[1],
                    r = {
                        ...e,
                        onChange: (r, s) => {
                            var i;
                            (s ? (0, n.flushSync)(t) : t(), null == (i = e.onChange) || i.call(e, r, s));
                        },
                    },
                    [i] = s.useState(() => new b(r));
                return (i.setOptions(r), E(() => i._didMount(), []), E(() => i._willUpdate()), i);
            }
            function y(e) {
                return I({ observeElementRect: u, observeElementOffset: f, scrollToFn: g, ...e });
            }
            function O(e) {
                return I({
                    getScrollElement: () => ('undefined' != typeof document ? window : null),
                    observeElementRect: h,
                    observeElementOffset: m,
                    scrollToFn: v,
                    initialOffset: () => ('undefined' != typeof document ? window.scrollY : 0),
                    ...e,
                });
            }
        },
        57276: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => u });
            var s = r(3176),
                n = r(1812),
                i = r(50273),
                o = Object.prototype,
                l = Function.prototype.toString,
                a = o.hasOwnProperty,
                c = l.call(Object);
            let u = function (e) {
                if (!(0, i.A)(e) || '[object Object]' != (0, s.A)(e)) return !1;
                var t = (0, n.A)(e);
                if (null === t) return !0;
                var r = a.call(t, 'constructor') && t.constructor;
                return 'function' == typeof r && r instanceof r && l.call(r) == c;
            };
        },
        62837: (e, t, r) => {
            'use strict';
            r.d(t, { AS: () => h, Yw: () => s, JU: () => n, DQ: () => m, Ve: () => _, X1: () => u });
            var s,
                n,
                i = r(43297),
                o = (function () {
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
                            var s = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (n) {
                                    if (n !== r.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && s) {
                                            s = !1;
                                            return;
                                        }
                                        (r.prevValueByListener.set(e, n), e(n));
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
                        var s = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (n) {
                                if (n !== r.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && s) {
                                        s = !1;
                                        return;
                                    }
                                    (r.prevValueByListener.set(e, n), e(n));
                                }
                            })
                        );
                    }));
            })();
            var l = r(14965);
            class a extends l.t {
                name = 'DisclaimerDictionaryLoadError';
                constructor(e) {
                    (super('Failed to load disclaimer dictionary', { code: 'E_DISCLAIMER_DICTIONARY_LOAD', cause: e, data: { valueType: typeof e } }),
                        Object.setPrototypeOf(this, a.prototype));
                }
            }
            class c extends l.t {
                name = 'DisclaimerNotFoundError';
                disclaimerId;
                retryAttempted;
                constructor(e, t) {
                    (super(`Disclaimer with id "${e}" not found${t ? ' after retry' : ''}`, {
                        code: 'E_DISCLAIMER_NOT_FOUND',
                        data: { disclaimerId: e, retryAttempted: t },
                    }),
                        (this.disclaimerId = e),
                        (this.retryAttempted = t),
                        Object.setPrototypeOf(this, c.prototype));
                }
            }
            // for PulseSync: BEGIN register substituted-track badge variants
            !(function (e) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((e.MODAL = 'modal'),
                    (e.FOREIGN_AGENT = 'foreignAgent'),
                    (e.INFORMATIONAL = 'informational'),
                    (e.AGE_18 = 'age18'),
                    (e.EXPLICIT = 'explicit'),
                    (e.DESCRIPTION_TEXT = 'descriptionText'),
                    (e.AGE_12_ICON = 'age12Icon'),
                    (e.AGE_16_ICON = 'age16Icon'),
                    (e.AGE_18_ICON = 'age18Icon'),
                    (e.EXPLICIT_ICON = 'explicitIcon'),
                    (e.EXCLAMATION_ICON = 'exclamationIcon'),
                    (e.SUBSTITUTED_ICON = 'substitutedIcon'));
                // for PulseSync: END substituted-track enum extension
            })(s || (s = {}));
            // for PulseSync: END register substituted-track badge variants
            let u = (e) => {
                    let t = [];
                    for (let r of e) {
                        let [e, s] = r.split(':');
                        e && s && t.push({ type: e, id: s });
                    }
                    return t;
                },
                d = (e, t) => u(e).filter((e) => e.type === t);
            class h {
                items;
                isLoading;
                error;
                dataSource;
                itemsObservable;
                isLoadingObservable;
                errorObservable;
                loadingPromise;
                isDestroyed;
                constructor(e) {
                    ((this.dataSource = e.dataSource),
                        (this.itemsObservable = new o(null)),
                        (this.isLoadingObservable = new o(!1)),
                        (this.errorObservable = new o(null)),
                        (this.loadingPromise = null),
                        (this.isDestroyed = !1),
                        (this.items = this.itemsObservable),
                        (this.isLoading = this.isLoadingObservable),
                        (this.error = this.errorObservable));
                }
                async load() {
                    if (this.isDestroyed) return;
                    if (this.loadingPromise) return void (await this.loadingPromise);
                    ((this.isLoadingObservable.value = !0), (this.errorObservable.value = null));
                    let e = this.dataSource
                        .loadAll()
                        .then((e) => {
                            this.isDestroyed || ((this.itemsObservable.value = e), (this.isLoadingObservable.value = !1));
                        })
                        .catch((e) => {
                            let t = e instanceof Error ? e : new a(e);
                            throw (!1 === this.isDestroyed && ((this.errorObservable.value = t), (this.isLoadingObservable.value = !1)), t);
                        })
                        .finally(() => {
                            this.loadingPromise = null;
                        });
                    ((this.loadingPromise = e), await e);
                }
                async getById(e) {
                    let t = this.findItemById(e);
                    return t || (await this.load(), this.findItemById(e));
                }
                async getByIdOrThrow(e) {
                    let t = await this.getById(e);
                    if (void 0 !== t) return t;
                    throw new c(e, !0);
                }
                async resolveByType(e, t) {
                    let r = d(e, t);
                    return (await Promise.all(r.map(async (e) => await this.getById(e.id)))).filter((e) => void 0 !== e);
                }
                async resolveAll(e) {
                    let t = u(e),
                        r = await Promise.all(
                            t.map(async (e) => {
                                let t = await this.getById(e.id);
                                return void 0 === t ? null : { disclaimerItem: t, disclaimerType: e.type };
                            }),
                        ),
                        s = {};
                    for (let e of r)
                        if (e) {
                            let t = s[e.disclaimerType] ?? [];
                            (t.push(e.disclaimerItem), (s[e.disclaimerType] = t));
                        }
                    return s;
                }
                destroy() {
                    ((this.isDestroyed = !0),
                        (this.loadingPromise = null),
                        (this.itemsObservable.value = null),
                        (this.isLoadingObservable.value = !1),
                        (this.errorObservable.value = null));
                }
                findItemById(e) {
                    let t = this.itemsObservable.value;
                    if (null !== t) return t.find((t) => t.id === e);
                }
            }
            // for PulseSync: BEGIN register substituted-track badge labels
            !(function (e) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((e.E = 'e'), (e.AGE_12 = '12+'), (e.AGE_16 = '16+'), (e.AGE_18 = '18+'), (e.EXCLAMATION = '!'), (e.SUBSTITUTED = 'substituted'));
                // for PulseSync: END substituted-track enum extension
            })(n || (n = {}));
            // for PulseSync: END register substituted-track badge labels
            let p = new Map([
                    [s.EXPLICIT_ICON, n.E],
                    [s.AGE_18_ICON, n.AGE_18],
                    [s.AGE_16_ICON, n.AGE_16],
                    [s.AGE_12_ICON, n.AGE_12],
                    [s.EXCLAMATION_ICON, n.EXCLAMATION],
                    // for PulseSync: BEGIN map the substituted-track icon to its label
                    [s.SUBSTITUTED_ICON, n.SUBSTITUTED],
                    // for PulseSync: END map the substituted-track icon to its label
                ]),
                // for PulseSync: BEGIN map substituted-track badge labels
                f = [s.EXPLICIT_ICON, s.AGE_18_ICON, s.AGE_16_ICON, s.AGE_12_ICON, s.SUBSTITUTED_ICON, s.EXCLAMATION_ICON],
                // for PulseSync: END map substituted-track badge labels
                m = (e) => {
                    let t = ((e, t) => {
                        for (let r of t) {
                            let t = d(e, r)[0];
                            if (t) return t;
                        }
                        return null;
                    })(e, f);
                    if (null === t) return null;
                    let r = p.get(t.type);
                    return void 0 !== r ? r : null;
                },
                _ = (e, t) => d(e, t).length > 0;
        },
        63726: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            var s = r(44073),
                n = 1 / 0;
            let i = function (e) {
                if ('string' == typeof e || (0, s.A)(e)) return e;
                var t = e + '';
                return '0' == t && 1 / e == -n ? '-0' : t;
            };
        },
        64485: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { _: () => s }),
                (function (e) {
                    ((e.UNKNOWN = 'unknown'),
                        (e.ALBUM = 'album'),
                        (e.SINGLE = 'single'),
                        (e.COMPILATION = 'compilation'),
                        (e.PODCAST = 'podcast'),
                        (e.PRACTICE = 'practice'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.VIDEO_SINGLE = 'video-single'),
                        (e.VIDEO_ALBUM = 'video-album'),
                        (e.RADIO = 'radio'),
                        (e.ASMR = 'asmr'),
                        (e.NOISE = 'noise'),
                        (e.SOUNDSCAPE = 'soundscape'));
                })(s || (s = {})));
        },
        64724: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            var s = r(17160),
                n = r(83367);
            let i = function (e, t, r, i) {
                var o = !r;
                r || (r = {});
                for (var l = -1, a = t.length; ++l < a;) {
                    var c = t[l],
                        u = i ? i(r[c], e[c], c, r, e) : void 0;
                    (void 0 === u && (u = e[c]), o ? (0, n.A)(r, c, u) : (0, s.A)(r, c, u));
                }
                return r;
            };
        },
        64824: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            var s = r(30918),
                n = Object.create,
                i = (function () {
                    function e() {}
                    return function (t) {
                        if (!(0, s.A)(t)) return {};
                        if (n) return n(t);
                        e.prototype = t;
                        var r = new e();
                        return ((e.prototype = void 0), r);
                    };
                })(),
                o = r(1812),
                l = r(66888);
            let a = function (e) {
                return 'function' != typeof e.constructor || (0, l.A)(e) ? {} : i((0, o.A)(e));
            };
        },
        67317: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { T: () => s }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(s || (s = {})));
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function r(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function s(e) {
                var s = [];
                return (function e(n) {
                    if (null === n || 'object' != typeof n) return n;
                    if (-1 !== s.indexOf(n)) return '[Circular]';
                    if ((s.push(n), 'function' == typeof n.toJSON))
                        try {
                            var i = e(n.toJSON());
                            return (s.pop(), i);
                        } catch (e) {
                            return r(e);
                        }
                    if (Array.isArray(n)) {
                        var o = n.map(e);
                        return (s.pop(), o);
                    }
                    var l = Object.keys(n).reduce(function (s, i) {
                        return (
                            (s[i] = e(
                                (function (e, s) {
                                    if (t.call(e, s))
                                        try {
                                            return e[s];
                                        } catch (e) {
                                            return r(e);
                                        }
                                    return e[s];
                                })(n, i),
                            )),
                            s
                        );
                    }, {});
                    return (s.pop(), l);
                })(e);
            }
            ((e.exports = function (e, t, r) {
                return JSON.stringify(s(e), t, r);
            }),
                (e.exports.ensureProperties = s));
        },
        71899: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => d });
            var s = r(12540),
                n = r(88623),
                i = r(19696),
                o = r(31006),
                l = r(53548),
                a = r(88800),
                c = r(11689),
                u = {
                    searchIcon: '_searchIcon_4sht9_1',
                    searchIcon_disabled: '_searchIcon_disabled_4sht9_7',
                    searchContainer: '_searchContainer_4sht9_16',
                    searchInput: '_searchInput_4sht9_20',
                    reset: '_reset_4sht9_24',
                    reset_show: '_reset_show_4sht9_33',
                },
                d = (e) => {
                    let {
                            onChange: t,
                            placeholder: r,
                            initialValue: d = '',
                            correctedValue: h,
                            size: p = 'xxxs',
                            resetButtonAriaLabel: f = '',
                            disabled: m,
                            autoFocus: _,
                            shouldPreventAutoFocusScroll: v,
                            withResetButton: g = !0,
                            onResetClick: b,
                            className: A,
                            innerInputProps: E,
                            searchIconProps: I,
                            resetButtonProps: y,
                        } = e,
                        [O, S] = (0, l.useState)(d),
                        [x, C] = (0, l.useState)(!!d),
                        T = (0, l.useRef)(null),
                        w = (0, l.useMemo)(() => (0, c.A)(t, 500), [t]);
                    (0, l.useEffect)(() => {
                        var e;
                        _ && (null == (e = T.current) || e.focus({ preventScroll: v }));
                    }, [_, v]);
                    let j = (0, l.useCallback)(
                            (e) => {
                                let r = e.length > 0;
                                (S(e), w(e), r ? (w(e), C(!0)) : (t(e), C(!1)));
                            },
                            [w, t],
                        ),
                        N = (0, l.useCallback)(
                            (e) => {
                                j(e.target.value);
                            },
                            [j],
                        );
                    (0, l.useEffect)(() => {
                        var e;
                        h && (j(h), null == (e = T.current) || e.focus());
                    }, [j, h]);
                    let k = (0, l.useCallback)(() => {
                            var e;
                            (S(''), t(''), C(!1), null == b || b(), null == (e = T.current) || e.focus());
                        }, [t, b]),
                        R = (0, l.useMemo)(() => {
                            let { className: e, ...t } = null != I ? I : {};
                            return (0, a.jsx)(i.t, { variant: 'search', className: (0, s.t)(u.searchIcon, { [u.searchIcon_disabled]: m }, e), size: 'xs', ...t });
                        }, [m, I]),
                        L = (0, l.useMemo)(
                            () =>
                                (0, a.jsx)(o.t, {
                                    radius: 'round',
                                    className: (0, s.t)(u.reset, { [u.reset_show]: x }),
                                    'aria-label': f,
                                    size: p,
                                    disabled: m,
                                    onClick: k,
                                    icon: (0, a.jsx)(i.t, { size: 'xxs', variant: 'close', color: 'gray' }),
                                    ...y,
                                }),
                            [x, f, p, m, k, y],
                        ),
                        { actionsClassName: M, className: P, containerClassName: D, inputClassName: B, ...z } = null != E ? E : {};
                    return (0, a.jsx)(n.t, {
                        ref: T,
                        type: 'search',
                        icon: R,
                        actions: g ? L : void 0,
                        onChange: N,
                        value: O,
                        size: p,
                        disabled: m,
                        placeholder: r,
                        ...z,
                        actionsClassName: M,
                        containerClassName: (0, s.t)(u.searchContainer, A, D),
                        inputClassName: (0, s.t)(u.searchInput, P, B),
                    });
                };
        },
        72113: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => u });
            var s = r(12540),
                n = r(70767),
                i = r(5332),
                o = r(53548),
                l = r(88800),
                a = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: r, containerClassName: o, children: c, ...u } = e,
                        d = (0, n.y)(t, null),
                        h = (0, i.L)({ listenIsScrolling: !0, elementRef: d });
                    return (0, l.jsx)('div', {
                        className: (0, s.t)(a.root, { [a.root_scrolling]: h, [a.root_notScrolling]: !h }, r),
                        ref: d,
                        ...u,
                        children: (0, l.jsx)('div', { className: (0, s.t)(a.container, o), children: c }),
                    });
                },
                u = (0, o.forwardRef)((e, t) => (0, l.jsx)(c, { forwardRef: t, ...e }));
        },
        74021: (e, t, r) => {
            'use strict';
            r.d(t, { q: () => a });
            var s = r(14567),
                n = r(243),
                i = r(4199),
                o = r(33396);
            let l = () => 'SECRET';
            class a {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: r }) {
                    ((this.maxLogLevel = t), (this.secureFields = r), (this.additionalData = e));
                }
                formatMessage(e, t, r = {}, n) {
                    let i,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        a = (0, o.A)({ ...this.additionalData, ...r });
                    return (Object.keys(a).length && (i = this.obfuscateData(a)), n) ? `${l} ${s(i)}` : [l, i];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, n.A)(e, t) && (0, i.A)(e, t, l());
                    return e;
                }
            }
        },
        74304: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => u });
            var s = r(53548),
                n = r(86722),
                i = r(32395),
                o = r(63930),
                l = r(68573),
                a = r(6244),
                c = r(98504);
            let u = () => {
                let e = (0, s.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    r = (0, s.useContext)(a.F) ?? c.Ve,
                    u = (0, s.useContext)(i.S),
                    d = (0, s.useContext)(n.p),
                    h = (0, s.useContext)(o.l),
                    p = (0, s.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: h?.scope ?? null, screen: t, tab: r } : null), [d, u, h, t, r]);
                return (0, s.useMemo)(() => (d && p ? { block: d, object: h, snapshot: p } : null), [d, h, p]);
            };
        },
        77451: (e, t, r) => {
            'use strict';
            r.d(t, { Jt: () => i, TF: () => l, hZ: () => o });
            var s = function () {
                return (s =
                    Object.assign ||
                    function (e) {
                        for (var t, r = 1, s = arguments.length; r < s; r++)
                            for (var n in (t = arguments[r])) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
                        return e;
                    }).apply(this, arguments);
            };
            function n(e, t) {
                if (!t) return '';
                var r = '; ' + e;
                return !0 === t ? r : r + '=' + t;
            }
            function i(e) {
                return (function (e) {
                    for (var t = {}, r = e ? e.split('; ') : [], s = 0; s < r.length; s++) {
                        var n = r[s].split('='),
                            i = n.slice(1).join('=');
                        '"' === i[0] && (i = i.slice(1, -1));
                        try {
                            t[decodeURIComponent(n[0])] = i.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function o(e, t, r) {
                var i;
                document.cookie =
                    ((i = s({ path: '/' }, r)),
                    encodeURIComponent(e)
                        .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
                        .replace(/\(/g, '%28')
                        .replace(/\)/g, '%29') +
                        '=' +
                        encodeURIComponent(t).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent) +
                        (function (e) {
                            if ('number' == typeof e.expires) {
                                var t = new Date();
                                (t.setMilliseconds(t.getMilliseconds() + 864e5 * e.expires), (e.expires = t));
                            }
                            return (
                                n('Expires', e.expires ? e.expires.toUTCString() : '') +
                                n('Domain', e.domain) +
                                n('Path', e.path) +
                                n('Secure', e.secure) +
                                n('SameSite', e.sameSite)
                            );
                        })(i));
            }
            function l(e, t) {
                o(e, '', s(s({}, t), { expires: -1 }));
            }
        },
        78126: (e, t, r) => {
            'use strict';
            r.d(t, { u: () => h });
            var s = r(53548),
                n = r(97342),
                i = r(58779),
                o = r(21450),
                l = r(98504),
                a = r(68573),
                c = r(64179),
                u = r(21646),
                d = r(61647);
            let h = (0, i.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(o.I),
                    { hash: t } = (0, c.g)(),
                    { screen: r, tab: i } = (0, u.j)(),
                    h = (0, s.useContext)(a.k)?.session,
                    { current: p } = (0, s.useRef)(Symbol()),
                    f = !!r,
                    m = (s) => {
                        if (!e || !h || !r?.pageId || void 0 === t || !f) return !1;
                        let o = {
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            skeletonId: r.skeletonId,
                            viewUuid: r.screenViewUuid,
                            ...(i ?? l.Ve),
                        };
                        return (s ? h.open(p, () => (0, n.Fn)(e, o)) : h.close(p, () => (0, n.PO)(e, o)), !0);
                    },
                    [_, v] = (0, s.useState)(() => ({ session: h, send: m, opened: !1 })),
                    g = _;
                (_.session !== h && v((g = { session: h, send: m, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        f && void 0 !== t && (g.send = m);
                    }, [g, t, f, m]));
                let b = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, s.useEffect)(
                    () => (
                        b(g, !0),
                        () => {
                            (g.opened && b(g, !1), g.session?.release(p));
                        }
                    ),
                    [p, g, b],
                ),
                    (0, s.useEffect)(() => {
                        b(g, !0);
                    }, [g, t, f, b]));
            });
        },
        78299: (e, t, r) => {
            'use strict';
            ((t.ZP = function (e, t) {
                let {
                        pageStyle: r = n.PageStyles.Fullscreen,
                        pagePlacement: i = n.PagePlacements.Fullscreen,
                        skeletonId: o = '',
                        mainObjectType: l = n.DomainObjectType.NonApplicable,
                        mainObjectId: a = '',
                        tabId: c = '',
                        tabPos: u = 0,
                        isTabSelectedByDefault: d = !1,
                        entityPosX: h = 1,
                        entityPosY: p = 1,
                        objectsCount: f = 0,
                        displayReasonId: m = '',
                        filterKey: _ = '',
                        filterValue: v = '',
                        filterPos: g = 0,
                        loadedViewUuid: b = '',
                    } = t,
                    A = (0, s.makeMetaParams)(3),
                    E = {
                        ...t,
                        pageStyle: r,
                        pagePlacement: i,
                        skeletonId: o,
                        mainObjectType: l,
                        mainObjectId: a,
                        tabId: c,
                        tabPos: u,
                        isTabSelectedByDefault: d,
                        entityPosX: h,
                        entityPosY: p,
                        objectsCount: f,
                        displayReasonId: m,
                        filterKey: _,
                        filterValue: v,
                        filterPos: g,
                        loadedViewUuid: b,
                        _meta: A,
                    };
                e.trackEvent('LandingBlock.Loaded', E);
            }),
                (t.sy = function (e, t) {
                    let {
                            pageStyle: r = n.PageStyles.Fullscreen,
                            pagePlacement: i = n.PagePlacements.Fullscreen,
                            skeletonId: o = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: f = 1,
                            entityPosY: m = 1,
                            objectsCount: _ = 0,
                            displayReasonId: v = '',
                            filterKey: g = '',
                            filterValue: b = '',
                            filterPos: A = 0,
                            loadedViewUuid: E = '',
                        } = t,
                        I = (0, s.makeMetaParams)(3),
                        y = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: i,
                            skeletonId: o,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: h,
                            isTabSelectedByDefault: p,
                            entityPosX: f,
                            entityPosY: m,
                            objectsCount: _,
                            displayReasonId: v,
                            filterKey: g,
                            filterValue: b,
                            filterPos: A,
                            loadedViewUuid: E,
                            _meta: I,
                        };
                    e.trackEvent('LandingBlock.Showed', y);
                }),
                (t.SB = function (e, t) {
                    let {
                            pageStyle: r = n.PageStyles.Fullscreen,
                            pagePlacement: i = n.PagePlacements.Fullscreen,
                            skeletonId: o = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: f = 1,
                            entityPosY: m = 1,
                            objectsCount: _ = 0,
                            displayReasonId: v = '',
                            filterKey: g = '',
                            filterValue: b = '',
                            filterPos: A = 0,
                            loadedViewUuid: E = '',
                        } = t,
                        I = (0, s.makeMetaParams)(3),
                        y = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: i,
                            skeletonId: o,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: h,
                            isTabSelectedByDefault: p,
                            entityPosX: f,
                            entityPosY: m,
                            objectsCount: _,
                            displayReasonId: v,
                            filterKey: g,
                            filterValue: b,
                            filterPos: A,
                            loadedViewUuid: E,
                            _meta: I,
                        };
                    e.trackEvent('LandingBlock.Hidden', y);
                }),
                (t.QS = function (e, t) {
                    let {
                            objectPosX: r = 0,
                            objectPosY: i = 0,
                            skeletonId: o = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: h = 1,
                            entityPosY: p = 1,
                            objectsCount: f = 0,
                            displayReasonId: m = '',
                            filterKey: _ = '',
                            filterValue: v = '',
                            filterPos: g = 0,
                            deepLink: b = '',
                        } = t,
                        A = (0, s.makeMetaParams)(1),
                        E = {
                            ...t,
                            objectPosX: r,
                            objectPosY: i,
                            skeletonId: o,
                            mainObjectType: l,
                            mainObjectId: a,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: h,
                            entityPosY: p,
                            objectsCount: f,
                            displayReasonId: m,
                            filterKey: _,
                            filterValue: v,
                            filterPos: g,
                            deepLink: b,
                            _meta: A,
                        };
                    e.trackEvent('LandingBlock.Navigated', E);
                }),
                (t.b3 = function (e, t) {
                    let {
                            pageStyle: r = n.PageStyles.Fullscreen,
                            pagePlacement: i = n.PagePlacements.Fullscreen,
                            skeletonId: o = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: f = 1,
                            entityPosY: m = 1,
                            objectsCount: _ = 0,
                            displayReasonId: v = '',
                            filterKey: g = '',
                            filterValue: b = '',
                            filterPos: A = 0,
                            loadedViewUuid: E = '',
                            deepLink: I = '',
                        } = t,
                        y = (0, s.makeMetaParams)(3),
                        O = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: i,
                            skeletonId: o,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: h,
                            isTabSelectedByDefault: p,
                            entityPosX: f,
                            entityPosY: m,
                            objectsCount: _,
                            displayReasonId: v,
                            filterKey: g,
                            filterValue: b,
                            filterPos: A,
                            loadedViewUuid: E,
                            deepLink: I,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Navigated', O);
                }),
                (t.er = function (e, t) {
                    let {
                            objectPosX: r = 0,
                            objectPosY: i = 0,
                            skeletonId: o = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: h = 1,
                            entityPosY: p = 1,
                            objectsCount: f = 0,
                            displayReasonId: m = '',
                            filterKey: _ = '',
                            filterValue: v = '',
                            filterPos: g = 0,
                        } = t,
                        b = (0, s.makeMetaParams)(1),
                        A = {
                            ...t,
                            objectPosX: r,
                            objectPosY: i,
                            skeletonId: o,
                            mainObjectType: l,
                            mainObjectId: a,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: h,
                            entityPosY: p,
                            objectsCount: f,
                            displayReasonId: m,
                            filterKey: _,
                            filterValue: v,
                            filterPos: g,
                            _meta: b,
                        };
                    e.trackEvent('LandingBlock.Started', A);
                }),
                (t.eN = function (e, t) {
                    let {
                            pageStyle: r = n.PageStyles.Fullscreen,
                            pagePlacement: i = n.PagePlacements.Fullscreen,
                            skeletonId: o = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: f = 1,
                            entityPosY: m = 1,
                            objectsCount: _ = 0,
                            displayReasonId: v = '',
                            filterKey: g = '',
                            filterValue: b = '',
                            filterPos: A = 0,
                            loadedViewUuid: E = '',
                        } = t,
                        I = (0, s.makeMetaParams)(3),
                        y = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: i,
                            skeletonId: o,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: h,
                            isTabSelectedByDefault: p,
                            entityPosX: f,
                            entityPosY: m,
                            objectsCount: _,
                            displayReasonId: v,
                            filterKey: g,
                            filterValue: b,
                            filterPos: A,
                            loadedViewUuid: E,
                            _meta: I,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', y);
                }));
            let s = r(69194),
                n = r(80822);
        },
        80629: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { S: () => s }),
                (function (e) {
                    ((e.TRACK = 'track'),
                        (e.MUSIC = 'music'),
                        (e.SOUNDSCAPE = 'soundscape'),
                        (e.NOISE = 'noise'),
                        (e.PODCAST = 'podcast-episode'),
                        (e.PRACTICE = 'practice'),
                        (e.COMMENT = 'comment'),
                        (e.ARTICLE = 'article'),
                        (e.ASMR = 'asmr'),
                        (e.RADIO = 'radio'),
                        (e.SHOW = 'show'),
                        (e.LECTURE = 'lecture'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.POETRY = 'poetry'));
                })(s || (s = {})));
        },
        81038: (e, t, r) => {
            'use strict';
            r.d(t, { y: () => o });
            var s = r(12540),
                n = r(88800),
                i = {
                    root: '_root_ltfos_1',
                    rotate: '_rotate_ltfos_1',
                    root_size_xxxs: '_root_size_xxxs_ltfos_6',
                    root_size_xxs: '_root_size_xxs_ltfos_9',
                    root_size_xs: '_root_size_xs_ltfos_12',
                    root_size_s: '_root_size_s_ltfos_15',
                    root_size_m: '_root_size_m_ltfos_18',
                    root_size_l: '_root_size_l_ltfos_21',
                    root_size_xl: '_root_size_xl_ltfos_24',
                    root_size_xxl: '_root_size_xxl_ltfos_27',
                    gradient: '_gradient_ltfos_39',
                },
                o = (e) => {
                    let { className: t, thicknessSizeRatio: r = 0.1, paddingSizeRatio: o = 0.08, size: l, ...a } = e,
                        c = 100 * r,
                        u = 50 - c / 2 - 100 * o,
                        d = ((3 * Math.PI) / 2) * u;
                    return (0, n.jsxs)('svg', {
                        viewBox: '0 0 '.concat(100, ' ').concat(100),
                        className: (0, s.t)(i.root, i['root_size_'.concat(l)], t),
                        'aria-hidden': !0,
                        ...a,
                        children: [
                            (0, n.jsx)('defs', {
                                children: (0, n.jsx)('mask', {
                                    id: 'mask',
                                    maskContentUnits: 'userSpaceOnUse',
                                    children: (0, n.jsx)('circle', {
                                        cx: 50,
                                        cy: 50,
                                        r: u,
                                        stroke: 'white',
                                        strokeLinecap: 'round',
                                        strokeWidth: c,
                                        strokeDasharray: d,
                                        fill: 'none',
                                    }),
                                }),
                            }),
                            (0, n.jsx)('foreignObject', {
                                x: '0',
                                y: '0',
                                width: 100,
                                height: 100,
                                mask: 'url(#mask)',
                                children: (0, n.jsx)('div', { className: i.gradient }),
                            }),
                        ],
                    });
                };
        },
        83367: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            var s = r(89028);
            let n = function (e, t, r) {
                '__proto__' == t && s.A ? (0, s.A)(e, t, { configurable: !0, enumerable: !0, value: r, writable: !0 }) : (e[t] = r);
            };
        },
        84807: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => a });
            var s = r(53548),
                n = r(58779),
                i = r(51360),
                o = r(74304),
                l = r(61647);
            let a = (0, n.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: r = 1e3, enabled: n = !0, onVisibilityChange: a, threshold: c = 0.8 } = e,
                    u = (0, i.N)(),
                    d = (0, o.w)(),
                    h = d?.object,
                    p = d?.block.claimLoadedSession,
                    f = !!d,
                    m = (0, l.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? u.createBlockReporter(d.snapshot) : null)),
                    _ = (0, s.useRef)(t),
                    v = (0, s.useRef)(a),
                    [g, b] = (0, s.useState)(null),
                    A = (0, l.c)((e) => b(e));
                ((_.current = t), (v.current = a));
                let E = !!t;
                return (
                    (0, s.useEffect)(() => {
                        if (!n || !g || !h || 'string' != typeof h.scope.objectId || !p || !f || (!E && !g.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            s = null,
                            i = null,
                            o = () => {
                                i && (clearTimeout(i), (i = null));
                                let e = t?.hide();
                                (h.activeViewSession === t && (h.activeViewSession = null), (t = null), e && (s?.hidden({ viewUuid: e }), v.current?.(!1)), (s = null));
                            },
                            l = (
                                _.current ??
                                ((e, t, r) => {
                                    let s = r.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!s) throw Error('IntersectionObserver is not available');
                                    return new s(e, t);
                                })
                            )(
                                (n) => {
                                    e ||
                                        n.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void o();
                                            i ||
                                                t?.isVisible ||
                                                (i = setTimeout(() => {
                                                    i = null;
                                                    let e = m(h, p);
                                                    if (!e) return;
                                                    ((t ??= p() ?? h.viewSession), (h.activeViewSession = t));
                                                    let r = t.show();
                                                    r && ((s = e), e.showed({ viewUuid: r }), v.current?.(!0));
                                                }, r));
                                        });
                                },
                                { threshold: c },
                                g,
                            );
                        return (
                            l.observe(g),
                            () => {
                                ((e = !0), o(), l.unobserve(g), l.disconnect());
                            }
                        );
                    }, [g, p, h, r, n, E, c, f, m]),
                    A
                );
            });
        },
        85810: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => o });
            var s = r(34440),
                n = r(6740),
                i = r(45170);
            let o = function (e) {
                return (0, s.A)(e, i.A, n.A);
            };
        },
        88542: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => n });
            var s = r(53548),
                n = () => {
                    let [e, t] = (0, s.useState)(null);
                    return [
                        e,
                        (0, s.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        88572: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { _: () => s }),
                (function (e) {
                    ((e.ALBUM_ITEM = 'album_item'),
                        (e.ARTIST_ITEM = 'artist_item'),
                        (e.PLAYLIST_ITEM = 'playlist_item'),
                        (e.TRACK_ITEM = 'track_item'),
                        (e.LIKED_PLAYLIST_ITEM = 'liked_playlist_item'),
                        (e.PERSONAL_PLAYLIST_ITEM = 'personal_playlist_item'),
                        (e.WAVE_ITEM = 'wave_item'),
                        (e.WAVE_AGENT_ITEM = 'wave_agent_item'),
                        (e.MIX = 'mix'),
                        (e.MIX_CARD_ITEM = 'mix_card_item'),
                        (e.LIKED_ALBUM_ITEM = 'liked_album_item'),
                        (e.PRESAVED_ALBUM_ITEM = 'presaved_album_item'),
                        (e.CHART_ALBUM_ITEM = 'chart_album_item'),
                        (e.NON_MUSIC_ALBUM_ITEM = 'non_music_album_item'),
                        (e.MENU_ITEM = 'menu_item'),
                        (e.DONATION_ITEM = 'donation_item'),
                        (e.CLIP = 'clip'),
                        (e.CLIP_ITEM = 'clip_item'),
                        (e.CONCERT_ITEM = 'concert_item'),
                        (e.QUERY_TO_VIBE_ITEM = 'q2v_item'));
                })(s || (s = {})));
        },
        88623: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => c });
            var s = r(12540),
                n = r(70767),
                i = r(53548),
                o = r(88800),
                l = {
                    root: '_root_ab87p_2',
                    root_disabled: '_root_disabled_ab87p_18',
                    root_size_xxxs: '_root_size_xxxs_ab87p_29',
                    root_size_xxs: '_root_size_xxs_ab87p_32',
                    input: '_input_ab87p_35',
                    root_variant_secondary: '_root_variant_secondary_ab87p_57',
                    textShadowing: '_textShadowing_ab87p_60',
                    actions: '_actions_ab87p_69',
                },
                a = ({
                    containerClassName: e,
                    inputClassName: t,
                    actionsClassName: r,
                    icon: a = null,
                    actions: c = null,
                    disabled: u,
                    forwardRef: d,
                    value: h,
                    size: p = 'xxxs',
                    variant: f = 'primary',
                    ...m
                }) => {
                    let _ = (0, n.y)(d, null),
                        v = (0, i.useCallback)(() => {
                            _.current?.focus();
                        }, [_]);
                    return (0, o.jsxs)('div', {
                        className: (0, s.t)(l.root, { [l.root_disabled]: u, [l[`root_size_${p}`]]: p, [l[`root_variant_${f}`]]: f }, e),
                        onClick: v,
                        children: [
                            a,
                            (0, o.jsx)('input', { className: (0, s.t)(l.input, t, { [l.textShadowing]: m.readOnly }), ref: _, value: h, disabled: u, ...m }),
                            (0, o.jsx)('div', { className: (0, s.t)(l.actions, r), children: c }),
                        ],
                    });
                },
                c = (0, i.forwardRef)((e, t) => (0, o.jsx)(a, { forwardRef: t, ...e }));
        },
        89028: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            var s = r(18354);
            let n = (function () {
                try {
                    var e = (0, s.A)(Object, 'defineProperty');
                    return (e({}, '', {}), e);
                } catch (e) {}
            })();
        },
        89916: (e, t, r) => {
            'use strict';
            r.d(t, { GX: () => i.G, X1: () => s.X, m5: () => n.m });
            var s = r(46606),
                n = r(91136),
                i = r(19840);
            r(17017);
        },
        91121: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { K: () => s }),
                (function (e) {
                    ((e.EXPLICIT = 'explicit'), (e.CLEAN = 'clean'));
                })(s || (s = {})));
        },
        91136: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => n });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: r = 'E_INTERNAL', data: n = {}, ...i } = t,
                        o = e || 'Internal error';
                    (super(o, i), (this.message = o), (this.code = r), (this.data = n), (this.stack = Error(o).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
            class n extends s {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...r } = {}) {
                    (super(e, { code: t, ...r }), Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        91927: (e, t, r) => {
            'use strict';
            var s;
            (r.d(t, { L: () => s }),
                (function (e) {
                    ((e.PUBLIC = 'public'), (e.PRIVATE = 'private'));
                })(s || (s = {})));
        },
        92520: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => s });
            let s = function (e, t) {
                var r = -1,
                    s = e.length;
                for (t || (t = Array(s)); ++r < s;) t[r] = e[r];
                return t;
            };
        },
        94394: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => c });
            var s = r(88800),
                n = r(53548),
                i = r(58779),
                o = r(86722),
                l = r(63930),
                a = r(51360);
            let c = (0, i.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: r, objectPosY: i, objectType: c }) => {
                    let u = (0, a.N)(),
                        d = (0, n.useContext)(o.p)?.loadedSession,
                        h = [c, t, r, i].join(':'),
                        [p, f] = (0, n.useState)(() => ({ client: u, identity: h, blockSession: d, viewSession: u.createBlockViewSession() }));
                    (p.client !== u || p.identity !== h || p.blockSession !== d) &&
                        f({ client: u, identity: h, blockSession: d, viewSession: u.createBlockViewSession() });
                    let m = (0, n.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: r, objectPosY: i, objectType: c }, viewSession: p.viewSession }),
                        [t, r, i, c, p.viewSession],
                    );
                    return (0, s.jsx)(l.l, { value: m, children: e });
                },
            );
        },
        95958: (e, t, r) => {
            'use strict';
            r.d(t, { J9: () => l, NU: () => i, R8: () => u, U_: () => n, VT: () => o, Vj: () => d, n4: () => c, uU: () => s, z9: () => a });
            var s = 'http.method',
                n = 'http.url',
                i = 'http.url.query',
                o = 'http.request.headers',
                l = 'http.response.headers',
                a = 'http.status_code',
                c = 'http.response.duration',
                u = 'exception.message',
                d = 'exception.code';
        },
        98331: (e, t, r) => {
            'use strict';
            function s({ component: e, status: t, method: r, path: s, host: n }) {
                let i = n ? `${n} ` : '';
                return `[${e}] Request ${t} ${r} ${i}${s}`;
            }
            r.d(t, { n: () => s });
        },
        98708: (e, t, r) => {
            'use strict';
            r.d(t, { s: () => i });
            var s = r(53548),
                n = r(21450);
            let i = () => {
                let e = (0, s.useContext)(n.I);
                return (0, s.useMemo)(() => (e ? { evgenInstance: e } : null), [e]);
            };
        },
    },
]);

'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2837, 7266, 9638],
    {
        662: (e, t, n) => {
            n.d(t, { BL: () => u, Gv: () => d, L5: () => c });
            var s = n(53548),
                r = typeof window > 'u',
                o = !r,
                { innerWidth: i = 0, innerHeight: l = 0 } = r ? {} : window,
                a = { threshold: 0, preflightCheck: !0 };
            function c(e, t = 'data-intersection-property-id') {
                return e?.getAttribute?.(t) ?? e.attributes[0];
            }
            function d(e, t) {
                let n = new IntersectionObserver((t) => {
                    t.forEach((t) => {
                        e(t, n);
                    });
                }, t);
                return n;
            }
            function u(e, t, n) {
                let [{ freezeOnceVisible: u, preflightCheck: h, ..._ }, p = !1] = 'boolean' == typeof t || void 0 === t ? [a, t] : [{ ...a, ...t }, n],
                    [m, f] = (0, s.useState)({}),
                    v = (0, s.useRef)(new Set()),
                    g = (0, s.useMemo)(
                        () =>
                            p || r
                                ? null
                                : d((e) => {
                                      let t = c(e.target);
                                      if (t && g) {
                                          if (v.current.has(t)) return;
                                          (f((n) => ({ ...n, [t]: { isIntersecting: e.isIntersecting } })),
                                              u && e.isIntersecting && (v.current.add(t), g.unobserve(e.target)));
                                      }
                                  }, _),
                        [p],
                    );
                return (
                    o &&
                        (0, s.useLayoutEffect)(
                            () => (
                                g &&
                                    !p &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                h &&
                                                (t = (function (e) {
                                                    let { top: t, right: n, bottom: s, left: r } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= l) || (s >= 0 && s <= l)) && ((r >= 0 && r <= i) || (n >= 0 && n <= i));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                f((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || g.observe(e.current);
                                        }
                                    }),
                                () => {
                                    g && g.disconnect();
                                }
                            ),
                            [p, g, e.length],
                        ),
                    m
                );
            }
        },
        1812: (e, t, n) => {
            n.d(t, { A: () => s });
            let s = (0, n(12284).A)(Object.getPrototypeOf, Object);
        },
        1952: (e, t, n) => {
            n.d(t, { W: () => i });
            var s = n(12540),
                r = n(88800),
                o = {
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
            function i(e) {
                let { isActive: t, className: n, radius: i = 'm', width: l, height: a, children: c, ...d } = e,
                    u = {};
                return (
                    void 0 !== l && (u.width = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    void 0 !== a && (u.height = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    (0, r.jsx)('div', {
                        className: (0, s.t)(o.root, o['root_radius_'.concat(i)], { [o.root_active]: t }, n),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ...d,
                        style: u,
                        children: c,
                    })
                );
            }
        },
        2111: (e, t, n) => {
            var s, r;
            (n.d(t, { n: () => r, o: () => s }),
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
                })(r || (r = {})));
        },
        4182: (e, t, n) => {
            var s;
            (n.d(t, { r: () => s }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(s || (s = {})));
        },
        5836: (e, t, n) => {
            var s;
            (n.d(t, { J: () => s }),
                (function (e) {
                    ((e.OWN = 'OWN'), (e.UGC = 'UGC'), (e.OWN_REPLACED_TO_UGC = 'OWN_REPLACED_TO_UGC'), (e.EXTERNAL = 'EXTERNAL'));
                })(s || (s = {})));
        },
        7600: (e, t, n) => {
            n.d(t, { S: () => a });
            var s = n(53548),
                r = n(58779),
                o = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        7887: (e, t, n) => {
            var s;
            (n.d(t, { E: () => s }),
                (function (e) {
                    ((e.KIDS = 'kids'), (e.BOOKMATE = 'bookmate'));
                })(s || (s = {})));
        },
        10889: (e, t, n) => {
            n.d(t, { C: () => o });
            var s = n(25005),
                r = n(53548),
                o = ({ isEnabled: e = !0, onClick: t, shouldStartFromUnscale: n }) => {
                    let { state: o, toggleFalse: i, toggleTrue: l } = (0, s.e)(!1),
                        { state: a, toggleFalse: c, toggleTrue: d } = (0, s.e)(!1),
                        u = (0, r.useCallback)(
                            (s) => {
                                (t?.(s), e && (n ? d() : l()), s.stopPropagation(), s.preventDefault());
                            },
                            [e, t, n, l, d],
                        );
                    return {
                        handleAnimationEnd: (0, r.useCallback)(() => {
                            (i(), c());
                        }, [i, c]),
                        handleClick: u,
                        scaleAnimation: o,
                        unscaleAnimation: a,
                    };
                };
        },
        14231: (e, t, n) => {
            n.d(t, { A: () => r });
            var s = n(31907);
            let r = (0, n(26304).A)(function (e, t, n) {
                (0, s.A)(e, t, n);
            });
        },
        14902: (e, t, n) => {
            n.d(t, { t: () => i });
            var s = n(12540),
                r = n(88800),
                o = { root: '_root_1g2z9_1', horizontal: '_horizontal_1g2z9_7', hasLabel: '_hasLabel_1g2z9_10', vertical: '_vertical_1g2z9_14' },
                i = ({ className: e, orientation: t = 'horizontal', children: n, ...i }) => {
                    let l = n && (0, r.jsx)('span', { children: n });
                    return (0, r.jsx)('div', {
                        className: (0, s.t)(o.root, { [o[t]]: t, [o.hasLabel]: l }, e),
                        ...i,
                        role: 'separator',
                        'aria-orientation': t,
                        children: l,
                    });
                };
        },
        14965: (e, t, n) => {
            n.d(t, { t: () => s });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: r = {}, ...o } = t,
                        i = e || 'Internal error';
                    (super(i, o), (this.message = i), (this.code = n), (this.data = r), (this.stack = Error(i).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
        },
        17017: (e, t, n) => {
            var s;
            (n.d(t, { Z: () => s }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(s || (s = {})));
        },
        17533: (e, t, n) => {
            n.d(t, { I: () => u });
            var s = n(53548),
                r = n(97342),
                o = n(58779),
                i = n(21450),
                l = n(98504),
                a = n(64179),
                c = n(21646),
                d = n(61647);
            let u = (0, o.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(i.I),
                    { hash: t } = (0, a.g)(),
                    { screen: n, tab: o } = (0, c.j)();
                return (0, d.c)((s) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, r.rw)(e, {
                            ...s,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(o ?? l.Ve),
                        });
                });
            });
        },
        19388: (e, t, n) => {
            var s;
            (n.d(t, { f: () => s }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(s || (s = {})));
        },
        19840: (e, t, n) => {
            (n.d(t, { G: () => r }), n(46606));
            var s = n(91136);
            class r extends s.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        21891: (e, t, n) => {
            n.d(t, { A: () => l });
            var s = n(44815),
                r = n(83169),
                o = n(19642),
                i = n(30918);
            let l = function (e, t, n) {
                if (!(0, i.A)(n)) return !1;
                var l = typeof t;
                return ('number' == l ? !!((0, r.A)(n) && (0, o.A)(t, n.length)) : 'string' == l && t in n) && (0, s.A)(n[t], e);
            };
        },
        24792: (e, t, n) => {
            n.d(t, { Z: () => _, m: () => m });
            var s = n(12540),
                r = n(24767),
                o = n(53548),
                i = n(98742),
                l = n(88800),
                a = n(87819),
                c = n(85364),
                d = n(12485),
                u = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                h = (e) => {
                    let { className: t, children: n, arrow: i, rootNode: c, forwardRef: d, text: h, ..._ } = e;
                    return (0, l.jsx)(a.XF, {
                        root: c,
                        children: (0, l.jsxs)('div', {
                            className: (0, s.t)(u.root, t),
                            ref: d,
                            ..._,
                            children: [
                                (0, o.isValidElement)(i) && i,
                                (0, l.jsx)(r.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: u.text, children: null != n ? n : h }),
                            ],
                        }),
                    });
                },
                _ = (0, o.forwardRef)((e, t) => (0, l.jsx)(h, { forwardRef: t, ...e })),
                p = { delay: { open: 200, close: 0 } },
                m = (e) => {
                    let { enableAriaDescribedby: t = !1, text: n, children: s, referenceRef: r, ...u } = e,
                        [h, m] = Array.isArray(s) ? s : [s],
                        f = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: n = 'top',
                                    open: s,
                                    onOpenChange: r,
                                    isHoverEnabled: i = !0,
                                    isFocusEnabled: u = !0,
                                    offsetOptions: h,
                                    flipOptions: _ = {},
                                    shiftOptions: m = {},
                                    hoverSettings: f = p,
                                    enabled: v = !0,
                                    arrowProps: g,
                                } = e,
                                [b, E] = (0, o.useState)(t),
                                I = (0, o.useRef)(null),
                                y = null != s ? s : b,
                                O = null != r ? r : E,
                                C = (0, a.we)({
                                    placement: n,
                                    open: y,
                                    onOpenChange: O,
                                    whileElementsMounted: c.ll,
                                    middleware: [(0, d.cY)(h), (0, d.UU)({ crossAxis: n.includes('-'), ..._ }), (0, d.BN)(m), (0, d.UE)({ element: I }), (0, d.jD)()],
                                }),
                                S = C.context,
                                x = (0, a.Mk)(S, { move: !1, enabled: i && v, ...f }),
                                w = (0, a.iQ)(S, { enabled: u && v }),
                                A = (0, a.s9)(S),
                                k = (0, a.It)(S, { role: 'tooltip' }),
                                T = (0, a.bv)([x, w, A, k]),
                                N = (0, o.useMemo)(() => {
                                    if (g) return (0, l.jsx)(a.ie, { ref: I, context: C.context, ...g });
                                }, [g, C.context]);
                            return (0, o.useMemo)(() => {
                                var e;
                                return { open: y, setOpen: O, arrow: N, referenceHidden: null == (e = C.middlewareData.hide) ? void 0 : e.referenceHidden, ...T, ...C };
                            }, [y, O, N, T, C]);
                        })(u),
                        v = (0, o.useId)(),
                        g = (0, o.useId)(),
                        b = (0, o.useId)(),
                        E = (0, a.SV)([f.refs.setReference, r]);
                    return (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, o.cloneElement)(h, { ref: E, ...(t ? { 'aria-describedby': v } : {}), ...f.getReferenceProps(), ...(0, i.OZ)(u), key: g }),
                            f.context.open
                                ? (0, o.cloneElement)(null != m ? m : (0, l.jsx)(_, {}), {
                                      ref: f.refs.setFloating,
                                      style: { ...f.floatingStyles, visibility: f.referenceHidden ? 'hidden' : 'visible' },
                                      text: n,
                                      arrow: f.arrow,
                                      ...(t ? { id: v } : {}),
                                      ...f.getFloatingProps(),
                                      key: b,
                                  })
                                : null,
                        ],
                    });
                };
        },
        24842: (e, t, n) => {
            n.d(t, { A: () => o });
            let s = function (e, t, n) {
                switch (n.length) {
                    case 0:
                        return e.call(t);
                    case 1:
                        return e.call(t, n[0]);
                    case 2:
                        return e.call(t, n[0], n[1]);
                    case 3:
                        return e.call(t, n[0], n[1], n[2]);
                }
                return e.apply(t, n);
            };
            var r = Math.max;
            let o = function (e, t, n) {
                return (
                    (t = r(void 0 === t ? e.length - 1 : t, 0)),
                    function () {
                        for (var o = arguments, i = -1, l = r(o.length - t, 0), a = Array(l); ++i < l;) a[i] = o[t + i];
                        i = -1;
                        for (var c = Array(t + 1); ++i < t;) c[i] = o[i];
                        return ((c[t] = n(a)), s(e, this, c));
                    }
                );
            };
        },
        26304: (e, t, n) => {
            n.d(t, { A: () => o });
            var s = n(71029),
                r = n(21891);
            let o = function (e) {
                return (0, s.A)(function (t, n) {
                    var s = -1,
                        o = n.length,
                        i = o > 1 ? n[o - 1] : void 0,
                        l = o > 2 ? n[2] : void 0;
                    for (
                        i = e.length > 3 && 'function' == typeof i ? (o--, i) : void 0,
                            l && (0, r.A)(n[0], n[1], l) && ((i = o < 3 ? void 0 : i), (o = 1)),
                            t = Object(t);
                        ++s < o;
                    ) {
                        var a = n[s];
                        a && e(t, a, s, i);
                    }
                    return t;
                });
            };
        },
        27673: (e, t, n) => {
            var s;
            (n.d(t, { y: () => s }),
                (function (e) {
                    ((e.DEFAULT = 'default'), (e.MIX = 'mix'), (e.Q2V = 'q2v'), (e.MULTIVIBE = 'multivibe'));
                })(s || (s = {})));
        },
        31266: (e, t, n) => {
            n.d(t, { F: () => d });
            var s = n(88800),
                r = n(53548),
                o = n(58779),
                i = n(68573),
                l = n(86722),
                a = n(51360);
            let c = (e, t, n) => {
                    let s = e.createBlockViewSession(),
                        r = !1;
                    return { claimLoadedSession: () => (r ? null : ((r = !0), s)), client: e, identity: t, loadedSession: s, screenSession: n };
                },
                d = (0, o.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: o, blockType: d, children: u, objectsCount: h }) => {
                        let _ = (0, a.N)(),
                            p = (0, r.useContext)(i.k)?.session,
                            m = [e, d, n, o].join(':'),
                            [f, v] = (0, r.useState)(() => c(_, m, p));
                        (f.client !== _ || f.identity !== m || f.screenSession !== p) && v(c(_, m, p));
                        let g = (0, r.useMemo)(
                            () => ({
                                claimLoadedSession: f.claimLoadedSession,
                                loadedSession: f.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: o, blockType: d, objectsCount: h },
                            }),
                            [e, t, n, o, d, h, f.claimLoadedSession, f.loadedSession],
                        );
                        return (0, s.jsx)(l.p, { value: g, children: u });
                    },
                );
        },
        31907: (e, t, n) => {
            n.d(t, { A: () => C });
            var s = n(28379),
                r = n(83367),
                o = n(44815);
            let i = function (e, t, n) {
                ((void 0 === n || (0, o.A)(e[t], n)) && (void 0 !== n || t in e)) || (0, r.A)(e, t, n);
            };
            var l = n(94729),
                a = n(41321),
                c = n(26630),
                d = n(92520),
                u = n(64824),
                h = n(84434),
                _ = n(88710),
                p = n(48846),
                m = n(61759),
                f = n(7865),
                v = n(30918),
                g = n(57276),
                b = n(64664);
            let E = function (e, t) {
                if (('constructor' !== t || 'function' != typeof e[t]) && '__proto__' != t) return e[t];
            };
            var I = n(64724),
                y = n(45170);
            let O = function (e, t, n, s, r, o, l) {
                    var O = E(e, n),
                        C = E(t, n),
                        S = l.get(C);
                    if (S) return void i(e, n, S);
                    var x = o ? o(O, C, n + '', e, t, l) : void 0,
                        w = void 0 === x;
                    if (w) {
                        var A = (0, _.A)(C),
                            k = !A && (0, m.A)(C),
                            T = !A && !k && (0, b.A)(C);
                        ((x = C), A || k || T)
                            ? (0, _.A)(O)
                                ? (x = O)
                                : (0, p.A)(O)
                                  ? (x = (0, d.A)(O))
                                  : k
                                    ? ((w = !1), (x = (0, a.A)(C, !0)))
                                    : T
                                      ? ((w = !1), (x = (0, c.A)(C, !0)))
                                      : (x = [])
                            : (0, g.A)(C) || (0, h.A)(C)
                              ? ((x = O), (0, h.A)(O))
                                  ? (x = (0, I.A)(O, (0, y.A)(O)))
                                  : (!(0, v.A)(O) || (0, f.A)(O)) && (x = (0, u.A)(C))
                              : (w = !1);
                    }
                    (w && (l.set(C, x), r(x, C, s, o, l), l.delete(C)), i(e, n, x));
                },
                C = function e(t, n, r, o, a) {
                    t !== n &&
                        (0, l.A)(
                            n,
                            function (l, c) {
                                if ((a || (a = new s.A()), (0, v.A)(l))) O(t, n, c, r, e, o, a);
                                else {
                                    var d = o ? o(E(t, c), l, c + '', t, n, a) : void 0;
                                    (void 0 === d && (d = l), i(t, c, d));
                                }
                            },
                            y.A,
                        );
                };
        },
        34431: (e, t, n) => {
            n.d(t, { Y: () => o });
            var s = n(53548),
                r = n(61013),
                o = (e) => {
                    let [t, n] = (0, s.useState)(!0),
                        [o, i] = (0, s.useState)(!0),
                        l = () => {
                            let t = e?.current;
                            t && (n(0 === t.scrollLeft), i(t.scrollWidth - t.scrollLeft <= t.offsetWidth + 10));
                        };
                    ((0, s.useEffect)(() => {
                        l();
                    }, [e, l]),
                        (0, s.useEffect)(() => {
                            let t = e?.current;
                            return (
                                t?.addEventListener('scroll', l),
                                window.addEventListener('resize', l),
                                () => {
                                    (t?.removeEventListener('scroll', l), window.removeEventListener('resize', l));
                                }
                            );
                        }, [e, l]));
                    let a = (0, s.useMemo)(
                        () =>
                            (0, r.A)(
                                () => {
                                    e && e.current && (e.current.scrollLeft += e.current.offsetWidth / 2);
                                },
                                420,
                                { trailing: !1 },
                            ),
                        [e],
                    );
                    return {
                        swipeBackward: (0, s.useMemo)(
                            () =>
                                (0, r.A)(
                                    () => {
                                        e && e.current && (e.current.scrollLeft -= e.current.offsetWidth / 2);
                                    },
                                    420,
                                    { trailing: !1 },
                                ),
                            [e],
                        ),
                        swipeForward: a,
                        shouldBackwardButtonBeDisabled: t,
                        shouldForwardButtonBeDisabled: o,
                        shouldHideControls: t && o,
                    };
                };
        },
        37322: (e, t, n) => {
            n.d(t, { t: () => l });
            var s = n(12540),
                r = n(24767),
                o = n(88800),
                i = { root: '_root_bjogd_1' },
                l = ({ children: e, className: t, size: n = 's', ...l }) =>
                    (0, o.jsx)(r.t, { variant: 'div', type: 'text', size: n, lineClamp: 1, className: (0, s.t)(i.root, t), ...l, children: e });
        },
        37848: (e, t, n) => {
            n.d(t, { a: () => _ });
            var s = n(88800),
                r = n(53548),
                o = n(68573),
                i = n(58779),
                l = n(51360),
                a = n(80822),
                c = n(97342),
                d = n(64179);
            let u = new WeakMap();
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
                    let n =
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                n = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                s = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && s());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), s());
                                },
                            };
                        })();
                    (u.set(t, n), (this.queue = n));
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
            let _ = (0, i.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let i = (0, l.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [_, p] = (0, r.useState)(() => {
                            let e = new h(i.createScreenSession().screenViewUuid, i);
                            return { client: i, input: n, isReady: u, scope: u ? i.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: s }) => {
                            let { hash: o } = (0, d.g)(),
                                i = (0, r.useRef)(void 0);
                            (0, r.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === i.current) {
                                    let { href: e, search: t } = window.location;
                                    i.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let r = i.current;
                                r &&
                                    n &&
                                    o &&
                                    ((i.current = null),
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: s,
                                        hash: o,
                                        deepLink: r,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, o, n, s]);
                        })({ client: i, enabled: t, isScreenReady: u, to: n.pageId }),
                        _.client !== i || _.input.pageId !== n.pageId || _.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new h(i.createScreenSession().screenViewUuid, i),
                            r = { client: i, input: n, isReady: u, scope: u ? i.createScreenScope(n, t) : null, session: t };
                        return (p(r), (0, s.jsx)(o.k, { value: r, children: e }));
                    }
                    if (
                        _.isReady !== u ||
                        _.input.mainObjectType !== n.mainObjectType ||
                        _.input.mainObjectId !== n.mainObjectId ||
                        _.input.displayReasonId !== n.displayReasonId ||
                        _.input.pageIdForFrom !== n.pageIdForFrom ||
                        _.input.pagePlacement !== n.pagePlacement ||
                        _.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ..._, input: n, isReady: u, scope: u ? i.createScreenScope(n, _.session) : null };
                        return (p(t), (0, s.jsx)(o.k, { value: t, children: e }));
                    }
                    return (0, s.jsx)(o.k, { value: _, children: e });
                },
            );
        },
        41039: (e, t, n) => {
            var s;
            (n.d(t, { Q: () => s }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(s || (s = {})));
        },
        41747: (e, t, n) => {
            var s;
            (n.d(t, { O: () => s }),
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
        45361: (e, t, n) => {
            var s;
            (n.d(t, { w: () => s }), ((s || (s = {})).SMART_PREVIEW = 'smart_preview'));
        },
        46606: (e, t, n) => {
            var s;
            (n.d(t, { X: () => s }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(s || (s = {})));
        },
        46640: (e, t, n) => {
            n.d(t, { D: () => a });
            var s = n(53548),
                r = n(58779),
                o = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object && n && n.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        47149: (e, t, n) => {
            var s;
            (n.d(t, { D: () => s }),
                (function (e) {
                    ((e.TRACK = 'track'),
                        (e.WAVE = 'wave'),
                        (e.MULTIVIBE_WAVE = 'multivibe_wave'),
                        (e.QUERY_TO_VIBE = 'q2v_wave'),
                        (e.ARTIST = 'artist'),
                        (e.PLAYLIST = 'playlist'),
                        (e.ALBUM = 'album'),
                        (e.OTHER = 'other'),
                        (e.SEARCH = 'search'));
                })(s || (s = {})));
        },
        48686: (e, t, n) => {
            n.d(t, { W: () => a });
            var s = n(53548),
                r = n(58779),
                o = n(64179),
                i = n(51360),
                l = n(74304);
            let a = (0, r.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, s.useRef)(!1),
                    n = (0, i.N)(),
                    { hash: r } = (0, o.g)(),
                    a = (0, l.w)(),
                    c = (0, s.useMemo)(() => (a ? n.createBlockReporter(a.snapshot) : null), [n, a]);
                (0, s.useEffect)(() => {
                    e && a && c && !t.current && c.loaded({ objectsCount: a.snapshot.block.objectsCount, viewUuid: a.block.loadedSession.start() }) && (t.current = !0);
                }, [e, r, c, a]);
            });
        },
        48846: (e, t, n) => {
            n.d(t, { A: () => o });
            var s = n(83169),
                r = n(50273);
            let o = function (e) {
                return (0, r.A)(e) && (0, s.A)(e);
            };
        },
        50524: (e, t, n) => {
            n.d(t, { q: () => l });
            var s = n(12540),
                r = n(53548),
                o = n(88800),
                i = {
                    wrapper: '_wrapper_y8x8a_1',
                    fullCircle: '_fullCircle_y8x8a_5',
                    progressCircle: '_progressCircle_y8x8a_10',
                    progressCircle_withRoundStroke: '_progressCircle_withRoundStroke_y8x8a_15',
                },
                l = (e) => {
                    let {
                            className: t,
                            value: n,
                            max: l = 100,
                            size: a = 14,
                            strokeWidth: c = 2,
                            withRoundStroke: d,
                            'aria-valuetext': u,
                            'aria-busy': h,
                            progressCircleClassName: _,
                            fullCircleClassName: p,
                            ...m
                        } = e,
                        f = (a - c) / 2,
                        v = f + c / 2,
                        g = 2 * Math.PI * f,
                        b = 0.25 * g,
                        E = (0, r.useMemo)(() => {
                            let e = Math.max(Math.min(n, l), 0) / l;
                            return ''.concat(e * g, ' ').concat((1 - e) * g);
                        }, [l, n, g]);
                    return (0, o.jsx)('div', {
                        'aria-busy': h,
                        className: t,
                        'aria-valuetext': u,
                        role: 'progressbar',
                        'aria-valuemin': 0,
                        'aria-valuemax': l,
                        'aria-valuenow': n,
                        'data-test-id': m['data-test-id'],
                        children: (0, o.jsxs)('svg', {
                            className: i.wrapper,
                            width: a,
                            height: a,
                            viewBox: '0 0 '.concat(a, ' ').concat(a),
                            children: [
                                (0, o.jsx)('circle', { className: (0, s.t)(i.fullCircle, p), r: f, strokeWidth: c, cx: v, cy: v, role: 'presentation' }),
                                (0, o.jsx)('circle', {
                                    className: (0, s.t)(i.progressCircle, { [i.progressCircle_withRoundStroke]: d }, _),
                                    r: f,
                                    strokeWidth: c,
                                    cx: v,
                                    cy: v,
                                    strokeDashoffset: b,
                                    strokeDasharray: E,
                                    role: 'presentation',
                                }),
                            ],
                        }),
                    });
                };
        },
        52104: (e, t, n) => {
            n.d(t, { g: () => a });
            var s = n(53548),
                r = n(58779),
                o = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
                    n?.started();
                });
            });
        },
        56949: (e, t, n) => {
            n.d(t, { Te: () => O, XW: () => C });
            var s = n(53548),
                r = n(53405);
            function o(e, t, n) {
                let s,
                    r = n.initialDeps ?? [];
                function o() {
                    var o, i, l, a;
                    let c, d;
                    n.key && (null == (o = n.debug) ? void 0 : o.call(n)) && (c = Date.now());
                    let u = e();
                    if (!(u.length !== r.length || u.some((e, t) => r[t] !== e))) return s;
                    if (
                        ((r = u),
                        n.key && (null == (i = n.debug) ? void 0 : i.call(n)) && (d = Date.now()),
                        (s = t(...u)),
                        n.key && (null == (l = n.debug) ? void 0 : l.call(n)))
                    ) {
                        let e = Math.round((Date.now() - c) * 100) / 100,
                            t = Math.round((Date.now() - d) * 100) / 100,
                            s = t / 16,
                            r = (e, t) => {
                                for (e = String(e); e.length < t;) e = ' ' + e;
                                return e;
                            };
                        console.info(
                            `%c⏱ ${r(t, 5)} /${r(e, 5)} ms`,
                            `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * s, 120))}deg 100% 31%);`,
                            null == n ? void 0 : n.key,
                        );
                    }
                    return (null == (a = null == n ? void 0 : n.onChange) || a.call(n, s), s);
                }
                return (
                    (o.updateDeps = (e) => {
                        r = e;
                    }),
                    o
                );
            }
            function i(e, t) {
                if (void 0 !== e) return e;
                throw Error(`Unexpected undefined${t ? `: ${t}` : ''}`);
            }
            let l = (e, t, n) => {
                    let s;
                    return function (...r) {
                        (e.clearTimeout(s), (s = e.setTimeout(() => t.apply(this, r), n)));
                    };
                },
                a = (e) => e,
                c = (e) => {
                    let t = Math.max(e.startIndex - e.overscan, 0),
                        n = Math.min(e.endIndex + e.overscan, e.count - 1),
                        s = [];
                    for (let e = t; e <= n; e++) s.push(e);
                    return s;
                },
                d = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let r = (e) => {
                        let { width: n, height: s } = e;
                        t({ width: Math.round(n), height: Math.round(s) });
                    };
                    if ((r(n.getBoundingClientRect()), !s.ResizeObserver)) return () => {};
                    let o = new s.ResizeObserver((t) => {
                        let s = () => {
                            let e = t[0];
                            if (null == e ? void 0 : e.borderBoxSize) {
                                let t = e.borderBoxSize[0];
                                if (t) return void r({ width: t.inlineSize, height: t.blockSize });
                            }
                            r(n.getBoundingClientRect());
                        };
                        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(s) : s();
                    });
                    return (
                        o.observe(n, { box: 'border-box' }),
                        () => {
                            o.unobserve(n);
                        }
                    );
                },
                u = { passive: !0 },
                h = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = () => {
                        t({ width: n.innerWidth, height: n.innerHeight });
                    };
                    return (
                        s(),
                        n.addEventListener('resize', s, u),
                        () => {
                            n.removeEventListener('resize', s);
                        }
                    );
                },
                _ = 'undefined' == typeof window || 'onscrollend' in window,
                p = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let r = 0,
                        o =
                            e.options.useScrollendEvent && _
                                ? () => void 0
                                : l(
                                      s,
                                      () => {
                                          t(r, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        i = (s) => () => {
                            let { horizontal: i, isRtl: l } = e.options;
                            ((r = i ? n.scrollLeft * ((l && -1) || 1) : n.scrollTop), o(), t(r, s));
                        },
                        a = i(!0),
                        c = i(!1);
                    (c(), n.addEventListener('scroll', a, u));
                    let d = e.options.useScrollendEvent && _;
                    return (
                        d && n.addEventListener('scrollend', c, u),
                        () => {
                            (n.removeEventListener('scroll', a), d && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                m = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let r = 0,
                        o =
                            e.options.useScrollendEvent && _
                                ? () => void 0
                                : l(
                                      s,
                                      () => {
                                          t(r, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        i = (s) => () => {
                            ((r = n[e.options.horizontal ? 'scrollX' : 'scrollY']), o(), t(r, s));
                        },
                        a = i(!0),
                        c = i(!1);
                    (c(), n.addEventListener('scroll', a, u));
                    let d = e.options.useScrollendEvent && _;
                    return (
                        d && n.addEventListener('scrollend', c, u),
                        () => {
                            (n.removeEventListener('scroll', a), d && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                f = (e, t, n) => {
                    if (null == t ? void 0 : t.borderBoxSize) {
                        let e = t.borderBoxSize[0];
                        if (e) return Math.round(e[n.options.horizontal ? 'inlineSize' : 'blockSize']);
                    }
                    return Math.round(e.getBoundingClientRect()[n.options.horizontal ? 'width' : 'height']);
                },
                v = (e, { adjustments: t = 0, behavior: n }, s) => {
                    var r, o;
                    null == (o = null == (r = s.scrollElement) ? void 0 : r.scrollTo) || o.call(r, { [s.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
                },
                g = (e, { adjustments: t = 0, behavior: n }, s) => {
                    var r, o;
                    null == (o = null == (r = s.scrollElement) ? void 0 : r.scrollTo) || o.call(r, { [s.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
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
                                    var n;
                                    (null == (n = t()) || n.disconnect(), (e = null));
                                },
                                observe: (e) => {
                                    var n;
                                    return null == (n = t()) ? void 0 : n.observe(e, { box: 'border-box' });
                                },
                                unobserve: (e) => {
                                    var n;
                                    return null == (n = t()) ? void 0 : n.unobserve(e);
                                },
                            };
                        })()),
                        (this.range = null),
                        (this.setOptions = (e) => {
                            (Object.entries(e).forEach(([t, n]) => {
                                void 0 === n && delete e[t];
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
                                    measureElement: f,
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
                            var t, n;
                            null == (n = (t = this.options).onChange) || n.call(t, this, e);
                        }),
                        (this.maybeNotify = o(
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
                            let n = new Map(),
                                s = new Map();
                            for (let r = t - 1; r >= 0; r--) {
                                let t = e[r];
                                if (n.has(t.lane)) continue;
                                let o = s.get(t.lane);
                                if ((null == o || t.end > o.end ? s.set(t.lane, t) : t.end < o.end && n.set(t.lane, !0), n.size === this.options.lanes)) break;
                            }
                            return s.size === this.options.lanes
                                ? Array.from(s.values()).sort((e, t) => (e.end === t.end ? e.index - t.index : e.end - t.end))[0]
                                : void 0;
                        }),
                        (this.getMeasurementOptions = o(
                            () => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled],
                            (e, t, n, s, r) => ((this.pendingMeasuredCacheIndexes = []), { count: e, paddingStart: t, scrollMargin: n, getItemKey: s, enabled: r }),
                            { key: !1 },
                        )),
                        (this.getMeasurements = o(
                            () => [this.getMeasurementOptions(), this.itemSizeCache],
                            ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: s, enabled: r }, o) => {
                                if (!r) return ((this.measurementsCache = []), this.itemSizeCache.clear(), []);
                                0 === this.measurementsCache.length &&
                                    ((this.measurementsCache = this.options.initialMeasurementsCache),
                                    this.measurementsCache.forEach((e) => {
                                        this.itemSizeCache.set(e.key, e.size);
                                    }));
                                let i = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
                                this.pendingMeasuredCacheIndexes = [];
                                let l = this.measurementsCache.slice(0, i);
                                for (let r = i; r < e; r++) {
                                    let e = s(r),
                                        i = 1 === this.options.lanes ? l[r - 1] : this.getFurthestMeasurement(l, r),
                                        a = i ? i.end + this.options.gap : t + n,
                                        c = o.get(e),
                                        d = 'number' == typeof c ? c : this.options.estimateSize(r),
                                        u = a + d,
                                        h = i ? i.lane : r % this.options.lanes;
                                    l[r] = { index: r, start: a, size: d, end: u, key: e, lane: h };
                                }
                                return ((this.measurementsCache = l), l);
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.calculateRange = o(
                            () => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes],
                            (e, t, n, s) =>
                                (this.range =
                                    e.length > 0 && t > 0
                                        ? (function ({ measurements: e, outerSize: t, scrollOffset: n, lanes: s }) {
                                              let r = e.length - 1,
                                                  o = E(0, r, (t) => e[t].start, n),
                                                  i = o;
                                              if (1 === s) for (; i < r && e[i].end < n + t;) i++;
                                              else if (s > 1) {
                                                  let l = Array(s).fill(0);
                                                  for (; i < r && l.some((e) => e < n + t);) {
                                                      let t = e[i];
                                                      ((l[t.lane] = t.end), i++);
                                                  }
                                                  let a = Array(s).fill(n + t);
                                                  for (; o > 0 && a.some((e) => e >= n);) {
                                                      let t = e[o];
                                                      ((a[t.lane] = t.start), o--);
                                                  }
                                                  ((o = Math.max(0, o - (o % s))), (i = Math.min(r, i + (s - 1 - (i % s)))));
                                              }
                                              return { startIndex: o, endIndex: i };
                                          })({ measurements: e, outerSize: t, scrollOffset: n, lanes: s })
                                        : null),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualIndexes = o(
                            () => {
                                let e = null,
                                    t = null,
                                    n = this.calculateRange();
                                return (
                                    n && ((e = n.startIndex), (t = n.endIndex)),
                                    this.maybeNotify.updateDeps([this.isScrolling, e, t]),
                                    [this.options.rangeExtractor, this.options.overscan, this.options.count, e, t]
                                );
                            },
                            (e, t, n, s, r) => (null === s || null === r ? [] : e({ startIndex: s, endIndex: r, overscan: t, count: n })),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.indexFromElement = (e) => {
                            let t = this.options.indexAttribute,
                                n = e.getAttribute(t);
                            return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
                        }),
                        (this._measureElement = (e, t) => {
                            let n = this.indexFromElement(e),
                                s = this.measurementsCache[n];
                            if (!s) return;
                            let r = s.key,
                                o = this.elementsCache.get(r);
                            (o !== e && (o && this.observer.unobserve(o), this.observer.observe(e), this.elementsCache.set(r, e)),
                                e.isConnected && this.resizeItem(n, this.options.measureElement(e, t, this)));
                        }),
                        (this.resizeItem = (e, t) => {
                            let n = this.measurementsCache[e];
                            if (!n) return;
                            let s = t - (this.itemSizeCache.get(n.key) ?? n.size);
                            0 !== s &&
                                ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange
                                    ? this.shouldAdjustScrollPositionOnItemSizeChange(n, s, this)
                                    : n.start < this.getScrollOffset() + this.scrollAdjustments) &&
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: (this.scrollAdjustments += s), behavior: void 0 }),
                                this.pendingMeasuredCacheIndexes.push(n.index),
                                (this.itemSizeCache = new Map(this.itemSizeCache.set(n.key, t))),
                                this.notify(!1));
                        }),
                        (this.measureElement = (e) => {
                            if (!e)
                                return void this.elementsCache.forEach((e, t) => {
                                    e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
                                });
                            this._measureElement(e, void 0);
                        }),
                        (this.getVirtualItems = o(
                            () => [this.getVirtualIndexes(), this.getMeasurements()],
                            (e, t) => {
                                let n = [];
                                for (let s = 0, r = e.length; s < r; s++) {
                                    let r = t[e[s]];
                                    n.push(r);
                                }
                                return n;
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualItemForOffset = (e) => {
                            let t = this.getMeasurements();
                            if (0 !== t.length) return i(t[E(0, t.length - 1, (e) => i(t[e]).start, e)]);
                        }),
                        (this.getOffsetForAlignment = (e, t, n = 0) => {
                            let s = this.getSize(),
                                r = this.getScrollOffset();
                            ('auto' === t && (t = e >= r + s ? 'end' : 'start'), 'center' === t ? (e += (n - s) / 2) : 'end' === t && (e -= s));
                            let o = this.options.horizontal ? 'scrollWidth' : 'scrollHeight';
                            return Math.max(
                                Math.min(
                                    (this.scrollElement
                                        ? 'document' in this.scrollElement
                                            ? this.scrollElement.document.documentElement[o]
                                            : this.scrollElement[o]
                                        : 0) - s,
                                    e,
                                ),
                                0,
                            );
                        }),
                        (this.getOffsetForIndex = (e, t = 'auto') => {
                            e = Math.max(0, Math.min(e, this.options.count - 1));
                            let n = this.measurementsCache[e];
                            if (!n) return;
                            let s = this.getSize(),
                                r = this.getScrollOffset();
                            if ('auto' === t)
                                if (n.end >= r + s - this.options.scrollPaddingEnd) t = 'end';
                                else {
                                    if (!(n.start <= r + this.options.scrollPaddingStart)) return [r, t];
                                    t = 'start';
                                }
                            let o = 'end' === t ? n.end + this.options.scrollPaddingEnd : n.start - this.options.scrollPaddingStart;
                            return [this.getOffsetForAlignment(o, t, n.size), t];
                        }),
                        (this.isDynamicMode = () => this.elementsCache.size > 0),
                        (this.cancelScrollToIndex = () => {
                            null !== this.scrollToIndexTimeoutId &&
                                this.targetWindow &&
                                (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), (this.scrollToIndexTimeoutId = null));
                        }),
                        (this.scrollToOffset = (e, { align: t = 'start', behavior: n } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === n && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getOffsetForAlignment(e, t), { adjustments: void 0, behavior: n }));
                        }),
                        (this.scrollToIndex = (e, { align: t = 'auto', behavior: n } = {}) => {
                            ((e = Math.max(0, Math.min(e, this.options.count - 1))),
                                this.cancelScrollToIndex(),
                                'smooth' === n && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'));
                            let s = this.getOffsetForIndex(e, t);
                            if (!s) return;
                            let [r, o] = s;
                            (this._scrollToOffset(r, { adjustments: void 0, behavior: n }),
                                'smooth' !== n &&
                                    this.isDynamicMode() &&
                                    this.targetWindow &&
                                    (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
                                        if (((this.scrollToIndexTimeoutId = null), this.elementsCache.has(this.options.getItemKey(e)))) {
                                            let [t] = i(this.getOffsetForIndex(e, o));
                                            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, { align: o, behavior: n });
                                        } else this.scrollToIndex(e, { align: o, behavior: n });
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
                                n = this.getMeasurements();
                            if (0 === n.length) t = this.options.paddingStart;
                            else if (1 === this.options.lanes) t = (null == (e = n[n.length - 1]) ? void 0 : e.end) ?? 0;
                            else {
                                let e = Array(this.options.lanes).fill(null),
                                    s = n.length - 1;
                                for (; s > 0 && e.some((e) => null === e);) {
                                    let t = n[s];
                                    (null === e[t.lane] && (e[t.lane] = t.end), s--);
                                }
                                t = Math.max(...e.filter((e) => null !== e));
                            }
                            return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
                        }),
                        (this._scrollToOffset = (e, { adjustments: t, behavior: n }) => {
                            this.options.scrollToFn(e, { behavior: n, adjustments: t }, this);
                        }),
                        (this.measure = () => {
                            ((this.itemSizeCache = new Map()), this.notify(!1));
                        }),
                        this.setOptions(e));
                }
            }
            let E = (e, t, n, s) => {
                    for (; e <= t;) {
                        let r = ((e + t) / 2) | 0,
                            o = n(r);
                        if (o < s) e = r + 1;
                        else {
                            if (!(o > s)) return r;
                            t = r - 1;
                        }
                    }
                    return e > 0 ? e - 1 : 0;
                },
                I = 'undefined' != typeof document ? s.useLayoutEffect : s.useEffect;
            function y(e) {
                let t = s.useReducer(() => ({}), {})[1],
                    n = {
                        ...e,
                        onChange: (n, s) => {
                            var o;
                            (s ? (0, r.flushSync)(t) : t(), null == (o = e.onChange) || o.call(e, n, s));
                        },
                    },
                    [o] = s.useState(() => new b(n));
                return (o.setOptions(n), I(() => o._didMount(), []), I(() => o._willUpdate()), o);
            }
            function O(e) {
                return y({ observeElementRect: d, observeElementOffset: p, scrollToFn: g, ...e });
            }
            function C(e) {
                return y({
                    getScrollElement: () => ('undefined' != typeof document ? window : null),
                    observeElementRect: h,
                    observeElementOffset: m,
                    scrollToFn: v,
                    initialOffset: () => ('undefined' != typeof document ? window.scrollY : 0),
                    ...e,
                });
            }
        },
        57276: (e, t, n) => {
            n.d(t, { A: () => d });
            var s = n(3176),
                r = n(1812),
                o = n(50273),
                i = Object.prototype,
                l = Function.prototype.toString,
                a = i.hasOwnProperty,
                c = l.call(Object);
            let d = function (e) {
                if (!(0, o.A)(e) || '[object Object]' != (0, s.A)(e)) return !1;
                var t = (0, r.A)(e);
                if (null === t) return !0;
                var n = a.call(t, 'constructor') && t.constructor;
                return 'function' == typeof n && n instanceof n && l.call(n) == c;
            };
        },
        62016: (e, t, n) => {
            n.d(t, { A: () => l });
            var s = n(89028),
                r = n(86763),
                o = s.A
                    ? function (e, t) {
                          return (0, s.A)(e, 'toString', {
                              configurable: !0,
                              enumerable: !1,
                              value: function () {
                                  return t;
                              },
                              writable: !0,
                          });
                      }
                    : r.A,
                i = Date.now;
            let l = (function (e) {
                var t = 0,
                    n = 0;
                return function () {
                    var s = i(),
                        r = 16 - (s - n);
                    if (((n = s), r > 0)) {
                        if (++t >= 800) return arguments[0];
                    } else t = 0;
                    return e.apply(void 0, arguments);
                };
            })(o);
        },
        62837: (e, t, n) => {
            n.d(t, { AS: () => h, Yw: () => s, JU: () => r, DQ: () => m, Ve: () => f, X1: () => d });
            var s,
                r,
                o = n(43297),
                i = (function () {
                    function e(e) {
                        ((this.observableValue = (0, o.vP)(e)), (this.prevValueByListener = new Map()));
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
                            var n = this;
                            void 0 === t && (t = { skipFirstChange: !1 });
                            var s = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (r) {
                                    if (r !== n.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && s) {
                                            s = !1;
                                            return;
                                        }
                                        (n.prevValueByListener.set(e, r), e(r));
                                    }
                                })
                            );
                        }),
                        e
                    );
                })();
            !(function () {
                function e(e) {
                    ((this.observableValue = (0, o.EW)(e)), (this.prevValueByListener = new Map()));
                }
                (Object.defineProperty(e.prototype, 'value', {
                    get: function () {
                        return this.observableValue.value;
                    },
                    enumerable: !1,
                    configurable: !0,
                }),
                    (e.prototype.onChange = function (e, t) {
                        var n = this;
                        void 0 === t && (t = { skipFirstChange: !1 });
                        var s = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (r) {
                                if (r !== n.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && s) {
                                        s = !1;
                                        return;
                                    }
                                    (n.prevValueByListener.set(e, r), e(r));
                                }
                            })
                        );
                    }));
            })();
            var l = n(14965);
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
            let d = (e) => {
                    let t = [];
                    for (let n of e) {
                        let [e, s] = n.split(':');
                        e && s && t.push({ type: e, id: s });
                    }
                    return t;
                },
                u = (e, t) => d(e).filter((e) => e.type === t);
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
                        (this.itemsObservable = new i(null)),
                        (this.isLoadingObservable = new i(!1)),
                        (this.errorObservable = new i(null)),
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
                    let n = u(e, t);
                    return (await Promise.all(n.map(async (e) => await this.getById(e.id)))).filter((e) => void 0 !== e);
                }
                async resolveAll(e) {
                    let t = d(e),
                        n = await Promise.all(
                            t.map(async (e) => {
                                let t = await this.getById(e.id);
                                return void 0 === t ? null : { disclaimerItem: t, disclaimerType: e.type };
                            }),
                        ),
                        s = {};
                    for (let e of n)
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
            })(r || (r = {}));
            // for PulseSync: END register substituted-track badge labels
            let _ = new Map([
                    [s.EXPLICIT_ICON, r.E],
                    [s.AGE_18_ICON, r.AGE_18],
                    [s.AGE_16_ICON, r.AGE_16],
                    [s.AGE_12_ICON, r.AGE_12],
                    [s.EXCLAMATION_ICON, r.EXCLAMATION],
                    // for PulseSync: BEGIN map the substituted-track icon to its label
                    [s.SUBSTITUTED_ICON, r.SUBSTITUTED],
                    // for PulseSync: END map the substituted-track icon to its label
                ]),
                // for PulseSync: BEGIN map substituted-track badge labels
                p = [s.EXPLICIT_ICON, s.AGE_18_ICON, s.AGE_16_ICON, s.AGE_12_ICON, s.SUBSTITUTED_ICON, s.EXCLAMATION_ICON],
                // for PulseSync: END map substituted-track badge labels
                m = (e) => {
                    let t = ((e, t) => {
                        for (let n of t) {
                            let t = u(e, n)[0];
                            if (t) return t;
                        }
                        return null;
                    })(e, p);
                    if (null === t) return null;
                    let n = _.get(t.type);
                    return void 0 !== n ? n : null;
                },
                f = (e, t) => u(e, t).length > 0;
        },
        64485: (e, t, n) => {
            var s;
            (n.d(t, { _: () => s }),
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
        67317: (e, t, n) => {
            var s;
            (n.d(t, { T: () => s }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(s || (s = {})));
        },
        71029: (e, t, n) => {
            n.d(t, { A: () => i });
            var s = n(86763),
                r = n(24842),
                o = n(62016);
            let i = function (e, t) {
                return (0, o.A)((0, r.A)(e, t, s.A), e + '');
            };
        },
        71142: (e, t, n) => {
            n.d(t, { M: () => h, h: () => _ });
            var s = n(12540),
                r = n(24767),
                o = n(12737),
                i = n(37322),
                l = n(53548),
                a = n(88800),
                c = {
                    root: '_root_1pv49_5',
                    top: '_top_1pv49_17',
                    bottom: '_bottom_1pv49_18',
                    bottom_left: '_bottom_left_1pv49_50',
                    bottom_right: '_bottom_right_1pv49_50',
                    label: '_label_1pv49_63',
                    controls: '_controls_1pv49_70',
                    controls_radius_default: '_controls_radius_default_1pv49_88',
                    controls_radius_round: '_controls_radius_round_1pv49_91',
                    controls_visible: '_controls_visible_1pv49_94',
                },
                d = {
                    root: '_root_yr9j2_5',
                    titleContainer: '_titleContainer_yr9j2_11',
                    wrapper: '_wrapper_yr9j2_16',
                    content: '_content_yr9j2_22',
                    content_left: '_content_left_yr9j2_30',
                    description: '_description_yr9j2_34',
                    content_center: '_content_center_yr9j2_37',
                    content_right: '_content_right_yr9j2_44',
                    title: '_title_yr9j2_11',
                    content_linesCount_1: '_content_linesCount_1_yr9j2_57',
                    content_linesCount_2: '_content_linesCount_2_yr9j2_60',
                    content_linesCount_3: '_content_linesCount_3_yr9j2_63',
                    content_linesCount_4: '_content_linesCount_4_yr9j2_66',
                },
                u = (e) => {
                    let {
                        forwardRef: t,
                        view: n,
                        className: i,
                        textPosition: l = 'left',
                        contentLinesCount: c = 2,
                        title: u,
                        description: h,
                        explicitMarkComponent: _,
                        chart: p,
                        children: m,
                        srTitle: f,
                        wrapperClassName: v,
                        ...g
                    } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, s.t)(d.root, i),
                        ref: t,
                        ...g,
                        children: [
                            (0, a.jsx)(o.t, { children: null != f ? f : u }),
                            (0, a.jsx)('div', { className: d.viewContainer, children: n }),
                            (0, a.jsxs)('div', {
                                className: (0, s.t)(d.wrapper, v),
                                children: [
                                    p,
                                    (0, a.jsxs)('div', {
                                        className: (0, s.t)(d.content, d['content_'.concat(l)], d['content_linesCount_'.concat(c)]),
                                        children: [
                                            u &&
                                                (0, a.jsxs)('div', {
                                                    className: d.titleContainer,
                                                    children: [
                                                        (0, a.jsx)(r.t, {
                                                            className: d.title,
                                                            variant: 'div',
                                                            type: 'entity',
                                                            size: 's',
                                                            weight: 'medium',
                                                            lineClamp: 2,
                                                            children: u,
                                                        }),
                                                        _,
                                                    ],
                                                }),
                                            h,
                                            m,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                h = (0, l.forwardRef)((e, t) => (0, a.jsx)(u, { forwardRef: t, ...e })),
                _ = (e) => {
                    let {
                            className: t,
                            playControl: n,
                            likeControl: r,
                            menuControl: o,
                            pinControl: l,
                            trailerControl: d,
                            isVisible: u,
                            radius: h = 'default',
                            bottomContainerClassName: _,
                            labelText: p,
                        } = e,
                        m = d || n,
                        f = o || r;
                    return (0, a.jsxs)('div', {
                        className: (0, s.t)(c.root, c.controls, { [c.controls_visible]: u }, c['controls_radius_'.concat(h)], t),
                        children: [
                            (0, a.jsx)('div', { className: c.top, children: l }),
                            (0, a.jsxs)('div', {
                                className: (0, s.t)(c.bottom, _),
                                children: [
                                    m && (0, a.jsxs)('div', { className: c.bottom_left, children: [d, n] }),
                                    f && (0, a.jsxs)('div', { className: c.bottom_right, children: [o, r] }),
                                ],
                            }),
                            !!p && (0, a.jsx)(i.t, { className: c.label, children: p }),
                        ],
                    });
                };
        },
        71899: (e, t, n) => {
            n.d(t, { D: () => u });
            var s = n(12540),
                r = n(88623),
                o = n(19696),
                i = n(31006),
                l = n(53548),
                a = n(88800),
                c = n(11689),
                d = {
                    searchIcon: '_searchIcon_4sht9_1',
                    searchIcon_disabled: '_searchIcon_disabled_4sht9_7',
                    searchContainer: '_searchContainer_4sht9_16',
                    searchInput: '_searchInput_4sht9_20',
                    reset: '_reset_4sht9_24',
                    reset_show: '_reset_show_4sht9_33',
                },
                u = (e) => {
                    let {
                            onChange: t,
                            placeholder: n,
                            initialValue: u = '',
                            correctedValue: h,
                            size: _ = 'xxxs',
                            resetButtonAriaLabel: p = '',
                            disabled: m,
                            autoFocus: f,
                            shouldPreventAutoFocusScroll: v,
                            withResetButton: g = !0,
                            onResetClick: b,
                            className: E,
                            innerInputProps: I,
                            searchIconProps: y,
                            resetButtonProps: O,
                        } = e,
                        [C, S] = (0, l.useState)(u),
                        [x, w] = (0, l.useState)(!!u),
                        A = (0, l.useRef)(null),
                        k = (0, l.useMemo)(() => (0, c.A)(t, 500), [t]);
                    (0, l.useEffect)(() => {
                        var e;
                        f && (null == (e = A.current) || e.focus({ preventScroll: v }));
                    }, [f, v]);
                    let T = (0, l.useCallback)(
                            (e) => {
                                let n = e.length > 0;
                                (S(e), k(e), n ? (k(e), w(!0)) : (t(e), w(!1)));
                            },
                            [k, t],
                        ),
                        N = (0, l.useCallback)(
                            (e) => {
                                T(e.target.value);
                            },
                            [T],
                        );
                    (0, l.useEffect)(() => {
                        var e;
                        h && (T(h), null == (e = A.current) || e.focus());
                    }, [T, h]);
                    let j = (0, l.useCallback)(() => {
                            var e;
                            (S(''), t(''), w(!1), null == b || b(), null == (e = A.current) || e.focus());
                        }, [t, b]),
                        R = (0, l.useMemo)(() => {
                            let { className: e, ...t } = null != y ? y : {};
                            return (0, a.jsx)(o.t, { variant: 'search', className: (0, s.t)(d.searchIcon, { [d.searchIcon_disabled]: m }, e), size: 'xs', ...t });
                        }, [m, y]),
                        L = (0, l.useMemo)(
                            () =>
                                (0, a.jsx)(i.t, {
                                    radius: 'round',
                                    className: (0, s.t)(d.reset, { [d.reset_show]: x }),
                                    'aria-label': p,
                                    size: _,
                                    disabled: m,
                                    onClick: j,
                                    icon: (0, a.jsx)(o.t, { size: 'xxs', variant: 'close', color: 'gray' }),
                                    ...O,
                                }),
                            [x, p, _, m, j, O],
                        ),
                        { actionsClassName: M, className: P, containerClassName: D, inputClassName: z, ...B } = null != I ? I : {};
                    return (0, a.jsx)(r.t, {
                        ref: A,
                        type: 'search',
                        icon: R,
                        actions: g ? L : void 0,
                        onChange: N,
                        value: C,
                        size: _,
                        disabled: m,
                        placeholder: n,
                        ...B,
                        actionsClassName: M,
                        containerClassName: (0, s.t)(d.searchContainer, E, D),
                        inputClassName: (0, s.t)(d.searchInput, P, z),
                    });
                };
        },
        72113: (e, t, n) => {
            n.d(t, { N: () => d });
            var s = n(12540),
                r = n(70767),
                o = n(5332),
                i = n(53548),
                l = n(88800),
                a = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: n, containerClassName: i, children: c, ...d } = e,
                        u = (0, r.y)(t, null),
                        h = (0, o.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, l.jsx)('div', {
                        className: (0, s.t)(a.root, { [a.root_scrolling]: h, [a.root_notScrolling]: !h }, n),
                        ref: u,
                        ...d,
                        children: (0, l.jsx)('div', { className: (0, s.t)(a.container, i), children: c }),
                    });
                },
                d = (0, i.forwardRef)((e, t) => (0, l.jsx)(c, { forwardRef: t, ...e }));
        },
        74304: (e, t, n) => {
            n.d(t, { w: () => d });
            var s = n(53548),
                r = n(86722),
                o = n(32395),
                i = n(63930),
                l = n(68573),
                a = n(6244),
                c = n(98504);
            let d = () => {
                let e = (0, s.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, s.useContext)(a.F) ?? c.Ve,
                    d = (0, s.useContext)(o.S),
                    u = (0, s.useContext)(r.p),
                    h = (0, s.useContext)(i.l),
                    _ = (0, s.useMemo)(() => (t && u ? { block: u.scope, filter: d, object: h?.scope ?? null, screen: t, tab: n } : null), [u, d, h, t, n]);
                return (0, s.useMemo)(() => (u && _ ? { block: u, object: h, snapshot: _ } : null), [u, h, _]);
            };
        },
        77451: (e, t, n) => {
            n.d(t, { Jt: () => o, TF: () => l, hZ: () => i });
            var s = function () {
                return (s =
                    Object.assign ||
                    function (e) {
                        for (var t, n = 1, s = arguments.length; n < s; n++)
                            for (var r in (t = arguments[n])) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
                        return e;
                    }).apply(this, arguments);
            };
            function r(e, t) {
                if (!t) return '';
                var n = '; ' + e;
                return !0 === t ? n : n + '=' + t;
            }
            function o(e) {
                return (function (e) {
                    for (var t = {}, n = e ? e.split('; ') : [], s = 0; s < n.length; s++) {
                        var r = n[s].split('='),
                            o = r.slice(1).join('=');
                        '"' === o[0] && (o = o.slice(1, -1));
                        try {
                            t[decodeURIComponent(r[0])] = o.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function i(e, t, n) {
                var o;
                document.cookie =
                    ((o = s({ path: '/' }, n)),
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
                                r('Expires', e.expires ? e.expires.toUTCString() : '') +
                                r('Domain', e.domain) +
                                r('Path', e.path) +
                                r('Secure', e.secure) +
                                r('SameSite', e.sameSite)
                            );
                        })(o));
            }
            function l(e, t) {
                i(e, '', s(s({}, t), { expires: -1 }));
            }
        },
        78126: (e, t, n) => {
            n.d(t, { u: () => h });
            var s = n(53548),
                r = n(97342),
                o = n(58779),
                i = n(21450),
                l = n(98504),
                a = n(68573),
                c = n(64179),
                d = n(21646),
                u = n(61647);
            let h = (0, o.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(i.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: o } = (0, d.j)(),
                    h = (0, s.useContext)(a.k)?.session,
                    { current: _ } = (0, s.useRef)(Symbol()),
                    p = !!n,
                    m = (s) => {
                        if (!e || !h || !n?.pageId || void 0 === t || !p) return !1;
                        let i = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(o ?? l.Ve),
                        };
                        return (s ? h.open(_, () => (0, r.Fn)(e, i)) : h.close(_, () => (0, r.PO)(e, i)), !0);
                    },
                    [f, v] = (0, s.useState)(() => ({ session: h, send: m, opened: !1 })),
                    g = f;
                (f.session !== h && v((g = { session: h, send: m, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        p && void 0 !== t && (g.send = m);
                    }, [g, t, p, m]));
                let b = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, s.useEffect)(
                    () => (
                        b(g, !0),
                        () => {
                            (g.opened && b(g, !1), g.session?.release(_));
                        }
                    ),
                    [_, g, b],
                ),
                    (0, s.useEffect)(() => {
                        b(g, !0);
                    }, [g, t, p, b]));
            });
        },
        78299: (e, t, n) => {
            ((t.ZP = function (e, t) {
                let {
                        pageStyle: n = r.PageStyles.Fullscreen,
                        pagePlacement: o = r.PagePlacements.Fullscreen,
                        skeletonId: i = '',
                        mainObjectType: l = r.DomainObjectType.NonApplicable,
                        mainObjectId: a = '',
                        tabId: c = '',
                        tabPos: d = 0,
                        isTabSelectedByDefault: u = !1,
                        entityPosX: h = 1,
                        entityPosY: _ = 1,
                        objectsCount: p = 0,
                        displayReasonId: m = '',
                        filterKey: f = '',
                        filterValue: v = '',
                        filterPos: g = 0,
                        loadedViewUuid: b = '',
                    } = t,
                    E = (0, s.makeMetaParams)(3),
                    I = {
                        ...t,
                        pageStyle: n,
                        pagePlacement: o,
                        skeletonId: i,
                        mainObjectType: l,
                        mainObjectId: a,
                        tabId: c,
                        tabPos: d,
                        isTabSelectedByDefault: u,
                        entityPosX: h,
                        entityPosY: _,
                        objectsCount: p,
                        displayReasonId: m,
                        filterKey: f,
                        filterValue: v,
                        filterPos: g,
                        loadedViewUuid: b,
                        _meta: E,
                    };
                e.trackEvent('LandingBlock.Loaded', I);
            }),
                (t.sy = function (e, t) {
                    let {
                            pageStyle: n = r.PageStyles.Fullscreen,
                            pagePlacement: o = r.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: _ = !1,
                            entityPosX: p = 1,
                            entityPosY: m = 1,
                            objectsCount: f = 0,
                            displayReasonId: v = '',
                            filterKey: g = '',
                            filterValue: b = '',
                            filterPos: E = 0,
                            loadedViewUuid: I = '',
                        } = t,
                        y = (0, s.makeMetaParams)(3),
                        O = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: h,
                            isTabSelectedByDefault: _,
                            entityPosX: p,
                            entityPosY: m,
                            objectsCount: f,
                            displayReasonId: v,
                            filterKey: g,
                            filterValue: b,
                            filterPos: E,
                            loadedViewUuid: I,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Showed', O);
                }),
                (t.SB = function (e, t) {
                    let {
                            pageStyle: n = r.PageStyles.Fullscreen,
                            pagePlacement: o = r.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: _ = !1,
                            entityPosX: p = 1,
                            entityPosY: m = 1,
                            objectsCount: f = 0,
                            displayReasonId: v = '',
                            filterKey: g = '',
                            filterValue: b = '',
                            filterPos: E = 0,
                            loadedViewUuid: I = '',
                        } = t,
                        y = (0, s.makeMetaParams)(3),
                        O = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: h,
                            isTabSelectedByDefault: _,
                            entityPosX: p,
                            entityPosY: m,
                            objectsCount: f,
                            displayReasonId: v,
                            filterKey: g,
                            filterValue: b,
                            filterPos: E,
                            loadedViewUuid: I,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Hidden', O);
                }),
                (t.QS = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: o = 0,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            tabId: c = '',
                            tabPos: d = 0,
                            isTabSelectedByDefault: u = !1,
                            entityPosX: h = 1,
                            entityPosY: _ = 1,
                            objectsCount: p = 0,
                            displayReasonId: m = '',
                            filterKey: f = '',
                            filterValue: v = '',
                            filterPos: g = 0,
                            deepLink: b = '',
                        } = t,
                        E = (0, s.makeMetaParams)(1),
                        I = {
                            ...t,
                            objectPosX: n,
                            objectPosY: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            tabId: c,
                            tabPos: d,
                            isTabSelectedByDefault: u,
                            entityPosX: h,
                            entityPosY: _,
                            objectsCount: p,
                            displayReasonId: m,
                            filterKey: f,
                            filterValue: v,
                            filterPos: g,
                            deepLink: b,
                            _meta: E,
                        };
                    e.trackEvent('LandingBlock.Navigated', I);
                }),
                (t.b3 = function (e, t) {
                    let {
                            pageStyle: n = r.PageStyles.Fullscreen,
                            pagePlacement: o = r.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: _ = !1,
                            entityPosX: p = 1,
                            entityPosY: m = 1,
                            objectsCount: f = 0,
                            displayReasonId: v = '',
                            filterKey: g = '',
                            filterValue: b = '',
                            filterPos: E = 0,
                            loadedViewUuid: I = '',
                            deepLink: y = '',
                        } = t,
                        O = (0, s.makeMetaParams)(3),
                        C = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: h,
                            isTabSelectedByDefault: _,
                            entityPosX: p,
                            entityPosY: m,
                            objectsCount: f,
                            displayReasonId: v,
                            filterKey: g,
                            filterValue: b,
                            filterPos: E,
                            loadedViewUuid: I,
                            deepLink: y,
                            _meta: O,
                        };
                    e.trackEvent('LandingBlock.Navigated', C);
                }),
                (t.er = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: o = 0,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            tabId: c = '',
                            tabPos: d = 0,
                            isTabSelectedByDefault: u = !1,
                            entityPosX: h = 1,
                            entityPosY: _ = 1,
                            objectsCount: p = 0,
                            displayReasonId: m = '',
                            filterKey: f = '',
                            filterValue: v = '',
                            filterPos: g = 0,
                        } = t,
                        b = (0, s.makeMetaParams)(1),
                        E = {
                            ...t,
                            objectPosX: n,
                            objectPosY: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            tabId: c,
                            tabPos: d,
                            isTabSelectedByDefault: u,
                            entityPosX: h,
                            entityPosY: _,
                            objectsCount: p,
                            displayReasonId: m,
                            filterKey: f,
                            filterValue: v,
                            filterPos: g,
                            _meta: b,
                        };
                    e.trackEvent('LandingBlock.Started', E);
                }),
                (t.eN = function (e, t) {
                    let {
                            pageStyle: n = r.PageStyles.Fullscreen,
                            pagePlacement: o = r.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = r.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: _ = !1,
                            entityPosX: p = 1,
                            entityPosY: m = 1,
                            objectsCount: f = 0,
                            displayReasonId: v = '',
                            filterKey: g = '',
                            filterValue: b = '',
                            filterPos: E = 0,
                            loadedViewUuid: I = '',
                        } = t,
                        y = (0, s.makeMetaParams)(3),
                        O = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: h,
                            isTabSelectedByDefault: _,
                            entityPosX: p,
                            entityPosY: m,
                            objectsCount: f,
                            displayReasonId: v,
                            filterKey: g,
                            filterValue: b,
                            filterPos: E,
                            loadedViewUuid: I,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', O);
                }));
            let s = n(69194),
                r = n(80822);
        },
        80629: (e, t, n) => {
            var s;
            (n.d(t, { S: () => s }),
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
        81038: (e, t, n) => {
            n.d(t, { y: () => i });
            var s = n(12540),
                r = n(88800),
                o = {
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
                i = (e) => {
                    let { className: t, thicknessSizeRatio: n = 0.1, paddingSizeRatio: i = 0.08, size: l, ...a } = e,
                        c = 100 * n,
                        d = 50 - c / 2 - 100 * i,
                        u = ((3 * Math.PI) / 2) * d;
                    return (0, r.jsxs)('svg', {
                        viewBox: '0 0 '.concat(100, ' ').concat(100),
                        className: (0, s.t)(o.root, o['root_size_'.concat(l)], t),
                        'aria-hidden': !0,
                        ...a,
                        children: [
                            (0, r.jsx)('defs', {
                                children: (0, r.jsx)('mask', {
                                    id: 'mask',
                                    maskContentUnits: 'userSpaceOnUse',
                                    children: (0, r.jsx)('circle', {
                                        cx: 50,
                                        cy: 50,
                                        r: d,
                                        stroke: 'white',
                                        strokeLinecap: 'round',
                                        strokeWidth: c,
                                        strokeDasharray: u,
                                        fill: 'none',
                                    }),
                                }),
                            }),
                            (0, r.jsx)('foreignObject', {
                                x: '0',
                                y: '0',
                                width: 100,
                                height: 100,
                                mask: 'url(#mask)',
                                children: (0, r.jsx)('div', { className: o.gradient }),
                            }),
                        ],
                    });
                };
        },
        84807: (e, t, n) => {
            n.d(t, { D: () => a });
            var s = n(53548),
                r = n(58779),
                o = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: r = !0, onVisibilityChange: a, threshold: c = 0.8 } = e,
                    d = (0, o.N)(),
                    u = (0, i.w)(),
                    h = u?.object,
                    _ = u?.block.claimLoadedSession,
                    p = !!u,
                    m = (0, l.c)((e, t) => (u && u.object === e && u.block.claimLoadedSession === t ? d.createBlockReporter(u.snapshot) : null)),
                    f = (0, s.useRef)(t),
                    v = (0, s.useRef)(a),
                    [g, b] = (0, s.useState)(null),
                    E = (0, l.c)((e) => b(e));
                ((f.current = t), (v.current = a));
                let I = !!t;
                return (
                    (0, s.useEffect)(() => {
                        if (!r || !g || !h || 'string' != typeof h.scope.objectId || !_ || !p || (!I && !g.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            s = null,
                            o = null,
                            i = () => {
                                o && (clearTimeout(o), (o = null));
                                let e = t?.hide();
                                (h.activeViewSession === t && (h.activeViewSession = null), (t = null), e && (s?.hidden({ viewUuid: e }), v.current?.(!1)), (s = null));
                            },
                            l = (
                                f.current ??
                                ((e, t, n) => {
                                    let s = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!s) throw Error('IntersectionObserver is not available');
                                    return new s(e, t);
                                })
                            )(
                                (r) => {
                                    e ||
                                        r.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void i();
                                            o ||
                                                t?.isVisible ||
                                                (o = setTimeout(() => {
                                                    o = null;
                                                    let e = m(h, _);
                                                    if (!e) return;
                                                    ((t ??= _() ?? h.viewSession), (h.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((s = e), e.showed({ viewUuid: n }), v.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                g,
                            );
                        return (
                            l.observe(g),
                            () => {
                                ((e = !0), i(), l.unobserve(g), l.disconnect());
                            }
                        );
                    }, [g, _, h, n, r, I, c, p, m]),
                    E
                );
            });
        },
        85491: (e, t, n) => {
            n.d(t, { Kp: () => m, oz: () => _, tU: () => h, zb: () => d });
            var s = n(12540),
                r = n(31006),
                o = n(53548),
                i = n(88800),
                l = { root: '_root_v06d5_1', button: '_button_v06d5_5', button_active: '_button_active_v06d5_9' },
                a = { root: '_root_r0bjp_1' },
                c = { root: '_root_p7d48_1' },
                d = (e) => {
                    let [t, n] = (0, o.useState)(e);
                    (0, o.useLayoutEffect)(() => {
                        n(e);
                    }, [e]);
                    let s = (0, o.useCallback)((e) => {
                        n(e);
                    }, []);
                    return (0, o.useMemo)(() => ({ value: t, onTabChange: s }), [t, s]);
                },
                u = (e) => {
                    let { className: t, variant: n = 'default', value: r, disabled: l, onTabChange: a, children: d, forwardRef: u, elementId: h = '', ..._ } = e;
                    return (0, i.jsx)('ol', {
                        className: (0, s.t)(c.root, c['root_variant_'.concat(n)], t),
                        ref: u,
                        role: 'tablist',
                        ..._,
                        children: d && o.Children.map(d, (e) => (0, o.cloneElement)(e, { onTabChange: a, active: e.props.value === r, disabled: l, elementId: h })),
                    });
                },
                h = (0, o.forwardRef)((e, t) => (0, i.jsx)(u, { forwardRef: t, ...e })),
                _ = (e) => {
                    let { className: t, onTabChange: n, active: a, value: c, loadingComponent: d, isLoadingInProgress: u, children: h, elementId: _ = '', ...p } = e,
                        m = (0, o.useCallback)(() => {
                            null == n || n(c);
                        }, [n, c]);
                    return u
                        ? d
                        : (0, i.jsx)('li', {
                              className: l.root,
                              children: (0, i.jsx)(r.t, {
                                  className: (0, s.t)(l.button, { [l.button_active]: a }, t),
                                  onClick: m,
                                  role: 'tab',
                                  id: ''.concat(_, '-').concat(c, '-tab'),
                                  'aria-controls': ''.concat(_, '-').concat(c, '-tabpanel'),
                                  'aria-selected': a,
                                  ...p,
                                  children: h,
                              }),
                          });
                },
                p = (e) => {
                    let { className: t, name: n, value: r, children: o, elementId: l = '', forwardRef: c, ...d } = e;
                    return (0, i.jsx)('div', {
                        className: (0, s.t)(a.root, t),
                        role: 'tabpanel',
                        hidden: r !== n,
                        id: ''.concat(l, '-').concat(r, '-tabpanel'),
                        'aria-labelledby': ''.concat(l, '-').concat(r, '-tab'),
                        ref: c,
                        ...d,
                        children: r === n && o,
                    });
                },
                m = (0, o.forwardRef)((e, t) => (0, i.jsx)(p, { forwardRef: t, ...e }));
        },
        85873: (e, t, n) => {
            n.d(t, { a: () => _ });
            var s = n(12540),
                r = n(5298),
                o = n(31006),
                i = n(19696),
                l = n(97674),
                a = n(20329),
                c = n(53548),
                d = n(88800),
                u = n(87819),
                h = {
                    root: '_root_kr523_1',
                    root_withBlackShadow: '_root_withBlackShadow_kr523_13',
                    root_placement_default: '_root_placement_default_kr523_16',
                    root_placement_center: '_root_placement_center_kr523_19',
                    root_placement_right: '_root_placement_right_kr523_23',
                    root_size_default: '_root_size_default_kr523_26',
                    root_size_fitContent: '_root_size_fitContent_kr523_26',
                    root_size_fullscreen: '_root_size_fullscreen_kr523_37',
                    overlay: '_overlay_kr523_45',
                    overlay_transparent: '_overlay_transparent_kr523_48',
                    overlay_full: '_overlay_full_kr523_51',
                    header: '_header_kr523_55',
                    title: '_title_kr523_65',
                    closeButton: '_closeButton_kr523_70',
                    content: '_content_kr523_75',
                    content_withHeader: '_content_withHeader_kr523_78',
                },
                _ = (e) => {
                    let {
                            initialOpen: t = !1,
                            open: n,
                            onOpenChange: _,
                            children: p,
                            className: m,
                            labelClose: f,
                            onClose: v,
                            placement: g = 'default',
                            size: b = 'default',
                            title: E,
                            header: I,
                            showHeader: y = !0,
                            headerClassName: O,
                            style: C,
                            contentClassName: S,
                            overlayClassName: x,
                            portalNode: w,
                            closeOnOutsidePress: A = !0,
                            withOverlay: k = !0,
                            withAnimation: T = !0,
                            closeButtonProps: N,
                            closeButtonDataTestId: j,
                            containerProps: R,
                            titleDataTestId: L,
                            escapeKey: M = !0,
                            lockScroll: P = !0,
                            overlayColor: D = 'transparent',
                            isMobile: z,
                            disableFocusTrap: B = !1,
                            disableGuards: F = !1,
                            restoreFocus: U = !0,
                            enableSwipe: V = !1,
                            swipableProps: W = {},
                            transitionDuration: G = 300,
                            customCloseButton: X,
                            ...K
                        } = e,
                        [H, Y] = (0, c.useState)(t),
                        q = (0, c.useRef)(null),
                        Q = null != n ? n : H,
                        { context: $, refs: Z } = (0, u.we)({ open: Q, onOpenChange: null != _ ? _ : Y }),
                        { handlers: J } = (({ ref: e, swipeableProps: t = {}, onClose: n, disableSwipe: s, placement: r, threshold: o }) => {
                            let i = (0, c.useMemo)(() => {
                                switch (r) {
                                    case 'default':
                                    default:
                                        return a.t.BOTTOM;
                                    case 'right':
                                        return a.t.RIGHT;
                                }
                            }, [r]);
                            return (0, a.n)({ ref: e, swipeableProps: t, onClose: n, disableSwipe: s, placement: i, threshold: o });
                        })({ ref: Z.floating, onClose: v, placement: g, disableSwipe: !V || !z || 'center' === g, swipeableProps: { ...W, preventScrollOnSwipe: V } }),
                        ee = (0, u.SV)([Z.setFloating, null == J ? void 0 : J.ref]),
                        et = (0, u.It)($),
                        en = (0, u.s9)($, { outsidePressEvent: 'mousedown', outsidePress: A, escapeKey: M }),
                        es = (0, u.kp)($),
                        { getFloatingProps: er } = (0, u.bv)([et, en, es]),
                        { status: eo } = (0, u.$X)($),
                        [ei, el] = (() => {
                            switch (g) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: ea, styles: ec } = (0, u.DL)($, { initial: { opacity: 0, transform: ei }, open: { opacity: 1, transform: el }, duration: G }),
                        ed = (0, c.useMemo)(() => {
                            var e;
                            return {
                                ...C,
                                '--header-height': q.current ? ''.concat(null == (e = q.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(T ? ec : {}),
                                ...(z && (Q || 'close' === eo) && 'center' !== g ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == J ? void 0 : J.onMouseDown,
                            };
                        }, [C, T, ec, Q, null == J ? void 0 : J.onMouseDown, z, eo, g]),
                        eu = (0, c.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return ea
                        ? (0, d.jsxs)(u.XF, {
                              root: null != w ? w : void 0,
                              children: [
                                  k && (0, d.jsx)(u.zR, { className: (0, s.t)(h.overlay, x, h['overlay_'.concat(D)]), onClick: eu }),
                                  (0, d.jsx)(u.s3, {
                                      context: $,
                                      guards: !F,
                                      modal: !B,
                                      returnFocus: U,
                                      children: (0, d.jsx)(r.t, {
                                          enabled: P && Q,
                                          children: (0, d.jsxs)('div', {
                                              ...K,
                                              ref: ee,
                                              ...er(),
                                              'aria-modal': !B,
                                              style: ed,
                                              className: (0, s.t)(
                                                  h.root,
                                                  h['root_size_'.concat(b)],
                                                  h['root_placement_'.concat(g)],
                                                  { [h.root_withBlackShadow]: k && 'full' === D },
                                                  m,
                                              ),
                                              ...R,
                                              children: [
                                                  y &&
                                                      (0, d.jsxs)('header', {
                                                          className: (0, s.t)(h.header, O),
                                                          ref: q,
                                                          children: [
                                                              E && (0, d.jsx)(l.t, { className: h.title, variant: 'h3', 'data-test-id': L, children: E }),
                                                              I,
                                                              null != X
                                                                  ? X
                                                                  : (0, d.jsx)(o.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, d.jsx)(i.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: v,
                                                                        'aria-label': f,
                                                                        className: h.closeButton,
                                                                        'data-test-id': j,
                                                                        ...N,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, d.jsx)('div', { className: (0, s.t)(h.content, { [h.content_withHeader]: y }, S), children: p }),
                                              ],
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
                };
        },
        86763: (e, t, n) => {
            n.d(t, { A: () => s });
            let s = function (e) {
                return e;
            };
        },
        88333: (e, t, n) => {
            var s;
            (n.d(t, { _: () => s }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(s || (s = {})));
        },
        88623: (e, t, n) => {
            n.d(t, { t: () => c });
            var s = n(12540),
                r = n(70767),
                o = n(53548),
                i = n(88800),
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
                    actionsClassName: n,
                    icon: a = null,
                    actions: c = null,
                    disabled: d,
                    forwardRef: u,
                    value: h,
                    size: _ = 'xxxs',
                    variant: p = 'primary',
                    ...m
                }) => {
                    let f = (0, r.y)(u, null),
                        v = (0, o.useCallback)(() => {
                            f.current?.focus();
                        }, [f]);
                    return (0, i.jsxs)('div', {
                        className: (0, s.t)(l.root, { [l.root_disabled]: d, [l[`root_size_${_}`]]: _, [l[`root_variant_${p}`]]: p }, e),
                        onClick: v,
                        children: [
                            a,
                            (0, i.jsx)('input', { className: (0, s.t)(l.input, t, { [l.textShadowing]: m.readOnly }), ref: f, value: h, disabled: d, ...m }),
                            (0, i.jsx)('div', { className: (0, s.t)(l.actions, n), children: c }),
                        ],
                    });
                },
                c = (0, o.forwardRef)((e, t) => (0, i.jsx)(a, { forwardRef: t, ...e }));
        },
        89916: (e, t, n) => {
            n.d(t, { GX: () => o.G, X1: () => s.X, m5: () => r.m });
            var s = n(46606),
                r = n(91136),
                o = n(19840);
            n(17017);
        },
        91121: (e, t, n) => {
            var s;
            (n.d(t, { K: () => s }),
                (function (e) {
                    ((e.EXPLICIT = 'explicit'), (e.CLEAN = 'clean'));
                })(s || (s = {})));
        },
        91136: (e, t, n) => {
            n.d(t, { m: () => r });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: r = {}, ...o } = t,
                        i = e || 'Internal error';
                    (super(i, o), (this.message = i), (this.code = n), (this.data = r), (this.stack = Error(i).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
            class r extends s {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...n } = {}) {
                    (super(e, { code: t, ...n }), Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        91927: (e, t, n) => {
            var s;
            (n.d(t, { L: () => s }),
                (function (e) {
                    ((e.PUBLIC = 'public'), (e.PRIVATE = 'private'));
                })(s || (s = {})));
        },
        94394: (e, t, n) => {
            n.d(t, { B: () => c });
            var s = n(88800),
                r = n(53548),
                o = n(58779),
                i = n(86722),
                l = n(63930),
                a = n(51360);
            let c = (0, o.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: o, objectType: c }) => {
                    let d = (0, a.N)(),
                        u = (0, r.useContext)(i.p)?.loadedSession,
                        h = [c, t, n, o].join(':'),
                        [_, p] = (0, r.useState)(() => ({ client: d, identity: h, blockSession: u, viewSession: d.createBlockViewSession() }));
                    (_.client !== d || _.identity !== h || _.blockSession !== u) &&
                        p({ client: d, identity: h, blockSession: u, viewSession: d.createBlockViewSession() });
                    let m = (0, r.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: o, objectType: c }, viewSession: _.viewSession }),
                        [t, n, o, c, _.viewSession],
                    );
                    return (0, s.jsx)(l.l, { value: m, children: e });
                },
            );
        },
        94729: (e, t, n) => {
            n.d(t, { A: () => s });
            let s = function (e, t, n) {
                for (var s = -1, r = Object(e), o = n(e), i = o.length; i--;) {
                    var l = o[++s];
                    if (!1 === t(r[l], l, r)) break;
                }
                return e;
            };
        },
        96922: (e, t, n) => {
            n.d(t, { V: () => r, d: () => s });
            let s = (e) => String(e).split(':'),
                r = (e, t) => (t ? [e, t].join(':') : e);
        },
        98708: (e, t, n) => {
            n.d(t, { s: () => o });
            var s = n(53548),
                r = n(21450);
            let o = () => {
                let e = (0, s.useContext)(r.I);
                return (0, s.useMemo)(() => (e ? { evgenInstance: e } : null), [e]);
            };
        },
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1527],
    {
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
        11558: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => u });
            var n = r(27403),
                l = r(21891),
                o = r(9330),
                a = 1 / 0;
            let i = function (e) {
                var t,
                    r = (t = e) ? ((t = (0, o.A)(t)) === a || t === -a ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    n = r % 1;
                return r == r ? (n ? r - n : r) : 0;
            };
            var s = Math.ceil,
                c = Math.max;
            let u = function (e, t, r) {
                t = (r ? (0, l.A)(e, t, r) : void 0 === t) ? 1 : c(i(t), 0);
                var o = null == e ? 0 : e.length;
                if (!o || t < 1) return [];
                for (var a = 0, u = 0, d = Array(s(o / t)); a < o;) d[u++] = (0, n.A)(e, a, (a += t));
                return d;
            };
        },
        12077: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { o: () => n }),
                (function (e) {
                    ((e.ARTIST = 'artist'), (e.COMPOSER = 'composer'));
                })(n || (n = {})));
        },
        12323: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => a });
            var n = r(88793),
                l = r(18755),
                o = r(53548),
                a = (e, t = 'vertical') => {
                    let [r, a] = (0, o.useState)(0),
                        [i, s] = (0, o.useState)(!1);
                    (0, o.useEffect)(() => {
                        let n = e.current?.offsetHeight;
                        !r && n && 'vertical' === t && a(n);
                    }, [r, t, e]);
                    let c = (0, l.c)(() => {
                        let n = e.current;
                        n && ('horizontal' === t && s(n.scrollWidth > n.clientWidth), 'vertical' === t && s(n.offsetHeight > 0 && r < n.scrollHeight));
                    });
                    return ((0, n.s)(c, e), { isTruncated: i });
                };
        },
        14231: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => l });
            var n = r(31907);
            let l = (0, r(26304).A)(function (e, t, r) {
                (0, n.A)(e, t, r);
            });
        },
        21377: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { z: () => n }),
                (function (e) {
                    ((e.NOT_FOUND = 'NOT_FOUND'),
                        (e.INVALID_SEEDS = 'INVALID_SEEDS'),
                        (e.ROOM_DUPLICATION = 'ROOM_DUPLICATION'),
                        (e.ROOM_NOT_FOUND = 'ROOM_NOT_FOUND'),
                        (e.ROOM_LIMIT_EXCEEDED = 'ROOM_LIMIT_EXCEEDED'));
                })(n || (n = {})));
        },
        21867: () => {},
        21891: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            var n = r(44815),
                l = r(83169),
                o = r(19642),
                a = r(30918);
            let i = function (e, t, r) {
                if (!(0, a.A)(r)) return !1;
                var i = typeof t;
                return ('number' == i ? !!((0, l.A)(r) && (0, o.A)(t, r.length)) : 'string' == i && t in r) && (0, n.A)(r[t], e);
            };
        },
        23577: (e, t, r) => {
            'use strict';
            (r.d(t, { FN: () => l, gj: () => n }), r(13687));
            let n = (e) => {
                    let { containerNodeRect: t, draggingNodeRect: r, transform: n } = e;
                    return r && t
                        ? (function (e, t, r) {
                              let n = { ...e };
                              return (
                                  t.top + e.y <= r.top ? (n.y = r.top - t.top) : t.bottom + e.y >= r.top + r.height && (n.y = r.top + r.height - t.bottom),
                                  t.left + e.x <= r.left ? (n.x = r.left - t.left) : t.right + e.x >= r.left + r.width && (n.x = r.left + r.width - t.right),
                                  n
                              );
                          })(n, r, t)
                        : n;
                },
                l = (e) => {
                    let { transform: t } = e;
                    return { ...t, x: 0 };
                };
        },
        24842: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => o });
            let n = function (e, t, r) {
                switch (r.length) {
                    case 0:
                        return e.call(t);
                    case 1:
                        return e.call(t, r[0]);
                    case 2:
                        return e.call(t, r[0], r[1]);
                    case 3:
                        return e.call(t, r[0], r[1], r[2]);
                }
                return e.apply(t, r);
            };
            var l = Math.max;
            let o = function (e, t, r) {
                return (
                    (t = l(void 0 === t ? e.length - 1 : t, 0)),
                    function () {
                        for (var o = arguments, a = -1, i = l(o.length - t, 0), s = Array(i); ++a < i;) s[a] = o[t + a];
                        a = -1;
                        for (var c = Array(t + 1); ++a < t;) c[a] = o[a];
                        return ((c[t] = r(s)), n(e, this, c));
                    }
                );
            };
        },
        26304: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => o });
            var n = r(71029),
                l = r(21891);
            let o = function (e) {
                return (0, n.A)(function (t, r) {
                    var n = -1,
                        o = r.length,
                        a = o > 1 ? r[o - 1] : void 0,
                        i = o > 2 ? r[2] : void 0;
                    for (
                        a = e.length > 3 && 'function' == typeof a ? (o--, a) : void 0,
                            i && (0, l.A)(r[0], r[1], i) && ((a = o < 3 ? void 0 : a), (o = 1)),
                            t = Object(t);
                        ++n < o;
                    ) {
                        var s = r[n];
                        s && e(t, s, n, a);
                    }
                    return t;
                });
            };
        },
        27403: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            let n = function (e, t, r) {
                var n = -1,
                    l = e.length;
                (t < 0 && (t = -t > l ? 0 : l + t), (r = r > l ? l : r) < 0 && (r += l), (l = t > r ? 0 : (r - t) >>> 0), (t >>>= 0));
                for (var o = Array(l); ++n < l;) o[n] = e[n + t];
                return o;
            };
        },
        31907: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => S });
            var n = r(28379),
                l = r(83367),
                o = r(44815);
            let a = function (e, t, r) {
                ((void 0 === r || (0, o.A)(e[t], r)) && (void 0 !== r || t in e)) || (0, l.A)(e, t, r);
            };
            var i = r(94729),
                s = r(41321),
                c = r(26630),
                u = r(92520),
                d = r(64824),
                _ = r(84434),
                f = r(88710),
                v = r(48846),
                m = r(61759),
                g = r(7865),
                p = r(30918),
                h = r(57276),
                b = r(64664);
            let A = function (e, t) {
                if (('constructor' !== t || 'function' != typeof e[t]) && '__proto__' != t) return e[t];
            };
            var C = r(64724),
                E = r(45170);
            let N = function (e, t, r, n, l, o, i) {
                    var N = A(e, r),
                        S = A(t, r),
                        y = i.get(S);
                    if (y) return void a(e, r, y);
                    var T = o ? o(N, S, r + '', e, t, i) : void 0,
                        j = void 0 === T;
                    if (j) {
                        var O = (0, f.A)(S),
                            x = !O && (0, m.A)(S),
                            k = !O && !x && (0, b.A)(S);
                        ((T = S), O || x || k)
                            ? (0, f.A)(N)
                                ? (T = N)
                                : (0, v.A)(N)
                                  ? (T = (0, u.A)(N))
                                  : x
                                    ? ((j = !1), (T = (0, s.A)(S, !0)))
                                    : k
                                      ? ((j = !1), (T = (0, c.A)(S, !0)))
                                      : (T = [])
                            : (0, h.A)(S) || (0, _.A)(S)
                              ? ((T = N), (0, _.A)(N))
                                  ? (T = (0, C.A)(N, (0, E.A)(N)))
                                  : (!(0, p.A)(N) || (0, g.A)(N)) && (T = (0, d.A)(S))
                              : (j = !1);
                    }
                    (j && (i.set(S, T), l(T, S, n, o, i), i.delete(S)), a(e, r, T));
                },
                S = function e(t, r, l, o, s) {
                    t !== r &&
                        (0, i.A)(
                            r,
                            function (i, c) {
                                if ((s || (s = new n.A()), (0, p.A)(i))) N(t, r, c, l, e, o, s);
                                else {
                                    var u = o ? o(A(t, c), i, c + '', t, r, s) : void 0;
                                    (void 0 === u && (u = i), a(t, c, u));
                                }
                            },
                            E.A,
                        );
                };
        },
        34431: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => o });
            var n = r(53548),
                l = r(61013),
                o = (e) => {
                    let [t, r] = (0, n.useState)(!0),
                        [o, a] = (0, n.useState)(!0),
                        i = () => {
                            let t = e?.current;
                            t && (r(0 === t.scrollLeft), a(t.scrollWidth - t.scrollLeft <= t.offsetWidth + 10));
                        };
                    ((0, n.useEffect)(() => {
                        i();
                    }, [e, i]),
                        (0, n.useEffect)(() => {
                            let t = e?.current;
                            return (
                                t?.addEventListener('scroll', i),
                                window.addEventListener('resize', i),
                                () => {
                                    (t?.removeEventListener('scroll', i), window.removeEventListener('resize', i));
                                }
                            );
                        }, [e, i]));
                    let s = (0, n.useMemo)(
                        () =>
                            (0, l.A)(
                                () => {
                                    e && e.current && (e.current.scrollLeft += e.current.offsetWidth / 2);
                                },
                                420,
                                { trailing: !1 },
                            ),
                        [e],
                    );
                    return {
                        swipeBackward: (0, n.useMemo)(
                            () =>
                                (0, l.A)(
                                    () => {
                                        e && e.current && (e.current.scrollLeft -= e.current.offsetWidth / 2);
                                    },
                                    420,
                                    { trailing: !1 },
                                ),
                            [e],
                        ),
                        swipeForward: s,
                        shouldBackwardButtonBeDisabled: t,
                        shouldForwardButtonBeDisabled: o,
                        shouldHideControls: t && o,
                    };
                };
        },
        35372: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => c });
            var n = r(12540),
                l = r(12323),
                o = r(31006),
                a = r(53548),
                i = r(88800),
                s = { root: '_root_a1b18_1', fade: '_fade_a1b18_9', fade_active: '_fade_active_a1b18_12', button: '_button_a1b18_22', text: '_text_a1b18_30' },
                c = (e) => {
                    var t;
                    let {
                            className: r,
                            children: c,
                            lineClamp: u,
                            moreText: d,
                            lessText: _,
                            buttonClassName: f,
                            buttonProps: v,
                            withFade: m,
                            initialOpen: g = !1,
                            open: p,
                            onOpenChange: h,
                            ...b
                        } = e,
                        [A, C] = (0, a.useState)(g),
                        E = (0, a.useRef)(null),
                        { isTruncated: N } = (0, l.W)(E),
                        S = null != p ? p : A,
                        y = null != h ? h : C,
                        T = (0, a.cloneElement)(c, { ref: E, lineClamp: (!S && u) || void 0, className: (0, n.t)(null == (t = c.props) ? void 0 : t.className, s.text) }),
                        j = (0, a.useMemo)(() => (m && N ? (0, i.jsx)('div', { className: (0, n.t)(s.fade, { [s.fade_active]: !S }), children: T }) : T), [N, S, T, m]),
                        O = (0, a.useCallback)(() => {
                            y(!S);
                        }, [S, y]),
                        x = S ? _ : d;
                    return (0, i.jsxs)('div', {
                        className: (0, n.t)(s.root, r),
                        ...b,
                        children: [
                            j,
                            N &&
                                x &&
                                (0, i.jsx)(o.t, { ...v, variant: 'text', withRipple: !1, onClick: O, className: (0, n.t)(s.button, f), color: 'primary', children: x }),
                        ],
                    });
                };
        },
        37322: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => i });
            var n = r(12540),
                l = r(24767),
                o = r(88800),
                a = { root: '_root_bjogd_1' },
                i = ({ children: e, className: t, size: r = 's', ...i }) =>
                    (0, o.jsx)(l.t, { variant: 'div', type: 'text', size: r, lineClamp: 1, className: (0, n.t)(a.root, t), ...i, children: e });
        },
        41039: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { Q: () => n }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(n || (n = {})));
        },
        48686: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => s });
            var n = r(53548),
                l = r(58779),
                o = r(64179),
                a = r(51360),
                i = r(74304);
            let s = (0, l.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, n.useRef)(!1),
                    r = (0, a.N)(),
                    { hash: l } = (0, o.g)(),
                    s = (0, i.w)(),
                    c = (0, n.useMemo)(() => (s ? r.createBlockReporter(s.snapshot) : null), [r, s]);
                (0, n.useEffect)(() => {
                    e && s && c && !t.current && c.loaded({ objectsCount: s.snapshot.block.objectsCount, viewUuid: s.block.loadedSession.start() }) && (t.current = !0);
                }, [e, l, c, s]);
            });
        },
        48827: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => d });
            var n = r(53548),
                l = r(97342),
                o = r(58779),
                a = r(21450),
                i = r(98504),
                s = r(64179),
                c = r(21646),
                u = r(61647);
            let d = (0, o.n)({ event: 'Screen.Started', kind: 'hook', requiredScopes: ['screen'] }, (e) => {
                let t = (0, n.useContext)(a.I),
                    { hash: r } = (0, s.g)(),
                    { screen: o, tab: d } = (0, c.j)();
                return (0, u.c)(() => {
                    t &&
                        o &&
                        void 0 !== r &&
                        (0, l.BP)(t, {
                            ...e,
                            hash: r,
                            pageId: o.pageId,
                            pageStyle: o.pageStyle,
                            pagePlacement: o.pagePlacement,
                            skeletonId: o.skeletonId,
                            mainObjectType: o.mainObjectType,
                            mainObjectId: o.mainObjectId,
                            ...(d ?? i.Ve),
                        });
                });
            });
        },
        48846: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => o });
            var n = r(83169),
                l = r(50273);
            let o = function (e) {
                return (0, l.A)(e) && (0, n.A)(e);
            };
        },
        58205: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => f });
            var n = r(18755),
                l = r(662),
                o = r(87819),
                a = r(25005),
                i = r(12540),
                s = r(53548),
                c = r(88800),
                u = { root: '_root_1d8u0_1', item: '_item_1d8u0_54' },
                d = (e) => {
                    let { className: t, itemClassName: r, children: n, ref: l, role: o, ...a } = e;
                    return (0, c.jsx)('ol', {
                        ref: l,
                        className: (0, i.t)(u.root, t),
                        ...a,
                        role: null != o ? o : 'list',
                        children: s.Children.map(n, (e) => (0, c.jsx)('li', { className: (0, i.t)(u.item, r), children: e })),
                    });
                },
                _ = (e) => {
                    let {
                            ref: t,
                            children: r,
                            autoplay: { enabled: i, delay: u, stopOnMouseEnter: _, stopOnFocusIn: f, stopOnInteraction: v },
                            onPointerEnter: m,
                            onPointerLeave: g,
                            onPointerDown: p,
                            onPointerUp: h,
                            onPointerCancel: b,
                            onFocus: A,
                            onBlur: C,
                            onScroll: E,
                            onScrollEnd: N,
                            ...S
                        } = e,
                        { state: y, toggleTrue: T, toggleFalse: j } = (0, a.e)(!1),
                        { state: O, toggleTrue: x, toggleFalse: k } = (0, a.e)(!1),
                        { state: I, setState: L, toggleFalse: M } = (0, a.e)(!1),
                        { state: P, setState: w } = (0, a.e)(!1),
                        { state: R, setState: D } = (0, a.e)(!1),
                        { state: F, toggleTrue: B, toggleFalse: H } = (0, a.e)(!1),
                        { state: U, toggleTrue: W } = (0, a.e)(!1),
                        { state: V, setState: z } = (0, a.e)(!1),
                        X = (0, s.useRef)(null),
                        q = (0, o.SV)([X, t]),
                        G = ((e) => {
                            let t = (0, s.useRef)(void 0),
                                r = (0, n.c)(e);
                            return (
                                (0, s.useEffect)(() => () => clearTimeout(t.current), []),
                                (0, n.c)((e) => {
                                    'onscrollend' in e || (clearTimeout(t.current), (t.current = setTimeout(r, 200)));
                                })
                            );
                        })(H),
                        Z = s.Children.count(r),
                        Y = i && Z > 1 && P && R && !V && !((_ && I) || (f && y) || (v && U) || O || F),
                        Q = (0, n.c)((e) => {
                            (L('mouse' === e.pointerType), null == m || m(e));
                        }),
                        K = (0, n.c)((e) => {
                            (M(), k(), null == g || g(e));
                        }),
                        J = (0, n.c)((e) => {
                            (x(), W(), null == p || p(e));
                        }),
                        $ = (0, n.c)((e) => {
                            (k(), null == h || h(e));
                        }),
                        ee = (0, n.c)((e) => {
                            (k(), null == b || b(e));
                        }),
                        et = (0, n.c)((e) => {
                            (O || T(), null == A || A(e));
                        }),
                        er = (0, n.c)((e) => {
                            (e.currentTarget.contains(e.relatedTarget) || j(), null == C || C(e));
                        }),
                        en = (0, n.c)((e) => {
                            (B(), G(e.currentTarget), null == E || E(e));
                        }),
                        el = (0, n.c)((e) => {
                            (H(), null == N || N(e));
                        });
                    return (
                        (0, s.useEffect)(() => {
                            let e = matchMedia('(prefers-reduced-motion: reduce)'),
                                t = () => z(e.matches);
                            return (t(), e.addEventListener('change', t), () => e.removeEventListener('change', t));
                        }, [z]),
                        (0, s.useEffect)(() => {
                            let e = X.current;
                            if (!e) return;
                            let t = (0, l.Gv)((e) => {
                                w(e.isIntersecting && e.intersectionRatio > 0);
                            });
                            return (t.observe(e), () => t.disconnect());
                        }, [X, w]),
                        (0, s.useEffect)(() => {
                            let e = () => D('visible' === document.visibilityState);
                            return (document.addEventListener('visibilitychange', e), e(), () => document.removeEventListener('visibilitychange', e));
                        }, [D]),
                        (0, s.useEffect)(() => {
                            let e = X.current;
                            if (!e || !Y) return;
                            let t = setInterval(() => {
                                let r = ((e) => {
                                    let t = e.scrollWidth - e.clientWidth;
                                    if (t <= 1) return;
                                    let r = getComputedStyle(e),
                                        n = parseFloat(r.scrollPaddingLeft) || 0,
                                        l = parseFloat(r.scrollPaddingRight) || 0,
                                        o = e.getBoundingClientRect().left + e.clientLeft,
                                        a = 0;
                                    for (let r of e.children) {
                                        let i = r.getBoundingClientRect(),
                                            s = getComputedStyle(r).scrollSnapAlign,
                                            c = i.left - o + e.scrollLeft,
                                            u = Math.max(0, Math.min(t, 'center' === s ? c + i.width / 2 - (e.clientWidth + n - l) / 2 : c - n));
                                        if (u > e.scrollLeft + 1) {
                                            a = u;
                                            break;
                                        }
                                    }
                                    if (!(1 >= Math.abs(a - e.scrollLeft))) return a;
                                })(e);
                                void 0 !== r && (clearInterval(t), B(), e.scrollTo({ left: r, behavior: 'smooth' }));
                            }, u);
                            return () => clearInterval(t);
                        }, [X, u, Y, Z, B]),
                        (0, c.jsx)(d, {
                            ref: q,
                            ...S,
                            onPointerEnter: Q,
                            onPointerLeave: K,
                            onPointerDown: J,
                            onPointerUp: $,
                            onPointerCancel: ee,
                            onFocus: et,
                            onBlur: er,
                            onScroll: en,
                            onScrollEnd: el,
                            children: r,
                        })
                    );
                },
                f = (e) => {
                    let { autoplay: t, ...r } = e;
                    return t ? (0, c.jsx)(_, { ...r, autoplay: t }) : (0, c.jsx)(d, { ...r });
                };
        },
        62016: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            var n = r(89028),
                l = r(86763),
                o = n.A
                    ? function (e, t) {
                          return (0, n.A)(e, 'toString', {
                              configurable: !0,
                              enumerable: !1,
                              value: function () {
                                  return t;
                              },
                              writable: !0,
                          });
                      }
                    : l.A,
                a = Date.now;
            let i = (function (e) {
                var t = 0,
                    r = 0;
                return function () {
                    var n = a(),
                        l = 16 - (n - r);
                    if (((r = n), l > 0)) {
                        if (++t >= 800) return arguments[0];
                    } else t = 0;
                    return e.apply(void 0, arguments);
                };
            })(o);
        },
        64862: (e, t, r) => {
            'use strict';
            r.d(t, { C: () => g });
            var n = r(12540),
                l = r(70767),
                o = r(25005),
                a = r(88793),
                i = r(5332),
                s = r(53548),
                c = r(88800),
                u = r(61013),
                d = {
                    root: '_root_1wrrm_1',
                    scrollbar: '_scrollbar_1wrrm_20',
                    container: '_container_1wrrm_26',
                    container_scrollbarDragging: '_container_scrollbarDragging_1wrrm_31',
                },
                _ = { thumb: '_thumb_7m6qv_1', root_visible: '_root_visible_7m6qv_13', root_dragging: '_root_dragging_7m6qv_13', root: '_root_7m6qv_13' },
                f = {
                    THUMB_SIZE: '--scrollbar-overlay-thumb-size',
                    THUMB_OFFSET: '--scrollbar-overlay-thumb-offset',
                    THUMB_MIN_SIZE: '--scrollbar-overlay-thumb-min-size',
                },
                v = (e) => {
                    let { className: t, relativeScrollState: r, isVisible: l = !0, onMove: a, onWheel: i, onDragStart: u, onDragEnd: d } = e,
                        v = (0, s.useRef)(null),
                        m = (0, s.useRef)(0),
                        g = (0, s.useRef)(0),
                        [p, h] = (0, s.useState)(0),
                        [b, A] = (0, s.useState)(0),
                        { state: C, toggleTrue: E, toggleFalse: N } = (0, o.e)(!1),
                        { scrollValue: S, clientAndScrollRatio: y } = r,
                        T = (0, s.useCallback)(() => {
                            if (!v.current) return 0;
                            let e = v.current.clientHeight * y,
                                t = Number.parseInt(getComputedStyle(v.current).getPropertyValue(f.THUMB_MIN_SIZE), 10);
                            return e < t ? t : e;
                        }, [y]),
                        j = (0, s.useCallback)(() => (v.current ? (v.current.clientHeight - p) * S : 0), [p, S]),
                        O = (0, s.useCallback)(
                            (e) => {
                                if (!v.current || 'number' != typeof m.current) return 0;
                                let t = (m.current + e.clientY - g.current) / (v.current.clientHeight - T());
                                return t < 0 ? 0 : t > 1 ? 1 : t;
                            },
                            [T],
                        );
                    ((0, s.useEffect)(() => {
                        v.current && h(T());
                    }, [T, h]),
                        (0, s.useEffect)(() => {
                            v.current && A(j());
                        }, [j, A]),
                        ((e, t) => {
                            let { onStart: r, onDrag: n, onEnd: l } = t,
                                o = (0, s.useCallback)(
                                    (e) => {
                                        (document.removeEventListener('mousemove', n), document.removeEventListener('mouseup', o), null == l || l(e));
                                    },
                                    [n, l],
                                ),
                                a = (0, s.useCallback)(
                                    (e) => {
                                        (document.addEventListener('mousemove', n), document.addEventListener('mouseup', o), null == r || r(e));
                                    },
                                    [r, n, o],
                                );
                            (0, s.useEffect)(() => {
                                let t = e.current;
                                if (t)
                                    return (
                                        t.addEventListener('mousedown', a),
                                        () => {
                                            t.removeEventListener('mousedown', a);
                                        }
                                    );
                            }, [e, a]);
                        })(v, {
                            onStart: (0, s.useCallback)(
                                (e) => {
                                    (null == u || u(), (m.current = j()), (g.current = e.clientY), E());
                                },
                                [u, j, E],
                            ),
                            onDrag: (0, s.useCallback)(
                                (e) => {
                                    (e.preventDefault(), a(O(e)));
                                },
                                [O, a],
                            ),
                            onEnd: (0, s.useCallback)(() => {
                                (null == d || d(), N());
                            }, [d, N]),
                        }),
                        ((e, t) => {
                            (0, s.useEffect)(() => {
                                let r = e.current;
                                return (null == r || r.addEventListener('wheel', t), () => (null == r ? void 0 : r.removeEventListener('wheel', t)));
                            }, [e, t]);
                        })(v, i));
                    let x = { [f.THUMB_SIZE]: ''.concat(p, 'px'), [f.THUMB_OFFSET]: ''.concat(b, 'px') };
                    return (0, c.jsx)('div', {
                        className: (0, n.t)(_.root, { [_.root_visible]: l, [_.root_dragging]: C }, t),
                        style: x,
                        ref: v,
                        children: (0, c.jsx)('div', { className: _.thumb }),
                    });
                },
                m = (e) => {
                    let { children: t, className: r, forwardRef: _, scrollableContainerRef: f, containerClassName: m, scrollContentClassName: g, ...p } = e,
                        { state: h, toggleTrue: b, toggleFalse: A } = (0, o.e)(!1),
                        C = (0, l.y)(f, null),
                        E = (0, s.useRef)(null),
                        {
                            relativeScrollState: N,
                            scrollToRelative: S,
                            handleWheelEvent: y,
                            isScrolling: T,
                        } = ((e) => {
                            let { containerRef: t, contentRef: r } = e,
                                [n, l] = (0, s.useState)({ scrollValue: 0, clientAndScrollRatio: 1 }),
                                o = (0, s.useCallback)(() => {
                                    let e = t.current;
                                    if (!e) return;
                                    let r = ((e) => e.scrollTop / (e.scrollHeight - e.clientHeight || 1))(e),
                                        n = ((e) => e.clientHeight / e.scrollHeight)(e);
                                    l((e) => (r === e.scrollValue && n === e.clientAndScrollRatio ? e : { scrollValue: r, clientAndScrollRatio: n }));
                                }, [t, l]),
                                c = (0, s.useMemo)(() => (0, u.A)(o, 100), [o]),
                                d = (0, s.useCallback)(
                                    (e) => {
                                        let r = t.current;
                                        if (!r) return;
                                        let n = ((e, t) => (e.scrollHeight - e.clientHeight) * t)(r, e);
                                        r.scrollTo({ top: n, behavior: 'instant' });
                                    },
                                    [t],
                                ),
                                _ = (0, s.useCallback)(
                                    (e) => {
                                        var r;
                                        (e.preventDefault(), null == (r = t.current) || r.scrollBy({ top: e.deltaY, behavior: 'instant' }));
                                    },
                                    [t],
                                );
                            return (
                                (0, a.s)(c, t),
                                (0, a.s)(c, r),
                                {
                                    relativeScrollState: n,
                                    scrollToRelative: d,
                                    handleWheelEvent: _,
                                    isScrolling: (0, i.L)({ onScroll: o, elementRef: t, listenIsScrolling: !0 }),
                                }
                            );
                        })({ containerRef: C, contentRef: E });
                    return (0, c.jsxs)('div', {
                        className: (0, n.t)(d.root, r),
                        ref: _,
                        ...p,
                        children: [
                            (0, c.jsx)('div', {
                                className: (0, n.t)(d.container, { [d.container_scrollbarDragging]: h }, m),
                                ref: C,
                                children: (0, c.jsx)('div', { ref: E, className: g, children: t }),
                            }),
                            (0, c.jsx)(v, { className: d.scrollbar, relativeScrollState: N, isVisible: T, onMove: S, onWheel: y, onDragStart: b, onDragEnd: A }),
                        ],
                    });
                },
                g = (0, s.forwardRef)((e, t) => (0, c.jsx)(m, { forwardRef: t, ...e }));
        },
        71029: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            var n = r(86763),
                l = r(24842),
                o = r(62016);
            let a = function (e, t) {
                return (0, o.A)((0, l.A)(e, t, n.A), e + '');
            };
        },
        71142: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => _, h: () => f });
            var n = r(12540),
                l = r(24767),
                o = r(12737),
                a = r(37322),
                i = r(53548),
                s = r(88800),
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
                u = {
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
                d = (e) => {
                    let {
                        forwardRef: t,
                        view: r,
                        className: a,
                        textPosition: i = 'left',
                        contentLinesCount: c = 2,
                        title: d,
                        description: _,
                        explicitMarkComponent: f,
                        chart: v,
                        children: m,
                        srTitle: g,
                        wrapperClassName: p,
                        ...h
                    } = e;
                    return (0, s.jsxs)('div', {
                        className: (0, n.t)(u.root, a),
                        ref: t,
                        ...h,
                        children: [
                            (0, s.jsx)(o.t, { children: null != g ? g : d }),
                            (0, s.jsx)('div', { className: u.viewContainer, children: r }),
                            (0, s.jsxs)('div', {
                                className: (0, n.t)(u.wrapper, p),
                                children: [
                                    v,
                                    (0, s.jsxs)('div', {
                                        className: (0, n.t)(u.content, u['content_'.concat(i)], u['content_linesCount_'.concat(c)]),
                                        children: [
                                            d &&
                                                (0, s.jsxs)('div', {
                                                    className: u.titleContainer,
                                                    children: [
                                                        (0, s.jsx)(l.t, {
                                                            className: u.title,
                                                            variant: 'div',
                                                            type: 'entity',
                                                            size: 's',
                                                            weight: 'medium',
                                                            lineClamp: 2,
                                                            children: d,
                                                        }),
                                                        f,
                                                    ],
                                                }),
                                            _,
                                            m,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                _ = (0, i.forwardRef)((e, t) => (0, s.jsx)(d, { forwardRef: t, ...e })),
                f = (e) => {
                    let {
                            className: t,
                            playControl: r,
                            likeControl: l,
                            menuControl: o,
                            pinControl: i,
                            trailerControl: u,
                            isVisible: d,
                            radius: _ = 'default',
                            bottomContainerClassName: f,
                            labelText: v,
                        } = e,
                        m = u || r,
                        g = o || l;
                    return (0, s.jsxs)('div', {
                        className: (0, n.t)(c.root, c.controls, { [c.controls_visible]: d }, c['controls_radius_'.concat(_)], t),
                        children: [
                            (0, s.jsx)('div', { className: c.top, children: i }),
                            (0, s.jsxs)('div', {
                                className: (0, n.t)(c.bottom, f),
                                children: [
                                    m && (0, s.jsxs)('div', { className: c.bottom_left, children: [u, r] }),
                                    g && (0, s.jsxs)('div', { className: c.bottom_right, children: [o, l] }),
                                ],
                            }),
                            !!v && (0, s.jsx)(a.t, { className: c.label, children: v }),
                        ],
                    });
                };
        },
        78299: (e, t, r) => {
            'use strict';
            ((t.ZP = function (e, t) {
                let {
                        pageStyle: r = l.PageStyles.Fullscreen,
                        pagePlacement: o = l.PagePlacements.Fullscreen,
                        skeletonId: a = '',
                        mainObjectType: i = l.DomainObjectType.NonApplicable,
                        mainObjectId: s = '',
                        tabId: c = '',
                        tabPos: u = 0,
                        isTabSelectedByDefault: d = !1,
                        entityPosX: _ = 1,
                        entityPosY: f = 1,
                        objectsCount: v = 0,
                        displayReasonId: m = '',
                        filterKey: g = '',
                        filterValue: p = '',
                        filterPos: h = 0,
                        loadedViewUuid: b = '',
                    } = t,
                    A = (0, n.makeMetaParams)(3),
                    C = {
                        ...t,
                        pageStyle: r,
                        pagePlacement: o,
                        skeletonId: a,
                        mainObjectType: i,
                        mainObjectId: s,
                        tabId: c,
                        tabPos: u,
                        isTabSelectedByDefault: d,
                        entityPosX: _,
                        entityPosY: f,
                        objectsCount: v,
                        displayReasonId: m,
                        filterKey: g,
                        filterValue: p,
                        filterPos: h,
                        loadedViewUuid: b,
                        _meta: A,
                    };
                e.trackEvent('LandingBlock.Loaded', C);
            }),
                (t.sy = function (e, t) {
                    let {
                            pageStyle: r = l.PageStyles.Fullscreen,
                            pagePlacement: o = l.PagePlacements.Fullscreen,
                            skeletonId: a = '',
                            mainObjectType: i = l.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: _ = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: v = 1,
                            entityPosY: m = 1,
                            objectsCount: g = 0,
                            displayReasonId: p = '',
                            filterKey: h = '',
                            filterValue: b = '',
                            filterPos: A = 0,
                            loadedViewUuid: C = '',
                        } = t,
                        E = (0, n.makeMetaParams)(3),
                        N = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: o,
                            skeletonId: a,
                            mainObjectType: i,
                            mainObjectId: s,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: _,
                            isTabSelectedByDefault: f,
                            entityPosX: v,
                            entityPosY: m,
                            objectsCount: g,
                            displayReasonId: p,
                            filterKey: h,
                            filterValue: b,
                            filterPos: A,
                            loadedViewUuid: C,
                            _meta: E,
                        };
                    e.trackEvent('LandingBlock.Showed', N);
                }),
                (t.SB = function (e, t) {
                    let {
                            pageStyle: r = l.PageStyles.Fullscreen,
                            pagePlacement: o = l.PagePlacements.Fullscreen,
                            skeletonId: a = '',
                            mainObjectType: i = l.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: _ = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: v = 1,
                            entityPosY: m = 1,
                            objectsCount: g = 0,
                            displayReasonId: p = '',
                            filterKey: h = '',
                            filterValue: b = '',
                            filterPos: A = 0,
                            loadedViewUuid: C = '',
                        } = t,
                        E = (0, n.makeMetaParams)(3),
                        N = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: o,
                            skeletonId: a,
                            mainObjectType: i,
                            mainObjectId: s,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: _,
                            isTabSelectedByDefault: f,
                            entityPosX: v,
                            entityPosY: m,
                            objectsCount: g,
                            displayReasonId: p,
                            filterKey: h,
                            filterValue: b,
                            filterPos: A,
                            loadedViewUuid: C,
                            _meta: E,
                        };
                    e.trackEvent('LandingBlock.Hidden', N);
                }),
                (t.QS = function (e, t) {
                    let {
                            objectPosX: r = 0,
                            objectPosY: o = 0,
                            skeletonId: a = '',
                            mainObjectType: i = l.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: _ = 1,
                            entityPosY: f = 1,
                            objectsCount: v = 0,
                            displayReasonId: m = '',
                            filterKey: g = '',
                            filterValue: p = '',
                            filterPos: h = 0,
                            deepLink: b = '',
                        } = t,
                        A = (0, n.makeMetaParams)(1),
                        C = {
                            ...t,
                            objectPosX: r,
                            objectPosY: o,
                            skeletonId: a,
                            mainObjectType: i,
                            mainObjectId: s,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: _,
                            entityPosY: f,
                            objectsCount: v,
                            displayReasonId: m,
                            filterKey: g,
                            filterValue: p,
                            filterPos: h,
                            deepLink: b,
                            _meta: A,
                        };
                    e.trackEvent('LandingBlock.Navigated', C);
                }),
                (t.b3 = function (e, t) {
                    let {
                            pageStyle: r = l.PageStyles.Fullscreen,
                            pagePlacement: o = l.PagePlacements.Fullscreen,
                            skeletonId: a = '',
                            mainObjectType: i = l.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: _ = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: v = 1,
                            entityPosY: m = 1,
                            objectsCount: g = 0,
                            displayReasonId: p = '',
                            filterKey: h = '',
                            filterValue: b = '',
                            filterPos: A = 0,
                            loadedViewUuid: C = '',
                            deepLink: E = '',
                        } = t,
                        N = (0, n.makeMetaParams)(3),
                        S = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: o,
                            skeletonId: a,
                            mainObjectType: i,
                            mainObjectId: s,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: _,
                            isTabSelectedByDefault: f,
                            entityPosX: v,
                            entityPosY: m,
                            objectsCount: g,
                            displayReasonId: p,
                            filterKey: h,
                            filterValue: b,
                            filterPos: A,
                            loadedViewUuid: C,
                            deepLink: E,
                            _meta: N,
                        };
                    e.trackEvent('LandingBlock.Navigated', S);
                }),
                (t.er = function (e, t) {
                    let {
                            objectPosX: r = 0,
                            objectPosY: o = 0,
                            skeletonId: a = '',
                            mainObjectType: i = l.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: _ = 1,
                            entityPosY: f = 1,
                            objectsCount: v = 0,
                            displayReasonId: m = '',
                            filterKey: g = '',
                            filterValue: p = '',
                            filterPos: h = 0,
                        } = t,
                        b = (0, n.makeMetaParams)(1),
                        A = {
                            ...t,
                            objectPosX: r,
                            objectPosY: o,
                            skeletonId: a,
                            mainObjectType: i,
                            mainObjectId: s,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: d,
                            entityPosX: _,
                            entityPosY: f,
                            objectsCount: v,
                            displayReasonId: m,
                            filterKey: g,
                            filterValue: p,
                            filterPos: h,
                            _meta: b,
                        };
                    e.trackEvent('LandingBlock.Started', A);
                }),
                (t.eN = function (e, t) {
                    let {
                            pageStyle: r = l.PageStyles.Fullscreen,
                            pagePlacement: o = l.PagePlacements.Fullscreen,
                            skeletonId: a = '',
                            mainObjectType: i = l.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: d = '',
                            tabPos: _ = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: v = 1,
                            entityPosY: m = 1,
                            objectsCount: g = 0,
                            displayReasonId: p = '',
                            filterKey: h = '',
                            filterValue: b = '',
                            filterPos: A = 0,
                            loadedViewUuid: C = '',
                        } = t,
                        E = (0, n.makeMetaParams)(3),
                        N = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: o,
                            skeletonId: a,
                            mainObjectType: i,
                            mainObjectId: s,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: d,
                            tabPos: _,
                            isTabSelectedByDefault: f,
                            entityPosX: v,
                            entityPosY: m,
                            objectsCount: g,
                            displayReasonId: p,
                            filterKey: h,
                            filterValue: b,
                            filterPos: A,
                            loadedViewUuid: C,
                            _meta: E,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', N);
                }));
            let n = r(69194),
                l = r(80822);
        },
        86763: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            let n = function (e) {
                return e;
            };
        },
        94729: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            let n = function (e, t, r) {
                for (var n = -1, l = Object(e), o = r(e), a = o.length; a--;) {
                    var i = o[++n];
                    if (!1 === t(l[i], i, l)) break;
                }
                return e;
            };
        },
        98708: (e, t, r) => {
            'use strict';
            r.d(t, { s: () => o });
            var n = r(53548),
                l = r(21450);
            let o = () => {
                let e = (0, n.useContext)(l.I);
                return (0, n.useMemo)(() => (e ? { evgenInstance: e } : null), [e]);
            };
        },
    },
]);

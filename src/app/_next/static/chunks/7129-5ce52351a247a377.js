(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7129],
    {
        4653: (t, n, r) => {
            'use strict';
            r.d(n, { U: () => l });
            var o = r(95982),
                i = Object.defineProperty,
                a = (t, n, r) => (
                    ((t, n, r) => (n in t ? i(t, n, { enumerable: !0, configurable: !0, writable: !0, value: r }) : (t[n] = r)))(t, 'symbol' != typeof n ? n + '' : n, r),
                    r
                );
            class l {
                constructor({ brandConfig: t, enableWideLanguageSelectWithBrandLangs: n }) {
                    (a(this, 'brandLangs'),
                        a(this, 'brandDefaultLang'),
                        a(this, 'regionLangs'),
                        a(this, 'enableWideLanguageSelectWithBrandLangs'),
                        (this.brandLangs = t.langs),
                        (this.brandDefaultLang = t.defaultLang),
                        (this.regionLangs = t.regionLangs),
                        (this.enableWideLanguageSelectWithBrandLangs = n));
                }
                static parseAcceptLanguage(t) {
                    return o.parse(t).map(({ code: t }) => t);
                }
                getLang({ regionIsoName: t, urlLang: n, cookieLang: r, acceptLangs: o }) {
                    var i, a, l;
                    let u = t ? (null == (i = this.regionLangs) ? void 0 : i[t]) : void 0,
                        c = this.enableWideLanguageSelectWithBrandLangs ? this.brandLangs : null != (a = null == u ? void 0 : u.langs) ? a : this.brandLangs,
                        s = null != (l = null == u ? void 0 : u.defaultLang) ? l : this.brandDefaultLang;
                    return this.selectLang({ supportedLangs: c, defaultLang: s, urlLang: n, cookieLang: r, acceptLangs: o });
                }
                intersect(t, n) {
                    let r = new Set(n);
                    return t.filter((t) => r.has(t));
                }
                selectLang({ supportedLangs: t, defaultLang: n, urlLang: r, cookieLang: o, acceptLangs: i }) {
                    if ('string' == typeof r && t.includes(r)) return r;
                    let a = null != i ? i : [],
                        l = o ? [o, ...a] : a,
                        u = this.intersect(l, t)[0];
                    return void 0 !== u ? u : n;
                }
            }
        },
        5298: (t, n, r) => {
            'use strict';
            r.d(n, { t: () => Y });
            var o,
                i = r(53548),
                a = function () {
                    return (a =
                        Object.assign ||
                        function (t) {
                            for (var n, r = 1, o = arguments.length; r < o; r++)
                                for (var i in (n = arguments[r])) Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i]);
                            return t;
                        }).apply(this, arguments);
                };
            function l(t, n) {
                var r = {};
                for (var o in t) Object.prototype.hasOwnProperty.call(t, o) && 0 > n.indexOf(o) && (r[o] = t[o]);
                if (null != t && 'function' == typeof Object.getOwnPropertySymbols)
                    for (var i = 0, o = Object.getOwnPropertySymbols(t); i < o.length; i++)
                        0 > n.indexOf(o[i]) && Object.prototype.propertyIsEnumerable.call(t, o[i]) && (r[o[i]] = t[o[i]]);
                return r;
            }
            var u = 'right-scroll-bar-position',
                c = 'width-before-scroll-bar';
            function s(t, n) {
                return ('function' == typeof t ? t(n) : t && (t.current = n), t);
            }
            var f = 'u' > typeof window ? i.useLayoutEffect : i.useEffect,
                d = new WeakMap();
            function p(t) {
                return t;
            }
            var h = function (t) {
                var n = t.sideCar,
                    r = l(t, ['sideCar']);
                if (!n) throw Error('Sidecar: please provide `sideCar` property to import the right car');
                var o = n.read();
                if (!o) throw Error('Sidecar medium not found');
                return i.createElement(o, a({}, r));
            };
            h.isSideCarExport = !0;
            var g = (function (t) {
                    void 0 === t && (t = {});
                    var n,
                        r,
                        o,
                        i =
                            (void 0 === n && (n = p),
                            (r = []),
                            (o = !1),
                            {
                                read: function () {
                                    if (o) throw Error('Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.');
                                    return r.length ? r[r.length - 1] : null;
                                },
                                useMedium: function (t) {
                                    var i = n(t, o);
                                    return (
                                        r.push(i),
                                        function () {
                                            r = r.filter(function (t) {
                                                return t !== i;
                                            });
                                        }
                                    );
                                },
                                assignSyncMedium: function (t) {
                                    for (o = !0; r.length;) {
                                        var n = r;
                                        ((r = []), n.forEach(t));
                                    }
                                    r = {
                                        push: function (n) {
                                            return t(n);
                                        },
                                        filter: function () {
                                            return r;
                                        },
                                    };
                                },
                                assignMedium: function (t) {
                                    o = !0;
                                    var n = [];
                                    if (r.length) {
                                        var i = r;
                                        ((r = []), i.forEach(t), (n = r));
                                    }
                                    var a = function () {
                                            var r = n;
                                            ((n = []), r.forEach(t));
                                        },
                                        l = function () {
                                            return Promise.resolve().then(a);
                                        };
                                    (l(),
                                        (r = {
                                            push: function (t) {
                                                (n.push(t), l());
                                            },
                                            filter: function (t) {
                                                return ((n = n.filter(t)), r);
                                            },
                                        }));
                                },
                            });
                    return ((i.options = a({ async: !0, ssr: !1 }, t)), i);
                })(),
                m = function () {},
                v = i.forwardRef(function (t, n) {
                    var r,
                        o,
                        u,
                        c,
                        p = i.useRef(null),
                        h = i.useState({ onScrollCapture: m, onWheelCapture: m, onTouchMoveCapture: m }),
                        v = h[0],
                        b = h[1],
                        y = t.forwardProps,
                        w = t.children,
                        x = t.className,
                        E = t.removeScrollBar,
                        S = t.enabled,
                        T = t.shards,
                        k = t.sideCar,
                        O = t.noIsolation,
                        L = t.inert,
                        R = t.allowPinchZoom,
                        C = t.as,
                        j = t.gapMode,
                        A = l(t, [
                            'forwardProps',
                            'children',
                            'className',
                            'removeScrollBar',
                            'enabled',
                            'shards',
                            'sideCar',
                            'noIsolation',
                            'inert',
                            'allowPinchZoom',
                            'as',
                            'gapMode',
                        ]),
                        M =
                            ((r = [p, n]),
                            (o = function (t) {
                                return r.forEach(function (n) {
                                    return s(n, t);
                                });
                            }),
                            ((u = (0, i.useState)(function () {
                                return {
                                    value: null,
                                    callback: o,
                                    facade: {
                                        get current() {
                                            return u.value;
                                        },
                                        set current(e) {
                                            var t = u.value;
                                            t !== e && ((u.value = e), u.callback(e, t));
                                        },
                                    },
                                };
                            })[0]).callback = o),
                            (c = u.facade),
                            f(
                                function () {
                                    var t = d.get(c);
                                    if (t) {
                                        var n = new Set(t),
                                            o = new Set(r),
                                            i = c.current;
                                        (n.forEach(function (t) {
                                            o.has(t) || s(t, null);
                                        }),
                                            o.forEach(function (t) {
                                                n.has(t) || s(t, i);
                                            }));
                                    }
                                    d.set(c, r);
                                },
                                [r],
                            ),
                            c),
                        P = a(a({}, A), v);
                    return i.createElement(
                        i.Fragment,
                        null,
                        S &&
                            i.createElement(k, {
                                sideCar: g,
                                removeScrollBar: E,
                                shards: T,
                                noIsolation: O,
                                inert: L,
                                setCallbacks: b,
                                allowPinchZoom: !!R,
                                lockRef: p,
                                gapMode: j,
                            }),
                        y
                            ? i.cloneElement(i.Children.only(w), a(a({}, P), { ref: M }))
                            : i.createElement(void 0 === C ? 'div' : C, a({}, P, { className: x, ref: M }), w),
                    );
                });
            ((v.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 }), (v.classNames = { fullWidth: c, zeroRight: u }));
            var b = function () {
                    var t = 0,
                        n = null;
                    return {
                        add: function (o) {
                            var i, a;
                            (0 == t &&
                                (n = (function () {
                                    if (!document) return null;
                                    var t = document.createElement('style');
                                    t.type = 'text/css';
                                    var n = r.nc;
                                    return (n && t.setAttribute('nonce', n), t);
                                })()) &&
                                ((i = n).styleSheet ? (i.styleSheet.cssText = o) : i.appendChild(document.createTextNode(o)),
                                (a = n),
                                (document.head || document.getElementsByTagName('head')[0]).appendChild(a)),
                                t++);
                        },
                        remove: function () {
                            --t || !n || (n.parentNode && n.parentNode.removeChild(n), (n = null));
                        },
                    };
                },
                y = function () {
                    var t = b();
                    return function (n, r) {
                        i.useEffect(
                            function () {
                                return (
                                    t.add(n),
                                    function () {
                                        t.remove();
                                    }
                                );
                            },
                            [n && r],
                        );
                    };
                },
                w = function () {
                    var t = y();
                    return function (n) {
                        return (t(n.styles, n.dynamic), null);
                    };
                },
                x = { left: 0, top: 0, right: 0, gap: 0 },
                E = function (t) {
                    return parseInt(t || '', 10) || 0;
                },
                S = function (t) {
                    var n = window.getComputedStyle(document.body),
                        r = n['padding' === t ? 'paddingLeft' : 'marginLeft'],
                        o = n['padding' === t ? 'paddingTop' : 'marginTop'],
                        i = n['padding' === t ? 'paddingRight' : 'marginRight'];
                    return [E(r), E(o), E(i)];
                },
                T = function (t) {
                    if ((void 0 === t && (t = 'margin'), typeof window > 'u')) return x;
                    var n = S(t),
                        r = document.documentElement.clientWidth,
                        o = window.innerWidth;
                    return { left: n[0], top: n[1], right: n[2], gap: Math.max(0, o - r + n[2] - n[0]) };
                },
                k = w(),
                O = 'data-scroll-locked',
                L = function (t, n, r, o) {
                    var i = t.left,
                        a = t.top,
                        l = t.right,
                        s = t.gap;
                    return (
                        void 0 === r && (r = 'margin'),
                        `
  .with-scroll-bars-hidden {
   overflow: hidden ${o};
   padding-right: ${s}px ${o};
  }
  body[${O}] {
    overflow: hidden ${o};
    overscroll-behavior: contain;
    ${[
        n && `position: relative ${o};`,
        'margin' === r &&
            `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${l}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${o};
    `,
        'padding' === r && `padding-right: ${s}px ${o};`,
    ]
        .filter(Boolean)
        .join('')}
  }
  
  .${u} {
    right: ${s}px ${o};
  }
  
  .${c} {
    margin-right: ${s}px ${o};
  }
  
  .${u} .${u} {
    right: 0 ${o};
  }
  
  .${c} .${c} {
    margin-right: 0 ${o};
  }
  
  body[${O}] {
    --removed-body-scroll-bar-size: ${s}px;
  }
`
                    );
                },
                R = function () {
                    var t = parseInt(document.body.getAttribute('data-scroll-locked') || '0', 10);
                    return isFinite(t) ? t : 0;
                },
                C = function () {
                    i.useEffect(function () {
                        return (
                            document.body.setAttribute(O, (R() + 1).toString()),
                            function () {
                                var t = R() - 1;
                                t <= 0 ? document.body.removeAttribute(O) : document.body.setAttribute(O, t.toString());
                            }
                        );
                    }, []);
                },
                j = function (t) {
                    var n = t.noRelative,
                        r = t.noImportant,
                        o = t.gapMode,
                        a = void 0 === o ? 'margin' : o;
                    C();
                    var l = i.useMemo(
                        function () {
                            return T(a);
                        },
                        [a],
                    );
                    return i.createElement(k, { styles: L(l, !n, a, r ? '' : '!important') });
                },
                A = !1;
            if ('u' > typeof window)
                try {
                    var M = Object.defineProperty({}, 'passive', {
                        get: function () {
                            return ((A = !0), !0);
                        },
                    });
                    (window.addEventListener('test', M, M), window.removeEventListener('test', M, M));
                } catch {
                    A = !1;
                }
            var P = !!A && { passive: !1 },
                I = function (t, n) {
                    if (!(t instanceof Element)) return !1;
                    var r = window.getComputedStyle(t);
                    return 'hidden' !== r[n] && (r.overflowY !== r.overflowX || 'TEXTAREA' === t.tagName || 'visible' !== r[n]);
                },
                D = function (t, n) {
                    var r = n.ownerDocument,
                        o = n;
                    do {
                        if (('u' > typeof ShadowRoot && o instanceof ShadowRoot && (o = o.host), N(t, o))) {
                            var i = $(t, o);
                            if (i[1] > i[2]) return !0;
                        }
                        o = o.parentNode;
                    } while (o && o !== r.body);
                    return !1;
                },
                N = function (t, n) {
                    return 'v' === t ? I(n, 'overflowY') : I(n, 'overflowX');
                },
                $ = function (t, n) {
                    return 'v' === t ? [n.scrollTop, n.scrollHeight, n.clientHeight] : [n.scrollLeft, n.scrollWidth, n.clientWidth];
                },
                _ = function (t, n, r, o, i) {
                    var a,
                        l = ((a = window.getComputedStyle(n).direction), 'h' === t && 'rtl' === a ? -1 : 1),
                        u = l * o,
                        c = r.target,
                        s = n.contains(c),
                        f = !1,
                        d = u > 0,
                        p = 0,
                        h = 0;
                    do {
                        var g = $(t, c),
                            m = g[0],
                            v = g[1] - g[2] - l * m;
                        ((m || v) && N(t, c) && ((p += v), (h += m)), (c = c instanceof ShadowRoot ? c.host : c.parentNode));
                    } while ((!s && c !== document.body) || (s && (n.contains(c) || n === c)));
                    return (((d && ((i && 1 > Math.abs(p)) || (!i && u > p))) || (!d && ((i && 1 > Math.abs(h)) || (!i && -u > h)))) && (f = !0), f);
                },
                z = function (t) {
                    return 'changedTouches' in t ? [t.changedTouches[0].clientX, t.changedTouches[0].clientY] : [0, 0];
                },
                W = function (t) {
                    return [t.deltaX, t.deltaY];
                },
                U = function (t) {
                    return t && 'current' in t ? t.current : t;
                },
                q = 0,
                F = [],
                B =
                    ((o = function (t) {
                        var n = i.useRef([]),
                            r = i.useRef([0, 0]),
                            o = i.useRef(),
                            a = i.useState(q++)[0],
                            l = i.useState(w)[0],
                            u = i.useRef(t);
                        (i.useEffect(
                            function () {
                                u.current = t;
                            },
                            [t],
                        ),
                            i.useEffect(
                                function () {
                                    if (t.inert) {
                                        document.body.classList.add(`block-interactivity-${a}`);
                                        var n = (function (t, n, r) {
                                            if (r || 2 == arguments.length)
                                                for (var o, i = 0, a = n.length; i < a; i++) (!o && i in n) || ((o ||= Array.prototype.slice.call(n, 0, i))[i] = n[i]);
                                            return t.concat(o || Array.prototype.slice.call(n));
                                        })([t.lockRef.current], (t.shards || []).map(U), !0).filter(Boolean);
                                        return (
                                            n.forEach(function (t) {
                                                return t.classList.add(`allow-interactivity-${a}`);
                                            }),
                                            function () {
                                                (document.body.classList.remove(`block-interactivity-${a}`),
                                                    n.forEach(function (t) {
                                                        return t.classList.remove(`allow-interactivity-${a}`);
                                                    }));
                                            }
                                        );
                                    }
                                },
                                [t.inert, t.lockRef.current, t.shards],
                            ));
                        var c = i.useCallback(function (t, n) {
                                if (('touches' in t && 2 === t.touches.length) || ('wheel' === t.type && t.ctrlKey)) return !u.current.allowPinchZoom;
                                var i,
                                    a = z(t),
                                    l = r.current,
                                    c = 'deltaX' in t ? t.deltaX : l[0] - a[0],
                                    s = 'deltaY' in t ? t.deltaY : l[1] - a[1],
                                    f = t.target,
                                    d = Math.abs(c) > Math.abs(s) ? 'h' : 'v';
                                if ('touches' in t && 'h' === d && 'range' === f.type) return !1;
                                var p = D(d, f);
                                if (!p) return !0;
                                if ((p ? (i = d) : ((i = 'v' === d ? 'h' : 'v'), (p = D(d, f))), !p)) return !1;
                                if ((!o.current && 'changedTouches' in t && (c || s) && (o.current = i), !i)) return !0;
                                var h = o.current || i;
                                return _(h, n, t, 'h' === h ? c : s, !0);
                            }, []),
                            s = i.useCallback(function (t) {
                                if (F.length && F[F.length - 1] === l) {
                                    var r = 'deltaY' in t ? W(t) : z(t),
                                        o = n.current.filter(function (n) {
                                            var o;
                                            return (
                                                n.name === t.type &&
                                                (n.target === t.target || t.target === n.shadowParent) &&
                                                ((o = n.delta), o[0] === r[0] && o[1] === r[1])
                                            );
                                        })[0];
                                    if (o && o.should) t.cancelable && t.preventDefault();
                                    else if (!o) {
                                        var i = (u.current.shards || [])
                                            .map(U)
                                            .filter(Boolean)
                                            .filter(function (n) {
                                                return n.contains(t.target);
                                            });
                                        (i.length > 0 ? c(t, i[0]) : !u.current.noIsolation) && t.cancelable && t.preventDefault();
                                    }
                                }
                            }, []),
                            f = i.useCallback(function (t, r, o, i) {
                                var a = {
                                    name: t,
                                    delta: r,
                                    target: o,
                                    should: i,
                                    shadowParent: (function (t) {
                                        for (var n = null; null !== t;) (t instanceof ShadowRoot && ((n = t.host), (t = t.host)), (t = t.parentNode));
                                        return n;
                                    })(o),
                                };
                                (n.current.push(a),
                                    setTimeout(function () {
                                        n.current = n.current.filter(function (t) {
                                            return t !== a;
                                        });
                                    }, 1));
                            }, []),
                            d = i.useCallback(function (t) {
                                ((r.current = z(t)), (o.current = void 0));
                            }, []),
                            p = i.useCallback(function (n) {
                                f(n.type, W(n), n.target, c(n, t.lockRef.current));
                            }, []),
                            h = i.useCallback(function (n) {
                                f(n.type, z(n), n.target, c(n, t.lockRef.current));
                            }, []);
                        i.useEffect(function () {
                            return (
                                F.push(l),
                                t.setCallbacks({ onScrollCapture: p, onWheelCapture: p, onTouchMoveCapture: h }),
                                document.addEventListener('wheel', s, P),
                                document.addEventListener('touchmove', s, P),
                                document.addEventListener('touchstart', d, P),
                                function () {
                                    ((F = F.filter(function (t) {
                                        return t !== l;
                                    })),
                                        document.removeEventListener('wheel', s, P),
                                        document.removeEventListener('touchmove', s, P),
                                        document.removeEventListener('touchstart', d, P));
                                }
                            );
                        }, []);
                        var g = t.removeScrollBar,
                            m = t.inert;
                        return i.createElement(
                            i.Fragment,
                            null,
                            m
                                ? i.createElement(l, {
                                      styles: `
  .block-interactivity-${a} {pointer-events: none;}
  .allow-interactivity-${a} {pointer-events: all;}
`,
                                  })
                                : null,
                            g ? i.createElement(j, { gapMode: t.gapMode }) : null,
                        );
                    }),
                    g.useMedium(o),
                    h),
                Y = i.forwardRef(function (t, n) {
                    return i.createElement(v, a({}, t, { ref: n, sideCar: B }));
                });
            Y.classNames = v.classNames;
        },
        5332: (t, n, r) => {
            'use strict';
            r.d(n, { L: () => l });
            var o = r(87373),
                i = r(43622),
                a = r(53548),
                l = ({ onScroll: t, listenIsScrolling: n, elementRef: r }) => {
                    let { state: l, handleDebouncedToggle: u } = (0, i.F)({ delay: 1e3, throttleTimeout: 100 }),
                        c = (0, a.useCallback)(() => {
                            (n && u(), t?.());
                        }, [n, u, t]);
                    return (
                        (0, a.useEffect)(() => {
                            let t = (0, o.r)(r);
                            if (null === t) return;
                            let n = t ?? window,
                                i = { capture: !0, passive: !0 };
                            return (n.addEventListener('scroll', c, i), () => n.removeEventListener('scroll', c, i));
                        }, [r, c]),
                        l
                    );
                };
        },
        12485: (t, n, r) => {
            'use strict';
            r.d(n, { BN: () => h, Ej: () => m, UE: () => b, UU: () => g, cY: () => p, jD: () => v, we: () => d });
            var o = r(85364),
                i = r(53548),
                a = r(53405),
                l = 'undefined' != typeof document ? i.useLayoutEffect : function () {};
            function u(t, n) {
                let r, o, i;
                if (t === n) return !0;
                if (typeof t != typeof n) return !1;
                if ('function' == typeof t && t.toString() === n.toString()) return !0;
                if (t && n && 'object' == typeof t) {
                    if (Array.isArray(t)) {
                        if ((r = t.length) !== n.length) return !1;
                        for (o = r; 0 != o--;) if (!u(t[o], n[o])) return !1;
                        return !0;
                    }
                    if ((r = (i = Object.keys(t)).length) !== Object.keys(n).length) return !1;
                    for (o = r; 0 != o--;) if (!{}.hasOwnProperty.call(n, i[o])) return !1;
                    for (o = r; 0 != o--;) {
                        let r = i[o];
                        if (('_owner' !== r || !t.$$typeof) && !u(t[r], n[r])) return !1;
                    }
                    return !0;
                }
                return t != t && n != n;
            }
            function c(t) {
                return 'undefined' == typeof window ? 1 : (t.ownerDocument.defaultView || window).devicePixelRatio || 1;
            }
            function s(t, n) {
                let r = c(t);
                return Math.round(n * r) / r;
            }
            function f(t) {
                let n = i.useRef(t);
                return (
                    l(() => {
                        n.current = t;
                    }),
                    n
                );
            }
            function d(t) {
                void 0 === t && (t = {});
                let {
                        placement: n = 'bottom',
                        strategy: r = 'absolute',
                        middleware: d = [],
                        platform: p,
                        elements: { reference: h, floating: g } = {},
                        transform: m = !0,
                        whileElementsMounted: v,
                        open: b,
                    } = t,
                    [y, w] = i.useState({ x: 0, y: 0, strategy: r, placement: n, middlewareData: {}, isPositioned: !1 }),
                    [x, E] = i.useState(d);
                u(x, d) || E(d);
                let [S, T] = i.useState(null),
                    [k, O] = i.useState(null),
                    L = i.useCallback((t) => {
                        t !== A.current && ((A.current = t), T(t));
                    }, []),
                    R = i.useCallback((t) => {
                        t !== M.current && ((M.current = t), O(t));
                    }, []),
                    C = h || S,
                    j = g || k,
                    A = i.useRef(null),
                    M = i.useRef(null),
                    P = i.useRef(y),
                    I = null != v,
                    D = f(v),
                    N = f(p),
                    $ = f(b),
                    _ = i.useCallback(() => {
                        if (!A.current || !M.current) return;
                        let t = { placement: n, strategy: r, middleware: x };
                        (N.current && (t.platform = N.current),
                            (0, o.rD)(A.current, M.current, t).then((t) => {
                                let n = { ...t, isPositioned: !1 !== $.current };
                                z.current &&
                                    !u(P.current, n) &&
                                    ((P.current = n),
                                    a.flushSync(() => {
                                        w(n);
                                    }));
                            }));
                    }, [x, n, r, N, $]);
                l(() => {
                    !1 === b && P.current.isPositioned && ((P.current.isPositioned = !1), w((t) => ({ ...t, isPositioned: !1 })));
                }, [b]);
                let z = i.useRef(!1);
                (l(
                    () => (
                        (z.current = !0),
                        () => {
                            z.current = !1;
                        }
                    ),
                    [],
                ),
                    l(() => {
                        if ((C && (A.current = C), j && (M.current = j), C && j)) {
                            if (D.current) return D.current(C, j, _);
                            _();
                        }
                    }, [C, j, _, D, I]));
                let W = i.useMemo(() => ({ reference: A, floating: M, setReference: L, setFloating: R }), [L, R]),
                    U = i.useMemo(() => ({ reference: C, floating: j }), [C, j]),
                    q = i.useMemo(() => {
                        let t = { position: r, left: 0, top: 0 };
                        if (!U.floating) return t;
                        let n = s(U.floating, y.x),
                            o = s(U.floating, y.y);
                        return m
                            ? { ...t, transform: 'translate(' + n + 'px, ' + o + 'px)', ...(c(U.floating) >= 1.5 && { willChange: 'transform' }) }
                            : { position: r, left: n, top: o };
                    }, [r, m, U.floating, y.x, y.y]);
                return i.useMemo(() => ({ ...y, update: _, refs: W, elements: U, floatingStyles: q }), [y, _, W, U, q]);
            }
            let p = (t, n) => {
                    let r = (0, o.cY)(t);
                    return { name: r.name, fn: r.fn, options: [t, n] };
                },
                h = (t, n) => {
                    let r = (0, o.BN)(t);
                    return { name: r.name, fn: r.fn, options: [t, n] };
                },
                g = (t, n) => {
                    let r = (0, o.UU)(t);
                    return { name: r.name, fn: r.fn, options: [t, n] };
                },
                m = (t, n) => {
                    let r = (0, o.Ej)(t);
                    return { name: r.name, fn: r.fn, options: [t, n] };
                },
                v = (t, n) => {
                    let r = (0, o.jD)(t);
                    return { name: r.name, fn: r.fn, options: [t, n] };
                },
                b = (t, n) => {
                    let r = ((t) => ({
                        name: 'arrow',
                        options: t,
                        fn(n) {
                            let { element: r, padding: i } = 'function' == typeof t ? t(n) : t;
                            return r && {}.hasOwnProperty.call(r, 'current')
                                ? null != r.current
                                    ? (0, o.UE)({ element: r.current, padding: i }).fn(n)
                                    : {}
                                : r
                                  ? (0, o.UE)({ element: r, padding: i }).fn(n)
                                  : {};
                        },
                    }))(t);
                    return { name: r.name, fn: r.fn, options: [t, n] };
                };
        },
        18793: (t, n, r) => {
            'use strict';
            r.d(n, {
                B1: () => C,
                C0: () => p,
                Dz: () => b,
                Jx: () => c,
                LI: () => l,
                PG: () => g,
                RI: () => u,
                Sg: () => h,
                T9: () => a,
                TV: () => v,
                WJ: () => w,
                _3: () => d,
                bV: () => L,
                jk: () => i,
                lP: () => O,
                nI: () => R,
                qE: () => f,
                r_: () => o,
                sq: () => m,
                w7: () => y,
            });
            let o = ['top', 'right', 'bottom', 'left'],
                i = Math.min,
                a = Math.max,
                l = Math.round,
                u = Math.floor,
                c = (t) => ({ x: t, y: t }),
                s = { left: 'right', right: 'left', bottom: 'top', top: 'bottom' };
            function f(t, n, r) {
                return a(t, i(n, r));
            }
            function d(t, n) {
                return 'function' == typeof t ? t(n) : t;
            }
            function p(t) {
                return t.split('-')[0];
            }
            function h(t) {
                return t.split('-')[1];
            }
            function g(t) {
                return 'x' === t ? 'y' : 'x';
            }
            function m(t) {
                return 'y' === t ? 'height' : 'width';
            }
            function v(t) {
                let n = t[0];
                return 't' === n || 'b' === n ? 'y' : 'x';
            }
            function b(t) {
                return g(v(t));
            }
            function y(t, n, r) {
                void 0 === r && (r = !1);
                let o = h(t),
                    i = b(t),
                    a = m(i),
                    l = 'x' === i ? (o === (r ? 'end' : 'start') ? 'right' : 'left') : 'start' === o ? 'bottom' : 'top';
                return (n.reference[a] > n.floating[a] && (l = L(l)), [l, L(l)]);
            }
            function w(t) {
                let n = L(t);
                return [x(t), n, x(n)];
            }
            function x(t) {
                return t.includes('start') ? t.replace('start', 'end') : t.replace('end', 'start');
            }
            let E = ['left', 'right'],
                S = ['right', 'left'],
                T = ['top', 'bottom'],
                k = ['bottom', 'top'];
            function O(t, n, r, o) {
                let i = h(t),
                    a = (function (t, n, r) {
                        switch (t) {
                            case 'top':
                            case 'bottom':
                                if (r) return n ? S : E;
                                return n ? E : S;
                            case 'left':
                            case 'right':
                                return n ? T : k;
                            default:
                                return [];
                        }
                    })(p(t), 'start' === r, o);
                return (i && ((a = a.map((t) => t + '-' + i)), n && (a = a.concat(a.map(x)))), a);
            }
            function L(t) {
                let n = p(t);
                return s[n] + t.slice(n.length);
            }
            function R(t) {
                var n, r, o, i;
                return 'number' != typeof t
                    ? {
                          top: null != (n = t.top) ? n : 0,
                          right: null != (r = t.right) ? r : 0,
                          bottom: null != (o = t.bottom) ? o : 0,
                          left: null != (i = t.left) ? i : 0,
                      }
                    : { top: t, right: t, bottom: t, left: t };
            }
            function C(t) {
                let { x: n, y: r, width: o, height: i } = t;
                return { width: o, height: i, top: r, left: n, right: n + o, bottom: r + i, x: n, y: r };
            }
        },
        20329: (t, n, r) => {
            'use strict';
            r.d(n, { n: () => h, t: () => f });
            var o = r(18755),
                i = r(53548),
                a = { delta: 10, preventScrollOnSwipe: !1, rotationAngle: 0, trackMouse: !1, trackTouch: !0, swipeDuration: 1 / 0, touchEventOptions: { passive: !0 } },
                l = { first: !0, initial: [0, 0], start: 0, swiping: !1, xy: [0, 0] },
                u = 'mousemove',
                c = 'mouseup';
            function s(t, n) {
                if (0 === n) return t;
                let r = (Math.PI / 180) * n;
                return [t[0] * Math.cos(r) + t[1] * Math.sin(r), t[1] * Math.cos(r) - t[0] * Math.sin(r)];
            }
            var f = (function (t) {
                    return ((t.TOP = 'top'), (t.BOTTOM = 'bottom'), (t.RIGHT = 'right'), (t.LEFT = 'left'), t);
                })({}),
                d = ({ ref: t, deltaY: n, deltaX: r, placement: o }) => {
                    requestAnimationFrame(() => {
                        t.current &&
                            ((t.current.style.willChange = 'transform'),
                            (t.current.style.transform = 'top' === o || 'bottom' === o ? `translateY(${n || 0}px)` : `translateX(${r || 0}px)`));
                    });
                },
                p = (t) => {
                    requestAnimationFrame(() => {
                        t.current && ((t.current.style.transition = 'none'), (t.current.style.willChange = ''), (t.current.style.transform = ''));
                    });
                },
                h = ({ ref: t, swipeableProps: n = {}, onClose: r, disableSwipe: f, placement: h, threshold: g }) => {
                    let m = (0, o.c)(() => {
                            r && (p(t), r());
                        }),
                        v = (0, o.c)((n) => {
                            f ||
                                (({ ref: t, deltaY: n, deltaX: r, placement: o }) => {
                                    switch (o) {
                                        case 'top':
                                            n <= 0 && d({ ref: t, deltaY: n, deltaX: r, placement: o });
                                            break;
                                        case 'right':
                                            r >= 0 && d({ ref: t, deltaY: n, deltaX: r, placement: o });
                                            break;
                                        case 'left':
                                            r <= 0 && d({ ref: t, deltaY: n, deltaX: r, placement: o });
                                            break;
                                        default:
                                            n >= 0 && d({ ref: t, deltaY: n, deltaX: r, placement: o });
                                    }
                                })({ ref: t, deltaY: n.deltaY, deltaX: n.deltaX, placement: h });
                        });
                    return {
                        handlers: (function (t) {
                            var n, r, o;
                            let f,
                                { trackMouse: d } = t,
                                p = i.useRef(Object.assign({}, l)),
                                h = i.useRef(Object.assign({}, a)),
                                g = i.useRef(Object.assign({}, h.current));
                            for (f in ((g.current = Object.assign({}, h.current)), (h.current = Object.assign(Object.assign({}, a), t)), a))
                                void 0 === h.current[f] && (h.current[f] = a[f]);
                            let [m, v] = i.useMemo(() => {
                                var t, n;
                                let r, o, i, f, g, m;
                                return (
                                    (t = (t) => (p.current = t(p.current, h.current))),
                                    (n = { trackMouse: d }),
                                    (r = (n) => {
                                        let r = 'touches' in n;
                                        (r && n.touches.length > 1) ||
                                            t((t, i) => {
                                                i.trackMouse && !r && (document.addEventListener(u, o), document.addEventListener(c, f));
                                                let { clientX: a, clientY: d } = r ? n.touches[0] : n,
                                                    p = s([a, d], i.rotationAngle);
                                                return (
                                                    i.onTouchStartOrOnMouseDown && i.onTouchStartOrOnMouseDown({ event: n }),
                                                    Object.assign(Object.assign(Object.assign({}, t), l), { initial: p.slice(), xy: p, start: n.timeStamp || 0 })
                                                );
                                            });
                                    }),
                                    (o = (n) => {
                                        t((t, r) => {
                                            let o = 'touches' in n;
                                            if (o && n.touches.length > 1) return t;
                                            if (n.timeStamp - t.start > r.swipeDuration) return t.swiping ? Object.assign(Object.assign({}, t), { swiping: !1 }) : t;
                                            let { clientX: i, clientY: l } = o ? n.touches[0] : n,
                                                [u, c] = s([i, l], r.rotationAngle),
                                                f = u - t.xy[0],
                                                d = c - t.xy[1],
                                                p = Math.abs(f),
                                                h = Math.abs(d),
                                                g = (n.timeStamp || 0) - t.start,
                                                m = Math.sqrt(p * p + h * h) / (g || 1),
                                                v = p > h ? (f > 0 ? 'Right' : 'Left') : d > 0 ? 'Down' : 'Up',
                                                b = 'number' == typeof r.delta ? r.delta : r.delta[v.toLowerCase()] || a.delta;
                                            if (p < b && h < b && !t.swiping) return t;
                                            let y = {
                                                absX: p,
                                                absY: h,
                                                deltaX: f,
                                                deltaY: d,
                                                dir: v,
                                                event: n,
                                                first: t.first,
                                                initial: t.initial,
                                                velocity: m,
                                                vxvy: [f / (g || 1), d / (g || 1)],
                                            };
                                            (y.first && r.onSwipeStart && r.onSwipeStart(y), r.onSwiping && r.onSwiping(y));
                                            let w = !1;
                                            return (
                                                (r.onSwiping || r.onSwiped || r[`onSwiped${v}`]) && (w = !0),
                                                w && r.preventScrollOnSwipe && r.trackTouch && n.cancelable && n.preventDefault(),
                                                Object.assign(Object.assign({}, t), { first: !1, eventData: y, swiping: !0 })
                                            );
                                        });
                                    }),
                                    (i = (n) => {
                                        t((t, r) => {
                                            let o;
                                            if (t.swiping && t.eventData) {
                                                if (n.timeStamp - t.start < r.swipeDuration) {
                                                    ((o = Object.assign(Object.assign({}, t.eventData), { event: n })), r.onSwiped && r.onSwiped(o));
                                                    let i = r[`onSwiped${o.dir}`];
                                                    i && i(o);
                                                }
                                            } else r.onTap && r.onTap({ event: n });
                                            return (
                                                r.onTouchEndOrOnMouseUp && r.onTouchEndOrOnMouseUp({ event: n }),
                                                Object.assign(Object.assign(Object.assign({}, t), l), { eventData: o })
                                            );
                                        });
                                    }),
                                    (f = (t) => {
                                        (document.removeEventListener(u, o), document.removeEventListener(c, f), i(t));
                                    }),
                                    (g = (t, n) => {
                                        let l = () => {};
                                        if (t && t.addEventListener) {
                                            let u = Object.assign(Object.assign({}, a.touchEventOptions), n.touchEventOptions),
                                                c = [
                                                    ['touchstart', r, u],
                                                    ['touchmove', o, Object.assign(Object.assign({}, u), n.preventScrollOnSwipe ? { passive: !1 } : {})],
                                                    ['touchend', i, u],
                                                ];
                                            (c.forEach(([n, r, o]) => t.addEventListener(n, r, o)), (l = () => c.forEach(([n, r]) => t.removeEventListener(n, r))));
                                        }
                                        return l;
                                    }),
                                    (m = {
                                        ref: (n) => {
                                            null !== n &&
                                                t((t, r) => {
                                                    if (t.el === n) return t;
                                                    let o = {};
                                                    return (
                                                        t.el && t.el !== n && t.cleanUpTouch && (t.cleanUpTouch(), (o.cleanUpTouch = void 0)),
                                                        r.trackTouch && n && (o.cleanUpTouch = g(n, r)),
                                                        Object.assign(Object.assign(Object.assign({}, t), { el: n }), o)
                                                    );
                                                });
                                        },
                                    }),
                                    n.trackMouse && (m.onMouseDown = r),
                                    [m, g]
                                );
                            }, [d]);
                            return (
                                (n = p.current),
                                (r = h.current),
                                (o = g.current),
                                (p.current =
                                    r.trackTouch && n.el
                                        ? n.cleanUpTouch
                                            ? r.preventScrollOnSwipe !== o.preventScrollOnSwipe || r.touchEventOptions.passive !== o.touchEventOptions.passive
                                                ? (n.cleanUpTouch(), Object.assign(Object.assign({}, n), { cleanUpTouch: v(n.el, r) }))
                                                : n
                                            : Object.assign(Object.assign({}, n), { cleanUpTouch: v(n.el, r) })
                                        : (n.cleanUpTouch && n.cleanUpTouch(), Object.assign(Object.assign({}, n), { cleanUpTouch: void 0 }))),
                                m
                            );
                        })({
                            onSwiped: (0, o.c)((n) => {
                                f ||
                                    ((({ ref: t, deltaY: n, deltaX: r, placement: o, threshold: i = 25 }) => {
                                        if (!t.current) return !1;
                                        let a = (i / 100) * ('top' === o || 'bottom' === o ? t.current.offsetHeight : t.current.offsetWidth);
                                        switch (o) {
                                            case 'top':
                                                return n < 0 && Math.abs(n) >= a;
                                            case 'right':
                                                return r > 0 && r >= a;
                                            case 'left':
                                                return r < 0 && Math.abs(r) >= a;
                                            default:
                                                return n > 0 && n >= a;
                                        }
                                    })({ ref: t, deltaY: n.deltaY, deltaX: n.deltaX, placement: h, threshold: g })
                                        ? r && (p(t), r())
                                        : p(t));
                            }),
                            onSwiping: v,
                            trackMouse: !0,
                            trackTouch: !0,
                            ...n,
                        }),
                        onCloseCallback: m,
                    };
                };
        },
        42824: (t, n, r) => {
            'use strict';
            (r.d(n, { s: () => E }), r(4653));
            function o(t, n, r) {
                return ((n = l(n)) in t ? Object.defineProperty(t, n, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : (t[n] = r), t);
            }
            function i(t, n) {
                return (
                    (function (t) {
                        if (Array.isArray(t)) return t;
                    })(t) ||
                    (function (t, n) {
                        var r = null == t ? null : ('undefined' != typeof Symbol && t[Symbol.iterator]) || t['@@iterator'];
                        if (null != r) {
                            var o,
                                i,
                                a,
                                l,
                                u = [],
                                c = !0,
                                s = !1;
                            try {
                                if (((a = (r = r.call(t)).next), 0 === n)) {
                                    if (Object(r) !== r) return;
                                    c = !1;
                                } else for (; !(c = (o = a.call(r)).done) && (u.push(o.value), u.length !== n); c = !0);
                            } catch (t) {
                                ((s = !0), (i = t));
                            } finally {
                                try {
                                    if (!c && null != r.return && ((l = r.return()), Object(l) !== l)) return;
                                } finally {
                                    if (s) throw i;
                                }
                            }
                            return u;
                        }
                    })(t, n) ||
                    (function (t, n) {
                        if (t) {
                            if ('string' == typeof t) return a(t, n);
                            var r = Object.prototype.toString.call(t).slice(8, -1);
                            if (('Object' === r && t.constructor && (r = t.constructor.name), 'Map' === r || 'Set' === r)) return Array.from(t);
                            if ('Arguments' === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return a(t, n);
                        }
                    })(t, n) ||
                    (function () {
                        throw TypeError(
                            'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                        );
                    })()
                );
            }
            function a(t, n) {
                (null == n || n > t.length) && (n = t.length);
                for (var r = 0, o = Array(n); r < n; r++) o[r] = t[r];
                return o;
            }
            function l(t) {
                var n = (function (t, n) {
                    if ('object' != typeof t || null === t) return t;
                    var r = t[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var o = r.call(t, n || 'default');
                        if ('object' != typeof o) return o;
                        throw TypeError('@@toPrimitive must return a primitive value.');
                    }
                    return ('string' === n ? String : Number)(t);
                })(t, 'string');
                return 'symbol' == typeof n ? n : String(n);
            }
            function u(t, n) {
                var r,
                    o,
                    i = s(t, n, 'get');
                return ((r = t), (o = i).get ? o.get.call(r) : o.value);
            }
            function c(t, n, r) {
                var o = s(t, n, 'set');
                return (
                    (function (t, n, r) {
                        if (n.set) n.set.call(t, r);
                        else {
                            if (!n.writable) throw TypeError('attempted to set read only private field');
                            n.value = r;
                        }
                    })(t, o, r),
                    r
                );
            }
            function s(t, n, r) {
                if (!n.has(t)) throw TypeError('attempted to ' + r + ' private field on non-instance');
                return n.get(t);
            }
            function f(t, n, r) {
                if (!n.has(t)) throw TypeError('attempted to get private field on non-instance');
                return r;
            }
            function d(t, n) {
                if (n.has(t)) throw TypeError('Cannot initialize the same private elements twice on an object');
            }
            function p(t, n, r) {
                (d(t, n), n.set(t, r));
            }
            function h(t, n) {
                (d(t, n), n.add(t));
            }
            var g = [
                ' daum[ /]',
                ' deusu/',
                ' yadirectfetcher',
                '(?:^| )site',
                '(?:^|[^g])news',
                '@[a-z]',
                '\\(at\\)[a-z]',
                '\\(github\\.com/',
                '\\[at\\][a-z]',
                '^12345',
                '^<',
                '^[\\w \\.\\-\\(\\)]+(/v?\\d+(\\.\\d+)?(\\.\\d{1,10})?)?$',
                '^[^ ]{50,}$',
                '^active',
                '^ad muncher',
                '^amaya',
                '^anglesharp/',
                '^anonymous',
                '^avsdevicesdk/',
                '^axios/',
                '^bidtellect/',
                '^biglotron',
                '^btwebclient/',
                '^castro',
                '^clamav[ /]',
                '^client/',
                '^cobweb/',
                '^coccoc',
                '^custom',
                '^ddg[_-]android',
                '^discourse',
                '^dispatch/\\d',
                '^downcast/',
                '^duckduckgo',
                '^facebook',
                '^fdm[ /]\\d',
                '^getright/',
                '^gozilla/',
                '^hatena',
                '^hobbit',
                '^hotzonu',
                '^hwcdn/',
                '^jeode/',
                '^jetty/',
                '^jigsaw',
                '^linkdex',
                '^lwp[-: ]',
                '^metauri',
                '^microsoft bits',
                '^movabletype',
                '^mozilla/\\d\\.\\d \\(compatible;?\\)$',
                '^mozilla/\\d\\.\\d \\w*$',
                '^navermailapp',
                '^netsurf',
                '^offline explorer',
                '^php',
                '^postman',
                '^postrank',
                '^python',
                '^read',
                '^reed',
                '^restsharp/',
                '^snapchat',
                '^space bison',
                '^svn',
                '^swcd ',
                '^taringa',
                '^test certificate info',
                '^thumbor/',
                '^tumblr/',
                '^user-agent:mozilla',
                '^valid',
                '^venus/fedoraplanet',
                '^w3c',
                '^webbandit/',
                '^webcopier',
                '^wget',
                '^whatsapp',
                '^xenu link sleuth',
                '^yahoo',
                '^yandex',
                '^zdm/\\d',
                '^zoom marketplace/',
                '^{{.*}}$',
                'adbeat\\.com',
                'appinsights',
                'archive',
                'ask jeeves/teoma',
                'bit\\.ly/',
                'bluecoat drtr',
                'bot',
                'browsex',
                'burpcollaborator',
                'capture',
                'catch',
                'check',
                'chrome-lighthouse',
                'chromeframe',
                'cloud',
                'crawl',
                'cryptoapi',
                'dareboost',
                'datanyze',
                'dataprovider',
                'dejaclick',
                'dmbrowser',
                'download',
                'evc-batch/',
                'feed',
                'firephp',
                'freesafeip',
                'gomezagent',
                'google',
                'headlesschrome/',
                'http',
                'httrack',
                'hubspot marketing grader',
                'hydra',
                'ibisbrowser',
                'images',
                'inspect',
                'iplabel',
                'ips-agent',
                'java',
                'library',
                'mail\\.ru/',
                'manager',
                'monitor',
                'morningscore/',
                'neustar wpm',
                'nutch',
                'offbyone',
                'optimize',
                'pageburst',
                'pagespeed',
                'perl',
                'phantom',
                'pingdom',
                'powermarks',
                'preview',
                'proxy',
                'ptst[ /]\\d',
                'reader',
                'rexx;',
                'rigor',
                'rss',
                'scan',
                'scrape',
                'search',
                'serp ?reputation ?management',
                'server',
                'sogou',
                'sparkler/',
                'speedcurve',
                'spider',
                'splash',
                'statuscake',
                'stumbleupon\\.com',
                'supercleaner',
                'synapse',
                'synthetic',
                'torrent',
                'tracemyfile',
                'transcoder',
                'trendsmapresolver',
                'twingly recon',
                'url',
                'virtuoso',
                'wappalyzer',
                'webglance',
                'webkit2png',
                'websitemetadataretriever',
                'whatcms/',
                'wordpress',
                'zgrab',
            ];
            !(function (t) {
                try {
                    RegExp('(?<! cu)bot').test('dangerbot');
                } catch (n) {
                    return t;
                }
                [
                    ['bot', '(?<! cu)bot'],
                    ['google', '(?<! (?:channel/|google/))google(?!(app|/google| pixel))'],
                    ['http', '(?<!(?:lib))http'],
                    ['java', 'java(?!;)'],
                    ['search', '(?<! ya(?:yandex)?)search'],
                ].forEach(function (n) {
                    var r = i(n, 2),
                        o = r[0],
                        a = r[1],
                        l = t.lastIndexOf(o);
                    ~l && t.splice(l, 1, a);
                });
            })(g);
            var m = new WeakMap(),
                v = new WeakMap(),
                b = new WeakSet(),
                y = new WeakSet();
            function w() {
                c(this, v, RegExp(u(this, m).join('|'), 'i'));
            }
            function x(t) {
                return u(this, m).indexOf(t.toLowerCase());
            }
            new ((function () {
                var t;
                function n(t) {
                    var r = this;
                    if (!(this instanceof n)) throw TypeError('Cannot call a class as a function');
                    return (
                        h(this, y),
                        h(this, b),
                        p(this, m, { writable: !0, value: void 0 }),
                        p(this, v, { writable: !0, value: void 0 }),
                        c(this, m, t || g.slice()),
                        f(this, b, w).call(this),
                        Object.defineProperties(
                            function (t) {
                                return r.test(t);
                            },
                            Object.entries(Object.getOwnPropertyDescriptors(n.prototype)).reduce(function (t, n) {
                                var a = i(n, 2),
                                    l = a[0],
                                    u = a[1];
                                return (
                                    'function' == typeof u.value && Object.assign(t, o({}, l, { value: r[l].bind(r) })),
                                    'function' == typeof u.get &&
                                        Object.assign(
                                            t,
                                            o({}, l, {
                                                get: function () {
                                                    return r[l];
                                                },
                                            }),
                                        ),
                                    t
                                );
                            }, {}),
                        )
                    );
                }
                return (
                    (t = [
                        {
                            key: 'pattern',
                            get: function () {
                                return new RegExp(u(this, v));
                            },
                        },
                        {
                            key: 'test',
                            value: function (t) {
                                return !!t && u(this, v).test(t);
                            },
                        },
                        {
                            key: 'find',
                            value: function () {
                                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '',
                                    n = t.match(u(this, v));
                                return n && n[0];
                            },
                        },
                        {
                            key: 'matches',
                            value: function () {
                                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                return u(this, m).filter(function (n) {
                                    return RegExp(n, 'i').test(t);
                                });
                            },
                        },
                        {
                            key: 'clear',
                            value: function () {
                                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                this.exclude(this.matches(t));
                            },
                        },
                        {
                            key: 'extend',
                            value: function () {
                                var t = this,
                                    n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                                ([].push.apply(
                                    u(this, m),
                                    n
                                        .filter(function (n) {
                                            return -1 === f(t, y, x).call(t, n);
                                        })
                                        .map(function (t) {
                                            return t.toLowerCase();
                                        }),
                                ),
                                    f(this, b, w).call(this));
                            },
                        },
                        {
                            key: 'exclude',
                            value: function () {
                                for (var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], n = t.length; n--;) {
                                    var r = f(this, y, x).call(this, t[n]);
                                    r > -1 && u(this, m).splice(r, 1);
                                }
                                f(this, b, w).call(this);
                            },
                        },
                        {
                            key: 'spawn',
                            value: function (t) {
                                return new n(t || u(this, m));
                            },
                        },
                    ]),
                    (function (t, n) {
                        for (var r = 0; r < n.length; r++) {
                            var o = n[r];
                            ((o.enumerable = o.enumerable || !1), (o.configurable = !0), 'value' in o && (o.writable = !0), Object.defineProperty(t, l(o.key), o));
                        }
                    })(n.prototype, t),
                    Object.defineProperty(n, 'prototype', { writable: !1 }),
                    n
                );
            })())();
            let E = 'funtech-lang';
        },
        43622: (t, n, r) => {
            'use strict';
            r.d(n, { F: () => a });
            var o = r(53548),
                i = r(61013),
                a = ({ delay: t, initialState: n, throttleTimeout: r }) => {
                    let a = (0, o.useRef)(null),
                        [l, u] = (0, o.useState)(!!n),
                        c = (0, o.useMemo)(
                            () =>
                                (0, i.A)(() => {
                                    (u(!n),
                                        a.current && window.clearTimeout(a.current),
                                        (a.current = window.setTimeout(() => {
                                            u(!!n);
                                        }, t)));
                                }, r),
                            [t, n, r],
                        ),
                        s = (0, o.useCallback)(() => {
                            (u(!!n), a.current && window.clearTimeout(a.current));
                        }, [n]);
                    return (
                        (0, o.useEffect)(
                            () => () => {
                                a.current && window.clearTimeout(a.current);
                            },
                            [],
                        ),
                        { state: l, handleDebouncedToggle: c, reset: s }
                    );
                };
        },
        59583: (t, n, r) => {
            'use strict';
            r.d(n, { N: () => c });
            var o = r(12540),
                i = r(53548),
                a = r(88800),
                l = {
                    root: '_root_nm0wu_2',
                    block: '_block_nm0wu_14',
                    iconContainer: '_iconContainer_nm0wu_19',
                    iconOnly: '_iconOnly_nm0wu_23',
                    flexIcon: '_flexIcon_nm0wu_26',
                    icon_position_left: '_icon_position_left_nm0wu_30',
                    icon_position_right: '_icon_position_right_nm0wu_33',
                },
                u = (t) => {
                    var n;
                    let {
                            component: r = (0, a.jsx)('a', {}),
                            block: u,
                            target: c,
                            rel: s,
                            href: f,
                            forwardRef: d,
                            iconPosition: p = 'left',
                            flexIcon: h,
                            icon: g,
                            className: m,
                            children: v,
                            textClassName: b = '',
                            containerClassName: y,
                            ...w
                        } = t,
                        x = (0, i.useId)(),
                        E = !i.Children.count(v),
                        S = 'left' === p,
                        T = null;
                    void 0 !== g &&
                        (T = (0, i.cloneElement)(g, {
                            className: (0, o.t)(l.icon, { [l['icon_position_'.concat(p)]]: !E && p }, null == (n = g.props) ? void 0 : n.className),
                            key: x,
                        }));
                    let k = (0, i.useMemo)(
                        () =>
                            g
                                ? (0, a.jsxs)('div', {
                                      className: (0, o.t)(l.iconContainer, y),
                                      children: [S && T, !E && (0, a.jsx)('span', { className: b, children: v }), !S && T],
                                  })
                                : v,
                        [v, y, g, S, E, T, b],
                    );
                    return (0, i.cloneElement)(
                        r,
                        {
                            ref: d,
                            target: c,
                            rel: '_blank' === c && void 0 === s ? 'noopener noreferrer' : s,
                            href: f,
                            className: (0, o.t)(l.root, { [l.block]: u, [l.flexIcon]: g && h, [l.iconOnly]: g && E }, m),
                            ...w,
                            ...r.props,
                        },
                        k,
                    );
                },
                c = (0, i.forwardRef)((t, n) => (0, a.jsx)(u, { forwardRef: n, ...t }));
        },
        61013: (t, n, r) => {
            'use strict';
            r.d(n, { A: () => a });
            var o = r(11689),
                i = r(30918);
            let a = function (t, n, r) {
                var a = !0,
                    l = !0;
                if ('function' != typeof t) throw TypeError('Expected a function');
                return (
                    (0, i.A)(r) && ((a = 'leading' in r ? !!r.leading : a), (l = 'trailing' in r ? !!r.trailing : l)),
                    (0, o.A)(t, n, { leading: a, maxWait: n, trailing: l })
                );
            };
        },
        61357: (t, n, r) => {
            'use strict';
            r.d(n, { AO: () => j, Kr: () => R, nq: () => C });
            var o =
                    'input:not([inert]),select:not([inert]),textarea:not([inert]),a[href]:not([inert]),button:not([inert]),[tabindex]:not(slot):not([inert]),audio[controls]:not([inert]),video[controls]:not([inert]),[contenteditable]:not([contenteditable="false"]):not([inert]),details>summary:first-of-type:not([inert]),details:not([inert])',
                i = 'undefined' == typeof Element,
                a = i ? function () {} : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector,
                l =
                    !i && Element.prototype.getRootNode
                        ? function (t) {
                              var n;
                              return null == t || null == (n = t.getRootNode) ? void 0 : n.call(t);
                          }
                        : function (t) {
                              return null == t ? void 0 : t.ownerDocument;
                          },
                u = function (t, n) {
                    void 0 === n && (n = !0);
                    var r,
                        o = null == t || null == (r = t.getAttribute) ? void 0 : r.call(t, 'inert');
                    return '' === o || 'true' === o || (n && t && u(t.parentNode));
                },
                c = function (t) {
                    var n,
                        r = null == t || null == (n = t.getAttribute) ? void 0 : n.call(t, 'contenteditable');
                    return '' === r || 'true' === r;
                },
                s = function (t, n, r) {
                    if (u(t)) return [];
                    var i = Array.prototype.slice.apply(t.querySelectorAll(o));
                    return (n && a.call(t, o) && i.unshift(t), (i = i.filter(r)));
                },
                f = function (t, n, r) {
                    for (var i = [], l = Array.from(t); l.length;) {
                        var c = l.shift();
                        if (!u(c, !1))
                            if ('SLOT' === c.tagName) {
                                var s = c.assignedElements(),
                                    d = f(s.length ? s : c.children, !0, r);
                                r.flatten ? i.push.apply(i, d) : i.push({ scopeParent: c, candidates: d });
                            } else {
                                a.call(c, o) && r.filter(c) && (n || !t.includes(c)) && i.push(c);
                                var p = c.shadowRoot || ('function' == typeof r.getShadowRoot && r.getShadowRoot(c)),
                                    h = !u(p, !1) && (!r.shadowRootFilter || r.shadowRootFilter(c));
                                if (p && h) {
                                    var g = f(!0 === p ? c.children : p.children, !0, r);
                                    r.flatten ? i.push.apply(i, g) : i.push({ scopeParent: c, candidates: g });
                                } else l.unshift.apply(l, c.children);
                            }
                    }
                    return i;
                },
                d = function (t) {
                    return !isNaN(parseInt(t.getAttribute('tabindex'), 10));
                },
                p = function (t) {
                    if (!t) throw Error('No node provided');
                    return t.tabIndex < 0 && (/^(AUDIO|VIDEO|DETAILS)$/.test(t.tagName) || c(t)) && !d(t) ? 0 : t.tabIndex;
                },
                h = function (t, n) {
                    var r = p(t);
                    return r < 0 && n && !d(t) ? 0 : r;
                },
                g = function (t, n) {
                    return t.tabIndex === n.tabIndex ? t.documentOrder - n.documentOrder : t.tabIndex - n.tabIndex;
                },
                m = function (t) {
                    return 'INPUT' === t.tagName;
                },
                v = function (t, n) {
                    for (var r = 0; r < t.length; r++) if (t[r].checked && t[r].form === n) return t[r];
                },
                b = function (t) {
                    if (!t.name) return !0;
                    var n,
                        r = t.form || l(t),
                        o = function (t) {
                            return r.querySelectorAll('input[type="radio"][name="' + t + '"]');
                        };
                    if ('undefined' != typeof window && void 0 !== window.CSS && 'function' == typeof window.CSS.escape) n = o(window.CSS.escape(t.name));
                    else
                        try {
                            n = o(t.name);
                        } catch (t) {
                            return (
                                console.error(
                                    'Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s',
                                    t.message,
                                ),
                                !1
                            );
                        }
                    var i = v(n, t.form);
                    return !i || i === t;
                },
                y = function (t) {
                    return m(t) && 'radio' === t.type && !b(t);
                },
                w = function (t) {
                    var n,
                        r,
                        o,
                        i,
                        a,
                        u,
                        c,
                        s = t && l(t),
                        f = null == (n = s) ? void 0 : n.host,
                        d = !1;
                    if (s && s !== t)
                        for (
                            d = !!((null != (r = f) && null != (o = r.ownerDocument) && o.contains(f)) || (null != t && null != (i = t.ownerDocument) && i.contains(t)));
                            !d && f;
                        )
                            d = !!(null != (u = f = null == (a = s = l(f)) ? void 0 : a.host) && null != (c = u.ownerDocument) && c.contains(f));
                    return d;
                },
                x = function (t) {
                    var n = t.getBoundingClientRect(),
                        r = n.width,
                        o = n.height;
                    return 0 === r && 0 === o;
                },
                E = function (t, n) {
                    var r = n.displayCheck,
                        o = n.getShadowRoot;
                    if ('full-native' === r && 'checkVisibility' in t)
                        return !t.checkVisibility({ checkOpacity: !1, opacityProperty: !1, contentVisibilityAuto: !0, visibilityProperty: !0, checkVisibilityCSS: !0 });
                    if ('hidden' === getComputedStyle(t).visibility) return !0;
                    var i = a.call(t, 'details>summary:first-of-type') ? t.parentElement : t;
                    if (a.call(i, 'details:not([open]) *')) return !0;
                    if (r && 'full' !== r && 'full-native' !== r && 'legacy-full' !== r) {
                        if ('non-zero-area' === r) return x(t);
                    } else {
                        if ('function' == typeof o) {
                            for (var u = t; t;) {
                                var c = t.parentElement,
                                    s = l(t);
                                if (c && !c.shadowRoot && !0 === o(c)) return x(t);
                                t = t.assignedSlot ? t.assignedSlot : c || s === t.ownerDocument ? c : s.host;
                            }
                            t = u;
                        }
                        if (w(t)) return !t.getClientRects().length;
                        if ('legacy-full' !== r) return !0;
                    }
                    return !1;
                },
                S = function (t) {
                    if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(t.tagName))
                        for (var n = t.parentElement; n;) {
                            if ('FIELDSET' === n.tagName && n.disabled) {
                                for (var r = 0; r < n.children.length; r++) {
                                    var o = n.children.item(r);
                                    if ('LEGEND' === o.tagName) return !!a.call(n, 'fieldset[disabled] *') || !o.contains(t);
                                }
                                return !0;
                            }
                            n = n.parentElement;
                        }
                    return !1;
                },
                T = function (t, n) {
                    return !(
                        n.disabled ||
                        u(n) ||
                        (m(n) && 'hidden' === n.type) ||
                        E(n, t) ||
                        ('DETAILS' === n.tagName &&
                            Array.prototype.slice.apply(n.children).some(function (t) {
                                return 'SUMMARY' === t.tagName;
                            })) ||
                        S(n)
                    );
                },
                k = function (t, n) {
                    return !(y(n) || 0 > p(n)) && !!T(t, n);
                },
                O = function (t) {
                    var n = parseInt(t.getAttribute('tabindex'), 10);
                    return !!isNaN(n) || !!(n >= 0);
                },
                L = function (t) {
                    var n = [],
                        r = [];
                    return (
                        t.forEach(function (t, o) {
                            var i = !!t.scopeParent,
                                a = i ? t.scopeParent : t,
                                l = h(a, i),
                                u = i ? L(t.candidates) : a;
                            0 === l ? (i ? n.push.apply(n, u) : n.push(a)) : r.push({ documentOrder: o, tabIndex: l, item: t, isScope: i, content: u });
                        }),
                        r
                            .sort(g)
                            .reduce(function (t, n) {
                                return (n.isScope ? t.push.apply(t, n.content) : t.push(n.content), t);
                            }, [])
                            .concat(n)
                    );
                },
                R = function (t, n) {
                    return L(
                        (n = n || {}).getShadowRoot
                            ? f([t], n.includeContainer, { filter: k.bind(null, n), flatten: !1, getShadowRoot: n.getShadowRoot, shadowRootFilter: O })
                            : s(t, n.includeContainer, k.bind(null, n)),
                    );
                },
                C = function (t, n) {
                    return (n = n || {}).getShadowRoot
                        ? f([t], n.includeContainer, { filter: T.bind(null, n), flatten: !0, getShadowRoot: n.getShadowRoot })
                        : s(t, n.includeContainer, T.bind(null, n));
                },
                j = function (t, n) {
                    if (((n = n || {}), !t)) throw Error('No node provided');
                    return !1 !== a.call(t, o) && k(n, t);
                };
        },
        77710: (t, n, r) => {
            'use strict';
            r.d(n, {
                $4: () => j,
                $u: () => T,
                BF: () => B,
                CM: () => R,
                EW: () => w,
                F2: () => x,
                FP: () => J,
                Go: () => D,
                Jt: () => z,
                Kg: () => Y,
                N: () => et,
                OS: () => N,
                O_: () => M,
                Pg: () => I,
                Qp: () => ee,
                RS: () => b,
                SE: () => $,
                WZ: () => k,
                XJ: () => Q,
                Y3: () => H,
                YE: () => S,
                YF: () => P,
                Zb: () => q,
                cX: () => p,
                du: () => U,
                em: () => O,
                fl: () => X,
                gR: () => y,
                jo: () => A,
                kQ: () => Z,
                nd: () => L,
                nr: () => f,
                tZ: () => E,
                uo: () => c,
                vB: () => F,
                vF: () => K,
                yV: () => en,
                zG: () => C,
                zf: () => V,
            });
            var o,
                i = r(96583),
                a = r(53548),
                l = r(18793),
                u = r(61357);
            function c() {
                let t = navigator.userAgentData;
                return null != t && t.platform ? t.platform : navigator.platform;
            }
            function s() {
                let t = navigator.userAgentData;
                return t && Array.isArray(t.brands)
                    ? t.brands
                          .map((t) => {
                              let { brand: n, version: r } = t;
                              return n + '/' + r;
                          })
                          .join(' ')
                    : navigator.userAgent;
            }
            function f() {
                return /apple/i.test(navigator.vendor);
            }
            function d() {
                let t = /android/i;
                return t.test(c()) || t.test(s());
            }
            function p() {
                return c().toLowerCase().startsWith('mac') && !navigator.maxTouchPoints;
            }
            function h() {
                return s().includes('jsdom/');
            }
            let g = 'data-floating-ui-focusable',
                m = 'ArrowLeft',
                v = 'ArrowRight';
            function b(t) {
                let n = t.activeElement;
                for (; (null == (r = n) || null == (r = r.shadowRoot) ? void 0 : r.activeElement) != null;) {
                    var r;
                    n = n.shadowRoot.activeElement;
                }
                return n;
            }
            function y(t, n) {
                if (!t || !n) return !1;
                let r = null == n.getRootNode ? void 0 : n.getRootNode();
                if (t.contains(n)) return !0;
                if (r && (0, i.Ng)(r)) {
                    let r = n;
                    for (; r;) {
                        if (t === r) return !0;
                        r = r.parentNode || r.host;
                    }
                }
                return !1;
            }
            function w(t) {
                return 'composedPath' in t ? t.composedPath()[0] : t.target;
            }
            function x(t, n) {
                return null != n && ('composedPath' in t ? t.composedPath().includes(n) : null != t.target && n.contains(t.target));
            }
            function E(t) {
                return t.matches('html,body');
            }
            function S(t) {
                return (null == t ? void 0 : t.ownerDocument) || document;
            }
            function T(t) {
                return (0, i.sb)(t) && t.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
            }
            function k(t) {
                return !!t && 'combobox' === t.getAttribute('role') && T(t);
            }
            function O(t) {
                if (!t || h()) return !0;
                try {
                    return t.matches(':focus-visible');
                } catch (t) {
                    return !0;
                }
            }
            function L(t) {
                return t ? (t.hasAttribute(g) ? t : t.querySelector('[' + g + ']') || t) : null;
            }
            function R(t, n, r) {
                return (
                    void 0 === r && (r = !0),
                    t
                        .filter((t) => {
                            var o;
                            return t.parentId === n && (!r || (null == (o = t.context) ? void 0 : o.open));
                        })
                        .flatMap((n) => [n, ...R(t, n.id, r)])
                );
            }
            function C(t, n) {
                let r,
                    o = -1;
                return (
                    !(function n(i, a) {
                        (a > o && ((r = i), (o = a)),
                            R(t, i).forEach((t) => {
                                n(t.id, a + 1);
                            }));
                    })(n, 0),
                    t.find((t) => t.id === r)
                );
            }
            function j(t, n) {
                var r;
                let o = [],
                    i = null == (r = t.find((t) => t.id === n)) ? void 0 : r.parentId;
                for (; i;) {
                    let n = t.find((t) => t.id === i);
                    ((i = null == n ? void 0 : n.parentId), n && (o = o.concat(n)));
                }
                return o;
            }
            function A(t) {
                (t.preventDefault(), t.stopPropagation());
            }
            function M(t) {
                return 'nativeEvent' in t;
            }
            function P(t) {
                return (0 === t.mozInputSource && !!t.isTrusted) || (d() && t.pointerType ? 'click' === t.type && 1 === t.buttons : 0 === t.detail && !t.pointerType);
            }
            function I(t) {
                return (
                    !h() &&
                    ((!d() && 0 === t.width && 0 === t.height) ||
                        (d() && 1 === t.width && 1 === t.height && 0 === t.pressure && 0 === t.detail && 'mouse' === t.pointerType) ||
                        (t.width < 1 && t.height < 1 && 0 === t.pressure && 0 === t.detail && 'touch' === t.pointerType))
                );
            }
            function D(t, n) {
                let r = ['mouse', 'pen'];
                return (n || r.push('', void 0), r.includes(t));
            }
            var N = 'undefined' != typeof document ? a.useLayoutEffect : function () {};
            function $(t) {
                let n = a.useRef(t);
                return (
                    N(() => {
                        n.current = t;
                    }),
                    n
                );
            }
            let _ = { ...(o || (o = r.t(a, 2))) }.useInsertionEffect || ((t) => t());
            function z(t) {
                let n = a.useRef(() => {});
                return (
                    _(() => {
                        n.current = t;
                    }),
                    a.useCallback(function () {
                        for (var t = arguments.length, r = Array(t), o = 0; o < t; o++) r[o] = arguments[o];
                        return null == n.current ? void 0 : n.current(...r);
                    }, [])
                );
            }
            function W(t, n, r) {
                return Math.floor(t / n) !== r;
            }
            function U(t, n) {
                return n < 0 || n >= t.current.length;
            }
            function q(t, n) {
                return B(t, { disabledIndices: n });
            }
            function F(t, n) {
                return B(t, { decrement: !0, startingIndex: t.current.length, disabledIndices: n });
            }
            function B(t, n) {
                let { startingIndex: r = -1, decrement: o = !1, disabledIndices: i, amount: a = 1 } = void 0 === n ? {} : n,
                    l = r;
                do l += o ? -a : a;
                while (l >= 0 && l <= t.current.length - 1 && J(t, l, i));
                return l;
            }
            function Y(t, n) {
                let { event: r, orientation: o, loop: i, rtl: a, cols: u, disabledIndices: c, minIndex: s, maxIndex: f, prevIndex: d, stopEvent: p = !1 } = n,
                    h = d;
                if ('ArrowUp' === r.key) {
                    if ((p && A(r), -1 === d)) h = f;
                    else if (((h = B(t, { startingIndex: h, amount: u, decrement: !0, disabledIndices: c })), i && (d - u < s || h < 0))) {
                        let t = d % u,
                            n = f % u,
                            r = f - (n - t);
                        h = n === t ? f : n > t ? r : r - u;
                    }
                    U(t, h) && (h = d);
                }
                if (
                    ('ArrowDown' === r.key &&
                        (p && A(r),
                        -1 === d
                            ? (h = s)
                            : ((h = B(t, { startingIndex: d, amount: u, disabledIndices: c })),
                              i && d + u > f && (h = B(t, { startingIndex: (d % u) - u, amount: u, disabledIndices: c }))),
                        U(t, h) && (h = d)),
                    'both' === o)
                ) {
                    let n = (0, l.RI)(d / u);
                    (r.key === (a ? m : v) &&
                        (p && A(r),
                        d % u != u - 1
                            ? ((h = B(t, { startingIndex: d, disabledIndices: c })),
                              i && W(h, u, n) && (h = B(t, { startingIndex: d - (d % u) - 1, disabledIndices: c })))
                            : i && (h = B(t, { startingIndex: d - (d % u) - 1, disabledIndices: c })),
                        W(h, u, n) && (h = d)),
                        r.key === (a ? v : m) &&
                            (p && A(r),
                            d % u != 0
                                ? ((h = B(t, { startingIndex: d, decrement: !0, disabledIndices: c })),
                                  i && W(h, u, n) && (h = B(t, { startingIndex: d + (u - (d % u)), decrement: !0, disabledIndices: c })))
                                : i && (h = B(t, { startingIndex: d + (u - (d % u)), decrement: !0, disabledIndices: c })),
                            W(h, u, n) && (h = d)));
                    let o = (0, l.RI)(f / u) === n;
                    U(t, h) && (h = i && o ? (r.key === (a ? v : m) ? f : B(t, { startingIndex: d - (d % u) - 1, disabledIndices: c })) : d);
                }
                return h;
            }
            function V(t, n, r) {
                let o = [],
                    i = 0;
                return (
                    t.forEach((t, a) => {
                        let { width: l, height: u } = t,
                            c = !1;
                        for (r && (i = 0); !c;) {
                            let t = [];
                            for (let r = 0; r < l; r++) for (let o = 0; o < u; o++) t.push(i + r + o * n);
                            (i % n) + l <= n && t.every((t) => null == o[t])
                                ? (t.forEach((t) => {
                                      o[t] = a;
                                  }),
                                  (c = !0))
                                : i++;
                        }
                    }),
                    [...o]
                );
            }
            function X(t, n, r, o, i) {
                if (-1 === t) return -1;
                let a = r.indexOf(t),
                    l = n[t];
                switch (i) {
                    case 'tl':
                        return a;
                    case 'tr':
                        if (!l) return a;
                        return a + l.width - 1;
                    case 'bl':
                        if (!l) return a;
                        return a + (l.height - 1) * o;
                    case 'br':
                        return r.lastIndexOf(t);
                }
            }
            function H(t, n) {
                return n.flatMap((n, r) => (t.includes(n) ? [r] : []));
            }
            function J(t, n, r) {
                if ('function' == typeof r) return r(n);
                if (r) return r.includes(n);
                let o = t.current[n];
                return null == o || o.hasAttribute('disabled') || 'true' === o.getAttribute('aria-disabled');
            }
            let Z = () => ({
                getShadowRoot: !0,
                displayCheck: 'function' == typeof ResizeObserver && ResizeObserver.toString().includes('[native code]') ? 'full' : 'none',
            });
            function G(t, n) {
                let r = (0, u.Kr)(t, Z()),
                    o = r.length;
                if (0 === o) return;
                let i = b(S(t)),
                    a = r.indexOf(i);
                return r[-1 === a ? (1 === n ? 0 : o - 1) : a + n];
            }
            function K(t) {
                return G(S(t).body, 1) || t;
            }
            function Q(t) {
                return G(S(t).body, -1) || t;
            }
            function ee(t, n) {
                let r = n || t.currentTarget,
                    o = t.relatedTarget;
                return !o || !y(r, o);
            }
            function et(t) {
                (0, u.Kr)(t, Z()).forEach((t) => {
                    ((t.dataset.tabindex = t.getAttribute('tabindex') || ''), t.setAttribute('tabindex', '-1'));
                });
            }
            function en(t) {
                t.querySelectorAll('[data-tabindex]').forEach((t) => {
                    let n = t.dataset.tabindex;
                    (delete t.dataset.tabindex, n ? t.setAttribute('tabindex', n) : t.removeAttribute('tabindex'));
                });
            }
        },
        85364: (t, n, r) => {
            'use strict';
            r.d(n, { UE: () => I, ll: () => R, rD: () => D, UU: () => A, jD: () => P, cY: () => C, BN: () => j, Ej: () => M });
            var o = r(18793);
            function i(t, n, r) {
                let i,
                    { reference: a, floating: l } = t,
                    u = (0, o.TV)(n),
                    c = (0, o.Dz)(n),
                    s = (0, o.sq)(c),
                    f = (0, o.C0)(n),
                    d = a.x + a.width / 2 - l.width / 2,
                    p = a.y + a.height / 2 - l.height / 2,
                    h = a[s] / 2 - l[s] / 2;
                switch (f) {
                    case 'top':
                        i = { x: d, y: a.y - l.height };
                        break;
                    case 'bottom':
                        i = { x: d, y: a.y + a.height };
                        break;
                    case 'right':
                        i = { x: a.x + a.width, y: p };
                        break;
                    case 'left':
                        i = { x: a.x - l.width, y: p };
                        break;
                    default:
                        i = { x: a.x, y: a.y };
                }
                let g = (0, o.Sg)(n);
                return (g && (i[c] += h * ('end' === g ? 1 : -1) * (r && 'y' === u ? -1 : 1)), i);
            }
            async function a(t, n) {
                var r;
                void 0 === n && (n = {});
                let { x: i, y: a, platform: l, rects: u, elements: c, strategy: s } = t,
                    {
                        boundary: f = 'clippingAncestors',
                        rootBoundary: d = 'viewport',
                        elementContext: p = 'floating',
                        altBoundary: h = !1,
                        padding: g = 0,
                    } = (0, o._3)(n, t),
                    m = (0, o.nI)(g),
                    v = c[h ? ('floating' === p ? 'reference' : 'floating') : p],
                    b = (0, o.B1)(
                        await l.getClippingRect({
                            element:
                                null == (r = await (null == l.isElement ? void 0 : l.isElement(v))) || r
                                    ? v
                                    : v.contextElement || (await (null == l.getDocumentElement ? void 0 : l.getDocumentElement(c.floating))),
                            boundary: f,
                            rootBoundary: d,
                            strategy: s,
                        }),
                    ),
                    y = 'floating' === p ? { x: i, y: a, width: u.floating.width, height: u.floating.height } : u.reference,
                    w = await (null == l.getOffsetParent ? void 0 : l.getOffsetParent(c.floating)),
                    x = ((await (null == l.isElement ? void 0 : l.isElement(w))) && (await (null == l.getScale ? void 0 : l.getScale(w)))) || { x: 1, y: 1 },
                    E = (0, o.B1)(
                        l.convertOffsetParentRelativeRectToViewportRelativeRect
                            ? await l.convertOffsetParentRelativeRectToViewportRelativeRect({ elements: c, rect: y, offsetParent: w, strategy: s })
                            : y,
                    );
                return {
                    top: (b.top - E.top + m.top) / x.y,
                    bottom: (E.bottom - b.bottom + m.bottom) / x.y,
                    left: (b.left - E.left + m.left) / x.x,
                    right: (E.right - b.right + m.right) / x.x,
                };
            }
            let l = async (t, n, r) => {
                let { placement: o = 'bottom', strategy: l = 'absolute', middleware: u = [], platform: c } = r,
                    s = c.detectOverflow ? c : { ...c, detectOverflow: a },
                    f = await (null == c.isRTL ? void 0 : c.isRTL(n)),
                    d = await c.getElementRects({ reference: t, floating: n, strategy: l }),
                    { x: p, y: h } = i(d, o, f),
                    g = o,
                    m = 0,
                    v = {};
                for (let r = 0; r < u.length; r++) {
                    let a = u[r];
                    if (!a) continue;
                    let { name: b, fn: y } = a,
                        {
                            x: w,
                            y: x,
                            data: E,
                            reset: S,
                        } = await y({
                            x: p,
                            y: h,
                            initialPlacement: o,
                            placement: g,
                            strategy: l,
                            middlewareData: v,
                            rects: d,
                            platform: s,
                            elements: { reference: t, floating: n },
                        });
                    ((p = null != w ? w : p),
                        (h = null != x ? x : h),
                        (v[b] = { ...v[b], ...E }),
                        S &&
                            m < 50 &&
                            (m++,
                            'object' == typeof S &&
                                (S.placement && (g = S.placement),
                                S.rects && (d = !0 === S.rects ? await c.getElementRects({ reference: t, floating: n, strategy: l }) : S.rects),
                                ({ x: p, y: h } = i(d, g, f))),
                            (r = -1)));
                }
                return { x: p, y: h, placement: g, strategy: l, middlewareData: v };
            };
            function u(t, n) {
                return { top: t.top - n.height, right: t.right - n.width, bottom: t.bottom - n.height, left: t.left - n.width };
            }
            function c(t) {
                return o.r_.some((n) => t[n] >= 0);
            }
            let s = new Set(['left', 'top']);
            async function f(t, n) {
                let { placement: r, platform: i, elements: a } = t,
                    l = await (null == i.isRTL ? void 0 : i.isRTL(a.floating)),
                    u = (0, o.C0)(r),
                    c = (0, o.Sg)(r),
                    f = 'y' === (0, o.TV)(r),
                    d = s.has(u) ? -1 : 1,
                    p = l && f ? -1 : 1,
                    h = (0, o._3)(n, t),
                    {
                        mainAxis: g,
                        crossAxis: m,
                        alignmentAxis: v,
                    } = 'number' == typeof h
                        ? { mainAxis: h, crossAxis: 0, alignmentAxis: null }
                        : { mainAxis: h.mainAxis || 0, crossAxis: h.crossAxis || 0, alignmentAxis: h.alignmentAxis };
                return (c && 'number' == typeof v && (m = 'end' === c ? -1 * v : v), f ? { x: m * p, y: g * d } : { x: g * d, y: m * p });
            }
            var d = r(96583);
            function p(t) {
                let n = (0, d.L9)(t),
                    r = parseFloat(n.width) || 0,
                    i = parseFloat(n.height) || 0,
                    a = (0, d.sb)(t),
                    l = a ? t.offsetWidth : r,
                    u = a ? t.offsetHeight : i,
                    c = (0, o.LI)(r) !== l || (0, o.LI)(i) !== u;
                return (c && ((r = l), (i = u)), { width: r, height: i, $: c });
            }
            function h(t) {
                return (0, d.vq)(t) ? t : t.contextElement;
            }
            function g(t) {
                let n = h(t);
                if (!(0, d.sb)(n)) return (0, o.Jx)(1);
                let r = n.getBoundingClientRect(),
                    { width: i, height: a, $: l } = p(n),
                    u = (l ? (0, o.LI)(r.width) : r.width) / i,
                    c = (l ? (0, o.LI)(r.height) : r.height) / a;
                return ((u && Number.isFinite(u)) || (u = 1), (c && Number.isFinite(c)) || (c = 1), { x: u, y: c });
            }
            let m = (0, o.Jx)(0);
            function v(t) {
                let n = (0, d.zk)(t);
                return (0, d.Tc)() && n.visualViewport ? { x: n.visualViewport.offsetLeft, y: n.visualViewport.offsetTop } : m;
            }
            function b(t, n, r, i) {
                var a;
                (void 0 === n && (n = !1), void 0 === r && (r = !1));
                let l = t.getBoundingClientRect(),
                    u = h(t),
                    c = (0, o.Jx)(1);
                n && (i ? (0, d.vq)(i) && (c = g(i)) : (c = g(t)));
                let s = (void 0 === (a = r) && (a = !1), i && a && i === (0, d.zk)(u)) ? v(u) : (0, o.Jx)(0),
                    f = (l.left + s.x) / c.x,
                    p = (l.top + s.y) / c.y,
                    m = l.width / c.x,
                    b = l.height / c.y;
                if (u && i) {
                    let t = (0, d.zk)(u),
                        n = (0, d.vq)(i) ? (0, d.zk)(i) : i,
                        r = t,
                        o = (0, d._m)(r);
                    for (; o && n !== r;) {
                        let t = g(o),
                            n = o.getBoundingClientRect(),
                            i = (0, d.L9)(o),
                            a = n.left + (o.clientLeft + parseFloat(i.paddingLeft)) * t.x,
                            l = n.top + (o.clientTop + parseFloat(i.paddingTop)) * t.y;
                        ((f *= t.x), (p *= t.y), (m *= t.x), (b *= t.y), (f += a), (p += l), (r = (0, d.zk)(o)), (o = (0, d._m)(r)));
                    }
                }
                return (0, o.B1)({ width: m, height: b, x: f, y: p });
            }
            function y(t, n) {
                let r = (0, d.CP)(t).scrollLeft;
                return n ? n.left + r : b((0, d.ep)(t)).left + r;
            }
            function w(t, n) {
                let r = t.getBoundingClientRect();
                return { x: r.left + n.scrollLeft - y(t, r), y: r.top + n.scrollTop };
            }
            function x(t, n, r) {
                let i;
                if ('viewport' === n || 'layoutViewport' === n)
                    i = (function (t, n, r) {
                        void 0 === r && (r = 'viewport');
                        let o = 'layoutViewport' === r,
                            i = (0, d.zk)(t),
                            a = (0, d.ep)(t),
                            l = i.visualViewport,
                            u = a.clientWidth,
                            c = a.clientHeight,
                            s = 0,
                            f = 0;
                        if (l) {
                            let t = !(0, d.Tc)() || 'fixed' === n;
                            o ? t || ((s = -l.offsetLeft), (f = -l.offsetTop)) : ((u = l.width), (c = l.height), t && ((s = l.offsetLeft), (f = l.offsetTop)));
                        }
                        if (0 >= y(a)) {
                            let t = a.ownerDocument,
                                n = t.body,
                                r = getComputedStyle(n),
                                o = ('CSS1Compat' === t.compatMode && parseFloat(r.marginLeft) + parseFloat(r.marginRight)) || 0,
                                i = Math.abs(a.clientWidth - n.clientWidth - o),
                                l = 'stable both-edges' === getComputedStyle(a).scrollbarGutter ? i / 2 : i;
                            l <= 25 && (u -= l);
                        }
                        return { width: u, height: c, x: s, y: f };
                    })(t, r, n);
                else if ('document' === n)
                    i = (function (t) {
                        let n = (0, d.CP)(t),
                            r = t.ownerDocument.body,
                            i = (0, o.T9)(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
                            a = (0, o.T9)(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight),
                            l = -n.scrollLeft + y(t),
                            u = -n.scrollTop;
                        return ('rtl' === (0, d.L9)(r).direction && (l += (0, o.T9)(t.clientWidth, r.clientWidth) - i), { width: i, height: a, x: l, y: u });
                    })((0, d.ep)(t));
                else if ((0, d.vq)(n))
                    i = (function (t, n) {
                        let r = b(t, !0, 'fixed' === n),
                            o = r.top + t.clientTop,
                            i = r.left + t.clientLeft,
                            a = g(t),
                            l = t.clientWidth * a.x,
                            u = t.clientHeight * a.y;
                        return { width: l, height: u, x: i * a.x, y: o * a.y };
                    })(n, r);
                else {
                    let r = v(t);
                    i = { x: n.x - r.x, y: n.y - r.y, width: n.width, height: n.height };
                }
                return (0, o.B1)(i);
            }
            function E(t) {
                return 'static' === (0, d.L9)(t).position;
            }
            function S(t, n) {
                if (!(0, d.sb)(t) || 'fixed' === (0, d.L9)(t).position) return null;
                if (n) return n(t);
                let r = t.offsetParent;
                return ((0, d.ep)(t) === r && (r = r.ownerDocument.body), r);
            }
            function T(t, n) {
                let r = (0, d.zk)(t);
                if ((0, d.Tf)(t)) return r;
                if (!(0, d.sb)(t)) {
                    let n = (0, d.$4)(t);
                    for (; n && !(0, d.eu)(n);) {
                        if ((0, d.vq)(n) && !E(n)) return n;
                        n = (0, d.$4)(n);
                    }
                    return r;
                }
                let o = S(t, n);
                for (; o && (0, d.Lv)(o) && E(o);) o = S(o, n);
                return o && (0, d.eu)(o) && E(o) && !(0, d.sQ)(o) ? r : o || (0, d.gJ)(t) || r;
            }
            let k = async function (t) {
                    let n = this.getOffsetParent || T,
                        r = this.getDimensions,
                        i = await r(t.floating);
                    return {
                        reference: (function (t, n, r) {
                            let i = (0, d.sb)(n),
                                a = (0, d.ep)(n),
                                l = 'fixed' === r,
                                u = b(t, !0, l, n),
                                c = { scrollLeft: 0, scrollTop: 0 },
                                s = (0, o.Jx)(0);
                            if ((i || !l) && (('body' !== (0, d.mq)(n) || (0, d.ZU)(a)) && (c = (0, d.CP)(n)), i)) {
                                let t = b(n, !0, l, n);
                                ((s.x = t.x + n.clientLeft), (s.y = t.y + n.clientTop));
                            }
                            !i && a && (s.x = y(a));
                            let f = !a || i || l ? (0, o.Jx)(0) : w(a, c);
                            return { x: u.left + c.scrollLeft - s.x - f.x, y: u.top + c.scrollTop - s.y - f.y, width: u.width, height: u.height };
                        })(t.reference, await n(t.floating), t.strategy),
                        floating: { x: 0, y: 0, width: i.width, height: i.height },
                    };
                },
                O = {
                    convertOffsetParentRelativeRectToViewportRelativeRect: function (t) {
                        let { elements: n, rect: r, offsetParent: i, strategy: a } = t,
                            l = 'fixed' === a,
                            u = (0, d.ep)(i),
                            c = !!n && (0, d.Tf)(n.floating);
                        if (i === u || (c && l)) return r;
                        let s = { scrollLeft: 0, scrollTop: 0 },
                            f = (0, o.Jx)(1),
                            p = (0, o.Jx)(0),
                            h = (0, d.sb)(i);
                        if ((h || !l) && (('body' !== (0, d.mq)(i) || (0, d.ZU)(u)) && (s = (0, d.CP)(i)), h)) {
                            let t = b(i);
                            ((f = g(i)), (p.x = t.x + i.clientLeft), (p.y = t.y + i.clientTop));
                        }
                        let m = !u || h || l ? (0, o.Jx)(0) : w(u, s);
                        return {
                            width: r.width * f.x,
                            height: r.height * f.y,
                            x: r.x * f.x - s.scrollLeft * f.x + p.x + m.x,
                            y: r.y * f.y - s.scrollTop * f.y + p.y + m.y,
                        };
                    },
                    getDocumentElement: d.ep,
                    getClippingRect: function (t) {
                        let { element: n, boundary: r, rootBoundary: i, strategy: a } = t,
                            l = [
                                ...('clippingAncestors' === r
                                    ? (0, d.Tf)(n)
                                        ? []
                                        : (function (t, n) {
                                              let r = n.get(t);
                                              if (r) return r;
                                              let o = (0, d.v9)(t, [], !1).filter((t) => (0, d.vq)(t) && 'body' !== (0, d.mq)(t)),
                                                  i = null,
                                                  a = 'fixed' === (0, d.L9)(t).position,
                                                  l = a ? (0, d.$4)(t) : t;
                                              for (; (0, d.vq)(l) && !(0, d.eu)(l);) {
                                                  let t = (0, d.L9)(l),
                                                      n = (0, d.sQ)(l),
                                                      r = i ? i.position : a ? 'fixed' : '';
                                                  (n || ('fixed' !== r && ('absolute' !== r || 'static' !== t.position)) ? (i = t) : (o = o.filter((t) => t !== l)),
                                                      (l = (0, d.$4)(l)));
                                              }
                                              return (n.set(t, o), o);
                                          })(n, this._c)
                                    : [].concat(r)),
                                i,
                            ],
                            u = x(n, l[0], a),
                            c = u.top,
                            s = u.right,
                            f = u.bottom,
                            p = u.left;
                        for (let t = 1; t < l.length; t++) {
                            let r = x(n, l[t], a);
                            ((c = (0, o.T9)(r.top, c)), (s = (0, o.jk)(r.right, s)), (f = (0, o.jk)(r.bottom, f)), (p = (0, o.T9)(r.left, p)));
                        }
                        return { width: s - p, height: f - c, x: p, y: c };
                    },
                    getOffsetParent: T,
                    getElementRects: k,
                    getClientRects: function (t) {
                        return t.getClientRects ? Array.from(t.getClientRects()) : [];
                    },
                    getDimensions: function (t) {
                        let { width: n, height: r } = p(t);
                        return { width: n, height: r };
                    },
                    getScale: g,
                    isElement: d.vq,
                    isRTL: function (t) {
                        return 'rtl' === (0, d.L9)(t).direction;
                    },
                };
            function L(t, n) {
                return t.x === n.x && t.y === n.y && t.width === n.width && t.height === n.height;
            }
            function R(t, n, r, i) {
                let a;
                void 0 === i && (i = {});
                let {
                        ancestorScroll: l = !0,
                        ancestorResize: u = !0,
                        elementResize: c = 'function' == typeof ResizeObserver,
                        layoutShift: s = 'function' == typeof IntersectionObserver,
                        animationFrame: f = !1,
                    } = i,
                    p = h(t),
                    g = l || u ? [...(p ? (0, d.v9)(p) : []), ...(n ? (0, d.v9)(n) : [])] : [];
                g.forEach((t) => {
                    (l && t.addEventListener('scroll', r), u && t.addEventListener('resize', r));
                });
                let m =
                        p && s
                            ? (function (t, n, r) {
                                  let i,
                                      a = null,
                                      l = (0, d.ep)(t);
                                  function u() {
                                      var t;
                                      (clearTimeout(i), null == (t = a) || t.disconnect(), (a = null));
                                  }
                                  function c(r, s) {
                                      (void 0 === r && (r = !1), void 0 === s && (s = 1), u());
                                      let f = t.getBoundingClientRect(),
                                          { left: d, top: p, width: h, height: g } = f;
                                      if ((r || n(), !h || !g)) return;
                                      let m = (0, o.RI)(p),
                                          v = (0, o.RI)(l.clientWidth - (d + h)),
                                          b = {
                                              rootMargin: -m + 'px ' + -v + 'px ' + -(0, o.RI)(l.clientHeight - (p + g)) + 'px ' + -(0, o.RI)(d) + 'px',
                                              threshold: (0, o.T9)(0, (0, o.jk)(1, s)) || 1,
                                          },
                                          y = !0;
                                      function w(n) {
                                          let r = n[0].intersectionRatio;
                                          if (!L(f, t.getBoundingClientRect())) return c();
                                          if (r !== s) {
                                              if (!y) return c();
                                              r
                                                  ? c(!1, r)
                                                  : (i = setTimeout(() => {
                                                        c(!1, 1e-7);
                                                    }, 1e3));
                                          }
                                          y = !1;
                                      }
                                      try {
                                          a = new IntersectionObserver(w, { ...b, root: l.ownerDocument });
                                      } catch (t) {
                                          a = new IntersectionObserver(w, b);
                                      }
                                      a.observe(t);
                                  }
                                  let s = (0, d.zk)(t),
                                      f = () => c(r);
                                  return (
                                      s.addEventListener('resize', f),
                                      c(!0),
                                      () => {
                                          (s.removeEventListener('resize', f), u());
                                      }
                                  );
                              })(p, r, u)
                            : null,
                    v = -1,
                    y = null;
                c &&
                    ((y = new ResizeObserver((t) => {
                        let [o] = t;
                        (o &&
                            o.target === p &&
                            y &&
                            n &&
                            (y.unobserve(n),
                            cancelAnimationFrame(v),
                            (v = requestAnimationFrame(() => {
                                var t;
                                null == (t = y) || t.observe(n);
                            }))),
                            r());
                    })),
                    p && !f && y.observe(p),
                    n && y.observe(n));
                let w = f ? b(t) : null;
                return (
                    f &&
                        (function n() {
                            let o = b(t);
                            (w && !L(w, o) && r(), (w = o), (a = requestAnimationFrame(n)));
                        })(),
                    r(),
                    () => {
                        var t;
                        (g.forEach((t) => {
                            (l && t.removeEventListener('scroll', r), u && t.removeEventListener('resize', r));
                        }),
                            null == m || m(),
                            null == (t = y) || t.disconnect(),
                            (y = null),
                            f && cancelAnimationFrame(a));
                    }
                );
            }
            let C = function (t) {
                    return (
                        void 0 === t && (t = 0),
                        {
                            name: 'offset',
                            options: t,
                            async fn(n) {
                                var r, o;
                                let { x: i, y: a, placement: l, middlewareData: u } = n,
                                    c = await f(n, t);
                                return l === (null == (r = u.offset) ? void 0 : r.placement) && null != (o = u.arrow) && o.alignmentOffset
                                    ? {}
                                    : { x: i + c.x, y: a + c.y, data: { ...c, placement: l } };
                            },
                        }
                    );
                },
                j = function (t) {
                    return (
                        void 0 === t && (t = {}),
                        {
                            name: 'shift',
                            options: t,
                            async fn(n) {
                                let { x: r, y: i, placement: a, platform: l } = n,
                                    {
                                        mainAxis: u = !0,
                                        crossAxis: c = !1,
                                        limiter: s = {
                                            fn: (t) => {
                                                let { x: n, y: r } = t;
                                                return { x: n, y: r };
                                            },
                                        },
                                        ...f
                                    } = (0, o._3)(t, n),
                                    d = { x: r, y: i },
                                    p = await l.detectOverflow(n, f),
                                    h = (0, o.TV)(a),
                                    g = (0, o.PG)(h),
                                    m = d[g],
                                    v = d[h],
                                    b = (t, n) => (0, o.qE)(n + p['y' === t ? 'top' : 'left'], n, n - p['y' === t ? 'bottom' : 'right']);
                                (u && (m = b(g, m)), c && (v = b(h, v)));
                                let y = s.fn({ ...n, [g]: m, [h]: v });
                                return { ...y, data: { x: y.x - r, y: y.y - i, enabled: { [g]: u, [h]: c } } };
                            },
                        }
                    );
                },
                A = function (t) {
                    return (
                        void 0 === t && (t = {}),
                        {
                            name: 'flip',
                            options: t,
                            async fn(n) {
                                var r, i, a, l, u;
                                let { placement: c, middlewareData: s, rects: f, initialPlacement: d, platform: p, elements: h } = n,
                                    {
                                        mainAxis: g = !0,
                                        crossAxis: m = !0,
                                        fallbackPlacements: v,
                                        fallbackStrategy: b = 'bestFit',
                                        fallbackAxisSideDirection: y = 'none',
                                        flipAlignment: w = !0,
                                        ...x
                                    } = (0, o._3)(t, n);
                                if (null != (r = s.arrow) && r.alignmentOffset) return {};
                                let E = (0, o.C0)(c),
                                    S = (0, o.TV)(d),
                                    T = (0, o.C0)(d) === d,
                                    k = await (null == p.isRTL ? void 0 : p.isRTL(h.floating)),
                                    O = v || (T || !w ? [(0, o.bV)(d)] : (0, o.WJ)(d)),
                                    L = 'none' !== y;
                                !v && L && O.push(...(0, o.lP)(d, w, y, k));
                                let R = [d, ...O],
                                    C = await p.detectOverflow(n, x),
                                    j = [],
                                    A = (null == (i = s.flip) ? void 0 : i.overflows) || [];
                                if ((g && j.push(C[E]), m)) {
                                    let t = (0, o.w7)(c, f, k);
                                    j.push(C[t[0]], C[t[1]]);
                                }
                                if (((A = [...A, { placement: c, overflows: j }]), !j.every((t) => t <= 0))) {
                                    let t = ((null == (a = s.flip) ? void 0 : a.index) || 0) + 1,
                                        n = R[t];
                                    if (n && ('alignment' !== m || S === (0, o.TV)(n) || A.every((t) => (0, o.TV)(t.placement) !== S || t.overflows[0] > 0)))
                                        return { data: { index: t, overflows: A }, reset: { placement: n } };
                                    let r = null == (l = A.filter((t) => t.overflows[0] <= 0).sort((t, n) => t.overflows[1] - n.overflows[1])[0]) ? void 0 : l.placement;
                                    if (!r)
                                        switch (b) {
                                            case 'bestFit': {
                                                let t =
                                                    null ==
                                                    (u = A.filter((t) => {
                                                        if (L) {
                                                            let n = (0, o.TV)(t.placement);
                                                            return n === S || 'y' === n;
                                                        }
                                                        return !0;
                                                    })
                                                        .map((t) => [t.placement, t.overflows.filter((t) => t > 0).reduce((t, n) => t + n, 0)])
                                                        .sort((t, n) => t[1] - n[1])[0])
                                                        ? void 0
                                                        : u[0];
                                                t && (r = t);
                                                break;
                                            }
                                            case 'initialPlacement':
                                                r = d;
                                        }
                                    if (c !== r) return { reset: { placement: r } };
                                }
                                return {};
                            },
                        }
                    );
                },
                M = function (t) {
                    return (
                        void 0 === t && (t = {}),
                        {
                            name: 'size',
                            options: t,
                            async fn(n) {
                                let r,
                                    i,
                                    { placement: a, rects: l, platform: u, elements: c } = n,
                                    { apply: s = () => {}, ...f } = (0, o._3)(t, n),
                                    d = await u.detectOverflow(n, f),
                                    p = (0, o.C0)(a),
                                    h = (0, o.Sg)(a),
                                    g = 'y' === (0, o.TV)(a),
                                    { width: m, height: v } = l.floating;
                                'top' === p || 'bottom' === p
                                    ? ((r = p), (i = h === ((await (null == u.isRTL ? void 0 : u.isRTL(c.floating))) ? 'start' : 'end') ? 'left' : 'right'))
                                    : ((i = p), (r = 'end' === h ? 'top' : 'bottom'));
                                let b = v - d.top - d.bottom,
                                    y = m - d.left - d.right,
                                    w = (0, o.jk)(v - d[r], b),
                                    x = (0, o.jk)(m - d[i], y),
                                    E = n.middlewareData.shift,
                                    S = !E,
                                    T = w,
                                    k = x;
                                (null != E && E.enabled.x && (k = y),
                                    null != E && E.enabled.y && (T = b),
                                    S && !h && (g ? (k = m - 2 * (0, o.T9)(d.left, d.right)) : (T = v - 2 * (0, o.T9)(d.top, d.bottom))),
                                    await s({ ...n, availableWidth: k, availableHeight: T }));
                                let O = await u.getDimensions(c.floating);
                                return m !== O.width || v !== O.height ? { reset: { rects: !0 } } : {};
                            },
                        }
                    );
                },
                P = function (t) {
                    return (
                        void 0 === t && (t = {}),
                        {
                            name: 'hide',
                            options: t,
                            async fn(n) {
                                let { rects: r, platform: i } = n,
                                    { strategy: a = 'referenceHidden', ...l } = (0, o._3)(t, n);
                                switch (a) {
                                    case 'referenceHidden': {
                                        let t = u(await i.detectOverflow(n, { ...l, elementContext: 'reference' }), r.reference);
                                        return { data: { referenceHiddenOffsets: t, referenceHidden: c(t) } };
                                    }
                                    case 'escaped': {
                                        let t = u(await i.detectOverflow(n, { ...l, altBoundary: !0 }), r.floating);
                                        return { data: { escapedOffsets: t, escaped: c(t) } };
                                    }
                                    default:
                                        return {};
                                }
                            },
                        }
                    );
                },
                I = (t) => ({
                    name: 'arrow',
                    options: t,
                    async fn(n) {
                        let { x: r, y: i, placement: a, rects: l, platform: u, elements: c, middlewareData: s } = n,
                            { element: f, padding: d = 0 } = (0, o._3)(t, n) || {};
                        if (null == f) return {};
                        let p = (0, o.nI)(d),
                            h = { x: r, y: i },
                            g = (0, o.Dz)(a),
                            m = (0, o.sq)(g),
                            v = await u.getDimensions(f),
                            b = 'y' === g,
                            y = b ? 'clientHeight' : 'clientWidth',
                            w = l.reference[m] + l.reference[g] - h[g] - l.floating[m],
                            x = h[g] - l.reference[g],
                            E = await (null == u.getOffsetParent ? void 0 : u.getOffsetParent(f)),
                            S = E ? E[y] : 0;
                        (S && (await (null == u.isElement ? void 0 : u.isElement(E)))) || (S = c.floating[y] || l.floating[m]);
                        let T = S / 2 - v[m] / 2 - 1,
                            k = (0, o.jk)(p[b ? 'top' : 'left'], T),
                            O = (0, o.jk)(p[b ? 'bottom' : 'right'], T),
                            L = S - v[m] - O,
                            R = S / 2 - v[m] / 2 + (w / 2 - x / 2),
                            C = (0, o.qE)(k, R, L),
                            j = !s.arrow && null != (0, o.Sg)(a) && R !== C && l.reference[m] / 2 - (R < k ? k : O) - v[m] / 2 < 0,
                            A = j ? (R < k ? R - k : R - L) : 0;
                        return { [g]: h[g] + A, data: { [g]: C, centerOffset: R - C - A, ...(j && { alignmentOffset: A }) }, reset: j };
                    },
                }),
                D = (t, n, r) => {
                    let o = new Map(),
                        i = null != r ? r : {},
                        a = { ...O, ...i.platform, _c: o };
                    return l(t, n, { ...i, platform: a });
                };
        },
        87373: (t, n, r) => {
            'use strict';
            r.d(n, { r: () => o });
            var o = (t) => {
                if (void 0 !== t) {
                    if (null === t || t instanceof HTMLElement) return t;
                    if (null === t.current || t.current instanceof HTMLElement) return t.current;
                }
            };
        },
        95982: (t) => {
            var n = /((([a-zA-Z]+(-[a-zA-Z0-9]+){0,2})|\*)(;q=[0-1](\.[0-9]+)?)?)*/g;
            function r(t) {
                return (t || '')
                    .match(n)
                    .map(function (t) {
                        if (t) {
                            var n = t.split(';'),
                                r = n[0].split('-'),
                                o = 3 === r.length;
                            return { code: r[0], script: o ? r[1] : null, region: o ? r[2] : r[1], quality: n[1] ? parseFloat(n[1].split('=')[1]) : 1 };
                        }
                    })
                    .filter(function (t) {
                        return t;
                    })
                    .sort(function (t, n) {
                        return n.quality - t.quality;
                    });
            }
            ((t.exports.parse = r),
                (t.exports.pick = function (t, n, o) {
                    if (((o = o || {}), !t || !t.length || !n)) return null;
                    'string' == typeof n && (n = r(n));
                    for (
                        var i = t.map(function (t) {
                                var n = t.split('-'),
                                    r = 3 === n.length;
                                return { code: n[0], script: r ? n[1] : null, region: r ? n[2] : n[1] };
                            }),
                            a = 0;
                        a < n.length;
                        a++
                    )
                        for (
                            var l = n[a],
                                u = l.code.toLowerCase(),
                                c = l.region ? l.region.toLowerCase() : l.region,
                                s = l.script ? l.script.toLowerCase() : l.script,
                                f = 0;
                            f < i.length;
                            f++
                        ) {
                            var d = i[f].code.toLowerCase(),
                                p = i[f].script ? i[f].script.toLowerCase() : i[f].script,
                                h = i[f].region ? i[f].region.toLowerCase() : i[f].region;
                            if (u === d && (o.loose || !s || s === p) && (o.loose || !c || c === h)) return t[f];
                        }
                    return null;
                }));
        },
        96583: (t, n, r) => {
            'use strict';
            let o;
            function i() {
                return 'undefined' != typeof window;
            }
            function a(t) {
                return c(t) ? (t.nodeName || '').toLowerCase() : '#document';
            }
            function l(t) {
                var n;
                return (null == t || null == (n = t.ownerDocument) ? void 0 : n.defaultView) || window;
            }
            function u(t) {
                var n;
                return null == (n = (c(t) ? t.ownerDocument : t.document) || window.document) ? void 0 : n.documentElement;
            }
            function c(t) {
                return !!i() && (t instanceof Node || t instanceof l(t).Node);
            }
            function s(t) {
                return !!i() && (t instanceof Element || t instanceof l(t).Element);
            }
            function f(t) {
                return !!i() && (t instanceof HTMLElement || t instanceof l(t).HTMLElement);
            }
            function d(t) {
                return !!i() && 'undefined' != typeof ShadowRoot && (t instanceof ShadowRoot || t instanceof l(t).ShadowRoot);
            }
            function p(t) {
                let { overflow: n, overflowX: r, overflowY: o, display: i } = S(t);
                return /auto|scroll|overlay|hidden|clip/.test(n + o + r) && 'inline' !== i && 'contents' !== i;
            }
            function h(t) {
                return /^(table|td|th)$/.test(a(t));
            }
            function g(t) {
                try {
                    if (t.matches(':popover-open')) return !0;
                } catch (t) {}
                try {
                    return t.matches(':modal');
                } catch (t) {
                    return !1;
                }
            }
            r.d(n, {
                $4: () => k,
                CP: () => T,
                L9: () => S,
                Ll: () => c,
                Lv: () => h,
                Ng: () => d,
                Tc: () => x,
                Tf: () => g,
                ZU: () => p,
                _m: () => O,
                ep: () => u,
                eu: () => E,
                gJ: () => w,
                mq: () => a,
                sQ: () => y,
                sb: () => f,
                v9: () =>
                    function t(n, r, o) {
                        var i;
                        (void 0 === r && (r = []), void 0 === o && (o = !0));
                        let a = (function t(n) {
                                let r = k(n);
                                return E(r) ? (n.ownerDocument || n).body : f(r) && p(r) ? r : t(r);
                            })(n),
                            u = a === (null == (i = n.ownerDocument) ? void 0 : i.body),
                            c = l(a);
                        if (!u) return r.concat(a, t(a, [], o));
                        {
                            let n = O(c);
                            return r.concat(c, c.visualViewport || [], p(a) ? a : [], n && o ? t(n) : []);
                        }
                    },
                vq: () => s,
                zk: () => l,
            });
            let m = /transform|translate|scale|rotate|perspective|filter/,
                v = /paint|layout|strict|content/,
                b = (t) => !!t && 'none' !== t;
            function y(t) {
                let n = s(t) ? S(t) : t;
                return (
                    b(n.transform) ||
                    b(n.translate) ||
                    b(n.scale) ||
                    b(n.rotate) ||
                    b(n.perspective) ||
                    (!x() && (b(n.backdropFilter) || b(n.filter))) ||
                    m.test(n.willChange || '') ||
                    v.test(n.contain || '')
                );
            }
            function w(t) {
                let n = k(t);
                for (; f(n) && !E(n);) {
                    if (y(n)) return n;
                    if (g(n)) break;
                    n = k(n);
                }
                return null;
            }
            function x() {
                return (null == o && (o = 'undefined' != typeof CSS && CSS.supports && CSS.supports('-webkit-backdrop-filter', 'none')), o);
            }
            function E(t) {
                return /^(html|body|#document)$/.test(a(t));
            }
            function S(t) {
                return l(t).getComputedStyle(t);
            }
            function T(t) {
                return s(t) ? { scrollLeft: t.scrollLeft, scrollTop: t.scrollTop } : { scrollLeft: t.scrollX, scrollTop: t.scrollY };
            }
            function k(t) {
                if ('html' === a(t)) return t;
                let n = t.assignedSlot || t.parentNode || (d(t) && t.host) || u(t);
                return d(n) ? n.host : n;
            }
            function O(t) {
                return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null;
            }
        },
    },
]);

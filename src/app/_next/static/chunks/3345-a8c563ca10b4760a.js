(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3345],
    {
        13371: (t, i, s) => {
            'use strict';
            function h(t) {
                let i = t[0],
                    s = t[1],
                    h = t[2];
                return Math.sqrt(i * i + s * s + h * h);
            }
            function r(t, i) {
                return ((t[0] = i[0]), (t[1] = i[1]), (t[2] = i[2]), t);
            }
            function e(t, i, s, h) {
                return ((t[0] = i), (t[1] = s), (t[2] = h), t);
            }
            function n(t, i, s) {
                return ((t[0] = i[0] + s[0]), (t[1] = i[1] + s[1]), (t[2] = i[2] + s[2]), t);
            }
            function a(t, i, s) {
                return ((t[0] = i[0] - s[0]), (t[1] = i[1] - s[1]), (t[2] = i[2] - s[2]), t);
            }
            function o(t, i, s) {
                return ((t[0] = i[0] * s[0]), (t[1] = i[1] * s[1]), (t[2] = i[2] * s[2]), t);
            }
            function u(t, i, s) {
                return ((t[0] = i[0] / s[0]), (t[1] = i[1] / s[1]), (t[2] = i[2] / s[2]), t);
            }
            function c(t, i, s) {
                return ((t[0] = i[0] * s), (t[1] = i[1] * s), (t[2] = i[2] * s), t);
            }
            function l(t, i) {
                let s = i[0] - t[0],
                    h = i[1] - t[1],
                    r = i[2] - t[2];
                return Math.sqrt(s * s + h * h + r * r);
            }
            function g(t, i) {
                let s = i[0] - t[0],
                    h = i[1] - t[1],
                    r = i[2] - t[2];
                return s * s + h * h + r * r;
            }
            function M(t) {
                let i = t[0],
                    s = t[1],
                    h = t[2];
                return i * i + s * s + h * h;
            }
            function p(t, i) {
                return ((t[0] = -i[0]), (t[1] = -i[1]), (t[2] = -i[2]), t);
            }
            function f(t, i) {
                return ((t[0] = 1 / i[0]), (t[1] = 1 / i[1]), (t[2] = 1 / i[2]), t);
            }
            function d(t, i) {
                let s = i[0],
                    h = i[1],
                    r = i[2],
                    e = s * s + h * h + r * r;
                return (e > 0 && (e = 1 / Math.sqrt(e)), (t[0] = i[0] * e), (t[1] = i[1] * e), (t[2] = i[2] * e), t);
            }
            function m(t, i) {
                return t[0] * i[0] + t[1] * i[1] + t[2] * i[2];
            }
            function x(t, i, s) {
                let h = i[0],
                    r = i[1],
                    e = i[2],
                    n = s[0],
                    a = s[1],
                    o = s[2];
                return ((t[0] = r * o - e * a), (t[1] = e * n - h * o), (t[2] = h * a - r * n), t);
            }
            function y(t, i, s, h) {
                let r = i[0],
                    e = i[1],
                    n = i[2];
                return ((t[0] = r + h * (s[0] - r)), (t[1] = e + h * (s[1] - e)), (t[2] = n + h * (s[2] - n)), t);
            }
            function _(t, i, s, h, r) {
                let e = Math.exp(-h * r),
                    n = i[0],
                    a = i[1],
                    o = i[2];
                return ((t[0] = s[0] + (n - s[0]) * e), (t[1] = s[1] + (a - s[1]) * e), (t[2] = s[2] + (o - s[2]) * e), t);
            }
            function C(t, i, s) {
                let h = i[0],
                    r = i[1],
                    e = i[2],
                    n = s[3] * h + s[7] * r + s[11] * e + s[15];
                return (
                    (n = n || 1),
                    (t[0] = (s[0] * h + s[4] * r + s[8] * e + s[12]) / n),
                    (t[1] = (s[1] * h + s[5] * r + s[9] * e + s[13]) / n),
                    (t[2] = (s[2] * h + s[6] * r + s[10] * e + s[14]) / n),
                    t
                );
            }
            function w(t, i, s) {
                let h = i[0],
                    r = i[1],
                    e = i[2],
                    n = s[3] * h + s[7] * r + s[11] * e + s[15];
                return (
                    (n = n || 1),
                    (t[0] = (s[0] * h + s[4] * r + s[8] * e) / n),
                    (t[1] = (s[1] * h + s[5] * r + s[9] * e) / n),
                    (t[2] = (s[2] * h + s[6] * r + s[10] * e) / n),
                    t
                );
            }
            function v(t, i, s) {
                let h = i[0],
                    r = i[1],
                    e = i[2];
                return ((t[0] = h * s[0] + r * s[3] + e * s[6]), (t[1] = h * s[1] + r * s[4] + e * s[7]), (t[2] = h * s[2] + r * s[5] + e * s[8]), t);
            }
            function A(t, i, s) {
                let h = i[0],
                    r = i[1],
                    e = i[2],
                    n = s[0],
                    a = s[1],
                    o = s[2],
                    u = a * e - o * r,
                    c = o * h - n * e,
                    l = n * r - a * h,
                    g = a * l - o * c,
                    M = o * u - n * l,
                    p = n * c - a * u,
                    f = 2 * s[3];
                return ((u *= f), (c *= f), (l *= f), (g *= 2), (M *= 2), (p *= 2), (t[0] = h + u + g), (t[1] = r + c + M), (t[2] = e + l + p), t);
            }
            s.d(i, {
                $A: () => x,
                Bw: () => h,
                C: () => r,
                Cc: () => y,
                DI: () => f,
                Io: () => l,
                Om: () => m,
                Qr: () => u,
                Re: () => a,
                S8: () => d,
                Sc: () => w,
                WQ: () => n,
                YO: () => _,
                Z0: () => C,
                ei: () => v,
                g7: () => q,
                gL: () => A,
                hG: () => g,
                hZ: () => e,
                hs: () => c,
                lw: () => o,
                m3: () => M,
                t2: () => b,
                ze: () => p,
            });
            let q = (function () {
                let t = [0, 0, 0],
                    i = [0, 0, 0];
                return function (s, h) {
                    (r(t, s), r(i, h), d(t, t), d(i, i));
                    let e = m(t, i);
                    return e > 1 ? 0 : e < -1 ? Math.PI : Math.acos(e);
                };
            })();
            function b(t, i) {
                return t[0] === i[0] && t[1] === i[1] && t[2] === i[2];
            }
        },
        16992: (t, i, s) => {
            'use strict';
            s.d(i, { $: () => o });
            var h = s(95958),
                r = s(3176),
                e = s(50273),
                n = s(57276);
            let a = function (t) {
                if (!(0, e.A)(t)) return !1;
                var i = (0, r.A)(t);
                return '[object Error]' == i || '[object DOMException]' == i || ('string' == typeof t.message && 'string' == typeof t.name && !(0, n.A)(t));
            };
            function o(t, i) {
                let s = ((t) => {
                        try {
                            return a(t) ? t : Error(String(t));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(i),
                    r = { [h.R8]: s.message };
                return ('code' in s && ('string' == typeof s.code || 'number' == typeof s.code) && (r[h.Vj] = s.code), [{ name: s.name, message: t, stack: s.stack }, r]);
            }
        },
        26915: (t, i, s) => {
            'use strict';
            s.d(i, { d: () => c });
            var h = s(27475);
            function r(t, i, s) {
                let h = i[0],
                    r = i[1],
                    e = i[2],
                    n = i[3],
                    a = s[0],
                    o = s[1],
                    u = s[2],
                    c = s[3];
                return (
                    (t[0] = h * c + n * a + r * u - e * o),
                    (t[1] = r * c + n * o + e * a - h * u),
                    (t[2] = e * c + n * u + h * o - r * a),
                    (t[3] = n * c - h * a - r * o - e * u),
                    t
                );
            }
            let e = function (t, i) {
                let s = i[0],
                    h = i[1],
                    r = i[2],
                    e = i[3],
                    n = s * s + h * h + r * r + e * e;
                return (n > 0 && (n = 1 / Math.sqrt(n)), (t[0] = s * n), (t[1] = h * n), (t[2] = r * n), (t[3] = e * n), t);
            };
            class n extends Array {
                constructor(t = 0, i = 0, s = 0, h = 1) {
                    (super(t, i, s, h), (this.onChange = () => {}), (this._target = this));
                    let r = ['0', '1', '2', '3'];
                    return new Proxy(this, {
                        set(t, i) {
                            let s = Reflect.set(...arguments);
                            return (s && r.includes(i) && t.onChange(), s);
                        },
                    });
                }
                get x() {
                    return this[0];
                }
                get y() {
                    return this[1];
                }
                get z() {
                    return this[2];
                }
                get w() {
                    return this[3];
                }
                set x(t) {
                    ((this._target[0] = t), this.onChange());
                }
                set y(t) {
                    ((this._target[1] = t), this.onChange());
                }
                set z(t) {
                    ((this._target[2] = t), this.onChange());
                }
                set w(t) {
                    ((this._target[3] = t), this.onChange());
                }
                identity() {
                    var t;
                    return (((t = this._target)[0] = 0), (t[1] = 0), (t[2] = 0), (t[3] = 1), this.onChange(), this);
                }
                set(t, i, s, h) {
                    var r;
                    return t.length ? this.copy(t) : ((r = this._target), (r[0] = t), (r[1] = i), (r[2] = s), (r[3] = h), this.onChange(), this);
                }
                rotateX(t) {
                    var i, s, h;
                    let r, e, n, a, o, u;
                    return (
                        (i = this._target),
                        (s = this._target),
                        (h = 0.5 * t),
                        (r = s[0]),
                        (e = s[1]),
                        (n = s[2]),
                        (a = s[3]),
                        (o = Math.sin(h)),
                        (u = Math.cos(h)),
                        (i[0] = r * u + a * o),
                        (i[1] = e * u + n * o),
                        (i[2] = n * u - e * o),
                        (i[3] = a * u - r * o),
                        this.onChange(),
                        this
                    );
                }
                rotateY(t) {
                    var i, s, h;
                    let r, e, n, a, o, u;
                    return (
                        (i = this._target),
                        (s = this._target),
                        (h = 0.5 * t),
                        (r = s[0]),
                        (e = s[1]),
                        (n = s[2]),
                        (a = s[3]),
                        (o = Math.sin(h)),
                        (u = Math.cos(h)),
                        (i[0] = r * u - n * o),
                        (i[1] = e * u + a * o),
                        (i[2] = n * u + r * o),
                        (i[3] = a * u - e * o),
                        this.onChange(),
                        this
                    );
                }
                rotateZ(t) {
                    var i, s, h;
                    let r, e, n, a, o, u;
                    return (
                        (i = this._target),
                        (s = this._target),
                        (h = 0.5 * t),
                        (r = s[0]),
                        (e = s[1]),
                        (n = s[2]),
                        (a = s[3]),
                        (o = Math.sin(h)),
                        (u = Math.cos(h)),
                        (i[0] = r * u + e * o),
                        (i[1] = e * u - r * o),
                        (i[2] = n * u + a * o),
                        (i[3] = a * u - n * o),
                        this.onChange(),
                        this
                    );
                }
                inverse(t = this._target) {
                    var i;
                    let s, h, r, e, n, a;
                    return (
                        (i = this._target),
                        (s = t[0]),
                        (a = (n = s * s + (h = t[1]) * h + (r = t[2]) * r + (e = t[3]) * e) ? 1 / n : 0),
                        (i[0] = -s * a),
                        (i[1] = -h * a),
                        (i[2] = -r * a),
                        (i[3] = e * a),
                        this.onChange(),
                        this
                    );
                }
                conjugate(t = this._target) {
                    var i;
                    return ((i = this._target), (i[0] = -t[0]), (i[1] = -t[1]), (i[2] = -t[2]), (i[3] = t[3]), this.onChange(), this);
                }
                copy(t) {
                    var i;
                    return ((i = this._target), (i[0] = t[0]), (i[1] = t[1]), (i[2] = t[2]), (i[3] = t[3]), this.onChange(), this);
                }
                normalize(t = this._target) {
                    return (e(this._target, t), this.onChange(), this);
                }
                multiply(t, i) {
                    return (i ? r(this._target, t, i) : r(this._target, this._target, t), this.onChange(), this);
                }
                dot(t) {
                    var i;
                    return ((i = this._target), i[0] * t[0] + i[1] * t[1] + i[2] * t[2] + i[3] * t[3]);
                }
                fromMatrix3(t) {
                    return (
                        (function (t, i) {
                            let s,
                                h = i[0] + i[4] + i[8];
                            if (h > 0)
                                ((s = Math.sqrt(h + 1)),
                                    (t[3] = 0.5 * s),
                                    (s = 0.5 / s),
                                    (t[0] = (i[5] - i[7]) * s),
                                    (t[1] = (i[6] - i[2]) * s),
                                    (t[2] = (i[1] - i[3]) * s));
                            else {
                                let h = 0;
                                (i[4] > i[0] && (h = 1), i[8] > i[3 * h + h] && (h = 2));
                                let r = (h + 1) % 3,
                                    e = (h + 2) % 3;
                                ((s = Math.sqrt(i[3 * h + h] - i[3 * r + r] - i[3 * e + e] + 1)),
                                    (t[h] = 0.5 * s),
                                    (s = 0.5 / s),
                                    (t[3] = (i[3 * r + e] - i[3 * e + r]) * s),
                                    (t[r] = (i[3 * r + h] + i[3 * h + r]) * s),
                                    (t[e] = (i[3 * e + h] + i[3 * h + e]) * s));
                            }
                        })(this._target, t),
                        this.onChange(),
                        this
                    );
                }
                fromEuler(t, i) {
                    return (
                        (function (t, i, s = 'YXZ') {
                            let h = Math.sin(0.5 * i[0]),
                                r = Math.cos(0.5 * i[0]),
                                e = Math.sin(0.5 * i[1]),
                                n = Math.cos(0.5 * i[1]),
                                a = Math.sin(0.5 * i[2]),
                                o = Math.cos(0.5 * i[2]);
                            'XYZ' === s
                                ? ((t[0] = h * n * o + r * e * a), (t[1] = r * e * o - h * n * a), (t[2] = r * n * a + h * e * o), (t[3] = r * n * o - h * e * a))
                                : 'YXZ' === s
                                  ? ((t[0] = h * n * o + r * e * a), (t[1] = r * e * o - h * n * a), (t[2] = r * n * a - h * e * o), (t[3] = r * n * o + h * e * a))
                                  : 'ZXY' === s
                                    ? ((t[0] = h * n * o - r * e * a), (t[1] = r * e * o + h * n * a), (t[2] = r * n * a + h * e * o), (t[3] = r * n * o - h * e * a))
                                    : 'ZYX' === s
                                      ? ((t[0] = h * n * o - r * e * a), (t[1] = r * e * o + h * n * a), (t[2] = r * n * a - h * e * o), (t[3] = r * n * o + h * e * a))
                                      : 'YZX' === s
                                        ? ((t[0] = h * n * o + r * e * a), (t[1] = r * e * o + h * n * a), (t[2] = r * n * a - h * e * o), (t[3] = r * n * o - h * e * a))
                                        : 'XZY' === s &&
                                          ((t[0] = h * n * o - r * e * a),
                                          (t[1] = r * e * o - h * n * a),
                                          (t[2] = r * n * a + h * e * o),
                                          (t[3] = r * n * o + h * e * a));
                        })(this._target, t, t.order),
                        i || this.onChange(),
                        this
                    );
                }
                fromAxisAngle(t, i) {
                    var s, h;
                    let r;
                    return (
                        (s = this._target),
                        (r = Math.sin((h = 0.5 * i))),
                        (s[0] = r * t[0]),
                        (s[1] = r * t[1]),
                        (s[2] = r * t[2]),
                        (s[3] = Math.cos(h)),
                        this.onChange(),
                        this
                    );
                }
                slerp(t, i) {
                    var s, h;
                    let r, e, n, a, o, u, c, l, g, M, p, f, d;
                    return (
                        (s = this._target),
                        (h = this._target),
                        (u = h[0]),
                        (c = h[1]),
                        (l = h[2]),
                        (g = h[3]),
                        (M = t[0]),
                        (e = u * M + c * (p = t[1]) + l * (f = t[2]) + g * (d = t[3])) < 0 && ((e = -e), (M = -M), (p = -p), (f = -f), (d = -d)),
                        1 - e > 1e-6 ? ((n = Math.sin((r = Math.acos(e)))), (a = Math.sin((1 - i) * r) / n), (o = Math.sin(i * r) / n)) : ((a = 1 - i), (o = i)),
                        (s[0] = a * u + o * M),
                        (s[1] = a * c + o * p),
                        (s[2] = a * l + o * f),
                        (s[3] = a * g + o * d),
                        this.onChange(),
                        this
                    );
                }
                fromArray(t, i = 0) {
                    return ((this._target[0] = t[i]), (this._target[1] = t[i + 1]), (this._target[2] = t[i + 2]), (this._target[3] = t[i + 3]), this.onChange(), this);
                }
                toArray(t = [], i = 0) {
                    return ((t[i] = this[0]), (t[i + 1] = this[1]), (t[i + 2] = this[2]), (t[i + 3] = this[3]), t);
                }
            }
            var a = s(75608);
            let o = new a.$();
            class u extends Array {
                constructor(t = 0, i = t, s = t, h = 'YXZ') {
                    (super(t, i, s), (this.order = h), (this.onChange = () => {}), (this._target = this));
                    let r = ['0', '1', '2'];
                    return new Proxy(this, {
                        set(t, i) {
                            let s = Reflect.set(...arguments);
                            return (s && r.includes(i) && t.onChange(), s);
                        },
                    });
                }
                get x() {
                    return this[0];
                }
                get y() {
                    return this[1];
                }
                get z() {
                    return this[2];
                }
                set x(t) {
                    ((this._target[0] = t), this.onChange());
                }
                set y(t) {
                    ((this._target[1] = t), this.onChange());
                }
                set z(t) {
                    ((this._target[2] = t), this.onChange());
                }
                set(t, i = t, s = t) {
                    return t.length ? this.copy(t) : ((this._target[0] = t), (this._target[1] = i), (this._target[2] = s), this.onChange(), this);
                }
                copy(t) {
                    return ((this._target[0] = t[0]), (this._target[1] = t[1]), (this._target[2] = t[2]), this.onChange(), this);
                }
                reorder(t) {
                    return ((this._target.order = t), this.onChange(), this);
                }
                fromRotationMatrix(t, i = this.order) {
                    return (
                        (function (t, i, s = 'YXZ') {
                            'XYZ' === s
                                ? ((t[1] = Math.asin(Math.min(Math.max(i[8], -1), 1))),
                                  0.99999 > Math.abs(i[8])
                                      ? ((t[0] = Math.atan2(-i[9], i[10])), (t[2] = Math.atan2(-i[4], i[0])))
                                      : ((t[0] = Math.atan2(i[6], i[5])), (t[2] = 0)))
                                : 'YXZ' === s
                                  ? ((t[0] = Math.asin(-Math.min(Math.max(i[9], -1), 1))),
                                    0.99999 > Math.abs(i[9])
                                        ? ((t[1] = Math.atan2(i[8], i[10])), (t[2] = Math.atan2(i[1], i[5])))
                                        : ((t[1] = Math.atan2(-i[2], i[0])), (t[2] = 0)))
                                  : 'ZXY' === s
                                    ? ((t[0] = Math.asin(Math.min(Math.max(i[6], -1), 1))),
                                      0.99999 > Math.abs(i[6])
                                          ? ((t[1] = Math.atan2(-i[2], i[10])), (t[2] = Math.atan2(-i[4], i[5])))
                                          : ((t[1] = 0), (t[2] = Math.atan2(i[1], i[0]))))
                                    : 'ZYX' === s
                                      ? ((t[1] = Math.asin(-Math.min(Math.max(i[2], -1), 1))),
                                        0.99999 > Math.abs(i[2])
                                            ? ((t[0] = Math.atan2(i[6], i[10])), (t[2] = Math.atan2(i[1], i[0])))
                                            : ((t[0] = 0), (t[2] = Math.atan2(-i[4], i[5]))))
                                      : 'YZX' === s
                                        ? ((t[2] = Math.asin(Math.min(Math.max(i[1], -1), 1))),
                                          0.99999 > Math.abs(i[1])
                                              ? ((t[0] = Math.atan2(-i[9], i[5])), (t[1] = Math.atan2(-i[2], i[0])))
                                              : ((t[0] = 0), (t[1] = Math.atan2(i[8], i[10]))))
                                        : 'XZY' === s &&
                                          ((t[2] = Math.asin(-Math.min(Math.max(i[4], -1), 1))),
                                          0.99999 > Math.abs(i[4])
                                              ? ((t[0] = Math.atan2(i[6], i[5])), (t[1] = Math.atan2(i[8], i[0])))
                                              : ((t[0] = Math.atan2(-i[9], i[10])), (t[1] = 0)));
                        })(this._target, t, i),
                        this.onChange(),
                        this
                    );
                }
                fromQuaternion(t, i = this.order, s) {
                    return (o.fromQuaternion(t), this._target.fromRotationMatrix(o, i), s || this.onChange(), this);
                }
                fromArray(t, i = 0) {
                    return ((this._target[0] = t[i]), (this._target[1] = t[i + 1]), (this._target[2] = t[i + 2]), this);
                }
                toArray(t = [], i = 0) {
                    return ((t[i] = this[0]), (t[i + 1] = this[1]), (t[i + 2] = this[2]), t);
                }
            }
            class c {
                constructor() {
                    ((this.parent = null),
                        (this.children = []),
                        (this.visible = !0),
                        (this.matrix = new a.$()),
                        (this.worldMatrix = new a.$()),
                        (this.matrixAutoUpdate = !0),
                        (this.worldMatrixNeedsUpdate = !1),
                        (this.position = new h.e()),
                        (this.quaternion = new n()),
                        (this.scale = new h.e(1)),
                        (this.rotation = new u()),
                        (this.up = new h.e(0, 1, 0)),
                        (this.rotation._target.onChange = () => this.quaternion.fromEuler(this.rotation, !0)),
                        (this.quaternion._target.onChange = () => this.rotation.fromQuaternion(this.quaternion, void 0, !0)));
                }
                setParent(t, i = !0) {
                    (this.parent && t !== this.parent && this.parent.removeChild(this, !1), (this.parent = t), i && t && t.addChild(this, !1));
                }
                addChild(t, i = !0) {
                    (~this.children.indexOf(t) || this.children.push(t), i && t.setParent(this, !1));
                }
                removeChild(t, i = !0) {
                    (~this.children.indexOf(t) && this.children.splice(this.children.indexOf(t), 1), i && t.setParent(null, !1));
                }
                updateMatrixWorld(t) {
                    (this.matrixAutoUpdate && this.updateMatrix(),
                        (this.worldMatrixNeedsUpdate || t) &&
                            (null === this.parent ? this.worldMatrix.copy(this.matrix) : this.worldMatrix.multiply(this.parent.worldMatrix, this.matrix),
                            (this.worldMatrixNeedsUpdate = !1),
                            (t = !0)));
                    for (let i = 0, s = this.children.length; i < s; i++) this.children[i].updateMatrixWorld(t);
                }
                updateMatrix() {
                    (this.matrix.compose(this.quaternion, this.position, this.scale), (this.worldMatrixNeedsUpdate = !0));
                }
                traverse(t) {
                    if (!t(this)) for (let i = 0, s = this.children.length; i < s; i++) this.children[i].traverse(t);
                }
                decompose() {
                    (this.matrix.decompose(this.quaternion._target, this.position, this.scale), this.rotation.fromQuaternion(this.quaternion));
                }
                lookAt(t, i = !1) {
                    (i ? this.matrix.lookAt(this.position, t, this.up) : this.matrix.lookAt(t, this.position, this.up),
                        this.matrix.getRotation(this.quaternion._target),
                        this.rotation.fromQuaternion(this.quaternion));
                }
            }
        },
        27475: (t, i, s) => {
            'use strict';
            s.d(i, { e: () => r });
            var h = s(13371);
            class r extends Array {
                constructor(t = 0, i = t, s = t) {
                    return (super(t, i, s), this);
                }
                get x() {
                    return this[0];
                }
                get y() {
                    return this[1];
                }
                get z() {
                    return this[2];
                }
                set x(t) {
                    this[0] = t;
                }
                set y(t) {
                    this[1] = t;
                }
                set z(t) {
                    this[2] = t;
                }
                set(t, i = t, s = t) {
                    return t.length ? this.copy(t) : ((0, h.hZ)(this, t, i, s), this);
                }
                copy(t) {
                    return ((0, h.C)(this, t), this);
                }
                add(t, i) {
                    return (i ? (0, h.WQ)(this, t, i) : (0, h.WQ)(this, this, t), this);
                }
                sub(t, i) {
                    return (i ? (0, h.Re)(this, t, i) : (0, h.Re)(this, this, t), this);
                }
                multiply(t) {
                    return (t.length ? (0, h.lw)(this, this, t) : (0, h.hs)(this, this, t), this);
                }
                divide(t) {
                    return (t.length ? (0, h.Qr)(this, this, t) : (0, h.hs)(this, this, 1 / t), this);
                }
                inverse(t = this) {
                    return ((0, h.DI)(this, t), this);
                }
                len() {
                    return (0, h.Bw)(this);
                }
                distance(t) {
                    return t ? (0, h.Io)(this, t) : (0, h.Bw)(this);
                }
                squaredLen() {
                    return (0, h.m3)(this);
                }
                squaredDistance(t) {
                    return t ? (0, h.hG)(this, t) : (0, h.m3)(this);
                }
                negate(t = this) {
                    return ((0, h.ze)(this, t), this);
                }
                cross(t, i) {
                    return (i ? (0, h.$A)(this, t, i) : (0, h.$A)(this, this, t), this);
                }
                scale(t) {
                    return ((0, h.hs)(this, this, t), this);
                }
                normalize() {
                    return ((0, h.S8)(this, this), this);
                }
                dot(t) {
                    return (0, h.Om)(this, t);
                }
                equals(t) {
                    return (0, h.t2)(this, t);
                }
                applyMatrix3(t) {
                    return ((0, h.ei)(this, this, t), this);
                }
                applyMatrix4(t) {
                    return ((0, h.Z0)(this, this, t), this);
                }
                scaleRotateMatrix4(t) {
                    return ((0, h.Sc)(this, this, t), this);
                }
                applyQuaternion(t) {
                    return ((0, h.gL)(this, this, t), this);
                }
                angle(t) {
                    return (0, h.g7)(this, t);
                }
                lerp(t, i) {
                    return ((0, h.Cc)(this, this, t, i), this);
                }
                smoothLerp(t, i, s) {
                    return ((0, h.YO)(this, this, t, i, s), this);
                }
                clone() {
                    return new r(this[0], this[1], this[2]);
                }
                fromArray(t, i = 0) {
                    return ((this[0] = t[i]), (this[1] = t[i + 1]), (this[2] = t[i + 2]), this);
                }
                toArray(t = [], i = 0) {
                    return ((t[i] = this[0]), (t[i + 1] = this[1]), (t[i + 2] = this[2]), t);
                }
                transformDirection(t) {
                    let i = this[0],
                        s = this[1],
                        h = this[2];
                    return (
                        (this[0] = t[0] * i + t[4] * s + t[8] * h),
                        (this[1] = t[1] * i + t[5] * s + t[9] * h),
                        (this[2] = t[2] * i + t[6] * s + t[10] * h),
                        this.normalize()
                    );
                }
            }
        },
        35092: (t, i, s) => {
            'use strict';
            new (s(27475).e)();
        },
        40524: (t, i, s) => {
            'use strict';
            new (s(27475).e)();
        },
        52925: () => {},
        53285: (t, i, s) => {},
        60595: (t, i, s) => {
            'use strict';
            var h = s(26915);
            s(75608);
            h.d;
        },
        69629: (t) => {
            var i = Object.prototype.hasOwnProperty;
            function s(t) {
                return '[Throws: ' + (t ? t.message : '?') + ']';
            }
            function h(t) {
                var h = [];
                return (function t(r) {
                    if (null === r || 'object' != typeof r) return r;
                    if (-1 !== h.indexOf(r)) return '[Circular]';
                    if ((h.push(r), 'function' == typeof r.toJSON))
                        try {
                            var e = t(r.toJSON());
                            return (h.pop(), e);
                        } catch (t) {
                            return s(t);
                        }
                    if (Array.isArray(r)) {
                        var n = r.map(t);
                        return (h.pop(), n);
                    }
                    var a = Object.keys(r).reduce(function (h, e) {
                        return (
                            (h[e] = t(
                                (function (t, h) {
                                    if (i.call(t, h))
                                        try {
                                            return t[h];
                                        } catch (t) {
                                            return s(t);
                                        }
                                    return t[h];
                                })(r, e),
                            )),
                            h
                        );
                    }, {});
                    return (h.pop(), a);
                })(t);
            }
            ((t.exports = function (t, i, s) {
                return JSON.stringify(h(t), i, s);
            }),
                (t.exports.ensureProperties = h));
        },
        75608: (t, i, s) => {
            'use strict';
            s.d(i, { $: () => c });
            var h = s(13371);
            function r(t) {
                let i = t[0],
                    s = t[1],
                    h = t[2],
                    r = t[3],
                    e = t[4],
                    n = t[5],
                    a = t[6],
                    o = t[7],
                    u = t[8],
                    c = t[9],
                    l = t[10],
                    g = t[11],
                    M = t[12],
                    p = t[13],
                    f = t[14],
                    d = t[15];
                return (
                    (i * n - s * e) * (l * d - g * f) -
                    (i * a - h * e) * (c * d - g * p) +
                    (i * o - r * e) * (c * f - l * p) +
                    (s * a - h * n) * (u * d - g * M) -
                    (s * o - r * n) * (u * f - l * M) +
                    (h * o - r * a) * (u * p - c * M)
                );
            }
            function e(t, i, s) {
                let h = i[0],
                    r = i[1],
                    e = i[2],
                    n = i[3],
                    a = i[4],
                    o = i[5],
                    u = i[6],
                    c = i[7],
                    l = i[8],
                    g = i[9],
                    M = i[10],
                    p = i[11],
                    f = i[12],
                    d = i[13],
                    m = i[14],
                    x = i[15],
                    y = s[0],
                    _ = s[1],
                    C = s[2],
                    w = s[3];
                return (
                    (t[0] = y * h + _ * a + C * l + w * f),
                    (t[1] = y * r + _ * o + C * g + w * d),
                    (t[2] = y * e + _ * u + C * M + w * m),
                    (t[3] = y * n + _ * c + C * p + w * x),
                    (y = s[4]),
                    (_ = s[5]),
                    (C = s[6]),
                    (w = s[7]),
                    (t[4] = y * h + _ * a + C * l + w * f),
                    (t[5] = y * r + _ * o + C * g + w * d),
                    (t[6] = y * e + _ * u + C * M + w * m),
                    (t[7] = y * n + _ * c + C * p + w * x),
                    (y = s[8]),
                    (_ = s[9]),
                    (C = s[10]),
                    (w = s[11]),
                    (t[8] = y * h + _ * a + C * l + w * f),
                    (t[9] = y * r + _ * o + C * g + w * d),
                    (t[10] = y * e + _ * u + C * M + w * m),
                    (t[11] = y * n + _ * c + C * p + w * x),
                    (y = s[12]),
                    (_ = s[13]),
                    (C = s[14]),
                    (w = s[15]),
                    (t[12] = y * h + _ * a + C * l + w * f),
                    (t[13] = y * r + _ * o + C * g + w * d),
                    (t[14] = y * e + _ * u + C * M + w * m),
                    (t[15] = y * n + _ * c + C * p + w * x),
                    t
                );
            }
            function n(t, i) {
                let s = i[0],
                    h = i[1],
                    r = i[2],
                    e = i[4],
                    n = i[5],
                    a = i[6],
                    o = i[8],
                    u = i[9],
                    c = i[10];
                return ((t[0] = Math.hypot(s, h, r)), (t[1] = Math.hypot(e, n, a)), (t[2] = Math.hypot(o, u, c)), t);
            }
            let a = (function () {
                let t = [1, 1, 1];
                return function (i, s) {
                    n(t, s);
                    let h = 1 / t[0],
                        r = 1 / t[1],
                        e = 1 / t[2],
                        a = s[0] * h,
                        o = s[1] * r,
                        u = s[2] * e,
                        c = s[4] * h,
                        l = s[5] * r,
                        g = s[6] * e,
                        M = s[8] * h,
                        p = s[9] * r,
                        f = s[10] * e,
                        d = a + l + f,
                        m = 0;
                    return (
                        d > 0
                            ? ((m = 2 * Math.sqrt(d + 1)), (i[3] = 0.25 * m), (i[0] = (g - p) / m), (i[1] = (M - u) / m), (i[2] = (o - c) / m))
                            : a > l && a > f
                              ? ((m = 2 * Math.sqrt(1 + a - l - f)), (i[3] = (g - p) / m), (i[0] = 0.25 * m), (i[1] = (o + c) / m), (i[2] = (M + u) / m))
                              : l > f
                                ? ((m = 2 * Math.sqrt(1 + l - a - f)), (i[3] = (M - u) / m), (i[0] = (o + c) / m), (i[1] = 0.25 * m), (i[2] = (g + p) / m))
                                : ((m = 2 * Math.sqrt(1 + f - a - l)), (i[3] = (o - c) / m), (i[0] = (M + u) / m), (i[1] = (g + p) / m), (i[2] = 0.25 * m)),
                        i
                    );
                };
            })();
            function o(t, i, s) {
                return (
                    (t[0] = i[0] + s[0]),
                    (t[1] = i[1] + s[1]),
                    (t[2] = i[2] + s[2]),
                    (t[3] = i[3] + s[3]),
                    (t[4] = i[4] + s[4]),
                    (t[5] = i[5] + s[5]),
                    (t[6] = i[6] + s[6]),
                    (t[7] = i[7] + s[7]),
                    (t[8] = i[8] + s[8]),
                    (t[9] = i[9] + s[9]),
                    (t[10] = i[10] + s[10]),
                    (t[11] = i[11] + s[11]),
                    (t[12] = i[12] + s[12]),
                    (t[13] = i[13] + s[13]),
                    (t[14] = i[14] + s[14]),
                    (t[15] = i[15] + s[15]),
                    t
                );
            }
            function u(t, i, s) {
                return (
                    (t[0] = i[0] - s[0]),
                    (t[1] = i[1] - s[1]),
                    (t[2] = i[2] - s[2]),
                    (t[3] = i[3] - s[3]),
                    (t[4] = i[4] - s[4]),
                    (t[5] = i[5] - s[5]),
                    (t[6] = i[6] - s[6]),
                    (t[7] = i[7] - s[7]),
                    (t[8] = i[8] - s[8]),
                    (t[9] = i[9] - s[9]),
                    (t[10] = i[10] - s[10]),
                    (t[11] = i[11] - s[11]),
                    (t[12] = i[12] - s[12]),
                    (t[13] = i[13] - s[13]),
                    (t[14] = i[14] - s[14]),
                    (t[15] = i[15] - s[15]),
                    t
                );
            }
            class c extends Array {
                constructor(t = 1, i = 0, s = 0, h = 0, r = 0, e = 1, n = 0, a = 0, o = 0, u = 0, c = 1, l = 0, g = 0, M = 0, p = 0, f = 1) {
                    return (super(t, i, s, h, r, e, n, a, o, u, c, l, g, M, p, f), this);
                }
                get x() {
                    return this[12];
                }
                get y() {
                    return this[13];
                }
                get z() {
                    return this[14];
                }
                get w() {
                    return this[15];
                }
                set x(t) {
                    this[12] = t;
                }
                set y(t) {
                    this[13] = t;
                }
                set z(t) {
                    this[14] = t;
                }
                set w(t) {
                    this[15] = t;
                }
                set(t, i, s, h, r, e, n, a, o, u, c, l, g, M, p, f) {
                    return t.length
                        ? this.copy(t)
                        : ((this[0] = t),
                          (this[1] = i),
                          (this[2] = s),
                          (this[3] = h),
                          (this[4] = r),
                          (this[5] = e),
                          (this[6] = n),
                          (this[7] = a),
                          (this[8] = o),
                          (this[9] = u),
                          (this[10] = c),
                          (this[11] = l),
                          (this[12] = g),
                          (this[13] = M),
                          (this[14] = p),
                          (this[15] = f),
                          this);
                }
                translate(t, i = this) {
                    let s, h, r, e, n, a, o, u, c, l, g, M, p, f, d;
                    return (
                        (p = t[0]),
                        (f = t[1]),
                        (d = t[2]),
                        i === this
                            ? ((this[12] = i[0] * p + i[4] * f + i[8] * d + i[12]),
                              (this[13] = i[1] * p + i[5] * f + i[9] * d + i[13]),
                              (this[14] = i[2] * p + i[6] * f + i[10] * d + i[14]),
                              (this[15] = i[3] * p + i[7] * f + i[11] * d + i[15]))
                            : ((s = i[0]),
                              (h = i[1]),
                              (r = i[2]),
                              (e = i[3]),
                              (n = i[4]),
                              (a = i[5]),
                              (o = i[6]),
                              (u = i[7]),
                              (c = i[8]),
                              (l = i[9]),
                              (g = i[10]),
                              (M = i[11]),
                              (this[0] = s),
                              (this[1] = h),
                              (this[2] = r),
                              (this[3] = e),
                              (this[4] = n),
                              (this[5] = a),
                              (this[6] = o),
                              (this[7] = u),
                              (this[8] = c),
                              (this[9] = l),
                              (this[10] = g),
                              (this[11] = M),
                              (this[12] = s * p + n * f + c * d + i[12]),
                              (this[13] = h * p + a * f + l * d + i[13]),
                              (this[14] = r * p + o * f + g * d + i[14]),
                              (this[15] = e * p + u * f + M * d + i[15])),
                        this
                    );
                }
                rotate(t, i, s = this) {
                    let h, r, e, n, a, o, u, c, l, g, M, p, f, d, m, x, y, _, C, w, v, A, q, b, Z, Y, O, X;
                    return (
                        1e-6 > Math.abs((X = Math.hypot((Z = i[0]), (Y = i[1]), (O = i[2])))) ||
                            ((Z *= X = 1 / X),
                            (Y *= X),
                            (O *= X),
                            (h = Math.sin(t)),
                            (e = 1 - (r = Math.cos(t))),
                            (n = s[0]),
                            (a = s[1]),
                            (o = s[2]),
                            (u = s[3]),
                            (c = s[4]),
                            (l = s[5]),
                            (g = s[6]),
                            (M = s[7]),
                            (p = s[8]),
                            (f = s[9]),
                            (d = s[10]),
                            (m = s[11]),
                            (x = Z * Z * e + r),
                            (y = Y * Z * e + O * h),
                            (_ = O * Z * e - Y * h),
                            (C = Z * Y * e - O * h),
                            (w = Y * Y * e + r),
                            (v = O * Y * e + Z * h),
                            (A = Z * O * e + Y * h),
                            (q = Y * O * e - Z * h),
                            (b = O * O * e + r),
                            (this[0] = n * x + c * y + p * _),
                            (this[1] = a * x + l * y + f * _),
                            (this[2] = o * x + g * y + d * _),
                            (this[3] = u * x + M * y + m * _),
                            (this[4] = n * C + c * w + p * v),
                            (this[5] = a * C + l * w + f * v),
                            (this[6] = o * C + g * w + d * v),
                            (this[7] = u * C + M * w + m * v),
                            (this[8] = n * A + c * q + p * b),
                            (this[9] = a * A + l * q + f * b),
                            (this[10] = o * A + g * q + d * b),
                            (this[11] = u * A + M * q + m * b),
                            s !== this && ((this[12] = s[12]), (this[13] = s[13]), (this[14] = s[14]), (this[15] = s[15]))),
                        this
                    );
                }
                scale(t, i = this) {
                    var s;
                    let h, r, e;
                    return (
                        (h = (s = 'number' == typeof t ? [t, t, t] : t)[0]),
                        (r = s[1]),
                        (e = s[2]),
                        (this[0] = i[0] * h),
                        (this[1] = i[1] * h),
                        (this[2] = i[2] * h),
                        (this[3] = i[3] * h),
                        (this[4] = i[4] * r),
                        (this[5] = i[5] * r),
                        (this[6] = i[6] * r),
                        (this[7] = i[7] * r),
                        (this[8] = i[8] * e),
                        (this[9] = i[9] * e),
                        (this[10] = i[10] * e),
                        (this[11] = i[11] * e),
                        (this[12] = i[12]),
                        (this[13] = i[13]),
                        (this[14] = i[14]),
                        (this[15] = i[15]),
                        this
                    );
                }
                add(t, i) {
                    return (i ? o(this, t, i) : o(this, this, t), this);
                }
                sub(t, i) {
                    return (i ? u(this, t, i) : u(this, this, t), this);
                }
                multiply(t, i) {
                    return (
                        t.length
                            ? i
                                ? e(this, t, i)
                                : e(this, this, t)
                            : ((this[0] = this[0] * t),
                              (this[1] = this[1] * t),
                              (this[2] = this[2] * t),
                              (this[3] = this[3] * t),
                              (this[4] = this[4] * t),
                              (this[5] = this[5] * t),
                              (this[6] = this[6] * t),
                              (this[7] = this[7] * t),
                              (this[8] = this[8] * t),
                              (this[9] = this[9] * t),
                              (this[10] = this[10] * t),
                              (this[11] = this[11] * t),
                              (this[12] = this[12] * t),
                              (this[13] = this[13] * t),
                              (this[14] = this[14] * t),
                              (this[15] = this[15] * t)),
                        this
                    );
                }
                identity() {
                    return (
                        (this[0] = 1),
                        (this[1] = 0),
                        (this[2] = 0),
                        (this[3] = 0),
                        (this[4] = 0),
                        (this[5] = 1),
                        (this[6] = 0),
                        (this[7] = 0),
                        (this[8] = 0),
                        (this[9] = 0),
                        (this[10] = 1),
                        (this[11] = 0),
                        (this[12] = 0),
                        (this[13] = 0),
                        (this[14] = 0),
                        (this[15] = 1),
                        this
                    );
                }
                copy(t) {
                    return (
                        (this[0] = t[0]),
                        (this[1] = t[1]),
                        (this[2] = t[2]),
                        (this[3] = t[3]),
                        (this[4] = t[4]),
                        (this[5] = t[5]),
                        (this[6] = t[6]),
                        (this[7] = t[7]),
                        (this[8] = t[8]),
                        (this[9] = t[9]),
                        (this[10] = t[10]),
                        (this[11] = t[11]),
                        (this[12] = t[12]),
                        (this[13] = t[13]),
                        (this[14] = t[14]),
                        (this[15] = t[15]),
                        this
                    );
                }
                fromPerspective({ fov: t, aspect: i, near: s, far: h } = {}) {
                    let r, e;
                    return (
                        (r = 1 / Math.tan(t / 2)),
                        (e = 1 / (s - h)),
                        (this[0] = r / i),
                        (this[1] = 0),
                        (this[2] = 0),
                        (this[3] = 0),
                        (this[4] = 0),
                        (this[5] = r),
                        (this[6] = 0),
                        (this[7] = 0),
                        (this[8] = 0),
                        (this[9] = 0),
                        (this[10] = (h + s) * e),
                        (this[11] = -1),
                        (this[12] = 0),
                        (this[13] = 0),
                        (this[14] = 2 * h * s * e),
                        (this[15] = 0),
                        this
                    );
                }
                fromOrthogonal({ left: t, right: i, bottom: s, top: h, near: r, far: e }) {
                    let n, a, o;
                    return (
                        (n = 1 / (t - i)),
                        (a = 1 / (s - h)),
                        (o = 1 / (r - e)),
                        (this[0] = -2 * n),
                        (this[1] = 0),
                        (this[2] = 0),
                        (this[3] = 0),
                        (this[4] = 0),
                        (this[5] = -2 * a),
                        (this[6] = 0),
                        (this[7] = 0),
                        (this[8] = 0),
                        (this[9] = 0),
                        (this[10] = 2 * o),
                        (this[11] = 0),
                        (this[12] = (t + i) * n),
                        (this[13] = (h + s) * a),
                        (this[14] = (e + r) * o),
                        (this[15] = 1),
                        this
                    );
                }
                fromQuaternion(t) {
                    let i, s, h, r, e, n, a, o, u, c, l, g, M, p, f, d;
                    return (
                        (i = t[0]),
                        (s = t[1]),
                        (h = t[2]),
                        (r = t[3]),
                        (e = i + i),
                        (n = s + s),
                        (a = h + h),
                        (o = i * e),
                        (u = s * e),
                        (c = s * n),
                        (l = h * e),
                        (g = h * n),
                        (M = h * a),
                        (p = r * e),
                        (f = r * n),
                        (d = r * a),
                        (this[0] = 1 - c - M),
                        (this[1] = u + d),
                        (this[2] = l - f),
                        (this[3] = 0),
                        (this[4] = u - d),
                        (this[5] = 1 - o - M),
                        (this[6] = g + p),
                        (this[7] = 0),
                        (this[8] = l + f),
                        (this[9] = g - p),
                        (this[10] = 1 - o - c),
                        (this[11] = 0),
                        (this[12] = 0),
                        (this[13] = 0),
                        (this[14] = 0),
                        (this[15] = 1),
                        this
                    );
                }
                setPosition(t) {
                    return ((this.x = t[0]), (this.y = t[1]), (this.z = t[2]), this);
                }
                inverse(t = this) {
                    let i, s, h, r, e, n, a, o, u, c, l, g, M, p, f, d, m, x, y, _, C, w, v, A, q, b, Z, Y, O;
                    return (
                        (i = t[0]),
                        (s = t[1]),
                        (h = t[2]),
                        (r = t[3]),
                        (e = t[4]),
                        (n = t[5]),
                        (a = t[6]),
                        (o = t[7]),
                        (u = t[8]),
                        (c = t[9]),
                        (l = t[10]),
                        (g = t[11]),
                        (M = t[12]),
                        (p = t[13]),
                        (f = t[14]),
                        (d = t[15]),
                        (m = i * n - s * e),
                        (x = i * a - h * e),
                        (y = i * o - r * e),
                        (_ = s * a - h * n),
                        (C = s * o - r * n),
                        (w = h * o - r * a),
                        (v = u * p - c * M),
                        (A = u * f - l * M),
                        (q = u * d - g * M),
                        (b = c * f - l * p),
                        (Z = c * d - g * p),
                        (O = m * (Y = l * d - g * f) - x * Z + y * b + _ * q - C * A + w * v) &&
                            ((O = 1 / O),
                            (this[0] = (n * Y - a * Z + o * b) * O),
                            (this[1] = (h * Z - s * Y - r * b) * O),
                            (this[2] = (p * w - f * C + d * _) * O),
                            (this[3] = (l * C - c * w - g * _) * O),
                            (this[4] = (a * q - e * Y - o * A) * O),
                            (this[5] = (i * Y - h * q + r * A) * O),
                            (this[6] = (f * y - M * w - d * x) * O),
                            (this[7] = (u * w - l * y + g * x) * O),
                            (this[8] = (e * Z - n * q + o * v) * O),
                            (this[9] = (s * q - i * Z - r * v) * O),
                            (this[10] = (M * C - p * y + d * m) * O),
                            (this[11] = (c * y - u * C - g * m) * O),
                            (this[12] = (n * A - e * b - a * v) * O),
                            (this[13] = (i * b - s * A + h * v) * O),
                            (this[14] = (p * x - M * _ - f * m) * O),
                            (this[15] = (u * _ - c * x + l * m) * O)),
                        this
                    );
                }
                compose(t, i, s) {
                    return (
                        (function (t, i, s, h) {
                            let r = i[0],
                                e = i[1],
                                n = i[2],
                                a = i[3],
                                o = r + r,
                                u = e + e,
                                c = n + n,
                                l = r * o,
                                g = r * u,
                                M = r * c,
                                p = e * u,
                                f = e * c,
                                d = n * c,
                                m = a * o,
                                x = a * u,
                                y = a * c,
                                _ = h[0],
                                C = h[1],
                                w = h[2];
                            ((t[0] = (1 - (p + d)) * _),
                                (t[1] = (g + y) * _),
                                (t[2] = (M - x) * _),
                                (t[3] = 0),
                                (t[4] = (g - y) * C),
                                (t[5] = (1 - (l + d)) * C),
                                (t[6] = (f + m) * C),
                                (t[7] = 0),
                                (t[8] = (M + x) * w),
                                (t[9] = (f - m) * w),
                                (t[10] = (1 - (l + p)) * w),
                                (t[11] = 0),
                                (t[12] = s[0]),
                                (t[13] = s[1]),
                                (t[14] = s[2]),
                                (t[15] = 1));
                        })(this, t, i, s),
                        this
                    );
                }
                decompose(t, i, s) {
                    return (
                        (function (t, i, s, e) {
                            let n = (0, h.Bw)([t[0], t[1], t[2]]),
                                o = (0, h.Bw)([t[4], t[5], t[6]]),
                                u = (0, h.Bw)([t[8], t[9], t[10]]);
                            (0 > r(t) && (n = -n), (s[0] = t[12]), (s[1] = t[13]), (s[2] = t[14]));
                            let c = t.slice(),
                                l = 1 / n,
                                g = 1 / o,
                                M = 1 / u;
                            ((c[0] *= l),
                                (c[1] *= l),
                                (c[2] *= l),
                                (c[4] *= g),
                                (c[5] *= g),
                                (c[6] *= g),
                                (c[8] *= M),
                                (c[9] *= M),
                                (c[10] *= M),
                                a(i, c),
                                (e[0] = n),
                                (e[1] = o),
                                (e[2] = u));
                        })(this, t, i, s),
                        this
                    );
                }
                getRotation(t) {
                    return (a(t, this), this);
                }
                getTranslation(t) {
                    return ((t[0] = this[12]), (t[1] = this[13]), (t[2] = this[14]), this);
                }
                getScaling(t) {
                    return (n(t, this), this);
                }
                getMaxScaleOnAxis() {
                    let t, i, s, h, r, e, n, a, o;
                    return (
                        (t = this[0]),
                        (i = this[1]),
                        (s = this[2]),
                        (h = this[4]),
                        (r = this[5]),
                        (e = this[6]),
                        (n = this[8]),
                        Math.sqrt(Math.max(t * t + i * i + s * s, h * h + r * r + e * e, n * n + (a = this[9]) * a + (o = this[10]) * o))
                    );
                }
                lookAt(t, i, s) {
                    let h, r, e, n, a, o, u, c, l, g, M, p, f;
                    return (
                        (h = t[0]),
                        (r = t[1]),
                        (e = t[2]),
                        (n = s[0]),
                        (a = s[1]),
                        (o = s[2]),
                        0 == (g = (u = h - i[0]) * u + (c = r - i[1]) * c + (l = e - i[2]) * l) ? (l = 1) : ((u *= g = 1 / Math.sqrt(g)), (c *= g), (l *= g)),
                        0 == (g = (M = a * l - o * c) * M + (p = o * u - n * l) * p + (f = n * c - a * u) * f) &&
                            (o ? (n += 1e-6) : a ? (o += 1e-6) : (a += 1e-6), (g = (M = a * l - o * c) * M + (p = o * u - n * l) * p + (f = n * c - a * u) * f)),
                        (M *= g = 1 / Math.sqrt(g)),
                        (p *= g),
                        (f *= g),
                        (this[0] = M),
                        (this[1] = p),
                        (this[2] = f),
                        (this[3] = 0),
                        (this[4] = c * f - l * p),
                        (this[5] = l * M - u * f),
                        (this[6] = u * p - c * M),
                        (this[7] = 0),
                        (this[8] = u),
                        (this[9] = c),
                        (this[10] = l),
                        (this[11] = 0),
                        (this[12] = h),
                        (this[13] = r),
                        (this[14] = e),
                        (this[15] = 1),
                        this
                    );
                }
                determinant() {
                    return r(this);
                }
                fromArray(t, i = 0) {
                    return (
                        (this[0] = t[i]),
                        (this[1] = t[i + 1]),
                        (this[2] = t[i + 2]),
                        (this[3] = t[i + 3]),
                        (this[4] = t[i + 4]),
                        (this[5] = t[i + 5]),
                        (this[6] = t[i + 6]),
                        (this[7] = t[i + 7]),
                        (this[8] = t[i + 8]),
                        (this[9] = t[i + 9]),
                        (this[10] = t[i + 10]),
                        (this[11] = t[i + 11]),
                        (this[12] = t[i + 12]),
                        (this[13] = t[i + 13]),
                        (this[14] = t[i + 14]),
                        (this[15] = t[i + 15]),
                        this
                    );
                }
                toArray(t = [], i = 0) {
                    return (
                        (t[i] = this[0]),
                        (t[i + 1] = this[1]),
                        (t[i + 2] = this[2]),
                        (t[i + 3] = this[3]),
                        (t[i + 4] = this[4]),
                        (t[i + 5] = this[5]),
                        (t[i + 6] = this[6]),
                        (t[i + 7] = this[7]),
                        (t[i + 8] = this[8]),
                        (t[i + 9] = this[9]),
                        (t[i + 10] = this[10]),
                        (t[i + 11] = this[11]),
                        (t[i + 12] = this[12]),
                        (t[i + 13] = this[13]),
                        (t[i + 14] = this[14]),
                        (t[i + 15] = this[15]),
                        t
                    );
                }
            }
        },
        94540: () => {
            'use strict';
            new Uint8Array(4);
        },
        95958: (t, i, s) => {
            'use strict';
            s.d(i, { J9: () => a, NU: () => e, R8: () => c, U_: () => r, VT: () => n, Vj: () => l, n4: () => u, uU: () => h, z9: () => o });
            var h = 'http.method',
                r = 'http.url',
                e = 'http.url.query',
                n = 'http.request.headers',
                a = 'http.response.headers',
                o = 'http.status_code',
                u = 'http.response.duration',
                c = 'exception.message',
                l = 'exception.code';
        },
        98331: (t, i, s) => {
            'use strict';
            function h({ component: t, status: i, method: s, path: h, host: r }) {
                let e = r ? `${r} ` : '';
                return `[${t}] Request ${i} ${s} ${e}${h}`;
            }
            s.d(i, { n: () => h });
        },
    },
]);

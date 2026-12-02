(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7125, 9202],
    {
        3685: (e, t, r) => {
            'use strict';
            r.d(t, { Q: () => i });
            var n = r(53548);
            let i = (e, t) => ({
                topColorStyle: (0, n.useMemo)(() => {
                    if (void 0 === t) return;
                    let r = t - 17;
                    return { '--average-color-background': e, transform: 'translateY('.concat(t >= 17 ? 0 : r, 'px)'), opacity: 1 };
                }, [t, e]),
                headerStyle: (0, n.useMemo)(() => ({ '--average-color-background': e }), [e]),
            });
        },
        7628: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => f });
            var n = r(88800),
                i = r(74648),
                a = r(58390),
                s = r(17392),
                l = r(29993),
                o = r(96817),
                u = r(29504),
                c = r(99890),
                m = r(4086),
                d = r(41928);
            let f = (e) => {
                let { size: t = 'm', variant: r = 'default', color: f = 'primary', withRipple: p = !0, buttonText: v, isBlock: h, key: _, className: y } = e,
                    g = (0, a.useRouter)(),
                    x = (0, d.N)().get(m.QG),
                    b = (0, l.c)(() => {
                        x.authorizationUrl && ((0, c.uV)({ stage: 'attempt-start', trigger: 'user' }), g.push(x.authorizationUrl));
                    });
                return (0, n.jsx)(
                    o.$,
                    {
                        onClick: b,
                        className: y,
                        isBlock: h,
                        color: f,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: p,
                        'data-test-id': s.S7.UNAUTHORIZED_BUTTON,
                        children: v || (0, n.jsx)(u.HL, { variant: 'div', size: 'l', lineClamp: 1, children: (0, n.jsx)(i.A, { id: 'authorization.enter-button' }) }),
                    },
                    _,
                );
            };
        },
        13012: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => i });
            var n = r(19049);
            function i(e, t) {
                var r;
                return (0, n.Y)(e, null != (r = null == t ? void 0 : t.maxLength) ? r : 48, !!(null == t ? void 0 : t.truncateByLastSpace));
            }
        },
        16472: (e) => {
            e.exports = {
                root: 'PageHeaderShimmer_root__kqSwa',
                cover: 'PageHeaderShimmer_cover__ay2cr',
                content: 'PageHeaderShimmer_content__SdBKK',
                info: 'PageHeaderShimmer_info__cZkS2',
                entityName: 'PageHeaderShimmer_entityName__tlWnA',
                title: 'PageHeaderShimmer_title__xKG4e',
                meta: 'PageHeaderShimmer_meta__YWx0m',
                controls: 'PageHeaderShimmer_controls__gPErM',
                desktopPlayButton: 'PageHeaderShimmer_desktopPlayButton__R7EmH',
                button: 'PageHeaderShimmer_button__13qrG',
            };
        },
        19998: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => E });
            var n = r(88800),
                i = r(65724),
                a = r(84961),
                s = r(53548),
                l = r(74648),
                o = r(17392),
                u = r(29993),
                c = r(96817),
                m = r(29504),
                d = r(4086),
                f = r(41928),
                p = r(46422),
                v = r(4370),
                h = r(78940),
                _ = r(85587),
                y = r(15253),
                g = r(91292),
                x = r(28806),
                b = r.n(x);
            let N = {
                    [_.n.ALBUM]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [_.n.PODCAST]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [_.n.ARTIST]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [_.n.TRACK]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [_.n.AUDIOBOOK]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [_.n.CLIP]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                E = (0, a.PA)((e) => {
                    var t;
                    let { modalState: r, data: a, onClose: x, className: E } = e,
                        A = null != a ? a : null == r ? void 0 : r.modalData,
                        I = (0, p.W)(),
                        T = (0, h.Z)(v.Z.main.href),
                        j = (0, f.N)().get(d.U2),
                        S = (0, u.c)(() => {
                            if (x) return x();
                            (I.canBack && I.back(), T());
                        }),
                        O = (null == A || null == (t = A.details) ? void 0 : t.url) && A.details.text,
                        L = (0, u.c)(() => {
                            var e;
                            null == r || r.setConfirmUnsafeDisclaimer(!0);
                            let t = j.get(y.c.ExEx),
                                n = new Date(),
                                i = n.setMinutes(n.getMinutes() + 15),
                                a =
                                    null != (e = null == r ? void 0 : r.entityKey)
                                        ? e
                                        : ''.concat(null == r ? void 0 : r.entityType, '_').concat(null == r ? void 0 : r.entityId);
                            (t ? j.set(y.c.ExEx, [...t, a], { expires: new Date(i) }) : j.set(y.c.ExEx, [a], { expires: new Date(i) }),
                                null == x || x(),
                                (null == r ? void 0 : r.onDisclaimerConfirmHandler) && r.onDisclaimerConfirmHandler());
                        }),
                        P = (0, u.c)(() => {
                            ((null == r ? void 0 : r.shouldHistoryBack) ? (null == x || x(), I.canBack && I.back(), T()) : null == x || x(),
                                (null == r ? void 0 : r.onDisclaimerRejectHandler) && r.onDisclaimerRejectHandler());
                        });
                    (0, s.useEffect)(
                        () => () => {
                            null == r || r.reset();
                        },
                        [r],
                    );
                    let D = (0, s.useMemo)(() => {
                            if (A) {
                                var e, t;
                                return (0, n.jsxs)(n.Fragment, {
                                    children: [
                                        (0, n.jsx)(m.DZ, {
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, i.$)(b().title, b().text),
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: A.title,
                                        }),
                                        (0, n.jsx)(m.HL, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: b().text,
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: A.description,
                                        }),
                                        O &&
                                            (0, n.jsx)(g.N, {
                                                href: null == (e = A.details) ? void 0 : e.url,
                                                className: b().link,
                                                children: (0, n.jsx)(m.HL, {
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'normal',
                                                    children: null == (t = A.details) ? void 0 : t.text,
                                                }),
                                            }),
                                    ],
                                });
                            }
                            return null;
                        }, [A, O]),
                        C = (0, s.useMemo)(
                            () =>
                                (null == r ? void 0 : r.type) === _.Z.UNSAFE
                                    ? (0, n.jsxs)('div', {
                                          className: b().buttons,
                                          children: [
                                              (0, n.jsx)(c.$, {
                                                  color: 'primary',
                                                  onClick: P,
                                                  size: 'l',
                                                  radius: 'xxxl',
                                                  className: b().button,
                                                  'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                                  children: (0, n.jsx)(l.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                              }),
                                              (0, n.jsx)(c.$, {
                                                  color: 'secondary',
                                                  onClick: L,
                                                  size: 'l',
                                                  radius: 'xxxl',
                                                  className: b().button,
                                                  'data-test-id': o.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                                  children: r.entityType && N[r.entityType],
                                              }),
                                          ],
                                      })
                                    : (0, n.jsx)('div', {
                                          className: b().buttons,
                                          children: (0, n.jsx)(c.$, {
                                              color: 'primary',
                                              onClick: S,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: b().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, n.jsx)(l.A, { id: 'interface-actions.confirm' }),
                                          }),
                                      }),
                            [L, null == r ? void 0 : r.entityType, null == r ? void 0 : r.type, S, P],
                        );
                    return (0, n.jsx)('div', {
                        className: (0, i.$)(b().root, E),
                        'data-test-id': o.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, n.jsxs)('div', { className: b().container, children: [D, C] }),
                    });
                });
        },
        20775: (e, t, r) => {
            'use strict';
            r.d(t, { x: () => i });
            var n = r(62837);
            let i = (e, t) => !e && !!(t && (0, n.Ve)(t, n.Yw.MODAL));
        },
        21438: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => i });
            let n = /^(0|[1-9]\d*)$/;
            function i(e) {
                return void 0 !== e && !(e.length > 40) && n.test(e);
            }
        },
        27794: (e, t, r) => {
            'use strict';
            r.d(t, { S: () => g });
            var n,
                i,
                a = r(88092),
                s = r(68436);
            function l(e, t) {
                var r = t && t.cache ? t.cache : d,
                    n = t && t.serializer ? t.serializer : c;
                return (
                    t && t.strategy
                        ? t.strategy
                        : function (e, t) {
                              var r,
                                  n,
                                  i = 1 === e.length ? o : u;
                              return ((r = t.cache.create()), (n = t.serializer), i.bind(this, e, r, n));
                          }
                )(e, { cache: r, serializer: n });
            }
            function o(e, t, r, n) {
                var i = null == n || 'number' == typeof n || 'boolean' == typeof n ? n : r(n),
                    a = t.get(i);
                return (void 0 === a && ((a = e.call(this, n)), t.set(i, a)), a);
            }
            function u(e, t, r) {
                var n = Array.prototype.slice.call(arguments, 3),
                    i = r(n),
                    a = t.get(i);
                return (void 0 === a && ((a = e.apply(this, n)), t.set(i, a)), a);
            }
            var c = function () {
                return JSON.stringify(arguments);
            };
            function m() {
                this.cache = Object.create(null);
            }
            ((m.prototype.get = function (e) {
                return this.cache[e];
            }),
                (m.prototype.set = function (e, t) {
                    this.cache[e] = t;
                }));
            var d = {
                    create: function () {
                        return new m();
                    },
                },
                f = {
                    variadic: function (e, t) {
                        var r, n;
                        return ((r = t.cache.create()), (n = t.serializer), u.bind(this, e, r, n));
                    },
                    monadic: function (e, t) {
                        var r, n;
                        return ((r = t.cache.create()), (n = t.serializer), o.bind(this, e, r, n));
                    },
                };
            !(function (e) {
                ((e.MISSING_VALUE = 'MISSING_VALUE'), (e.INVALID_VALUE = 'INVALID_VALUE'), (e.MISSING_INTL_API = 'MISSING_INTL_API'));
            })(n || (n = {}));
            var p = (function (e) {
                    function t(t, r, n) {
                        var i = e.call(this, t) || this;
                        return ((i.code = r), (i.originalMessage = n), i);
                    }
                    return (
                        (0, a.__extends)(t, e),
                        (t.prototype.toString = function () {
                            return '[formatjs Error: '.concat(this.code, '] ').concat(this.message);
                        }),
                        t
                    );
                })(Error),
                v = (function (e) {
                    function t(t, r, i, a) {
                        return (
                            e.call(
                                this,
                                'Invalid values for "'.concat(t, '": "').concat(r, '". Options are "').concat(Object.keys(i).join('", "'), '"'),
                                n.INVALID_VALUE,
                                a,
                            ) || this
                        );
                    }
                    return ((0, a.__extends)(t, e), t);
                })(p),
                h = (function (e) {
                    function t(t, r, i) {
                        return e.call(this, 'Value for "'.concat(t, '" must be of type ').concat(r), n.INVALID_VALUE, i) || this;
                    }
                    return ((0, a.__extends)(t, e), t);
                })(p),
                _ = (function (e) {
                    function t(t, r) {
                        return (
                            e.call(this, 'The intl string context variable "'.concat(t, '" was not provided to the string "').concat(r, '"'), n.MISSING_VALUE, r) || this
                        );
                    }
                    return ((0, a.__extends)(t, e), t);
                })(p);
            function y(e) {
                return {
                    create: function () {
                        return {
                            get: function (t) {
                                return e[t];
                            },
                            set: function (t, r) {
                                e[t] = r;
                            },
                        };
                    },
                };
            }
            !(function (e) {
                ((e[(e.literal = 0)] = 'literal'), (e[(e.object = 1)] = 'object'));
            })(i || (i = {}));
            var g = (function () {
                function e(t, r, o, u) {
                    var c,
                        m,
                        d = this;
                    if (
                        (void 0 === r && (r = e.defaultLocale),
                        (this.formatterCache = { number: {}, dateTime: {}, pluralRules: {} }),
                        (this.format = function (e) {
                            var t = d.formatToParts(e);
                            if (1 === t.length) return t[0].value;
                            var r = t.reduce(function (e, t) {
                                return (e.length && t.type === i.literal && 'string' == typeof e[e.length - 1] ? (e[e.length - 1] += t.value) : e.push(t.value), e);
                            }, []);
                            return r.length <= 1 ? r[0] || '' : r;
                        }),
                        (this.formatToParts = function (e) {
                            return (function e(t, r, a, l, o, u, c) {
                                if (1 === t.length && (0, s.isLiteralElement)(t[0])) return [{ type: i.literal, value: t[0].value }];
                                for (var m = [], d = 0; d < t.length; d++) {
                                    var f = t[d];
                                    if ((0, s.isLiteralElement)(f)) {
                                        m.push({ type: i.literal, value: f.value });
                                        continue;
                                    }
                                    if ((0, s.isPoundElement)(f)) {
                                        'number' == typeof u && m.push({ type: i.literal, value: a.getNumberFormat(r).format(u) });
                                        continue;
                                    }
                                    var y = f.value;
                                    if (!(o && y in o)) throw new _(y, c);
                                    var g = o[y];
                                    if ((0, s.isArgumentElement)(f)) {
                                        ((g && 'string' != typeof g && 'number' != typeof g) || (g = 'string' == typeof g || 'number' == typeof g ? String(g) : ''),
                                            m.push({ type: 'string' == typeof g ? i.literal : i.object, value: g }));
                                        continue;
                                    }
                                    if ((0, s.isDateElement)(f)) {
                                        var x = 'string' == typeof f.style ? l.date[f.style] : (0, s.isDateTimeSkeleton)(f.style) ? f.style.parsedOptions : void 0;
                                        m.push({ type: i.literal, value: a.getDateTimeFormat(r, x).format(g) });
                                        continue;
                                    }
                                    if ((0, s.isTimeElement)(f)) {
                                        var x = 'string' == typeof f.style ? l.time[f.style] : (0, s.isDateTimeSkeleton)(f.style) ? f.style.parsedOptions : l.time.medium;
                                        m.push({ type: i.literal, value: a.getDateTimeFormat(r, x).format(g) });
                                        continue;
                                    }
                                    if ((0, s.isNumberElement)(f)) {
                                        var x = 'string' == typeof f.style ? l.number[f.style] : (0, s.isNumberSkeleton)(f.style) ? f.style.parsedOptions : void 0;
                                        (x && x.scale && (g *= x.scale || 1), m.push({ type: i.literal, value: a.getNumberFormat(r, x).format(g) }));
                                        continue;
                                    }
                                    if ((0, s.isTagElement)(f)) {
                                        var b = f.children,
                                            N = f.value,
                                            E = o[N];
                                        if ('function' != typeof E) throw new h(N, 'function', c);
                                        var A = E(
                                            e(b, r, a, l, o, u).map(function (e) {
                                                return e.value;
                                            }),
                                        );
                                        (Array.isArray(A) || (A = [A]),
                                            m.push.apply(
                                                m,
                                                A.map(function (e) {
                                                    return { type: 'string' == typeof e ? i.literal : i.object, value: e };
                                                }),
                                            ));
                                    }
                                    if ((0, s.isSelectElement)(f)) {
                                        var I = f.options[g] || f.options.other;
                                        if (!I) throw new v(f.value, g, Object.keys(f.options), c);
                                        m.push.apply(m, e(I.value, r, a, l, o));
                                        continue;
                                    }
                                    if ((0, s.isPluralElement)(f)) {
                                        var I = f.options['='.concat(g)];
                                        if (!I) {
                                            if (!Intl.PluralRules)
                                                throw new p(
                                                    'Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',
                                                    n.MISSING_INTL_API,
                                                    c,
                                                );
                                            var T = a.getPluralRules(r, { type: f.pluralType }).select(g - (f.offset || 0));
                                            I = f.options[T] || f.options.other;
                                        }
                                        if (!I) throw new v(f.value, g, Object.keys(f.options), c);
                                        m.push.apply(m, e(I.value, r, a, l, o, g - (f.offset || 0)));
                                        continue;
                                    }
                                }
                                return m.length < 2
                                    ? m
                                    : m.reduce(function (e, t) {
                                          var r = e[e.length - 1];
                                          return (r && r.type === i.literal && t.type === i.literal ? (r.value += t.value) : e.push(t), e);
                                      }, []);
                            })(d.ast, d.locales, d.formatters, d.formats, e, void 0, d.message);
                        }),
                        (this.resolvedOptions = function () {
                            var e;
                            return { locale: (null == (e = d.resolvedLocale) ? void 0 : e.toString()) || Intl.NumberFormat.supportedLocalesOf(d.locales)[0] };
                        }),
                        (this.getAst = function () {
                            return d.ast;
                        }),
                        (this.locales = r),
                        (this.resolvedLocale = e.resolveLocale(r)),
                        'string' == typeof t)
                    ) {
                        if (((this.message = t), !e.__parse)) throw TypeError('IntlMessageFormat.__parse must be set to process `message` of type `string`');
                        var g = u || {},
                            x = (g.formatters, (0, a.__rest)(g, ['formatters']));
                        this.ast = e.__parse(t, (0, a.__assign)((0, a.__assign)({}, x), { locale: this.resolvedLocale }));
                    } else this.ast = t;
                    if (!Array.isArray(this.ast)) throw TypeError('A message must be provided as a String or AST.');
                    ((this.formats =
                        ((c = e.formats),
                        o
                            ? Object.keys(c).reduce(
                                  function (e, t) {
                                      var r, n;
                                      return (
                                          (e[t] =
                                              ((r = c[t]),
                                              (n = o[t])
                                                  ? (0, a.__assign)(
                                                        (0, a.__assign)((0, a.__assign)({}, r || {}), n || {}),
                                                        Object.keys(r).reduce(function (e, t) {
                                                            return ((e[t] = (0, a.__assign)((0, a.__assign)({}, r[t]), n[t] || {})), e);
                                                        }, {}),
                                                    )
                                                  : r)),
                                          e
                                      );
                                  },
                                  (0, a.__assign)({}, c),
                              )
                            : c)),
                        (this.formatters =
                            (u && u.formatters) ||
                            (void 0 === (m = this.formatterCache) && (m = { number: {}, dateTime: {}, pluralRules: {} }),
                            {
                                getNumberFormat: l(
                                    function () {
                                        for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                        return new ((e = Intl.NumberFormat).bind.apply(e, (0, a.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: y(m.number), strategy: f.variadic },
                                ),
                                getDateTimeFormat: l(
                                    function () {
                                        for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                        return new ((e = Intl.DateTimeFormat).bind.apply(e, (0, a.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: y(m.dateTime), strategy: f.variadic },
                                ),
                                getPluralRules: l(
                                    function () {
                                        for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                        return new ((e = Intl.PluralRules).bind.apply(e, (0, a.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: y(m.pluralRules), strategy: f.variadic },
                                ),
                            })));
                }
                return (
                    Object.defineProperty(e, 'defaultLocale', {
                        get: function () {
                            return (e.memoizedDefaultLocale || (e.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale), e.memoizedDefaultLocale);
                        },
                        enumerable: !1,
                        configurable: !0,
                    }),
                    (e.memoizedDefaultLocale = null),
                    (e.resolveLocale = function (e) {
                        if (void 0 !== Intl.Locale) {
                            var t = Intl.NumberFormat.supportedLocalesOf(e);
                            return new Intl.Locale(t.length > 0 ? t[0] : 'string' == typeof e ? e : e[0]);
                        }
                    }),
                    (e.__parse = s.parse),
                    (e.formats = {
                        number: { integer: { maximumFractionDigits: 0 }, currency: { style: 'currency' }, percent: { style: 'percent' } },
                        date: {
                            short: { month: 'numeric', day: 'numeric', year: '2-digit' },
                            medium: { month: 'short', day: 'numeric', year: 'numeric' },
                            long: { month: 'long', day: 'numeric', year: 'numeric' },
                            full: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
                        },
                        time: {
                            short: { hour: 'numeric', minute: 'numeric' },
                            medium: { hour: 'numeric', minute: 'numeric', second: 'numeric' },
                            long: { hour: 'numeric', minute: 'numeric', second: 'numeric', timeZoneName: 'short' },
                            full: { hour: 'numeric', minute: 'numeric', second: 'numeric', timeZoneName: 'short' },
                        },
                    }),
                    e
                );
            })();
        },
        28806: (e) => {
            e.exports = {
                root: 'Disclaimer_root__ciLA2',
                container: 'Disclaimer_container__cB_wK',
                title: 'Disclaimer_title__I5hOj',
                text: 'Disclaimer_text__2Yo3R',
                link: 'Disclaimer_link__4UMOz',
                buttons: 'Disclaimer_buttons__mpL9o',
                button: 'Disclaimer_button__qIuMB',
                shimmer: 'Disclaimer_shimmer__Bg0HE',
            };
        },
        29201: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => i });
            var n = r(35396);
            let i = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, n.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        31532: (e, t, r) => {
            'use strict';
            r.d(t, { c: () => n });
            let n = (e) => {
                var t;
                if (null == e ? void 0 : e.isForeignAgent) return null == (t = e.resolvedForeignAgentData) ? void 0 : t.title;
            };
        },
        35396: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { C: () => a }),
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
                        ((e.EXCLAMATION_ICON = 'exclamationIcon'), (e.SUBSTITUTED_ICON = 'substitutedIcon')));
                    // for PulseSync: END substituted-track enum extension
                })(n || (n = {})));
            let i = new Set(Object.values(n)),
                a = (e) => 'string' == typeof e && i.has(e);
        },
        36232: (e) => {
            e.exports = {
                root_hoverable: 'PageHeaderCover_root_hoverable__WF_BH',
                coverImage: 'PageHeaderCover_coverImage__i0wBv',
                coverImage_hoverable: 'PageHeaderCover_coverImage_hoverable__9XZK7',
                coverButton: 'PageHeaderCover_coverButton__3zeub',
                coverButton_hoverable: 'PageHeaderCover_coverButton_hoverable__hS1Gq',
                plusBadge: 'PageHeaderCover_plusBadge__O09t4',
            };
        },
        45700: (e, t) => {
            'use strict';
            var r, n;
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                (t.createNumberElement =
                    t.createLiteralElement =
                    t.isDateTimeSkeleton =
                    t.isNumberSkeleton =
                    t.isTagElement =
                    t.isPoundElement =
                    t.isPluralElement =
                    t.isSelectElement =
                    t.isTimeElement =
                    t.isDateElement =
                    t.isNumberElement =
                    t.isArgumentElement =
                    t.isLiteralElement =
                    t.SKELETON_TYPE =
                    t.TYPE =
                        void 0),
                (function (e) {
                    ((e[(e.literal = 0)] = 'literal'),
                        (e[(e.argument = 1)] = 'argument'),
                        (e[(e.number = 2)] = 'number'),
                        (e[(e.date = 3)] = 'date'),
                        (e[(e.time = 4)] = 'time'),
                        (e[(e.select = 5)] = 'select'),
                        (e[(e.plural = 6)] = 'plural'),
                        (e[(e.pound = 7)] = 'pound'),
                        (e[(e.tag = 8)] = 'tag'));
                })(r || (t.TYPE = r = {})),
                (function (e) {
                    ((e[(e.number = 0)] = 'number'), (e[(e.dateTime = 1)] = 'dateTime'));
                })(n || (t.SKELETON_TYPE = n = {})),
                (t.isLiteralElement = function (e) {
                    return e.type === r.literal;
                }),
                (t.isArgumentElement = function (e) {
                    return e.type === r.argument;
                }),
                (t.isNumberElement = function (e) {
                    return e.type === r.number;
                }),
                (t.isDateElement = function (e) {
                    return e.type === r.date;
                }),
                (t.isTimeElement = function (e) {
                    return e.type === r.time;
                }),
                (t.isSelectElement = function (e) {
                    return e.type === r.select;
                }),
                (t.isPluralElement = function (e) {
                    return e.type === r.plural;
                }),
                (t.isPoundElement = function (e) {
                    return e.type === r.pound;
                }),
                (t.isTagElement = function (e) {
                    return e.type === r.tag;
                }),
                (t.isNumberSkeleton = function (e) {
                    return !!(e && 'object' == typeof e && e.type === n.number);
                }),
                (t.isDateTimeSkeleton = function (e) {
                    return !!(e && 'object' == typeof e && e.type === n.dateTime);
                }),
                (t.createLiteralElement = function (e) {
                    return { type: r.literal, value: e };
                }),
                (t.createNumberElement = function (e, t) {
                    return { type: r.number, value: e, style: t };
                }));
        },
        50327: (e, t, r) => {
            'use strict';
            r.d(t, { y: () => s });
            var n = r(35412),
                i = r(8655),
                a = r(69704);
            let s = (e) => {
                let { theme: t } = (0, a.W)();
                if (e) {
                    let { r, g: a, b: s } = (0, n.E2)(e),
                        l = t === i.S.Light ? 0.15 : 0.7;
                    return 'rgba('.concat(r, ', ').concat(a, ', ').concat(s, ', ').concat(l, ')');
                }
            };
        },
        60902: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => d });
            var n = r(88800),
                i = r(65724),
                a = r(17392),
                s = r(96817),
                l = r(52300),
                o = r(7555),
                u = r(81877),
                c = r(36232),
                m = r.n(c);
            let d = (e) => {
                let { coverVariant: t, coverUri: r, isAvailable: c, className: d, withPlusBadge: f, onClick: p, 'aria-label': v, customCover: h, buttonClassName: _ } = e;
                return (0, n.jsxs)(o.t, {
                    radius: 'round' === t ? 'round' : 'm',
                    className: (0, i.$)(m().root, d, { [m().root_hoverable]: !!p }),
                    children: [
                        (0, n.jsx)(s.$, {
                            className: (0, i.$)(m().coverButton, _),
                            onClick: p,
                            'aria-label': v,
                            tabIndex: p ? 0 : -1,
                            disabled: !p,
                            'data-test-id': a.S7.ENTITY_COVER_BUTTON,
                            children: h || (0, n.jsx)(u.B, { fit: 'cover', src: r, size: 300, className: m().coverImage, withAvatarReplace: !0, isAvailable: c }),
                        }),
                        f && (0, n.jsx)(l.I, { variant: 'plusBadge', className: m().plusBadge }),
                    ],
                });
            };
        },
        68436: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }), (t._Parser = t.parse = void 0));
            var n = r(88092);
            ((t.parse = function () {
                throw Error("You're trying to format an uncompiled message with react-intl without parser, please import from 'react-intl' instead");
            }),
                n.__exportStar(r(45700), t),
                (t._Parser = void 0));
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function r(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function n(e) {
                var n = [];
                return (function e(i) {
                    if (null === i || 'object' != typeof i) return i;
                    if (-1 !== n.indexOf(i)) return '[Circular]';
                    if ((n.push(i), 'function' == typeof i.toJSON))
                        try {
                            var a = e(i.toJSON());
                            return (n.pop(), a);
                        } catch (e) {
                            return r(e);
                        }
                    if (Array.isArray(i)) {
                        var s = i.map(e);
                        return (n.pop(), s);
                    }
                    var l = Object.keys(i).reduce(function (n, a) {
                        return (
                            (n[a] = e(
                                (function (e, n) {
                                    if (t.call(e, n))
                                        try {
                                            return e[n];
                                        } catch (e) {
                                            return r(e);
                                        }
                                    return e[n];
                                })(i, a),
                            )),
                            n
                        );
                    }, {});
                    return (n.pop(), l);
                })(e);
            }
            ((e.exports = function (e, t, r) {
                return JSON.stringify(n(e), t, r);
            }),
                (e.exports.ensureProperties = n));
        },
        71227: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => d });
            var n = r(88800),
                i = r(84961),
                a = r(53548),
                s = r(50987),
                l = r(35412),
                o = r(17392),
                u = r(96817),
                c = r(52300);
            let m = (0, i.PA)((e) => {
                    let { onClick: t, className: r, size: i = 's', iconSize: a = 'xxs', forwardRef: m, ...d } = e,
                        { formatMessage: f } = (0, s.A)();
                    return (0, n.jsx)(u.$, {
                        ref: m,
                        size: i,
                        variant: 'default',
                        radius: 'round',
                        color: 'secondary',
                        onClick: t,
                        className: r,
                        'aria-label': f({ id: 'donation.button-text' }),
                        icon: (0, n.jsx)(c.I, { size: a, variant: 'ruble' }),
                        ...(0, l.OZ)(d),
                        'data-test-id': o.S7.DONATION_BUTTON,
                    });
                }),
                d = (0, a.forwardRef)((e, t) => (0, n.jsx)(m, { forwardRef: t, ...e }));
        },
        88349: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => n });
            let n = (e) => {
                let t = e?.split(':')[0];
                return (t?.includes('.') && t?.split('.').pop()) || '';
            };
        },
        88894: (e, t, r) => {
            'use strict';
            r.d(t, { c: () => m });
            var n = r(88800),
                i = r(65724),
                a = r(84961),
                s = r(53548),
                l = r(19994),
                o = r(72288),
                u = r(16472),
                c = r.n(u);
            let m = (0, a.PA)((e) => {
                let { className: t, coverRadius: r = 'm', isActive: a } = e,
                    {
                        settings: { isMobile: u },
                    } = (0, o.g)(),
                    m = (0, s.useMemo)(
                        () =>
                            u
                                ? (0, n.jsxs)('div', {
                                      className: c().controls,
                                      children: [
                                          (0, n.jsx)(l.W, { className: c().button, radius: 'round', isActive: a }),
                                          (0, n.jsx)(l.W, { className: c().button, radius: 'round', isActive: a }),
                                          (0, n.jsx)(l.W, { className: c().button, radius: 'round', isActive: a }),
                                      ],
                                  })
                                : (0, n.jsxs)('div', {
                                      className: c().controls,
                                      children: [
                                          (0, n.jsx)(l.W, { className: c().desktopPlayButton, isActive: a }),
                                          (0, n.jsx)(l.W, { className: c().button, radius: 'round', isActive: a }),
                                          (0, n.jsx)(l.W, { className: c().button, radius: 'round', isActive: a }),
                                          (0, n.jsx)(l.W, { className: c().button, radius: 'round', isActive: a }),
                                      ],
                                  }),
                        [a, u],
                    );
                return (0, n.jsxs)('div', {
                    className: (0, i.$)(c().root, t),
                    children: [
                        (0, n.jsx)(l.W, { className: c().cover, radius: r, isActive: a }),
                        (0, n.jsxs)('div', {
                            className: c().content,
                            children: [
                                (0, n.jsxs)('div', {
                                    className: c().info,
                                    children: [
                                        (0, n.jsx)(l.W, { className: c().entityName, radius: 's', isActive: a }),
                                        (0, n.jsx)(l.W, { className: c().title, radius: 'xl', isActive: a }),
                                        (0, n.jsx)(l.W, { className: c().meta, radius: 's', isActive: a }),
                                    ],
                                }),
                                m,
                            ],
                        }),
                    ],
                });
            });
        },
    },
]);

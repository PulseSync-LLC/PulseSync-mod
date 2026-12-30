(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2837, 6516, 9202],
    {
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
        12323: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => a });
            var n = r(88793),
                o = r(18755),
                i = r(53548),
                a = (e, t = 'vertical') => {
                    let [r, a] = (0, i.useState)(0),
                        [l, s] = (0, i.useState)(!1);
                    (0, i.useEffect)(() => {
                        let n = e.current?.offsetHeight;
                        !r && n && 'vertical' === t && a(n);
                    }, [r, t, e]);
                    let c = (0, o.c)(() => {
                        let n = e.current;
                        n && ('horizontal' === t && s(n.scrollWidth > n.clientWidth), 'vertical' === t && s(n.offsetHeight > 0 && r < n.scrollHeight));
                    });
                    return ((0, n.s)(c, e), { isTruncated: l });
                };
        },
        14965: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => n });
            class n extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: r = 'E_INTERNAL', data: o = {}, ...i } = t,
                        a = e || 'Internal error';
                    (super(a, i), (this.message = a), (this.code = r), (this.data = o), (this.stack = Error(a).stack), Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        16992: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => s });
            var n = r(95958),
                o = r(3176),
                i = r(50273),
                a = r(57276);
            let l = function (e) {
                if (!(0, i.A)(e)) return !1;
                var t = (0, o.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, a.A)(e));
            };
            function s(e, t) {
                let r = ((e) => {
                        try {
                            return l(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    o = { [n.R8]: r.message };
                return ('code' in r && ('string' == typeof r.code || 'number' == typeof r.code) && (o[n.Vj] = r.code), [{ name: r.name, message: e, stack: r.stack }, o]);
            }
        },
        26732: (e, t, r) => {
            'use strict';
            r.d(t, { h: () => l });
            var n = r(88800),
                o = r(53548),
                i = r(58779),
                a = r(6244);
            let l = (0, i.B)(
                { kind: 'provider', requiredProps: ['tabId', 'tabPos', 'isTabSelectedByDefault'], scope: 'tab' },
                ({ children: e, isTabSelectedByDefault: t, tabId: r, tabPos: i }) => {
                    let l = (0, o.useMemo)(() => ({ isTabSelectedByDefault: t, tabId: r, tabPos: i }), [t, r, i]);
                    return (0, n.jsx)(a.F, { value: l, children: e });
                },
            );
        },
        27794: (e, t, r) => {
            'use strict';
            r.d(t, { S: () => y });
            var n,
                o,
                i = r(88092),
                a = r(68436);
            function l(e, t) {
                var r = t && t.cache ? t.cache : f,
                    n = t && t.serializer ? t.serializer : u;
                return (
                    t && t.strategy
                        ? t.strategy
                        : function (e, t) {
                              var r,
                                  n,
                                  o = 1 === e.length ? s : c;
                              return ((r = t.cache.create()), (n = t.serializer), o.bind(this, e, r, n));
                          }
                )(e, { cache: r, serializer: n });
            }
            function s(e, t, r, n) {
                var o = null == n || 'number' == typeof n || 'boolean' == typeof n ? n : r(n),
                    i = t.get(o);
                return (void 0 === i && ((i = e.call(this, n)), t.set(o, i)), i);
            }
            function c(e, t, r) {
                var n = Array.prototype.slice.call(arguments, 3),
                    o = r(n),
                    i = t.get(o);
                return (void 0 === i && ((i = e.apply(this, n)), t.set(o, i)), i);
            }
            var u = function () {
                return JSON.stringify(arguments);
            };
            function d() {
                this.cache = Object.create(null);
            }
            ((d.prototype.get = function (e) {
                return this.cache[e];
            }),
                (d.prototype.set = function (e, t) {
                    this.cache[e] = t;
                }));
            var f = {
                    create: function () {
                        return new d();
                    },
                },
                m = {
                    variadic: function (e, t) {
                        var r, n;
                        return ((r = t.cache.create()), (n = t.serializer), c.bind(this, e, r, n));
                    },
                    monadic: function (e, t) {
                        var r, n;
                        return ((r = t.cache.create()), (n = t.serializer), s.bind(this, e, r, n));
                    },
                };
            !(function (e) {
                ((e.MISSING_VALUE = 'MISSING_VALUE'), (e.INVALID_VALUE = 'INVALID_VALUE'), (e.MISSING_INTL_API = 'MISSING_INTL_API'));
            })(n || (n = {}));
            var p = (function (e) {
                    function t(t, r, n) {
                        var o = e.call(this, t) || this;
                        return ((o.code = r), (o.originalMessage = n), o);
                    }
                    return (
                        (0, i.__extends)(t, e),
                        (t.prototype.toString = function () {
                            return '[formatjs Error: '.concat(this.code, '] ').concat(this.message);
                        }),
                        t
                    );
                })(Error),
                v = (function (e) {
                    function t(t, r, o, i) {
                        return (
                            e.call(
                                this,
                                'Invalid values for "'.concat(t, '": "').concat(r, '". Options are "').concat(Object.keys(o).join('", "'), '"'),
                                n.INVALID_VALUE,
                                i,
                            ) || this
                        );
                    }
                    return ((0, i.__extends)(t, e), t);
                })(p),
                _ = (function (e) {
                    function t(t, r, o) {
                        return e.call(this, 'Value for "'.concat(t, '" must be of type ').concat(r), n.INVALID_VALUE, o) || this;
                    }
                    return ((0, i.__extends)(t, e), t);
                })(p),
                h = (function (e) {
                    function t(t, r) {
                        return (
                            e.call(this, 'The intl string context variable "'.concat(t, '" was not provided to the string "').concat(r, '"'), n.MISSING_VALUE, r) || this
                        );
                    }
                    return ((0, i.__extends)(t, e), t);
                })(p);
            function g(e) {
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
            })(o || (o = {}));
            var y = (function () {
                function e(t, r, s, c) {
                    var u,
                        d,
                        f = this;
                    if (
                        (void 0 === r && (r = e.defaultLocale),
                        (this.formatterCache = { number: {}, dateTime: {}, pluralRules: {} }),
                        (this.format = function (e) {
                            var t = f.formatToParts(e);
                            if (1 === t.length) return t[0].value;
                            var r = t.reduce(function (e, t) {
                                return (e.length && t.type === o.literal && 'string' == typeof e[e.length - 1] ? (e[e.length - 1] += t.value) : e.push(t.value), e);
                            }, []);
                            return r.length <= 1 ? r[0] || '' : r;
                        }),
                        (this.formatToParts = function (e) {
                            return (function e(t, r, i, l, s, c, u) {
                                if (1 === t.length && (0, a.isLiteralElement)(t[0])) return [{ type: o.literal, value: t[0].value }];
                                for (var d = [], f = 0; f < t.length; f++) {
                                    var m = t[f];
                                    if ((0, a.isLiteralElement)(m)) {
                                        d.push({ type: o.literal, value: m.value });
                                        continue;
                                    }
                                    if ((0, a.isPoundElement)(m)) {
                                        'number' == typeof c && d.push({ type: o.literal, value: i.getNumberFormat(r).format(c) });
                                        continue;
                                    }
                                    var g = m.value;
                                    if (!(s && g in s)) throw new h(g, u);
                                    var y = s[g];
                                    if ((0, a.isArgumentElement)(m)) {
                                        ((y && 'string' != typeof y && 'number' != typeof y) || (y = 'string' == typeof y || 'number' == typeof y ? String(y) : ''),
                                            d.push({ type: 'string' == typeof y ? o.literal : o.object, value: y }));
                                        continue;
                                    }
                                    if ((0, a.isDateElement)(m)) {
                                        var b = 'string' == typeof m.style ? l.date[m.style] : (0, a.isDateTimeSkeleton)(m.style) ? m.style.parsedOptions : void 0;
                                        d.push({ type: o.literal, value: i.getDateTimeFormat(r, b).format(y) });
                                        continue;
                                    }
                                    if ((0, a.isTimeElement)(m)) {
                                        var b = 'string' == typeof m.style ? l.time[m.style] : (0, a.isDateTimeSkeleton)(m.style) ? m.style.parsedOptions : l.time.medium;
                                        d.push({ type: o.literal, value: i.getDateTimeFormat(r, b).format(y) });
                                        continue;
                                    }
                                    if ((0, a.isNumberElement)(m)) {
                                        var b = 'string' == typeof m.style ? l.number[m.style] : (0, a.isNumberSkeleton)(m.style) ? m.style.parsedOptions : void 0;
                                        (b && b.scale && (y *= b.scale || 1), d.push({ type: o.literal, value: i.getNumberFormat(r, b).format(y) }));
                                        continue;
                                    }
                                    if ((0, a.isTagElement)(m)) {
                                        var E = m.children,
                                            I = m.value,
                                            L = s[I];
                                        if ('function' != typeof L) throw new _(I, 'function', u);
                                        var T = L(
                                            e(E, r, i, l, s, c).map(function (e) {
                                                return e.value;
                                            }),
                                        );
                                        (Array.isArray(T) || (T = [T]),
                                            d.push.apply(
                                                d,
                                                T.map(function (e) {
                                                    return { type: 'string' == typeof e ? o.literal : o.object, value: e };
                                                }),
                                            ));
                                    }
                                    if ((0, a.isSelectElement)(m)) {
                                        var N = m.options[y] || m.options.other;
                                        if (!N) throw new v(m.value, y, Object.keys(m.options), u);
                                        d.push.apply(d, e(N.value, r, i, l, s));
                                        continue;
                                    }
                                    if ((0, a.isPluralElement)(m)) {
                                        var N = m.options['='.concat(y)];
                                        if (!N) {
                                            if (!Intl.PluralRules)
                                                throw new p(
                                                    'Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',
                                                    n.MISSING_INTL_API,
                                                    u,
                                                );
                                            var C = i.getPluralRules(r, { type: m.pluralType }).select(y - (m.offset || 0));
                                            N = m.options[C] || m.options.other;
                                        }
                                        if (!N) throw new v(m.value, y, Object.keys(m.options), u);
                                        d.push.apply(d, e(N.value, r, i, l, s, y - (m.offset || 0)));
                                        continue;
                                    }
                                }
                                return d.length < 2
                                    ? d
                                    : d.reduce(function (e, t) {
                                          var r = e[e.length - 1];
                                          return (r && r.type === o.literal && t.type === o.literal ? (r.value += t.value) : e.push(t), e);
                                      }, []);
                            })(f.ast, f.locales, f.formatters, f.formats, e, void 0, f.message);
                        }),
                        (this.resolvedOptions = function () {
                            var e;
                            return { locale: (null == (e = f.resolvedLocale) ? void 0 : e.toString()) || Intl.NumberFormat.supportedLocalesOf(f.locales)[0] };
                        }),
                        (this.getAst = function () {
                            return f.ast;
                        }),
                        (this.locales = r),
                        (this.resolvedLocale = e.resolveLocale(r)),
                        'string' == typeof t)
                    ) {
                        if (((this.message = t), !e.__parse)) throw TypeError('IntlMessageFormat.__parse must be set to process `message` of type `string`');
                        var y = c || {},
                            b = (y.formatters, (0, i.__rest)(y, ['formatters']));
                        this.ast = e.__parse(t, (0, i.__assign)((0, i.__assign)({}, b), { locale: this.resolvedLocale }));
                    } else this.ast = t;
                    if (!Array.isArray(this.ast)) throw TypeError('A message must be provided as a String or AST.');
                    ((this.formats =
                        ((u = e.formats),
                        s
                            ? Object.keys(u).reduce(
                                  function (e, t) {
                                      var r, n;
                                      return (
                                          (e[t] =
                                              ((r = u[t]),
                                              (n = s[t])
                                                  ? (0, i.__assign)(
                                                        (0, i.__assign)((0, i.__assign)({}, r || {}), n || {}),
                                                        Object.keys(r).reduce(function (e, t) {
                                                            return ((e[t] = (0, i.__assign)((0, i.__assign)({}, r[t]), n[t] || {})), e);
                                                        }, {}),
                                                    )
                                                  : r)),
                                          e
                                      );
                                  },
                                  (0, i.__assign)({}, u),
                              )
                            : u)),
                        (this.formatters =
                            (c && c.formatters) ||
                            (void 0 === (d = this.formatterCache) && (d = { number: {}, dateTime: {}, pluralRules: {} }),
                            {
                                getNumberFormat: l(
                                    function () {
                                        for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                        return new ((e = Intl.NumberFormat).bind.apply(e, (0, i.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: g(d.number), strategy: m.variadic },
                                ),
                                getDateTimeFormat: l(
                                    function () {
                                        for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                        return new ((e = Intl.DateTimeFormat).bind.apply(e, (0, i.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: g(d.dateTime), strategy: m.variadic },
                                ),
                                getPluralRules: l(
                                    function () {
                                        for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                        return new ((e = Intl.PluralRules).bind.apply(e, (0, i.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: g(d.pluralRules), strategy: m.variadic },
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
                    (e.__parse = a.parse),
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
        34431: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => i });
            var n = r(53548),
                o = r(61013),
                i = (e) => {
                    let [t, r] = (0, n.useState)(!0),
                        [i, a] = (0, n.useState)(!0),
                        l = () => {
                            let t = e?.current;
                            t && (r(0 === t.scrollLeft), a(t.scrollWidth - t.scrollLeft <= t.offsetWidth + 10));
                        };
                    ((0, n.useEffect)(() => {
                        l();
                    }, [e, l]),
                        (0, n.useEffect)(() => {
                            let t = e?.current;
                            return (
                                t?.addEventListener('scroll', l),
                                window.addEventListener('resize', l),
                                () => {
                                    (t?.removeEventListener('scroll', l), window.removeEventListener('resize', l));
                                }
                            );
                        }, [e, l]));
                    let s = (0, n.useMemo)(
                        () =>
                            (0, o.A)(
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
                                (0, o.A)(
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
                        shouldForwardButtonBeDisabled: i,
                        shouldHideControls: t && i,
                    };
                };
        },
        41039: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { Q: () => n }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(n || (n = {})));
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
        48686: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => s });
            var n = r(53548),
                o = r(58779),
                i = r(64179),
                a = r(51360),
                l = r(74304);
            let s = (0, o.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, n.useRef)(!1),
                    r = (0, a.N)(),
                    { hash: o } = (0, i.g)(),
                    s = (0, l.w)(),
                    c = (0, n.useMemo)(() => (s ? r.createBlockReporter(s.snapshot) : null), [r, s]);
                (0, n.useEffect)(() => {
                    e && s && c && !t.current && c.loaded({ objectsCount: s.snapshot.block.objectsCount, viewUuid: s.block.loadedSession.start() }) && (t.current = !0);
                }, [e, o, c, s]);
            });
        },
        53470: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { $: () => n }),
                (function (e) {
                    ((e.RU = 'ru'),
                        (e.EN = 'en'),
                        (e.UK = 'uk'),
                        (e.BE = 'be'),
                        (e.KK = 'kk'),
                        (e.HY = 'hy'),
                        (e.AZ = 'az'),
                        (e.KA = 'ka'),
                        (e.HE = 'he'),
                        (e.UZ = 'uz'),
                        (e.TG = 'tg'),
                        (e.TR = 'tr'),
                        (e.JA = 'ja'),
                        (e.ZH = 'zh'),
                        (e.KO = 'ko'),
                        (e.TH = 'th'),
                        (e.ID = 'id'),
                        (e.DE = 'de'),
                        (e.EL = 'el'),
                        (e.RO = 'ro'),
                        (e.MO = 'mo'),
                        (e.AR = 'ar'));
                })(n || (n = {})));
        },
        58205: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => m });
            var n = r(18755),
                o = r(662),
                i = r(87819),
                a = r(25005),
                l = r(12540),
                s = r(53548),
                c = r(88800),
                u = { root: '_root_1d8u0_1', item: '_item_1d8u0_54' },
                d = (e) => {
                    let { className: t, itemClassName: r, children: n, ref: o, role: i, ...a } = e;
                    return (0, c.jsx)('ol', {
                        ref: o,
                        className: (0, l.t)(u.root, t),
                        ...a,
                        role: null != i ? i : 'list',
                        children: s.Children.map(n, (e) => (0, c.jsx)('li', { className: (0, l.t)(u.item, r), children: e })),
                    });
                },
                f = (e) => {
                    let {
                            ref: t,
                            children: r,
                            autoplay: { enabled: l, delay: u, stopOnMouseEnter: f, stopOnFocusIn: m, stopOnInteraction: p },
                            onPointerEnter: v,
                            onPointerLeave: _,
                            onPointerDown: h,
                            onPointerUp: g,
                            onPointerCancel: y,
                            onFocus: b,
                            onBlur: E,
                            onScroll: I,
                            onScrollEnd: L,
                            ...T
                        } = e,
                        { state: N, toggleTrue: C, toggleFalse: O } = (0, a.e)(!1),
                        { state: S, toggleTrue: A, toggleFalse: w } = (0, a.e)(!1),
                        { state: x, setState: j, toggleFalse: P } = (0, a.e)(!1),
                        { state: R, setState: D } = (0, a.e)(!1),
                        { state: k, setState: M } = (0, a.e)(!1),
                        { state: F, toggleTrue: V, toggleFalse: z } = (0, a.e)(!1),
                        { state: B, toggleTrue: U } = (0, a.e)(!1),
                        { state: G, setState: H } = (0, a.e)(!1),
                        W = (0, s.useRef)(null),
                        X = (0, i.SV)([W, t]),
                        Y = ((e) => {
                            let t = (0, s.useRef)(void 0),
                                r = (0, n.c)(e);
                            return (
                                (0, s.useEffect)(() => () => clearTimeout(t.current), []),
                                (0, n.c)((e) => {
                                    'onscrollend' in e || (clearTimeout(t.current), (t.current = setTimeout(r, 200)));
                                })
                            );
                        })(z),
                        K = s.Children.count(r),
                        Z = l && K > 1 && R && k && !G && !((f && x) || (m && N) || (p && B) || S || F),
                        $ = (0, n.c)((e) => {
                            (j('mouse' === e.pointerType), null == v || v(e));
                        }),
                        q = (0, n.c)((e) => {
                            (P(), w(), null == _ || _(e));
                        }),
                        J = (0, n.c)((e) => {
                            (A(), U(), null == h || h(e));
                        }),
                        Q = (0, n.c)((e) => {
                            (w(), null == g || g(e));
                        }),
                        ee = (0, n.c)((e) => {
                            (w(), null == y || y(e));
                        }),
                        et = (0, n.c)((e) => {
                            (S || C(), null == b || b(e));
                        }),
                        er = (0, n.c)((e) => {
                            (e.currentTarget.contains(e.relatedTarget) || O(), null == E || E(e));
                        }),
                        en = (0, n.c)((e) => {
                            (V(), Y(e.currentTarget), null == I || I(e));
                        }),
                        eo = (0, n.c)((e) => {
                            (z(), null == L || L(e));
                        });
                    return (
                        (0, s.useEffect)(() => {
                            let e = matchMedia('(prefers-reduced-motion: reduce)'),
                                t = () => H(e.matches);
                            return (t(), e.addEventListener('change', t), () => e.removeEventListener('change', t));
                        }, [H]),
                        (0, s.useEffect)(() => {
                            let e = W.current;
                            if (!e) return;
                            let t = (0, o.Gv)((e) => {
                                D(e.isIntersecting && e.intersectionRatio > 0);
                            });
                            return (t.observe(e), () => t.disconnect());
                        }, [W, D]),
                        (0, s.useEffect)(() => {
                            let e = () => M('visible' === document.visibilityState);
                            return (document.addEventListener('visibilitychange', e), e(), () => document.removeEventListener('visibilitychange', e));
                        }, [M]),
                        (0, s.useEffect)(() => {
                            let e = W.current;
                            if (!e || !Z) return;
                            let t = setInterval(() => {
                                let r = ((e) => {
                                    let t = e.scrollWidth - e.clientWidth;
                                    if (t <= 1) return;
                                    let r = getComputedStyle(e),
                                        n = parseFloat(r.scrollPaddingLeft) || 0,
                                        o = parseFloat(r.scrollPaddingRight) || 0,
                                        i = e.getBoundingClientRect().left + e.clientLeft,
                                        a = 0;
                                    for (let r of e.children) {
                                        let l = r.getBoundingClientRect(),
                                            s = getComputedStyle(r).scrollSnapAlign,
                                            c = l.left - i + e.scrollLeft,
                                            u = Math.max(0, Math.min(t, 'center' === s ? c + l.width / 2 - (e.clientWidth + n - o) / 2 : c - n));
                                        if (u > e.scrollLeft + 1) {
                                            a = u;
                                            break;
                                        }
                                    }
                                    if (!(1 >= Math.abs(a - e.scrollLeft))) return a;
                                })(e);
                                void 0 !== r && (clearInterval(t), V(), e.scrollTo({ left: r, behavior: 'smooth' }));
                            }, u);
                            return () => clearInterval(t);
                        }, [W, u, Z, K, V]),
                        (0, c.jsx)(d, {
                            ref: X,
                            ...T,
                            onPointerEnter: $,
                            onPointerLeave: q,
                            onPointerDown: J,
                            onPointerUp: Q,
                            onPointerCancel: ee,
                            onFocus: et,
                            onBlur: er,
                            onScroll: en,
                            onScrollEnd: eo,
                            children: r,
                        })
                    );
                },
                m = (e) => {
                    let { autoplay: t, ...r } = e;
                    return t ? (0, c.jsx)(f, { ...r, autoplay: t }) : (0, c.jsx)(d, { ...r });
                };
        },
        62837: (e, t, r) => {
            'use strict';
            r.d(t, { AS: () => f, Yw: () => n, JU: () => o, DQ: () => v, Ve: () => _, X1: () => u });
            var n,
                o,
                i = r(43297),
                a = (function () {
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
                            var n = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (o) {
                                    if (o !== r.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && n) {
                                            n = !1;
                                            return;
                                        }
                                        (r.prevValueByListener.set(e, o), e(o));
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
                        var n = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (o) {
                                if (o !== r.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && n) {
                                        n = !1;
                                        return;
                                    }
                                    (r.prevValueByListener.set(e, o), e(o));
                                }
                            })
                        );
                    }));
            })();
            var l = r(14965);
            class s extends l.t {
                name = 'DisclaimerDictionaryLoadError';
                constructor(e) {
                    (super('Failed to load disclaimer dictionary', { code: 'E_DISCLAIMER_DICTIONARY_LOAD', cause: e, data: { valueType: typeof e } }),
                        Object.setPrototypeOf(this, s.prototype));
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
            })(n || (n = {}));
            // for PulseSync: END register substituted-track badge variants
            let u = (e) => {
                    let t = [];
                    for (let r of e) {
                        let [e, n] = r.split(':');
                        e && n && t.push({ type: e, id: n });
                    }
                    return t;
                },
                d = (e, t) => u(e).filter((e) => e.type === t);
            class f {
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
                        (this.itemsObservable = new a(null)),
                        (this.isLoadingObservable = new a(!1)),
                        (this.errorObservable = new a(null)),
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
                            let t = e instanceof Error ? e : new s(e);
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
                        n = {};
                    for (let e of r)
                        if (e) {
                            let t = n[e.disclaimerType] ?? [];
                            (t.push(e.disclaimerItem), (n[e.disclaimerType] = t));
                        }
                    return n;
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
            })(o || (o = {}));
            // for PulseSync: END register substituted-track badge labels
            let m = new Map([
                    [n.EXPLICIT_ICON, o.E],
                    [n.AGE_18_ICON, o.AGE_18],
                    [n.AGE_16_ICON, o.AGE_16],
                    [n.AGE_12_ICON, o.AGE_12],
                    [n.EXCLAMATION_ICON, o.EXCLAMATION],
                    // for PulseSync: BEGIN map the substituted-track icon to its label
                    [n.SUBSTITUTED_ICON, o.SUBSTITUTED],
                    // for PulseSync: END map the substituted-track icon to its label
                ]),
                // for PulseSync: BEGIN map substituted-track badge labels
                p = [n.EXPLICIT_ICON, n.AGE_18_ICON, n.AGE_16_ICON, n.AGE_12_ICON, n.SUBSTITUTED_ICON, n.EXCLAMATION_ICON],
                // for PulseSync: END map substituted-track badge labels
                v = (e) => {
                    let t = ((e, t) => {
                        for (let r of t) {
                            let t = d(e, r)[0];
                            if (t) return t;
                        }
                        return null;
                    })(e, p);
                    if (null === t) return null;
                    let r = m.get(t.type);
                    return void 0 !== r ? r : null;
                },
                _ = (e, t) => d(e, t).length > 0;
        },
        64862: (e, t, r) => {
            'use strict';
            r.d(t, { C: () => _ });
            var n = r(12540),
                o = r(70767),
                i = r(25005),
                a = r(88793),
                l = r(5332),
                s = r(53548),
                c = r(88800),
                u = r(61013),
                d = {
                    root: '_root_1wrrm_1',
                    scrollbar: '_scrollbar_1wrrm_20',
                    container: '_container_1wrrm_26',
                    container_scrollbarDragging: '_container_scrollbarDragging_1wrrm_31',
                },
                f = { thumb: '_thumb_7m6qv_1', root_visible: '_root_visible_7m6qv_13', root_dragging: '_root_dragging_7m6qv_13', root: '_root_7m6qv_13' },
                m = {
                    THUMB_SIZE: '--scrollbar-overlay-thumb-size',
                    THUMB_OFFSET: '--scrollbar-overlay-thumb-offset',
                    THUMB_MIN_SIZE: '--scrollbar-overlay-thumb-min-size',
                },
                p = (e) => {
                    let { className: t, relativeScrollState: r, isVisible: o = !0, onMove: a, onWheel: l, onDragStart: u, onDragEnd: d } = e,
                        p = (0, s.useRef)(null),
                        v = (0, s.useRef)(0),
                        _ = (0, s.useRef)(0),
                        [h, g] = (0, s.useState)(0),
                        [y, b] = (0, s.useState)(0),
                        { state: E, toggleTrue: I, toggleFalse: L } = (0, i.e)(!1),
                        { scrollValue: T, clientAndScrollRatio: N } = r,
                        C = (0, s.useCallback)(() => {
                            if (!p.current) return 0;
                            let e = p.current.clientHeight * N,
                                t = Number.parseInt(getComputedStyle(p.current).getPropertyValue(m.THUMB_MIN_SIZE), 10);
                            return e < t ? t : e;
                        }, [N]),
                        O = (0, s.useCallback)(() => (p.current ? (p.current.clientHeight - h) * T : 0), [h, T]),
                        S = (0, s.useCallback)(
                            (e) => {
                                if (!p.current || 'number' != typeof v.current) return 0;
                                let t = (v.current + e.clientY - _.current) / (p.current.clientHeight - C());
                                return t < 0 ? 0 : t > 1 ? 1 : t;
                            },
                            [C],
                        );
                    ((0, s.useEffect)(() => {
                        p.current && g(C());
                    }, [C, g]),
                        (0, s.useEffect)(() => {
                            p.current && b(O());
                        }, [O, b]),
                        ((e, t) => {
                            let { onStart: r, onDrag: n, onEnd: o } = t,
                                i = (0, s.useCallback)(
                                    (e) => {
                                        (document.removeEventListener('mousemove', n), document.removeEventListener('mouseup', i), null == o || o(e));
                                    },
                                    [n, o],
                                ),
                                a = (0, s.useCallback)(
                                    (e) => {
                                        (document.addEventListener('mousemove', n), document.addEventListener('mouseup', i), null == r || r(e));
                                    },
                                    [r, n, i],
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
                        })(p, {
                            onStart: (0, s.useCallback)(
                                (e) => {
                                    (null == u || u(), (v.current = O()), (_.current = e.clientY), I());
                                },
                                [u, O, I],
                            ),
                            onDrag: (0, s.useCallback)(
                                (e) => {
                                    (e.preventDefault(), a(S(e)));
                                },
                                [S, a],
                            ),
                            onEnd: (0, s.useCallback)(() => {
                                (null == d || d(), L());
                            }, [d, L]),
                        }),
                        ((e, t) => {
                            (0, s.useEffect)(() => {
                                let r = e.current;
                                return (null == r || r.addEventListener('wheel', t), () => (null == r ? void 0 : r.removeEventListener('wheel', t)));
                            }, [e, t]);
                        })(p, l));
                    let A = { [m.THUMB_SIZE]: ''.concat(h, 'px'), [m.THUMB_OFFSET]: ''.concat(y, 'px') };
                    return (0, c.jsx)('div', {
                        className: (0, n.t)(f.root, { [f.root_visible]: o, [f.root_dragging]: E }, t),
                        style: A,
                        ref: p,
                        children: (0, c.jsx)('div', { className: f.thumb }),
                    });
                },
                v = (e) => {
                    let { children: t, className: r, forwardRef: f, scrollableContainerRef: m, containerClassName: v, scrollContentClassName: _, ...h } = e,
                        { state: g, toggleTrue: y, toggleFalse: b } = (0, i.e)(!1),
                        E = (0, o.y)(m, null),
                        I = (0, s.useRef)(null),
                        {
                            relativeScrollState: L,
                            scrollToRelative: T,
                            handleWheelEvent: N,
                            isScrolling: C,
                        } = ((e) => {
                            let { containerRef: t, contentRef: r } = e,
                                [n, o] = (0, s.useState)({ scrollValue: 0, clientAndScrollRatio: 1 }),
                                i = (0, s.useCallback)(() => {
                                    let e = t.current;
                                    if (!e) return;
                                    let r = ((e) => e.scrollTop / (e.scrollHeight - e.clientHeight || 1))(e),
                                        n = ((e) => e.clientHeight / e.scrollHeight)(e);
                                    o((e) => (r === e.scrollValue && n === e.clientAndScrollRatio ? e : { scrollValue: r, clientAndScrollRatio: n }));
                                }, [t, o]),
                                c = (0, s.useMemo)(() => (0, u.A)(i, 100), [i]),
                                d = (0, s.useCallback)(
                                    (e) => {
                                        let r = t.current;
                                        if (!r) return;
                                        let n = ((e, t) => (e.scrollHeight - e.clientHeight) * t)(r, e);
                                        r.scrollTo({ top: n, behavior: 'instant' });
                                    },
                                    [t],
                                ),
                                f = (0, s.useCallback)(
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
                                    handleWheelEvent: f,
                                    isScrolling: (0, l.L)({ onScroll: i, elementRef: t, listenIsScrolling: !0 }),
                                }
                            );
                        })({ containerRef: E, contentRef: I });
                    return (0, c.jsxs)('div', {
                        className: (0, n.t)(d.root, r),
                        ref: f,
                        ...h,
                        children: [
                            (0, c.jsx)('div', {
                                className: (0, n.t)(d.container, { [d.container_scrollbarDragging]: g }, v),
                                ref: E,
                                children: (0, c.jsx)('div', { ref: I, className: _, children: t }),
                            }),
                            (0, c.jsx)(p, { className: d.scrollbar, relativeScrollState: L, isVisible: C, onMove: T, onWheel: N, onDragStart: y, onDragEnd: b }),
                        ],
                    });
                },
                _ = (0, s.forwardRef)((e, t) => (0, c.jsx)(v, { forwardRef: t, ...e }));
        },
        66084: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { y: () => n }),
                (function (e) {
                    ((e.TOP = 'top'), (e.CENTER = 'center'));
                })(n || (n = {})));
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
                return (function e(o) {
                    if (null === o || 'object' != typeof o) return o;
                    if (-1 !== n.indexOf(o)) return '[Circular]';
                    if ((n.push(o), 'function' == typeof o.toJSON))
                        try {
                            var i = e(o.toJSON());
                            return (n.pop(), i);
                        } catch (e) {
                            return r(e);
                        }
                    if (Array.isArray(o)) {
                        var a = o.map(e);
                        return (n.pop(), a);
                    }
                    var l = Object.keys(o).reduce(function (n, i) {
                        return (
                            (n[i] = e(
                                (function (e, n) {
                                    if (t.call(e, n))
                                        try {
                                            return e[n];
                                        } catch (e) {
                                            return r(e);
                                        }
                                    return e[n];
                                })(o, i),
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
        72346: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => l });
            var n = r(18755),
                o = r(88542),
                i = r(87819),
                a = r(53548),
                l = function () {
                    var e;
                    let {
                            ref: t,
                            onLongPress: r,
                            delay: l = 500,
                            movementThreshold: s = 10,
                            disabled: c = !1,
                            allowMouse: u = !1,
                            scale: d,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        [f, m] = (0, o.d)(),
                        p = null != (e = (0, i.SV)([m, t])) ? e : m,
                        [v, _] = (0, a.useState)(!1),
                        [h, g] = (0, a.useState)(!1),
                        y = (0, a.useRef)(void 0),
                        b = (0, n.c)((e, t) => (null == r ? void 0 : r(e, t))),
                        E = (0, n.c)(() => {
                            var e;
                            (null == (e = y.current) || e.call(y), g(!1));
                        });
                    return (
                        (0, a.useEffect)(() => {
                            if (!f || c) return;
                            let e = f.ownerDocument,
                                t = e.defaultView;
                            if (!t) return;
                            let r = new AbortController(),
                                n,
                                o,
                                i,
                                a;
                            function m() {
                                (t.clearTimeout(i), (i = void 0), null == a || a.cancel(), (a = void 0), (n = void 0), _(!1), null == o || o.abort(), (o = void 0));
                            }
                            function p(e) {
                                n && e.pointerId === n.pointerId && Math.hypot(e.clientX - n.clientX, e.clientY - n.clientY) > s && m();
                            }
                            function v(e) {
                                e.pointerId === (null == n ? void 0 : n.pointerId) && m();
                            }
                            function h(e) {
                                e.pointerId !== (null == n ? void 0 : n.pointerId) && m();
                            }
                            function E() {
                                'hidden' === e.visibilityState && m();
                            }
                            return (
                                (y.current = m),
                                f.addEventListener(
                                    'pointerdown',
                                    (r) => {
                                        var s;
                                        let c = 'touch' === r.pointerType || 'pen' === r.pointerType || (u && 'mouse' === r.pointerType);
                                        if (n || !r.isPrimary || 0 !== r.button || !c) return;
                                        ((n = r),
                                            (o = new AbortController()),
                                            _(!0),
                                            g(!1),
                                            void 0 !== d &&
                                                d > 0 &&
                                                Number.isFinite(d) &&
                                                !(null == (s = t.matchMedia) ? void 0 : s.call(t, '(prefers-reduced-motion: reduce)').matches) &&
                                                f.animate &&
                                                (a = f.animate([{ transform: 'scale(1)' }, { transform: 'scale('.concat(d, ')') }], {
                                                    duration: 150,
                                                    easing: 'ease-out',
                                                    fill: 'forwards',
                                                    composite: 'add',
                                                })));
                                        let y = o.signal;
                                        (e.addEventListener('pointermove', p, { capture: !0, passive: !0, signal: y }),
                                            e.addEventListener('pointerup', v, { capture: !0, signal: y }),
                                            e.addEventListener('pointercancel', v, { capture: !0, signal: y }),
                                            e.addEventListener('lostpointercapture', v, { capture: !0, signal: y }),
                                            e.addEventListener('pointerdown', h, { capture: !0, signal: y }),
                                            e.addEventListener('scroll', m, { capture: !0, passive: !0, signal: y }),
                                            e.addEventListener('visibilitychange', E, { signal: y }),
                                            t.addEventListener('scroll', m, { passive: !0, signal: y }),
                                            t.addEventListener('blur', m, { signal: y }),
                                            (i = t.setTimeout(() => {
                                                ((i = void 0),
                                                    f.isConnected
                                                        ? (((e, t) => {
                                                              let r = e.ownerDocument,
                                                                  n = r.defaultView;
                                                              if (!n) return;
                                                              let o = new AbortController(),
                                                                  i,
                                                                  a = !1;
                                                              function l() {
                                                                  (n.clearTimeout(i), o.abort());
                                                              }
                                                              function s(e) {
                                                                  e.pointerId === t.pointerId && ((a = !0), n.clearTimeout(i), (i = n.setTimeout(l, 750)));
                                                              }
                                                              i = n.setTimeout(l, 6e4);
                                                              let c = o.signal;
                                                              (r.addEventListener(
                                                                  'click',
                                                                  function (r) {
                                                                      let n = 'pointerId' in r ? r.pointerId === t.pointerId : r.composedPath().includes(e);
                                                                      0 !== r.detail && n && (r.preventDefault(), r.stopPropagation(), l());
                                                                  },
                                                                  { capture: !0, signal: c },
                                                              ),
                                                                  r.addEventListener(
                                                                      'pointerdown',
                                                                      function () {
                                                                          a && l();
                                                                      },
                                                                      { capture: !0, signal: c },
                                                                  ),
                                                                  r.addEventListener(
                                                                      'contextmenu',
                                                                      function (r) {
                                                                          'mouse' !== t.pointerType && r.composedPath().includes(e) && r.preventDefault();
                                                                      },
                                                                      { capture: !0, signal: c },
                                                                  ),
                                                                  r.addEventListener('pointerup', s, { capture: !0, signal: c }),
                                                                  r.addEventListener('pointercancel', s, { capture: !0, signal: c }),
                                                                  n.addEventListener('blur', l, { signal: c }));
                                                          })(f, r),
                                                          g(!0),
                                                          b(r, f))
                                                        : m());
                                            }, l)));
                                    },
                                    { passive: !0, signal: r.signal },
                                ),
                                f.addEventListener(
                                    'contextmenu',
                                    (e) => {
                                        n && 'mouse' !== n.pointerType && e.preventDefault();
                                    },
                                    { signal: r.signal },
                                ),
                                () => {
                                    (m(), (y.current = void 0), r.abort());
                                }
                            );
                        }, [f, c, l, s, u, d, b]),
                        { ref: p, isPressing: v, isLongPressed: h, reset: E }
                    );
                };
        },
        84188: (e, t, r) => {
            'use strict';
            r.d(t, { Sz: () => c, gu: () => u });
            var n = r(12540),
                o = r(19696),
                i = r(53548),
                a = r(88800),
                l = {
                    root: '_root_16yje_1',
                    root_center_ru: '_root_center_ru_16yje_9',
                    root_center_en: '_root_center_en_16yje_13',
                    root_left: '_root_left_16yje_17',
                    root_left_ru: '_root_left_ru_16yje_20',
                    root_left_en: '_root_left_en_16yje_24',
                    root_size_xxxs: '_root_size_xxxs_16yje_28',
                    root_size_xxs: '_root_size_xxs_16yje_31',
                    root_size_xs: '_root_size_xs_16yje_34',
                    root_size_s: '_root_size_s_16yje_37',
                    root_size_m: '_root_size_m_16yje_40',
                    root_size_l: '_root_size_l_16yje_43',
                    root_size_xl: '_root_size_xl_16yje_46',
                    root_size_xxl: '_root_size_xxl_16yje_49',
                    leftLogoContainer: '_leftLogoContainer_16yje_53',
                    leftIconContainer: '_leftIconContainer_16yje_59',
                    collapsedIconContainer: '_collapsedIconContainer_16yje_60',
                    leftIconContainer_collapsed: '_leftIconContainer_collapsed_16yje_74',
                    leftIconContainer_collapsed_animate: '_leftIconContainer_collapsed_animate_16yje_79',
                    leftIconContainer_animate: '_leftIconContainer_animate_16yje_89',
                    centerIcon: '_centerIcon_16yje_100',
                    leftIcon: '_leftIcon_16yje_59',
                    collapsedIcon: '_collapsedIcon_16yje_60',
                },
                s = (function (e) {
                    return ((e.LEFT = 'left'), (e.CENTER = 'center'), e);
                })({}),
                c = (function (e) {
                    return ((e.RU = 'Ru'), (e.EN = 'En'), e);
                })({}),
                u = (e) => {
                    let { size: t = 'xl', alignIcon: r = s.LEFT, lang: u = c.RU, collapsed: d, shownAnimation: f, className: m, ...p } = e,
                        v = (0, i.useMemo)(() => {
                            switch (r) {
                                case s.LEFT:
                                    return (0, a.jsxs)('div', {
                                        className: l.leftLogoContainer,
                                        children: [
                                            (0, a.jsx)('div', {
                                                className: (0, n.t)(l.leftIconContainer, { [l.leftIconContainer_collapsed]: d, [l.leftIconContainer_animate]: f }),
                                                children: (0, a.jsx)(o.t, { variant: 'musicLogoLeft'.concat(u), className: l.leftIcon }),
                                            }),
                                            (0, a.jsx)('div', {
                                                className: l.collapsedIconContainer,
                                                children: (0, a.jsx)(o.t, { variant: 'musicLogo', className: l.collapsedIcon }),
                                            }),
                                        ],
                                    });
                                case s.CENTER:
                                    return (0, a.jsx)(o.t, { variant: 'musicLogoCenter'.concat(u), className: l.centerIcon });
                                default:
                                    return;
                            }
                        }, [r, u, d, f]);
                    return (0, a.jsx)('div', {
                        className: (0, n.t)(l.root, l['root_size_'.concat(t)], l['root_'.concat(r)], l['root_'.concat(r, '_').concat(u.toLocaleLowerCase())], m),
                        ...p,
                        children: v,
                    });
                };
        },
        85491: (e, t, r) => {
            'use strict';
            r.d(t, { Kp: () => v, oz: () => m, tU: () => f, zb: () => u });
            var n = r(12540),
                o = r(31006),
                i = r(53548),
                a = r(88800),
                l = { root: '_root_v06d5_1', button: '_button_v06d5_5', button_active: '_button_active_v06d5_9' },
                s = { root: '_root_r0bjp_1' },
                c = { root: '_root_p7d48_1' },
                u = (e) => {
                    let [t, r] = (0, i.useState)(e);
                    (0, i.useLayoutEffect)(() => {
                        r(e);
                    }, [e]);
                    let n = (0, i.useCallback)((e) => {
                        r(e);
                    }, []);
                    return (0, i.useMemo)(() => ({ value: t, onTabChange: n }), [t, n]);
                },
                d = (e) => {
                    let { className: t, variant: r = 'default', value: o, disabled: l, onTabChange: s, children: u, forwardRef: d, elementId: f = '', ...m } = e;
                    return (0, a.jsx)('ol', {
                        className: (0, n.t)(c.root, c['root_variant_'.concat(r)], t),
                        ref: d,
                        role: 'tablist',
                        ...m,
                        children: u && i.Children.map(u, (e) => (0, i.cloneElement)(e, { onTabChange: s, active: e.props.value === o, disabled: l, elementId: f })),
                    });
                },
                f = (0, i.forwardRef)((e, t) => (0, a.jsx)(d, { forwardRef: t, ...e })),
                m = (e) => {
                    let { className: t, onTabChange: r, active: s, value: c, loadingComponent: u, isLoadingInProgress: d, children: f, elementId: m = '', ...p } = e,
                        v = (0, i.useCallback)(() => {
                            null == r || r(c);
                        }, [r, c]);
                    return d
                        ? u
                        : (0, a.jsx)('li', {
                              className: l.root,
                              children: (0, a.jsx)(o.t, {
                                  className: (0, n.t)(l.button, { [l.button_active]: s }, t),
                                  onClick: v,
                                  role: 'tab',
                                  id: ''.concat(m, '-').concat(c, '-tab'),
                                  'aria-controls': ''.concat(m, '-').concat(c, '-tabpanel'),
                                  'aria-selected': s,
                                  ...p,
                                  children: f,
                              }),
                          });
                },
                p = (e) => {
                    let { className: t, name: r, value: o, children: i, elementId: l = '', forwardRef: c, ...u } = e;
                    return (0, a.jsx)('div', {
                        className: (0, n.t)(s.root, t),
                        role: 'tabpanel',
                        hidden: o !== r,
                        id: ''.concat(l, '-').concat(o, '-tabpanel'),
                        'aria-labelledby': ''.concat(l, '-').concat(o, '-tab'),
                        ref: c,
                        ...u,
                        children: o === r && i,
                    });
                },
                v = (0, i.forwardRef)((e, t) => (0, a.jsx)(p, { forwardRef: t, ...e }));
        },
        87588: (e, t) => {
            t.f = Object.freeze({ xxxxs: 320, xxxs: 480, xxs: 768, xs: 960, s: 1060, m: 1280, l: 1366, xl: 1920, xxl: 2560, xxxl: 3840, tablet: 1024 });
        },
        88333: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { _: () => n }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(n || (n = {})));
        },
        88349: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => n });
            let n = (e) => {
                let t = e?.split(':')[0];
                return (t?.includes('.') && t?.split('.').pop()) || '';
            };
        },
        88793: (e, t, r) => {
            'use strict';
            r.d(t, { s: () => i });
            var n = r(87373),
                o = r(53548),
                i = (e, t) => {
                    (0, o.useEffect)(() => {
                        let r = (0, n.r)(t);
                        if (null === r) return;
                        let o = r ?? document.documentElement,
                            i = new ResizeObserver(e);
                        return (i.observe(o), () => i.disconnect());
                    }, [t, e]);
                };
        },
        91121: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { K: () => n }),
                (function (e) {
                    ((e.EXPLICIT = 'explicit'), (e.CLEAN = 'clean'));
                })(n || (n = {})));
        },
        95958: (e, t, r) => {
            'use strict';
            r.d(t, { J9: () => l, NU: () => i, R8: () => u, U_: () => o, VT: () => a, Vj: () => d, n4: () => c, uU: () => n, z9: () => s });
            var n = 'http.method',
                o = 'http.url',
                i = 'http.url.query',
                a = 'http.request.headers',
                l = 'http.response.headers',
                s = 'http.status_code',
                c = 'http.response.duration',
                u = 'exception.message',
                d = 'exception.code';
        },
        98331: (e, t, r) => {
            'use strict';
            function n({ component: e, status: t, method: r, path: n, host: o }) {
                let i = o ? `${o} ` : '';
                return `[${e}] Request ${t} ${r} ${i}${n}`;
            }
            r.d(t, { n: () => n });
        },
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3763, 9202],
    {
        1698: (e, t, r) => {
            'use strict';
            r.d(t, { e: () => i });
            var a = r(88800),
                n = r(37770);
            let i = (e) => {
                let {
                    isActive: t,
                    itemClassName: r,
                    round: i,
                    centered: l,
                    withInfo: o,
                    count: s = 10,
                    shimmerClassName: c,
                    linesCount: u,
                    'aria-label': d,
                    withSubcover: m,
                } = e;
                return Array.from(Array(s).keys()).map((e) =>
                    (0, a.jsx)(
                        n.V,
                        { isActive: t, linesCount: u, className: r, round: i, centered: l, withInfo: o, withSubcover: m, 'aria-label': d, shimmerClassName: c },
                        e,
                    ),
                );
            };
        },
        3150: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => a });
            var a = (function (e) {
                return (
                    (e.YANDEX = 'YANDEX'),
                    (e.YANDEX_PROJECTS = 'YANDEX_PROJECTS'),
                    (e.COPYRIGHT_HOLDER = 'COPYRIGHT_HOLDER'),
                    (e.AGREEMENT = 'AGREEMENT'),
                    (e.RECOMMENDATION_RULES = 'RECOMMENDATION_RULES'),
                    (e.HELP = 'HELP'),
                    (e.PRIVACY_POLICY = 'PRIVACY_POLICY'),
                    (e.PAYWALL_SUBSCRIPTION_TERMS = 'PAYWALL_SUBSCRIPTION_TERMS'),
                    (e.PAYWALL_PRIVILEGE_TERMS = 'PAYWALL_PRIVILEGE_TERMS'),
                    (e.PAYWALL_CASHBACK_TERMS = 'PAYWALL_CASHBACK_TERMS'),
                    (e.PAYWALL_PROMOTION_TERMS = 'PAYWALL_PROMOTION_TERMS'),
                    (e.PAYWALL_SUPPORT = 'PAYWALL_SUPPORT'),
                    (e.PAYWALL_YANDEX_PROJECTS = 'PAYWALL_YANDEX_PROJECTS'),
                    e
                );
            })({});
        },
        4044: (e) => {
            e.exports = {
                root: 'NotificationReloadBlocks_root__qNd_1',
                important: 'NotificationReloadBlocks_important__QsAfb',
                text: 'NotificationReloadBlocks_text__TN_U0',
                icon: 'NotificationReloadBlocks_icon__vVN__',
                button: 'NotificationReloadBlocks_button__uXYiL',
                message: 'NotificationReloadBlocks_message__uQ1hC',
            };
        },
        6801: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { M: () => a }),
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
                })(a || (a = {})));
        },
        9492: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => g });
            var a = r(88800),
                n = r(65724),
                i = r(53548),
                l = r(50987),
                o = r(74648),
                s = r(17392),
                c = r(31006),
                u = r(19696),
                d = r(24767),
                m = r(59304),
                p = r(4044),
                f = r.n(p);
            let g = (e) => {
                let { reloadBlocks: t, closeToast: r } = e,
                    p = (0, i.useRef)(null),
                    { formatMessage: g } = (0, l.A)();
                (0, i.useEffect)(() => {
                    var e;
                    null == (e = p.current) || e.focus({ preventScroll: !0 });
                }, []);
                let h = (0, i.useMemo)(
                    () =>
                        (0, a.jsxs)('div', {
                            className: f().message,
                            'data-test-id': s.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, a.jsx)(d.t, {
                                    className: f().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, a.jsx)(o.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, a.jsx)(c.t, {
                                    ref: p,
                                    className: f().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': g({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, a.jsx)(u.t, { variant: 'reset', size: 'xxs', className: f().icon }),
                                }),
                            ],
                        }),
                    [g, t],
                );
                return (0, a.jsx)(m.$, { className: (0, n.$)(f().root, f().important), message: h, closeToast: r });
            };
        },
        11006: (e) => {
            e.exports = {
                root: 'Footer_root__ugyur',
                root_withOffsetForDeeplink: 'Footer_root_withOffsetForDeeplink__qcs6U',
                important: 'Footer_important__mCXZp',
                links: 'Footer_links__3kOY7',
                list: 'Footer_list__0sCXQ',
                copyrights: 'Footer_copyrights__IsnbJ',
                link: 'Footer_link__av50q',
                copyrightLink: 'Footer_copyrightLink__6NOkg',
                yandexMusicLink: 'Footer_yandexMusicLink__k7ILf',
                explicitText: 'Footer_explicitText__Px3wr',
                text: 'Footer_text__lMPwl',
                empty: 'Footer_empty__RR_zf',
            };
        },
        14567: (e, t) => {
            (e.exports = function (e, t, a, n) {
                return JSON.stringify(e, r(t, n), a);
            }).getSerialize = r;
            function r(e, t) {
                var r = [],
                    a = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return r[0] === t ? '[Circular ~]' : '[Circular ~.' + a.slice(0, r.indexOf(t)).join('.') + ']';
                        }),
                    function (n, i) {
                        if (r.length > 0) {
                            var l = r.indexOf(this);
                            (~l ? r.splice(l + 1) : r.push(this), ~l ? a.splice(l, 1 / 0, n) : a.push(n), ~r.indexOf(i) && (i = t.call(this, n, i)));
                        } else r.push(i);
                        return null == e ? i : e.call(this, n, i);
                    }
                );
            }
        },
        16434: (e) => {
            e.exports = {
                root: 'VirtualScroll_root__pCptn',
                root_scrolling: 'VirtualScroll_root_scrolling__dsQ6K',
                root_notScrolling: 'VirtualScroll_root_notScrolling__x4qdd',
                scroller_withFooter: 'VirtualScroll_scroller_withFooter__ntDaU',
                scroller_withHeader: 'VirtualScroll_scroller_withHeader__9yzCK',
                scroller_withForceScroll: 'VirtualScroll_scroller_withForceScroll__w7q1L',
            };
        },
        17533: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => d });
            var a = r(53548),
                n = r(97342),
                i = r(58779),
                l = r(21450),
                o = r(98504),
                s = r(64179),
                c = r(21646),
                u = r(61647);
            let d = (0, i.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, a.useContext)(l.I),
                    { hash: t } = (0, s.g)(),
                    { screen: r, tab: i } = (0, c.j)();
                return (0, u.c)((a) => {
                    e &&
                        r &&
                        void 0 !== t &&
                        (0, n.rw)(e, {
                            ...a,
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            skeletonId: r.skeletonId,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            ...(i ?? o.Ve),
                        });
                });
            });
        },
        23877: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { Q: () => n, c: () => a }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(a || (a = {})));
            let n = { [a.ERROR]: 'error', [a.WARNING]: 'warn', [a.INFO]: 'info', [a.DEBUG]: 'debug', [a.TRACE]: 'trace' };
        },
        25354: (e, t, r) => {
            'use strict';
            r.d(t, { El: () => o, I7: () => s, K$: () => l, cM: () => u, fZ: () => n, tA: () => i, vX: () => a, xi: () => c });
            let a = 16,
                n = 16,
                i = 315,
                l = 170,
                o = 270,
                s = 7,
                c = 30,
                u = 30;
        },
        27794: (e, t, r) => {
            'use strict';
            r.d(t, { S: () => y });
            var a,
                n,
                i = r(88092),
                l = r(68436);
            function o(e, t) {
                var r = t && t.cache ? t.cache : m,
                    a = t && t.serializer ? t.serializer : u;
                return (
                    t && t.strategy
                        ? t.strategy
                        : function (e, t) {
                              var r,
                                  a,
                                  n = 1 === e.length ? s : c;
                              return ((r = t.cache.create()), (a = t.serializer), n.bind(this, e, r, a));
                          }
                )(e, { cache: r, serializer: a });
            }
            function s(e, t, r, a) {
                var n = null == a || 'number' == typeof a || 'boolean' == typeof a ? a : r(a),
                    i = t.get(n);
                return (void 0 === i && ((i = e.call(this, a)), t.set(n, i)), i);
            }
            function c(e, t, r) {
                var a = Array.prototype.slice.call(arguments, 3),
                    n = r(a),
                    i = t.get(n);
                return (void 0 === i && ((i = e.apply(this, a)), t.set(n, i)), i);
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
            var m = {
                    create: function () {
                        return new d();
                    },
                },
                p = {
                    variadic: function (e, t) {
                        var r, a;
                        return ((r = t.cache.create()), (a = t.serializer), c.bind(this, e, r, a));
                    },
                    monadic: function (e, t) {
                        var r, a;
                        return ((r = t.cache.create()), (a = t.serializer), s.bind(this, e, r, a));
                    },
                };
            !(function (e) {
                ((e.MISSING_VALUE = 'MISSING_VALUE'), (e.INVALID_VALUE = 'INVALID_VALUE'), (e.MISSING_INTL_API = 'MISSING_INTL_API'));
            })(a || (a = {}));
            var f = (function (e) {
                    function t(t, r, a) {
                        var n = e.call(this, t) || this;
                        return ((n.code = r), (n.originalMessage = a), n);
                    }
                    return (
                        (0, i.__extends)(t, e),
                        (t.prototype.toString = function () {
                            return '[formatjs Error: '.concat(this.code, '] ').concat(this.message);
                        }),
                        t
                    );
                })(Error),
                g = (function (e) {
                    function t(t, r, n, i) {
                        return (
                            e.call(
                                this,
                                'Invalid values for "'.concat(t, '": "').concat(r, '". Options are "').concat(Object.keys(n).join('", "'), '"'),
                                a.INVALID_VALUE,
                                i,
                            ) || this
                        );
                    }
                    return ((0, i.__extends)(t, e), t);
                })(f),
                h = (function (e) {
                    function t(t, r, n) {
                        return e.call(this, 'Value for "'.concat(t, '" must be of type ').concat(r), a.INVALID_VALUE, n) || this;
                    }
                    return ((0, i.__extends)(t, e), t);
                })(f),
                _ = (function (e) {
                    function t(t, r) {
                        return (
                            e.call(this, 'The intl string context variable "'.concat(t, '" was not provided to the string "').concat(r, '"'), a.MISSING_VALUE, r) || this
                        );
                    }
                    return ((0, i.__extends)(t, e), t);
                })(f);
            function v(e) {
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
            })(n || (n = {}));
            var y = (function () {
                function e(t, r, s, c) {
                    var u,
                        d,
                        m = this;
                    if (
                        (void 0 === r && (r = e.defaultLocale),
                        (this.formatterCache = { number: {}, dateTime: {}, pluralRules: {} }),
                        (this.format = function (e) {
                            var t = m.formatToParts(e);
                            if (1 === t.length) return t[0].value;
                            var r = t.reduce(function (e, t) {
                                return (e.length && t.type === n.literal && 'string' == typeof e[e.length - 1] ? (e[e.length - 1] += t.value) : e.push(t.value), e);
                            }, []);
                            return r.length <= 1 ? r[0] || '' : r;
                        }),
                        (this.formatToParts = function (e) {
                            return (function e(t, r, i, o, s, c, u) {
                                if (1 === t.length && (0, l.isLiteralElement)(t[0])) return [{ type: n.literal, value: t[0].value }];
                                for (var d = [], m = 0; m < t.length; m++) {
                                    var p = t[m];
                                    if ((0, l.isLiteralElement)(p)) {
                                        d.push({ type: n.literal, value: p.value });
                                        continue;
                                    }
                                    if ((0, l.isPoundElement)(p)) {
                                        'number' == typeof c && d.push({ type: n.literal, value: i.getNumberFormat(r).format(c) });
                                        continue;
                                    }
                                    var v = p.value;
                                    if (!(s && v in s)) throw new _(v, u);
                                    var y = s[v];
                                    if ((0, l.isArgumentElement)(p)) {
                                        ((y && 'string' != typeof y && 'number' != typeof y) || (y = 'string' == typeof y || 'number' == typeof y ? String(y) : ''),
                                            d.push({ type: 'string' == typeof y ? n.literal : n.object, value: y }));
                                        continue;
                                    }
                                    if ((0, l.isDateElement)(p)) {
                                        var E = 'string' == typeof p.style ? o.date[p.style] : (0, l.isDateTimeSkeleton)(p.style) ? p.style.parsedOptions : void 0;
                                        d.push({ type: n.literal, value: i.getDateTimeFormat(r, E).format(y) });
                                        continue;
                                    }
                                    if ((0, l.isTimeElement)(p)) {
                                        var E = 'string' == typeof p.style ? o.time[p.style] : (0, l.isDateTimeSkeleton)(p.style) ? p.style.parsedOptions : o.time.medium;
                                        d.push({ type: n.literal, value: i.getDateTimeFormat(r, E).format(y) });
                                        continue;
                                    }
                                    if ((0, l.isNumberElement)(p)) {
                                        var E = 'string' == typeof p.style ? o.number[p.style] : (0, l.isNumberSkeleton)(p.style) ? p.style.parsedOptions : void 0;
                                        (E && E.scale && (y *= E.scale || 1), d.push({ type: n.literal, value: i.getNumberFormat(r, E).format(y) }));
                                        continue;
                                    }
                                    if ((0, l.isTagElement)(p)) {
                                        var A = p.children,
                                            I = p.value,
                                            b = s[I];
                                        if ('function' != typeof b) throw new h(I, 'function', u);
                                        var N = b(
                                            e(A, r, i, o, s, c).map(function (e) {
                                                return e.value;
                                            }),
                                        );
                                        (Array.isArray(N) || (N = [N]),
                                            d.push.apply(
                                                d,
                                                N.map(function (e) {
                                                    return { type: 'string' == typeof e ? n.literal : n.object, value: e };
                                                }),
                                            ));
                                    }
                                    if ((0, l.isSelectElement)(p)) {
                                        var R = p.options[y] || p.options.other;
                                        if (!R) throw new g(p.value, y, Object.keys(p.options), u);
                                        d.push.apply(d, e(R.value, r, i, o, s));
                                        continue;
                                    }
                                    if ((0, l.isPluralElement)(p)) {
                                        var R = p.options['='.concat(y)];
                                        if (!R) {
                                            if (!Intl.PluralRules)
                                                throw new f(
                                                    'Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',
                                                    a.MISSING_INTL_API,
                                                    u,
                                                );
                                            var T = i.getPluralRules(r, { type: p.pluralType }).select(y - (p.offset || 0));
                                            R = p.options[T] || p.options.other;
                                        }
                                        if (!R) throw new g(p.value, y, Object.keys(p.options), u);
                                        d.push.apply(d, e(R.value, r, i, o, s, y - (p.offset || 0)));
                                        continue;
                                    }
                                }
                                return d.length < 2
                                    ? d
                                    : d.reduce(function (e, t) {
                                          var r = e[e.length - 1];
                                          return (r && r.type === n.literal && t.type === n.literal ? (r.value += t.value) : e.push(t), e);
                                      }, []);
                            })(m.ast, m.locales, m.formatters, m.formats, e, void 0, m.message);
                        }),
                        (this.resolvedOptions = function () {
                            var e;
                            return { locale: (null == (e = m.resolvedLocale) ? void 0 : e.toString()) || Intl.NumberFormat.supportedLocalesOf(m.locales)[0] };
                        }),
                        (this.getAst = function () {
                            return m.ast;
                        }),
                        (this.locales = r),
                        (this.resolvedLocale = e.resolveLocale(r)),
                        'string' == typeof t)
                    ) {
                        if (((this.message = t), !e.__parse)) throw TypeError('IntlMessageFormat.__parse must be set to process `message` of type `string`');
                        var y = c || {},
                            E = (y.formatters, (0, i.__rest)(y, ['formatters']));
                        this.ast = e.__parse(t, (0, i.__assign)((0, i.__assign)({}, E), { locale: this.resolvedLocale }));
                    } else this.ast = t;
                    if (!Array.isArray(this.ast)) throw TypeError('A message must be provided as a String or AST.');
                    ((this.formats =
                        ((u = e.formats),
                        s
                            ? Object.keys(u).reduce(
                                  function (e, t) {
                                      var r, a;
                                      return (
                                          (e[t] =
                                              ((r = u[t]),
                                              (a = s[t])
                                                  ? (0, i.__assign)(
                                                        (0, i.__assign)((0, i.__assign)({}, r || {}), a || {}),
                                                        Object.keys(r).reduce(function (e, t) {
                                                            return ((e[t] = (0, i.__assign)((0, i.__assign)({}, r[t]), a[t] || {})), e);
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
                                getNumberFormat: o(
                                    function () {
                                        for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                        return new ((e = Intl.NumberFormat).bind.apply(e, (0, i.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: v(d.number), strategy: p.variadic },
                                ),
                                getDateTimeFormat: o(
                                    function () {
                                        for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                        return new ((e = Intl.DateTimeFormat).bind.apply(e, (0, i.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: v(d.dateTime), strategy: p.variadic },
                                ),
                                getPluralRules: o(
                                    function () {
                                        for (var e, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                        return new ((e = Intl.PluralRules).bind.apply(e, (0, i.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: v(d.pluralRules), strategy: p.variadic },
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
                    (e.__parse = l.parse),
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
        29201: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => n });
            var a = r(56018);
            let n = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, a.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        41039: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { Q: () => a }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(a || (a = {})));
        },
        44084: (e, t, r) => {
            'use strict';
            r.d(t, { r: () => i });
            var a = r(23877),
                n = r(74021);
            class i extends n.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= a.c.INFO && this.logToConsole(a.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= a.c.DEBUG && this.logToConsole(a.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= a.c.TRACE && this.logToConsole(a.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= a.c.WARNING && this.logToConsole(a.c.WARNING, e, t), this.sendToErrorBooster(a.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= a.c.ERROR && this.logToConsole(a.c.ERROR, e, t), this.sendToErrorBooster(a.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(a.c.INFO, e, t);
                }
                logToConsole(e, t, r) {
                    if (this.disableLogToConsole) return;
                    let n = a.Q[e];
                    console[n](...this.formatMessage(e, t, r));
                }
                sendToErrorBooster(e, t, r) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: r ? this.obfuscateData({ ...this.additionalData, ...r }) : {} } });
                }
            }
        },
        45700: (e, t) => {
            'use strict';
            var r, a;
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
                })(a || (t.SKELETON_TYPE = a = {})),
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
                    return !!(e && 'object' == typeof e && e.type === a.number);
                }),
                (t.isDateTimeSkeleton = function (e) {
                    return !!(e && 'object' == typeof e && e.type === a.dateTime);
                }),
                (t.createLiteralElement = function (e) {
                    return { type: r.literal, value: e };
                }),
                (t.createNumberElement = function (e, t) {
                    return { type: r.number, value: e, style: t };
                }));
        },
        51072: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => i });
            var a = r(4182),
                n = r(3150);
            let i = (e, t, r) => {
                switch (e) {
                    case n.j.YANDEX:
                        if (t === a.r.RU || t === a.r.KZ || t === a.r.KG) return 'https://ya.ru';
                        return;
                    case n.j.YANDEX_PROJECTS:
                        if (t === a.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case n.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case n.j.COPYRIGHT_HOLDER:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(r);
                    case n.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(r);
                    case n.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case n.j.HELP:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(r);
                    case n.j.PRIVACY_POLICY:
                        if (t === a.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(r);
                    case n.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case n.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case n.j.PAYWALL_CASHBACK_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case n.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case n.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        53470: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { $: () => a }),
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
                })(a || (a = {})));
        },
        54320: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => u });
            var a = r(88800),
                n = r(53548),
                i = r(18755),
                l = r(9492),
                o = r(29595),
                s = r(74965),
                c = r(74773);
            let u = (e, t) => {
                let { notify: r, dismiss: u } = (0, s.l)(),
                    d = (0, n.useRef)(void 0),
                    m = (0, i.c)(() => {
                        var r;
                        (u({ notificationId: d.current }), (d.current = 0));
                        let a = [...(null != (r = e.lastRejectedPagesList) ? r : [])].reverse().filter((t) => {
                            var r;
                            return (null == (r = e.pageStates) ? void 0 : r[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            a.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, n.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !d.current && (d.current = r((0, a.jsx)(l.L, { reloadBlocks: m }), { containerId: o.u.ERROR, autoClose: !1 }));
                }, [u, m, r, e.rejectedPagesCount]);
            };
        },
        55761: (e) => {
            e.exports = {
                root: 'GenreAlbumsPage_root__r_Sts',
                scrollContainer: 'GenreAlbumsPage_scrollContainer__K_v_b',
                important: 'GenreAlbumsPage_important__r3P2T',
                shimmerScrollContainer: 'GenreAlbumsPage_shimmerScrollContainer__IpQeU',
                footer: 'GenreAlbumsPage_footer__vmCiR',
                item: 'GenreAlbumsPage_item__zRzB0',
                content: 'GenreAlbumsPage_content__PRJUm',
                shimmerTitle: 'GenreAlbumsPage_shimmerTitle__UW_D5',
            };
        },
        56018: (e, t, r) => {
            'use strict';
            r.d(t, { C: () => n });
            let a = new Set(Object.values(r(6801).M)),
                n = (e) => 'string' == typeof e && a.has(e);
        },
        59918: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => i });
            var a = r(41039),
                n = r(29201);
            let i = (e) => {
                var t, r, i, l, o;
                return e
                    ? {
                          id: e.id,
                          decomposed:
                              (null == (t = e.decomposed)
                                  ? void 0
                                  : t.map((e) => {
                                        var t;
                                        return {
                                            id: e.id,
                                            name: e.name,
                                            various: e.various || !1,
                                            composer: e.isComposer || !1,
                                            item: e.separator,
                                            available: null == (t = e.isAvailable) || t,
                                            disclaimers: (0, n.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '', type: a.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          derivedColors: { accent: '', average: e.averageColor || '', miniPlayer: '', waveText: '' },
                          available: e.isAvailable,
                          disclaimers: (0, n.H)(e.disclaimers),
                          counts: {
                              directAlbums: (null == (r = e.counts) ? void 0 : r.albums) || 0,
                              alsoAlbums: (null == (i = e.counts) ? void 0 : i.compilations) || 0,
                              tracks: (null == (l = e.counts) ? void 0 : l.tracks) || 0,
                              alsoTracks: 0,
                          },
                          trailer: { available: !!(null == (o = e.trailer) ? void 0 : o.isAvailable) },
                          hasPromotions: !1,
                          genres: [],
                          links: [],
                          ticketsAvailable: !1,
                          ratings: { week: 0, month: 0, day: 0 },
                          composer: e.isComposer || !1,
                          various: e.various || !1,
                      }
                    : {
                          id: '',
                          name: '',
                          various: !1,
                          composer: !1,
                          decomposed: [],
                          ogImage: '',
                          hasPromotions: !1,
                          genres: [],
                          ticketsAvailable: !1,
                          links: [],
                          ratings: { week: 0, month: 0, day: 0 },
                          counts: { directAlbums: 0, alsoAlbums: 0, tracks: 0, alsoTracks: 0 },
                          available: !1,
                          disclaimers: [],
                      };
            };
        },
        60266: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => l });
            var a = r(88800);
            r(30282);
            var n = r(11006),
                i = r.n(n);
            let l = (e) => {
                let { children: t } = e;
                return (0, a.jsx)('footer', { className: i().empty });
            };
        },
        62293: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => n });
            var a = r(97956);
            let n = (e) => {
                let { checkExperiment: t, getDisclaimerContent: r, getExplicitContent: n, userRegion: i } = e;
                return 'ru' === i && t(a.z.WebNextFooterDisclaimer, 'on') ? r() : n();
            };
        },
        64485: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { _: () => a }),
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
                })(a || (a = {})));
        },
        67317: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { T: () => a }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(a || (a = {})));
        },
        68436: (e, t, r) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }), (t._Parser = t.parse = void 0));
            var a = r(88092);
            ((t.parse = function () {
                throw Error("You're trying to format an uncompiled message with react-intl without parser, please import from 'react-intl' instead");
            }),
                a.__exportStar(r(45700), t),
                (t._Parser = void 0));
        },
        70278: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => n });
            var a = r(59918);
            let n = (e) => {
                var t;
                if (!e)
                    return {
                        id: 0,
                        title: '',
                        availableForOptions: [],
                        availableForPremiumUsers: !0,
                        artists: [],
                        volumes: [],
                        ogImage: '',
                        availablePartially: !1,
                        trackCount: 0,
                        recent: !1,
                        veryImportant: !1,
                        labels: [],
                        metaType: '',
                        availableForMobile: !0,
                    };
                let r = (null == (t = e.artists) ? void 0 : t.map(a.N)) || [];
                return {
                    id: e.id,
                    title: e.title,
                    type: e.type,
                    coverUri: e.coverUri,
                    year: e.year,
                    version: e.version,
                    availableForOptions: e.availableForOptions || [],
                    availableForPremiumUsers: e.availableForPremiumUsers || !0,
                    artists: r,
                    volumes: [],
                    ogImage: e.coverUri || '',
                    availablePartially: !1,
                    trackCount: e.trackCount || 0,
                    recent: !1,
                    veryImportant: !1,
                    labels: [],
                    metaType: '',
                    availableForMobile: !0,
                };
            };
        },
        74021: (e, t, r) => {
            'use strict';
            r.d(t, { q: () => s });
            var a = r(14567),
                n = r(243),
                i = r(4199),
                l = r(33396);
            let o = () => 'SECRET';
            class s {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: r }) {
                    ((this.maxLogLevel = t), (this.secureFields = r), (this.additionalData = e));
                }
                formatMessage(e, t, r = {}, n) {
                    let i,
                        o = String(t instanceof Error && t.stack ? t.stack : t),
                        s = (0, l.A)({ ...this.additionalData, ...r });
                    return (Object.keys(s).length && (i = this.obfuscateData(s)), n) ? `${o} ${a(i)}` : [o, i];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, n.A)(e, t) && (0, i.A)(e, t, o());
                    return e;
                }
            }
        },
        75015: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 96994));
        },
        77451: (e, t, r) => {
            'use strict';
            r.d(t, { Jt: () => i, TF: () => o, hZ: () => l });
            var a = function () {
                return (a =
                    Object.assign ||
                    function (e) {
                        for (var t, r = 1, a = arguments.length; r < a; r++)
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
                    for (var t = {}, r = e ? e.split('; ') : [], a = 0; a < r.length; a++) {
                        var n = r[a].split('='),
                            i = n.slice(1).join('=');
                        '"' === i[0] && (i = i.slice(1, -1));
                        try {
                            t[decodeURIComponent(n[0])] = i.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function l(e, t, r) {
                var i;
                document.cookie =
                    ((i = a({ path: '/' }, r)),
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
            function o(e, t) {
                l(e, '', a(a({}, t), { expires: -1 }));
            }
        },
        78126: (e, t, r) => {
            'use strict';
            r.d(t, { u: () => m });
            var a = r(53548),
                n = r(97342),
                i = r(58779),
                l = r(21450),
                o = r(98504),
                s = r(68573),
                c = r(64179),
                u = r(21646),
                d = r(61647);
            let m = (0, i.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, a.useContext)(l.I),
                    { hash: t } = (0, c.g)(),
                    { screen: r, tab: i } = (0, u.j)(),
                    m = (0, a.useContext)(s.k)?.session,
                    { current: p } = (0, a.useRef)(Symbol()),
                    f = !!r,
                    g = (a) => {
                        if (!e || !m || !r?.pageId || void 0 === t || !f) return !1;
                        let l = {
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            skeletonId: r.skeletonId,
                            viewUuid: r.screenViewUuid,
                            ...(i ?? o.Ve),
                        };
                        return (a ? m.open(p, () => (0, n.Fn)(e, l)) : m.close(p, () => (0, n.PO)(e, l)), !0);
                    },
                    [h, _] = (0, a.useState)(() => ({ session: m, send: g, opened: !1 })),
                    v = h;
                (h.session !== m && _((v = { session: m, send: g, opened: !1 })),
                    (0, a.useInsertionEffect)(() => {
                        f && void 0 !== t && (v.send = g);
                    }, [v, t, f, g]));
                let y = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, a.useEffect)(
                    () => (
                        y(v, !0),
                        () => {
                            (v.opened && y(v, !1), v.session?.release(p));
                        }
                    ),
                    [p, v, y],
                ),
                    (0, a.useEffect)(() => {
                        y(v, !0);
                    }, [v, t, f, y]));
            });
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => h });
            var a = r(88800),
                n = r(65724),
                i = r(61013),
                l = r(53548);
            let o = (e) => {
                    let { style: t, forwardRef: r, context: n, ...i } = e,
                        l = (null == n ? void 0 : n.listAriaLabel) || void 0,
                        o = (null == n ? void 0 : n.listRole) || 'region';
                    return (0, a.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: o, 'aria-label': l, style: { ...t }, ref: r, ...i });
                },
                s = (0, l.forwardRef)((e, t) => (0, a.jsx)(o, { forwardRef: t, ...e }));
            var c = r(16434),
                u = r.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: r, withFooter: i, withHeader: l, withForceScroll: o, ...s } = e;
                    return (0, a.jsx)('div', {
                        className: (0, n.$)(u().scroller, { [u().scroller_withFooter]: i, [u().scroller_withHeader]: l, [u().scroller_withForceScroll]: o }),
                        style: { ...t },
                        ref: r,
                        ...s,
                        tabIndex: -1,
                    });
                },
                m = (0, l.forwardRef)((e, t) => (0, a.jsx)(d, { forwardRef: t, ...e }));
            var p = r(11689),
                f = r(75151);
            let g = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: n,
                            debounceDurationInMs: i = 100,
                            totalCount: o = 0,
                            shouldTriggerRangeChangedOn: s = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [m, g] = (0, l.useState)(null),
                        h = (0, l.useMemo)(
                            () =>
                                (0, p.A)((e) => {
                                    if ((null == n || n(e), s.length > 0 && g(e), t && r)) {
                                        let a = Math.floor(e.endIndex / t) + 1,
                                            n = Math.floor(e.startIndex / t);
                                        for (let e = n; e < a; e++) r(e);
                                    }
                                }, i),
                            [i, n, t, r, s],
                        );
                    (0, l.useEffect)(() => {
                        s.length > 0 && m && h(m);
                    }, s);
                    let _ = (0, l.useMemo)(() => {
                        if (c)
                            return (0, p.A)((e) => {
                                c(e);
                            }, i);
                    }, [c, i]);
                    return (0, a.jsx)(f.sN, { ref: u, rangeChanged: h, totalCount: o, endReached: _, ...d });
                },
                h = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: o,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: p,
                            listClassName: f,
                            overscan: h = 700,
                            pageSize: _ = 20,
                            totalCount: v,
                            totalRequests: y,
                            debounceDurationInMs: E,
                            initialItemCount: A,
                            minInitialItemCount: I = 20,
                            handleRef: b,
                            alwaysShowScrollbar: N = !1,
                            testId: R,
                            isMobileLayout: T = !1,
                            shouldTriggerRangeChangedOn: L,
                            ...O
                        } = e,
                        [S, x] = (0, l.useState)(!1),
                        C = (0, l.useMemo)(
                            () =>
                                (0, i.A)((e) => {
                                    x(e);
                                }, 100),
                            [],
                        ),
                        P = (0, l.useMemo)(() => {
                            var e, t;
                            return T
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : s,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : s,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, y, T]),
                        j = A ? Math.min(A, I) : void 0;
                    return (0, a.jsxs)('div', {
                        className: (0, n.$)(u().root, { [u().root_scrolling]: S || N, [u().root_notScrolling]: !S && !N }, t),
                        'data-test-id': R,
                        children: [
                            T && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, a.jsx)(g, {
                                overscan: h,
                                components: P,
                                listClassName: f,
                                itemClassName: d,
                                isScrolling: C,
                                itemContent: p,
                                scrollerRef: b,
                                totalCount: v,
                                pageSize: _,
                                onPageHandler: o,
                                onRangeHandler: c,
                                debounceDurationInMs: E,
                                initialItemCount: j,
                                shouldTriggerRangeChangedOn: L,
                                ...O,
                            }),
                            T && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
                };
        },
        88333: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { _: () => a }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(a || (a = {})));
        },
        88349: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => a });
            let a = (e) => {
                let t = e?.split(':')[0];
                return (t?.includes('.') && t?.split('.').pop()) || '';
            };
        },
        94144: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => n, P: () => i });
            var a = r(53548);
            let n = (0, a.createContext)(null),
                i = () => (0, a.useContext)(n);
        },
        96994: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { default: () => $ }));
            var a = r(88800),
                n = r(53548),
                i = r(58390),
                l = r(65724),
                o = r(84961),
                s = r(50987),
                c = r(80822),
                u = r(94394),
                d = r(37848),
                m = r(31266),
                p = r(17392),
                f = r(97674),
                g = r(14847),
                h = r(10079),
                _ = r(69630),
                v = r(64284),
                y = r(98427),
                E = r(46422),
                A = r(44230),
                I = r(37670),
                b = r(34961),
                N = r(53892),
                R = r(72288),
                T = r(54320),
                L = r(98904),
                O = r(60266),
                S = r(93317),
                x = r(37770),
                C = r(79418),
                P = r(25354),
                j = r(30144),
                k = r(324),
                D = r(46511),
                M = r(13012),
                w = r(57297),
                F = r(2218),
                U = r(77863),
                Y = r(45383),
                G = r(40883);
            async function B(e, t) {
                let { locale: r, fullUrl: a, url: n, tld: i, host: l } = t,
                    o = await (0, D.W)(r),
                    s = e.title.fullTitle,
                    c = o({ id: 'metadata.genre-title' }, { genreTitle: s }),
                    u = (0, G.f)({ genreTitle: s, messageFormatter: o }),
                    d = new URL(''.concat('', '/meta/og-image.png'), 'https://'.concat(l)).href;
                return {
                    title: c,
                    description: u,
                    openGraph: (0, w.i)({
                        ogTitle: (0, M.N)(s),
                        ogDescription: u,
                        fullUrl: null != a ? a : '',
                        locale: r,
                        siteName: o({ id: 'metadata.yandex-music' }),
                        ogImage: d,
                    }),
                    twitter: (0, F.H)({ cardType: U.W.APP, title: c, url: null != n ? n : '', appName: o({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, k.X)({
                        additional: { tld: i, url: null != n ? n : '', fullUrl: null != a ? a : '', host: l },
                        appName: o({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, Y.S)('/genre/:metatagId/albums', t.tld, { params: { metatagId: e.id } }),
                };
            }
            var H = r(70278),
                W = r(55761),
                V = r.n(W);
            let X = (0, o.PA)((e) => {
                let { metatagId: t, preloadedMeta: r } = e,
                    { albumsSubpage: o } = (0, b.s)(N.n.GENRE),
                    {
                        settings: { isMobile: k },
                    } = (0, R.g)(),
                    { formatMessage: D } = (0, s.A)(),
                    { contentScrollRef: M, setContentScrollRef: w } = (0, A.g)(),
                    F = (0, E.W)(),
                    U = (0, n.useCallback)(
                        (e) => {
                            t && o.getData({ metatagId: t, page: e, pageSize: P.cM });
                        },
                        [o, t],
                    );
                ((0, T.X)(o.pagesLoader, U),
                    (0, n.useEffect)(
                        () => () => {
                            o.reset();
                        },
                        [o],
                    ),
                    o.isNotFound && (0, i.notFound)(),
                    (0, I.J)(o.isResolved),
                    ((e) => {
                        let { fullscreenVideoPlayer: t } = (0, R.g)(),
                            r = null == e ? void 0 : e.fullTitle,
                            a = null == e ? void 0 : e.isResolved,
                            i = null == e ? void 0 : e.pagesLoader.isInitialRequestRejected,
                            l = (0, n.useCallback)(
                                (t) =>
                                    i
                                        ? {}
                                        : e && a && r
                                          ? B(
                                                ((e) => {
                                                    var t, r, a;
                                                    return {
                                                        id: '',
                                                        title: { title: '', fullTitle: e.fullTitle || '' },
                                                        albums: e.items.map(H.f),
                                                        pager: {
                                                            page: (null == (t = e.pagesLoader.pager) ? void 0 : t.page) || 0,
                                                            perPage: (null == (r = e.pagesLoader.pager) ? void 0 : r.perPage) || 0,
                                                            total: (null == (a = e.pagesLoader.pager) ? void 0 : a.total) || 0,
                                                        },
                                                    };
                                                })(e),
                                                t,
                                            )
                                          : void 0,
                                [e, r, a, i],
                            );
                        (0, j.C)(t.modal.isOpened ? null : l);
                    })(o));
                let Y = (0, n.useMemo)(() => ({ Footer: () => (0, a.jsx)(O.A, { children: (0, a.jsx)(L.w, { className: V().footer }) }) }), []);
                if ((t && o.isNeededToLoad && (0, n.use)(o.getData({ preloadedMeta: r, metatagId: t, page: 0, pageSize: P.cM })), o.isSomethingWrong))
                    return (0, a.jsx)(g.SomethingWentWrong, {});
                let G = o.isShimmerVisible ? 20 : o.totalCount;
                return (0, a.jsx)(d.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: c.AppScreen.GenreAlbums,
                    mainObjectType: c.DomainObjectType.MetaTag,
                    mainObjectId: t,
                    pageIdForFrom: y.b.GENRE_ALBUMS,
                    children: (0, a.jsx)(_.h, {
                        scrollElement: M,
                        outerTitle: o.fullTitle,
                        children: (0, a.jsxs)('div', {
                            className: V().root,
                            'data-test-id': p.Xk.genre.GENRE_ALBUMS_PAGE,
                            children: [
                                (0, a.jsx)(S.Y, {
                                    variant: S.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: F.canBack,
                                    children: (0, a.jsx)(f.t, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: o.fullTitle }),
                                }),
                                (0, a.jsx)(m.F, {
                                    blockId: v.U.ALBUMS,
                                    blockType: v.U.ALBUMS,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: o.totalCount,
                                    children: (0, a.jsx)(C.$, {
                                        className: (0, l.$)(V().scrollContainer, V().important),
                                        customComponents: Y,
                                        itemContentCallback: (e) => {
                                            let t = o.items[e],
                                                r = D({ id: 'loading-messages.entity-is-loading' }, { entityName: D({ id: 'entity-names.album' }) });
                                            return t
                                                ? (0, a.jsx)(
                                                      u.B,
                                                      {
                                                          objectType: t.mainObjectType,
                                                          objectId: String(t.id),
                                                          objectPosX: 1,
                                                          objectPosY: e + 1,
                                                          children: (0, a.jsx)(h.a, { playbackBlockId: '', album: t, contentLinesCount: 4 }),
                                                      },
                                                      t.id,
                                                  )
                                                : (0, a.jsx)(x.V, { 'aria-label': r, linesCount: 4 });
                                        },
                                        totalCount: G,
                                        initialItemCount: G,
                                        onGetDataByPage: U,
                                        pageSize: P.cM,
                                        totalRequests: o.requestsCount,
                                        listClassName: V().content,
                                        itemClassName: V().item,
                                        handleRef: w,
                                        context: { listAriaLabel: D({ id: 'mixes.albums-list' }, { genreName: o.fullTitle || '' }) },
                                        isMobileLayout: k,
                                        useWindowScroll: k,
                                    }),
                                }),
                            ],
                        }),
                    }),
                });
            });
            var K = r(1952),
                z = r(1698);
            let J = () => {
                    let e = (0, E.W)(),
                        { formatMessage: t } = (0, s.A)(),
                        r = t({ id: 'loading-messages.entity-is-loading' }, { entityName: t({ id: 'entity-names.album' }) });
                    return (0, a.jsx)(_.h, {
                        scrollElement: null,
                        children: (0, a.jsxs)('div', {
                            className: V().root,
                            children: [
                                (0, a.jsx)(S.Y, {
                                    variant: S.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: e.canBack,
                                    children: (0, a.jsx)(K.W, { className: V().shimmerTitle, radius: 'l' }),
                                }),
                                (0, a.jsx)('div', {
                                    className: (0, l.$)(V().scrollContainer, V().important, V().shimmerScrollContainer),
                                    children: (0, a.jsx)('div', {
                                        className: V().content,
                                        children: (0, a.jsx)(z.e, { isActive: !0, itemClassName: V().item, 'aria-label': r, linesCount: 4, count: 20 }),
                                    }),
                                }),
                            ],
                        }),
                    });
                },
                $ = () => {
                    let e = (0, i.useSearchParams)().get('metatagId');
                    return (e || (0, i.notFound)(), (0, a.jsx)(n.Suspense, { fallback: (0, a.jsx)(J, {}), children: (0, a.jsx)(X, { metatagId: e }) }));
                };
        },
        98904: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => R });
            var a = r(88800),
                n = r(65724),
                i = r(84961),
                l = r(50987),
                o = r(30282),
                s = r(94144),
                c = r(51072),
                u = r(3150);
            let d = (e) => {
                let { formatMessage: t, language: r, tld: a, year: n } = e;
                return {
                    year: n,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, a, r) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, a, r) },
                };
            };
            var m = r(62293),
                p = r(99839);
            let f = (e) => e(new Date(), (0, p.m)());
            var g = r(51611),
                h = r(72288),
                _ = r(11006),
                v = r.n(_),
                y = r(17392),
                E = r(24767),
                A = r(91292);
            let I = (e) => {
                    let { className: t, data: r } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, n.$)(v().copyrights, t),
                        'data-test-id': y.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, a.jsxs)(E.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: v().text,
                                children: [
                                    '\xa9 ',
                                    r.year,
                                    ' \xa0',
                                    (0, a.jsx)(A.N, {
                                        target: '_blank',
                                        href: r.yandexMusic.url,
                                        className: (0, n.$)(v().copyrightLink, v().yandexMusicLink),
                                        'data-test-id': y.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: r.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, a.jsx)(E.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, a.jsx)(A.N, {
                                target: '_blank',
                                href: r.yandexProjects.url,
                                className: v().copyrightLink,
                                'data-test-id': y.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: r.yandexProjects.title,
                            }),
                        ],
                    });
                },
                b = (e) => {
                    let { disclaimer: t, links: r } = e;
                    return (0, a.jsxs)('div', {
                        className: v().links,
                        children: [
                            (0, a.jsx)('ol', {
                                className: v().list,
                                'data-test-id': y.S7.FOOTER_LINKS_LIST,
                                children: r.map((e) => {
                                    let { id: t, title: r, url: n } = e;
                                    return (0, a.jsx)(
                                        'li',
                                        {
                                            className: v().item,
                                            children: (0, a.jsx)(A.N, { target: '_blank', href: n, className: v().link, 'data-test-id': y.S7.FOOTER_LINK, children: r }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, a.jsx)(E.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: v().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': y.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                N = (e) => {
                    let { className: t, data: r } = e;
                    return (0, a.jsxs)('footer', {
                        className: (0, n.$)(v().root, v().important, t),
                        'data-test-id': y.S7.FOOTER,
                        children: [(0, a.jsx)(b, { links: r.links, disclaimer: r.disclaimer }), (0, a.jsx)(I, { data: r.copyrights })],
                    });
                };
            (0, i.PA)((e) => {
                let { className: t } = e,
                    { location: r } = (0, h.g)(),
                    { formatDate: n, formatMessage: i } = (0, l.A)(),
                    { language: o } = (0, g.h)(),
                    s = d({ formatMessage: i, language: o, tld: r.tld, year: f(n) });
                return (0, a.jsx)(I, { className: t, data: s });
            });
            let R = (0, i.PA)((e) => {
                var t;
                let { className: r } = e,
                    { experiments: i, location: p, user: _ } = (0, h.g)(),
                    { formatDate: y, formatMessage: E } = (0, l.A)(),
                    { isEnabled: A } = null != (t = (0, s.P)()) ? t : {},
                    { language: I } = (0, g.h)(),
                    b = ((e) => {
                        let { checkExperiment: t, formatMessage: r, isWebApplication: a, language: n, tld: i, userRegion: l, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: r, tld: a, language: n, userRegion: i } = e,
                                    l = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, a, n) },
                                    o = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, a, n) },
                                    s = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, a, n) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, a, n),
                                    },
                                    m = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, a, n) },
                                    p = [l, s, d];
                                return (r && 'ru' === i && p.push(o), p.push(m), p);
                            })({ formatMessage: r, isWebApplication: a, language: n, tld: i, userRegion: l }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => r({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => r({ id: 'footer.explicit-content' }),
                                userRegion: l,
                            }),
                            copyrights: d({ formatMessage: r, language: n, tld: i, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => i.checkExperiment(e, t),
                        formatMessage: E,
                        isWebApplication: o.$3,
                        tld: p.tld,
                        language: I,
                        userRegion: _.account.data.userSessionRegionIso,
                        year: f(y),
                    });
                return (0, a.jsx)(N, { className: (0, n.$)({ [v().root_withOffsetForDeeplink]: A }, r), data: b });
            });
        },
        99839: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => a });
            let a = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 1191, 3776, 1568, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 9306, 2837, 5200, 1424,
                3317, 5847, 2591, 3291, 79, 9318, 763, 2670, 7358,
            ],
            () => e((e.s = 75015)),
        ),
            (_N_E = e.O()));
    },
]);

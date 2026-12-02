(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8373],
    {
        4638: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => l });
            var r = n(53548),
                i = n(92009),
                o = n(67890),
                s = n(59886),
                a = n(84429);
            let l = (0, i.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, s.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)(() => {
                    n?.started();
                });
            });
        },
        4653: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => s });
            var r = n(95982),
                i = Object.defineProperty,
                o = (e, t, n) => (
                    ((e, t, n) => (t in e ? i(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : (e[t] = n)))(e, 'symbol' != typeof t ? t + '' : t, n),
                    n
                );
            class s {
                constructor({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: t }) {
                    (o(this, 'brandLangs'),
                        o(this, 'brandDefaultLang'),
                        o(this, 'regionLangs'),
                        o(this, 'enableWideLanguageSelectWithBrandLangs'),
                        (this.brandLangs = e.langs),
                        (this.brandDefaultLang = e.defaultLang),
                        (this.regionLangs = e.regionLangs),
                        (this.enableWideLanguageSelectWithBrandLangs = t));
                }
                static parseAcceptLanguage(e) {
                    return r.parse(e).map(({ code: e }) => e);
                }
                getLang({ regionIsoName: e, urlLang: t, cookieLang: n, acceptLangs: r }) {
                    var i, o, s;
                    let a = e ? (null == (i = this.regionLangs) ? void 0 : i[e]) : void 0,
                        l = this.enableWideLanguageSelectWithBrandLangs ? this.brandLangs : null != (o = null == a ? void 0 : a.langs) ? o : this.brandLangs,
                        c = null != (s = null == a ? void 0 : a.defaultLang) ? s : this.brandDefaultLang;
                    return this.selectLang({ supportedLangs: l, defaultLang: c, urlLang: t, cookieLang: n, acceptLangs: r });
                }
                intersect(e, t) {
                    let n = new Set(t);
                    return e.filter((e) => n.has(e));
                }
                selectLang({ supportedLangs: e, defaultLang: t, urlLang: n, cookieLang: r, acceptLangs: i }) {
                    if ('string' == typeof n && e.includes(n)) return n;
                    let o = null != i ? i : [],
                        s = r ? [r, ...o] : o,
                        a = this.intersect(s, e)[0];
                    return void 0 !== a ? a : t;
                }
            }
        },
        14567: (e, t) => {
            (e.exports = function (e, t, r, i) {
                return JSON.stringify(e, n(t, i), r);
            }).getSerialize = n;
            function n(e, t) {
                var n = [],
                    r = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return n[0] === t ? '[Circular ~]' : '[Circular ~.' + r.slice(0, n.indexOf(t)).join('.') + ']';
                        }),
                    function (i, o) {
                        if (n.length > 0) {
                            var s = n.indexOf(this);
                            (~s ? n.splice(s + 1) : n.push(this), ~s ? r.splice(s, 1 / 0, i) : r.push(i), ~n.indexOf(o) && (o = t.call(this, i, o)));
                        } else n.push(o);
                        return null == e ? o : e.call(this, i, o);
                    }
                );
            }
        },
        15816: (e, t, n) => {
            'use strict';
            n.d(t, { u: () => p });
            var r = n(53548),
                i = n(32384),
                o = n(92009),
                s = n(90796),
                a = n(6890),
                l = n(62939),
                c = n(19025),
                u = n(58096),
                d = n(84429);
            let p = (0, o.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(s.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: o } = (0, u.j)(),
                    p = (0, r.useContext)(l.k)?.session,
                    { current: h } = (0, r.useRef)(Symbol()),
                    g = !!n,
                    f = (r) => {
                        if (!e || !p || !n?.pageId || void 0 === t || !g) return !1;
                        let s = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(o ?? a.Ve),
                        };
                        return (r ? p.open(h, () => (0, i.Fn)(e, s)) : p.close(h, () => (0, i.PO)(e, s)), !0);
                    },
                    [b, m] = (0, r.useState)(() => ({ session: p, send: f, opened: !1 })),
                    v = b;
                (b.session !== p && m((v = { session: p, send: f, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        g && void 0 !== t && (v.send = f);
                    }, [v, t, g, f]));
                let y = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        y(v, !0),
                        () => {
                            (v.opened && y(v, !1), v.session?.release(h));
                        }
                    ),
                    [h, v, y],
                ),
                    (0, r.useEffect)(() => {
                        y(v, !0);
                    }, [v, t, g, y]));
            });
        },
        23877: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { Q: () => i, c: () => r }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(r || (r = {})));
            let i = { [r.ERROR]: 'error', [r.WARNING]: 'warn', [r.INFO]: 'info', [r.DEBUG]: 'debug', [r.TRACE]: 'trace' };
        },
        42824: (e, t, n) => {
            'use strict';
            (n.d(t, { s: () => k }), n(4653));
            function r(e, t, n) {
                return ((t = s(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : (e[t] = n), e);
            }
            function i(e, t) {
                return (
                    (function (e) {
                        if (Array.isArray(e)) return e;
                    })(e) ||
                    (function (e, t) {
                        var n = null == e ? null : ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
                        if (null != n) {
                            var r,
                                i,
                                o,
                                s,
                                a = [],
                                l = !0,
                                c = !1;
                            try {
                                if (((o = (n = n.call(e)).next), 0 === t)) {
                                    if (Object(n) !== n) return;
                                    l = !1;
                                } else for (; !(l = (r = o.call(n)).done) && (a.push(r.value), a.length !== t); l = !0);
                            } catch (e) {
                                ((c = !0), (i = e));
                            } finally {
                                try {
                                    if (!l && null != n.return && ((s = n.return()), Object(s) !== s)) return;
                                } finally {
                                    if (c) throw i;
                                }
                            }
                            return a;
                        }
                    })(e, t) ||
                    (function (e, t) {
                        if (e) {
                            if ('string' == typeof e) return o(e, t);
                            var n = Object.prototype.toString.call(e).slice(8, -1);
                            if (('Object' === n && e.constructor && (n = e.constructor.name), 'Map' === n || 'Set' === n)) return Array.from(e);
                            if ('Arguments' === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return o(e, t);
                        }
                    })(e, t) ||
                    (function () {
                        throw TypeError(
                            'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                        );
                    })()
                );
            }
            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r;
            }
            function s(e) {
                var t = (function (e, t) {
                    if ('object' != typeof e || null === e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || 'default');
                        if ('object' != typeof r) return r;
                        throw TypeError('@@toPrimitive must return a primitive value.');
                    }
                    return ('string' === t ? String : Number)(e);
                })(e, 'string');
                return 'symbol' == typeof t ? t : String(t);
            }
            function a(e, t) {
                var n,
                    r,
                    i = c(e, t, 'get');
                return ((n = e), (r = i).get ? r.get.call(n) : r.value);
            }
            function l(e, t, n) {
                var r = c(e, t, 'set');
                return (
                    (function (e, t, n) {
                        if (t.set) t.set.call(e, n);
                        else {
                            if (!t.writable) throw TypeError('attempted to set read only private field');
                            t.value = n;
                        }
                    })(e, r, n),
                    n
                );
            }
            function c(e, t, n) {
                if (!t.has(e)) throw TypeError('attempted to ' + n + ' private field on non-instance');
                return t.get(e);
            }
            function u(e, t, n) {
                if (!t.has(e)) throw TypeError('attempted to get private field on non-instance');
                return n;
            }
            function d(e, t) {
                if (t.has(e)) throw TypeError('Cannot initialize the same private elements twice on an object');
            }
            function p(e, t, n) {
                (d(e, t), t.set(e, n));
            }
            function h(e, t) {
                (d(e, t), t.add(e));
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
            !(function (e) {
                try {
                    RegExp('(?<! cu)bot').test('dangerbot');
                } catch (t) {
                    return e;
                }
                [
                    ['bot', '(?<! cu)bot'],
                    ['google', '(?<! (?:channel/|google/))google(?!(app|/google| pixel))'],
                    ['http', '(?<!(?:lib))http'],
                    ['java', 'java(?!;)'],
                    ['search', '(?<! ya(?:yandex)?)search'],
                ].forEach(function (t) {
                    var n = i(t, 2),
                        r = n[0],
                        o = n[1],
                        s = e.lastIndexOf(r);
                    ~s && e.splice(s, 1, o);
                });
            })(g);
            var f = new WeakMap(),
                b = new WeakMap(),
                m = new WeakSet(),
                v = new WeakSet();
            function y() {
                l(this, b, RegExp(a(this, f).join('|'), 'i'));
            }
            function w(e) {
                return a(this, f).indexOf(e.toLowerCase());
            }
            new ((function () {
                var e;
                function t(e) {
                    var n = this;
                    if (!(this instanceof t)) throw TypeError('Cannot call a class as a function');
                    return (
                        h(this, v),
                        h(this, m),
                        p(this, f, { writable: !0, value: void 0 }),
                        p(this, b, { writable: !0, value: void 0 }),
                        l(this, f, e || g.slice()),
                        u(this, m, y).call(this),
                        Object.defineProperties(
                            function (e) {
                                return n.test(e);
                            },
                            Object.entries(Object.getOwnPropertyDescriptors(t.prototype)).reduce(function (e, t) {
                                var o = i(t, 2),
                                    s = o[0],
                                    a = o[1];
                                return (
                                    'function' == typeof a.value && Object.assign(e, r({}, s, { value: n[s].bind(n) })),
                                    'function' == typeof a.get &&
                                        Object.assign(
                                            e,
                                            r({}, s, {
                                                get: function () {
                                                    return n[s];
                                                },
                                            }),
                                        ),
                                    e
                                );
                            }, {}),
                        )
                    );
                }
                return (
                    (e = [
                        {
                            key: 'pattern',
                            get: function () {
                                return new RegExp(a(this, b));
                            },
                        },
                        {
                            key: 'test',
                            value: function (e) {
                                return !!e && a(this, b).test(e);
                            },
                        },
                        {
                            key: 'find',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '',
                                    t = e.match(a(this, b));
                                return t && t[0];
                            },
                        },
                        {
                            key: 'matches',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                return a(this, f).filter(function (t) {
                                    return RegExp(t, 'i').test(e);
                                });
                            },
                        },
                        {
                            key: 'clear',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                this.exclude(this.matches(e));
                            },
                        },
                        {
                            key: 'extend',
                            value: function () {
                                var e = this,
                                    t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                                ([].push.apply(
                                    a(this, f),
                                    t
                                        .filter(function (t) {
                                            return -1 === u(e, v, w).call(e, t);
                                        })
                                        .map(function (e) {
                                            return e.toLowerCase();
                                        }),
                                ),
                                    u(this, m, y).call(this));
                            },
                        },
                        {
                            key: 'exclude',
                            value: function () {
                                for (var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = e.length; t--;) {
                                    var n = u(this, v, w).call(this, e[t]);
                                    n > -1 && a(this, f).splice(n, 1);
                                }
                                u(this, m, y).call(this);
                            },
                        },
                        {
                            key: 'spawn',
                            value: function (e) {
                                return new t(e || a(this, f));
                            },
                        },
                    ]),
                    (function (e, t) {
                        for (var n = 0; n < t.length; n++) {
                            var r = t[n];
                            ((r.enumerable = r.enumerable || !1), (r.configurable = !0), 'value' in r && (r.writable = !0), Object.defineProperty(e, s(r.key), r));
                        }
                    })(t.prototype, e),
                    Object.defineProperty(t, 'prototype', { writable: !1 }),
                    t
                );
            })())();
            let k = 'funtech-lang';
        },
        44084: (e, t, n) => {
            'use strict';
            n.d(t, { r: () => o });
            var r = n(23877),
                i = n(74021);
            class o extends i.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= r.c.INFO && this.logToConsole(r.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= r.c.DEBUG && this.logToConsole(r.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= r.c.TRACE && this.logToConsole(r.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= r.c.WARNING && this.logToConsole(r.c.WARNING, e, t), this.sendToErrorBooster(r.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= r.c.ERROR && this.logToConsole(r.c.ERROR, e, t), this.sendToErrorBooster(r.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(r.c.INFO, e, t);
                }
                logToConsole(e, t, n) {
                    if (this.disableLogToConsole) return;
                    let i = r.Q[e];
                    console[i](...this.formatMessage(e, t, n));
                }
                sendToErrorBooster(e, t, n) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: n ? this.obfuscateData({ ...this.additionalData, ...n }) : {} } });
                }
            }
        },
        45149: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => l });
            var r = n(53548),
                i = n(92009),
                o = n(67890),
                s = n(59886),
                a = n(84429);
            let l = (0, i.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: i = !0, onVisibilityChange: l, threshold: c = 0.8 } = e,
                    u = (0, o.N)(),
                    d = (0, s.w)(),
                    p = d?.object,
                    h = d?.block.claimLoadedSession,
                    g = !!d,
                    f = (0, a.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? u.createBlockReporter(d.snapshot) : null)),
                    b = (0, r.useRef)(t),
                    m = (0, r.useRef)(l),
                    [v, y] = (0, r.useState)(null),
                    w = (0, a.c)((e) => y(e));
                ((b.current = t), (m.current = l));
                let k = !!t;
                return (
                    (0, r.useEffect)(() => {
                        if (!i || !v || !p || 'string' != typeof p.scope.objectId || !h || !g || (!k && !v.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            r = null,
                            o = null,
                            s = () => {
                                o && (clearTimeout(o), (o = null));
                                let e = t?.hide();
                                (p.activeViewSession === t && (p.activeViewSession = null), (t = null), e && (r?.hidden({ viewUuid: e }), m.current?.(!1)), (r = null));
                            },
                            a = (
                                b.current ??
                                ((e, t, n) => {
                                    let r = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!r) throw Error('IntersectionObserver is not available');
                                    return new r(e, t);
                                })
                            )(
                                (i) => {
                                    e ||
                                        i.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void s();
                                            o ||
                                                t?.isVisible ||
                                                (o = setTimeout(() => {
                                                    o = null;
                                                    let e = f(p, h);
                                                    if (!e) return;
                                                    ((t ??= h() ?? p.viewSession), (p.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((r = e), e.showed({ viewUuid: n }), m.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                v,
                            );
                        return (
                            a.observe(v),
                            () => {
                                ((e = !0), s(), a.unobserve(v), a.disconnect());
                            }
                        );
                    }, [v, h, p, n, i, k, c, g, f]),
                    w
                );
            });
        },
        59886: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => u });
            var r = n(53548),
                i = n(25356),
                o = n(905),
                s = n(69952),
                a = n(62939),
                l = n(55490),
                c = n(6890);
            let u = () => {
                let e = (0, r.useContext)(a.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, r.useContext)(l.F) ?? c.Ve,
                    u = (0, r.useContext)(o.S),
                    d = (0, r.useContext)(i.p),
                    p = (0, r.useContext)(s.l),
                    h = (0, r.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: p?.scope ?? null, screen: t, tab: n } : null), [d, u, p, t, n]);
                return (0, r.useMemo)(() => (d && h ? { block: d, object: p, snapshot: h } : null), [d, p, h]);
            };
        },
        65338: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => h });
            var r = n(88800),
                i = n(53548),
                o = n(62939),
                s = n(92009),
                a = n(67890),
                l = n(7356),
                c = n(32384),
                u = n(19025);
            let d = new WeakMap();
            class p {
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
                        d.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                n = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                r = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && r());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), r());
                                },
                            };
                        })();
                    (d.set(t, n), (this.queue = n));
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
            let h = (0, s.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let s = (0, a.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === l.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [h, g] = (0, i.useState)(() => {
                            let e = new p(s.createScreenSession().screenViewUuid, s);
                            return { client: s, input: n, isReady: d, scope: d ? s.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: r }) => {
                            let { hash: o } = (0, u.g)(),
                                s = (0, i.useRef)(void 0);
                            (0, i.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === s.current) {
                                    let { href: e, search: t } = window.location;
                                    s.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let i = s.current;
                                i &&
                                    n &&
                                    o &&
                                    ((s.current = null),
                                    (0, c.ID)(e, {
                                        pageId: l.AppScreen.Link,
                                        from: l.AppScreen.Link,
                                        to: r,
                                        hash: o,
                                        deepLink: i,
                                        entityType: l.EntityTypes.Deeplink,
                                        entityId: l.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, o, n, r]);
                        })({ client: s, enabled: t, isScreenReady: d, to: n.pageId }),
                        h.client !== s || h.input.pageId !== n.pageId || h.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new p(s.createScreenSession().screenViewUuid, s),
                            i = { client: s, input: n, isReady: d, scope: d ? s.createScreenScope(n, t) : null, session: t };
                        return (g(i), (0, r.jsx)(o.k, { value: i, children: e }));
                    }
                    if (
                        h.isReady !== d ||
                        h.input.mainObjectType !== n.mainObjectType ||
                        h.input.mainObjectId !== n.mainObjectId ||
                        h.input.displayReasonId !== n.displayReasonId ||
                        h.input.pageIdForFrom !== n.pageIdForFrom ||
                        h.input.pagePlacement !== n.pagePlacement ||
                        h.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...h, input: n, isReady: d, scope: d ? s.createScreenScope(n, h.session) : null };
                        return (g(t), (0, r.jsx)(o.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(o.k, { value: h, children: e });
                },
            );
        },
        67618: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => l });
            var r = n(53548),
                i = n(92009),
                o = n(67890),
                s = n(59886),
                a = n(84429);
            let l = (0, i.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, s.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        74021: (e, t, n) => {
            'use strict';
            n.d(t, { q: () => l });
            var r = n(14567),
                i = n(243),
                o = n(62151),
                s = n(33396);
            let a = () => 'SECRET';
            class l {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: n }) {
                    ((this.maxLogLevel = t), (this.secureFields = n), (this.additionalData = e));
                }
                formatMessage(e, t, n = {}, i) {
                    let o,
                        a = String(t instanceof Error && t.stack ? t.stack : t),
                        l = (0, s.A)({ ...this.additionalData, ...n });
                    return (Object.keys(l).length && (o = this.obfuscateData(l)), i) ? `${a} ${r(o)}` : [a, o];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, i.A)(e, t) && (0, o.A)(e, t, a());
                    return e;
                }
            }
        },
        94159: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => d });
            var r = n(53548),
                i = n(32384),
                o = n(92009),
                s = n(90796),
                a = n(6890),
                l = n(19025),
                c = n(58096),
                u = n(84429);
            let d = (0, o.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(s.I),
                    { hash: t } = (0, l.g)(),
                    { screen: n, tab: o } = (0, c.j)();
                return (0, u.c)((r) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, i.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(o ?? a.Ve),
                        });
                });
            });
        },
        95982: (e) => {
            var t = /((([a-zA-Z]+(-[a-zA-Z0-9]+){0,2})|\*)(;q=[0-1](\.[0-9]+)?)?)*/g;
            function n(e) {
                return (e || '')
                    .match(t)
                    .map(function (e) {
                        if (e) {
                            var t = e.split(';'),
                                n = t[0].split('-'),
                                r = 3 === n.length;
                            return { code: n[0], script: r ? n[1] : null, region: r ? n[2] : n[1], quality: t[1] ? parseFloat(t[1].split('=')[1]) : 1 };
                        }
                    })
                    .filter(function (e) {
                        return e;
                    })
                    .sort(function (e, t) {
                        return t.quality - e.quality;
                    });
            }
            ((e.exports.parse = n),
                (e.exports.pick = function (e, t, r) {
                    if (((r = r || {}), !e || !e.length || !t)) return null;
                    'string' == typeof t && (t = n(t));
                    for (
                        var i = e.map(function (e) {
                                var t = e.split('-'),
                                    n = 3 === t.length;
                                return { code: t[0], script: n ? t[1] : null, region: n ? t[2] : t[1] };
                            }),
                            o = 0;
                        o < t.length;
                        o++
                    )
                        for (
                            var s = t[o],
                                a = s.code.toLowerCase(),
                                l = s.region ? s.region.toLowerCase() : s.region,
                                c = s.script ? s.script.toLowerCase() : s.script,
                                u = 0;
                            u < i.length;
                            u++
                        ) {
                            var d = i[u].code.toLowerCase(),
                                p = i[u].script ? i[u].script.toLowerCase() : i[u].script,
                                h = i[u].region ? i[u].region.toLowerCase() : i[u].region;
                            if (a === d && (r.loose || !c || c === p) && (r.loose || !l || l === h)) return e[u];
                        }
                    return null;
                }));
        },
    },
]);

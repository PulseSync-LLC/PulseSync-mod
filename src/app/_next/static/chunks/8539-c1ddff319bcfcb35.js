(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8373, 8539],
    {
        4638: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => c });
            var r = n(53548),
                o = n(92009),
                s = n(67890),
                i = n(59886),
                a = n(84429);
            let c = (0, o.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)(() => {
                    n?.started();
                });
            });
        },
        4653: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => i });
            var r = n(95982),
                o = Object.defineProperty,
                s = (e, t, n) => (
                    ((e, t, n) => (t in e ? o(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : (e[t] = n)))(e, 'symbol' != typeof t ? t + '' : t, n),
                    n
                );
            class i {
                constructor({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: t }) {
                    (s(this, 'brandLangs'),
                        s(this, 'brandDefaultLang'),
                        s(this, 'regionLangs'),
                        s(this, 'enableWideLanguageSelectWithBrandLangs'),
                        (this.brandLangs = e.langs),
                        (this.brandDefaultLang = e.defaultLang),
                        (this.regionLangs = e.regionLangs),
                        (this.enableWideLanguageSelectWithBrandLangs = t));
                }
                static parseAcceptLanguage(e) {
                    return r.parse(e).map(({ code: e }) => e);
                }
                getLang({ regionIsoName: e, urlLang: t, cookieLang: n, acceptLangs: r }) {
                    var o, s, i;
                    let a = e ? (null == (o = this.regionLangs) ? void 0 : o[e]) : void 0,
                        c = this.enableWideLanguageSelectWithBrandLangs ? this.brandLangs : null != (s = null == a ? void 0 : a.langs) ? s : this.brandLangs,
                        l = null != (i = null == a ? void 0 : a.defaultLang) ? i : this.brandDefaultLang;
                    return this.selectLang({ supportedLangs: c, defaultLang: l, urlLang: t, cookieLang: n, acceptLangs: r });
                }
                intersect(e, t) {
                    let n = new Set(t);
                    return e.filter((e) => n.has(e));
                }
                selectLang({ supportedLangs: e, defaultLang: t, urlLang: n, cookieLang: r, acceptLangs: o }) {
                    if ('string' == typeof n && e.includes(n)) return n;
                    let s = null != o ? o : [],
                        i = r ? [r, ...s] : s,
                        a = this.intersect(i, e)[0];
                    return void 0 !== a ? a : t;
                }
            }
        },
        14567: (e, t) => {
            (e.exports = function (e, t, r, o) {
                return JSON.stringify(e, n(t, o), r);
            }).getSerialize = n;
            function n(e, t) {
                var n = [],
                    r = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return n[0] === t ? '[Circular ~]' : '[Circular ~.' + r.slice(0, n.indexOf(t)).join('.') + ']';
                        }),
                    function (o, s) {
                        if (n.length > 0) {
                            var i = n.indexOf(this);
                            (~i ? n.splice(i + 1) : n.push(this), ~i ? r.splice(i, 1 / 0, o) : r.push(o), ~n.indexOf(s) && (s = t.call(this, o, s)));
                        } else n.push(s);
                        return null == e ? s : e.call(this, o, s);
                    }
                );
            }
        },
        15816: (e, t, n) => {
            'use strict';
            n.d(t, { u: () => p });
            var r = n(53548),
                o = n(32384),
                s = n(92009),
                i = n(90796),
                a = n(6890),
                c = n(62939),
                l = n(19025),
                u = n(58096),
                d = n(84429);
            let p = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(i.I),
                    { hash: t } = (0, l.g)(),
                    { screen: n, tab: s } = (0, u.j)(),
                    p = (0, r.useContext)(c.k)?.session,
                    { current: h } = (0, r.useRef)(Symbol()),
                    f = !!n,
                    g = (r) => {
                        if (!e || !p || !n?.pageId || void 0 === t || !f) return !1;
                        let i = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(s ?? a.Ve),
                        };
                        return (r ? p.open(h, () => (0, o.Fn)(e, i)) : p.close(h, () => (0, o.PO)(e, i)), !0);
                    },
                    [b, v] = (0, r.useState)(() => ({ session: p, send: g, opened: !1 })),
                    m = b;
                (b.session !== p && v((m = { session: p, send: g, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        f && void 0 !== t && (m.send = g);
                    }, [m, t, f, g]));
                let y = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        y(m, !0),
                        () => {
                            (m.opened && y(m, !1), m.session?.release(h));
                        }
                    ),
                    [h, m, y],
                ),
                    (0, r.useEffect)(() => {
                        y(m, !0);
                    }, [m, t, f, y]));
            });
        },
        17017: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { Z: () => r }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(r || (r = {})));
        },
        19840: (e, t, n) => {
            'use strict';
            (n.d(t, { G: () => o }), n(46606));
            var r = n(91136);
            class o extends r.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, o.prototype));
                }
            }
        },
        19996: (e, t, n) => {
            'use strict';
            n.d(t, { F: () => u });
            var r = n(88800),
                o = n(53548),
                s = n(92009),
                i = n(62939),
                a = n(25356),
                c = n(67890);
            let l = (e, t, n) => {
                    let r = e.createBlockViewSession(),
                        o = !1;
                    return { claimLoadedSession: () => (o ? null : ((o = !0), r)), client: e, identity: t, loadedSession: r, screenSession: n };
                },
                u = (0, s.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: s, blockType: u, children: d, objectsCount: p }) => {
                        let h = (0, c.N)(),
                            f = (0, o.useContext)(i.k)?.session,
                            g = [e, u, n, s].join(':'),
                            [b, v] = (0, o.useState)(() => l(h, g, f));
                        (b.client !== h || b.identity !== g || b.screenSession !== f) && v(l(h, g, f));
                        let m = (0, o.useMemo)(
                            () => ({
                                claimLoadedSession: b.claimLoadedSession,
                                loadedSession: b.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: s, blockType: u, objectsCount: p },
                            }),
                            [e, t, n, s, u, p, b.claimLoadedSession, b.loadedSession],
                        );
                        return (0, r.jsx)(a.p, { value: m, children: d });
                    },
                );
        },
        23248: (e, t, n) => {
            'use strict';
            n.d(t, { B: () => l });
            var r = n(88800),
                o = n(53548),
                s = n(92009),
                i = n(25356),
                a = n(69952),
                c = n(67890);
            let l = (0, s.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: s, objectType: l }) => {
                    let u = (0, c.N)(),
                        d = (0, o.useContext)(i.p)?.loadedSession,
                        p = [l, t, n, s].join(':'),
                        [h, f] = (0, o.useState)(() => ({ client: u, identity: p, blockSession: d, viewSession: u.createBlockViewSession() }));
                    (h.client !== u || h.identity !== p || h.blockSession !== d) &&
                        f({ client: u, identity: p, blockSession: d, viewSession: u.createBlockViewSession() });
                    let g = (0, o.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: s, objectType: l }, viewSession: h.viewSession }),
                        [t, n, s, l, h.viewSession],
                    );
                    return (0, r.jsx)(a.l, { value: g, children: e });
                },
            );
        },
        23877: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { Q: () => o, c: () => r }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(r || (r = {})));
            let o = { [r.ERROR]: 'error', [r.WARNING]: 'warn', [r.INFO]: 'info', [r.DEBUG]: 'debug', [r.TRACE]: 'trace' };
        },
        42824: (e, t, n) => {
            'use strict';
            (n.d(t, { s: () => O }), n(4653));
            function r(e, t, n) {
                return ((t = i(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : (e[t] = n), e);
            }
            function o(e, t) {
                return (
                    (function (e) {
                        if (Array.isArray(e)) return e;
                    })(e) ||
                    (function (e, t) {
                        var n = null == e ? null : ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
                        if (null != n) {
                            var r,
                                o,
                                s,
                                i,
                                a = [],
                                c = !0,
                                l = !1;
                            try {
                                if (((s = (n = n.call(e)).next), 0 === t)) {
                                    if (Object(n) !== n) return;
                                    c = !1;
                                } else for (; !(c = (r = s.call(n)).done) && (a.push(r.value), a.length !== t); c = !0);
                            } catch (e) {
                                ((l = !0), (o = e));
                            } finally {
                                try {
                                    if (!c && null != n.return && ((i = n.return()), Object(i) !== i)) return;
                                } finally {
                                    if (l) throw o;
                                }
                            }
                            return a;
                        }
                    })(e, t) ||
                    (function (e, t) {
                        if (e) {
                            if ('string' == typeof e) return s(e, t);
                            var n = Object.prototype.toString.call(e).slice(8, -1);
                            if (('Object' === n && e.constructor && (n = e.constructor.name), 'Map' === n || 'Set' === n)) return Array.from(e);
                            if ('Arguments' === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return s(e, t);
                        }
                    })(e, t) ||
                    (function () {
                        throw TypeError(
                            'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                        );
                    })()
                );
            }
            function s(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r;
            }
            function i(e) {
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
                    o = l(e, t, 'get');
                return ((n = e), (r = o).get ? r.get.call(n) : r.value);
            }
            function c(e, t, n) {
                var r = l(e, t, 'set');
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
            function l(e, t, n) {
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
            var f = [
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
                    var n = o(t, 2),
                        r = n[0],
                        s = n[1],
                        i = e.lastIndexOf(r);
                    ~i && e.splice(i, 1, s);
                });
            })(f);
            var g = new WeakMap(),
                b = new WeakMap(),
                v = new WeakSet(),
                m = new WeakSet();
            function y() {
                c(this, b, RegExp(a(this, g).join('|'), 'i'));
            }
            function w(e) {
                return a(this, g).indexOf(e.toLowerCase());
            }
            new ((function () {
                var e;
                function t(e) {
                    var n = this;
                    if (!(this instanceof t)) throw TypeError('Cannot call a class as a function');
                    return (
                        h(this, m),
                        h(this, v),
                        p(this, g, { writable: !0, value: void 0 }),
                        p(this, b, { writable: !0, value: void 0 }),
                        c(this, g, e || f.slice()),
                        u(this, v, y).call(this),
                        Object.defineProperties(
                            function (e) {
                                return n.test(e);
                            },
                            Object.entries(Object.getOwnPropertyDescriptors(t.prototype)).reduce(function (e, t) {
                                var s = o(t, 2),
                                    i = s[0],
                                    a = s[1];
                                return (
                                    'function' == typeof a.value && Object.assign(e, r({}, i, { value: n[i].bind(n) })),
                                    'function' == typeof a.get &&
                                        Object.assign(
                                            e,
                                            r({}, i, {
                                                get: function () {
                                                    return n[i];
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
                                return a(this, g).filter(function (t) {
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
                                    a(this, g),
                                    t
                                        .filter(function (t) {
                                            return -1 === u(e, m, w).call(e, t);
                                        })
                                        .map(function (e) {
                                            return e.toLowerCase();
                                        }),
                                ),
                                    u(this, v, y).call(this));
                            },
                        },
                        {
                            key: 'exclude',
                            value: function () {
                                for (var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = e.length; t--;) {
                                    var n = u(this, m, w).call(this, e[t]);
                                    n > -1 && a(this, g).splice(n, 1);
                                }
                                u(this, v, y).call(this);
                            },
                        },
                        {
                            key: 'spawn',
                            value: function (e) {
                                return new t(e || a(this, g));
                            },
                        },
                    ]),
                    (function (e, t) {
                        for (var n = 0; n < t.length; n++) {
                            var r = t[n];
                            ((r.enumerable = r.enumerable || !1), (r.configurable = !0), 'value' in r && (r.writable = !0), Object.defineProperty(e, i(r.key), r));
                        }
                    })(t.prototype, e),
                    Object.defineProperty(t, 'prototype', { writable: !1 }),
                    t
                );
            })())();
            let O = 'funtech-lang';
        },
        44084: (e, t, n) => {
            'use strict';
            n.d(t, { r: () => s });
            var r = n(23877),
                o = n(74021);
            class s extends o.q {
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
                    let o = r.Q[e];
                    console[o](...this.formatMessage(e, t, n));
                }
                sendToErrorBooster(e, t, n) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: n ? this.obfuscateData({ ...this.additionalData, ...n }) : {} } });
                }
            }
        },
        45149: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => c });
            var r = n(53548),
                o = n(92009),
                s = n(67890),
                i = n(59886),
                a = n(84429);
            let c = (0, o.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: o = !0, onVisibilityChange: c, threshold: l = 0.8 } = e,
                    u = (0, s.N)(),
                    d = (0, i.w)(),
                    p = d?.object,
                    h = d?.block.claimLoadedSession,
                    f = !!d,
                    g = (0, a.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? u.createBlockReporter(d.snapshot) : null)),
                    b = (0, r.useRef)(t),
                    v = (0, r.useRef)(c),
                    [m, y] = (0, r.useState)(null),
                    w = (0, a.c)((e) => y(e));
                ((b.current = t), (v.current = c));
                let O = !!t;
                return (
                    (0, r.useEffect)(() => {
                        if (!o || !m || !p || 'string' != typeof p.scope.objectId || !h || !f || (!O && !m.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            r = null,
                            s = null,
                            i = () => {
                                s && (clearTimeout(s), (s = null));
                                let e = t?.hide();
                                (p.activeViewSession === t && (p.activeViewSession = null), (t = null), e && (r?.hidden({ viewUuid: e }), v.current?.(!1)), (r = null));
                            },
                            a = (
                                b.current ??
                                ((e, t, n) => {
                                    let r = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!r) throw Error('IntersectionObserver is not available');
                                    return new r(e, t);
                                })
                            )(
                                (o) => {
                                    e ||
                                        o.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= l)) return void i();
                                            s ||
                                                t?.isVisible ||
                                                (s = setTimeout(() => {
                                                    s = null;
                                                    let e = g(p, h);
                                                    if (!e) return;
                                                    ((t ??= h() ?? p.viewSession), (p.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((r = e), e.showed({ viewUuid: n }), v.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: l },
                                m,
                            );
                        return (
                            a.observe(m),
                            () => {
                                ((e = !0), i(), a.unobserve(m), a.disconnect());
                            }
                        );
                    }, [m, h, p, n, o, O, l, f, g]),
                    w
                );
            });
        },
        46606: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { X: () => r }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(r || (r = {})));
        },
        59886: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => u });
            var r = n(53548),
                o = n(25356),
                s = n(905),
                i = n(69952),
                a = n(62939),
                c = n(55490),
                l = n(6890);
            let u = () => {
                let e = (0, r.useContext)(a.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, r.useContext)(c.F) ?? l.Ve,
                    u = (0, r.useContext)(s.S),
                    d = (0, r.useContext)(o.p),
                    p = (0, r.useContext)(i.l),
                    h = (0, r.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: p?.scope ?? null, screen: t, tab: n } : null), [d, u, p, t, n]);
                return (0, r.useMemo)(() => (d && h ? { block: d, object: p, snapshot: h } : null), [d, p, h]);
            };
        },
        65338: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => h });
            var r = n(88800),
                o = n(53548),
                s = n(62939),
                i = n(92009),
                a = n(67890),
                c = n(7356),
                l = n(32384),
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
            let h = (0, i.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let i = (0, a.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === c.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [h, f] = (0, o.useState)(() => {
                            let e = new p(i.createScreenSession().screenViewUuid, i);
                            return { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: r }) => {
                            let { hash: s } = (0, u.g)(),
                                i = (0, o.useRef)(void 0);
                            (0, o.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === i.current) {
                                    let { href: e, search: t } = window.location;
                                    i.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let o = i.current;
                                o &&
                                    n &&
                                    s &&
                                    ((i.current = null),
                                    (0, l.ID)(e, {
                                        pageId: c.AppScreen.Link,
                                        from: c.AppScreen.Link,
                                        to: r,
                                        hash: s,
                                        deepLink: o,
                                        entityType: c.EntityTypes.Deeplink,
                                        entityId: c.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, n, r]);
                        })({ client: i, enabled: t, isScreenReady: d, to: n.pageId }),
                        h.client !== i || h.input.pageId !== n.pageId || h.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new p(i.createScreenSession().screenViewUuid, i),
                            o = { client: i, input: n, isReady: d, scope: d ? i.createScreenScope(n, t) : null, session: t };
                        return (f(o), (0, r.jsx)(s.k, { value: o, children: e }));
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
                        let t = { ...h, input: n, isReady: d, scope: d ? i.createScreenScope(n, h.session) : null };
                        return (f(t), (0, r.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(s.k, { value: h, children: e });
                },
            );
        },
        67618: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => c });
            var r = n(53548),
                o = n(92009),
                s = n(67890),
                i = n(59886),
                a = n(84429);
            let c = (0, o.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function n(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function r(e) {
                var r = [];
                return (function e(o) {
                    if (null === o || 'object' != typeof o) return o;
                    if (-1 !== r.indexOf(o)) return '[Circular]';
                    if ((r.push(o), 'function' == typeof o.toJSON))
                        try {
                            var s = e(o.toJSON());
                            return (r.pop(), s);
                        } catch (e) {
                            return n(e);
                        }
                    if (Array.isArray(o)) {
                        var i = o.map(e);
                        return (r.pop(), i);
                    }
                    var a = Object.keys(o).reduce(function (r, s) {
                        return (
                            (r[s] = e(
                                (function (e, r) {
                                    if (t.call(e, r))
                                        try {
                                            return e[r];
                                        } catch (e) {
                                            return n(e);
                                        }
                                    return e[r];
                                })(o, s),
                            )),
                            r
                        );
                    }, {});
                    return (r.pop(), a);
                })(e);
            }
            ((e.exports = function (e, t, n) {
                return JSON.stringify(r(e), t, n);
            }),
                (e.exports.ensureProperties = r));
        },
        74021: (e, t, n) => {
            'use strict';
            n.d(t, { q: () => c });
            var r = n(14567),
                o = n(243),
                s = n(62151),
                i = n(33396);
            let a = () => 'SECRET';
            class c {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: n }) {
                    ((this.maxLogLevel = t), (this.secureFields = n), (this.additionalData = e));
                }
                formatMessage(e, t, n = {}, o) {
                    let s,
                        a = String(t instanceof Error && t.stack ? t.stack : t),
                        c = (0, i.A)({ ...this.additionalData, ...n });
                    return (Object.keys(c).length && (s = this.obfuscateData(c)), o) ? `${a} ${r(s)}` : [a, s];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, o.A)(e, t) && (0, s.A)(e, t, a());
                    return e;
                }
            }
        },
        89916: (e, t, n) => {
            'use strict';
            n.d(t, { GX: () => s.G, X1: () => r.X, m5: () => o.m });
            var r = n(46606),
                o = n(91136),
                s = n(19840);
            n(17017);
        },
        91136: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => o });
            class r extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: o = {}, ...s } = t,
                        i = e || 'Internal error';
                    (super(i, s), (this.message = i), (this.code = n), (this.data = o), (this.stack = Error(i).stack), Object.setPrototypeOf(this, r.prototype));
                }
            }
            class o extends r {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...n } = {}) {
                    (super(e, { code: t, ...n }), Object.setPrototypeOf(this, o.prototype));
                }
            }
        },
        94159: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => d });
            var r = n(53548),
                o = n(32384),
                s = n(92009),
                i = n(90796),
                a = n(6890),
                c = n(19025),
                l = n(58096),
                u = n(84429);
            let d = (0, s.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(i.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: s } = (0, l.j)();
                return (0, u.c)((r) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, o.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(s ?? a.Ve),
                        });
                });
            });
        },
        94854: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => c });
            var r = n(53548),
                o = n(92009),
                s = n(67890),
                i = n(59886),
                a = n(84429);
            let c = (0, o.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)((e) => {
                    t?.object && n && n.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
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
                        var o = e.map(function (e) {
                                var t = e.split('-'),
                                    n = 3 === t.length;
                                return { code: t[0], script: n ? t[1] : null, region: n ? t[2] : t[1] };
                            }),
                            s = 0;
                        s < t.length;
                        s++
                    )
                        for (
                            var i = t[s],
                                a = i.code.toLowerCase(),
                                c = i.region ? i.region.toLowerCase() : i.region,
                                l = i.script ? i.script.toLowerCase() : i.script,
                                u = 0;
                            u < o.length;
                            u++
                        ) {
                            var d = o[u].code.toLowerCase(),
                                p = o[u].script ? o[u].script.toLowerCase() : o[u].script,
                                h = o[u].region ? o[u].region.toLowerCase() : o[u].region;
                            if (a === d && (r.loose || !l || l === p) && (r.loose || !c || c === h)) return e[u];
                        }
                    return null;
                }));
        },
    },
]);

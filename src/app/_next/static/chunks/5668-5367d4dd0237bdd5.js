(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5465, 5668, 6949, 7846, 9330],
    {
        4638: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => a });
            var s = n(53548),
                i = n(92009),
                r = n(67890),
                o = n(59886),
                l = n(84429);
            let a = (0, i.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, r.N)(),
                    t = (0, o.w)(),
                    n = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
                    n?.started();
                });
            });
        },
        4653: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => o });
            var s = n(95982),
                i = Object.defineProperty,
                r = (e, t, n) => (
                    ((e, t, n) => (t in e ? i(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : (e[t] = n)))(e, 'symbol' != typeof t ? t + '' : t, n),
                    n
                );
            class o {
                constructor({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: t }) {
                    (r(this, 'brandLangs'),
                        r(this, 'brandDefaultLang'),
                        r(this, 'regionLangs'),
                        r(this, 'enableWideLanguageSelectWithBrandLangs'),
                        (this.brandLangs = e.langs),
                        (this.brandDefaultLang = e.defaultLang),
                        (this.regionLangs = e.regionLangs),
                        (this.enableWideLanguageSelectWithBrandLangs = t));
                }
                static parseAcceptLanguage(e) {
                    return s.parse(e).map(({ code: e }) => e);
                }
                getLang({ regionIsoName: e, urlLang: t, cookieLang: n, acceptLangs: s }) {
                    var i, r, o;
                    let l = e ? (null == (i = this.regionLangs) ? void 0 : i[e]) : void 0,
                        a = this.enableWideLanguageSelectWithBrandLangs ? this.brandLangs : null != (r = null == l ? void 0 : l.langs) ? r : this.brandLangs,
                        c = null != (o = null == l ? void 0 : l.defaultLang) ? o : this.brandDefaultLang;
                    return this.selectLang({ supportedLangs: a, defaultLang: c, urlLang: t, cookieLang: n, acceptLangs: s });
                }
                intersect(e, t) {
                    let n = new Set(t);
                    return e.filter((e) => n.has(e));
                }
                selectLang({ supportedLangs: e, defaultLang: t, urlLang: n, cookieLang: s, acceptLangs: i }) {
                    if ('string' == typeof n && e.includes(n)) return n;
                    let r = null != i ? i : [],
                        o = s ? [s, ...r] : r,
                        l = this.intersect(o, e)[0];
                    return void 0 !== l ? l : t;
                }
            }
        },
        15816: (e, t, n) => {
            'use strict';
            n.d(t, { u: () => h });
            var s = n(53548),
                i = n(32384),
                r = n(92009),
                o = n(90796),
                l = n(6890),
                a = n(62939),
                c = n(19025),
                u = n(58096),
                d = n(84429);
            let h = (0, r.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(o.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: r } = (0, u.j)(),
                    h = (0, s.useContext)(a.k)?.session,
                    { current: p } = (0, s.useRef)(Symbol()),
                    f = !!n,
                    g = (s) => {
                        if (!e || !h || !n?.pageId || void 0 === t || !f) return !1;
                        let o = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(r ?? l.Ve),
                        };
                        return (s ? h.open(p, () => (0, i.Fn)(e, o)) : h.close(p, () => (0, i.PO)(e, o)), !0);
                    },
                    [m, b] = (0, s.useState)(() => ({ session: h, send: g, opened: !1 })),
                    v = m;
                (m.session !== h && b((v = { session: h, send: g, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        f && void 0 !== t && (v.send = g);
                    }, [v, t, f, g]));
                let y = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, s.useEffect)(
                    () => (
                        y(v, !0),
                        () => {
                            (v.opened && y(v, !1), v.session?.release(p));
                        }
                    ),
                    [p, v, y],
                ),
                    (0, s.useEffect)(() => {
                        y(v, !0);
                    }, [v, t, f, y]));
            });
        },
        17017: (e, t, n) => {
            'use strict';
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
        19548: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => a });
            var s = n(53548),
                i = n(92009),
                r = n(19025),
                o = n(67890),
                l = n(59886);
            let a = (0, i.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, s.useRef)(!1),
                    n = (0, o.N)(),
                    { hash: i } = (0, r.g)(),
                    a = (0, l.w)(),
                    c = (0, s.useMemo)(() => (a ? n.createBlockReporter(a.snapshot) : null), [n, a]);
                (0, s.useEffect)(() => {
                    e && a && c && !t.current && c.loaded({ objectsCount: a.snapshot.block.objectsCount, viewUuid: a.block.loadedSession.start() }) && (t.current = !0);
                }, [e, i, c, a]);
            });
        },
        19840: (e, t, n) => {
            'use strict';
            (n.d(t, { G: () => i }), n(46606));
            var s = n(91136);
            class i extends s.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        19996: (e, t, n) => {
            'use strict';
            n.d(t, { F: () => u });
            var s = n(88800),
                i = n(53548),
                r = n(92009),
                o = n(62939),
                l = n(25356),
                a = n(67890);
            let c = (e, t, n) => {
                    let s = e.createBlockViewSession(),
                        i = !1;
                    return { claimLoadedSession: () => (i ? null : ((i = !0), s)), client: e, identity: t, loadedSession: s, screenSession: n };
                },
                u = (0, r.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: r, blockType: u, children: d, objectsCount: h }) => {
                        let p = (0, a.N)(),
                            f = (0, i.useContext)(o.k)?.session,
                            g = [e, u, n, r].join(':'),
                            [m, b] = (0, i.useState)(() => c(p, g, f));
                        (m.client !== p || m.identity !== g || m.screenSession !== f) && b(c(p, g, f));
                        let v = (0, i.useMemo)(
                            () => ({
                                claimLoadedSession: m.claimLoadedSession,
                                loadedSession: m.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: r, blockType: u, objectsCount: h },
                            }),
                            [e, t, n, r, u, h, m.claimLoadedSession, m.loadedSession],
                        );
                        return (0, s.jsx)(l.p, { value: v, children: d });
                    },
                );
        },
        23248: (e, t, n) => {
            'use strict';
            n.d(t, { B: () => c });
            var s = n(88800),
                i = n(53548),
                r = n(92009),
                o = n(25356),
                l = n(69952),
                a = n(67890);
            let c = (0, r.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: r, objectType: c }) => {
                    let u = (0, a.N)(),
                        d = (0, i.useContext)(o.p)?.loadedSession,
                        h = [c, t, n, r].join(':'),
                        [p, f] = (0, i.useState)(() => ({ client: u, identity: h, blockSession: d, viewSession: u.createBlockViewSession() }));
                    (p.client !== u || p.identity !== h || p.blockSession !== d) &&
                        f({ client: u, identity: h, blockSession: d, viewSession: u.createBlockViewSession() });
                    let g = (0, i.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: r, objectType: c }, viewSession: p.viewSession }),
                        [t, n, r, c, p.viewSession],
                    );
                    return (0, s.jsx)(l.l, { value: g, children: e });
                },
            );
        },
        42824: (e, t, n) => {
            'use strict';
            (n.d(t, { s: () => S }), n(4653));
            function s(e, t, n) {
                return ((t = o(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : (e[t] = n), e);
            }
            function i(e, t) {
                return (
                    (function (e) {
                        if (Array.isArray(e)) return e;
                    })(e) ||
                    (function (e, t) {
                        var n = null == e ? null : ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
                        if (null != n) {
                            var s,
                                i,
                                r,
                                o,
                                l = [],
                                a = !0,
                                c = !1;
                            try {
                                if (((r = (n = n.call(e)).next), 0 === t)) {
                                    if (Object(n) !== n) return;
                                    a = !1;
                                } else for (; !(a = (s = r.call(n)).done) && (l.push(s.value), l.length !== t); a = !0);
                            } catch (e) {
                                ((c = !0), (i = e));
                            } finally {
                                try {
                                    if (!a && null != n.return && ((o = n.return()), Object(o) !== o)) return;
                                } finally {
                                    if (c) throw i;
                                }
                            }
                            return l;
                        }
                    })(e, t) ||
                    (function (e, t) {
                        if (e) {
                            if ('string' == typeof e) return r(e, t);
                            var n = Object.prototype.toString.call(e).slice(8, -1);
                            if (('Object' === n && e.constructor && (n = e.constructor.name), 'Map' === n || 'Set' === n)) return Array.from(e);
                            if ('Arguments' === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return r(e, t);
                        }
                    })(e, t) ||
                    (function () {
                        throw TypeError(
                            'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                        );
                    })()
                );
            }
            function r(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
                return s;
            }
            function o(e) {
                var t = (function (e, t) {
                    if ('object' != typeof e || null === e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var s = n.call(e, t || 'default');
                        if ('object' != typeof s) return s;
                        throw TypeError('@@toPrimitive must return a primitive value.');
                    }
                    return ('string' === t ? String : Number)(e);
                })(e, 'string');
                return 'symbol' == typeof t ? t : String(t);
            }
            function l(e, t) {
                var n,
                    s,
                    i = c(e, t, 'get');
                return ((n = e), (s = i).get ? s.get.call(n) : s.value);
            }
            function a(e, t, n) {
                var s = c(e, t, 'set');
                return (
                    (function (e, t, n) {
                        if (t.set) t.set.call(e, n);
                        else {
                            if (!t.writable) throw TypeError('attempted to set read only private field');
                            t.value = n;
                        }
                    })(e, s, n),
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
            function h(e, t, n) {
                (d(e, t), t.set(e, n));
            }
            function p(e, t) {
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
                    var n = i(t, 2),
                        s = n[0],
                        r = n[1],
                        o = e.lastIndexOf(s);
                    ~o && e.splice(o, 1, r);
                });
            })(f);
            var g = new WeakMap(),
                m = new WeakMap(),
                b = new WeakSet(),
                v = new WeakSet();
            function y() {
                a(this, m, RegExp(l(this, g).join('|'), 'i'));
            }
            function w(e) {
                return l(this, g).indexOf(e.toLowerCase());
            }
            new ((function () {
                var e;
                function t(e) {
                    var n = this;
                    if (!(this instanceof t)) throw TypeError('Cannot call a class as a function');
                    return (
                        p(this, v),
                        p(this, b),
                        h(this, g, { writable: !0, value: void 0 }),
                        h(this, m, { writable: !0, value: void 0 }),
                        a(this, g, e || f.slice()),
                        u(this, b, y).call(this),
                        Object.defineProperties(
                            function (e) {
                                return n.test(e);
                            },
                            Object.entries(Object.getOwnPropertyDescriptors(t.prototype)).reduce(function (e, t) {
                                var r = i(t, 2),
                                    o = r[0],
                                    l = r[1];
                                return (
                                    'function' == typeof l.value && Object.assign(e, s({}, o, { value: n[o].bind(n) })),
                                    'function' == typeof l.get &&
                                        Object.assign(
                                            e,
                                            s({}, o, {
                                                get: function () {
                                                    return n[o];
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
                                return new RegExp(l(this, m));
                            },
                        },
                        {
                            key: 'test',
                            value: function (e) {
                                return !!e && l(this, m).test(e);
                            },
                        },
                        {
                            key: 'find',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '',
                                    t = e.match(l(this, m));
                                return t && t[0];
                            },
                        },
                        {
                            key: 'matches',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                return l(this, g).filter(function (t) {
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
                                    l(this, g),
                                    t
                                        .filter(function (t) {
                                            return -1 === u(e, v, w).call(e, t);
                                        })
                                        .map(function (e) {
                                            return e.toLowerCase();
                                        }),
                                ),
                                    u(this, b, y).call(this));
                            },
                        },
                        {
                            key: 'exclude',
                            value: function () {
                                for (var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], t = e.length; t--;) {
                                    var n = u(this, v, w).call(this, e[t]);
                                    n > -1 && l(this, g).splice(n, 1);
                                }
                                u(this, b, y).call(this);
                            },
                        },
                        {
                            key: 'spawn',
                            value: function (e) {
                                return new t(e || l(this, g));
                            },
                        },
                    ]),
                    (function (e, t) {
                        for (var n = 0; n < t.length; n++) {
                            var s = t[n];
                            ((s.enumerable = s.enumerable || !1), (s.configurable = !0), 'value' in s && (s.writable = !0), Object.defineProperty(e, o(s.key), s));
                        }
                    })(t.prototype, e),
                    Object.defineProperty(t, 'prototype', { writable: !1 }),
                    t
                );
            })())();
            let S = 'funtech-lang';
        },
        45149: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => a });
            var s = n(53548),
                i = n(92009),
                r = n(67890),
                o = n(59886),
                l = n(84429);
            let a = (0, i.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: i = !0, onVisibilityChange: a, threshold: c = 0.8 } = e,
                    u = (0, r.N)(),
                    d = (0, o.w)(),
                    h = d?.object,
                    p = d?.block.claimLoadedSession,
                    f = !!d,
                    g = (0, l.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? u.createBlockReporter(d.snapshot) : null)),
                    m = (0, s.useRef)(t),
                    b = (0, s.useRef)(a),
                    [v, y] = (0, s.useState)(null),
                    w = (0, l.c)((e) => y(e));
                ((m.current = t), (b.current = a));
                let S = !!t;
                return (
                    (0, s.useEffect)(() => {
                        if (!i || !v || !h || 'string' != typeof h.scope.objectId || !p || !f || (!S && !v.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            s = null,
                            r = null,
                            o = () => {
                                r && (clearTimeout(r), (r = null));
                                let e = t?.hide();
                                (h.activeViewSession === t && (h.activeViewSession = null), (t = null), e && (s?.hidden({ viewUuid: e }), b.current?.(!1)), (s = null));
                            },
                            l = (
                                m.current ??
                                ((e, t, n) => {
                                    let s = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!s) throw Error('IntersectionObserver is not available');
                                    return new s(e, t);
                                })
                            )(
                                (i) => {
                                    e ||
                                        i.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void o();
                                            r ||
                                                t?.isVisible ||
                                                (r = setTimeout(() => {
                                                    r = null;
                                                    let e = g(h, p);
                                                    if (!e) return;
                                                    ((t ??= p() ?? h.viewSession), (h.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((s = e), e.showed({ viewUuid: n }), b.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                v,
                            );
                        return (
                            l.observe(v),
                            () => {
                                ((e = !0), o(), l.unobserve(v), l.disconnect());
                            }
                        );
                    }, [v, p, h, n, i, S, c, f, g]),
                    w
                );
            });
        },
        46606: (e, t, n) => {
            'use strict';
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
        56949: (e, t, n) => {
            'use strict';
            n.d(t, { Te: () => O, XW: () => k });
            var s = n(53548),
                i = n(53405);
            function r(e, t, n) {
                let s,
                    i = n.initialDeps ?? [];
                function r() {
                    var r, o, l, a;
                    let c, u;
                    n.key && (null == (r = n.debug) ? void 0 : r.call(n)) && (c = Date.now());
                    let d = e();
                    if (!(d.length !== i.length || d.some((e, t) => i[t] !== e))) return s;
                    if (
                        ((i = d),
                        n.key && (null == (o = n.debug) ? void 0 : o.call(n)) && (u = Date.now()),
                        (s = t(...d)),
                        n.key && (null == (l = n.debug) ? void 0 : l.call(n)))
                    ) {
                        let e = Math.round((Date.now() - c) * 100) / 100,
                            t = Math.round((Date.now() - u) * 100) / 100,
                            s = t / 16,
                            i = (e, t) => {
                                for (e = String(e); e.length < t;) e = ' ' + e;
                                return e;
                            };
                        console.info(
                            `%c⏱ ${i(t, 5)} /${i(e, 5)} ms`,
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
                    (r.updateDeps = (e) => {
                        i = e;
                    }),
                    r
                );
            }
            function o(e, t) {
                if (void 0 !== e) return e;
                throw Error(`Unexpected undefined${t ? `: ${t}` : ''}`);
            }
            let l = (e, t, n) => {
                    let s;
                    return function (...i) {
                        (e.clearTimeout(s), (s = e.setTimeout(() => t.apply(this, i), n)));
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
                u = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let i = (e) => {
                        let { width: n, height: s } = e;
                        t({ width: Math.round(n), height: Math.round(s) });
                    };
                    if ((i(n.getBoundingClientRect()), !s.ResizeObserver)) return () => {};
                    let r = new s.ResizeObserver((t) => {
                        let s = () => {
                            let e = t[0];
                            if (null == e ? void 0 : e.borderBoxSize) {
                                let t = e.borderBoxSize[0];
                                if (t) return void i({ width: t.inlineSize, height: t.blockSize });
                            }
                            i(n.getBoundingClientRect());
                        };
                        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(s) : s();
                    });
                    return (
                        r.observe(n, { box: 'border-box' }),
                        () => {
                            r.unobserve(n);
                        }
                    );
                },
                d = { passive: !0 },
                h = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = () => {
                        t({ width: n.innerWidth, height: n.innerHeight });
                    };
                    return (
                        s(),
                        n.addEventListener('resize', s, d),
                        () => {
                            n.removeEventListener('resize', s);
                        }
                    );
                },
                p = 'undefined' == typeof window || 'onscrollend' in window,
                f = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let i = 0,
                        r =
                            e.options.useScrollendEvent && p
                                ? () => void 0
                                : l(
                                      s,
                                      () => {
                                          t(i, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        o = (s) => () => {
                            let { horizontal: o, isRtl: l } = e.options;
                            ((i = o ? n.scrollLeft * ((l && -1) || 1) : n.scrollTop), r(), t(i, s));
                        },
                        a = o(!0),
                        c = o(!1);
                    (c(), n.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && p;
                    return (
                        u && n.addEventListener('scrollend', c, d),
                        () => {
                            (n.removeEventListener('scroll', a), u && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                g = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let s = e.targetWindow;
                    if (!s) return;
                    let i = 0,
                        r =
                            e.options.useScrollendEvent && p
                                ? () => void 0
                                : l(
                                      s,
                                      () => {
                                          t(i, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        o = (s) => () => {
                            ((i = n[e.options.horizontal ? 'scrollX' : 'scrollY']), r(), t(i, s));
                        },
                        a = o(!0),
                        c = o(!1);
                    (c(), n.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && p;
                    return (
                        u && n.addEventListener('scrollend', c, d),
                        () => {
                            (n.removeEventListener('scroll', a), u && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                m = (e, t, n) => {
                    if (null == t ? void 0 : t.borderBoxSize) {
                        let e = t.borderBoxSize[0];
                        if (e) return Math.round(e[n.options.horizontal ? 'inlineSize' : 'blockSize']);
                    }
                    return Math.round(e.getBoundingClientRect()[n.options.horizontal ? 'width' : 'height']);
                },
                b = (e, { adjustments: t = 0, behavior: n }, s) => {
                    var i, r;
                    null == (r = null == (i = s.scrollElement) ? void 0 : i.scrollTo) || r.call(i, { [s.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
                },
                v = (e, { adjustments: t = 0, behavior: n }, s) => {
                    var i, r;
                    null == (r = null == (i = s.scrollElement) ? void 0 : i.scrollTo) || r.call(i, { [s.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
                };
            class y {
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
                                    measureElement: m,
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
                        (this.maybeNotify = r(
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
                            for (let i = t - 1; i >= 0; i--) {
                                let t = e[i];
                                if (n.has(t.lane)) continue;
                                let r = s.get(t.lane);
                                if ((null == r || t.end > r.end ? s.set(t.lane, t) : t.end < r.end && n.set(t.lane, !0), n.size === this.options.lanes)) break;
                            }
                            return s.size === this.options.lanes
                                ? Array.from(s.values()).sort((e, t) => (e.end === t.end ? e.index - t.index : e.end - t.end))[0]
                                : void 0;
                        }),
                        (this.getMeasurementOptions = r(
                            () => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled],
                            (e, t, n, s, i) => ((this.pendingMeasuredCacheIndexes = []), { count: e, paddingStart: t, scrollMargin: n, getItemKey: s, enabled: i }),
                            { key: !1 },
                        )),
                        (this.getMeasurements = r(
                            () => [this.getMeasurementOptions(), this.itemSizeCache],
                            ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: s, enabled: i }, r) => {
                                if (!i) return ((this.measurementsCache = []), this.itemSizeCache.clear(), []);
                                0 === this.measurementsCache.length &&
                                    ((this.measurementsCache = this.options.initialMeasurementsCache),
                                    this.measurementsCache.forEach((e) => {
                                        this.itemSizeCache.set(e.key, e.size);
                                    }));
                                let o = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
                                this.pendingMeasuredCacheIndexes = [];
                                let l = this.measurementsCache.slice(0, o);
                                for (let i = o; i < e; i++) {
                                    let e = s(i),
                                        o = 1 === this.options.lanes ? l[i - 1] : this.getFurthestMeasurement(l, i),
                                        a = o ? o.end + this.options.gap : t + n,
                                        c = r.get(e),
                                        u = 'number' == typeof c ? c : this.options.estimateSize(i),
                                        d = a + u,
                                        h = o ? o.lane : i % this.options.lanes;
                                    l[i] = { index: i, start: a, size: u, end: d, key: e, lane: h };
                                }
                                return ((this.measurementsCache = l), l);
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.calculateRange = r(
                            () => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes],
                            (e, t, n, s) =>
                                (this.range =
                                    e.length > 0 && t > 0
                                        ? (function ({ measurements: e, outerSize: t, scrollOffset: n, lanes: s }) {
                                              let i = e.length - 1,
                                                  r = w(0, i, (t) => e[t].start, n),
                                                  o = r;
                                              if (1 === s) for (; o < i && e[o].end < n + t;) o++;
                                              else if (s > 1) {
                                                  let l = Array(s).fill(0);
                                                  for (; o < i && l.some((e) => e < n + t);) {
                                                      let t = e[o];
                                                      ((l[t.lane] = t.end), o++);
                                                  }
                                                  let a = Array(s).fill(n + t);
                                                  for (; r > 0 && a.some((e) => e >= n);) {
                                                      let t = e[r];
                                                      ((a[t.lane] = t.start), r--);
                                                  }
                                                  ((r = Math.max(0, r - (r % s))), (o = Math.min(i, o + (s - 1 - (o % s)))));
                                              }
                                              return { startIndex: r, endIndex: o };
                                          })({ measurements: e, outerSize: t, scrollOffset: n, lanes: s })
                                        : null),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualIndexes = r(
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
                            (e, t, n, s, i) => (null === s || null === i ? [] : e({ startIndex: s, endIndex: i, overscan: t, count: n })),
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
                            let i = s.key,
                                r = this.elementsCache.get(i);
                            (r !== e && (r && this.observer.unobserve(r), this.observer.observe(e), this.elementsCache.set(i, e)),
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
                        (this.getVirtualItems = r(
                            () => [this.getVirtualIndexes(), this.getMeasurements()],
                            (e, t) => {
                                let n = [];
                                for (let s = 0, i = e.length; s < i; s++) {
                                    let i = t[e[s]];
                                    n.push(i);
                                }
                                return n;
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualItemForOffset = (e) => {
                            let t = this.getMeasurements();
                            if (0 !== t.length) return o(t[w(0, t.length - 1, (e) => o(t[e]).start, e)]);
                        }),
                        (this.getOffsetForAlignment = (e, t, n = 0) => {
                            let s = this.getSize(),
                                i = this.getScrollOffset();
                            ('auto' === t && (t = e >= i + s ? 'end' : 'start'), 'center' === t ? (e += (n - s) / 2) : 'end' === t && (e -= s));
                            let r = this.options.horizontal ? 'scrollWidth' : 'scrollHeight';
                            return Math.max(
                                Math.min(
                                    (this.scrollElement
                                        ? 'document' in this.scrollElement
                                            ? this.scrollElement.document.documentElement[r]
                                            : this.scrollElement[r]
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
                                i = this.getScrollOffset();
                            if ('auto' === t)
                                if (n.end >= i + s - this.options.scrollPaddingEnd) t = 'end';
                                else {
                                    if (!(n.start <= i + this.options.scrollPaddingStart)) return [i, t];
                                    t = 'start';
                                }
                            let r = 'end' === t ? n.end + this.options.scrollPaddingEnd : n.start - this.options.scrollPaddingStart;
                            return [this.getOffsetForAlignment(r, t, n.size), t];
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
                            let [i, r] = s;
                            (this._scrollToOffset(i, { adjustments: void 0, behavior: n }),
                                'smooth' !== n &&
                                    this.isDynamicMode() &&
                                    this.targetWindow &&
                                    (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
                                        if (((this.scrollToIndexTimeoutId = null), this.elementsCache.has(this.options.getItemKey(e)))) {
                                            let [t] = o(this.getOffsetForIndex(e, r));
                                            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, { align: r, behavior: n });
                                        } else this.scrollToIndex(e, { align: r, behavior: n });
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
            let w = (e, t, n, s) => {
                    for (; e <= t;) {
                        let i = ((e + t) / 2) | 0,
                            r = n(i);
                        if (r < s) e = i + 1;
                        else {
                            if (!(r > s)) return i;
                            t = i - 1;
                        }
                    }
                    return e > 0 ? e - 1 : 0;
                },
                S = 'undefined' != typeof document ? s.useLayoutEffect : s.useEffect;
            function E(e) {
                let t = s.useReducer(() => ({}), {})[1],
                    n = {
                        ...e,
                        onChange: (n, s) => {
                            var r;
                            (s ? (0, i.flushSync)(t) : t(), null == (r = e.onChange) || r.call(e, n, s));
                        },
                    },
                    [r] = s.useState(() => new y(n));
                return (r.setOptions(n), S(() => r._didMount(), []), S(() => r._willUpdate()), r);
            }
            function O(e) {
                return E({ observeElementRect: u, observeElementOffset: f, scrollToFn: v, ...e });
            }
            function k(e) {
                return E({
                    getScrollElement: () => ('undefined' != typeof document ? window : null),
                    observeElementRect: h,
                    observeElementOffset: g,
                    scrollToFn: b,
                    initialOffset: () => ('undefined' != typeof document ? window.scrollY : 0),
                    ...e,
                });
            }
        },
        59886: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => u });
            var s = n(53548),
                i = n(25356),
                r = n(905),
                o = n(69952),
                l = n(62939),
                a = n(55490),
                c = n(6890);
            let u = () => {
                let e = (0, s.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, s.useContext)(a.F) ?? c.Ve,
                    u = (0, s.useContext)(r.S),
                    d = (0, s.useContext)(i.p),
                    h = (0, s.useContext)(o.l),
                    p = (0, s.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: h?.scope ?? null, screen: t, tab: n } : null), [d, u, h, t, n]);
                return (0, s.useMemo)(() => (d && p ? { block: d, object: h, snapshot: p } : null), [d, h, p]);
            };
        },
        65338: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => p });
            var s = n(88800),
                i = n(53548),
                r = n(62939),
                o = n(92009),
                l = n(67890),
                a = n(7356),
                c = n(32384),
                u = n(19025);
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
                    let n =
                        d.get(t) ??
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
            let p = (0, o.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let o = (0, l.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [p, f] = (0, i.useState)(() => {
                            let e = new h(o.createScreenSession().screenViewUuid, o);
                            return { client: o, input: n, isReady: d, scope: d ? o.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: s }) => {
                            let { hash: r } = (0, u.g)(),
                                o = (0, i.useRef)(void 0);
                            (0, i.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === o.current) {
                                    let { href: e, search: t } = window.location;
                                    o.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let i = o.current;
                                i &&
                                    n &&
                                    r &&
                                    ((o.current = null),
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: s,
                                        hash: r,
                                        deepLink: i,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, r, n, s]);
                        })({ client: o, enabled: t, isScreenReady: d, to: n.pageId }),
                        p.client !== o || p.input.pageId !== n.pageId || p.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new h(o.createScreenSession().screenViewUuid, o),
                            i = { client: o, input: n, isReady: d, scope: d ? o.createScreenScope(n, t) : null, session: t };
                        return (f(i), (0, s.jsx)(r.k, { value: i, children: e }));
                    }
                    if (
                        p.isReady !== d ||
                        p.input.mainObjectType !== n.mainObjectType ||
                        p.input.mainObjectId !== n.mainObjectId ||
                        p.input.displayReasonId !== n.displayReasonId ||
                        p.input.pageIdForFrom !== n.pageIdForFrom ||
                        p.input.pagePlacement !== n.pagePlacement ||
                        p.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...p, input: n, isReady: d, scope: d ? o.createScreenScope(n, p.session) : null };
                        return (f(t), (0, s.jsx)(r.k, { value: t, children: e }));
                    }
                    return (0, s.jsx)(r.k, { value: p, children: e });
                },
            );
        },
        67618: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => a });
            var s = n(53548),
                i = n(92009),
                r = n(67890),
                o = n(59886),
                l = n(84429);
            let a = (0, i.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, r.N)(),
                    t = (0, o.w)(),
                    n = (0, s.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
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
            function s(e) {
                var s = [];
                return (function e(i) {
                    if (null === i || 'object' != typeof i) return i;
                    if (-1 !== s.indexOf(i)) return '[Circular]';
                    if ((s.push(i), 'function' == typeof i.toJSON))
                        try {
                            var r = e(i.toJSON());
                            return (s.pop(), r);
                        } catch (e) {
                            return n(e);
                        }
                    if (Array.isArray(i)) {
                        var o = i.map(e);
                        return (s.pop(), o);
                    }
                    var l = Object.keys(i).reduce(function (s, r) {
                        return (
                            (s[r] = e(
                                (function (e, s) {
                                    if (t.call(e, s))
                                        try {
                                            return e[s];
                                        } catch (e) {
                                            return n(e);
                                        }
                                    return e[s];
                                })(i, r),
                            )),
                            s
                        );
                    }, {});
                    return (s.pop(), l);
                })(e);
            }
            ((e.exports = function (e, t, n) {
                return JSON.stringify(s(e), t, n);
            }),
                (e.exports.ensureProperties = s));
        },
        89916: (e, t, n) => {
            'use strict';
            n.d(t, { GX: () => r.G, X1: () => s.X, m5: () => i.m });
            var s = n(46606),
                i = n(91136),
                r = n(19840);
            n(17017);
        },
        91136: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => i });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: i = {}, ...r } = t,
                        o = e || 'Internal error';
                    (super(o, r), (this.message = o), (this.code = n), (this.data = i), (this.stack = Error(o).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
            class i extends s {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...n } = {}) {
                    (super(e, { code: t, ...n }), Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        94159: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => d });
            var s = n(53548),
                i = n(32384),
                r = n(92009),
                o = n(90796),
                l = n(6890),
                a = n(19025),
                c = n(58096),
                u = n(84429);
            let d = (0, r.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(o.I),
                    { hash: t } = (0, a.g)(),
                    { screen: n, tab: r } = (0, c.j)();
                return (0, u.c)((s) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, i.rw)(e, {
                            ...s,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(r ?? l.Ve),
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
                                s = 3 === n.length;
                            return { code: n[0], script: s ? n[1] : null, region: s ? n[2] : n[1], quality: t[1] ? parseFloat(t[1].split('=')[1]) : 1 };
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
                (e.exports.pick = function (e, t, s) {
                    if (((s = s || {}), !e || !e.length || !t)) return null;
                    'string' == typeof t && (t = n(t));
                    for (
                        var i = e.map(function (e) {
                                var t = e.split('-'),
                                    n = 3 === t.length;
                                return { code: t[0], script: n ? t[1] : null, region: n ? t[2] : t[1] };
                            }),
                            r = 0;
                        r < t.length;
                        r++
                    )
                        for (
                            var o = t[r],
                                l = o.code.toLowerCase(),
                                a = o.region ? o.region.toLowerCase() : o.region,
                                c = o.script ? o.script.toLowerCase() : o.script,
                                u = 0;
                            u < i.length;
                            u++
                        ) {
                            var d = i[u].code.toLowerCase(),
                                h = i[u].script ? i[u].script.toLowerCase() : i[u].script,
                                p = i[u].region ? i[u].region.toLowerCase() : i[u].region;
                            if (l === d && (s.loose || !c || c === h) && (s.loose || !a || a === p)) return e[u];
                        }
                    return null;
                }));
        },
    },
]);

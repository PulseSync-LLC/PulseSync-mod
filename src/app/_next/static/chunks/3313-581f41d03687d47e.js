(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3313],
    {
        4638: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => c });
            var r = n(53548),
                a = n(92009),
                i = n(67890),
                o = n(59886),
                s = n(84429);
            let c = (0, a.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, o.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, s.c)(() => {
                    n?.started();
                });
            });
        },
        4653: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => o });
            var r = n(95982),
                a = Object.defineProperty,
                i = (e, t, n) => (
                    ((e, t, n) => (t in e ? a(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : (e[t] = n)))(e, 'symbol' != typeof t ? t + '' : t, n),
                    n
                );
            class o {
                constructor({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: t }) {
                    (i(this, 'brandLangs'),
                        i(this, 'brandDefaultLang'),
                        i(this, 'regionLangs'),
                        i(this, 'enableWideLanguageSelectWithBrandLangs'),
                        (this.brandLangs = e.langs),
                        (this.brandDefaultLang = e.defaultLang),
                        (this.regionLangs = e.regionLangs),
                        (this.enableWideLanguageSelectWithBrandLangs = t));
                }
                static parseAcceptLanguage(e) {
                    return r.parse(e).map(({ code: e }) => e);
                }
                getLang({ regionIsoName: e, urlLang: t, cookieLang: n, acceptLangs: r }) {
                    var a, i, o;
                    let s = e ? (null == (a = this.regionLangs) ? void 0 : a[e]) : void 0,
                        c = this.enableWideLanguageSelectWithBrandLangs ? this.brandLangs : null != (i = null == s ? void 0 : s.langs) ? i : this.brandLangs,
                        l = null != (o = null == s ? void 0 : s.defaultLang) ? o : this.brandDefaultLang;
                    return this.selectLang({ supportedLangs: c, defaultLang: l, urlLang: t, cookieLang: n, acceptLangs: r });
                }
                intersect(e, t) {
                    let n = new Set(t);
                    return e.filter((e) => n.has(e));
                }
                selectLang({ supportedLangs: e, defaultLang: t, urlLang: n, cookieLang: r, acceptLangs: a }) {
                    if ('string' == typeof n && e.includes(n)) return n;
                    let i = null != a ? a : [],
                        o = r ? [r, ...i] : i,
                        s = this.intersect(o, e)[0];
                    return void 0 !== s ? s : t;
                }
            }
        },
        15816: (e, t, n) => {
            'use strict';
            n.d(t, { u: () => p });
            var r = n(53548),
                a = n(32384),
                i = n(92009),
                o = n(90796),
                s = n(6890),
                c = n(62939),
                l = n(19025),
                u = n(58096),
                d = n(84429);
            let p = (0, i.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(o.I),
                    { hash: t } = (0, l.g)(),
                    { screen: n, tab: i } = (0, u.j)(),
                    p = (0, r.useContext)(c.k)?.session,
                    { current: f } = (0, r.useRef)(Symbol()),
                    h = !!n,
                    m = (r) => {
                        if (!e || !p || !n?.pageId || void 0 === t || !h) return !1;
                        let o = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(i ?? s.Ve),
                        };
                        return (r ? p.open(f, () => (0, a.Fn)(e, o)) : p.close(f, () => (0, a.PO)(e, o)), !0);
                    },
                    [g, b] = (0, r.useState)(() => ({ session: p, send: m, opened: !1 })),
                    v = g;
                (g.session !== p && b((v = { session: p, send: m, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        h && void 0 !== t && (v.send = m);
                    }, [v, t, h, m]));
                let y = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        y(v, !0),
                        () => {
                            (v.opened && y(v, !1), v.session?.release(f));
                        }
                    ),
                    [f, v, y],
                ),
                    (0, r.useEffect)(() => {
                        y(v, !0);
                    }, [v, t, h, y]));
            });
        },
        37894: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => d });
            var r = n(53548),
                a = n(87539),
                i = n(92009),
                o = n(6890),
                s = n(90796),
                c = n(19025),
                l = n(58096),
                u = n(84429);
            let d = (0, i.n)({ event: 'Tab.Opened', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(s.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: i } = (0, l.j)();
                return (0, u.c)(({ tabId: r = i?.tabId ?? o.w, tabPos: s = i?.tabPos ?? o.Vn, isTabSelectedByDefault: c = i?.isTabSelectedByDefault ?? o.p6 } = {}) => {
                    e &&
                        n?.pageId &&
                        void 0 !== t &&
                        (0, a.TV)(e, {
                            hash: t,
                            pageId: n.pageId,
                            skeletonId: n.skeletonId,
                            mainObjectId: n.mainObjectId,
                            mainObjectType: n.mainObjectType,
                            tabId: r,
                            tabPos: s,
                            isTabSelectedByDefault: c,
                        });
                });
            });
        },
        42824: (e, t, n) => {
            'use strict';
            (n.d(t, { s: () => k }), n(4653));
            function r(e, t, n) {
                return ((t = o(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : (e[t] = n), e);
            }
            function a(e, t) {
                return (
                    (function (e) {
                        if (Array.isArray(e)) return e;
                    })(e) ||
                    (function (e, t) {
                        var n = null == e ? null : ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
                        if (null != n) {
                            var r,
                                a,
                                i,
                                o,
                                s = [],
                                c = !0,
                                l = !1;
                            try {
                                if (((i = (n = n.call(e)).next), 0 === t)) {
                                    if (Object(n) !== n) return;
                                    c = !1;
                                } else for (; !(c = (r = i.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
                            } catch (e) {
                                ((l = !0), (a = e));
                            } finally {
                                try {
                                    if (!c && null != n.return && ((o = n.return()), Object(o) !== o)) return;
                                } finally {
                                    if (l) throw a;
                                }
                            }
                            return s;
                        }
                    })(e, t) ||
                    (function (e, t) {
                        if (e) {
                            if ('string' == typeof e) return i(e, t);
                            var n = Object.prototype.toString.call(e).slice(8, -1);
                            if (('Object' === n && e.constructor && (n = e.constructor.name), 'Map' === n || 'Set' === n)) return Array.from(e);
                            if ('Arguments' === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return i(e, t);
                        }
                    })(e, t) ||
                    (function () {
                        throw TypeError(
                            'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                        );
                    })()
                );
            }
            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r;
            }
            function o(e) {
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
            function s(e, t) {
                var n,
                    r,
                    a = l(e, t, 'get');
                return ((n = e), (r = a).get ? r.get.call(n) : r.value);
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
            function f(e, t) {
                (d(e, t), t.add(e));
            }
            var h = [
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
                    var n = a(t, 2),
                        r = n[0],
                        i = n[1],
                        o = e.lastIndexOf(r);
                    ~o && e.splice(o, 1, i);
                });
            })(h);
            var m = new WeakMap(),
                g = new WeakMap(),
                b = new WeakSet(),
                v = new WeakSet();
            function y() {
                c(this, g, RegExp(s(this, m).join('|'), 'i'));
            }
            function w(e) {
                return s(this, m).indexOf(e.toLowerCase());
            }
            new ((function () {
                var e;
                function t(e) {
                    var n = this;
                    if (!(this instanceof t)) throw TypeError('Cannot call a class as a function');
                    return (
                        f(this, v),
                        f(this, b),
                        p(this, m, { writable: !0, value: void 0 }),
                        p(this, g, { writable: !0, value: void 0 }),
                        c(this, m, e || h.slice()),
                        u(this, b, y).call(this),
                        Object.defineProperties(
                            function (e) {
                                return n.test(e);
                            },
                            Object.entries(Object.getOwnPropertyDescriptors(t.prototype)).reduce(function (e, t) {
                                var i = a(t, 2),
                                    o = i[0],
                                    s = i[1];
                                return (
                                    'function' == typeof s.value && Object.assign(e, r({}, o, { value: n[o].bind(n) })),
                                    'function' == typeof s.get &&
                                        Object.assign(
                                            e,
                                            r({}, o, {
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
                                return new RegExp(s(this, g));
                            },
                        },
                        {
                            key: 'test',
                            value: function (e) {
                                return !!e && s(this, g).test(e);
                            },
                        },
                        {
                            key: 'find',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '',
                                    t = e.match(s(this, g));
                                return t && t[0];
                            },
                        },
                        {
                            key: 'matches',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                return s(this, m).filter(function (t) {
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
                                    s(this, m),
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
                                    n > -1 && s(this, m).splice(n, 1);
                                }
                                u(this, b, y).call(this);
                            },
                        },
                        {
                            key: 'spawn',
                            value: function (e) {
                                return new t(e || s(this, m));
                            },
                        },
                    ]),
                    (function (e, t) {
                        for (var n = 0; n < t.length; n++) {
                            var r = t[n];
                            ((r.enumerable = r.enumerable || !1), (r.configurable = !0), 'value' in r && (r.writable = !0), Object.defineProperty(e, o(r.key), r));
                        }
                    })(t.prototype, e),
                    Object.defineProperty(t, 'prototype', { writable: !1 }),
                    t
                );
            })())();
            let k = 'funtech-lang';
        },
        45149: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => c });
            var r = n(53548),
                a = n(92009),
                i = n(67890),
                o = n(59886),
                s = n(84429);
            let c = (0, a.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: a = !0, onVisibilityChange: c, threshold: l = 0.8 } = e,
                    u = (0, i.N)(),
                    d = (0, o.w)(),
                    p = d?.object,
                    f = d?.block.claimLoadedSession,
                    h = !!d,
                    m = (0, s.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? u.createBlockReporter(d.snapshot) : null)),
                    g = (0, r.useRef)(t),
                    b = (0, r.useRef)(c),
                    [v, y] = (0, r.useState)(null),
                    w = (0, s.c)((e) => y(e));
                ((g.current = t), (b.current = c));
                let k = !!t;
                return (
                    (0, r.useEffect)(() => {
                        if (!a || !v || !p || 'string' != typeof p.scope.objectId || !f || !h || (!k && !v.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            r = null,
                            i = null,
                            o = () => {
                                i && (clearTimeout(i), (i = null));
                                let e = t?.hide();
                                (p.activeViewSession === t && (p.activeViewSession = null), (t = null), e && (r?.hidden({ viewUuid: e }), b.current?.(!1)), (r = null));
                            },
                            s = (
                                g.current ??
                                ((e, t, n) => {
                                    let r = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!r) throw Error('IntersectionObserver is not available');
                                    return new r(e, t);
                                })
                            )(
                                (a) => {
                                    e ||
                                        a.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= l)) return void o();
                                            i ||
                                                t?.isVisible ||
                                                (i = setTimeout(() => {
                                                    i = null;
                                                    let e = m(p, f);
                                                    if (!e) return;
                                                    ((t ??= f() ?? p.viewSession), (p.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((r = e), e.showed({ viewUuid: n }), b.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: l },
                                v,
                            );
                        return (
                            s.observe(v),
                            () => {
                                ((e = !0), o(), s.unobserve(v), s.disconnect());
                            }
                        );
                    }, [v, f, p, n, a, k, l, h, m]),
                    w
                );
            });
        },
        59886: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => u });
            var r = n(53548),
                a = n(25356),
                i = n(905),
                o = n(69952),
                s = n(62939),
                c = n(55490),
                l = n(6890);
            let u = () => {
                let e = (0, r.useContext)(s.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, r.useContext)(c.F) ?? l.Ve,
                    u = (0, r.useContext)(i.S),
                    d = (0, r.useContext)(a.p),
                    p = (0, r.useContext)(o.l),
                    f = (0, r.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: p?.scope ?? null, screen: t, tab: n } : null), [d, u, p, t, n]);
                return (0, r.useMemo)(() => (d && f ? { block: d, object: p, snapshot: f } : null), [d, p, f]);
            };
        },
        65338: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => f });
            var r = n(88800),
                a = n(53548),
                i = n(62939),
                o = n(92009),
                s = n(67890),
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
            let f = (0, o.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let o = (0, s.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === c.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [f, h] = (0, a.useState)(() => {
                            let e = new p(o.createScreenSession().screenViewUuid, o);
                            return { client: o, input: n, isReady: d, scope: d ? o.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: r }) => {
                            let { hash: i } = (0, u.g)(),
                                o = (0, a.useRef)(void 0);
                            (0, a.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === o.current) {
                                    let { href: e, search: t } = window.location;
                                    o.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let a = o.current;
                                a &&
                                    n &&
                                    i &&
                                    ((o.current = null),
                                    (0, l.ID)(e, {
                                        pageId: c.AppScreen.Link,
                                        from: c.AppScreen.Link,
                                        to: r,
                                        hash: i,
                                        deepLink: a,
                                        entityType: c.EntityTypes.Deeplink,
                                        entityId: c.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, i, n, r]);
                        })({ client: o, enabled: t, isScreenReady: d, to: n.pageId }),
                        f.client !== o || f.input.pageId !== n.pageId || f.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new p(o.createScreenSession().screenViewUuid, o),
                            a = { client: o, input: n, isReady: d, scope: d ? o.createScreenScope(n, t) : null, session: t };
                        return (h(a), (0, r.jsx)(i.k, { value: a, children: e }));
                    }
                    if (
                        f.isReady !== d ||
                        f.input.mainObjectType !== n.mainObjectType ||
                        f.input.mainObjectId !== n.mainObjectId ||
                        f.input.displayReasonId !== n.displayReasonId ||
                        f.input.pageIdForFrom !== n.pageIdForFrom ||
                        f.input.pagePlacement !== n.pagePlacement ||
                        f.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...f, input: n, isReady: d, scope: d ? o.createScreenScope(n, f.session) : null };
                        return (h(t), (0, r.jsx)(i.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(i.k, { value: f, children: e });
                },
            );
        },
        67618: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => c });
            var r = n(53548),
                a = n(92009),
                i = n(67890),
                o = n(59886),
                s = n(84429);
            let c = (0, a.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, o.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, s.c)((e) => {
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
                return (function e(a) {
                    if (null === a || 'object' != typeof a) return a;
                    if (-1 !== r.indexOf(a)) return '[Circular]';
                    if ((r.push(a), 'function' == typeof a.toJSON))
                        try {
                            var i = e(a.toJSON());
                            return (r.pop(), i);
                        } catch (e) {
                            return n(e);
                        }
                    if (Array.isArray(a)) {
                        var o = a.map(e);
                        return (r.pop(), o);
                    }
                    var s = Object.keys(a).reduce(function (r, i) {
                        return (
                            (r[i] = e(
                                (function (e, r) {
                                    if (t.call(e, r))
                                        try {
                                            return e[r];
                                        } catch (e) {
                                            return n(e);
                                        }
                                    return e[r];
                                })(a, i),
                            )),
                            r
                        );
                    }, {});
                    return (r.pop(), s);
                })(e);
            }
            ((e.exports = function (e, t, n) {
                return JSON.stringify(r(e), t, n);
            }),
                (e.exports.ensureProperties = r));
        },
        77451: (e, t, n) => {
            'use strict';
            n.d(t, { Jt: () => i, TF: () => s, hZ: () => o });
            var r = function () {
                return (r =
                    Object.assign ||
                    function (e) {
                        for (var t, n = 1, r = arguments.length; n < r; n++)
                            for (var a in (t = arguments[n])) Object.prototype.hasOwnProperty.call(t, a) && (e[a] = t[a]);
                        return e;
                    }).apply(this, arguments);
            };
            function a(e, t) {
                if (!t) return '';
                var n = '; ' + e;
                return !0 === t ? n : n + '=' + t;
            }
            function i(e) {
                return (function (e) {
                    for (var t = {}, n = e ? e.split('; ') : [], r = 0; r < n.length; r++) {
                        var a = n[r].split('='),
                            i = a.slice(1).join('=');
                        '"' === i[0] && (i = i.slice(1, -1));
                        try {
                            t[decodeURIComponent(a[0])] = i.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function o(e, t, n) {
                var i;
                document.cookie =
                    ((i = r({ path: '/' }, n)),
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
                                a('Expires', e.expires ? e.expires.toUTCString() : '') +
                                a('Domain', e.domain) +
                                a('Path', e.path) +
                                a('Secure', e.secure) +
                                a('SameSite', e.sameSite)
                            );
                        })(i));
            }
            function s(e, t) {
                o(e, '', r(r({}, t), { expires: -1 }));
            }
        },
        87539: (e, t, n) => {
            'use strict';
            ((t.TV = function (e, t) {
                let { skeletonId: n = '', mainObjectType: i = a.DomainObjectType.NonApplicable, mainObjectId: o = '' } = t,
                    s = (0, r.makeMetaParams)(1),
                    c = { ...t, skeletonId: n, mainObjectType: i, mainObjectId: o, _meta: s };
                e.trackEvent('Tab.Opened', c);
            }),
                (t.hc = function (e, t) {
                    let { skeletonId: n = '', mainObjectType: i = a.DomainObjectType.NonApplicable, mainObjectId: o = '' } = t,
                        s = (0, r.makeMetaParams)(1),
                        c = { ...t, skeletonId: n, mainObjectType: i, mainObjectId: o, _meta: s };
                    e.trackEvent('Tab.Loaded', c);
                }));
            let r = n(92420),
                a = n(7356);
        },
        94159: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => d });
            var r = n(53548),
                a = n(32384),
                i = n(92009),
                o = n(90796),
                s = n(6890),
                c = n(19025),
                l = n(58096),
                u = n(84429);
            let d = (0, i.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(o.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: i } = (0, l.j)();
                return (0, u.c)((r) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, a.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(i ?? s.Ve),
                        });
                });
            });
        },
        94854: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => c });
            var r = n(53548),
                a = n(92009),
                i = n(67890),
                o = n(59886),
                s = n(84429);
            let c = (0, a.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, o.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, s.c)((e) => {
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
                        var a = e.map(function (e) {
                                var t = e.split('-'),
                                    n = 3 === t.length;
                                return { code: t[0], script: n ? t[1] : null, region: n ? t[2] : t[1] };
                            }),
                            i = 0;
                        i < t.length;
                        i++
                    )
                        for (
                            var o = t[i],
                                s = o.code.toLowerCase(),
                                c = o.region ? o.region.toLowerCase() : o.region,
                                l = o.script ? o.script.toLowerCase() : o.script,
                                u = 0;
                            u < a.length;
                            u++
                        ) {
                            var d = a[u].code.toLowerCase(),
                                p = a[u].script ? a[u].script.toLowerCase() : a[u].script,
                                f = a[u].region ? a[u].region.toLowerCase() : a[u].region;
                            if (s === d && (r.loose || !l || l === p) && (r.loose || !c || c === f)) return e[u];
                        }
                    return null;
                }));
        },
        97155: (e, t, n) => {
            'use strict';
            n.d(t, { YK: () => d });
            var r,
                a,
                i = n(88092),
                o = n(53548),
                s = n(50987);
            (!(function (e) {
                ((e.formatDate = 'FormattedDate'),
                    (e.formatTime = 'FormattedTime'),
                    (e.formatNumber = 'FormattedNumber'),
                    (e.formatList = 'FormattedList'),
                    (e.formatDisplayName = 'FormattedDisplayName'));
            })(r || (r = {})),
                (function (e) {
                    ((e.formatDate = 'FormattedDateParts'),
                        (e.formatTime = 'FormattedTimeParts'),
                        (e.formatNumber = 'FormattedNumberParts'),
                        (e.formatList = 'FormattedListParts'));
                })(a || (a = {})));
            var c = function (e) {
                var t = (0, s.A)(),
                    n = e.value,
                    r = e.children,
                    a = (0, i.__rest)(e, ['value', 'children']);
                return r(t.formatNumberToParts(n, a));
            };
            function l(e) {
                var t = function (t) {
                    var n = (0, s.A)(),
                        r = t.value,
                        a = t.children,
                        o = (0, i.__rest)(t, ['value', 'children']),
                        c = 'string' == typeof r ? new Date(r || 0) : r;
                    return a('formatDate' === e ? n.formatDateToParts(c, o) : n.formatTimeToParts(c, o));
                };
                return ((t.displayName = a[e]), t);
            }
            function u(e) {
                var t = function (t) {
                    var n = (0, s.A)(),
                        r = t.value,
                        a = t.children,
                        c = (0, i.__rest)(t, ['value', 'children']),
                        l = n[e](r, c);
                    if ('function' == typeof a) return a(l);
                    var u = n.textComponent || o.Fragment;
                    return o.createElement(u, null, l);
                };
                return ((t.displayName = r[e]), t);
            }
            function d(e) {
                return e;
            }
            ((c.displayName = 'FormattedNumberParts'),
                (c.displayName = 'FormattedNumberParts'),
                u('formatDate'),
                u('formatTime'),
                u('formatNumber'),
                u('formatList'),
                u('formatDisplayName'),
                l('formatDate'),
                l('formatTime'));
        },
        97882: (e, t, n) => {
            'use strict';
            n.d(t, { h: () => s });
            var r = n(88800),
                a = n(53548),
                i = n(92009),
                o = n(55490);
            let s = (0, i.B)(
                { kind: 'provider', requiredProps: ['tabId', 'tabPos', 'isTabSelectedByDefault'], scope: 'tab' },
                ({ children: e, isTabSelectedByDefault: t, tabId: n, tabPos: i }) => {
                    let s = (0, a.useMemo)(() => ({ isTabSelectedByDefault: t, tabId: n, tabPos: i }), [t, n, i]);
                    return (0, r.jsx)(o.F, { value: s, children: e });
                },
            );
        },
    },
]);

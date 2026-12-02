(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4620],
    {
        4638: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => s });
            var r = n(53548),
                a = n(92009),
                o = n(67890),
                i = n(59886),
                l = n(84429);
            let s = (0, a.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
                    n?.started();
                });
            });
        },
        4653: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => i });
            var r = n(95982),
                a = Object.defineProperty,
                o = (e, t, n) => (
                    ((e, t, n) => (t in e ? a(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : (e[t] = n)))(e, 'symbol' != typeof t ? t + '' : t, n),
                    n
                );
            class i {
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
                    var a, o, i;
                    let l = e ? (null == (a = this.regionLangs) ? void 0 : a[e]) : void 0,
                        s = this.enableWideLanguageSelectWithBrandLangs ? this.brandLangs : null != (o = null == l ? void 0 : l.langs) ? o : this.brandLangs,
                        c = null != (i = null == l ? void 0 : l.defaultLang) ? i : this.brandDefaultLang;
                    return this.selectLang({ supportedLangs: s, defaultLang: c, urlLang: t, cookieLang: n, acceptLangs: r });
                }
                intersect(e, t) {
                    let n = new Set(t);
                    return e.filter((e) => n.has(e));
                }
                selectLang({ supportedLangs: e, defaultLang: t, urlLang: n, cookieLang: r, acceptLangs: a }) {
                    if ('string' == typeof n && e.includes(n)) return n;
                    let o = null != a ? a : [],
                        i = r ? [r, ...o] : o,
                        l = this.intersect(i, e)[0];
                    return void 0 !== l ? l : t;
                }
            }
        },
        39882: (e, t, n) => {
            'use strict';
            n.d(t, { s: () => o });
            var r = n(53548),
                a = n(90796);
            let o = () => {
                let e = (0, r.useContext)(a.I);
                return (0, r.useMemo)(() => (e ? { evgenInstance: e } : null), [e]);
            };
        },
        42824: (e, t, n) => {
            'use strict';
            (n.d(t, { s: () => k }), n(4653));
            function r(e, t, n) {
                return ((t = i(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : (e[t] = n), e);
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
                                o,
                                i,
                                l = [],
                                s = !0,
                                c = !1;
                            try {
                                if (((o = (n = n.call(e)).next), 0 === t)) {
                                    if (Object(n) !== n) return;
                                    s = !1;
                                } else for (; !(s = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); s = !0);
                            } catch (e) {
                                ((c = !0), (a = e));
                            } finally {
                                try {
                                    if (!s && null != n.return && ((i = n.return()), Object(i) !== i)) return;
                                } finally {
                                    if (c) throw a;
                                }
                            }
                            return l;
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
            function l(e, t) {
                var n,
                    r,
                    a = c(e, t, 'get');
                return ((n = e), (r = a).get ? r.get.call(n) : r.value);
            }
            function s(e, t, n) {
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
            function p(e, t) {
                if (t.has(e)) throw TypeError('Cannot initialize the same private elements twice on an object');
            }
            function d(e, t, n) {
                (p(e, t), t.set(e, n));
            }
            function f(e, t) {
                (p(e, t), t.add(e));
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
                    var n = a(t, 2),
                        r = n[0],
                        o = n[1],
                        i = e.lastIndexOf(r);
                    ~i && e.splice(i, 1, o);
                });
            })(g);
            var h = new WeakMap(),
                b = new WeakMap(),
                v = new WeakSet(),
                m = new WeakSet();
            function y() {
                s(this, b, RegExp(l(this, h).join('|'), 'i'));
            }
            function w(e) {
                return l(this, h).indexOf(e.toLowerCase());
            }
            new ((function () {
                var e;
                function t(e) {
                    var n = this;
                    if (!(this instanceof t)) throw TypeError('Cannot call a class as a function');
                    return (
                        f(this, m),
                        f(this, v),
                        d(this, h, { writable: !0, value: void 0 }),
                        d(this, b, { writable: !0, value: void 0 }),
                        s(this, h, e || g.slice()),
                        u(this, v, y).call(this),
                        Object.defineProperties(
                            function (e) {
                                return n.test(e);
                            },
                            Object.entries(Object.getOwnPropertyDescriptors(t.prototype)).reduce(function (e, t) {
                                var o = a(t, 2),
                                    i = o[0],
                                    l = o[1];
                                return (
                                    'function' == typeof l.value && Object.assign(e, r({}, i, { value: n[i].bind(n) })),
                                    'function' == typeof l.get &&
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
                                return new RegExp(l(this, b));
                            },
                        },
                        {
                            key: 'test',
                            value: function (e) {
                                return !!e && l(this, b).test(e);
                            },
                        },
                        {
                            key: 'find',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '',
                                    t = e.match(l(this, b));
                                return t && t[0];
                            },
                        },
                        {
                            key: 'matches',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                return l(this, h).filter(function (t) {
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
                                    l(this, h),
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
                                    n > -1 && l(this, h).splice(n, 1);
                                }
                                u(this, v, y).call(this);
                            },
                        },
                        {
                            key: 'spawn',
                            value: function (e) {
                                return new t(e || l(this, h));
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
            let k = 'funtech-lang';
        },
        45149: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => s });
            var r = n(53548),
                a = n(92009),
                o = n(67890),
                i = n(59886),
                l = n(84429);
            let s = (0, a.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: a = !0, onVisibilityChange: s, threshold: c = 0.8 } = e,
                    u = (0, o.N)(),
                    p = (0, i.w)(),
                    d = p?.object,
                    f = p?.block.claimLoadedSession,
                    g = !!p,
                    h = (0, l.c)((e, t) => (p && p.object === e && p.block.claimLoadedSession === t ? u.createBlockReporter(p.snapshot) : null)),
                    b = (0, r.useRef)(t),
                    v = (0, r.useRef)(s),
                    [m, y] = (0, r.useState)(null),
                    w = (0, l.c)((e) => y(e));
                ((b.current = t), (v.current = s));
                let k = !!t;
                return (
                    (0, r.useEffect)(() => {
                        if (!a || !m || !d || 'string' != typeof d.scope.objectId || !f || !g || (!k && !m.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            r = null,
                            o = null,
                            i = () => {
                                o && (clearTimeout(o), (o = null));
                                let e = t?.hide();
                                (d.activeViewSession === t && (d.activeViewSession = null), (t = null), e && (r?.hidden({ viewUuid: e }), v.current?.(!1)), (r = null));
                            },
                            l = (
                                b.current ??
                                ((e, t, n) => {
                                    let r = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!r) throw Error('IntersectionObserver is not available');
                                    return new r(e, t);
                                })
                            )(
                                (a) => {
                                    e ||
                                        a.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void i();
                                            o ||
                                                t?.isVisible ||
                                                (o = setTimeout(() => {
                                                    o = null;
                                                    let e = h(d, f);
                                                    if (!e) return;
                                                    ((t ??= f() ?? d.viewSession), (d.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((r = e), e.showed({ viewUuid: n }), v.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                m,
                            );
                        return (
                            l.observe(m),
                            () => {
                                ((e = !0), i(), l.unobserve(m), l.disconnect());
                            }
                        );
                    }, [m, f, d, n, a, k, c, g, h]),
                    w
                );
            });
        },
        59886: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => u });
            var r = n(53548),
                a = n(25356),
                o = n(905),
                i = n(69952),
                l = n(62939),
                s = n(55490),
                c = n(6890);
            let u = () => {
                let e = (0, r.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, r.useContext)(s.F) ?? c.Ve,
                    u = (0, r.useContext)(o.S),
                    p = (0, r.useContext)(a.p),
                    d = (0, r.useContext)(i.l),
                    f = (0, r.useMemo)(() => (t && p ? { block: p.scope, filter: u, object: d?.scope ?? null, screen: t, tab: n } : null), [p, u, d, t, n]);
                return (0, r.useMemo)(() => (p && f ? { block: p, object: d, snapshot: f } : null), [p, d, f]);
            };
        },
        61729: (e, t, n) => {
            'use strict';
            ((t.ZP = function (e, t) {
                let {
                        pageStyle: n = a.PageStyles.Fullscreen,
                        pagePlacement: o = a.PagePlacements.Fullscreen,
                        skeletonId: i = '',
                        mainObjectType: l = a.DomainObjectType.NonApplicable,
                        mainObjectId: s = '',
                        tabId: c = '',
                        tabPos: u = 0,
                        isTabSelectedByDefault: p = !1,
                        entityPosX: d = 1,
                        entityPosY: f = 1,
                        objectsCount: g = 0,
                        displayReasonId: h = '',
                        filterKey: b = '',
                        filterValue: v = '',
                        filterPos: m = 0,
                        loadedViewUuid: y = '',
                    } = t,
                    w = (0, r.makeMetaParams)(3),
                    k = {
                        ...t,
                        pageStyle: n,
                        pagePlacement: o,
                        skeletonId: i,
                        mainObjectType: l,
                        mainObjectId: s,
                        tabId: c,
                        tabPos: u,
                        isTabSelectedByDefault: p,
                        entityPosX: d,
                        entityPosY: f,
                        objectsCount: g,
                        displayReasonId: h,
                        filterKey: b,
                        filterValue: v,
                        filterPos: m,
                        loadedViewUuid: y,
                        _meta: w,
                    };
                e.trackEvent('LandingBlock.Loaded', k);
            }),
                (t.sy = function (e, t) {
                    let {
                            pageStyle: n = a.PageStyles.Fullscreen,
                            pagePlacement: o = a.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: p = '',
                            tabPos: d = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: g = 1,
                            entityPosY: h = 1,
                            objectsCount: b = 0,
                            displayReasonId: v = '',
                            filterKey: m = '',
                            filterValue: y = '',
                            filterPos: w = 0,
                            loadedViewUuid: k = '',
                        } = t,
                        j = (0, r.makeMetaParams)(3),
                        L = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: s,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: p,
                            tabPos: d,
                            isTabSelectedByDefault: f,
                            entityPosX: g,
                            entityPosY: h,
                            objectsCount: b,
                            displayReasonId: v,
                            filterKey: m,
                            filterValue: y,
                            filterPos: w,
                            loadedViewUuid: k,
                            _meta: j,
                        };
                    e.trackEvent('LandingBlock.Showed', L);
                }),
                (t.SB = function (e, t) {
                    let {
                            pageStyle: n = a.PageStyles.Fullscreen,
                            pagePlacement: o = a.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: p = '',
                            tabPos: d = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: g = 1,
                            entityPosY: h = 1,
                            objectsCount: b = 0,
                            displayReasonId: v = '',
                            filterKey: m = '',
                            filterValue: y = '',
                            filterPos: w = 0,
                            loadedViewUuid: k = '',
                        } = t,
                        j = (0, r.makeMetaParams)(3),
                        L = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: s,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: p,
                            tabPos: d,
                            isTabSelectedByDefault: f,
                            entityPosX: g,
                            entityPosY: h,
                            objectsCount: b,
                            displayReasonId: v,
                            filterKey: m,
                            filterValue: y,
                            filterPos: w,
                            loadedViewUuid: k,
                            _meta: j,
                        };
                    e.trackEvent('LandingBlock.Hidden', L);
                }),
                (t.QS = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: o = 0,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: d = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: h = '',
                            filterKey: b = '',
                            filterValue: v = '',
                            filterPos: m = 0,
                            deepLink: y = '',
                        } = t,
                        w = (0, r.makeMetaParams)(1),
                        k = {
                            ...t,
                            objectPosX: n,
                            objectPosY: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: s,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: p,
                            entityPosX: d,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: h,
                            filterKey: b,
                            filterValue: v,
                            filterPos: m,
                            deepLink: y,
                            _meta: w,
                        };
                    e.trackEvent('LandingBlock.Navigated', k);
                }),
                (t.b3 = function (e, t) {
                    let {
                            pageStyle: n = a.PageStyles.Fullscreen,
                            pagePlacement: o = a.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: p = '',
                            tabPos: d = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: g = 1,
                            entityPosY: h = 1,
                            objectsCount: b = 0,
                            displayReasonId: v = '',
                            filterKey: m = '',
                            filterValue: y = '',
                            filterPos: w = 0,
                            loadedViewUuid: k = '',
                            deepLink: j = '',
                        } = t,
                        L = (0, r.makeMetaParams)(3),
                        S = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: s,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: p,
                            tabPos: d,
                            isTabSelectedByDefault: f,
                            entityPosX: g,
                            entityPosY: h,
                            objectsCount: b,
                            displayReasonId: v,
                            filterKey: m,
                            filterValue: y,
                            filterPos: w,
                            loadedViewUuid: k,
                            deepLink: j,
                            _meta: L,
                        };
                    e.trackEvent('LandingBlock.Navigated', S);
                }),
                (t.er = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: o = 0,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: d = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: h = '',
                            filterKey: b = '',
                            filterValue: v = '',
                            filterPos: m = 0,
                        } = t,
                        y = (0, r.makeMetaParams)(1),
                        w = {
                            ...t,
                            objectPosX: n,
                            objectPosY: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: s,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: p,
                            entityPosX: d,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: h,
                            filterKey: b,
                            filterValue: v,
                            filterPos: m,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Started', w);
                }),
                (t.h_ = function (e, t) {
                    let {
                            objectPosX: n = 0,
                            objectPosY: o = 0,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: d = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: h = '',
                            filterKey: b = '',
                            filterValue: v = '',
                            filterPos: m = 0,
                        } = t,
                        y = (0, r.makeMetaParams)(1),
                        w = {
                            ...t,
                            objectPosX: n,
                            objectPosY: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: s,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: p,
                            entityPosX: d,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: h,
                            filterKey: b,
                            filterValue: v,
                            filterPos: m,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', w);
                }),
                (t.eN = function (e, t) {
                    let {
                            pageStyle: n = a.PageStyles.Fullscreen,
                            pagePlacement: o = a.PagePlacements.Fullscreen,
                            skeletonId: i = '',
                            mainObjectType: l = a.DomainObjectType.NonApplicable,
                            mainObjectId: s = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: p = '',
                            tabPos: d = 0,
                            isTabSelectedByDefault: f = !1,
                            entityPosX: g = 1,
                            entityPosY: h = 1,
                            objectsCount: b = 0,
                            displayReasonId: v = '',
                            filterKey: m = '',
                            filterValue: y = '',
                            filterPos: w = 0,
                            loadedViewUuid: k = '',
                        } = t,
                        j = (0, r.makeMetaParams)(3),
                        L = {
                            ...t,
                            pageStyle: n,
                            pagePlacement: o,
                            skeletonId: i,
                            mainObjectType: l,
                            mainObjectId: s,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: p,
                            tabPos: d,
                            isTabSelectedByDefault: f,
                            entityPosX: g,
                            entityPosY: h,
                            objectsCount: b,
                            displayReasonId: v,
                            filterKey: m,
                            filterValue: y,
                            filterPos: w,
                            loadedViewUuid: k,
                            _meta: j,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', L);
                }));
            let r = n(92420),
                a = n(7356);
        },
        67618: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => s });
            var r = n(53548),
                a = n(92009),
                o = n(67890),
                i = n(59886),
                l = n(84429);
            let s = (0, a.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        94854: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => s });
            var r = n(53548),
                a = n(92009),
                o = n(67890),
                i = n(59886),
                l = n(84429);
            let s = (0, a.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, i.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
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
                            o = 0;
                        o < t.length;
                        o++
                    )
                        for (
                            var i = t[o],
                                l = i.code.toLowerCase(),
                                s = i.region ? i.region.toLowerCase() : i.region,
                                c = i.script ? i.script.toLowerCase() : i.script,
                                u = 0;
                            u < a.length;
                            u++
                        ) {
                            var p = a[u].code.toLowerCase(),
                                d = a[u].script ? a[u].script.toLowerCase() : a[u].script,
                                f = a[u].region ? a[u].region.toLowerCase() : a[u].region;
                            if (l === p && (r.loose || !c || c === d) && (r.loose || !s || s === f)) return e[u];
                        }
                    return null;
                }));
        },
    },
]);

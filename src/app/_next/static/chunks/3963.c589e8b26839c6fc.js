'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3963],
    {
        53963: (e, t, r) => {
            (r.r(t), r.d(t, { createClientContainer: () => e8 }));
            var o = r(98283),
                n = r(30282),
                s = r(77348),
                i = r(40441),
                a = r(8819),
                l = r(32813),
                u = r(54264),
                c = r(75994),
                g = r(44084),
                d = r(52028),
                h = r(27253),
                G = r(10285),
                p = r(42668),
                f = r(83620),
                R = r(77584),
                v = r(35264),
                m = r(33850),
                b = r(86057),
                w = r(82740),
                V = r(32030),
                k = r(44928),
                P = r(39968),
                C = r(72882),
                y = r(7527),
                L = r(30868),
                U = r(25454),
                A = r(94899),
                E = r(46414),
                q = r(29636),
                S = r(27822),
                D = r(7809),
                W = r(64966),
                _ = r(54300),
                H = r(82556),
                T = r(24041),
                x = r(66880),
                M = r(80690),
                Z = r(97860),
                I = r(96614),
                B = r(51751),
                z = r(63111),
                O = r(61624),
                X = r(93452),
                N = r(87671),
                Y = r(85281),
                Q = r(2410),
                $ = r(28800),
                j = r(60520),
                F = r(39964),
                K = r(80500),
                J = r(83692),
                ee = r(35486),
                et = r(63744),
                er = r(27114),
                eo = r(7588),
                en = r(48018),
                es = r(5993),
                ei = r(11551),
                ea = r(8868),
                el = r(95212),
                eu = r(9176),
                ec = r(92360),
                eg = r(78572),
                ed = r(14372),
                eh = r(22e3),
                eG = r(20049),
                ep = r(66363),
                ef = r(31015),
                eR = r(70030),
                ev = r(96820),
                em = r(53647),
                eb = r(70844),
                ew = r(65416),
                eV = r(8438),
                ek = r(9519),
                eP = r(54020),
                eC = r(15253),
                ey = r(44698);
            class eL extends ey.P {
                getRedirectUri() {
                    let e = ''.concat(this.pathname).concat(this.searchParams ? '?'.concat(this.searchParams) : '');
                    return 'https://'.concat(this.host).concat(e);
                }
                getPassportPushUrl(e) {
                    let {
                            passportCredentials: { host: t },
                        } = this.config,
                        r = (0, G.r)(t, this.tld, p.B),
                        o = new URLSearchParams({ retpath: e, uuid: (0, eP.A)() });
                    return ''.concat(r, '/push?').concat(o.toString());
                }
                get authorizationUrl() {
                    let e = this.getPassportHostWithTld(this.tld, p.B);
                    if (!e) return;
                    let t = new URLSearchParams({ origin: this.passportOrigin, retpath: this.getRedirectUri(), language: this.language });
                    return ''.concat(e, '/auth?').concat(t.toString());
                }
                get childPageUrl() {
                    let e = this.getPassportHostWithTld(this.tld, p.B);
                    if (!e) return;
                    let t = new URLSearchParams({ origin: this.passportOrigin, retpath: this.getRedirectUri(), language: this.language });
                    return ''.concat(e, '/auth/child/restrict?').concat(t.toString());
                }
                getAuthorizationUrlWithParams(e) {
                    let t = this.getPassportHostWithTld(this.tld, p.B);
                    if (t) return ''.concat(t, '/auth?').concat(e.toString());
                }
                get token() {}
                get yandexUid() {
                    return this.storage.get(eC.c.YandexUid, !1) || void 0;
                }
                constructor(e, t, r) {
                    (super(e, t), (0, ek._)(this, 'language', void 0), (this.language = r));
                }
            }
            class eU extends eL {
                get isPassportLoginChanged() {
                    return this.passportLogin !== this.passportLoginCached;
                }
                checkPassportLoginCookieChange() {
                    this.isPassportLoginChanged && this.reloadPage();
                }
                checkPassportLoginCookieChangeWithMultiAuth() {
                    this.isPassportLoginChanged && this.changeUser();
                }
                reloadPage() {
                    window.location.reload();
                }
                setUid(e) {
                    this.userId.setPassportUid(e);
                }
                redirectToAuthorizationUrl() {
                    this.authorizationUrl && this.redirect(this.authorizationUrl);
                }
                redirectToChildPageUrl() {
                    this.childPageUrl && this.redirect(this.childPageUrl);
                }
                get passportLogin() {
                    return this.storage.get(eC.c.YandexLogin, !1) || void 0;
                }
                async check() {}
                changeUser() {
                    var e;
                    if (void 0 === this.userId.getPassportUid()) return;
                    let t = 'auth-iframe-'.concat((0, eP.A)()),
                        r = (0, G.r)(this.config.passportCredentials.host, this.tld, p.B),
                        o = document.createElement('iframe'),
                        n = document.createElement('form');
                    (n.setAttribute('method', 'POST'),
                        n.setAttribute('action', ''.concat(r, '/passport?mode=embeddedauth')),
                        n.setAttribute('target', t),
                        n.setAttribute('class', 'hidden'),
                        o.setAttribute('name', t),
                        o.setAttribute('src', 'about:blank'),
                        o.setAttribute('class', 'hidden'));
                    let s = null != (e = this.storage.get(eC.c.YandexUid, !1)) ? e : '';
                    (Object.entries({
                        action: 'change_default',
                        uid: String(this.userId.getPassportUid()),
                        retpath: ''.concat(window.location.origin, '/login-status'),
                        yu: s,
                    }).forEach((e) => {
                        let [t, r] = e,
                            o = document.createElement('input');
                        (o.setAttribute('type', 'hidden'), o.setAttribute('name', t), o.setAttribute('value', r), n.appendChild(o));
                    }),
                        document.body.appendChild(n),
                        document.body.appendChild(o),
                        n.submit());
                }
                observe(e) {
                    if (e) {
                        ((this.observerCallback = this.checkPassportLoginCookieChangeWithMultiAuth.bind(this)), window.addEventListener('focus', this.observerCallback));
                        return;
                    }
                    this.intervalId = setInterval(this.checkPassportLoginCookieChange.bind(this), 5e3);
                }
                disconnect() {
                    (this.observerCallback && window.removeEventListener('focus', this.observerCallback), clearInterval(this.intervalId));
                }
                constructor(e, t, r, o) {
                    (super(e, t, r),
                        (0, ek._)(this, 'userId', void 0),
                        (0, ek._)(this, 'passportLoginCached', void 0),
                        (0, ek._)(this, 'intervalId', void 0),
                        (0, ek._)(this, 'observerCallback', void 0),
                        (this.userId = o),
                        (this.passportLoginCached = this.passportLogin));
                }
            }
            var eA = r(55267),
                eE = r(3629),
                eq = r(23405),
                eS = r(72694);
            class eD {
                onChangeLanguage(e) {
                    if ('string' == typeof this.token && this.token.length > 0) {
                        let t = 'https://yandex.'.concat(this.tld, '/portal/set/lang/'),
                            r = encodeURIComponent(window.location.href),
                            o = ''.concat(t, '?intl=').concat(e, '&retpath=').concat(r, '&sk=').concat(this.token);
                        window.location.assign(o);
                    } else window.location.reload();
                }
                constructor(e, t) {
                    ((0, ek._)(this, 'tld', void 0), (0, ek._)(this, 'token', void 0), (this.tld = e), (this.token = t));
                }
            }
            var eW = r(83602),
                e_ = r(66059),
                eH = r(42953),
                eT = r(8193),
                ex = r(43540),
                eM = r(4086),
                eZ = r(71575),
                eI = r(3744),
                eB = r(42159),
                ez = r(80643),
                eO = r(8646),
                eX = r(85230);
            let eN = (e) => {
                let { createDefaultHttpClient: t, defaultPrefixUrl: r, i18nStorage: o, publicConfig: n, userId: s } = e;
                return (e, i, a) => {
                    var l;
                    let u = n.resources.musicExternalApi,
                        c = null != (l = null == a ? void 0 : a.prefixUrl) ? l : r,
                        g = o.getLanguage(),
                        d = null == a ? void 0 : a.httpClient;
                    return (
                        void 0 === d && (d = t()),
                        new e(d, {
                            prefixUrl: c,
                            retryPolicyConfig: u.retryPolicyConfig,
                            timeouts: u.timeouts[i],
                            params: {
                                common: {
                                    client: (0, eX._)(),
                                    language: g,
                                    get multiAuthUserId() {
                                        return s.getPassportUid();
                                    },
                                },
                            },
                        })
                    );
                };
            };
            var eY = r(87123),
                eQ = r(64965),
                e$ = r(74527);
            let ej = /^application\/json(;\s?charset=\S+)?$/;
            class eF {
                async afterResponse(e) {
                    try {
                        if (!e.headers['content-range'] && e.headers['content-type'] && ej.test(e.headers['content-type'])) {
                            let t = await e.clone().json();
                            if (
                                ((e) => {
                                    if (e && 'object' == typeof e && 'type' in e && 'captcha' === e.type) {
                                        let { captcha: t } = e;
                                        if (t && t['captcha-page']) return !0;
                                    }
                                    return !1;
                                })(t)
                            ) {
                                let { captcha: e } = t;
                                window.location.replace(e['captcha-page']);
                            }
                        }
                    } catch (e) {
                        e instanceof Error && this.logger.error(e);
                    }
                    return e;
                }
                beforeRequest(e) {
                    let t = window.location.href;
                    ((e) => {
                        let t;
                        try {
                            let r = e.map((e) => {
                                let t = new URL(e);
                                return ''.concat(t.protocol).concat(t.hostname.split('.').slice(-2).join('.'));
                            });
                            t = r.every((e) => e === r[0]);
                        } catch (e) {
                            t = !1;
                        }
                        return t;
                    })([t, e.url]) && (e.headers.set('X-Requested-With', 'XMLHttpRequest'), e.headers.set('X-Retpath-Y', t));
                }
                get afterResponseHook() {
                    return this.afterResponse.bind(this);
                }
                get beforeRequestHook() {
                    return this.beforeRequest.bind(this);
                }
                constructor(e) {
                    ((0, ek._)(this, 'logger', void 0), (this.logger = e));
                }
            }
            var eK = r(71625);
            let eJ = (e, t) => {
                let { browserName: r, browserVersion: o, newConnector: n } = t,
                    s = e.get(eM.oo),
                    i = e.get(eM.Zf),
                    a = (0, eP.A)(),
                    l = {
                        info: { app_name: r || 'Browser', app_version: o || '', title: 'Browser '.concat(r), device_id: a, type: eK.bq.WEB },
                        volumeGranularity: 20,
                        get defaultVolume() {
                            var u;
                            return null != (u = s.get(eC.c.YmPlayerVolume)) ? u : void 0;
                        },
                    },
                    c = e.get(eM.WA).getPassportUid(),
                    g = e.get(eM.QG),
                    d = e.get(eM.V4),
                    h = e.get(eM.UB),
                    G = e.get(eM.Tq),
                    p = [new eK.zT(h)];
                return (
                    G && p.push(new eK.qP(G)),
                    new eK.Jd({
                        logger: i,
                        deviceConfig: l,
                        multiAuthUserId: c,
                        oauth: g.token,
                        ynisonConnectionConfig: d.ynisonConnectionConfig,
                        metricsTransport: p,
                        variables: {
                            newConnector: n,
                            isShadow: !0,
                            get puid() {
                                return e.get(eM.WA).getPassportUid();
                            },
                        },
                    })
                );
            };
            var e0 = r(10466),
                e4 = r(59174);
            async function e8(e) {
                let {
                        tld: t,
                        env: ek,
                        publicConfig: eP,
                        serverDetectedLocale: ey,
                        changeLanguageToken: eL,
                        browserName: eX,
                        browserVersion: ej,
                        executionContextStore: eK,
                        customApiPrefixUrl: e8,
                        customApiToken: e1,
                    } = e,
                    e2 = (0, n.u0)(eP, t, e8),
                    e6 = await (0, eq.B)(ek),
                    e3 = 'production' !== ek ? eG.PW : void 0,
                    e5 = new i.Dt()
                        .registerMany({
                            [eM.SX]: (0, i.Gr)(() => ek),
                            [eM.S1]: (0, i.Gr)(() => (0, ez.k)()),
                            [eM.V4]: (0, i.Gr)(() => eP),
                            [eM.xF]: (0, i.Gr)(() => null),
                            [eM.qt]: (0, i.Gr)(() => e2),
                            [eM.P0]: (0, i.Gr)(() => new s.q(e6)),
                            [eM.Zi]: (0, i.Gr)(() => new eS.Y(eK)),
                        })
                        .register(
                            eM.WA,
                            (0, i.Gr)((e) => {
                                let t = e.get(eM.Zi);
                                return new ex.V(t);
                            }),
                        )
                        .register(
                            eM.cI,
                            (0, i.Gr)((e) => {
                                let { mocks: r } = e.get(eM.V4);
                                return (0, e4.p)({
                                    serviceWorkerPath: '/ya-music-service-worker.js',
                                    config: { mocks: r.enabled },
                                    urlCapturePattern: r.urlCapturePattern,
                                    musicExternalApiPrefixUrl: e2,
                                    tld: t,
                                });
                            }),
                        )
                        .registerMany({
                            [eM.Zf]: (0, i.Gr)((e) => {
                                let t = e.get(eM.P0).get(eE.qV);
                                return new g.r({
                                    maxLogLevel: c.cm.DEBUG,
                                    secureFields: ep.xW,
                                    disableLogToConsole: !t,
                                    additionalData: {
                                        get puid() {
                                            return e.get(eM.WA).getPassportUid();
                                        },
                                    },
                                });
                            }),
                            [eM.TK]: (0, i.Gr)((e) =>
                                (0, e_.b)(
                                    new g.r({
                                        maxLogLevel: c.cm.DEBUG,
                                        secureFields: ep.xW,
                                        disableLogToConsole: 'development' !== e.get(eM.SX),
                                        additionalData: {
                                            get puid() {
                                                return e.get(eM.WA).getPassportUid();
                                            },
                                        },
                                    }),
                                ),
                            ),
                            [eM.oo]: (0, i.Gr)(() => new em.V8()),
                            [eM.DP]: (0, i.Gr)(() => new em.V8()),
                            [eM.iP]: (0, i.Gr)((e) => {
                                let t = e.get(eM.cI),
                                    r = (0, ef.wS)(t);
                                return (r.initialize(), r);
                            }),
                            [eM.RG]: (0, i.Gr)(async (e) => {
                                let {
                                    mocks: { enabled: o, mocksProviderUrl: n, urlCapturePattern: s },
                                } = e.get(eM.V4);
                                if (!o) return () => Promise.resolve(null);
                                let { initMocks: i } = await Promise.all([r.e(8019), r.e(3037)]).then(r.bind(r, 33037)),
                                    a = e.get(eM.DP),
                                    l = e.get(eM.Zf),
                                    u = e.get(eM.cI),
                                    c = () => {
                                        var e;
                                        return null != (e = a.get(h.L, !1)) ? e : null;
                                    },
                                    g = s || ''.concat(e2, '/*');
                                return () =>
                                    i({
                                        getMocksConfiguration: c,
                                        log: (e, t) => l.debug('[Mocks] | client: '.concat(e), t),
                                        mocksProviderUrl: n,
                                        serviceWorkerUrl: u,
                                        urlCapturePattern: (0, G.r)(g, t, p.B),
                                    }).catch((e) => l.debug('[Mocks] | client: initialization failed. '.concat(e)));
                            }),
                            [eM.U2]: (0, i.Gr)(() => new em.si()),
                            [eM.vH]: (0, i.Gr)(() => new em.fW()),
                            [eM.y$]: (0, i.Gr)(() => new ev.Mz({ config: { useEntitiesStorage: !1, useFileStorage: !1, useResponseCacheStorage: !1 } })),
                            [eM.Xc]: (0, i.Gr)((e) => {
                                let r = e.get(eM.oo),
                                    o = e.get(eM.Zf),
                                    { i18n: n } = e.get(eM.V4),
                                    s = new Date(Date.now() + 24 * n.cookieExpirationDays * 36e5);
                                return new eW.E({
                                    serverDetectedLocale: ey,
                                    logger: o,
                                    changeLanguageHandler: new eD(t, eL),
                                    storage: {
                                        get: () => r.get(eC.c.SavedUserLanguage, !1),
                                        set(e) {
                                            r.set(eC.c.SavedUserLanguage, e, { path: '/', domain: window.location.hostname, expires: s, secure: !0 }, !1);
                                        },
                                    },
                                });
                            }),
                            [eM.Hm]: (0, i.P9)(
                                () =>
                                    function () {
                                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                        return new l.Q(e);
                                    },
                            ),
                            [eM.gu]: (0, i.P9)(
                                () =>
                                    function () {
                                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                        return new a.S(e);
                                    },
                            ),
                        })
                        .registerMany({
                            [eM.QG]: (0, i.Gr)((e) => new eU(e.get(eM.DP), e.get(eM.V4), e.get(eM.Xc).getLanguage(), e.get(eM.WA))),
                            [eM.OP]: (0, i.P9)(
                                (e) =>
                                    function () {
                                        var t, r, o, n, s, i;
                                        let a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                            l = arguments.length > 1 ? arguments[1] : void 0,
                                            u = e.get(eM.Zf),
                                            {
                                                resources: { musicExternalApi: c },
                                            } = e.get(eM.V4),
                                            g = new ep.NS(u),
                                            d = new eF(u);
                                        return (
                                            (a.timeout = c.defaultTimeout),
                                            (a.hooks = {
                                                afterResponse: [d.afterResponseHook, ...((null == a || null == (t = a.hooks) ? void 0 : t.afterResponse) || [])],
                                                afterTimeout: [g.beforeErrorHook, ...((null == a || null == (r = a.hooks) ? void 0 : r.afterTimeout) || [])],
                                                beforeError: [g.beforeErrorHook, ...((null == a || null == (o = a.hooks) ? void 0 : o.beforeError) || [])],
                                                beforeRequest: [
                                                    eG.xW,
                                                    (0, eG.uY)(e1),
                                                    ...(e3 ? [e3] : []),
                                                    d.beforeRequestHook,
                                                    ...((null == a || null == (n = a.hooks) ? void 0 : n.beforeRequest) || []),
                                                ],
                                                beforeRetry: [eG.ie, g.beforeRetryHook, ...((null == a || null == (s = a.hooks) ? void 0 : s.beforeRetry) || [])],
                                                onRequestDone: [...((null == a || null == (i = a.hooks) ? void 0 : i.onRequestDone) || [])],
                                            }),
                                            l(a)
                                        );
                                    },
                            ),
                        })
                        .registerMany({
                            [eM.A4]: (0, i.P9)(
                                (e) =>
                                    function () {
                                        var t;
                                        let r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                            o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e.get(eM.OP),
                                            n = e.get(eM.QG),
                                            s = e.get(eM.Hm),
                                            i = e.get(eM.Xc),
                                            a = e.get(eM.V4),
                                            l = e.get(eM.WA),
                                            u = o({ credentials: 'include' }, s),
                                            c = eN({ createDefaultHttpClient: () => u, defaultPrefixUrl: e2, i18nStorage: i, publicConfig: a, userId: l })(
                                                f.Q,
                                                'accountResource',
                                            );
                                        return (
                                            (r.hooks = { beforeError: [(0, eA.o)(n, c), ...((null == r || null == (t = r.hooks) ? void 0 : t.beforeError) || [])] }),
                                            o(r, s)
                                        );
                                    },
                            ),
                            [eM.mr]: (0, i.P9)(
                                (e) =>
                                    function () {
                                        var t, r, o, n, s, i;
                                        let a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                            l = e.get(eM.Hm),
                                            u = e.get(eM.Zf),
                                            {
                                                resources: { musicExternalApi: c },
                                            } = e.get(eM.V4),
                                            g = new ep.NS(u);
                                        return (
                                            (a.timeout = c.defaultTimeout),
                                            (a.hooks = {
                                                afterResponse: [...((null == a || null == (t = a.hooks) ? void 0 : t.afterResponse) || [])],
                                                afterTimeout: [g.beforeErrorHook, ...((null == a || null == (r = a.hooks) ? void 0 : r.afterTimeout) || [])],
                                                beforeError: [g.beforeErrorHook, ...((null == a || null == (o = a.hooks) ? void 0 : o.beforeError) || [])],
                                                beforeRequest: [eG.xW, ...((null == a || null == (n = a.hooks) ? void 0 : n.beforeRequest) || [])],
                                                beforeRetry: [eG.ie, g.beforeRetryHook, ...((null == a || null == (s = a.hooks) ? void 0 : s.beforeRetry) || [])],
                                                onRequestDone: [...((null == a || null == (i = a.hooks) ? void 0 : i.onRequestDone) || [])],
                                            }),
                                            l(a)
                                        );
                                    },
                            ),
                        })
                        .register(
                            eM.CR,
                            (0, i.P9)(
                                (e) =>
                                    function () {
                                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                        return e.get(eM.A4)(t, e.get(eM.gu));
                                    },
                            ),
                        )
                        .register(
                            eM.GV,
                            (0, i.P9)((e) => {
                                let t = e.get(eM.qt),
                                    r = e.get(eM.Xc),
                                    o = e.get(eM.V4);
                                return eN({
                                    createDefaultHttpClient: () => e.get(eM.A4)({ credentials: 'include' }),
                                    defaultPrefixUrl: t,
                                    i18nStorage: r,
                                    publicConfig: o,
                                    userId: e.get(eM.WA),
                                });
                            }),
                        )
                        .registerMany({
                            [eM.$I]: (0, i.Gr)((e) => e.get(eM.GV)(f.Q, 'accountResource')),
                            [eM._1]: (0, i.Gr)((e) => e.get(eM.GV)(R.d, 'usersResource')),
                            [eM.V3]: (0, i.Gr)((e) => e.get(eM.GV)(v.G, 'landingResource')),
                            [eM.Lb]: (0, i.Gr)((e) => e.get(eM.GV)(m.H, 'landing3Resource')),
                            [eM.tz]: (0, i.Gr)((e) => e.get(eM.GV)(b.B, 'landingResource')),
                            [eM.$8]: (0, i.Gr)((e) => e.get(eM.GV)(w.w, 'libraryResource')),
                            [eM.Oo]: (0, i.Gr)((e) => e.get(eM.GV)(V.L, 'tracksResource')),
                            [eM.$5]: (0, i.Gr)((e) => e.get(eM.GV)(k._, 'availabilityResource')),
                            [eM.qT]: (0, i.Gr)((e) => e.get(eM.GV)(P.v, 'getFileInfoResource')),
                            [eM.DV]: (0, i.Gr)((e) => e.get(eM.GV)(C.K, 'resourcesResource')),
                            [eM.X4]: (0, i.Gr)((e) => e.get(eM.GV)(y.a, 'topResource')),
                            [eM.O9]: (0, i.Gr)((e) => e.get(eM.GV)(L.b, 'artistsResource')),
                            [eM.E]: (0, i.Gr)((e) => e.get(eM.GV)(U.V, 'slidesResource')),
                            [eM.wH]: (0, i.Gr)((e) => e.get(eM.GV)(A.c, 'redAlertResource')),
                            [eM.ok]: (0, i.Gr)((e) => e.get(eM.GV)(E.Z, 'rotorResource')),
                            [eM.X8]: (0, i.Gr)((e) => e.get(eM.GV)(q.w, 'waveResource')),
                            [eM.yq]: (0, i.Gr)((e) => e.get(eM.GV)(S.p, 'searchResource')),
                            [eM.NN]: (0, i.Gr)((e) => e.get(eM.GV)(D.v, 'searchResource')),
                            [eM.qN]: (0, i.Gr)((e) => e.get(eM.GV)(W.T, 'playlistResource')),
                            [eM.ro]: (0, i.Gr)((e) => e.get(eM.GV)(_.e, 'playlistsResource')),
                            [eM.nM]: (0, i.Gr)((e) => e.get(eM.GV)(H.o, 'pinResource')),
                            [eM.Ut]: (0, i.Gr)((e) => e.get(eM.GV)(T.$, 'metatagsResource')),
                            [eM.K1]: (0, i.Gr)((e) => e.get(eM.GV)(x.p, 'tagResource')),
                            [eM.eu]: (0, i.Gr)((e) => e.get(eM.GV)(M.D, 'feedResource')),
                            [eM.SD]: (0, i.Gr)((e) => e.get(eM.GV)(Z.F, 'wizard3Resource')),
                            [eM.aE]: (0, i.Gr)((e) => e.get(eM.GV)(I.l, 'pinsResource')),
                            [eM.ki]: (0, i.Gr)((e) => e.get(eM.GV)(B.I, 'musicHistoryResource')),
                            [eM.c9]: (0, i.Gr)((e) => e.get(eM.GV)(z.s, 'dynamicPagesResource')),
                            [eM.en]: (0, i.Gr)((e) => e.get(eM.GV)(O.B, 'chartResource')),
                            [eM.jQ]: (0, i.Gr)((e) => e.get(eM.GV)(X._, 'clipsResource')),
                            [eM.cZ]: (0, i.Gr)((e) => e.get(eM.GV)(N.c, 'lyricViewsResource')),
                            [eM.Zl]: (0, i.Gr)((e) => e.get(eM.GV)(Y.D, 'nonMusicResource')),
                            [eM.CN]: (0, i.Gr)((e) => e.get(eM.GV)(Q.N, 'donationResource')),
                            [eM.JM]: (0, i.Gr)((e) => e.get(eM.GV)($.c, 'streamsResource')),
                            [eM.P1]: (0, i.Gr)((e) => e.get(eM.GV)(j.S, 'loaderResource')),
                            [eM.re]: (0, i.Gr)((e) => {
                                let t = e.get(eM.GV),
                                    r = e.get(eM.mr)({ credentials: 'omit' });
                                return t(F.s, 'prefixlessResource', { httpClient: r, prefixUrl: '' });
                            }),
                            [eM.Lk]: (0, i.Gr)((e) => e.get(eM.GV)(K.g, 'filtersResource')),
                            [eM.uM]: (0, i.Gr)((e) => {
                                var r;
                                let { acqOffers: s } = e.get(eM.V4),
                                    { rumSettings: i } = (0, n.$5)(),
                                    { brand: a, service: l, environment: u, appVersion: c } = s,
                                    { platform: g, page: d } = i,
                                    h = e.get(eM.QG),
                                    G = e.get(eM.Xc).getLanguage(),
                                    p = e.get(eM.A4),
                                    f = h.token || null,
                                    R = p({ credentials: f ? 'omit' : 'include' }),
                                    v = e.get(eM.Zf),
                                    { request_id: m, puid: b } = null != (r = e.get(eM.Zi).getStore()) ? r : {};
                                return new o.mZ({
                                    brand: a,
                                    service: l,
                                    environment: u,
                                    appVersion: c,
                                    etld: 'yandex.'.concat(t),
                                    platform: 'Web',
                                    lang: G,
                                    oAuthToken: f,
                                    authMethod: f ? 'oauth' : 'default',
                                    requester: (0, e0.n)(R, v),
                                    puid: (null == b ? void 0 : b.toString()) || null,
                                    rumOptions: { platform: g, page: d, requestId: m },
                                });
                            }),
                            [eM.$$]: (0, i.Gr)((e) => e.get(eM.GV)(J.E, 'ugcResource')),
                            [eM.sv]: (0, i.Gr)((e) => e.get(eM.GV)(ee.L, 'collectionResource')),
                            [eM.gd]: (0, i.Gr)((e) => e.get(eM.GV)(et.z, 'adsResource')),
                            [eM.Ez]: (0, i.Gr)((e) => e.get(eM.GV)(er.l, 'personalResource')),
                            [eM.N1]: (0, i.Gr)((e) => e.get(eM.GV)(eo.H, 'disclaimersResource')),
                            [eM.u2]: (0, i.Gr)((e) => e.get(eM.GV)(en.J, 'familyResource')),
                            [eM.TD]: (0, i.Gr)((e) => e.get(eM.GV)(es.L, 'childrenLandingResource')),
                            [eM.wK]: (0, i.Gr)((e) => e.get(eM.GV)(ei.u, 'landingBlocksResource')),
                            [eM.dh]: (0, i.Gr)((e) => e.get(eM.GV)(ea.q, 'promoResource')),
                            [eM.LC]: (0, i.Gr)((e) => {
                                let t = e.get(eM.CR),
                                    r = e.get(eM.V4),
                                    o = t({ credentials: 'include' }),
                                    n = r.resources.musicExternalApi;
                                return (0, e$._)({ httpClient: o, musicExternalApi: n, publicConfig: r });
                            }),
                            [eM.W5]: (0, i.Gr)((e) => {
                                let t = e.get(eM.CR),
                                    r = e.get(eM.V4),
                                    o = t({ credentials: 'include' });
                                return (0, eQ.Z)({ httpClient: o, publicConfig: r });
                            }),
                            [eM.EN]: (0, i.Gr)((e) => e.get(eM.GV)(el._, 'afterTrackResource')),
                            [eM.PL]: (0, i.Gr)((e) => e.get(eM.GV)(eu.w, 'labelsResource')),
                            [eM.DT]: (0, i.Gr)((e) => e.get(eM.GV)(ec.O, 'concertsResource')),
                            [eM.dA]: (0, i.Gr)((e) => e.get(eM.GV)(eg.Q, 'wordsResource')),
                            [eM.$Y]: (0, i.Gr)((e) => e.get(eM.GV)(ed.C, 'wheelResource')),
                            [eM.VR]: (0, i.P9)((e) => () => {
                                let t = e.get(eM.A4),
                                    r = e.get(eM.V4),
                                    o = (0, eY.i)({ httpClientFactory: t, publicConfig: r });
                                return (0, eH.P)({ probe: (e) => o.ping({ signal: e }) });
                            }),
                            [eM.zj]: (0, i.Gr)((e) => e.get(eM.GV)(eh.U, 'lumenResource')),
                            [eM.RD]: (0, i.Gr)((e) => (0, eT.L)(e.get(eM.Zf))),
                            [eM.vg]: (0, i.Gr)(() => (0, eb.a)()),
                        })
                        .register(
                            eM.ff,
                            (0, i.Gr)((e) => {
                                let t = e.get(eM.N1);
                                return (0, eI.Y)(t);
                            }),
                        )
                        .register(
                            eM.Z_,
                            (0, i.Gr)((e) => {
                                var t;
                                return (0, eO.D)(e.get(eM.V4).techMetrics, e.get(eM.oo), null != (t = e.get(eM.P0).get(eE.qV)) && t);
                            }),
                        )
                        .registerMany({
                            [eM.UB]: (0, i.Gr)((e) => {
                                let t = e.get(eM.vg);
                                return new d.BP(t);
                            }),
                            [eM.Tq]: (0, i.Gr)((e) => {
                                var t;
                                let r = e.get(eM.W5);
                                return (null == (t = window.Ya) ? void 0 : t.Rum) ? new d.GY((0, eV.y)(), r, window.Ya.Rum) : null;
                            }),
                            [eM.mD]: (0, i.Gr)((e) => {
                                var t;
                                return (0, eZ.s)({ environment: ek, rumResource: e.get(eM.W5), metrics: null == (t = e.get(eM.Z_)) ? void 0 : t.getSdkMetricsOptions() });
                            }),
                        });
                return e5
                    .registerMany({
                        [eM.G4]: (0, i.Gr)((e) => (0, eB.M)(e.get(eM.mD), e.get(eM.Z_), e.get(eM.Zf))),
                        [eM.by]: (0, i.Gr)(() => eJ(e5, { browserName: eX, browserVersion: ej, newConnector: !1 })),
                        [eM.s_]: (0, i.Gr)(() => eJ(e5, { browserName: eX, browserVersion: ej, newConnector: !0 })),
                    })
                    .register(
                        eM.ni,
                        (0, i.Gr)((e) => {
                            let t = e.get(eM.Zf);
                            return new u.SU({
                                skeletonFactory: new ew.F6({
                                    landingResource: e.get(eM.V3),
                                    artistsResource: e.get(eM.O9),
                                    tabIdQueryParamController: new ew.ET(),
                                    config: { nodesConfig: { tabConfig: { addLoadAndShowBlocks: !1 } } },
                                }),
                                visibilityControllerParams: {
                                    visibilityConfig: { type: 'listVisibility', virtualizedMetadataLoader: new eR.yq({ resizeObserverAdapter: new eR.u2() }) },
                                },
                                plugins: [new ew.X({ logger: t })],
                            });
                        }),
                    );
            }
        },
    },
]);

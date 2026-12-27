'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [911],
    {
        10911: (e, t, r) => {
            (r.r(t), r.d(t, { createClientContainer: () => e3 }));
            var o = r(35452),
                n = r(30282),
                i = r(77348),
                s = r(40441),
                a = r(8819),
                l = r(32813),
                c = r(54264),
                g = r(75994),
                u = r(44084),
                d = r(52028),
                h = r(27253),
                G = r(10285),
                p = r(42668),
                f = r(38470),
                v = r(63090),
                R = r(61845),
                b = r(33484),
                m = r(47856),
                w = r(24806),
                V = r(11138),
                P = r(34946),
                k = r(98594),
                C = r(85772),
                y = r(60582),
                U = r(41750),
                L = r(76064),
                A = r(59233),
                E = r(34405),
                q = r(83190),
                _ = r(56472),
                W = r(99663),
                S = r(75232),
                D = r(83318),
                T = r(11710),
                H = r(87656),
                I = r(36050),
                Z = r(86076),
                x = r(96462),
                B = r(33968),
                M = r(93493),
                z = r(89389),
                Y = r(84554),
                O = r(15990),
                X = r(10621),
                Q = r(15228),
                N = r(57860),
                $ = r(65954),
                j = r(92314),
                F = r(7726),
                K = r(56233),
                J = r(32286),
                ee = r(45576),
                et = r(34378),
                er = r(3388),
                eo = r(14110),
                en = r(99036),
                ei = r(99111),
                es = r(55157),
                ea = r(24870),
                el = r(32566),
                ec = r(92946),
                eg = r(76394),
                eu = r(52750),
                ed = r(47142),
                eh = r(82146),
                eG = r(20049),
                ep = r(98939),
                ef = r(89319),
                ev = r(70030),
                eR = r(96820),
                eb = r(53647),
                em = r(70844),
                ew = r(11699),
                eV = r(8438),
                eP = r(9519),
                ek = r(54020),
                eC = r(15253),
                ey = r(44698);
            class eU extends ey.P {
                getRedirectUri() {
                    let e = ''.concat(this.pathname).concat(this.searchParams ? '?'.concat(this.searchParams) : '');
                    return 'https://'.concat(this.host).concat(e);
                }
                getPassportPushUrl(e) {
                    let {
                            passportCredentials: { host: t },
                        } = this.config,
                        r = (0, G.r)(t, this.tld, p.B),
                        o = new URLSearchParams({ retpath: e, uuid: (0, ek.A)() });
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
                    (super(e, t), (0, eP._)(this, 'language', void 0), (this.language = r));
                }
            }
            class eL extends eU {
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
                    let t = 'auth-iframe-'.concat((0, ek.A)()),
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
                    let i = null != (e = this.storage.get(eC.c.YandexUid, !1)) ? e : '';
                    (Object.entries({
                        action: 'change_default',
                        uid: String(this.userId.getPassportUid()),
                        retpath: ''.concat(window.location.origin, '/login-status'),
                        yu: i,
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
                        (0, eP._)(this, 'userId', void 0),
                        (0, eP._)(this, 'passportLoginCached', void 0),
                        (0, eP._)(this, 'intervalId', void 0),
                        (0, eP._)(this, 'observerCallback', void 0),
                        (this.userId = o),
                        (this.passportLoginCached = this.passportLogin));
                }
            }
            var eA = r(55267),
                eE = r(3629),
                eq = r(23405),
                e_ = r(72694);
            class eW {
                onChangeLanguage(e) {
                    if ('string' == typeof this.token && this.token.length > 0) {
                        let t = 'https://yandex.'.concat(this.tld, '/portal/set/lang/'),
                            r = encodeURIComponent(window.location.href),
                            o = ''.concat(t, '?intl=').concat(e, '&retpath=').concat(r, '&sk=').concat(this.token);
                        window.location.assign(o);
                    } else window.location.reload();
                }
                constructor(e, t) {
                    ((0, eP._)(this, 'tld', void 0), (0, eP._)(this, 'token', void 0), (this.tld = e), (this.token = t));
                }
            }
            var eS = r(83602),
                eD = r(66059),
                eT = r(42953),
                eH = r(8193),
                eI = r(43540),
                eZ = r(4086),
                ex = r(93979),
                eB = r(80750),
                eM = r(3744),
                ez = r(42159),
                eY = r(80643),
                eO = r(90692),
                eX = r(85230);
            let eQ = (e) => {
                let { createDefaultHttpClient: t, defaultPrefixUrl: r, i18nStorage: o, publicConfig: n, userId: i } = e;
                return (e, s, a) => {
                    var l;
                    let c = n.resources.musicExternalApi,
                        g = null != (l = null == a ? void 0 : a.prefixUrl) ? l : r,
                        u = o.getLanguage(),
                        d = null == a ? void 0 : a.httpClient;
                    return (
                        void 0 === d && (d = t()),
                        new e(d, {
                            prefixUrl: g,
                            retryPolicyConfig: c.retryPolicyConfig,
                            timeouts: c.timeouts[s],
                            params: {
                                common: {
                                    client: (0, eX._)(),
                                    language: u,
                                    get multiAuthUserId() {
                                        return i.getPassportUid();
                                    },
                                },
                            },
                        })
                    );
                };
            };
            var eN = r(6147),
                e$ = r(29726),
                ej = r(18033);
            let eF = /^application\/json(;\s?charset=\S+)?$/;
            class eK {
                async afterResponse(e) {
                    try {
                        if (!e.headers['content-range'] && e.headers['content-type'] && eF.test(e.headers['content-type'])) {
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
                    ((0, eP._)(this, 'logger', void 0), (this.logger = e));
                }
            }
            var eJ = r(89622);
            let e0 = (e, t) => {
                let { browserName: r, browserVersion: o, newConnector: n } = t,
                    i = e.get(eZ.oo),
                    s = e.get(eZ.Zf),
                    a = (0, ek.A)(),
                    l = {
                        info: { app_name: r || 'Browser', app_version: o || '', title: 'Browser '.concat(r), device_id: a, type: eJ.bq.WEB },
                        volumeGranularity: 20,
                        get defaultVolume() {
                            var c;
                            return null != (c = i.get(eC.c.YmPlayerVolume)) ? c : void 0;
                        },
                    },
                    g = e.get(eZ.WA).getPassportUid(),
                    u = e.get(eZ.QG),
                    d = e.get(eZ.V4),
                    h = e.get(eZ.UB),
                    G = e.get(eZ.Tq),
                    p = [new eJ.zT(h)];
                return (
                    G && p.push(new eJ.qP(G)),
                    new eJ.Jd({
                        logger: s,
                        deviceConfig: l,
                        multiAuthUserId: g,
                        oauth: u.token,
                        ynisonConnectionConfig: d.ynisonConnectionConfig,
                        metricsTransport: p,
                        variables: {
                            newConnector: n,
                            isShadow: !0,
                            get puid() {
                                return e.get(eZ.WA).getPassportUid();
                            },
                        },
                    })
                );
            };
            var e4 = r(53793),
                e1 = r(10466),
                e9 = r(59174);
            async function e3(e) {
                let {
                        tld: t,
                        env: eP,
                        publicConfig: ey,
                        serverDetectedLocale: eU,
                        changeLanguageToken: eX,
                        browserName: eF,
                        browserVersion: e3,
                        executionContextStore: e2,
                        customApiPrefixUrl: e5,
                        customApiToken: e6,
                    } = e,
                    e8 = (0, n.u0)(ey, t, e5),
                    e7 = await (0, eq.B)(eP),
                    te = 'production' !== eP ? eG.PW : void 0,
                    tt = new s.Dt()
                        .registerMany({
                            [eZ.SX]: (0, s.Gr)(() => eP),
                            [eZ.S1]: (0, s.Gr)(() => (0, eY.k)()),
                            [eZ.V4]: (0, s.Gr)(() => ey),
                            [eZ.xF]: (0, s.Gr)(() => null),
                            [eZ.qt]: (0, s.Gr)(() => e8),
                            [eZ.P0]: (0, s.Gr)(() => new i.q(e7)),
                            [eZ.Zi]: (0, s.Gr)(() => new e_.Y(e2)),
                        })
                        .register(
                            eZ.WA,
                            (0, s.Gr)((e) => {
                                let t = e.get(eZ.Zi);
                                return new eI.V(t);
                            }),
                        )
                        .register(
                            eZ.cI,
                            (0, s.Gr)((e) => {
                                let { mocks: r } = e.get(eZ.V4);
                                return (0, e9.p)({
                                    serviceWorkerPath: '/ya-music-service-worker.js',
                                    config: { mocks: r.enabled },
                                    urlCapturePattern: r.urlCapturePattern,
                                    musicExternalApiPrefixUrl: e8,
                                    tld: t,
                                });
                            }),
                        )
                        .registerMany({
                            [eZ.Ec]: (0, s.Gr)((e) => (e.get(eZ.mD), (0, ex.K)(e.get(eZ.WA)))),
                            [eZ.Zf]: (0, s.Gr)((e) => {
                                let t = e.get(eZ.P0).get(eE.qV);
                                return new u.r({
                                    maxLogLevel: g.cm.DEBUG,
                                    secureFields: ep.xW,
                                    disableLogToConsole: !t,
                                    additionalData: {
                                        get puid() {
                                            return e.get(eZ.WA).getPassportUid();
                                        },
                                    },
                                });
                            }),
                            [eZ.TK]: (0, s.Gr)((e) => (0, eD.b)(e.get(eZ.Ec))),
                            [eZ.oo]: (0, s.Gr)(() => new eb.V8()),
                            [eZ.DP]: (0, s.Gr)(() => new eb.V8()),
                            [eZ.iP]: (0, s.Gr)((e) => {
                                var t, r;
                                let o = e.get(eZ.oo),
                                    n = e.get(eZ.U2),
                                    i = e.get(eZ.cI),
                                    s = (0, ef.wS)(i);
                                return (
                                    s.initialize(),
                                    s.setWorkerConfig({
                                        storedPuid: null != (t = o.get(eC.c.YmUid)) ? t : void 0,
                                        storedEnabled: null != (r = n.get(eC.c.ServiceWorkerCacheEnabled)) ? r : void 0,
                                        yandexLogin: o.get(eC.c.YandexLogin, !1) || void 0,
                                    }),
                                    s
                                );
                            }),
                            [eZ.RG]: (0, s.Gr)(async (e) => {
                                let {
                                    mocks: { enabled: o, mocksProviderUrl: n, urlCapturePattern: i },
                                } = e.get(eZ.V4);
                                if (!o) return () => Promise.resolve(null);
                                let { initMocks: s } = await Promise.all([r.e(8019), r.e(3037)]).then(r.bind(r, 33037)),
                                    a = e.get(eZ.DP),
                                    l = e.get(eZ.Zf),
                                    c = e.get(eZ.cI),
                                    g = () => {
                                        var e;
                                        return null != (e = a.get(h.L, !1)) ? e : null;
                                    },
                                    u = i || ''.concat(e8, '/*');
                                return () =>
                                    s({
                                        getMocksConfiguration: g,
                                        log: (e, t) => l.debug('[Mocks] | client: '.concat(e), t),
                                        mocksProviderUrl: n,
                                        serviceWorkerUrl: c,
                                        urlCapturePattern: (0, G.r)(u, t, p.B),
                                    }).catch((e) => l.debug('[Mocks] | client: initialization failed. '.concat(e)));
                            }),
                            [eZ.U2]: (0, s.Gr)(() => new eb.si()),
                            [eZ.vH]: (0, s.Gr)(() => new eb.fW()),
                            [eZ.y$]: (0, s.Gr)(() => new eR.Mz({ config: { useEntitiesStorage: !1, useFileStorage: !1, useResponseCacheStorage: !1 } })),
                            [eZ.Xc]: (0, s.Gr)((e) => {
                                let r = e.get(eZ.oo),
                                    o = e.get(eZ.Zf),
                                    { i18n: n } = e.get(eZ.V4),
                                    i = new Date(Date.now() + 24 * n.cookieExpirationDays * 36e5);
                                return new eS.E({
                                    serverDetectedLocale: eU,
                                    logger: o,
                                    changeLanguageHandler: new eW(t, eX),
                                    storage: {
                                        get: () => r.get(eC.c.SavedUserLanguage, !1),
                                        set(e) {
                                            r.set(eC.c.SavedUserLanguage, e, { path: '/', domain: window.location.hostname, expires: i, secure: !0 }, !1);
                                        },
                                    },
                                });
                            }),
                            [eZ.Hm]: (0, s.P9)(
                                () =>
                                    function () {
                                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                        return new l.Q(e);
                                    },
                            ),
                            [eZ.gu]: (0, s.P9)(
                                () =>
                                    function () {
                                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                        return new a.S(e);
                                    },
                            ),
                        })
                        .registerMany({
                            [eZ.QG]: (0, s.Gr)((e) => new eL(e.get(eZ.DP), e.get(eZ.V4), e.get(eZ.Xc).getLanguage(), e.get(eZ.WA))),
                            [eZ.OP]: (0, s.P9)(
                                (e) =>
                                    function () {
                                        var t, r, o, n, i, s;
                                        let a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                            l = arguments.length > 1 ? arguments[1] : void 0,
                                            {
                                                resources: { musicExternalApi: c },
                                            } = e.get(eZ.V4),
                                            g = new ep.dZ(e.get(eZ.Ec)),
                                            u = new eK(e.get(eZ.Zf));
                                        return (
                                            (a.timeout = c.defaultTimeout),
                                            (a.hooks = {
                                                afterResponse: [u.afterResponseHook, ...((null == a || null == (t = a.hooks) ? void 0 : t.afterResponse) || [])],
                                                afterTimeout: [g.beforeErrorHook, ...((null == a || null == (r = a.hooks) ? void 0 : r.afterTimeout) || [])],
                                                beforeError: [g.beforeErrorHook, ...((null == a || null == (o = a.hooks) ? void 0 : o.beforeError) || [])],
                                                beforeRequest: [
                                                    eG.xW,
                                                    (0, eG.uY)(e6),
                                                    ...(te ? [te] : []),
                                                    u.beforeRequestHook,
                                                    ...((null == a || null == (n = a.hooks) ? void 0 : n.beforeRequest) || []),
                                                ],
                                                beforeRetry: [eG.ie, g.beforeRetryHook, ...((null == a || null == (i = a.hooks) ? void 0 : i.beforeRetry) || [])],
                                                onRequestDone: [...((null == a || null == (s = a.hooks) ? void 0 : s.onRequestDone) || [])],
                                            }),
                                            l(a)
                                        );
                                    },
                            ),
                        })
                        .registerMany({
                            [eZ.A4]: (0, s.P9)(
                                (e) =>
                                    function () {
                                        var t;
                                        let r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                            o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e.get(eZ.OP),
                                            n = e.get(eZ.QG),
                                            i = e.get(eZ.Hm),
                                            s = e.get(eZ.Xc),
                                            a = e.get(eZ.V4),
                                            l = e.get(eZ.WA),
                                            c = o({ credentials: 'include' }, i),
                                            g = eQ({ createDefaultHttpClient: () => c, defaultPrefixUrl: e8, i18nStorage: s, publicConfig: a, userId: l })(
                                                f.Q,
                                                'accountResource',
                                            );
                                        return (
                                            (r.hooks = { beforeError: [(0, eA.o)(n, g), ...((null == r || null == (t = r.hooks) ? void 0 : t.beforeError) || [])] }),
                                            o(r, i)
                                        );
                                    },
                            ),
                            [eZ.mr]: (0, s.P9)(
                                (e) =>
                                    function () {
                                        var t, r, o, n, i, s;
                                        let a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                            l = e.get(eZ.Hm),
                                            {
                                                resources: { musicExternalApi: c },
                                            } = e.get(eZ.V4),
                                            g = new ep.dZ(e.get(eZ.Ec));
                                        return (
                                            (a.timeout = c.defaultTimeout),
                                            (a.hooks = {
                                                afterResponse: [...((null == a || null == (t = a.hooks) ? void 0 : t.afterResponse) || [])],
                                                afterTimeout: [g.beforeErrorHook, ...((null == a || null == (r = a.hooks) ? void 0 : r.afterTimeout) || [])],
                                                beforeError: [g.beforeErrorHook, ...((null == a || null == (o = a.hooks) ? void 0 : o.beforeError) || [])],
                                                beforeRequest: [eG.xW, ...((null == a || null == (n = a.hooks) ? void 0 : n.beforeRequest) || [])],
                                                beforeRetry: [eG.ie, g.beforeRetryHook, ...((null == a || null == (i = a.hooks) ? void 0 : i.beforeRetry) || [])],
                                                onRequestDone: [...((null == a || null == (s = a.hooks) ? void 0 : s.onRequestDone) || [])],
                                            }),
                                            l(a)
                                        );
                                    },
                            ),
                        })
                        .register(
                            eZ.CR,
                            (0, s.P9)(
                                (e) =>
                                    function () {
                                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                        return e.get(eZ.A4)(t, e.get(eZ.gu));
                                    },
                            ),
                        )
                        .register(
                            eZ.GV,
                            (0, s.P9)((e) => {
                                let t = e.get(eZ.qt),
                                    r = e.get(eZ.Xc),
                                    o = e.get(eZ.V4);
                                return eQ({
                                    createDefaultHttpClient: () => e.get(eZ.A4)({ credentials: 'include' }),
                                    defaultPrefixUrl: t,
                                    i18nStorage: r,
                                    publicConfig: o,
                                    userId: e.get(eZ.WA),
                                });
                            }),
                        )
                        .registerMany({
                            [eZ.$I]: (0, s.Gr)((e) => e.get(eZ.GV)(f.Q, 'accountResource')),
                            [eZ._1]: (0, s.Gr)((e) => e.get(eZ.GV)(v.d, 'usersResource')),
                            [eZ.V3]: (0, s.Gr)((e) => e.get(eZ.GV)(R.G, 'landingResource')),
                            [eZ.Lb]: (0, s.Gr)((e) => e.get(eZ.GV)(b.H, 'landing3Resource')),
                            [eZ.tz]: (0, s.Gr)((e) => e.get(eZ.GV)(m.B, 'landingResource')),
                            [eZ.$8]: (0, s.Gr)((e) => e.get(eZ.GV)(w.w, 'libraryResource')),
                            [eZ.Oo]: (0, s.Gr)((e) => e.get(eZ.GV)(V.L, 'tracksResource')),
                            [eZ.$5]: (0, s.Gr)((e) => e.get(eZ.GV)(P._, 'availabilityResource')),
                            [eZ.qT]: (0, s.Gr)((e) => e.get(eZ.GV)(k.v, 'getFileInfoResource')),
                            [eZ.DV]: (0, s.Gr)((e) => e.get(eZ.GV)(C.K, 'resourcesResource')),
                            [eZ.X4]: (0, s.Gr)((e) => e.get(eZ.GV)(y.a, 'topResource')),
                            [eZ.O9]: (0, s.Gr)((e) => e.get(eZ.GV)(U.b, 'artistsResource')),
                            [eZ.E]: (0, s.Gr)((e) => e.get(eZ.GV)(L.V, 'slidesResource')),
                            [eZ.wH]: (0, s.Gr)((e) => e.get(eZ.GV)(A.c, 'redAlertResource')),
                            [eZ.ok]: (0, s.Gr)((e) => e.get(eZ.GV)(E.Z, 'rotorResource')),
                            [eZ.X8]: (0, s.Gr)((e) => e.get(eZ.GV)(q.w, 'waveResource')),
                            [eZ.yq]: (0, s.Gr)((e) => e.get(eZ.GV)(_.p, 'searchResource')),
                            [eZ.NN]: (0, s.Gr)((e) => e.get(eZ.GV)(W.v, 'searchResource')),
                            [eZ.qN]: (0, s.Gr)((e) => e.get(eZ.GV)(S.T, 'playlistResource')),
                            [eZ.ro]: (0, s.Gr)((e) => e.get(eZ.GV)(D.e, 'playlistsResource')),
                            [eZ.nM]: (0, s.Gr)((e) => e.get(eZ.GV)(T.o, 'pinResource')),
                            [eZ.Ut]: (0, s.Gr)((e) => e.get(eZ.GV)(H.$, 'metatagsResource')),
                            [eZ.K1]: (0, s.Gr)((e) => e.get(eZ.GV)(I.p, 'tagResource')),
                            [eZ.eu]: (0, s.Gr)((e) => e.get(eZ.GV)(Z.D, 'feedResource')),
                            [eZ.SD]: (0, s.Gr)((e) => e.get(eZ.GV)(x.F, 'wizard3Resource')),
                            [eZ.aE]: (0, s.Gr)((e) => e.get(eZ.GV)(B.l, 'pinsResource')),
                            [eZ.ki]: (0, s.Gr)((e) => e.get(eZ.GV)(M.I, 'musicHistoryResource')),
                            [eZ.c9]: (0, s.Gr)((e) => e.get(eZ.GV)(z.s, 'dynamicPagesResource')),
                            [eZ.en]: (0, s.Gr)((e) => e.get(eZ.GV)(Y.B, 'chartResource')),
                            [eZ.jQ]: (0, s.Gr)((e) => e.get(eZ.GV)(O._, 'clipsResource')),
                            [eZ.cZ]: (0, s.Gr)((e) => e.get(eZ.GV)(X.c, 'lyricViewsResource')),
                            [eZ.Zl]: (0, s.Gr)((e) => e.get(eZ.GV)(Q.D, 'nonMusicResource')),
                            [eZ.CN]: (0, s.Gr)((e) => e.get(eZ.GV)(N.N, 'donationResource')),
                            [eZ.JM]: (0, s.Gr)((e) => e.get(eZ.GV)($.c, 'streamsResource')),
                            [eZ.P1]: (0, s.Gr)((e) => e.get(eZ.GV)(j.S, 'loaderResource')),
                            [eZ.re]: (0, s.Gr)((e) => {
                                let t = e.get(eZ.GV),
                                    r = e.get(eZ.mr)({ credentials: 'omit' });
                                return t(F.s, 'prefixlessResource', { httpClient: r, prefixUrl: '' });
                            }),
                            [eZ.Lk]: (0, s.Gr)((e) => e.get(eZ.GV)(K.g, 'filtersResource')),
                            [eZ.uM]: (0, s.Gr)((e) => {
                                var r;
                                let { acqOffers: i } = e.get(eZ.V4),
                                    { rumSettings: s } = (0, n.$5)(),
                                    { brand: a, service: l, environment: c, appVersion: g } = i,
                                    { platform: u, page: d } = s,
                                    h = e.get(eZ.QG),
                                    G = e.get(eZ.Xc).getLanguage(),
                                    p = e.get(eZ.A4),
                                    f = h.token || null,
                                    v = p({ credentials: f ? 'omit' : 'include' }),
                                    R = e.get(eZ.Zf),
                                    { request_id: b, puid: m } = null != (r = e.get(eZ.Zi).getStore()) ? r : {};
                                return new o.mZ({
                                    brand: a,
                                    service: l,
                                    environment: c,
                                    appVersion: g,
                                    etld: 'yandex.'.concat(t),
                                    platform: 'Web',
                                    lang: G,
                                    oAuthToken: f,
                                    authMethod: f ? 'oauth' : 'default',
                                    requester: (0, e1.n)(v, R),
                                    puid: (null == m ? void 0 : m.toString()) || null,
                                    rumOptions: { platform: u, page: d, requestId: b },
                                });
                            }),
                            [eZ.$$]: (0, s.Gr)((e) => e.get(eZ.GV)(J.E, 'ugcResource')),
                            [eZ.sv]: (0, s.Gr)((e) => e.get(eZ.GV)(ee.L, 'collectionResource')),
                            [eZ.gd]: (0, s.Gr)((e) => e.get(eZ.GV)(et.z, 'adsResource')),
                            [eZ.Ez]: (0, s.Gr)((e) => e.get(eZ.GV)(er.l, 'personalResource')),
                            [eZ.N1]: (0, s.Gr)((e) => e.get(eZ.GV)(eo.H, 'disclaimersResource')),
                            [eZ.u2]: (0, s.Gr)((e) => e.get(eZ.GV)(en.J, 'familyResource')),
                            [eZ.TD]: (0, s.Gr)((e) => e.get(eZ.GV)(ei.L, 'childrenLandingResource')),
                            [eZ.wK]: (0, s.Gr)((e) => e.get(eZ.GV)(es.u, 'landingBlocksResource')),
                            [eZ.dh]: (0, s.Gr)((e) => e.get(eZ.GV)(ea.q, 'promoResource')),
                            [eZ.LC]: (0, s.Gr)((e) => {
                                let t = e.get(eZ.CR),
                                    r = e.get(eZ.V4),
                                    o = t({ credentials: 'include' }),
                                    n = r.resources.musicExternalApi;
                                return (0, ej._)({ httpClient: o, musicExternalApi: n, publicConfig: r });
                            }),
                            [eZ.W5]: (0, s.Gr)((e) => {
                                let t = e.get(eZ.CR),
                                    r = e.get(eZ.V4),
                                    o = t({ credentials: 'include' });
                                return (0, e$.Z)({ httpClient: o, publicConfig: r });
                            }),
                            [eZ.EN]: (0, s.Gr)((e) => e.get(eZ.GV)(el._, 'afterTrackResource')),
                            [eZ.PL]: (0, s.Gr)((e) => e.get(eZ.GV)(ec.w, 'labelsResource')),
                            [eZ.DT]: (0, s.Gr)((e) => e.get(eZ.GV)(eg.O, 'concertsResource')),
                            [eZ.dA]: (0, s.Gr)((e) => e.get(eZ.GV)(eu.Q, 'wordsResource')),
                            [eZ.$Y]: (0, s.Gr)((e) => e.get(eZ.GV)(ed.C, 'wheelResource')),
                            [eZ.VR]: (0, s.P9)((e) => () => {
                                let t = e.get(eZ.A4),
                                    r = e.get(eZ.V4),
                                    o = (0, eN.i)({ httpClientFactory: t, publicConfig: r });
                                return (0, eT.P)({ probe: (e) => o.ping({ signal: e }) });
                            }),
                            [eZ.zj]: (0, s.Gr)((e) => e.get(eZ.GV)(eh.U, 'lumenResource')),
                            [eZ.RD]: (0, s.Gr)((e) => (0, eH.L)(e.get(eZ.Zf))),
                            [eZ.vg]: (0, s.Gr)(() => (0, em.a)()),
                        })
                        .register(
                            eZ.ff,
                            (0, s.Gr)((e) => {
                                let t = e.get(eZ.N1);
                                return (0, eM.Y)(t);
                            }),
                        )
                        .register(
                            eZ.Z_,
                            (0, s.Gr)((e) => {
                                var t;
                                return (0, eO.D)(e.get(eZ.V4).techMetrics, e.get(eZ.oo), null != (t = e.get(eZ.P0).get(eE.qV)) && t);
                            }),
                        )
                        .registerMany({
                            [eZ.UB]: (0, s.Gr)((e) => {
                                let t = e.get(eZ.vg);
                                return new d.BP(t);
                            }),
                            [eZ.Tq]: (0, s.Gr)((e) => {
                                var t;
                                let r = e.get(eZ.W5);
                                return (null == (t = window.Ya) ? void 0 : t.Rum) ? new d.GY((0, eV.y)(), r, window.Ya.Rum) : null;
                            }),
                            [eZ.mD]: (0, s.Gr)((e) => {
                                var t;
                                let r = e.get(eZ.P0).get(eE.qV);
                                return (0, eB.s)({
                                    environment: eP,
                                    requestId: null == e2 ? void 0 : e2.request_id,
                                    disableLogToConsole: !r,
                                    metrics: null == (t = e.get(eZ.Z_)) ? void 0 : t.getSdkMetricsOptions(),
                                });
                            }),
                        });
                return tt
                    .registerMany({
                        [eZ.G4]: (0, s.Gr)((e) => (0, ez.M)(e.get(eZ.mD), e.get(eZ.Z_), e.get(eZ.Zf))),
                        [eZ.by]: (0, s.Gr)(() => e0(tt, { browserName: eF, browserVersion: e3, newConnector: !1 })),
                        [eZ.s_]: (0, s.Gr)(() => e0(tt, { browserName: eF, browserVersion: e3, newConnector: !0 })),
                    })
                    .register(
                        eZ.g5,
                        (0, s.Gr)(() =>
                            ((e, t) => {
                                let { browserName: r, browserVersion: o } = t,
                                    n = e.get(eZ.oo),
                                    i = e.get(eZ.U2),
                                    s = e.get(eZ.Zf),
                                    a = i.get(eC.c.YnisonDeviceId);
                                a || ((a = (0, ek.A)()), i.set(eC.c.YnisonDeviceId, a));
                                let l = {
                                        info: { app_name: r || 'Browser', app_version: o || '', title: 'Browser '.concat(r), device_id: a, type: eJ.bq.WEB },
                                        volumeGranularity: 20,
                                        get defaultVolume() {
                                            var c;
                                            return null != (c = n.get(eC.c.YmPlayerVolume)) ? c : void 0;
                                        },
                                    },
                                    g = e.get(eZ.WA).getPassportUid(),
                                    u = e.get(eZ.QG),
                                    d = e.get(eZ.V4),
                                    h = e.get(eZ.UB),
                                    G = e.get(eZ.Tq),
                                    p = [new eJ.zT(h)];
                                return (
                                    G && p.push(new eJ.qP(G)),
                                    new e4.Jd({
                                        logger: s,
                                        deviceConfig: l,
                                        multiAuthUserId: g,
                                        oauth: u.token,
                                        ynisonConnectionConfig: { ...d.ynisonConnectionConfig, hubConnectioPath: d.ynisonConnectionConfig.hubV2ConnectionPath },
                                        metricsTransport: p,
                                        variables: {
                                            isShadow: !0,
                                            get puid() {
                                                return e.get(eZ.WA).getPassportUid();
                                            },
                                        },
                                    })
                                );
                            })(tt, { browserName: eF, browserVersion: e3 }),
                        ),
                    )
                    .register(
                        eZ.ni,
                        (0, s.Gr)((e) => {
                            let t = e.get(eZ.Zf);
                            return new c.SU({
                                skeletonFactory: new ew.F6({
                                    landingResource: e.get(eZ.V3),
                                    artistsResource: e.get(eZ.O9),
                                    tabIdQueryParamController: new ew.ET(),
                                    config: { nodesConfig: { tabConfig: { addLoadAndShowBlocks: !1 } } },
                                }),
                                visibilityControllerParams: {
                                    visibilityConfig: {
                                        type: 'listVisibility',
                                        createVirtualizedMetadataLoader: () => new ev.yq({ resizeObserverAdapter: new ev.u2() }),
                                    },
                                },
                                plugins: [new ew.X({ logger: t })],
                            });
                        }),
                    );
            }
        },
    },
]);

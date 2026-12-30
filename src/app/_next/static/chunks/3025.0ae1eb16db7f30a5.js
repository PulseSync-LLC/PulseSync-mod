'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3025],
    {
        4182: (e, t, r) => {
            var o;
            (r.d(t, { r: () => o }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(o || (o = {})));
        },
        23025: (e, t, r) => {
            (r.r(t), r.d(t, { createDesktopContainer: () => ts }));
            var o = r(35452),
                i = r(30282),
                n = r(77348),
                s = r(40441),
                a = r(8819),
                u = r(32813),
                g = r(54264),
                l = r(75994),
                c = r(44084),
                d = r(52028),
                h = r(27253),
                p = r(10285),
                m = r(42668),
                G = r(9666);
            class f extends G.X {
                httpClient;
                config;
                constructor(e, t) {
                    (super(e, t), (this.httpClient = e), (this.config = t));
                }
                async getOutageNotice(e) {
                    return (
                        await this.httpClient.get(
                            'v1/apps/music/properties/outage-notice',
                            this.createHttpOptions({ timeoutKey: 'getOutageNotice', signal: e?.signal, cacheControl: e?.cacheControl }, { withoutHeaders: !0 }),
                        )
                    ).json();
                }
            }
            var v = r(63090),
                w = r(33484),
                k = r(47856),
                y = r(24806),
                V = r(11138),
                P = r(34946),
                R = r(60582),
                C = r(41750),
                b = r(76064),
                U = r(59233),
                L = r(34405),
                D = r(83190),
                A = r(56472),
                O = r(99663),
                S = r(75232),
                E = r(83318),
                _ = r(11710),
                z = r(87656),
                T = r(36050),
                x = r(86076),
                M = r(96462),
                q = r(33968),
                Z = r(93493),
                I = r(89389),
                B = r(84554),
                H = r(15990),
                W = r(10621),
                Y = r(15228),
                N = r(57860),
                F = r(65954),
                Q = r(92314),
                $ = r(7726),
                X = r(56233),
                K = r(32286),
                j = r(45576),
                J = r(34378),
                ee = r(32566),
                et = r(3388),
                er = r(14110),
                eo = r(99036),
                ei = r(99111),
                en = r(55157),
                es = r(24870),
                ea = r(92946),
                eu = r(76394),
                eg = r(52750),
                el = r(47142),
                ec = r(82146),
                ed = r(20049),
                eh = r(98939),
                ep = r(89319),
                em = r(70030),
                eG = r(96820),
                ef = r(53647),
                ev = r(70844),
                ew = r(11699),
                ek = r(8438),
                ey = r(9519),
                eV = r(15253),
                eP = r(4182),
                eR = r(4370),
                eC = r(99890),
                eb = r(44698);
            let eU = (e) => (void 0 === e ? 'missing' : e ? 'present' : 'empty');
            class eL extends eb.P {
                check() {
                    if (!this.dataIsLoaded) return;
                    let e = this.passportLogin,
                        t = this.token,
                        r = this.tokenOwnerLogin,
                        o = this.isOAuthPage ? 'oauth' : 'product',
                        i = e && r ? (e === r ? 'match' : 'mismatch') : 'unavailable',
                        n = (n) => ({
                            stage: 'authorization-decision',
                            page: o,
                            token: t ? 'present' : 'missing',
                            passportLogin: eU(e),
                            tokenOwnerLogin: eU(r),
                            loginComparison: i,
                            decision: n,
                        });
                    if (!e && t) {
                        (this.reportAuthorizationDecision(n('remove-token-reload'), 'passport-login-missing'), this.removeToken(), this.reloadPage());
                        return;
                    }
                    if (!t && e && !this.isOAuthPage) {
                        (this.reportAuthorizationDecision(n('redirect-authorization'), 'missing-token'), this.redirectToAuthorizationUrl());
                        return;
                    }
                    if ('string' == typeof e && 'string' == typeof r && e && r && e !== r) {
                        (this.reportAuthorizationDecision(n('redirect-oauth'), 'login-mismatch'), this.redirectToOAuthUrl());
                        return;
                    }
                    this.reportAuthorizationDecision(n('continue'));
                }
                get isOAuthPage() {
                    return window.location.pathname.endsWith('/oauth');
                }
                getRedirectUri() {
                    let e = ''.concat(this.pathname).concat(this.searchParams ? '?'.concat(this.searchParams) : '');
                    e.charAt(0) === eR.Z.main.href && (e = e.substring(1));
                    let t = new URLSearchParams({ redirectUri: e, language: this.language });
                    return ''.concat(origin, '/oauth?').concat(t.toString());
                }
                get oauthUrl() {
                    let {
                            oauthCredentials: { host: e, clientId: t },
                        } = this.config,
                        r = (0, p.r)(e, eP.r.RU, m.B),
                        o = new URL(''.concat(r, '/authorize')),
                        i = this.getRedirectUri();
                    return (
                        o.searchParams.append('response_type', 'token'),
                        o.searchParams.append('display', 'popup'),
                        o.searchParams.append('scope', 'music:content'),
                        o.searchParams.append('scope', 'music:read'),
                        o.searchParams.append('scope', 'music:write'),
                        o.searchParams.append('client_id', t),
                        o.searchParams.append('redirect_uri', i),
                        o.searchParams.append('state', this.oauthState),
                        o.searchParams.append('origin', this.passportOrigin),
                        o.searchParams.append('language', this.language),
                        o.toString()
                    );
                }
                get authorizationUrl() {
                    let e = this.getPassportHostWithTld(eP.r.RU, m.B);
                    if (!e) return;
                    let t = new URL(''.concat(e, '/auth'));
                    return (
                        t.searchParams.append('noreturn', '1'),
                        t.searchParams.append('origin', this.passportOrigin),
                        t.searchParams.append('language', this.language),
                        t.searchParams.append('retpath', this.oauthUrl),
                        t.toString()
                    );
                }
                getAuthorizationUrlWithParams(e) {
                    let t = this.getPassportHostWithTld(this.tld, m.B);
                    if (t) return ''.concat(t, '/auth?').concat(e.toString());
                }
                get childPageUrl() {
                    let e = this.getPassportHostWithTld(this.tld, m.B);
                    if (!e) return;
                    let t = new URLSearchParams({ origin: this.passportOrigin, retpath: this.oauthUrl, language: this.language });
                    return ''.concat(e, '/auth/child/restrict?').concat(t.toString());
                }
                reloadPage() {
                    window.location.reload();
                }
                redirectToOAuthUrl() {
                    this.oauthUrl && this.redirect(this.oauthUrl);
                }
                redirectToAuthorizationUrl() {
                    this.authorizationUrl && this.redirect(this.authorizationUrl);
                }
                redirectToChildPageUrl() {
                    this.childPageUrl && this.redirect(this.childPageUrl);
                }
                setTokenOwnerLogin(e) {
                    this.tokenOwnerLogin = e;
                }
                setDataIsLoaded() {
                    this.dataIsLoaded = !0;
                }
                setToken(e) {
                    let t = (0, eC.C8)(e.expiresIn),
                        r = this.oauthState;
                    if (!e.state || !r)
                        return (
                            (0, eC.uV)({ stage: 'token-storage', state: 'missing', write: 'skipped', readback: 'not-attempted', ttl: t, result: 'state-missing' }),
                            'state-missing'
                        );
                    if (e.state !== r)
                        return (
                            (0, eC.uV)({ stage: 'token-storage', state: 'mismatch', write: 'skipped', readback: 'not-attempted', ttl: t, result: 'state-mismatch' }),
                            'state-mismatch'
                        );
                    this.storage.set(eV.c.Oauth, e.token, { expires: Math.floor(e.expiresIn / 86400) });
                    let o = !!this.storage.get(eV.c.Oauth),
                        i = o ? 'stored' : 'readback-missing';
                    return ((0, eC.uV)({ stage: 'token-storage', state: 'match', write: 'attempted', readback: o ? 'present' : 'missing', ttl: t, result: i }), i);
                }
                get token() {
                    if (this.passportLogin) return this.storage.get(eV.c.Oauth) || void 0;
                }
                removeToken() {
                    this.storage.remove(eV.c.Oauth);
                }
                updateOauthState() {
                    let e = Math.round(1e11 * Math.random()).toString(16);
                    this.storage.set(eV.c.OauthState, e, { expires: 1 });
                }
                get oauthState() {
                    return this.storage.get(eV.c.OauthState) || '';
                }
                reportAuthorizationDecision(e, t) {
                    let r = JSON.stringify(e);
                    this.reportedAuthorizationDecisions.has(r) ||
                        (this.reportedAuthorizationDecisions.add(r), t && (0, eC.uV)({ stage: 'attempt-start', trigger: t }), (0, eC.uV)(e));
                }
                constructor(e, t, r) {
                    (super(e, t),
                        (0, ey._)(this, 'language', void 0),
                        (0, ey._)(this, 'dataIsLoaded', void 0),
                        (0, ey._)(this, 'tokenOwnerLogin', void 0),
                        (0, ey._)(this, 'reportedAuthorizationDecisions', void 0),
                        (this.language = r),
                        (this.dataIsLoaded = !1),
                        (this.reportedAuthorizationDecisions = new Set()),
                        this.oauthState || this.updateOauthState(),
                        this.check());
                }
            }
            async function eD() {
                if (window.musicDesktop) return window.musicDesktop.authorization.getPassportLogin();
            }
            class eA extends eL {
                get token() {
                    return this.storage.get(eV.c.Oauth) || void 0;
                }
                loadDataFromElectron() {
                    Promise.allSettled([this.loadPassportLogin(), this.loadYandexUid()]).then(() => {
                        (this.setDataIsLoaded(), this.check());
                    });
                }
                async loadPassportLogin() {
                    let e = await eD();
                    return ((this.passportLoginFromElectron = e), e);
                }
                async loadYandexUid() {
                    if (window.musicDesktop) {
                        let e = await window.musicDesktop.authorization.getYandexUid();
                        return ((this.yadexUidFromElectron = e), e);
                    }
                    return Promise.resolve(void 0);
                }
                get passportLogin() {
                    return this.passportLoginFromElectron;
                }
                get yandexUid() {
                    return this.yadexUidFromElectron;
                }
                constructor(e, t, r) {
                    (super(e, t, r), (0, ey._)(this, 'passportLoginFromElectron', void 0), (0, ey._)(this, 'yadexUidFromElectron', void 0), this.loadDataFromElectron());
                }
            }
            var eO = r(55267),
                eS = r(32445),
                eE = r(3629),
                e_ = r(23405),
                ez = r(72694);
            class eT {
                onChangeLanguage() {
                    window.location.reload();
                }
            }
            var ex = r(83602),
                eM = r(66059),
                eq = r(42953),
                eZ = r(70787),
                eI = r(12149),
                eB = r(83210),
                eH = r(223),
                eW = r(8193),
                eY = r(43540),
                eN = r(4086),
                eF = r(93979),
                eQ = r(80750),
                e$ = r(3744),
                eX = r(42159),
                eK = r(80643),
                ej = r(90692),
                eJ = r(6147),
                e0 = r(29726),
                e4 = r(18033),
                e2 = r(38470),
                e3 = r(85230),
                e9 = r(47720);
            let e1 = (e) => {
                let { authorization: t, cacheController: r, httpClient: o, i18nStorage: i, prefixUrl: n, publicConfig: s } = e,
                    a = i.getLanguage(),
                    u = s.resources.musicExternalApi,
                    g = {
                        prefixUrl: n,
                        retryPolicyConfig: u.retryPolicyConfig,
                        timeouts: u.timeouts.accountResource,
                        params: { common: { oauth: t.token, client: (0, e3._)(), device: (0, e9.h)(), language: a } },
                    };
                return r ? new eG.wV(o, g, { cacheController: r }) : new e2.Q(o, g);
            };
            var e8 = r(85772),
                e5 = r(98594);
            function e6(e) {
                let {
                        authorization: t,
                        httpClientFactory: r,
                        i18nStorage: o,
                        platformSecret: i,
                        prefixUrl: n,
                        publicConfig: s,
                        slam: a,
                        storage: u,
                        useResourcesFileInfo: g = !1,
                    } = e,
                    l = r(),
                    c = o.getLanguage(),
                    d = s.resources.musicExternalApi,
                    h = {
                        prefixUrl: n,
                        retryPolicyConfig: d.retryPolicyConfig,
                        timeouts: d.timeouts[g ? 'resourcesResource' : 'getFileInfoResource'],
                        params: { common: { oauth: t.token, client: (0, e3._)(), device: (0, e9.h)(), language: c } },
                    },
                    p = a.repositoryContainer.fileStorage,
                    m = a.repositoryContainer.tracksRepository,
                    G = a.repositoryContainer.usersTracksRepository;
                return p && m && G
                    ? new (g ? eG.mK : eG.d7)(l, h, {
                          fileStorage: p,
                          tracksRepository: m,
                          usersTracksRepository: G,
                          hooks: a.hooks,
                          variables: {
                              get uid() {
                                  return u.get(eV.c.YmUid);
                              },
                              secretKey: i,
                          },
                      })
                    : new (g ? e8.K : e5.v)(l, h);
            }
            let e7 = (e) => {
                let { resource: t, resourceName: r, slam: o } = e,
                    i = o.cacheController;
                return i ? (0, eG._2)({ resource: t, cacheController: i, config: { common: { resourceName: r }, enabled: !0, priority: eG.OU.HIGH, ttl: 6048e5 } }) : t;
            };
            var te = r(89622),
                tt = r(54020);
            let tr = (e, t) => {
                let r = e.get(eN.oo),
                    o = e.get(eN.U2),
                    i = e.get(eN.Zf),
                    n = o.get(eV.c.YnisonDeviceId);
                n || ((n = (0, tt.A)()), o.set(eV.c.YnisonDeviceId, n));
                let s = {
                        info: { app_name: 'Desktop', app_version: (0, eB.B)() || '', title: 'Music Desktop App', device_id: n, type: te.bq.WEB_DESKTOP },
                        volumeGranularity: 20,
                        get defaultVolume() {
                            var a;
                            return null != (a = r.get(eV.c.YmPlayerVolume)) ? a : void 0;
                        },
                    },
                    u = e.get(eN.WA).getPassportUid(),
                    g = e.get(eN.QG),
                    l = e.get(eN.V4),
                    c = e.get(eN.UB),
                    d = e.get(eN.Tq),
                    h = [new te.zT(c)];
                return (
                    d && h.push(new te.qP(d)),
                    new te.Jd({
                        logger: i,
                        deviceConfig: s,
                        multiAuthUserId: u,
                        oauth: g.token,
                        ynisonConnectionConfig: l.ynisonConnectionConfig,
                        metricsTransport: h,
                        variables: {
                            newConnector: t,
                            isShadow: !0,
                            // for PulseSync: BEGIN resolve the local playback account without connecting to Ynison
                            get puid() {
                                return e.get(eN.WA).getPassportUid();
                            },
                            // for PulseSync: END resolve the local playback account without connecting to Ynison
                        },
                    })
                );
            };
            var to = r(53793),
                ti = r(10466),
                tn = r(59174);
            async function ts(e) {
                // for PulseSync: BEGIN read configured desktop mock rules
                const getSavedMockRules = (storage) => {
                    let configuration = storage.get(h.L) ?? storage.get(h.L, false);
                    try {
                        if (typeof configuration === 'string') {
                            const value = configuration.trim();
                            if (/^https?:\/\//i.test(value)) return value;
                            configuration = JSON.parse(value);
                        }
                        if (configuration && !Array.isArray(configuration) && typeof configuration === 'object' && 'value' in configuration) {
                            configuration = configuration.value;
                            if (typeof configuration === 'string') {
                                const value = configuration.trim();
                                if (/^https?:\/\//i.test(value)) return value;
                                configuration = JSON.parse(value);
                            }
                        }
                        if (Array.isArray(configuration) && configuration.some((rule) => typeof rule?.url === 'string' && rule.url.trim())) {
                            return JSON.stringify(configuration);
                        }
                    } catch {
                        return null;
                    }
                    return null;
                };
                // for PulseSync: END read configured desktop mock rules
                let { tld: t, env: G, publicConfig: ey, executionContextStore: eP = {} } = e,
                    eR = (0, eI.u)(),
                    eC = (0, i.u0)(ey, t),
                    eb = (0, i.Ef)(ey, eR),
                    eU = await (0, e_.B)(G),
                    eL = await eD().catch(() => void 0),
                    e2 = new s.Dt()
                        .registerMany({
                            [eN.SX]: (0, s.Gr)(() => G),
                            [eN.S1]: (0, s.Gr)(() => (0, eK.k)()),
                            // for PulseSync: BEGIN enable desktop mocks only when configuration contains rules
                            [eN.V4]: (0, s.Gr)((e) => ({
                                ...ey,
                                mocks: { ...ey.mocks, enabled: getSavedMockRules(e.get(eN.U2)) !== null },
                            })),
                            // for PulseSync: END enable desktop mocks only when configuration contains rules
                            [eN.xF]: (0, s.Gr)(() => null),
                            [eN.qt]: (0, s.Gr)(() => eC),
                            [eN.P0]: (0, s.Gr)(() => new n.q(eU)),
                            [eN.Zi]: (0, s.Gr)(() => new ez.Y(eP)),
                        })
                        .register(
                            eN.WA,
                            (0, s.Gr)((e) => {
                                let t = e.get(eN.Zi);
                                return new eY.V(t);
                            }),
                        )
                        .register(
                            eN.cI,
                            (0, s.Gr)((e) => {
                                let { mocks: r } = e.get(eN.V4);
                                return (0, tn.p)({
                                    serviceWorkerPath: '/ya-music-service-worker.js',
                                    config: { mocks: r.enabled },
                                    urlCapturePattern: r.urlCapturePattern,
                                    musicExternalApiPrefixUrl: eC,
                                    tld: t,
                                });
                            }),
                        )
                        .registerMany({
                            [eN.Ec]: (0, s.Gr)((e) => (e.get(eN.mD), (0, eF.K)(e.get(eN.WA)))),
                            [eN.Zf]: (0, s.Gr)((e) => {
                                let t = e.get(eN.P0).get(eE.qV);
                                return new c.r({
                                    maxLogLevel: l.cm.DEBUG,
                                    secureFields: eh.xW,
                                    disableLogToConsole: !t,
                                    additionalData: {
                                        get puid() {
                                            return e.get(eN.WA).getPassportUid();
                                        },
                                    },
                                });
                            }),
                            [eN.iP]: (0, s.Gr)((e) => {
                                var t, r;
                                let o = e.get(eN.oo),
                                    i = e.get(eN.U2),
                                    n = e.get(eN.cI),
                                    s = (0, ep.wS)(n);
                                return (
                                    s.initialize(),
                                    s.setWorkerConfig({
                                        storedPuid: null != (t = o.get(eV.c.YmUid)) ? t : void 0,
                                        storedEnabled: null != (r = i.get(eV.c.ServiceWorkerCacheEnabled)) ? r : void 0,
                                        yandexLogin: eL,
                                    }),
                                    s
                                );
                            }),
                            [eN.RG]: (0, s.Gr)(async (e) => {
                                let {
                                    mocks: { enabled: o, mocksProviderUrl: i, urlCapturePattern: n },
                                } = e.get(eN.V4);
                                if (!o) return () => Promise.resolve(null);
                                let { initMocks: s } = await Promise.all([r.e(8019), r.e(3037)]).then(r.bind(r, 33037)),
                                    a = e.get(eN.U2),
                                    u = e.get(eN.Zf),
                                    // for PulseSync: BEGIN use the desktop mock worker and read saved rules
                                    g = '/mockServiceWorker.js',
                                    l = () => getSavedMockRules(a),
                                    // for PulseSync: END use the desktop mock worker and read saved rules
                                    c = n || ''.concat(eC, '/*');
                                return () =>
                                    s({
                                        getMocksConfiguration: l,
                                        log: (e, t) => u.debug('[Mocks] | desktop: '.concat(e), t),
                                        mocksProviderUrl: i,
                                        serviceWorkerUrl: g,
                                        urlCapturePattern: (0, p.r)(c, t, m.B),
                                    }).catch((e) => u.debug('[Mocks] | desktop: initialization failed. '.concat(e)));
                            }),
                            [eN.TK]: (0, s.Gr)((e) => (0, eM.b)(e.get(eN.Ec))),
                            [eN.oo]: (0, s.Gr)(() => new ef.si()),
                            [eN.DP]: (0, s.Gr)(() => new ef.MJ('client desktop', 'cookie')),
                            [eN.U2]: (0, s.Gr)(() => new ef.si()),
                            [eN.vH]: (0, s.Gr)(() => new ef.fW()),
                            [eN.Xc]: (0, s.Gr)((e) => {
                                let t = e.get(eN.oo),
                                    r = e.get(eN.Zf);
                                return new ex.E({
                                    isBuildTypeDesktop: !0,
                                    logger: r,
                                    changeLanguageHandler: new eT(),
                                    storage: {
                                        get: () => t.get(eV.c.SavedUserLanguage),
                                        set(e) {
                                            t.set(eV.c.SavedUserLanguage, e);
                                        },
                                    },
                                });
                            }),
                        })
                        .registerMany({
                            [eN.y$]: (0, s.Gr)((e) => {
                                let t = e.get(eN.Zf),
                                    r = e.get(eN.oo),
                                    o = new eG.Mz({
                                        config: { useEntitiesStorage: !0, useFileStorage: !0, useResponseCacheStorage: !0 },
                                        plugins: [new eG.wK({ logger: t })],
                                    });
                                return (
                                    o.createCacheController({
                                        repositoryContainer: o.repositoryContainer,
                                        variables: {
                                            get uid() {
                                                return r.get(eV.c.YmUid);
                                            },
                                            get isOffline() {
                                                return !!o.network.status.isOffline;
                                            },
                                        },
                                    }),
                                    o
                                );
                            }),
                            [eN.Hm]: (0, s.P9)(
                                () =>
                                    function () {
                                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                        return new u.Q(e);
                                    },
                            ),
                            [eN.gu]: (0, s.P9)(
                                () =>
                                    function () {
                                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                        return new a.S(e);
                                    },
                            ),
                        })
                        .registerMany({
                            [eN.QG]: (0, s.Gr)((e) => new eA(e.get(eN.oo), e.get(eN.V4), e.get(eN.Xc).getLanguage())),
                            [eN.OP]: (0, s.P9)(
                                (e) =>
                                    function () {
                                        var t, r, o, i, n;
                                        let s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                            a = arguments.length > 1 ? arguments[1] : void 0,
                                            u = e.get(eN.U2),
                                            g = new eh.dZ(e.get(eN.Ec)),
                                            {
                                                resources: { musicExternalApi: l },
                                            } = e.get(eN.V4);
                                        ((s.timeout = l.defaultTimeout),
                                            (s.hooks = {
                                                afterResponse: [...((null == s || null == (t = s.hooks) ? void 0 : t.afterResponse) || [])],
                                                beforeError: [g.beforeErrorHook, ...((null == s || null == (r = s.hooks) ? void 0 : r.beforeError) || [])],
                                                beforeRequest: [ed.xW, ...((null == s || null == (o = s.hooks) ? void 0 : o.beforeRequest) || [])],
                                                afterTimeout: [g.beforeErrorHook, ...((null == s || null == (i = s.hooks) ? void 0 : i.afterTimeout) || [])],
                                                beforeRetry: [ed.ie, g.beforeRetryHook, ...((null == s || null == (n = s.hooks) ? void 0 : n.beforeRetry) || [])],
                                            }));
                                        let c = a(s);
                                        return (0, eG.sY)(c, {
                                            get isOffline() {
                                                var d;
                                                return null != (d = (0, eH.Q)(e.get(eN.y$))) ? d : (0, eZ.g)(u);
                                            },
                                        });
                                    },
                            ),
                        })
                        .registerMany({
                            [eN.A4]: (0, s.P9)(
                                (e) =>
                                    function () {
                                        var t;
                                        let r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                            o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e.get(eN.OP),
                                            i = e.get(eN.QG),
                                            n = e.get(eN.Hm),
                                            s = e.get(eN.Xc),
                                            a = e.get(eN.V4),
                                            u = e1({ authorization: i, cacheController: null, httpClient: o({}, n), i18nStorage: s, prefixUrl: eC, publicConfig: a });
                                        return (
                                            (r.hooks = { beforeError: [(0, eO.o)(i, u), ...((null == r || null == (t = r.hooks) ? void 0 : t.beforeError) || [])] }),
                                            o(r, n)
                                        );
                                    },
                            ),
                        })
                        .register(
                            eN.CR,
                            (0, s.P9)(
                                (e) =>
                                    function () {
                                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                        return e.get(eN.A4)(t, e.get(eN.gu));
                                    },
                            ),
                        )
                        .register(
                            eN.GV,
                            (0, s.P9)((e) => {
                                let t = e.get(eN.QG),
                                    r = e.get(eN.qt),
                                    o = e.get(eN.Xc);
                                return ((e) => {
                                    let { authorization: t, createDefaultHttpClient: r, defaultPrefixUrl: o, i18nStorage: i, publicConfig: n } = e;
                                    return (e, s, a) => {
                                        var u, g, l;
                                        let c = n.resources.musicExternalApi,
                                            d = null != (u = null == a ? void 0 : a.prefixUrl) ? u : o,
                                            h = i.getLanguage(),
                                            p = null == a ? void 0 : a.httpClient;
                                        return (
                                            void 0 === p && (p = r()),
                                            new e(p, {
                                                prefixUrl: d,
                                                retryPolicyConfig: c.retryPolicyConfig,
                                                timeouts: c.timeouts[s],
                                                params: {
                                                    common: {
                                                        ...((null == a ? void 0 : a.oauth) === null
                                                            ? {}
                                                            : { oauth: null != (g = null == a ? void 0 : a.oauth) ? g : t.token }),
                                                        client: (0, e3._)(),
                                                        ...((null == a ? void 0 : a.device) === null
                                                            ? {}
                                                            : { device: null != (l = null == a ? void 0 : a.device) ? l : (0, e9.h)() }),
                                                        language: h,
                                                    },
                                                },
                                            })
                                        );
                                    };
                                })({ authorization: t, createDefaultHttpClient: () => e.get(eN.A4)(), defaultPrefixUrl: r, i18nStorage: o, publicConfig: e.get(eN.V4) });
                            }),
                        )
                        .registerMany({
                            [eN.GB]: (0, s.Gr)((e) => {
                                let t = e.get(eN.GV),
                                    r = e.get(eN.Hm),
                                    o = e.get(eN.V4),
                                    i = r({ credentials: 'omit' });
                                return t(f, 'outageNoticeResource', { prefixUrl: o.resources.outageNotice.prefixUrl, httpClient: i, oauth: null, device: null });
                            }),
                            [eN.$I]: (0, s.Gr)((e) => {
                                let t = e.get(eN.QG),
                                    r = e.get(eN.A4),
                                    o = e.get(eN.Xc),
                                    i = e.get(eN.qt),
                                    n = e.get(eN.V4);
                                return e1({
                                    authorization: t,
                                    cacheController: e.get(eN.y$).cacheController,
                                    httpClient: r(),
                                    i18nStorage: o,
                                    prefixUrl: i,
                                    publicConfig: n,
                                });
                            }),
                            [eN._1]: (0, s.Gr)((e) => e.get(eN.GV)(v.d, 'usersResource')),
                            [eN.V3]: (0, s.Gr)((e) => {
                                let t = e.get(eN.QG),
                                    r = e.get(eN.A4),
                                    o = e.get(eN.Xc),
                                    i = e.get(eN.qt);
                                return ((e) => {
                                    let { authorization: t, httpClientFactory: r, i18nStorage: o, prefixUrl: i, publicConfig: n, slam: s } = e,
                                        a = r(),
                                        u = o.getLanguage(),
                                        g = n.resources.musicExternalApi,
                                        l = {
                                            prefixUrl: i,
                                            retryPolicyConfig: g.retryPolicyConfig,
                                            timeouts: g.timeouts.landingResource,
                                            params: { common: { oauth: t.token, client: (0, e3._)(), device: (0, e9.h)(), language: u } },
                                        };
                                    return new eG.o7(a, l, {
                                        hooks: s.hooks,
                                        variables: {
                                            get tracksController() {
                                                return s.tracksController;
                                            },
                                            get cacheController() {
                                                var c;
                                                return null != (c = s.cacheController) ? c : null;
                                            },
                                        },
                                    });
                                })({ authorization: t, httpClientFactory: r, i18nStorage: o, prefixUrl: i, publicConfig: e.get(eN.V4), slam: e.get(eN.y$) });
                            }),
                            [eN.Lb]: (0, s.Gr)((e) => e.get(eN.GV)(w.H, 'landing3Resource')),
                            [eN.tz]: (0, s.Gr)((e) => e.get(eN.GV)(k.B, 'albumsResource')),
                            [eN.$8]: (0, s.Gr)((e) => e.get(eN.GV)(y.w, 'libraryResource')),
                            [eN.Oo]: (0, s.Gr)((e) => e.get(eN.GV)(V.L, 'tracksResource')),
                            [eN.$5]: (0, s.Gr)((e) => e.get(eN.GV)(P._, 'availabilityResource')),
                            [eN.qT]: (0, s.Gr)((e) => {
                                let t = e.get(eN.QG),
                                    r = e.get(eN.A4),
                                    o = e.get(eN.Xc),
                                    i = e.get(eN.qt),
                                    n = e.get(eN.V4);
                                return e6({
                                    authorization: t,
                                    httpClientFactory: r,
                                    i18nStorage: o,
                                    platformSecret: eb,
                                    prefixUrl: i,
                                    publicConfig: n,
                                    slam: e.get(eN.y$),
                                    storage: e.get(eN.oo),
                                });
                            }),
                            [eN.DV]: (0, s.Gr)((e) =>
                                e6({
                                    authorization: e.get(eN.QG),
                                    httpClientFactory: e.get(eN.A4),
                                    i18nStorage: e.get(eN.Xc),
                                    platformSecret: eb,
                                    prefixUrl: e.get(eN.qt),
                                    publicConfig: e.get(eN.V4),
                                    slam: e.get(eN.y$),
                                    storage: e.get(eN.oo),
                                    useResourcesFileInfo: !0,
                                }),
                            ),
                            [eN.X4]: (0, s.Gr)((e) => e.get(eN.GV)(R.a, 'topResource')),
                            [eN.O9]: (0, s.Gr)((e) => e.get(eN.GV)(C.b, 'artistsResource')),
                            [eN.E]: (0, s.Gr)((e) => e.get(eN.GV)(b.V, 'slidesResource')),
                            [eN.wH]: (0, s.Gr)((e) => e.get(eN.GV)(U.c, 'redAlertResource')),
                            [eN.ok]: (0, s.Gr)((e) => e.get(eN.GV)(L.Z, 'rotorResource')),
                            [eN.X8]: (0, s.Gr)((e) => e.get(eN.GV)(D.w, 'waveResource')),
                            [eN.yq]: (0, s.Gr)((e) => e.get(eN.GV)(A.p, 'searchResource')),
                            [eN.NN]: (0, s.Gr)((e) => e.get(eN.GV)(O.v, 'searchResource')),
                            [eN.qN]: (0, s.Gr)((e) => e.get(eN.GV)(S.T, 'playlistResource')),
                            [eN.ro]: (0, s.Gr)((e) => e.get(eN.GV)(E.e, 'playlistsResource')),
                            [eN.nM]: (0, s.Gr)((e) => e.get(eN.GV)(_.o, 'pinResource')),
                            [eN.Ut]: (0, s.Gr)((e) => e.get(eN.GV)(z.$, 'metatagsResource')),
                            [eN.K1]: (0, s.Gr)((e) => e.get(eN.GV)(T.p, 'tagResource')),
                            [eN.eu]: (0, s.Gr)((e) => e.get(eN.GV)(x.D, 'feedResource')),
                            [eN.SD]: (0, s.Gr)((e) => e.get(eN.GV)(M.F, 'wizard3Resource')),
                            [eN.aE]: (0, s.Gr)((e) => {
                                let t = e.get(eN.GV),
                                    r = e.get(eN.y$);
                                return e7({ resource: t(q.l, 'pinsResource'), resourceName: q.l.constructor.name, slam: r });
                            }),
                            [eN.ki]: (0, s.Gr)((e) => e.get(eN.GV)(Z.I, 'musicHistoryResource')),
                            [eN.c9]: (0, s.Gr)((e) => e.get(eN.GV)(I.s, 'dynamicPagesResource')),
                            [eN.en]: (0, s.Gr)((e) => e.get(eN.GV)(B.B, 'chartResource')),
                            [eN.jQ]: (0, s.Gr)((e) => e.get(eN.GV)(H._, 'clipsResource')),
                            [eN.cZ]: (0, s.Gr)((e) => e.get(eN.GV)(W.c, 'lyricViewsResource')),
                            [eN.Zl]: (0, s.Gr)((e) => e.get(eN.GV)(Y.D, 'nonMusicResource')),
                            [eN.CN]: (0, s.Gr)((e) => e.get(eN.GV)(N.N, 'donationResource')),
                            [eN.JM]: (0, s.Gr)((e) => e.get(eN.GV)(F.c, 'streamsResource')),
                            [eN.P1]: (0, s.Gr)((e) => e.get(eN.GV)(Q.S, 'loaderResource')),
                            [eN.re]: (0, s.Gr)((e) => {
                                let t = e.get(eN.GV),
                                    r = e.get(eN.A4)({ credentials: 'omit' });
                                return t($.s, 'prefixlessResource', { httpClient: r, oauth: null, prefixUrl: '' });
                            }),
                            [eN.Lk]: (0, s.Gr)((e) => e.get(eN.GV)(X.g, 'filtersResource')),
                            [eN.uM]: (0, s.Gr)((e) => {
                                var t;
                                let { acqOffers: r } = e.get(eN.V4),
                                    { rumSettings: n } = (0, i.$5)(),
                                    { brand: s, service: a, environment: u, appVersion: g } = r,
                                    { platform: l, page: c } = n,
                                    d = e.get(eN.QG),
                                    h = e.get(eN.Xc).getLanguage(),
                                    p = e.get(eN.A4),
                                    m = d.token || null,
                                    G = p({ credentials: 'omit' }),
                                    f = e.get(eN.Zf),
                                    { request_id: v, puid: w } = null != (t = e.get(eN.Zi).getStore()) ? t : {};
                                return new o.mZ({
                                    brand: s,
                                    service: a,
                                    environment: u,
                                    appVersion: g,
                                    etld: 'yandex.net',
                                    platform: 'Desktop',
                                    lang: h,
                                    oAuthToken: m,
                                    authMethod: 'oauth',
                                    requester: (0, ti.n)(G, f),
                                    puid: (null == w ? void 0 : w.toString()) || null,
                                    rumOptions: { platform: l, page: c, requestId: v },
                                });
                            }),
                            [eN.$$]: (0, s.Gr)((e) => e.get(eN.GV)(K.E, 'ugcResource', { device: null })),
                            [eN.sv]: (0, s.Gr)((e) => e.get(eN.GV)(j.L, 'collectionResource')),
                            [eN.gd]: (0, s.Gr)((e) => e.get(eN.GV)(J.z, 'adsResource')),
                            [eN.EN]: (0, s.Gr)((e) => e.get(eN.GV)(ee._, 'afterTrackResource')),
                            [eN.Ez]: (0, s.Gr)((e) => e.get(eN.GV)(et.l, 'personalResource')),
                            [eN.N1]: (0, s.Gr)((e) => {
                                let t = e.get(eN.GV),
                                    r = e.get(eN.y$);
                                return e7({ resource: t(er.H, 'disclaimersResource'), resourceName: er.H.constructor.name, slam: r });
                            }),
                            [eN.u2]: (0, s.Gr)((e) => e.get(eN.GV)(eo.J, 'familyResource')),
                            [eN.TD]: (0, s.Gr)((e) => e.get(eN.GV)(ei.L, 'childrenLandingResource')),
                            [eN.wK]: (0, s.Gr)((e) => e.get(eN.GV)(en.u, 'landingBlocksResource')),
                            [eN.dh]: (0, s.Gr)((e) => e.get(eN.GV)(es.q, 'promoResource')),
                            [eN.LC]: (0, s.Gr)((e) => {
                                let t = e.get(eN.CR),
                                    r = e.get(eN.V4),
                                    o = t({ credentials: 'include' }),
                                    i = r.resources.musicExternalApi;
                                return (0, e4._)({ httpClient: o, musicExternalApi: i, publicConfig: r });
                            }),
                            [eN.W5]: (0, s.Gr)((e) => {
                                let t = e.get(eN.CR),
                                    r = e.get(eN.V4),
                                    o = t({ credentials: 'include' });
                                return (0, e0.Z)({ httpClient: o, publicConfig: r });
                            }),
                            [eN.PL]: (0, s.Gr)((e) => e.get(eN.GV)(ea.w, 'labelsResource')),
                            [eN.DT]: (0, s.Gr)((e) => e.get(eN.GV)(eu.O, 'concertsResource')),
                            [eN.dA]: (0, s.Gr)((e) => e.get(eN.GV)(eg.Q, 'wordsResource')),
                            [eN.$Y]: (0, s.Gr)((e) => e.get(eN.GV)(el.C, 'wheelResource')),
                            [eN.VR]: (0, s.P9)((e) => () => {
                                let t = e.get(eN.A4),
                                    r = e.get(eN.V4),
                                    o = (0, eJ.i)({ httpClientFactory: t, publicConfig: r });
                                return (0, eq.P)({ probe: (e) => o.ping({ signal: e }) });
                            }),
                            [eN.zj]: (0, s.Gr)((e) => e.get(eN.GV)(ec.U, 'lumenResource')),
                            [eN.RD]: (0, s.Gr)((e) => (0, eW.L)(e.get(eN.Zf))),
                            [eN.vg]: (0, s.Gr)(() => (0, ev.a)()),
                        })
                        .register(
                            eN.ff,
                            (0, s.Gr)((e) => {
                                let t = e.get(eN.N1);
                                return (0, e$.Y)(t);
                            }),
                        )
                        .register(
                            eN.Z_,
                            (0, s.Gr)((e) => {
                                var t;
                                return (0, ej.D)(e.get(eN.V4).techMetrics, e.get(eN.oo), null != (t = e.get(eN.P0).get(eE.qV)) && t);
                            }),
                        )
                        .registerMany({
                            [eN.mD]: (0, s.Gr)((e) => {
                                var t;
                                let r = e.get(eN.P0).get(eE.qV);
                                return (0, eQ.s)({
                                    environment: G,
                                    appVersion: (0, eB.B)(),
                                    requestId: (0, eS.m)(),
                                    disableLogToConsole: !r,
                                    metrics: null == (t = e.get(eN.Z_)) ? void 0 : t.getSdkMetricsOptions(),
                                });
                            }),
                            [eN.UB]: (0, s.Gr)((e) => {
                                let t = e.get(eN.vg);
                                return new d.BP(t);
                            }),
                            [eN.Tq]: (0, s.Gr)((e) => {
                                var t;
                                let r = e.get(eN.W5);
                                return (null == (t = window.Ya) ? void 0 : t.Rum) ? new d.GY((0, ek.y)(), r, window.Ya.Rum) : null;
                            }),
                        });
                return e2
                    .registerMany({
                        [eN.G4]: (0, s.Gr)((e) => (0, eX.M)(e.get(eN.mD), e.get(eN.Z_), e.get(eN.Zf))),
                        [eN.by]: (0, s.Gr)(() => tr(e2, !1)),
                        [eN.s_]: (0, s.Gr)(() => tr(e2, !0)),
                    })
                    .register(
                        eN.g5,
                        (0, s.Gr)(() =>
                            ((e) => {
                                let t = e.get(eN.oo),
                                    r = e.get(eN.U2),
                                    o = e.get(eN.Zf),
                                    i = r.get(eV.c.YnisonDeviceId);
                                i || ((i = (0, tt.A)()), r.set(eV.c.YnisonDeviceId, i));
                                let n = {
                                        info: { app_name: 'Desktop', app_version: (0, eB.B)() || '', title: 'Music Desktop App', device_id: i, type: te.bq.WEB_DESKTOP },
                                        volumeGranularity: 20,
                                        get defaultVolume() {
                                            var s;
                                            return null != (s = t.get(eV.c.YmPlayerVolume)) ? s : void 0;
                                        },
                                    },
                                    a = e.get(eN.WA).getPassportUid(),
                                    u = e.get(eN.QG),
                                    g = e.get(eN.V4),
                                    l = e.get(eN.UB),
                                    c = e.get(eN.Tq),
                                    d = [new te.zT(l)];
                                return (
                                    c && d.push(new te.qP(c)),
                                    new to.Jd({
                                        logger: o,
                                        deviceConfig: n,
                                        multiAuthUserId: a,
                                        oauth: u.token,
                                        ynisonConnectionConfig: { ...g.ynisonConnectionConfig, hubConnectioPath: g.ynisonConnectionConfig.hubV2ConnectionPath },
                                        metricsTransport: d,
                                        variables: { isShadow: !0 },
                                    })
                                );
                            })(e2),
                        ),
                    )
                    .register(
                        eN.ni,
                        (0, s.Gr)((e) => {
                            let t = e.get(eN.Zf);
                            return new g.SU({
                                skeletonFactory: new ew.F6({
                                    landingResource: e.get(eN.V3),
                                    artistsResource: e.get(eN.O9),
                                    tabIdQueryParamController: new ew.ET(),
                                    config: { nodesConfig: { tabConfig: { addLoadAndShowBlocks: !1 } } },
                                }),
                                visibilityControllerParams: {
                                    visibilityConfig: {
                                        type: 'listVisibility',
                                        createVirtualizedMetadataLoader: () => new em.yq({ resizeObserverAdapter: new em.u2() }),
                                    },
                                },
                                plugins: [new ew.X({ logger: t })],
                            });
                        }),
                    );
            }
        },
        32445: (e, t, r) => {
            r.d(t, { m: () => o });
            let o = () => window.REQUEST_ID;
        },
        47720: (e, t, r) => {
            r.d(t, { h: () => i });
            var o = r(30282);
            let i = () => {
                if (void 0 === window.musicDesktop || !o.NN) return;
                let e = Object.entries(window.musicDesktop.runtime.deviceInfo);
                if (0 !== e.length)
                    return e
                        .map((e) => {
                            let [t, r] = e;
                            return ''.concat(t, '=').concat(String(r));
                        })
                        .join('; ');
            };
        },
        70787: (e, t, r) => {
            r.d(t, { g: () => i });
            var o = r(15253);
            let i = (e) => {
                let t = e.get(o.c.OfflineMode);
                return 'boolean' == typeof t && t;
            };
        },
    },
]);

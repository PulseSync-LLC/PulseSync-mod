'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8145],
    {
        8145: (e, t, r) => {
            (r.r(t), r.d(t, { createDesktopContainer: () => tr }));
            var o = r(98283),
                i = r(30282),
                n = r(77348),
                s = r(40441),
                a = r(8819),
                u = r(32813),
                l = r(54264),
                g = r(75994),
                c = r(44084),
                d = r(52028),
                h = r(27253),
                p = r(10285),
                m = r(42668),
                G = r(9519),
                f = r(55532);
            class v extends f.X {
                async getOutageNotice(e) {
                    return (
                        await this.httpClient.get(
                            'v1/apps/music/properties/outage-notice',
                            this.createHttpOptions({ timeoutKey: 'getOutageNotice', signal: null == e ? void 0 : e.signal }, { withoutHeaders: !0 }),
                        )
                    ).json();
                }
                constructor(e, t) {
                    (super(e, t), (0, G._)(this, 'httpClient', void 0), (0, G._)(this, 'config', void 0), (this.httpClient = e), (this.config = t));
                }
            }
            var w = r(77584),
                k = r(33850),
                y = r(86057),
                V = r(82740),
                R = r(32030),
                P = r(44928),
                C = r(7527),
                U = r(30868),
                b = r(25454),
                L = r(94899),
                D = r(46414),
                A = r(29636),
                O = r(27822),
                S = r(7809),
                z = r(64966),
                E = r(54300),
                _ = r(82556),
                x = r(24041),
                T = r(66880),
                M = r(80690),
                Z = r(97860),
                q = r(96614),
                B = r(51751),
                H = r(63111),
                I = r(61624),
                N = r(93452),
                F = r(87671),
                W = r(85281),
                Y = r(2410),
                $ = r(28800),
                Q = r(60520),
                X = r(39964),
                K = r(80500),
                j = r(83692),
                J = r(35486),
                ee = r(63744),
                et = r(95212),
                er = r(27114),
                eo = r(7588),
                ei = r(48018),
                en = r(5993),
                es = r(11551),
                ea = r(8868),
                eu = r(9176),
                el = r(92360),
                eg = r(78572),
                ec = r(14372),
                ed = r(22e3),
                eh = r(20049),
                ep = r(66363),
                em = r(31015),
                eG = r(70030),
                ef = r(96820),
                ev = r(53647),
                ew = r(70844),
                ek = r(65416),
                ey = r(8438),
                eV = r(15253),
                eR = r(32808),
                eP = r(4370),
                eC = r(99890),
                eU = r(44698);
            let eb = (e) => (void 0 === e ? 'missing' : e ? 'present' : 'empty');
            class eL extends eU.P {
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
                            passportLogin: eb(e),
                            tokenOwnerLogin: eb(r),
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
                    e.charAt(0) === eP.Z.main.href && (e = e.substring(1));
                    let t = new URLSearchParams({ redirectUri: e, language: this.language });
                    return ''.concat(origin, '/oauth?').concat(t.toString());
                }
                get oauthUrl() {
                    let {
                            oauthCredentials: { host: e, clientId: t },
                        } = this.config,
                        r = (0, p.r)(e, eR.r.RU, m.B),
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
                    let e = this.getPassportHostWithTld(eR.r.RU, m.B);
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
                        (0, G._)(this, 'language', void 0),
                        (0, G._)(this, 'dataIsLoaded', void 0),
                        (0, G._)(this, 'tokenOwnerLogin', void 0),
                        (0, G._)(this, 'reportedAuthorizationDecisions', void 0),
                        (this.language = r),
                        (this.dataIsLoaded = !1),
                        (this.reportedAuthorizationDecisions = new Set()),
                        this.oauthState || this.updateOauthState(),
                        this.check());
                }
            }
            class eD extends eL {
                get token() {
                    return this.storage.get(eV.c.Oauth) || void 0;
                }
                loadDataFromElectron() {
                    Promise.allSettled([this.loadPassportLogin(), this.loadYandexUid()]).then(() => {
                        (this.setDataIsLoaded(), this.check());
                    });
                }
                async loadPassportLogin() {
                    if (window.musicDesktop) {
                        let e = await window.musicDesktop.authorization.getPassportLogin();
                        return ((this.passportLoginFromElectron = e), e);
                    }
                    return Promise.resolve(void 0);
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
                    (super(e, t, r), (0, G._)(this, 'passportLoginFromElectron', void 0), (0, G._)(this, 'yadexUidFromElectron', void 0), this.loadDataFromElectron());
                }
            }
            var eA = r(55267),
                eO = r(3629),
                eS = r(23405),
                ez = r(72694);
            class eE {
                onChangeLanguage() {
                    window.location.reload();
                }
            }
            var e_ = r(83602),
                ex = r(66059),
                eT = r(42953),
                eM = r(70787),
                eZ = r(12149),
                eq = r(83210),
                eB = r(223),
                eH = r(8193),
                eI = r(43540),
                eN = r(4086),
                eF = r(71575),
                eW = r(3744),
                eY = r(42159),
                e$ = r(80643),
                eQ = r(8646),
                eX = r(87123),
                eK = r(64965),
                ej = r(74527),
                eJ = r(83620),
                e0 = r(85230),
                e4 = r(47720);
            let e8 = (e) => {
                let { authorization: t, cacheController: r, httpClient: o, i18nStorage: i, prefixUrl: n, publicConfig: s } = e,
                    a = i.getLanguage(),
                    u = s.resources.musicExternalApi,
                    l = {
                        prefixUrl: n,
                        retryPolicyConfig: u.retryPolicyConfig,
                        timeouts: u.timeouts.accountResource,
                        params: { common: { oauth: t.token, client: (0, e0._)(), device: (0, e4.h)(), language: a } },
                    };
                return r ? new ef.wV(o, l, { cacheController: r }) : new eJ.Q(o, l);
            };
            var e2 = r(72882),
                e1 = r(39968);
            function e5(e) {
                let {
                        authorization: t,
                        httpClientFactory: r,
                        i18nStorage: o,
                        platformSecret: i,
                        prefixUrl: n,
                        publicConfig: s,
                        slam: a,
                        storage: u,
                        useResourcesFileInfo: l = !1,
                    } = e,
                    g = r(),
                    c = o.getLanguage(),
                    d = s.resources.musicExternalApi,
                    h = {
                        prefixUrl: n,
                        retryPolicyConfig: d.retryPolicyConfig,
                        timeouts: d.timeouts[l ? 'resourcesResource' : 'getFileInfoResource'],
                        params: { common: { oauth: t.token, client: (0, e0._)(), device: (0, e4.h)(), language: c } },
                    },
                    p = a.repositoryContainer.fileStorage,
                    m = a.repositoryContainer.tracksRepository,
                    G = a.repositoryContainer.usersTracksRepository;
                return p && m && G
                    ? new (l ? ef.mK : ef.d7)(g, h, {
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
                    : new (l ? e2.K : e1.v)(g, h);
            }
            let e3 = (e) => {
                let { resource: t, resourceName: r, slam: o } = e,
                    i = o.cacheController;
                return i ? (0, ef._2)({ resource: t, cacheController: i, config: { common: { resourceName: r }, enabled: !0, priority: ef.OU.HIGH, ttl: 6048e5 } }) : t;
            };
            var e6 = r(71625),
                e9 = r(54020);
            let e7 = (e, t) => {
                let r = e.get(eN.oo),
                    o = e.get(eN.U2),
                    i = e.get(eN.Zf),
                    n = o.get(eV.c.YnisonDeviceId);
                n || ((n = (0, e9.A)()), o.set(eV.c.YnisonDeviceId, n));
                let s = {
                        info: { app_name: 'Desktop', app_version: (0, eq.B)() || '', title: 'Music Desktop App', device_id: n, type: e6.bq.WEB_DESKTOP },
                        volumeGranularity: 20,
                        get defaultVolume() {
                            var a;
                            return null != (a = r.get(eV.c.YmPlayerVolume)) ? a : void 0;
                        },
                    },
                    u = e.get(eN.WA).getPassportUid(),
                    l = e.get(eN.QG),
                    g = e.get(eN.V4),
                    c = e.get(eN.UB),
                    d = e.get(eN.Tq),
                    h = [new e6.zT(c)];
                return (
                    d && h.push(new e6.qP(d)),
                    new e6.Jd({
                        logger: i,
                        deviceConfig: s,
                        multiAuthUserId: u,
                        oauth: l.token,
                        ynisonConnectionConfig: g.ynisonConnectionConfig,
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
            var te = r(10466),
                tt = r(59174);
            async function tr(e) {
                let { tld: t, env: G, publicConfig: f, customApiPrefixUrl: eR } = e,
                    eP = (0, eZ.u)(),
                    eC = (0, i.u0)(f, t, eR),
                    eU = (0, i.Ef)(f, eP),
                    eb = await (0, eS.B)(G),
                    eL = {},
                    eJ = new s.Dt()
                        .registerMany({
                            [eN.SX]: (0, s.Gr)(() => G),
                            [eN.S1]: (0, s.Gr)(() => (0, e$.k)()),
                            // for PulseSync: BEGIN enable desktop mocks only when configuration contains rules
                            [eN.V4]: (0, s.Gr)((e) => {
                                const storage = e.get(eN.U2);
                                let configuration = storage.get(h.L) ?? storage.get(h.L, false);
                                let hasMocks = false;

                                try {
                                    if (typeof configuration === 'string') {
                                        const trimmed = configuration.trim();
                                        // An external URL is an explicitly configured source of mock rules.
                                        if (/^https?:\/\//i.test(trimmed)) {
                                            hasMocks = true;
                                        } else if (trimmed) {
                                            configuration = JSON.parse(trimmed);
                                        }
                                    }
                                    if (!hasMocks && configuration && !Array.isArray(configuration) && typeof configuration === 'object' && 'value' in configuration) {
                                        configuration = configuration.value;
                                        if (typeof configuration === 'string') {
                                            const trimmed = configuration.trim();
                                            if (/^https?:\/\//i.test(trimmed)) {
                                                hasMocks = true;
                                            } else {
                                                configuration = JSON.parse(trimmed);
                                            }
                                        }
                                    }
                                    if (!hasMocks) {
                                        hasMocks =
                                            Array.isArray(configuration) && configuration.some((rule) => rule && typeof rule.url === 'string' && rule.url.trim().length > 0);
                                    }
                                } catch (_) {
                                    hasMocks = false;
                                }

                                return {
                                    ...f,
                                    mocks: { ...f.mocks, enabled: hasMocks },
                                };
                            }),
                            // for PulseSync: END enable desktop mocks only when configuration contains rules
                            [eN.xF]: (0, s.Gr)(() => null),
                            [eN.qt]: (0, s.Gr)(() => eC),
                            [eN.P0]: (0, s.Gr)(() => new n.q(eb)),
                            [eN.Zi]: (0, s.Gr)(() => new ez.Y(eL)),
                        })
                        .register(
                            eN.WA,
                            (0, s.Gr)((e) => {
                                let t = e.get(eN.Zi);
                                return new eI.V(t);
                            }),
                        )
                        .register(
                            eN.cI,
                            (0, s.Gr)((e) => {
                                let { mocks: r } = e.get(eN.V4);
                                return (0, tt.p)({
                                    serviceWorkerPath: '/ya-music-service-worker.js',
                                    config: { mocks: r.enabled },
                                    urlCapturePattern: r.urlCapturePattern,
                                    musicExternalApiPrefixUrl: eC,
                                    tld: t,
                                });
                            }),
                        )
                        .registerMany({
                            [eN.Zf]: (0, s.Gr)((e) => {
                                let t = e.get(eN.P0).get(eO.qV);
                                return new c.r({
                                    maxLogLevel: g.cm.DEBUG,
                                    secureFields: ep.xW,
                                    disableLogToConsole: !t,
                                    additionalData: {
                                        get puid() {
                                            return e.get(eN.WA).getPassportUid();
                                        },
                                    },
                                });
                            }),
                            [eN.iP]: (0, s.Gr)((e) => {
                                let t = e.get(eN.cI),
                                    r = (0, em.wS)(t);
                                return (r.initialize(), r);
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
                                    l = '/mockServiceWorker.js',
                                    g = () => {
                                        return a.get(h.L) ?? a.get(h.L, !1) ?? null;
                                    },
                                    // for PulseSync: END use the desktop mock worker and read saved rules
                                    c = n || ''.concat(eC, '/*');
                                return () =>
                                    s({
                                        getMocksConfiguration: g,
                                        log: (e, t) => u.debug('[Mocks] | desktop: '.concat(e), t),
                                        mocksProviderUrl: i,
                                        serviceWorkerUrl: l,
                                        urlCapturePattern: (0, p.r)(c, t, m.B),
                                    }).catch((e) => u.debug('[Mocks] | desktop: initialization failed. '.concat(e)));
                            }),
                            [eN.TK]: (0, s.Gr)((e) =>
                                (0, ex.b)(
                                    new c.r({
                                        maxLogLevel: g.cm.DEBUG,
                                        secureFields: ep.xW,
                                        disableLogToConsole: 'development' !== e.get(eN.SX),
                                        additionalData: {
                                            get puid() {
                                                return e.get(eN.WA).getPassportUid();
                                            },
                                        },
                                    }),
                                ),
                            ),
                            [eN.oo]: (0, s.Gr)(() => new ev.si()),
                            [eN.DP]: (0, s.Gr)(() => new ev.MJ('client desktop', 'cookie')),
                            [eN.U2]: (0, s.Gr)(() => new ev.si()),
                            [eN.vH]: (0, s.Gr)(() => new ev.fW()),
                            [eN.Xc]: (0, s.Gr)((e) => {
                                let t = e.get(eN.oo),
                                    r = e.get(eN.Zf);
                                return new e_.E({
                                    isBuildTypeDesktop: !0,
                                    logger: r,
                                    changeLanguageHandler: new eE(),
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
                                    o = new ef.Mz({
                                        config: { useEntitiesStorage: !0, useFileStorage: !0, useResponseCacheStorage: !0 },
                                        plugins: [new ef.wK({ logger: t })],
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
                            [eN.QG]: (0, s.Gr)((e) => new eD(e.get(eN.oo), e.get(eN.V4), e.get(eN.Xc).getLanguage())),
                            [eN.OP]: (0, s.P9)(
                                (e) =>
                                    function () {
                                        var t, r, o, i, n;
                                        let s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                            a = arguments.length > 1 ? arguments[1] : void 0,
                                            u = e.get(eN.Zf),
                                            l = e.get(eN.U2),
                                            g = new ep.NS(u),
                                            {
                                                resources: { musicExternalApi: c },
                                            } = e.get(eN.V4);
                                        ((s.timeout = c.defaultTimeout),
                                            (s.hooks = {
                                                afterResponse: [...((null == s || null == (t = s.hooks) ? void 0 : t.afterResponse) || [])],
                                                beforeError: [g.beforeErrorHook, ...((null == s || null == (r = s.hooks) ? void 0 : r.beforeError) || [])],
                                                beforeRequest: [eh.xW, ...((null == s || null == (o = s.hooks) ? void 0 : o.beforeRequest) || [])],
                                                afterTimeout: [g.beforeErrorHook, ...((null == s || null == (i = s.hooks) ? void 0 : i.afterTimeout) || [])],
                                                beforeRetry: [eh.ie, g.beforeRetryHook, ...((null == s || null == (n = s.hooks) ? void 0 : n.beforeRetry) || [])],
                                            }));
                                        let d = a(s);
                                        return (0, ef.sY)(d, {
                                            get isOffline() {
                                                var h;
                                                return null != (h = (0, eB.Q)(e.get(eN.y$))) ? h : (0, eM.g)(l);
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
                                            u = e8({ authorization: i, cacheController: null, httpClient: o({}, n), i18nStorage: s, prefixUrl: eC, publicConfig: a });
                                        return (
                                            (r.hooks = { beforeError: [(0, eA.o)(i, u), ...((null == r || null == (t = r.hooks) ? void 0 : t.beforeError) || [])] }), o(r, n)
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
                                        var u, l, g;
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
                                                            : { oauth: null != (l = null == a ? void 0 : a.oauth) ? l : t.token }),
                                                        client: (0, e0._)(),
                                                        ...((null == a ? void 0 : a.device) === null
                                                            ? {}
                                                            : { device: null != (g = null == a ? void 0 : a.device) ? g : (0, e4.h)() }),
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
                                return t(v, 'outageNoticeResource', { prefixUrl: o.resources.outageNotice.prefixUrl, httpClient: i, oauth: null, device: null });
                            }),
                            [eN.$I]: (0, s.Gr)((e) => {
                                let t = e.get(eN.QG),
                                    r = e.get(eN.A4),
                                    o = e.get(eN.Xc),
                                    i = e.get(eN.qt),
                                    n = e.get(eN.V4);
                                return e8({
                                    authorization: t,
                                    cacheController: e.get(eN.y$).cacheController,
                                    httpClient: r(),
                                    i18nStorage: o,
                                    prefixUrl: i,
                                    publicConfig: n,
                                });
                            }),
                            [eN._1]: (0, s.Gr)((e) => e.get(eN.GV)(w.d, 'usersResource')),
                            [eN.V3]: (0, s.Gr)((e) => {
                                let t = e.get(eN.QG),
                                    r = e.get(eN.A4),
                                    o = e.get(eN.Xc),
                                    i = e.get(eN.qt);
                                return ((e) => {
                                    let { authorization: t, httpClientFactory: r, i18nStorage: o, prefixUrl: i, publicConfig: n, slam: s } = e,
                                        a = r(),
                                        u = o.getLanguage(),
                                        l = n.resources.musicExternalApi,
                                        g = {
                                            prefixUrl: i,
                                            retryPolicyConfig: l.retryPolicyConfig,
                                            timeouts: l.timeouts.landingResource,
                                            params: { common: { oauth: t.token, client: (0, e0._)(), device: (0, e4.h)(), language: u } },
                                        };
                                    return new ef.o7(a, g, {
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
                            [eN.Lb]: (0, s.Gr)((e) => e.get(eN.GV)(k.H, 'landing3Resource')),
                            [eN.tz]: (0, s.Gr)((e) => e.get(eN.GV)(y.B, 'albumsResource')),
                            [eN.$8]: (0, s.Gr)((e) => e.get(eN.GV)(V.w, 'libraryResource')),
                            [eN.Oo]: (0, s.Gr)((e) => e.get(eN.GV)(R.L, 'tracksResource')),
                            [eN.$5]: (0, s.Gr)((e) => e.get(eN.GV)(P._, 'availabilityResource')),
                            [eN.qT]: (0, s.Gr)((e) => {
                                let t = e.get(eN.QG),
                                    r = e.get(eN.A4),
                                    o = e.get(eN.Xc),
                                    i = e.get(eN.qt),
                                    n = e.get(eN.V4);
                                return e5({
                                    authorization: t,
                                    httpClientFactory: r,
                                    i18nStorage: o,
                                    platformSecret: eU,
                                    prefixUrl: i,
                                    publicConfig: n,
                                    slam: e.get(eN.y$),
                                    storage: e.get(eN.oo),
                                });
                            }),
                            [eN.DV]: (0, s.Gr)((e) =>
                                e5({
                                    authorization: e.get(eN.QG),
                                    httpClientFactory: e.get(eN.A4),
                                    i18nStorage: e.get(eN.Xc),
                                    platformSecret: eU,
                                    prefixUrl: e.get(eN.qt),
                                    publicConfig: e.get(eN.V4),
                                    slam: e.get(eN.y$),
                                    storage: e.get(eN.oo),
                                    useResourcesFileInfo: !0,
                                }),
                            ),
                            [eN.X4]: (0, s.Gr)((e) => e.get(eN.GV)(C.a, 'topResource')),
                            [eN.O9]: (0, s.Gr)((e) => e.get(eN.GV)(U.b, 'artistsResource')),
                            [eN.E]: (0, s.Gr)((e) => e.get(eN.GV)(b.V, 'slidesResource')),
                            [eN.wH]: (0, s.Gr)((e) => e.get(eN.GV)(L.c, 'redAlertResource')),
                            [eN.ok]: (0, s.Gr)((e) => e.get(eN.GV)(D.Z, 'rotorResource')),
                            [eN.X8]: (0, s.Gr)((e) => e.get(eN.GV)(A.w, 'waveResource')),
                            [eN.yq]: (0, s.Gr)((e) => e.get(eN.GV)(O.p, 'searchResource')),
                            [eN.NN]: (0, s.Gr)((e) => e.get(eN.GV)(S.v, 'searchResource')),
                            [eN.qN]: (0, s.Gr)((e) => e.get(eN.GV)(z.T, 'playlistResource')),
                            [eN.ro]: (0, s.Gr)((e) => e.get(eN.GV)(E.e, 'playlistsResource')),
                            [eN.nM]: (0, s.Gr)((e) => e.get(eN.GV)(_.o, 'pinResource')),
                            [eN.Ut]: (0, s.Gr)((e) => e.get(eN.GV)(x.$, 'metatagsResource')),
                            [eN.K1]: (0, s.Gr)((e) => e.get(eN.GV)(T.p, 'tagResource')),
                            [eN.eu]: (0, s.Gr)((e) => e.get(eN.GV)(M.D, 'feedResource')),
                            [eN.SD]: (0, s.Gr)((e) => e.get(eN.GV)(Z.F, 'wizard3Resource')),
                            [eN.aE]: (0, s.Gr)((e) => {
                                let t = e.get(eN.GV),
                                    r = e.get(eN.y$);
                                return e3({ resource: t(q.l, 'pinsResource'), resourceName: q.l.constructor.name, slam: r });
                            }),
                            [eN.ki]: (0, s.Gr)((e) => e.get(eN.GV)(B.I, 'musicHistoryResource')),
                            [eN.c9]: (0, s.Gr)((e) => e.get(eN.GV)(H.s, 'dynamicPagesResource')),
                            [eN.en]: (0, s.Gr)((e) => e.get(eN.GV)(I.B, 'chartResource')),
                            [eN.jQ]: (0, s.Gr)((e) => e.get(eN.GV)(N._, 'clipsResource')),
                            [eN.cZ]: (0, s.Gr)((e) => e.get(eN.GV)(F.c, 'lyricViewsResource')),
                            [eN.Zl]: (0, s.Gr)((e) => e.get(eN.GV)(W.D, 'nonMusicResource')),
                            [eN.CN]: (0, s.Gr)((e) => e.get(eN.GV)(Y.N, 'donationResource')),
                            [eN.JM]: (0, s.Gr)((e) => e.get(eN.GV)($.c, 'streamsResource')),
                            [eN.P1]: (0, s.Gr)((e) => e.get(eN.GV)(Q.S, 'loaderResource')),
                            [eN.re]: (0, s.Gr)((e) => {
                                let t = e.get(eN.GV),
                                    r = e.get(eN.A4)({ credentials: 'omit' });
                                return t(X.s, 'prefixlessResource', { httpClient: r, oauth: null, prefixUrl: '' });
                            }),
                            [eN.Lk]: (0, s.Gr)((e) => e.get(eN.GV)(K.g, 'filtersResource')),
                            [eN.uM]: (0, s.Gr)((e) => {
                                var t;
                                let { acqOffers: r } = e.get(eN.V4),
                                    { rumSettings: n } = (0, i.$5)(),
                                    { brand: s, service: a, environment: u, appVersion: l } = r,
                                    { platform: g, page: c } = n,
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
                                    appVersion: l,
                                    etld: 'yandex.net',
                                    platform: 'Desktop',
                                    lang: h,
                                    oAuthToken: m,
                                    authMethod: 'oauth',
                                    requester: (0, te.n)(G, f),
                                    puid: (null == w ? void 0 : w.toString()) || null,
                                    rumOptions: { platform: g, page: c, requestId: v },
                                });
                            }),
                            [eN.$$]: (0, s.Gr)((e) => e.get(eN.GV)(j.E, 'ugcResource', { device: null })),
                            [eN.sv]: (0, s.Gr)((e) => e.get(eN.GV)(J.L, 'collectionResource')),
                            [eN.gd]: (0, s.Gr)((e) => e.get(eN.GV)(ee.z, 'adsResource')),
                            [eN.EN]: (0, s.Gr)((e) => e.get(eN.GV)(et._, 'afterTrackResource')),
                            [eN.Ez]: (0, s.Gr)((e) => e.get(eN.GV)(er.l, 'personalResource')),
                            [eN.N1]: (0, s.Gr)((e) => {
                                let t = e.get(eN.GV),
                                    r = e.get(eN.y$);
                                return e3({ resource: t(eo.H, 'disclaimersResource'), resourceName: eo.H.constructor.name, slam: r });
                            }),
                            [eN.u2]: (0, s.Gr)((e) => e.get(eN.GV)(ei.J, 'familyResource')),
                            [eN.TD]: (0, s.Gr)((e) => e.get(eN.GV)(en.L, 'childrenLandingResource')),
                            [eN.wK]: (0, s.Gr)((e) => e.get(eN.GV)(es.u, 'landingBlocksResource')),
                            [eN.dh]: (0, s.Gr)((e) => e.get(eN.GV)(ea.q, 'promoResource')),
                            [eN.LC]: (0, s.Gr)((e) => {
                                let t = e.get(eN.CR),
                                    r = e.get(eN.V4),
                                    o = t({ credentials: 'include' }),
                                    i = r.resources.musicExternalApi;
                                return (0, ej._)({ httpClient: o, musicExternalApi: i, publicConfig: r });
                            }),
                            [eN.W5]: (0, s.Gr)((e) => {
                                let t = e.get(eN.CR),
                                    r = e.get(eN.V4),
                                    o = t({ credentials: 'include' });
                                return (0, eK.Z)({ httpClient: o, publicConfig: r });
                            }),
                            [eN.PL]: (0, s.Gr)((e) => e.get(eN.GV)(eu.w, 'labelsResource')),
                            [eN.DT]: (0, s.Gr)((e) => e.get(eN.GV)(el.O, 'concertsResource')),
                            [eN.dA]: (0, s.Gr)((e) => e.get(eN.GV)(eg.Q, 'wordsResource')),
                            [eN.$Y]: (0, s.Gr)((e) => e.get(eN.GV)(ec.C, 'wheelResource')),
                            [eN.VR]: (0, s.P9)((e) => () => {
                                let t = e.get(eN.A4),
                                    r = e.get(eN.V4),
                                    o = (0, eX.i)({ httpClientFactory: t, publicConfig: r });
                                return (0, eT.P)({ probe: (e) => o.ping({ signal: e }) });
                            }),
                            [eN.zj]: (0, s.Gr)((e) => e.get(eN.GV)(ed.U, 'lumenResource')),
                            [eN.RD]: (0, s.Gr)((e) => (0, eH.L)(e.get(eN.Zf))),
                            [eN.vg]: (0, s.Gr)(() => (0, ew.a)()),
                        })
                        .register(
                            eN.ff,
                            (0, s.Gr)((e) => {
                                let t = e.get(eN.N1);
                                return (0, eW.Y)(t);
                            }),
                        )
                        .register(
                            eN.Z_,
                            (0, s.Gr)((e) => {
                                var t;
                                return (0, eQ.D)(e.get(eN.V4).techMetrics, e.get(eN.oo), null != (t = e.get(eN.P0).get(eO.qV)) && t);
                            }),
                        )
                        .registerMany({
                            [eN.mD]: (0, s.Gr)((e) => {
                                var t;
                                return (0, eF.s)({
                                    environment: G,
                                    appVersion: (0, eq.B)(),
                                    rumResource: e.get(eN.W5),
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
                                return (null == (t = window.Ya) ? void 0 : t.Rum) ? new d.GY((0, ey.y)(), r, window.Ya.Rum) : null;
                            }),
                        });
                return eJ
                    .registerMany({
                        [eN.G4]: (0, s.Gr)((e) => (0, eY.M)(e.get(eN.mD), e.get(eN.Z_), e.get(eN.Zf))),
                        [eN.by]: (0, s.Gr)(() => e7(eJ, !1)),
                        [eN.s_]: (0, s.Gr)(() => e7(eJ, !0)),
                    })
                    .register(
                        eN.ni,
                        (0, s.Gr)((e) => {
                            let t = e.get(eN.Zf);
                            return new l.SU({
                                skeletonFactory: new ek.F6({
                                    landingResource: e.get(eN.V3),
                                    artistsResource: e.get(eN.O9),
                                    tabIdQueryParamController: new ek.ET(),
                                    config: { nodesConfig: { tabConfig: { addLoadAndShowBlocks: !1 } } },
                                }),
                                visibilityControllerParams: {
                                    visibilityConfig: { type: 'listVisibility', virtualizedMetadataLoader: new eG.yq({ resizeObserverAdapter: new eG.u2() }) },
                                },
                                plugins: [new ek.X({ logger: t })],
                            });
                        }),
                    );
            }
        },
        32808: (e, t, r) => {
            var o;
            (r.d(t, { r: () => o }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(o || (o = {})));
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

'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3760],
    {
        17451: (e, t, n) => {
            n.d(t, { P: () => r });
            var a = n(10285);
            let r = (e, t, n) => {
                let r = [];
                for (let s of e)
                    if (s.includes(n))
                        for (let e of t) {
                            let t = (0, a.r)(s, e, n);
                            r.push(t);
                        }
                    else r.push(s);
                return r;
            };
        },
        28166: (e, t, n) => {
            n.d(t, { Lz: () => a, ov: () => r });
            let a = ''.concat('yandexmusic', ':'),
                r = ''.concat(a, '//');
        },
        31884: (e, t, n) => {
            n.d(t, { q: () => r });
            var a = n(4182);
            let r = [a.r.RU, a.r.COM, a.r.KZ, a.r.BY, a.r.UZ, a.r.KG];
        },
        33760: (e, t, n) => {
            let a;
            (n.r(t), n.d(t, { config: () => y, getMocksEnabled: () => l }));
            var r = n(14231),
                s = n(33580),
                o = n(94846),
                i = n(42668),
                c = n(74168),
                d = n(97373);
            let l = () => (0, s.G4)('false'),
                u = (0, r.A)((0, d.Z)(), {
                    metrika: { enabled: (0, s.G4)('true') },
                    resources: { musicExternalApi: { allowCustomPrefixUrl: !0, prefixUrl: o.$ } },
                    player: { overembed: !1, externalDomain: 'music.yandex.ru' },
                    webHost: 'music.yandex.'.concat(i.B),
                    afisha: { host: 'https://widget.afisha.yandex.ru' },
                    payment: { environment: 'production' },
                    mocks: { enabled: l() },
                }),
                y = { ...u, csp: ((a = u.techMetrics.otlp.url), (0, c.$)(a)) };
        },
        34252: (e, t, n) => {
            n.d(t, { x: () => r, z: () => s });
            var a = n(4182);
            let r = () => ({
                    KZ: { fromTLD: [a.r.RU], toTLD: a.r.KZ },
                    UZ: { fromTLD: [a.r.RU], toTLD: a.r.UZ },
                    KG: { fromTLD: [a.r.RU, a.r.COM, a.r.KZ, a.r.BY, a.r.UZ], toTLD: a.r.KG },
                }),
                s = (e, t) => {
                    if (t) return e;
                    let n = { ...e };
                    return (delete n.KG, n);
                };
        },
        74168: (e, t, n) => {
            n.d(t, { $: () => er });
            var a = n(7536),
                r = n.n(a),
                s = n(28166),
                o = n(42668),
                i = n(31884),
                c = n(17451);
            let {
                    avatars: d,
                    data: l,
                    eval: u,
                    inline: y,
                    none: m,
                    nonce: p,
                    self: f,
                    yaStatic: x,
                    adsdk: h,
                    BASE_URI: b,
                    BLOB: v,
                    CONNECT: B,
                    DEFAULT: P,
                    FRAME: C,
                    CHILD: U,
                    IMG: w,
                    MEDIA: k,
                    OBJECT: g,
                    SCRIPT: E,
                    STYLE: T,
                    FONT: L,
                    WORKER: S,
                } = r(),
                R = ['music.yandex.'.concat(o.B)],
                _ = ['yandex.'.concat(o.B)],
                M = [
                    '*.storage.yandex.net',
                    'storage.mds.yandex.net',
                    '*.storage.mds.yandex.net',
                    's3.mds.yandex.net',
                    '*.s3.yandex.net',
                    'music.yandex.'.concat(o.B),
                    '*.music.yandex.'.concat(o.B),
                    'generative-api.music.yandex.net',
                ],
                q = ['*.plus.yandex.'.concat(o.B), 'plus.yandex.'.concat(o.B)],
                D = ['strm.yandex.'.concat(o.B), 'strm.yandex.net', '*.strm.yandex.net'],
                V = ['mc.yandex.'.concat(o.B), ...q],
                N = ['storage.mds.yandex.net'],
                z = ['music.yandex.'.concat(o.B), '*.music.yandex.'.concat(o.B), '*.music.yandex.'.concat(o.B, ':8080'), 'blob:'],
                Y = ['widget.afisha.yandex.'.concat(o.B)],
                K = ['https://market.yandex.ru', 'https://*.market.yandex.ru'],
                I = ['passport.yandex.'.concat(o.B), 'sso.passport.yandex.'.concat(o.B), 'sso.ya.'.concat(o.B)],
                A = [
                    '*.yandex.'.concat(o.B),
                    '*.yandex.net',
                    'wss://*.ynison.music.yandex.'.concat(o.B),
                    'wss://ynison.music.yandex.'.concat(o.B),
                    ..._,
                    'https://api.events.plus.yandex.net',
                ],
                G = ['yandex.'.concat(o.B), '*.s3.yandex.net', 'static-maps.yandex.'.concat(o.B)],
                Z = 'yastatic-net.ru',
                O = (0, c.P)(R, i.q, o.B),
                W = (0, c.P)(M, i.q, o.B),
                F = (0, c.P)(D, i.q, o.B),
                H = (0, c.P)(['avatars.yandex.net', 'music-avatars.music.yandex.net'], i.q, o.B),
                J = (0, c.P)(V, [...i.q, 'md'], o.B),
                X = (0, c.P)(z, i.q, o.B),
                $ = (0, c.P)(Y, i.q, o.B),
                j = (0, c.P)(I, i.q, o.B),
                Q = (0, c.P)(A, i.q, o.B),
                ee = (0, c.P)(G, i.q, o.B),
                et = (0, c.P)(_, i.q, o.B),
                en = (0, c.P)(['frontend.vh.yandex.ru'], i.q, o.B),
                ea = (0, c.P)(q, i.q, o.B),
                er = (e) => ({
                    [b]: m([b])[b],
                    [P]: [...f([P])[P], s.Lz],
                    'manifest-src': [...f([P])[P], s.Lz, 'https://'.concat(Z)],
                    [E]: [...f([E])[E], ...u([E])[E], ...p([E])[E], ...x()[E], Z, ...J, ...h()[E], ...et, ...en],
                    [T]: [...f([T])[T], ...y([T])[T], ...x()[T], ...h()[T], Z],
                    [w]: [...f([w])[w], ...x()[w], ...d()[w], ...H, ...J, ...N, v, ...h()[w], ...ee, Z],
                    [k]: [...f([k])[k], ...l([k])[k], v, ...F, ...W, ...h()[k], Z],
                    [B]: [...f([B])[B], ...Q, new URL(e).origin, ...h()[B], Z],
                    [C]: [...O, v, ...et, s.Lz, ...J, ...$, 'https://forms.yandex.ru', ...K, ...h()[C], ...j, ...ea, Z, 'https://lumen.yandex.ru'],
                    [U]: [v, ...J],
                    [S]: [...X],
                    [g]: m([g])[g],
                    [L]: [...f([L])[L], ...x()[L], Z],
                    'report-uri': ['https://csp.yandex.net/csp?from=web2_0&project=music'],
                    'frame-ancestors': ["'self'"],
                });
        },
        97373: (e, t, n) => {
            n.d(t, { Z: () => y });
            var a = n(33580),
                r = n(94846),
                s = n(42668),
                o = n(50383),
                i = n(34252),
                c = n(74168);
            let d = (0, o.ne)(o.LE, [{ type: 'override', value: o.nJ, conditionFn: (e) => e < o.nJ }]);
            var l = n(71242),
                u = n(24794);
            let y = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 'production',
                    t = u.env.NEXT_PUBLIC_METRIKA_COUNTER_ENV,
                    n = { defaultExportIntervalSeconds: 60, otlp: { url: 'https://telemetry.music.yandex.net/telemetry/frontend', timeoutMillis: 1e4 } };
                return {
                    metrika: {
                        enabled: (0, a.G4)('true'),
                        counterEnv: 'qa' === t || 'production' === t ? t : e,
                        webvisor: !0,
                        clickmap: !0,
                        trackLinks: !0,
                        accurateTrackBounce: !0,
                        deffer: !0,
                    },
                    legalRedirects: (0, i.x)(),
                    csp: (0, c.$)(n.otlp.url),
                    techMetrics: n,
                    oauthCredentials: { host: 'https://oauth.yandex.'.concat(s.B), clientId: '97fe03033fa34407ac9bcf91d5afed5b' },
                    passportCredentials: { host: 'https://passport.yandex.'.concat(s.B), origin: 'music_desktop' },
                    resources: {
                        musicExternalApi: { allowCustomPrefixUrl: !1, retryPolicyConfig: l.t, defaultTimeout: o.nJ, timeouts: d },
                        outageNotice: { prefixUrl: 'https://runtime-config.music.yandex.net' },
                        networkReachability: { url: 'https://api.browser.yandex.ru/generate_204' },
                    },
                    payment: { environment: 'testing' },
                    i18n: { cookieExpirationDays: 365 },
                    ynisonConnectionConfig: {
                        ynisonHost: 'ynison.music.yandex.ru',
                        redirectorPath: '/redirector.YnisonRedirectService/GetRedirectToYnison',
                        hubConnectioPath: '/ynison_state.YnisonStateService/PutYnisonState',
                        hubV2ConnectionPath: '/ynison_state.v2.YnisonStateService/PutYnisonState',
                        reconnectTimeout: 2e3,
                        reconnectAttempts: 2,
                        historyLimit: 100,
                    },
                    player: {
                        secretKey: { web: '7tvSmFbyf5hJnIHhCimDDD', win32: 'kzqU4XhfCaY6B6JTHODeq5', darwin: 'uz0zSpaYCLmgk6C7YLdo5F', linux: 'uVNvVMAvdrvjtwN0VlhEt2' },
                        configVariablesMainPlayback: {
                            entitiesToPreloadStrmUrlsCount: 1,
                            entitiesToPreloadSourceCount: 1,
                            preloadedSourcesMaxCount: 1,
                            strmUrlsTtlMs: 36e5,
                            mediaElementErrorReloadCount: 2,
                            windowSize: 30,
                            setupQueueWindowSize: 80,
                            bufferGoal: 5,
                        },
                        configVariablesPromoLandingPlayback: {
                            entitiesToPreloadStrmUrlsCount: 1,
                            entitiesToPreloadSourceCount: 1,
                            preloadedSourcesMaxCount: 1,
                            strmUrlsTtlMs: 36e5,
                            mediaElementErrorReloadCount: 2,
                            windowSize: 30,
                            setupQueueWindowSize: 80,
                            bufferGoal: 5,
                        },
                        configVariablesTrailerPlayback: { mediaElementErrorReloadCount: 2, windowSize: 30, setupQueueWindowSize: 80, storePlaysProgressIntervalMs: 5e3 },
                        sessionLifeTimeMin: 540,
                        hlsErrorRetryLimit: 2,
                        yaspVersionStable: '12946',
                        yaspSourceLimit: 3,
                        yaspLoadRetryDelayMs: 1e3,
                        yaspExpName: 'WebNextYaspVersion15267',
                        yaspCandidateVersion: '15267',
                        vhMediaProvider: { service: 'ya-music', from: 'ya-music', vhUrl: 'https://frontend.vh.yandex.ru/player/' },
                        vhPlayerSdkVersion: '12569',
                        telemetry: {
                            telemetryUrl: 'https://log.strm.yandex.ru',
                            testTelemetryUrl: 'https://log-test.strm.yandex.net',
                            service: 'WebMusic',
                            from: 'ya-music',
                            playerTypeForVsid: 'MWE',
                            rumUrl: 'https://yandex.ru/clck/click',
                            perfLogUrl: 'https://strm.yandex.ru/perf',
                        },
                    },
                    downloadDesktop: { url: 'https://music.yandex.'.concat(s.B, '/download/?autodownload=1') },
                    iframe: { entityBaseUrl: 'https://music.yandex.'.concat(s.B) },
                    feedbackForm: { host: 'https://music.yandex.'.concat(s.B) },
                    bugReport: {
                        scriptUrl: 'https://yastatic.net/s3/frontend/butterfly/latest/butterfly.js',
                        staticHost: 'https://yastatic.net',
                        formUrl: 'https://forms.yandex.ru/surveys/13927606.57c794e681ec872f6fc90d62251af7e85503f289',
                        modules: 'forms',
                    },
                    market: { host: 'https://market.yandex.ru' },
                    afisha: {
                        clientId: {
                            web: 'b200fd55-5a52-4fa2-b5db-d163e986a61d',
                            win32: '0d8ab1a6-1667-42cb-a98f-2fe7eff4b137',
                            darwin: '05c45ae8-b869-4ec1-848c-4b314fbadc17',
                            linux: 'd2bcdb71-90ac-493b-b68f-024321954a5d',
                        },
                    },
                    acqOffers: { environment: 'production', brand: 'YANDEX', service: 'music', appVersion: u.env.APP_VERSION },
                    mocks: {
                        enabled: !1,
                        mocksProviderUrl: u.env.NEXT_PUBLIC_MOCKS_PROVIDER_URL || 'https://s3.mds.yandex.net/mocks-storage/',
                        urlCapturePattern: u.env.NEXT_PUBLIC_MOCK_URL_CAPTURE_PATTERN || ''.concat(r.$, '/*'),
                    },
                };
            };
        },
    },
]);

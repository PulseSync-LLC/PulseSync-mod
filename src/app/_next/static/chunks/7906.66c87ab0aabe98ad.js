'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7906],
    {
        16399: (e, t, a) => {
            a.d(t, { Y: () => s });
            var n = a(42668);
            let s = `https://api.music.qa.yandex.${n.B}`;
        },
        17451: (e, t, a) => {
            a.d(t, { P: () => s });
            var n = a(10285);
            let s = (e, t, a) => {
                let s = [];
                for (let r of e)
                    if (r.includes(a))
                        for (let e of t) {
                            let t = (0, n.r)(r, e, a);
                            s.push(t);
                        }
                    else s.push(r);
                return s;
            };
        },
        27906: (e, t, a) => {
            (a.r(t), a.d(t, { config: () => g }));
            var n = a(14231),
                s = a(94846),
                r = a(16399),
                o = a(42668),
                c = a(7536),
                i = a.n(c),
                d = a(74168),
                u = a(31884),
                l = a(17451);
            let { MEDIA: y, CONNECT: p, FRAME: m, WORKER: x, SCRIPT: h } = i(),
                f = (0, l.P)(['*.mdst.yandex.net', 'localhost.music.yandex.'.concat(o.B, ':3000')], u.q, o.B),
                B = [
                    'localhost.music.yandex.'.concat(o.B, ':3000'),
                    'music.qa.yandex.'.concat(o.B),
                    'widget.afisha.tst.yandex.'.concat(o.B),
                    '*.music.yandex.'.concat(o.B),
                    '*.plus.tst.yandex.'.concat(o.B),
                    'plus.tst.yandex.'.concat(o.B),
                ],
                v = ['*.music.yandex.'.concat(o.B, ':3000')],
                P = [
                    'wss://localhost.music.yandex.'.concat(o.B, ':3000'),
                    'https://api.events.plus.tst.yandex.net',
                    'https://plus-i18n-token.tst.plus.yandex-team.ru',
                    'https://plus-i18n-token.plus.yandex-team.ru',
                ],
                b = ['*.plus.tst.yandex.'.concat(o.B), 'plus.tst.yandex.'.concat(o.B)],
                C = (0, l.P)(P, u.q, o.B),
                U = (0, l.P)(B, u.q, o.B),
                E = (0, l.P)(v, u.q, o.B),
                _ = (0, l.P)(b, u.q, o.B);
            var T = a(97373),
                w = a(24794);
            let k = w.env.NEXT_PUBLIC_USE_PRODUCTION_BACKEND ? s.$ : r.Y,
                L = (0, n.A)((0, T.Z)(), {
                    resources: { musicExternalApi: { allowCustomPrefixUrl: !1, prefixUrl: k } },
                    player: { overembed: !1, externalDomain: 'localhost.music.yandex.ru' },
                    passportCredentials: { host: 'https://passport.yandex.'.concat(o.B), origin: 'music_desktop' },
                    webHost: w.env.NEXT_PUBLIC_USE_PRODUCTION_BACKEND ? 'music.yandex.'.concat(o.B) : 'music.qa.yandex.'.concat(o.B),
                    afisha: { host: 'https://widget.afisha.yandex.ru' },
                    iframe: { entityBaseUrl: 'https://music.qa.yandex.'.concat(o.B) },
                    feedbackForm: { host: 'https://music.qa.yandex.'.concat(o.B) },
                    mocks: { enabled: 'true' === w.env.NEXT_PUBLIC_MOCKS_ENABLED, urlCapturePattern: w.env.NEXT_PUBLIC_MOCK_URL_CAPTURE_PATTERN || ''.concat(k, '/*') },
                }),
                g = {
                    ...L,
                    csp: ((e) => {
                        let t = (0, d.$)(e),
                            a = t[y],
                            n = t[p],
                            s = t[m],
                            r = t[x],
                            o = t[h];
                        return (
                            void 0 !== r && r.push(...E),
                            void 0 !== a && a.push(...f),
                            void 0 !== n && n.push(...C),
                            void 0 !== s && s.push(...U),
                            void 0 !== o && o.push(..._),
                            t
                        );
                    })(L.techMetrics.otlp.url),
                };
        },
        28166: (e, t, a) => {
            a.d(t, { Lz: () => n, ov: () => s });
            let n = ''.concat('yandexmusic', ':'),
                s = ''.concat(n, '//');
        },
        31884: (e, t, a) => {
            a.d(t, { q: () => s });
            var n = a(4182);
            let s = [n.r.RU, n.r.COM, n.r.KZ, n.r.BY, n.r.UZ, n.r.KG];
        },
        34252: (e, t, a) => {
            a.d(t, { x: () => s, z: () => r });
            var n = a(4182);
            let s = () => ({
                    KZ: { fromTLD: [n.r.RU], toTLD: n.r.KZ },
                    UZ: { fromTLD: [n.r.RU], toTLD: n.r.UZ },
                    KG: { fromTLD: [n.r.RU, n.r.COM, n.r.KZ, n.r.BY, n.r.UZ], toTLD: n.r.KG },
                }),
                r = (e, t) => {
                    if (t) return e;
                    let a = { ...e };
                    return (delete a.KG, a);
                };
        },
        74168: (e, t, a) => {
            a.d(t, { $: () => es });
            var n = a(7536),
                s = a.n(n),
                r = a(28166),
                o = a(42668),
                c = a(31884),
                i = a(17451);
            let {
                    avatars: d,
                    data: u,
                    eval: l,
                    inline: y,
                    none: p,
                    nonce: m,
                    self: x,
                    yaStatic: h,
                    adsdk: f,
                    BASE_URI: B,
                    BLOB: v,
                    CONNECT: P,
                    DEFAULT: b,
                    FRAME: C,
                    CHILD: U,
                    IMG: E,
                    MEDIA: _,
                    OBJECT: T,
                    SCRIPT: w,
                    STYLE: k,
                    FONT: L,
                    WORKER: g,
                } = s(),
                S = ['music.yandex.'.concat(o.B)],
                R = ['yandex.'.concat(o.B)],
                q = [
                    '*.storage.yandex.net',
                    'storage.mds.yandex.net',
                    '*.storage.mds.yandex.net',
                    's3.mds.yandex.net',
                    '*.s3.yandex.net',
                    'music.yandex.'.concat(o.B),
                    '*.music.yandex.'.concat(o.B),
                    'generative-api.music.yandex.net',
                ],
                N = ['*.plus.yandex.'.concat(o.B), 'plus.yandex.'.concat(o.B)],
                D = ['strm.yandex.'.concat(o.B), 'strm.yandex.net', '*.strm.yandex.net'],
                M = ['mc.yandex.'.concat(o.B), ...N],
                I = ['storage.mds.yandex.net'],
                K = ['music.yandex.'.concat(o.B), '*.music.yandex.'.concat(o.B), '*.music.yandex.'.concat(o.B, ':8080'), 'blob:'],
                V = ['widget.afisha.yandex.'.concat(o.B)],
                A = ['https://market.yandex.ru', 'https://*.market.yandex.ru'],
                O = ['passport.yandex.'.concat(o.B), 'sso.passport.yandex.'.concat(o.B), 'sso.ya.'.concat(o.B)],
                Y = [
                    '*.yandex.'.concat(o.B),
                    '*.yandex.net',
                    'wss://*.ynison.music.yandex.'.concat(o.B),
                    'wss://ynison.music.yandex.'.concat(o.B),
                    ...R,
                    'https://api.events.plus.yandex.net',
                ],
                z = ['yandex.'.concat(o.B), '*.s3.yandex.net', 'static-maps.yandex.'.concat(o.B)],
                Z = 'yastatic-net.ru',
                X = (0, i.P)(S, c.q, o.B),
                G = (0, i.P)(q, c.q, o.B),
                F = (0, i.P)(D, c.q, o.B),
                W = (0, i.P)(['avatars.yandex.net', 'music-avatars.music.yandex.net'], c.q, o.B),
                $ = (0, i.P)(M, [...c.q, 'md'], o.B),
                H = (0, i.P)(K, c.q, o.B),
                J = (0, i.P)(V, c.q, o.B),
                j = (0, i.P)(O, c.q, o.B),
                Q = (0, i.P)(Y, c.q, o.B),
                ee = (0, i.P)(z, c.q, o.B),
                et = (0, i.P)(R, c.q, o.B),
                ea = (0, i.P)(['frontend.vh.yandex.ru'], c.q, o.B),
                en = (0, i.P)(N, c.q, o.B),
                es = (e) => ({
                    [B]: p([B])[B],
                    [b]: [...x([b])[b], r.Lz],
                    'manifest-src': [...x([b])[b], r.Lz, 'https://'.concat(Z)],
                    [w]: [...x([w])[w], ...l([w])[w], ...m([w])[w], ...h()[w], Z, ...$, ...f()[w], ...et, ...ea],
                    [k]: [...x([k])[k], ...y([k])[k], ...h()[k], ...f()[k], Z],
                    [E]: [...x([E])[E], ...h()[E], ...d()[E], ...W, ...$, ...I, v, ...f()[E], ...ee, Z],
                    [_]: [...x([_])[_], ...u([_])[_], v, ...F, ...G, ...f()[_], Z],
                    [P]: [...x([P])[P], ...Q, new URL(e).origin, ...f()[P], Z],
                    [C]: [...X, v, ...et, r.Lz, ...$, ...J, 'https://forms.yandex.ru', ...A, ...f()[C], ...j, ...en, Z, 'https://lumen.yandex.ru'],
                    [U]: [v, ...$],
                    [g]: [...H],
                    [T]: p([T])[T],
                    [L]: [...x([L])[L], ...h()[L], Z],
                    'report-uri': ['https://csp.yandex.net/csp?from=web2_0&project=music'],
                    'frame-ancestors': ["'self'"],
                });
        },
        97373: (e, t, a) => {
            a.d(t, { Z: () => y });
            var n = a(33580),
                s = a(94846),
                r = a(42668),
                o = a(50383),
                c = a(34252),
                i = a(74168);
            let d = (0, o.ne)(o.LE, [{ type: 'override', value: o.nJ, conditionFn: (e) => e < o.nJ }]);
            var u = a(71242),
                l = a(24794);
            let y = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 'production',
                    t = l.env.NEXT_PUBLIC_METRIKA_COUNTER_ENV,
                    a = { defaultExportIntervalSeconds: 60, otlp: { url: 'https://telemetry.music.yandex.net/telemetry/frontend', timeoutMillis: 1e4 } };
                return {
                    metrika: {
                        enabled: (0, n.G4)('true'),
                        counterEnv: 'qa' === t || 'production' === t ? t : e,
                        webvisor: !0,
                        clickmap: !0,
                        trackLinks: !0,
                        accurateTrackBounce: !0,
                        deffer: !0,
                    },
                    legalRedirects: (0, c.x)(),
                    csp: (0, i.$)(a.otlp.url),
                    techMetrics: a,
                    oauthCredentials: { host: 'https://oauth.yandex.'.concat(r.B), clientId: '97fe03033fa34407ac9bcf91d5afed5b' },
                    passportCredentials: { host: 'https://passport.yandex.'.concat(r.B), origin: 'music_desktop' },
                    resources: {
                        musicExternalApi: { allowCustomPrefixUrl: !1, retryPolicyConfig: u.t, defaultTimeout: o.nJ, timeouts: d },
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
                    downloadDesktop: { url: 'https://music.yandex.'.concat(r.B, '/download/?autodownload=1') },
                    iframe: { entityBaseUrl: 'https://music.yandex.'.concat(r.B) },
                    feedbackForm: { host: 'https://music.yandex.'.concat(r.B) },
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
                    acqOffers: { environment: 'production', brand: 'YANDEX', service: 'music', appVersion: l.env.APP_VERSION },
                    mocks: {
                        enabled: !1,
                        mocksProviderUrl: l.env.NEXT_PUBLIC_MOCKS_PROVIDER_URL || 'https://s3.mds.yandex.net/mocks-storage/',
                        urlCapturePattern: l.env.NEXT_PUBLIC_MOCK_URL_CAPTURE_PATTERN || ''.concat(s.$, '/*'),
                    },
                };
            };
        },
    },
]);

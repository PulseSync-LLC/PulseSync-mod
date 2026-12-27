'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3502],
    {
        7628: (d, l, X) => {
            X.d(l, { H: () => a });
            var G = X(88800),
                Z = X(74648),
                b = X(58390),
                c = X(17392),
                V = X(18755),
                m = X(31006),
                W = X(24767),
                s = X(99890),
                R = X(4086),
                p = X(41928);
            let a = (d) => {
                let { size: l = 'm', variant: X = 'default', color: a = 'primary', withRipple: y = !0, buttonText: h, isBlock: u, key: L, className: x } = d,
                    z = (0, b.useRouter)(),
                    M = (0, p.N)().get(R.QG),
                    F = (0, V.c)(() => {
                        M.authorizationUrl && ((0, s.uV)({ stage: 'attempt-start', trigger: 'user' }), z.push(M.authorizationUrl));
                    });
                return (0, G.jsx)(
                    m.t,
                    {
                        onClick: F,
                        className: x,
                        isBlock: u,
                        color: a,
                        variant: X,
                        size: l,
                        radius: 'xxxl',
                        withRipple: y,
                        'data-test-id': c.S7.UNAUTHORIZED_BUTTON,
                        children: h || (0, G.jsx)(W.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, G.jsx)(Z.A, { id: 'authorization.enter-button' }) }),
                    },
                    L,
                );
            };
        },
        54683: (d, l, X) => {
            X.d(l, { by: () => p, wT: () => R, Qq: () => a, p4: () => s, Rv: () => y, IU: () => b, iR: () => c, a6: () => W, aq: () => G, de: () => Z });
            let G = (d) => (d + 280) % 360,
                Z = (d, l, X) => {
                    let G = (G) => {
                        let Z = (G + d / 30) % 12,
                            b = l * Math.min(X, 1 - X);
                        return X - b * Math.max(-1, Math.min(Z - 3, 9 - Z, 1));
                    };
                    return [G(0), G(8), G(4)];
                };
            (X(26915),
                X(53285),
                X(60595),
                X(94540),
                X(27475),
                X(52925),
                (function (d) {
                    ((d.DEFAULT = 'DEFAULT'), (d.LITE = 'LITE'));
                })(b || (b = {})),
                X(35092),
                X(40524));
            var b,
                c,
                V = X(9519),
                // for PulseSync: BEGIN create the animation worker from mod runtime source and track its Blob URL
                m = function (options) {
                    const code = window.getWorker('vibeAnimation');
                    const url = URL.createObjectURL(new Blob([code], { type: 'application/javascript' }));
                    try {
                        const worker = new Worker(url, options);
                        worker.__pulseSyncObjectUrl = url;
                        return worker;
                    } catch (error) {
                        URL.revokeObjectURL(url);
                        throw error;
                    }
                };
            // for PulseSync: END create the animation worker from mod runtime source and track its Blob URL
            !(function (d) {
                // for PulseSync: BEGIN animation worker message IDs with dynamic energy updates
                ((d.INIT = 'vibe-animation-worker-init'),
                    (d.ERROR = 'vibe-animation-worker-error'),
                    (d.UPDATE_LAYOUT = 'vibe-animation-worker-update-layout'),
                    // for PulseSync: BEGIN animation worker message ID for runtime preference updates
                    (d.UPDATE_RUNTIME_SETTINGS = 'vibe-animation-worker-update-runtime-settings'),
                    // for PulseSync: END animation worker message ID for runtime preference updates
                    (d.APPLY_SETTINGS = 'vibe-animation-worker-apply-settings'),
                    (d.IDLE_ANIMATION = 'vibe-animation-worker-idle-animation'),
                    (d.PLAY_ANIMATION = 'vibe-animation-worker-play-animation'),
                    (d.LIKE_ANIMATION = 'vibe-animation-worker-like-animation'),
                    (d.ENABLE = 'vibe-animation-worker-enable'),
                    (d.DISABLE = 'vibe-animation-worker-disable'),
                    (d.AUDIO_ANALYZER_FREQUENCIES = 'vibe-animation-worker-audio-analyzer-frequencies'),
                    (d.ENABLE_LITE_ANIMATION = 'vibe-animation-worker-enable-lite-animation'),
                    (d.UPDATE_VIBE_ENERGY = 'vibe-animation-worker-update-energy'));
                // for PulseSync: END animation worker message IDs with dynamic energy updates
            })(c || (c = {}));
            // for PulseSync: BEGIN read the selected local shader for both Wave renderers
            const vibeSettingsPrefix = 'modSettings.vibeAnimationEnhancement.';
            const getCustomShaderSource = () => {
                const settings = window.nativeSettings;
                if (settings?.get?.(vibeSettingsPrefix + 'animationVariant') !== 'custom') return null;
                return settings.get(vibeSettingsPrefix + 'customShaderSource') || null;
            };
            // for PulseSync: END read the selected local shader for both Wave renderers
            class W {
                invoke(d, l) {
                    let X = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    // for PulseSync: BEGIN ignore late updates after worker teardown
                    this.worker?.postMessage({ source: 'vibe', type: d, payload: l }, X);
                    // for PulseSync: END ignore late updates after worker teardown
                }
                applySettings(d) {
                    this.invoke(c.APPLY_SETTINGS, d);
                }
                updateLayout(d) {
                    this.invoke(c.UPDATE_LAYOUT, { isMobile: d });
                }
                // for PulseSync: BEGIN apply rendering, animation variant and energy preferences to the worker
                enable() {
                    this.invoke(window.VIBE_ANIMATION_DISABLE_RENDERING?.() ? c.DISABLE : c.ENABLE);
                }
                updateRuntimeSettings(settings) {
                    if (Object.prototype.hasOwnProperty.call(settings, 'animationVariant')) this.animationVariant = settings.animationVariant === 'ncs' ? 'ncs' : 'vibe';
                    this.invoke(c.UPDATE_RUNTIME_SETTINGS, settings);
                }
                updateEnergy(energy) {
                    this.invoke(c.UPDATE_VIBE_ENERGY, energy);
                }
                // for PulseSync: END apply rendering, animation variant and energy preferences to the worker
                disable() {
                    this.invoke(c.DISABLE);
                }
                idleAnimation() {
                    this.invoke(c.IDLE_ANIMATION);
                }
                playAnimation(d) {
                    this.invoke(c.PLAY_ANIMATION, d);
                }
                likeAnimation() {
                    this.invoke(c.LIKE_ANIMATION);
                }
                enableLiteAnimation() {
                    this.invoke(c.ENABLE_LITE_ANIMATION);
                }
                updateAudioFrequencies(d) {
                    this.invoke(c.AUDIO_ANALYZER_FREQUENCIES, d);
                }
                destroy() {
                    // for PulseSync: BEGIN remove the shared shader settings listener
                    if (!this.worker) return;
                    window.removeEventListener('pulse-sync-vibe-setting-change', this.onCustomShaderSetting);
                    // for PulseSync: END remove the shared shader settings listener
                    (this.onMessage && this.worker.removeEventListener('message', this.onMessage),
                        this.onError && this.worker.removeEventListener('error', this.onError),
                        this.worker.terminate());
                    // for PulseSync: BEGIN revoke the mod animation worker Blob URL on cleanup
                    if (this.worker.__pulseSyncObjectUrl) {
                        URL.revokeObjectURL(this.worker.__pulseSyncObjectUrl);
                        delete this.worker.__pulseSyncObjectUrl;
                    }
                    this.worker = null;
                    // for PulseSync: END revoke the mod animation worker Blob URL on cleanup
                }
                // for PulseSync: BEGIN accept FPS, resolution and animation variant in the worker controller
                constructor({
                    offscreenCanvas: d,
                    state: l,
                    isShaderV3Enabled: X,
                    collectionHue: G,
                    shaderOptions: Z,
                    onError: b,
                    onMessage: W,
                    fps,
                    resolution,
                    animationVariant,
                }) {
                    this.animationVariant = animationVariant === 'ncs' ? 'ncs' : 'vibe';
                    // for PulseSync: BEGIN synchronize the local shader over the existing worker channel
                    const getLegacyPerformanceSettings = (source) =>
                        animationVariant === undefined
                            ? {
                                  fps: (source && window.VIBE_ANIMATION_MAX_FPS?.()) || 25,
                                  resolution: (source && window.nativeSettings?.get?.(vibeSettingsPrefix + 'canvasResolution')) || 650,
                              }
                            : {};
                    let customShaderSource = getCustomShaderSource();
                    this.onCustomShaderSetting = (event) => {
                        const { key } = event.detail ?? {};
                        const source = getCustomShaderSource();
                        if (key === vibeSettingsPrefix + 'animationVariant' || key === vibeSettingsPrefix + 'customShaderSource') {
                            if (source === customShaderSource) return;
                            customShaderSource = source;
                            this.updateRuntimeSettings({ customShaderSource: source, ...getLegacyPerformanceSettings(source) });
                            if (source && window.VIBE_ANIMATION_DISABLE_RENDERING?.()) this.disable();
                        } else if (animationVariant === undefined && source) {
                            if (key === vibeSettingsPrefix + 'disableRendering' && X) {
                                this.enable();
                            } else if (key === vibeSettingsPrefix + 'maxFPS' || key === vibeSettingsPrefix + 'canvasResolution') {
                                this.updateRuntimeSettings(getLegacyPerformanceSettings(source));
                            }
                        }
                    };
                    // for PulseSync: END synchronize the local shader over the existing worker channel
                    // for PulseSync: BEGIN send mod FPS, resolution and variant in worker initialization
                    ((0, V._)(this, 'worker', void 0),
                        (0, V._)(this, 'onMessage', void 0),
                        (0, V._)(this, 'onError', void 0),
                        (this.worker = new m()));
                    try {
                        W && ((this.onMessage = W), this.worker.addEventListener('message', this.onMessage));
                        b && ((this.onError = b), this.worker.addEventListener('error', this.onError));
                        this.invoke(
                            c.INIT,
                            {
                                canvas: d,
                                state: l,
                                isShaderV3Enabled: X,
                                collectionHue: G,
                                shaderOptions: Z,
                                fps,
                                resolution,
                                animationVariant: this.animationVariant,
                                customShaderSource,
                                ...getLegacyPerformanceSettings(customShaderSource),
                            },
                            [d],
                        );
                        // for PulseSync: END send mod FPS, resolution and variant in worker initialization
                        // for PulseSync: BEGIN listen for local shader and performance changes after worker initialization
                        window.addEventListener('pulse-sync-vibe-setting-change', this.onCustomShaderSetting);
                        // for PulseSync: END listen for local shader and performance changes after worker initialization
                    } catch (error) {
                        this.destroy();
                        throw error;
                    }
                }
                // for PulseSync: END accept FPS, resolution and animation variant in the worker controller
            }
            let s = 25,
                R = 0.8,
                p = 0.46;
            class a {
                startMeasuring(d) {
                    let l,
                        X = [],
                        G = (Z) => {
                            if (void 0 === l) return ((l = Z), void (this.requestId = requestAnimationFrame(G)));
                            let b = Z - l;
                            if (((l = Z), X.length < 600)) return (X.push(b), void (this.requestId = requestAnimationFrame(G)));
                            (d(
                                1e3 /
                                    ((d) => {
                                        let l = Math.ceil(0.05 * d.length),
                                            X = d.sort((d, l) => d - l).slice(l, d.length - l);
                                        return X.reduce((d, l) => d + l, 0) / X.length;
                                    })(X),
                            ),
                                (X = []),
                                (this.requestId = requestAnimationFrame(G)));
                        };
                    this.requestId = requestAnimationFrame(G);
                }
                stopMeasuring() {
                    cancelAnimationFrame(this.requestId);
                }
                constructor() {
                    (0, V._)(this, 'requestId', 0);
                }
            }
            class y {
                // for PulseSync: BEGIN separate analysis frame scheduling from elapsed time
                start() {
                    if (this.isActive) return;
                    let lastRenderTime = performance.now();
                    const interval = 1e3 / this.fps;
                    const tolerance = Math.min(1, interval * 0.05);
                    let nextFrameTime = lastRenderTime + interval;
                    const tick = (now) => {
                        this.requestId = requestAnimationFrame(tick);
                        if (now < nextFrameTime - tolerance) return;
                        const delta = now - lastRenderTime;
                        lastRenderTime = now;
                        nextFrameTime += (Math.floor(Math.max(0, now - nextFrameTime) / interval) + 1) * interval;
                        this.render(delta);
                    };
                    ((this.isActive = !0), (this.requestId = requestAnimationFrame(tick)));
                }
                // for PulseSync: END separate analysis frame scheduling from elapsed time
                stop() {
                    this.isActive && ((this.isActive = !1), cancelAnimationFrame(this.requestId));
                }
                constructor(d, l) {
                    ((0, V._)(this, 'fps', void 0),
                        (0, V._)(this, 'render', void 0),
                        (0, V._)(this, 'isActive', !1),
                        (0, V._)(this, 'requestId', 0),
                        (this.fps = d),
                        (this.render = l));
                }
            }
        },
        98939: (d, l, X) => {
            X.d(l, { dZ: () => h, Nh: () => u, xW: () => s });
            var G = X(9519),
                Z = X(98331),
                b = X(95958),
                c = X(33580),
                V = X(16992),
                m = X(69629);
            function W(d, l, X) {
                let G = (function (d) {
                    try {
                        switch (typeof d) {
                            case 'string':
                            case 'number':
                            case 'boolean':
                                return d;
                            case 'object':
                                if (null === d) return;
                                if (Array.isArray(d))
                                    return d.flatMap((d) => {
                                        switch (typeof d) {
                                            case 'string':
                                            case 'number':
                                            case 'boolean':
                                                return [String(d)];
                                            case 'object':
                                                return [null === d ? 'null' : m(d)];
                                            default:
                                                return [];
                                        }
                                    });
                                return m(d);
                            default:
                                return;
                        }
                    } catch (d) {
                        return;
                    }
                })(X);
                void 0 !== G && (d[l] = G);
            }
            let s = [
                'request.headers.cookie',
                'request.headers.x-ya-service-ticket',
                'request.headers.x-ya-user-ticket',
                'request.headers.authorization',
                'request.headers.x-authorization',
                'request.headers.x-yandex-music-crowdtest-token',
                'request.headers.content-security-policy',
                'request.headers.x-ya-balancer-service-ticket',
                'request.headers.x-balancer-tvm-service-ticket',
                'response.headers.cookie',
                'response.headers.set-cookie',
                'response.headers.x-ya-service-ticket',
                'response.headers.x-ya-user-ticket',
                'response.headers.x-ya-balancer-service-ticket',
                'response.headers.x-balancer-tvm-service-ticket',
                'response.headers.x-authorization',
                'response.headers.content-security-policy',
            ];
            function R(d, l) {
                let X = {},
                    G = d instanceof Headers ? d.entries() : Object.entries((0, c.u4)(d) ? d : {}),
                    Z = 'request' === l ? b.VT : b.J9;
                for (let [d, l] of G) {
                    let G = d.toLowerCase(),
                        b = s.includes('request.headers.'.concat(G)) || s.includes('response.headers.'.concat(G)) ? 'SECRET' : l;
                    W(X, ''.concat(Z, '.').concat(G), b);
                }
                return X;
            }
            function p(d) {
                return (0, c.u4)(d) ? d : {};
            }
            function a(d) {
                return d instanceof URL ? d.href : 'string' == typeof d ? d : void 0;
            }
            function y(d) {
                return 'number' == typeof d.statusCode && 0 !== d.statusCode ? d.statusCode : 'number' == typeof d.status ? d.status : void 0;
            }
            class h {
                logError(d, l, X, G) {
                    var Z, b, c;
                    let V = p(X.cause),
                        m = p(V.request),
                        W = p(V.options);
                    this.log({
                        level: l,
                        status: d,
                        request: {
                            method: null != (Z = m.method) ? Z : W.method,
                            url: a(m.url) || a(m.requestUrl) || a(W.url),
                            headers: null != (b = m.headers) ? b : W.headers,
                            body: 'function' == typeof m.json ? void 0 : null != (c = m.json) ? c : W.json,
                        },
                        response: void 0 === V.response ? void 0 : p(V.response),
                        error: X,
                        retryCount: G,
                    });
                }
                log(d) {
                    var l, X;
                    let { level: G, status: c, request: m, error: s } = d,
                        h = a(m.url),
                        u = (function (d) {
                            try {
                                return d ? new URL(d) : void 0;
                            } catch (d) {
                                return;
                            }
                        })(h),
                        L = (function (d, l, X) {
                            let { request: G, response: Z, retryCount: c } = d,
                                V = {};
                            if (
                                (W(V, b.uU, G.method),
                                W(V, b.U_, l),
                                W(V, b.NU, (null == X ? void 0 : X.search) ? X.search.slice(1) : void 0),
                                W(V, 'http.request.body', G.body),
                                W(V, 'http.request.retries', c),
                                Object.assign(V, R(G.headers, 'request')),
                                Z)
                            ) {
                                let d = p(Z.timings);
                                (W(V, b.z9, y(Z)), W(V, b.n4, p(d.phases).total), Object.assign(V, R(Z.headers, 'response')));
                            }
                            return V;
                        })(d, h, u),
                        x = 'string' == typeof m.method && m.method ? m.method : 'unknown',
                        z = (0, Z.n)({
                            component: 'Resource',
                            status: c,
                            method: x,
                            host: null != (l = null == u ? void 0 : u.origin) ? l : 'unknown',
                            path: null != (X = null == u ? void 0 : u.pathname) ? X : 'unknown',
                        });
                    if (!s) return void this.logger[G](z, L);
                    let [M, F] = (0, V.$)(z, s),
                        C = { ...L, ...F };
                    (W(C, 'exception.data', s.data), this.logger[G](M, C));
                }
                constructor(d) {
                    ((0, G._)(this, 'logger', void 0),
                        (0, G._)(this, 'beforeRequestHook', (d) => {
                            this.log({ level: 'info', status: 'start', request: { method: d.method, url: d.url || d.requestUrl, headers: d.headers, body: d.json } });
                        }),
                        (0, G._)(this, 'beforeRetryHook', (d, l) => {
                            this.logError('retry', 'warn', d, l);
                        }),
                        (0, G._)(this, 'afterResponseHook', (d) => {
                            let l = p(d),
                                X = y(l);
                            if (void 0 !== X && X >= 200 && X <= 299) {
                                let X = p(l.request);
                                this.log({ level: 'info', status: 'end', request: { method: X.method, url: d.url, headers: X.headers, body: X.body }, response: l });
                            }
                            return d;
                        }),
                        (0, G._)(this, 'beforeErrorHook', (d) => (this.logError('fail', 'error', d), d)),
                        (this.logger = d));
                }
            }
            let u = (d) => 'object' == typeof d && null !== d && 'request' in d && null !== d.request;
        },
        99890: (d, l, X) => {
            X.d(l, { C8: () => b, UC: () => c, dM: () => V, uV: () => m });
            var G = X(89916),
                Z = X(98939);
            let b = (d) => {
                    if (void 0 === d || '' === d) return 'missing';
                    let l = Number(d);
                    return !Number.isFinite(l) || l < 0 ? 'invalid' : l < 86400 ? 'lt-1d' : l <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                c = (d) => (d.uid ? 'authorized' : 'no-uid'),
                V = (d) => {
                    if (!(d instanceof G.m5) || !(0, Z.Nh)(d.cause)) return 'unexpected';
                    let l = ((d) => {
                        if (!(0, Z.Nh)(d.cause)) return;
                        let l = d.cause.response;
                        if ('object' == typeof l && null !== l) {
                            if ('statusCode' in l && 'number' == typeof l.statusCode) return l.statusCode;
                            if ('status' in l && 'number' == typeof l.status) return l.status;
                        }
                    })(d);
                    return void 0 === l ? 'transport' : 401 === l ? '401' : l >= 400 && l < 500 ? '4xx' : l >= 500 && l < 600 ? '5xx' : 'unexpected';
                },
                m = (d) => {
                    try {
                        var l;
                        null == (l = window.musicDesktop) || l.authorization.reportDiagnostic(d);
                    } catch (d) {}
                };
        },
    },
]);

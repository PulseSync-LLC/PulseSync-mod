(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9110],
    {
        202: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => a });
            var r = i(39499),
                o = i(18755);
            let a = (e) => {
                let { format: t, onSuccess: i, onError: a } = e;
                return {
                    startClipboardWrite: (0, o.c)(() => {
                        let e = () => void 0,
                            o = () => void 0,
                            s = !1,
                            n = new Promise((t, i) => {
                                ((e = t), (o = i));
                            }),
                            l = (async (e) => {
                                try {
                                    (await window.navigator.clipboard.write([e]), null == i || i());
                                } catch (e) {
                                    s || null == a || a(e);
                                }
                            })(new ClipboardItem({ 'text/plain': (async () => new Blob([await n], { type: 'text/plain' }))() }));
                        return {
                            copy: (i) => (e(t(i)), l),
                            cancel: () => {
                                ((s = !0), o(new r.t('Clipboard write cancelled')));
                            },
                        };
                    }),
                };
            };
        },
        1401: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => c });
            var r = i(88800),
                o = i(19696),
                a = i(15077),
                s = i(42729),
                n = i(14307),
                l = i.n(n);
            let c = (e) => {
                let { vibe: t, closeToast: i } = e;
                return (0, r.jsx)(s.O, {
                    className: l().root,
                    closeToast: i,
                    entityVariant: a.c.VIBE,
                    customCover: (0, r.jsx)(o.t, { className: l().icon, variant: 'vibe', size: 'xxs' }),
                    collectionUrl: '/collection',
                    isLiked: t.isLiked,
                });
            };
        },
        2147: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => c });
            var r = i(88800),
                o = i(19388),
                a = i(18755),
                s = i(25555),
                n = i(72288),
                l = i(1401);
            let c = function (e) {
                let { showNotificationOnMobile: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    { user: i, paywall: c } = (0, n.g)(),
                    d = (0, s.I)({
                        action: async () => (await (null == e ? void 0 : e.toggleLike())) === o.f.OK,
                        notification: (0, r.jsx)(l.T, { vibe: { isLiked: !(null == e ? void 0 : e.isLiked) } }),
                        showNotificationOnMobile: t,
                    });
                return (0, a.c)(async () => {
                    if (e) {
                        if (i.isAuthorized && !i.hasPlus && !e.isLiked) return void c.openModal();
                        await d();
                    }
                });
            };
        },
        4609: (e) => {
            e.exports = {
                root: 'VibeAgentCard_root__NfyBA',
                root_withContextMenu: 'VibeAgentCard_root_withContextMenu__DqPEk',
                root_withVibeActions: 'VibeAgentCard_root_withVibeActions__RS3od',
                cover: 'VibeAgentCard_cover__cEIXN',
                controls: 'VibeAgentCard_controls__zIX5Z',
                controls_menuOpen: 'VibeAgentCard_controls_menuOpen__0Woi1',
                touchMenu: 'VibeAgentCard_touchMenu__BtT87',
                additionals_hide: 'VibeAgentCard_additionals_hide__DkEhr',
                control: 'VibeAgentCard_control__sc7Nx',
                playButton: 'VibeAgentCard_playButton__kwX21',
                likeButton: 'VibeAgentCard_likeButton__VZyfO',
                pinButton: 'VibeAgentCard_pinButton__KR74R',
            };
        },
        7665: (e) => {
            e.exports = { ndaLabel: 'ShareVibeMenuItem_ndaLabel__LZvFN' };
        },
        8273: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => l });
            var r = i(88800),
                o = i(65724),
                a = i(1952),
                s = i(34411),
                n = i.n(s);
            let l = (e) => {
                let { isActive: t, count: i = 2, className: s, width: l } = e;
                return (0, r.jsx)('div', {
                    className: (0, o.$)(n().root, s),
                    children: Array.from({ length: i }, (e, i) => (0, r.jsx)(a.W, { isActive: t, width: l, className: n().cover, radius: 'round' }, i)),
                });
            };
        },
        8655: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => r });
            var r = (function (e) {
                return ((e.Dark = 'dark'), (e.Light = 'light'), e);
            })({});
        },
        14307: (e) => {
            e.exports = { root: 'NotificationLike_root__DM13k', icon: 'NotificationLike_icon__MLzAr' };
        },
        14329: (e) => {
            e.exports = {
                root: 'NotificationPin_root__DBEub',
                view: 'NotificationPin_view__daGc_',
                image: 'NotificationPin_image__o5F7B',
                multivibeContainer: 'NotificationPin_multivibeContainer__ZbXhn',
                multivibeCover: 'NotificationPin_multivibeCover__n_5EZ',
                multivibeAvatar: 'NotificationPin_multivibeAvatar__4P5gm',
                multivibeControl: 'NotificationPin_multivibeControl__iOOyQ',
            };
        },
        16112: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => A });
            var r = i(88800),
                o = i(96706),
                a = i(53548),
                s = i(50987),
                n = i(88572),
                l = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                _ = i(65724),
                v = i(84961),
                g = i(17392),
                m = i(65840),
                h = i(74402),
                b = i(97956),
                x = i(90420),
                p = i(15077),
                f = i(33719),
                C = i(55211),
                w = i(14329),
                N = i.n(w);
            let y = (0, v.PA)((e) => {
                let { vibe: t, closeToast: i } = e,
                    { experiments: o } = (0, d.g)(),
                    a = o.checkExperiment(b.z.WebNextWaveAgentExperiment, 'on'),
                    s = t.type === x.q7,
                    n = (0, m.L)(() => {
                        var e;
                        return a && t.agent
                            ? (0, r.jsx)(C.n, {
                                  agent: t.agent,
                                  shouldShowControl: !1,
                                  className: (0, _.$)(N().view, { [N().multivibeContainer]: s }),
                                  coverClassName: (0, _.$)({ [N().multivibeCover]: s }),
                                  entityCoverClassName: (0, _.$)({ [N().multivibeAvatar]: s }),
                                  controlClassName: (0, _.$)({ [N().multivibeControl]: s }),
                              })
                            : (0, r.jsx)(h._, {
                                  className: N().image,
                                  src: t.backgroundImageUrl,
                                  size: 100,
                                  fit: 'cover',
                                  withAvatarReplace: !0,
                                  'aria-hidden': !0,
                                  style: { backgroundColor: null == (e = t.colors) ? void 0 : e.average },
                                  withLoadingIndicator: !1,
                                  'data-test-id': g.S7.BASE_NOTIFICATION_PIN_VIBE_COVER,
                              });
                    }),
                    l = a && t.agent ? void 0 : 'round';
                return (0, r.jsx)(f.k, {
                    closeToast: i,
                    entityVariant: p.c.VIBE,
                    entityTitle: t.title,
                    entityDescription: t.getDescription(),
                    isPinned: t.isPinned,
                    customCover: n,
                    radius: l,
                    className: N().root,
                });
            });
            var T = i(93512);
            let A = (e, t) => {
                let { user: i, pinsCollection: _ } = (0, d.g)(),
                    { notify: v } = (0, c.l)(),
                    { formatMessage: g } = (0, s.A)(),
                    [m, h] = (0, a.useState)(!1);
                return (0, a.useCallback)(async () => {
                    if (!e) return;
                    if (!i.isAuthorized) return void v((0, r.jsx)(u.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (m) return;
                    let a = { ...(0, o.HO)(e), title: null != t ? t : e.title, isPinned: !e.isPinned, getDescription: e.getDescription },
                        s = (0, o.HO)(_.get(e.pinId));
                    h(!0);
                    let c = await e.togglePin();
                    (h(!1),
                        s &&
                            s.type === n._.WAVE_ITEM &&
                            s.data.backgroundImageUrl &&
                            ((a.backgroundImageUrl = s.data.backgroundImageUrl), (a.colors = s.data.colors), (a.agent = s.data.agent)),
                        c &&
                            'object' == typeof c &&
                            'data' in c &&
                            (c.data.backgroundImageUrl && (a.backgroundImageUrl = c.data.backgroundImageUrl),
                            c.data.colors && (a.colors = { average: c.data.colors.average, waveText: c.data.colors.waveText }),
                            c.data.agent && (a.agent = (0, T.K)(c.data.agent))),
                        c
                            ? v((0, r.jsx)(y, { vibe: a }), { containerId: l.u.INFO })
                            : v((0, r.jsx)(u.h, { error: g({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [g, v, m, _, t, i.isAuthorized, e]);
            };
        },
        16740: (e) => {
            e.exports = {
                root: 'TabShimmer_root__NGwwm',
                root_withCovers: 'TabShimmer_root_withCovers__ZPmX0',
                covers: 'TabShimmer_covers__eLlh6',
                cover: 'TabShimmer_cover__uiC2w',
                lines: 'TabShimmer_lines__fbU4_',
                title: 'TabShimmer_title__qhG5i',
                tab: 'TabShimmer_tab__3vmPr',
                subtitle: 'TabShimmer_subtitle__JuLWD',
            };
        },
        21869: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => b });
            var r = i(88800),
                o = i(65724),
                a = i(84961),
                s = i(80822),
                n = i(84807),
                l = i(46640),
                c = i(18755),
                d = i(72288),
                u = i(97956),
                _ = i(93091),
                v = i(27817),
                g = i(16112),
                m = i(67453),
                h = i.n(m);
            let b = (0, a.PA)((e) => {
                let { vibe: t, onLikeClick: i, className: a, iconClassName: m } = e,
                    {
                        experiments: b,
                        user: x,
                        settings: { isMobile: p },
                    } = (0, d.g)(),
                    f = b.checkExperiment(u.z.WebNextWaveLikesAndShares, 'on'),
                    C = (0, n.D)(),
                    w = (0, l.D)(),
                    N = (0, g.A)(t),
                    y = (0, c.c)(() => {
                        (w({ actionType: t.isLiked ? s.ActionType.Unlike : s.ActionType.Like, userInteractionType: s.UserInteractionType.Tap }), i());
                    });
                return (0, r.jsxs)('div', {
                    ref: C,
                    children: [
                        !p && (0, r.jsx)(v.L, { className: a, iconClassName: m, onClick: N, isPinned: t.isPinned }),
                        f &&
                            (0, r.jsx)(_.T, {
                                className: (0, o.$)(a, { [h().root_liked]: t.isLiked }),
                                iconClassName: m,
                                onClick: y,
                                isLiked: t.isLiked,
                                disabled: !x.isAuthorized,
                            }),
                    ],
                });
            });
        },
        23192: (e, t, i) => {
            'use strict';
            i.d(t, { $Y: () => _, fR: () => a, mQ: () => u, vU: () => o });
            var r = i(8655);
            let o = 'withLumen',
                a = 'withoutLumen',
                s = '#63c9d9',
                n = '#106573',
                l = '#0097ba',
                c = '#0097ba00',
                d = '#b239f3',
                u = {
                    [r.S.Dark]: {
                        '--q2v-accent-color': s,
                        '--q2v-glow-color': s,
                        '--q2v-intro-glow-start-color': s,
                        '--q2v-intro-glow-end-color': s,
                        '--q2v-intro-stroke-start-color': s,
                        '--q2v-intro-stroke-middle-color': s,
                        '--q2v-intro-stroke-end-color': s,
                        '--q2v-haze-start-color': s,
                        '--q2v-haze-end-color': l,
                        '--q2v-suggestion-start-color': s,
                        '--q2v-suggestion-end-color': c,
                    },
                    [r.S.Light]: {
                        '--q2v-accent-color': n,
                        '--q2v-glow-color': n,
                        '--q2v-intro-glow-start-color': n,
                        '--q2v-intro-glow-end-color': n,
                        '--q2v-intro-stroke-start-color': n,
                        '--q2v-intro-stroke-middle-color': n,
                        '--q2v-intro-stroke-end-color': n,
                        '--q2v-haze-start-color': s,
                        '--q2v-haze-end-color': l,
                        '--q2v-suggestion-start-color': '#087f94',
                        '--q2v-suggestion-end-color': c,
                    },
                },
                _ = {
                    '--q2v-accent-color': d,
                    '--q2v-glow-color': d,
                    '--q2v-intro-glow-start-color': '#9100df',
                    '--q2v-intro-glow-end-color': '#b900b7',
                    '--q2v-intro-stroke-start-color': '#da95ff',
                    '--q2v-intro-stroke-middle-color': '#f44dbb',
                    '--q2v-intro-stroke-end-color': '#ff309f',
                    '--q2v-haze-start-color': d,
                    '--q2v-haze-end-color': d,
                    '--q2v-suggestion-start-color': d,
                    '--q2v-suggestion-end-color': 'transparent',
                };
        },
        25555: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var r = i(88800),
                o = i(53548),
                a = i(50987),
                s = i(18755),
                n = i(66943),
                l = i(29595),
                c = i(74965),
                d = i(72288);
            let u = (e) => {
                let { action: t, notification: i, showNotificationOnMobile: u = !1 } = e,
                    {
                        user: _,
                        settings: { isMobile: v },
                    } = (0, d.g)(),
                    { formatMessage: g } = (0, a.A)(),
                    { notify: m } = (0, c.l)(),
                    h = (0, o.useRef)(!1);
                return (0, s.c)(async () => {
                    if (!_.isAuthorized) return void m((0, r.jsx)(n.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (!h.current) {
                        h.current = !0;
                        try {
                            (await t())
                                ? (!v || u) && m(i, { containerId: l.u.INFO })
                                : m((0, r.jsx)(n.h, { error: g({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR });
                        } finally {
                            h.current = !1;
                        }
                    }
                });
            };
        },
        27344: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => d });
            var r = i(88800),
                o = i(65724),
                a = i(84961),
                s = i(74402),
                n = i(55750),
                l = i(72288);
            let c = { src: '/_next/static/media/q2v.08d8cb75.webp' },
                d = (0, a.PA)((e) => {
                    let { agentCoverUri: t, variant: i = 'cover', blurredClassName: a, className: d, ...u } = e,
                        { lumen: _ } = (0, l.g)(),
                        { uri: v, fallback: g } = (0, n.x)()[i],
                        m = {
                            src: _.isEnabled ? v : t,
                            fallbackSrc: _.isEnabled ? g : c.src,
                            withAvatarReplace: !0,
                            draggable: !1,
                            withFallback: !1,
                            withLoadingIndicator: !1,
                        };
                    return (0, r.jsxs)(r.Fragment, {
                        children: [a && (0, r.jsx)(s._, { ...m, fit: u.fit, className: (0, o.$)(d, a) }), (0, r.jsx)(s._, { ...m, ...u, className: d })],
                    });
                });
        },
        31510: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => r });
            let r = (e) => ({ uri: e.uri, color: e.color });
        },
        33786: (e) => {
            e.exports = { root: 'NdaLabel_root__WeDgT', root_small: 'NdaLabel_root_small__1vy_B', text: 'NdaLabel_text__sfQ_Y' };
        },
        34411: (e) => {
            e.exports = { root: 'TabCoversShimmers_root__0Uskz', cover: 'TabCoversShimmers_cover__HZu32' };
        },
        34970: (e) => {
            e.exports = { root: 'TextField_root__RO2Hk', root_textarea: 'TextField_root_textarea__N0PF_', root_outline: 'TextField_root_outline__8JfQF' };
        },
        35402: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => o });
            var r = i(63674);
            let o = i(6087).default.default(
                () =>
                    Promise.resolve()
                        .then(i.bind(i, 63674))
                        .then((e) => e.DotLottieWorkerReact),
                { ssr: !1 },
            );
            {
                let e = new i.U(i(72546)).href;
                (0, r.setWasmUrl)(new URL(e, window.location.href).href);
            }
        },
        36509: (e) => {
            e.exports = { root: 'Q2vCardView_root__yJM3K', image: 'Q2vCardView_image__GBloF' };
        },
        37383: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => n });
            var r = i(72288),
                o = i(8655),
                a = i(69704),
                s = i(23192);
            let n = () => {
                let { lumen: e } = (0, r.g)(),
                    { theme: t } = (0, a.W)();
                return e.isEnabled ? s.$Y : s.mQ[null != t ? t : o.S.Dark];
            };
        },
        43966: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => c });
            var r = i(88800),
                o = i(65724),
                a = i(74648),
                s = i(24767),
                n = i(33786),
                l = i.n(n);
            let c = (e) => {
                let { className: t, size: i = 'm' } = e;
                return (0, r.jsx)('span', {
                    className: (0, o.$)(l().root, { [l().root_small]: 's' === i }, t),
                    children: (0, r.jsx)(s.t, {
                        variant: 'span',
                        size: 's' === i ? 'xs' : 'm',
                        weight: 'bold',
                        className: l().text,
                        children: (0, r.jsx)(a.A, { id: 'multivibe.nda' }),
                    }),
                });
            };
        },
        45347: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => w });
            var r = i(88800),
                o = i(65724),
                a = i(84961),
                s = i(53548),
                n = i(17392),
                l = i(99074),
                c = i(18755),
                d = i(65840),
                u = i(25005),
                _ = i(74402),
                v = i(1952),
                g = i(69704),
                m = i(35402),
                h = i(33580);
            let b = (e, t, i) => {
                let r = (r) => {
                    let o = (r + e / 30) % 12,
                        a = t * Math.min(i, 1 - i);
                    return i - a * Math.max(-1, Math.min(o - 3, 9 - o, 1));
                };
                return [r(0), r(8), r(4)];
            };
            var x = i(8655);
            let p = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
                return Math.min(i, Math.max(t, e)) / 100;
            };
            var f = i(68817),
                C = i.n(f);
            let w = (0, a.PA)((e) => {
                let { agent: t, isPlaying: i, className: a } = e,
                    [f, w] = (0, s.useState)(null),
                    { state: N, toggleTrue: y } = (0, u.e)(!1),
                    { state: T, toggleTrue: A, toggleFalse: k } = (0, u.e)(!1),
                    { theme: j } = (0, g.W)(),
                    V = (0, s.useRef)(null),
                    E = t.entityType === l.h.ARTIST,
                    I = t.entityType === l.h.ALBUM || t.entityType === l.h.TRACK || t.entityType === l.h.PLAYLIST,
                    L = t.cover.color,
                    S = t.cover.uri,
                    z = (0, c.c)(async () => {
                        if (N) {
                            if (!L) return void A();
                            if (j) {
                                k();
                                let {
                                        color: e,
                                        glow1: i,
                                        glow2: r,
                                    } = ((e) => {
                                        let { averageColor: t, theme: i, custom: r } = e,
                                            { h: o, s: a, l: s } = (0, h.g8)(t);
                                        if (r) {
                                            if (i === x.S.Dark) {
                                                let e = p(a + 5, 50, 100);
                                                return { color: b(o, e, p(s - 40, 12, 25)), glow1: b(o, e, p(s - 5, 45, 60)), glow2: b(o, e, p(s + 35, 80, 90)) };
                                            }
                                            let e = p(a - 2, 50, 100);
                                            return { color: b(o, e, p(s + 43, 80, 95)), glow1: b(o, e, p(s + 5, 45, 75)), glow2: b(o, e, p(s, 35, 55)) };
                                        }
                                        return { color: b(o, (a > 25 ? Math.min(a + 25, 60) : a) / 100, (s > 20 ? Math.min(s + 15, 60) : s) / 100) };
                                    })({ averageColor: L, theme: j, custom: !t.entityType }),
                                    o = JSON.stringify({
                                        rules: [
                                            { id: 'color', type: 'Color', value: e },
                                            { id: 'glow_1', type: 'Color', value: i },
                                            { id: 'glow_2', type: 'Color', value: r },
                                        ],
                                    });
                                (await (null == f ? void 0 : f.setThemeData(o)), A());
                            }
                        }
                    }),
                    R = (0, c.c)(() => {
                        (y(), z());
                    });
                ((0, s.useEffect)(() => {
                    i ? null == f || f.play() : null == f || f.pause();
                }, [f, i]),
                    (0, s.useEffect)(() => {
                        z();
                    }, [L, z, j, N]),
                    (0, s.useEffect)(() => {
                        if (f)
                            return (
                                f.setUseFrameInterpolation(!1),
                                f.setRenderConfig({ devicePixelRatio: 0.1 }),
                                f.addEventListener('load', R),
                                () => {
                                    f.removeEventListener('load', R);
                                }
                            );
                    }, [f, R]));
                let P = !N || !T,
                    O = (0, d.L)(() => {
                        if (!V.current) return;
                        let e = E ? 0.029 : 0.036;
                        return { '--blur-size': ''.concat(V.current.clientWidth * e, 'px') };
                    });
                return (0, r.jsxs)('div', {
                    ref: V,
                    className: (0, o.$)(C().root, a, { [C().root_loading]: P }),
                    style: O,
                    'data-test-id': P ? n.OA.vibe.VIBE_AGENT_LOADING_CARD : void 0,
                    children: [
                        (0, r.jsxs)('div', {
                            className: (0, o.$)(C().cover, { [C().cover_round]: E, [C().cover_square]: I, [C().cover_loading]: P }),
                            children: [
                                t.entityType &&
                                    S &&
                                    (0, r.jsx)(_._, { src: S, size: 200, fit: 'cover', withAvatarReplace: !0, className: C().image, withLoadingIndicator: !1 }),
                                (0, r.jsx)(m.j, { src: t.animationUri, loop: !0, dotLottieRefCallback: w, className: C().animation }),
                            ],
                        }),
                        (0, r.jsx)(v.W, { className: (0, o.$)(C().shimmer, { [C().shimmer_loading]: P }), isActive: !0, radius: E ? 'round' : 'm' }),
                    ],
                });
            });
        },
        51105: (e) => {
            e.exports = { message: 'ShareVibeSuccessNotification_message__edF4z', icon: 'ShareVibeSuccessNotification_icon__zjcuv' };
        },
        51231: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => a });
            var r = i(40753),
                o = i(31510);
            let a = (e) => {
                let t = (0, o.e)(e);
                return (0, r.wg)(t);
            };
        },
        55211: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => d });
            var r = i(88800),
                o = i(65724),
                a = i(99074),
                s = i(65840),
                n = i(39267),
                l = i(85925),
                c = i.n(l);
            let d = (e) => {
                let {
                        agent: t,
                        isPlaying: i,
                        isCurrent: l,
                        onPlayButtonClick: d,
                        shouldShowControl: u = !0,
                        playButtonIconSize: _,
                        alt: v,
                        className: g,
                        coverClassName: m,
                        entityCoverClassName: h,
                        controlClassName: b,
                        fallbackIconSize: x,
                    } = e,
                    p = (0, s.L)(() => {
                        if (t.entityType) return t.entityType === a.h.ARTIST ? 'round' : 'xs';
                    });
                return (0, r.jsx)(n.q, {
                    isAvailable: !0,
                    coverUri: t.cover.uri,
                    className: (0, o.$)(c().root, c()['root_radius_'.concat(p)], { [c().root_withShadow]: !!t.entityType }, g),
                    radius: p,
                    onPlayButtonClick: d,
                    isPlaying: i,
                    isCurrent: l,
                    alt: v,
                    withLoadingIndicator: !1,
                    shouldShowControl: u,
                    playButtonIconSize: _,
                    fallbackIconSize: x,
                    coverClassName: m,
                    entityCoverClassName: h,
                    controlClassName: b,
                });
            };
        },
        55750: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => l });
            var r = i(72288),
                o = i(8655),
                a = i(69704);
            let s = { src: '/_next/static/media/lumen-face.061816fc.webp' },
                n = { src: '/_next/static/media/lumen.1a45b1d2.webp' },
                l = () => {
                    var e, t, i;
                    let { lumen: l } = (0, r.g)(),
                        { theme: c } = (0, a.W)(),
                        d = null == (e = l.themes) ? void 0 : e[null != c ? c : o.S.Dark],
                        u = l.hasCompletedInitialLoad ? n.src : void 0,
                        _ = null == d ? void 0 : d.cover.uri;
                    return {
                        cover: { uri: _, fallback: u },
                        fullCover: { uri: (null == d || null == (t = d.fullCover) ? void 0 : t.uri) || _, fallback: u },
                        faceCover: { uri: null == d || null == (i = d.faceCover) ? void 0 : i.uri, fallback: l.hasCompletedInitialLoad ? s.src : void 0 },
                        solidColor: null == d ? void 0 : d.solidColor,
                    };
                };
        },
        57448: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => a });
            var r = i(4086),
                o = i(41928);
            let a = () => {
                let e = (0, o.N)(),
                    t = e.get(r.$I),
                    i = e.get(r.EN),
                    a = e.get(r.N1),
                    s = e.get(r._1),
                    n = e.get(r.V3),
                    l = e.get(r.Lb),
                    c = e.get(r.wK),
                    d = e.get(r.tz),
                    u = e.get(r.$8),
                    _ = e.get(r.Oo),
                    v = e.get(r.X4),
                    g = e.get(r.O9),
                    m = e.get(r.E),
                    h = e.get(r.wH),
                    b = e.get(r.ok),
                    x = e.get(r.X8),
                    p = e.get(r.yq),
                    f = e.get(r.NN),
                    C = e.get(r.qN),
                    w = e.get(r.ro),
                    N = e.get(r.nM),
                    y = e.get(r.Ut),
                    T = e.get(r.K1),
                    A = e.get(r.eu),
                    k = e.get(r.SD),
                    j = e.get(r.aE),
                    V = e.get(r.ki),
                    E = e.get(r.c9),
                    I = e.get(r.en),
                    L = e.get(r.jQ),
                    S = e.get(r.cZ),
                    z = e.get(r.Zl),
                    R = e.get(r.CN),
                    P = e.get(r.P1),
                    O = e.get(r.zj),
                    M = e.get(r.re),
                    q = e.get(r.JM),
                    B = e.get(r.Lk),
                    U = e.get(r.$$),
                    D = e.get(r.sv),
                    $ = e.get(r.gd),
                    F = e.get(r.Ez),
                    W = e.get(r.u2),
                    X = e.get(r.TD),
                    K = e.get(r.dh),
                    H = e.get(r.LC),
                    Y = e.get(r.PL),
                    Z = e.get(r.DT);
                return {
                    accountResource: t,
                    afterTrackResource: i,
                    disclaimersResource: a,
                    usersResource: s,
                    landingResource: n,
                    landing3Resource: l,
                    landingBlocksResource: c,
                    albumResource: d,
                    libraryResource: u,
                    tracksResource: _,
                    topResource: v,
                    artistsResource: g,
                    slidesResource: m,
                    redAlertResource: h,
                    rotorResource: b,
                    waveResource: x,
                    searchResource: p,
                    searchPlaylistResource: f,
                    playlistResource: C,
                    playlistsResource: w,
                    pinResource: N,
                    metatagsResource: y,
                    tagResource: T,
                    feedResource: A,
                    wizard3Resource: k,
                    pinsResource: j,
                    musicHistoryResource: V,
                    dynamicPagesResource: E,
                    chartResource: I,
                    clipsResource: L,
                    lyricViewsResource: S,
                    nonMusicResource: z,
                    donationResource: R,
                    loaderResource: P,
                    lumenResource: O,
                    prefixlessResource: M,
                    streamsResource: q,
                    filtersResource: B,
                    ugcResource: U,
                    collectionResource: D,
                    adsResource: $,
                    personalResource: F,
                    familyResource: W,
                    childrenLandingResource: X,
                    promoResource: K,
                    telemetryResource: H,
                    labelsResource: Y,
                    concertsResource: Z,
                    wordsResource: e.get(r.dA),
                    wheelResource: e.get(r.$Y),
                };
            };
        },
        58014: (e) => {
            e.exports = {
                root: 'Tab_root__LUukY',
                image: 'Tab_image__Hen3_',
                tab_size_s: 'Tab_tab_size_s__zXitP',
                tab_size_m: 'Tab_tab_size_m__c7tVg',
                tab_size_l: 'Tab_tab_size_l__goM4A',
                tab_withCovers: 'Tab_tab_withCovers__dJzMH',
                tab_withMissingCovers: 'Tab_tab_withMissingCovers__RzwR0',
                covers: 'Tab_covers__cvYeI',
                description: 'Tab_description__p1fTO',
                title: 'Tab_title__hAYZk',
                subtitle: 'Tab_subtitle__fLp9S',
                shimmerTitle: 'Tab_shimmerTitle__eQFFI',
                shimmerSubtitle: 'Tab_shimmerSubtitle__0Yf3E',
            };
        },
        59378: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => c });
            var r = i(88800),
                o = i(65724),
                a = i(84961),
                s = i(53548),
                n = i(34970),
                l = i.n(n);
            let c = (0, a.PA)((e) => {
                let {
                        className: t,
                        text: i = '',
                        maxTextLength: a,
                        minTextLength: n,
                        variant: c = 'input',
                        shouldFinishOnKeyPress: d = !1,
                        placeholder: u,
                        onChangeFinish: _,
                        withOutline: v = !1,
                        readOnly: g = !1,
                        'aria-label': m,
                        'data-test-id': h,
                    } = e,
                    [b, x] = (0, s.useState)(i),
                    p = (0, s.useRef)(!1),
                    f = (0, s.useRef)(null),
                    C = (0, s.useCallback)((e) => {
                        x(e.target.value);
                    }, []),
                    w = (0, s.useCallback)(
                        (e) => {
                            if (d && ['Enter', 'Escape'].includes(e.key)) {
                                var t;
                                ('Escape' === e.key && (p.current = !0), null == (t = e.currentTarget) || t.blur());
                            }
                        },
                        [d],
                    ),
                    N = (0, s.useCallback)(() => {
                        let e = b.trim();
                        p.current || (n && e.length < n) ? ((p.current = !1), null == _ || _(i)) : null == _ || _(e);
                    }, [b, p, n, _, i]);
                ((0, s.useEffect)(() => {
                    f.current && ((f.current.selectionStart = f.current.value.length), (f.current.selectionEnd = f.current.value.length));
                }, []),
                    (0, s.useLayoutEffect)(() => {
                        let e = f.current;
                        if (e) {
                            e.style.height = '0px';
                            let t = e.scrollHeight;
                            e.style.height = ''.concat(t, 'px');
                        }
                    }, [f, b]));
                let y = (0, s.useMemo)(() => ('textarea' === c ? (e) => (0, r.jsx)('textarea', { ref: f, rows: 6, ...e }) : (e) => (0, r.jsx)('input', { ...e })), [c]);
                return (0, r.jsx)(y, {
                    className: (0, o.$)(l().root, t, { [l().root_textarea]: 'textarea' === c, [l().root_outline]: v }),
                    type: 'text',
                    value: b,
                    readOnly: g,
                    maxLength: a,
                    onBlur: N,
                    onChange: C,
                    onKeyDown: w,
                    placeholder: u,
                    'aria-label': m,
                    autoFocus: !0,
                    'data-test-id': h,
                });
            });
        },
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => n });
            var r = i(4086),
                o = i(41928),
                a = i(44084);
            let s = new WeakMap(),
                n = () =>
                    ((e) => {
                        if (e instanceof a.r) return e;
                        let t = s.get(e);
                        if (t) return t;
                        let i = {
                            log: (t, i) => e.info(t, i),
                            trace: (t, i) => e.trace(t, i),
                            debug: (t, i) => e.debug(t, i),
                            info: (t, i) => e.info(t, i),
                            warn: (t, i) => e.warn(t, i),
                            error: (t, i) => e.error(t, i),
                            fatal: (t, i) => e.fatal(t, i),
                            child: (t) => e.child(t),
                        };
                        return (s.set(e, i), i);
                    })((0, o.N)().get(r.Zf));
        },
        67453: (e) => {
            e.exports = { root_liked: 'VibeContextMenuContent_root_liked__chhN6' };
        },
        68817: (e) => {
            e.exports = {
                root: 'VibeCardView_root__bt_Xt',
                root_loading: 'VibeCardView_root_loading__J8fOe',
                cover: 'VibeCardView_cover__fBDH_',
                cover_round: 'VibeCardView_cover_round__LPs63',
                cover_square: 'VibeCardView_cover_square__C45qF',
                cover_loading: 'VibeCardView_cover_loading__kpdrp',
                shimmer: 'VibeCardView_shimmer__Rp6yh',
                shimmer_loading: 'VibeCardView_shimmer_loading__74dZm',
                animation: 'VibeCardView_animation__x3VEI',
                image: 'VibeCardView_image__5fXOh',
            };
        },
        69413: (e) => {
            e.exports = {
                root: 'VibeAgentContextMenu_root__yaXWX',
                menu: 'VibeAgentContextMenu_menu____sN1',
                menuItem: 'VibeAgentContextMenu_menuItem__FB1F1',
                touchAnchor: 'VibeAgentContextMenu_touchAnchor__uuOj9',
                touchTrigger: 'VibeAgentContextMenu_touchTrigger__e8jWW',
            };
        },
        69704: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => o, W: () => a });
            var r = i(53548);
            let o = (0, r.createContext)({ theme: null, setTheme: () => {} }),
                a = () => (0, r.useContext)(o);
        },
        70134: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => z });
            var r = i(88800),
                o = i(84961),
                a = i(74648),
                s = i(17392),
                n = i(19696),
                l = i(42551),
                c = i(72288),
                d = i(43966),
                u = i(53548),
                _ = i(50987),
                v = i(33580),
                g = i(80822),
                m = i(46640),
                h = i(39499),
                b = i(18755),
                x = i(4086),
                p = i(41928),
                f = i(65523),
                C = i(29595),
                w = i(74965),
                N = i(57448),
                y = i(72131),
                T = i(202),
                A = i(66943),
                k = i(24767),
                j = i(59304),
                V = i(51105),
                E = i.n(V);
            let I = (e) => {
                let { closeToast: t } = e;
                return (0, r.jsx)(j.$, {
                    closeToast: t,
                    cover: (0, r.jsx)(n.t, { className: E().icon, size: 'xs', variant: 'chain' }),
                    coverRadius: 's',
                    message: (0, r.jsx)(k.t, {
                        className: E().message,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        children: (0, r.jsx)(a.A, { id: 'shared-vibe.link-successfully-copied', values: { b: (e) => (0, r.jsx)('b', { children: e }) } }),
                    }),
                });
            };
            var L = i(7665),
                S = i.n(L);
            let z = (0, o.PA)((e) => {
                let { vibe: t, className: i, iconClassName: o } = e,
                    { sharedVibe: k } = (0, c.g)(),
                    { shareVibe: j } = ((e) => {
                        let { vibe: t } = e,
                            { user: i, paywall: o, slam: a } = (0, c.g)(),
                            { waveResource: s } = (0, N.f)(),
                            { notify: n } = (0, w.l)(),
                            { formatMessage: l } = (0, _.A)(),
                            d = (0, f.U)(),
                            k = (0, p.N)().get(x.V4),
                            j = (0, y._)(k.webHost),
                            V = (0, u.useRef)(!1),
                            E = (0, m.D)(),
                            L = (0, b.c)((e) => {
                                (e && d.error(new h.t('Failed to share a vibe', { cause: e })),
                                    n((0, r.jsx)(A.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: C.u.ERROR }));
                            }),
                            { startClipboardWrite: S } = (0, T.$)({
                                format: (e) => (0, v.no)('/myvibe/:shareId', { params: { shareId: e }, options: { host: 'https://'.concat(j) } }).href,
                                onSuccess: () => {
                                    n((0, r.jsx)(I, {}), { containerId: C.u.INFO });
                                },
                                onError: L,
                            });
                        return {
                            shareVibe: (0, b.c)(async () => {
                                let e;
                                if (!V.current) {
                                    if (!i.isAuthorized)
                                        return void n((0, r.jsx)(A.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: C.u.ERROR });
                                    if (!i.hasPlus) return void o.openModal();
                                    if (a.networkStatus.isOffline || a.isOfflineModeEnabled) return void L();
                                    ((V.current = !0), E({ actionType: g.ActionType.Share, userInteractionType: g.UserInteractionType.Tap }));
                                    try {
                                        e = S();
                                        let { shareId: i } = await s.createShare({ seeds: [...t.seeds] });
                                        await e.copy(i);
                                    } catch (t) {
                                        (null == e || e.cancel(), L(t));
                                    } finally {
                                        V.current = !1;
                                    }
                                }
                            }),
                        };
                    })({ vibe: t });
                return t.isShareEnabled
                    ? (0, r.jsxs)(l.Dr, {
                          className: i,
                          icon: (0, r.jsx)(n.t, { className: o, variant: 'share', size: 'xxs' }),
                          onClick: j,
                          'data-test-id': s.S7.CONTEXT_MENU_SHARE_BUTTON,
                          children: [(0, r.jsx)(a.A, { id: 'interface-actions.share' }), k.isNdaLabelEnabled && (0, r.jsx)(d.g, { className: S().ndaLabel, size: 's' })],
                      })
                    : null;
            });
        },
        72130: (e) => {
            e.exports = { root: 'TabCarousel_root__8DoRy' };
        },
        76099: (e, t, i) => {
            'use strict';
            i.d(t, { wI: () => p, zr: () => b, nR: () => x });
            var r = i(88800),
                o = i(65724),
                a = i(53548),
                s = i(17392),
                n = i(85491),
                l = i(1952),
                c = i(8273),
                d = i(16740),
                u = i.n(d);
            let _ = (e) => {
                    let { isActive: t } = e;
                    return (0, r.jsxs)('div', {
                        className: (0, o.$)(u().root, u().root_withCovers),
                        children: [
                            (0, r.jsx)(c.E, { width: 36 }),
                            (0, r.jsxs)('div', {
                                className: u().lines,
                                children: [
                                    (0, r.jsx)(l.W, { isActive: t, width: 98, className: u().title }),
                                    (0, r.jsx)(l.W, { isActive: t, width: 85, className: u().subtitle }),
                                ],
                            }),
                        ],
                    });
                },
                v = (e) => {
                    let { isActive: t, className: i } = e;
                    return (0, r.jsx)('div', { className: (0, o.$)(u().root, i), children: (0, r.jsx)(l.W, { isActive: t, width: 78, className: u().tab }) });
                };
            var g = i(72130),
                m = i.n(g);
            let h = (e) => {
                    let { isShimmerVisible: t, value: i, shimmer: a, children: s, onTabChange: l, className: c, elementId: d, forwardRef: u, ..._ } = e;
                    return t && a ? a : (0, r.jsx)(n.tU, { className: (0, o.$)(m().root, c), value: i, elementId: d, onTabChange: l, ref: u, ..._, children: s });
                },
                b = (e) => {
                    let { isActive: t, className: i, shimmerClassName: a, count: s = 2 } = e;
                    return (0, r.jsx)('div', {
                        className: (0, o.$)(m().root, i),
                        children: Array.from({ length: s }, (e, i) => (0, r.jsx)(v, { isActive: t, className: a }, i)),
                    });
                },
                x = (e) => {
                    let { className: t, isActive: i, count: a = 2 } = e;
                    return (0, r.jsx)('div', { className: (0, o.$)(m().root, t), children: Array.from({ length: a }, (e, t) => (0, r.jsx)(_, { isActive: i }, t)) });
                },
                p = (0, a.forwardRef)((e, t) => {
                    let { ...i } = e;
                    return (0, r.jsx)(h, { forwardRef: t, ...i, 'data-test-id': s.S7.TAB_CAROUSEL });
                });
        },
        84200: (e, t, i) => {
            'use strict';
            i.d(t, { y: () => H });
            var r = i(88800),
                o = i(65724),
                a = i(84961),
                s = i(53548),
                n = i(80822),
                l = i(21646),
                c = i(84807),
                d = i(52104),
                u = i(31266),
                _ = i(94394),
                v = i(17392),
                g = i(18755),
                m = i(72346),
                h = i(65840),
                b = i(71142),
                x = i(24767),
                p = i(16112),
                f = i(55750),
                C = i(72288),
                w = i(27344),
                N = i(37383),
                y = i(36509),
                T = i.n(y);
            let A = (0, a.PA)((e) => {
                let { agentCoverUri: t } = e,
                    { lumen: i } = (0, C.g)(),
                    { solidColor: o } = (0, f.x)(),
                    a = (0, N.s)(),
                    n = i.isEnabled;
                return (
                    (0, s.useEffect)(() => {
                        n && i.isNeededToLoad && i.getData();
                    }, [n, i]),
                    (0, r.jsx)('div', {
                        className: T().root,
                        style: { '--glow-color': o || a['--q2v-glow-color'] },
                        children: (0, r.jsx)(w.N, { agentCoverUri: t, className: T().image, fit: 'contain', 'data-test-id': v.OA.vibe.Q2V_CARD_IMAGE }),
                    })
                );
            });
            var k = i(2147),
                j = i(45347),
                V = i(64284),
                E = i(47964),
                I = i(97956),
                L = i(90420),
                S = i(52726),
                z = i(49738),
                R = i(56862),
                P = i(16704),
                O = i(64546),
                M = i(50987),
                q = i(19696),
                B = i(42551),
                U = i(21869),
                D = i(70134),
                $ = i(69413),
                F = i.n($);
            let W = (0, a.PA)((e) => {
                let { vibe: t, open: i, onOpenChange: o } = e,
                    {
                        settings: { isMobile: a },
                    } = (0, C.g)(),
                    { formatMessage: s } = (0, M.A)(),
                    n = (0, k.K)(t, { showNotificationOnMobile: !0 }),
                    l = (0, g.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    c = s({ id: 'interface-actions.context-menu' });
                return (0, r.jsxs)(B.W1, {
                    className: a ? F().touchTrigger : F().root,
                    wrapperClassName: a ? F().touchAnchor : void 0,
                    menuClassName: F().menu,
                    isMobile: !1,
                    open: i,
                    onOpenChange: o,
                    onClick: l,
                    icon: a ? null : (0, r.jsx)(q.t, { size: 'xxs', variant: 'more' }),
                    size: 's',
                    offsetOptions: a ? 4 : 10,
                    shiftPadding: 8,
                    transition: a ? { duration: 0 } : void 0,
                    disabled: a,
                    'aria-hidden': a || void 0,
                    tabIndex: a ? -1 : void 0,
                    ariaLabel: c,
                    submenuProps: { 'aria-label': c, 'aria-labelledby': void 0 },
                    containerDataTestId: v.OA.vibe.VIBE_AGENT_CONTEXT_MENU,
                    'data-test-id': v.OA.vibe.VIBE_AGENT_CONTEXT_MENU_BUTTON,
                    children: [
                        (0, r.jsx)(O.WithOffline, { fallback: (0, r.jsx)(U.S, { vibe: t, className: F().menuItem, onLikeClick: n }) }),
                        (0, r.jsx)(D.u, { vibe: t, className: F().menuItem }),
                    ],
                });
            });
            var X = i(4609),
                K = i.n(X);
            let H = (0, a.PA)((e) => {
                let {
                        vibe: t,
                        shouldShowPlayButton: i = !0,
                        shouldShowAdditionals: a = !0,
                        shouldShowDescription: f = !0,
                        additionalsLinesCount: w = 3,
                        className: N,
                    } = e,
                    { screen: y, block: T } = (0, l.j)(),
                    M = null == y ? void 0 : y.pageIdForFrom,
                    q = null == T ? void 0 : T.blockIdForFrom,
                    B = (0, c.D)(),
                    {
                        freeAccess: U,
                        experiments: D,
                        user: $,
                        settings: { isMobile: F },
                    } = (0, C.g)(),
                    X = D.checkExperiment(I.z.WebNextWaveLikesAndShares, 'on') && t.isLikeEnabled && t.stationType !== L.q7,
                    H = X && $.isAuthorized,
                    [Y, Z] = (0, s.useState)(!1),
                    G = H && Y,
                    Q = (0, g.c)(() => Z(!0)),
                    { ref: J } = (0, m.H)({ ref: B, disabled: !H || !F, onLongPress: Q }),
                    [ee, et] = (0, s.useState)(!1),
                    ei = (0, p.A)(t),
                    er = (0, k.K)(t, { showNotificationOnMobile: !0 }),
                    eo = (0, g.c)((e) => e.stopPropagation()),
                    { isPlaying: ea, togglePlay: es } = (0, E.B)({ seeds: t.seeds, pageIdForFrom: M, blockIdForFrom: q }),
                    en = (0, d.g)(),
                    el = (0, s.useCallback)(() => {
                        !U.isVibeStartRestricted && (es(), ea || en());
                    }, [U.isVibeStartRestricted, es, ea, en]),
                    ec = (0, s.useCallback)(
                        () =>
                            (0, r.jsx)(
                                P.D,
                                {
                                    className: (0, o.$)(K().playButton, K().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                    onClick: el,
                                    isPlaying: ea,
                                },
                                t.getKey('PlayButton'),
                            ),
                        [t, el, ea],
                    ),
                    ed = (0, h.L)(() =>
                        (0, r.jsx)(
                            S.S,
                            {
                                isEnabled: U.isVibeStartRestricted,
                                isOpened: ee,
                                onOpenChange: et,
                                placement: 'top',
                                textVariant: 'vibe',
                                vibeTextVariant: t.stationType,
                                renderChildren: ec,
                            },
                            t.getKey('BuyPlusPopover'),
                        ),
                    ),
                    eu = (0, h.L)(() =>
                        (0, r.jsx)(R.O, { onClick: ei, isPinned: t.isPinned, className: (0, o.$)(K().pinButton, K().control), withRipple: !1 }, t.getKey('PinButton')),
                    ),
                    e_ = (0, h.L)(() => {
                        if (X)
                            return (0, r.jsx)(O.WithOffline, {
                                fallback: (0, r.jsx)(z.c, {
                                    className: (0, o.$)(K().likeButton, K().control),
                                    isLiked: t.isLiked,
                                    onClick: er,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !$.isAuthorized,
                                }),
                            });
                    }),
                    ev = (0, h.L)(() => {
                        if (H)
                            return (0, r.jsx)(u.F, {
                                blockId: V.U.VIBE_CONTEXT_MENU,
                                blockType: V.U.VIBE_CONTEXT_MENU,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, r.jsx)(_.B, {
                                    objectType: n.DomainObjectType.Wave,
                                    objectId: t.seedsId,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, r.jsx)(W, { vibe: t, open: G, onOpenChange: Z }),
                                }),
                            });
                    }),
                    eg = (0, h.L)(() => {
                        if (F && H)
                            return (0, r.jsx)('div', {
                                className: K().touchMenu,
                                onClick: eo,
                                onPointerDown: eo,
                                onTouchStart: eo,
                                onTouchMove: eo,
                                onWheel: eo,
                                children: ev,
                            });
                    }),
                    em = (0, h.L)(() => {
                        if (t.isQ2V) {
                            var e;
                            return (0, r.jsx)(A, { agentCoverUri: null == (e = t.agent) ? void 0 : e.cover.uri });
                        }
                        return t.agent ? (0, r.jsx)(j.s, { agent: t.agent, isPlaying: ea }) : null;
                    }),
                    eh = (0, h.L)(() =>
                        (0, r.jsxs)(r.Fragment, {
                            children: [
                                (0, r.jsxs)('div', {
                                    className: K().cover,
                                    onClick: el,
                                    children: [
                                        em,
                                        (0, r.jsx)(b.h, {
                                            isVisible: ee || G,
                                            className: (0, o.$)(K().controls, { [K().controls_menuOpen]: G }),
                                            playControl: i ? ed : void 0,
                                            pinControl: eu,
                                            likeControl: e_,
                                            menuControl: F ? void 0 : ev,
                                        }),
                                    ],
                                }),
                                eg,
                            ],
                        }),
                    );
                return (0, r.jsx)(b.M, {
                    ref: J,
                    className: (0, o.$)(K().root, N, { [K().root_withVibeActions]: X, [K().root_withContextMenu]: H }),
                    contentLinesCount: w,
                    view: eh,
                    textPosition: 'center',
                    wrapperClassName: (0, o.$)({ [K().additionals_hide]: !a }),
                    title: (0, r.jsx)(x.t, { variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: t.title }, t.getKey('Title')),
                    description:
                        f &&
                        (0, r.jsx)(x.t, { variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 1, children: t.description }, t.getKey('Description')),
                    'data-test-id': v.OA.vibe.VIBE_AGENT_CARD,
                });
            });
        },
        85925: (e) => {
            e.exports = {
                root: 'VibeSmallView_root__6IYFM',
                root_radius_xs: 'VibeSmallView_root_radius_xs__hrEG3',
                root_radius_round: 'VibeSmallView_root_radius_round__t4uAR',
                root_withShadow: 'VibeSmallView_root_withShadow__HU7NP',
            };
        },
        87366: (e, t, i) => {
            'use strict';
            i.d(t, { o: () => m });
            var r = i(88800),
                o = i(65724),
                a = i(53548),
                s = i(17392),
                n = i(1952),
                l = i(85491),
                c = i(97674),
                d = i(24767),
                u = i(81877),
                _ = i(8273),
                v = i(58014),
                g = i.n(v);
            let m = (e) => {
                let {
                        className: t,
                        value: i,
                        title: v,
                        subtitle: m,
                        covers: h,
                        titleClassName: b,
                        withCovers: x,
                        withHeading: p,
                        withSubtitle: f,
                        isShimmerVisible: C,
                        ...w
                    } = e,
                    N = (0, a.useMemo)(
                        () =>
                            p
                                ? (0, r.jsx)(c.t, { className: (0, o.$)(g().title, b), variant: 'div', size: 'xs', weight: 'bold', lineClamp: 1, children: v })
                                : (0, r.jsx)(d.t, {
                                      className: (0, o.$)(g().title, b),
                                      variant: 'div',
                                      type: 'controls',
                                      size: 'm',
                                      weight: 'bold',
                                      lineClamp: 1,
                                      children: v,
                                  }),
                        [v, b, p],
                    ),
                    y = (0, a.useMemo)(
                        () =>
                            x && !h && C
                                ? (0, r.jsx)(_.E, { width: 36, count: 1 })
                                : h
                                  ? (0, r.jsx)('span', {
                                        className: g().covers,
                                        children: h.map((e, t) => (0, r.jsx)(u.B, { className: g().image, src: e, fit: 'cover', size: 50, withAvatarReplace: !0 }, t)),
                                    })
                                  : null,
                        [h, C, x],
                    ),
                    T = (0, a.useMemo)(
                        () =>
                            f && !m && C
                                ? (0, r.jsx)(n.W, { isActive: !0, width: 84, className: g().shimmerSubtitle })
                                : m
                                  ? (0, r.jsx)(d.t, { className: g().subtitle, variant: 'div', type: 'controls', size: 's', weight: 'medium', lineClamp: 1, children: m })
                                  : null,
                        [C, m, f],
                    );
                return (0, r.jsxs)(l.oz, {
                    value: i,
                    className: (0, o.$)(
                        g().root,
                        { [g().tab_size_s]: !f && x, [g().tab_size_m]: !f && !x, [g().tab_withCovers]: x, [g().tab_withMissingCovers]: x && !h },
                        t,
                    ),
                    'data-test-id': s.S7.TAB,
                    ...w,
                    children: [y, (0, r.jsxs)('span', { className: g().description, children: [N, T] })],
                });
            };
        },
        93512: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => o });
            var r = i(51231);
            let o = (e) => {
                var t;
                if (e) return { animationUri: e.animationUri, cover: (0, r.p)(e.cover), entityType: null == (t = e.entity) ? void 0 : t.type };
            };
        },
    },
]);

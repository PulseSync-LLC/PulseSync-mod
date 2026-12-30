(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7006],
    {
        761: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => l });
            var a = i(53548),
                s = i(18755),
                r = i(88542),
                n = i(88793);
            let l = () => {
                let [e, t] = (0, r.d)(),
                    [i, l] = (0, a.useState)(0),
                    o = (0, s.c)(() => {
                        var t;
                        l(null != (t = null == e ? void 0 : e.offsetWidth) ? t : 0);
                    });
                return ((0, n.s)(o, e), { ref: t, width: i });
            };
        },
        5915: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => x });
            var a = i(88800),
                s = i(53548),
                r = i(50987),
                n = i(40700),
                l = i(73123),
                o = i(18755),
                u = i(43622),
                d = i(29595),
                c = i(74965),
                _ = i(9630),
                p = i(72288),
                m = i(66943),
                E = i(99698),
                h = i(42174);
            let x = function () {
                var e, t;
                let { withSuccessNotification: i = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    { sonataState: x } = (0, p.g)(),
                    g = (0, h.K)(x.entityMeta, { withSuccessNotification: i }),
                    b = (0, E.m)(x.entityMeta),
                    {
                        isGenerativeLiked: v,
                        isGenerativeDisliked: y,
                        onGenerativeLikeClick: N,
                        onGenerativeDislikeClick: C,
                    } = (() => {
                        let {
                                sonataState: { entityMeta: e },
                                user: t,
                                fullscreenPlayer: i,
                            } = (0, p.g)(),
                            E = (0, _.e)(),
                            { notify: h } = (0, c.l)(),
                            { formatMessage: x } = (0, r.A)(),
                            [g, b] = (0, s.useState)(!1),
                            { state: v, handleDebouncedToggle: y, reset: N } = (0, u.F)({ delay: 1e4, throttleTimeout: 0 }),
                            { state: C, handleDebouncedToggle: A, reset: S } = (0, u.F)({ delay: 1e4, throttleTimeout: 0 }),
                            T = (0, o.c)(() => {
                                (N(), S());
                            });
                        (0, s.useEffect)(() => {
                            (null == e ? void 0 : e.id) && T();
                        }, [null == e ? void 0 : e.id, T]);
                        let f = (0, o.c)(async (s) => {
                            if (g || !e || !E) return;
                            if (!t.isAuthorized) {
                                let e = i.isOpened ? d.u.FULLSCREEN_ERROR : d.u.ERROR;
                                h((0, a.jsx)(m.h, { error: x({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: e });
                                return;
                            }
                            let r = E.getState(),
                                o = E.playbackController.getPlayback();
                            if (r && o && (0, n.S)(r.currentContext.value)) {
                                b(!0);
                                try {
                                    switch (s) {
                                        case l.Q.TimestampLike:
                                            (S(), y());
                                            break;
                                        case l.Q.TimestampDislike:
                                            (N(), A());
                                    }
                                    let t = r.currentContext.value.restartsCount;
                                    (r.queueState.entityList.value.find((t) => {
                                        var i, a;
                                        let { entity: s } = t;
                                        return (null == (a = s.data) || null == (i = a.meta) ? void 0 : i.id) === e.id;
                                    }) && (await r.currentContext.value.sendFeedback(s, o)),
                                        r.currentContext.value.restartsCount > t && T());
                                } catch (t) {
                                    T();
                                    let e = i.isOpened ? d.u.FULLSCREEN_ERROR : d.u.ERROR;
                                    h((0, a.jsx)(m.h, { error: x({ id: 'error-messages.error-during-action' }) }), { containerId: e });
                                } finally {
                                    b(!1);
                                }
                            }
                        });
                        return {
                            isGenerativeLiked: v,
                            isGenerativeDisliked: C,
                            onGenerativeLikeClick: (0, o.c)(() => f(l.Q.TimestampLike)),
                            onGenerativeDislikeClick: (0, o.c)(() => f(l.Q.TimestampDislike)),
                        };
                    })();
                return x.isGenerativeContext
                    ? { isLiked: v, isDisliked: y, handleLike: N, handleDislike: C }
                    : {
                          isLiked: null == (e = x.entityMeta) ? void 0 : e.isLiked,
                          isDisliked: null == (t = x.entityMeta) ? void 0 : t.isDisliked,
                          handleLike: g,
                          handleDislike: b,
                      };
            };
        },
        7023: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => s });
            var a = i(28692);
            let s = (e, t, i) =>
                t(
                    e === a.pM.NONE || i
                        ? { id: 'player-actions.repeat' }
                        : e === a.pM.ONE
                          ? { id: 'player-actions.repeat-one' }
                          : { id: 'player-actions.repeat-context' },
                );
        },
        7748: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => s, g: () => r });
            var a = i(53548);
            let s = (0, a.createContext)(null);
            function r() {
                return (0, a.useContext)(s);
            }
        },
        8641: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => c });
            var a = i(53548),
                s = i(18755),
                r = i(91467),
                n = i(4086),
                l = i(41928),
                o = i(9630),
                u = i(72288),
                d = i(15253);
            let c = () => {
                let e = (0, l.N)().get(n.oo),
                    t = (0, o.e)(),
                    { advert: i } = (0, u.g)(),
                    c = (0, r.r)(),
                    _ = (0, s.c)(async (e) => {
                        let { volume: a, playbackId: s } = e;
                        (await (null == t ? void 0 : t.setExponentVolume(a, s)), i.isAdvertShown && (null == c || c.audioAdvertPlayback.setExponentVolume(a)));
                    });
                return (0, a.useCallback)(
                    async (t, i, a) => {
                        if (0 !== i) (e.set(d.c.YmPlayerPrevVolume, i, { expires: 365 }), await _({ sonataState: t, volume: 0, playbackId: a }));
                        else {
                            var s;
                            let i = null != (s = e.get(d.c.YmPlayerPrevVolume)) ? s : 1;
                            (e.remove(d.c.YmPlayerPrevVolume), await _({ sonataState: t, volume: i, playbackId: a }));
                        }
                    },
                    [e, _],
                );
            };
        },
        8812: (e) => {
            e.exports = {
                root: 'QualitySettings_root__bsEFH',
                root_withEqualizer: 'QualitySettings_root_withEqualizer__KF0Ng',
                root_withNewQuality: 'QualitySettings_root_withNewQuality__wP_x5',
                list: 'QualitySettings_list__ggzI6',
                equalizer: 'QualitySettings_equalizer__bt11k',
                headerWithCloseButton: 'QualitySettings_headerWithCloseButton__VHskw',
                itemWrapper: 'QualitySettings_itemWrapper__3KKwt',
                item: 'QualitySettings_item__2SGU_',
                item_option: 'QualitySettings_item_option__KuE4e',
                item_type: 'QualitySettings_item_type___96WF',
                expandedItem: 'QualitySettings_expandedItem__kCxQb',
                itemSubTitle: 'QualitySettings_itemSubTitle__rNJL_',
                menuContent: 'QualitySettings_menuContent__SzqoC',
                button_active: 'QualitySettings_button_active__Nivv_',
            };
        },
        10769: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => c });
            var a = i(88800),
                s = i(65724),
                r = i(33580),
                n = i(12737),
                l = i(24767),
                o = i(97674),
                u = i(53533),
                d = i.n(u);
            let c = (e) => {
                let { title: t, children: i, restrictionsClassName: u, ...c } = e;
                return (0, a.jsxs)('section', {
                    className: d().root,
                    ...(0, r.OZ)(c),
                    children: [
                        t &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(l.t, { variant: 'span', type: 'text', size: 'm', weight: 'medium', 'aria-hidden': !0, children: t }),
                                    (0, a.jsx)(n.t, { children: (0, a.jsx)(o.t, { variant: 'h4', children: t }) }),
                                ],
                            }),
                        (0, a.jsx)('div', { className: (0, s.$)(d().restrictions, u), children: i }),
                    ],
                });
            };
        },
        11438: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => E });
            var a = i(58390),
                s = i(11719),
                r = i(51096),
                n = i(89331),
                l = i(51506),
                o = i(54683),
                u = i(23192),
                d = i(4370),
                c = i(72288),
                _ = i(8655),
                p = i(69704),
                m = i(90420);
            let E = () => {
                var e, t;
                let i = (0, a.usePathname)(),
                    { lumen: E, main: h, sonataState: x, user: g, vibe: b, wheel: v } = (0, c.g)(),
                    { theme: y } = (0, p.W)();
                if (!((i === d.Z.main.href || i === d.Z.video.href) && h.isNewWaveTabEnabled) || (b.isShuffleVibe && x.isVibeContext)) return (0, l.OH)();
                if (v.isCurrentBackToMyWaveQ2V) {
                    let e = E.isEnabled
                        ? (null == (t = E.themes) ? void 0 : t.dark.solidColor) || u.$Y['--q2v-accent-color']
                        : u.mQ[null != y ? y : _.S.Dark]['--q2v-accent-color'];
                    return (0, l.OH)(e);
                }
                let N = v.currentBackToMyWaveColor;
                if (N) return (0, l.OH)(N);
                let C = x.isVibeContext && x.contextId === m.M1 && !!x.entityMeta && (x.isPlaying || x.isPaused),
                    A = g.collectionHue;
                if (
                    i === d.Z.main.href &&
                    C &&
                    'number' == typeof A &&
                    Number.isFinite(A) &&
                    v.items.some((e) => e.type === s.D.BACK_TO_MY_WAVE && e.style !== r.y.CONTROL_ACCENT && !e.data)
                ) {
                    let e = (0, n.cN)((0, o.aq)(A));
                    if (e) return (0, l.ks)(e.name);
                }
                return (0, l.OH)(null == (e = x.entityMeta) ? void 0 : e.averageColor);
            };
        },
        12670: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => a });
            let a = {
                PlayerAuthorization: 'player-authorization',
                PlayerSubscription: 'player-subscription',
                FullscreenUnauthorized: 'fullscreen-unauthorized',
                FullscreenSubscription: 'fullscreen-subscription',
            };
        },
        16462: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => T });
            var a = i(88800),
                s = i(84961),
                r = i(50987),
                n = i(17392),
                l = i(10769),
                o = i(72288),
                u = i(65724),
                d = i(53548),
                c = i(70471),
                _ = i(31006),
                p = i(74402),
                m = i(24767),
                E = i(86535),
                h = i(98427),
                x = i(47964);
            let g = (e) => {
                var t, i, a;
                let { seed: s, title: n, isStation: l } = e,
                    { vibe: u } = (0, o.g)(),
                    { applySetting: c } = (0, x.B)({
                        seeds: null != (a = null == (t = u.meta) ? void 0 : t.seeds) ? a : [],
                        pageIdForFrom: h.b.HOME,
                        blockIdForFrom: E.h.RUP_MAIN_RADIO,
                    }),
                    { formatMessage: _ } = (0, r.A)(),
                    p = !!(null == (i = u.meta) ? void 0 : i.seeds.includes(s)),
                    m = u.applyingSetting === s,
                    g = (0, d.useMemo)(
                        () => (p ? ''.concat(_({ id: 'vibe-actions.remove' }), ' ').concat(n) : ''.concat(_({ id: 'vibe-actions.apply' }), ' ').concat(n)),
                        [p, n, _],
                    );
                return {
                    isApplying: m,
                    isSelected: p,
                    ariaLabel: g,
                    ariaPressed: p,
                    onClickHandler: (0, d.useCallback)(async () => {
                        (u.setApplyingSetting(s), await c(s, l), u.setApplyingSetting());
                    }, [c, l, s, u]),
                };
            };
            var b = i(95049),
                v = i.n(b);
            let y = (0, s.PA)((e) => {
                let { item: t } = e,
                    { vibe: i } = (0, o.g)(),
                    s = (0, d.useRef)(null),
                    { isApplying: r, isSelected: l, ariaPressed: E, onClickHandler: h } = g({ seed: t.seed, title: t.title, isStation: !0 }),
                    x = (0, d.useCallback)(
                        (e) => {
                            i.isApplying || (s.current && (0, c.P)(e, v().ripple, s.current), h());
                        },
                        [h, i.isApplying],
                    );
                return (0, a.jsxs)(_.t, {
                    radius: 'xxxl',
                    className: (0, u.$)(v().button, v().textButton, { [v().button_selected]: l, [v().button_applying]: r, [v().specialButton]: t.specialContext }),
                    onClick: x,
                    'aria-disabled': i.isApplying,
                    'aria-pressed': E,
                    withRipple: !1,
                    'data-test-id': n.Kq.vibeSettings.VIBE_SETTINGS_CONTEXT_BUTTON,
                    children: [
                        t.specialContext && (0, a.jsx)(p._, { className: v().specialImage, src: t.specialContextImage, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                        (0, a.jsx)(m.t, { variant: 'span', type: 'controls', size: 'm', weight: 'medium', className: v().title, children: t.title }),
                        (0, a.jsx)('div', { className: v().rippleContainer, ref: s }),
                    ],
                });
            });
            var N = i(80693);
            let C = (0, s.PA)((e) => {
                let { type: t, restrictionValue: i } = e,
                    { vibe: s } = (0, o.g)(),
                    r = (0, d.useRef)(null),
                    { isApplying: l, isSelected: E, ariaPressed: h, onClickHandler: x } = g({ seed: i.seed, title: i.title }),
                    b = (0, d.useCallback)(
                        (e) => {
                            s.isApplying || (r.current && (0, c.P)(e, v().ripple, r.current), x());
                        },
                        [x, s.isApplying],
                    ),
                    y = (0, d.useMemo)(
                        () => (0, a.jsx)(m.t, { variant: 'span', type: 'controls', size: 'm', weight: 'medium', className: v().title, children: i.title }),
                        [i.title],
                    );
                switch (t) {
                    case N.s.DIVERSITY:
                        return (0, a.jsxs)(_.t, {
                            className: (0, u.$)(v().button, v().diversityButton, { [v().button_selected]: E, [v().button_applying]: l }),
                            radius: 'xl',
                            'aria-disabled': s.isApplying,
                            'aria-pressed': h,
                            onClick: b,
                            withRipple: !1,
                            'data-test-id': n.Kq.vibeSettings.VIBE_SETTINGS_DIVERSITY_BUTTON,
                            children: [
                                (0, a.jsx)(p._, {
                                    'aria-hidden': !0,
                                    src: i.imageUrl,
                                    fit: 'contain',
                                    width: 40,
                                    height: 40,
                                    withAvatarReplace: !0,
                                    className: v().diversityButtonImage,
                                }),
                                y,
                                (0, a.jsx)('div', { className: v().rippleContainer, ref: r }),
                            ],
                        });
                    case N.s.MOOD_ENERGY:
                        return (0, a.jsxs)('div', {
                            className: v().moodEnergy,
                            'data-test-id': n.Kq.vibeSettings.VIBE_SETTINGS_MOOD_ENERGY_BUTTON,
                            children: [
                                (0, a.jsx)(_.t, {
                                    variant: 'text',
                                    className: (0, u.$)(v().button, v().moodEnergyButton, { [v().button_selected]: E, [v().button_applying]: l }),
                                    radius: 'round',
                                    onClick: b,
                                    withRipple: !1,
                                    'aria-disabled': s.isApplying,
                                    'aria-pressed': h,
                                    'aria-label': i.title,
                                    children: (0, a.jsx)(p._, {
                                        src: i.imageUrl,
                                        fit: 'contain',
                                        width: 52,
                                        height: 52,
                                        'aria-hidden': !0,
                                        withAvatarReplace: !0,
                                        className: v().moodEnergyButtonImage,
                                    }),
                                }),
                                (0, a.jsx)('span', { 'aria-hidden': !0, children: y }),
                            ],
                        });
                    case N.s.LANGUAGE:
                        return (0, a.jsxs)(_.t, {
                            radius: 'xxxl',
                            className: (0, u.$)(v().button, v().textButton, { [v().button_selected]: E, [v().button_applying]: l }),
                            onClick: b,
                            withRipple: !1,
                            'aria-disabled': s.isApplying,
                            'aria-pressed': h,
                            'data-test-id': n.Kq.vibeSettings.VIBE_SETTINGS_LANGUAGE_BUTTON,
                            children: [y, (0, a.jsx)('div', { className: v().rippleContainer, ref: r })],
                        });
                    default:
                        return null;
                }
            });
            var A = i(35073),
                S = i.n(A);
            let T = (0, s.PA)(() => {
                let { vibeSettings: e } = (0, o.g)(),
                    { formatMessage: t } = (0, r.A)();
                return (
                    e.isNeededToLoad && e.getData(),
                    (0, a.jsxs)('div', {
                        className: S().root,
                        children: [
                            e.contextItems.length > 0 &&
                                (0, a.jsx)(l.m, {
                                    title: t({ id: 'interface-actions.my-vibe-context-settings' }),
                                    restrictionsClassName: S().contextItems,
                                    'data-test-id': n.Kq.vibeSettings.VIBE_SETTINGS_CONTEXT_BLOCK,
                                    children: e.contextItems.map((e) =>
                                        (0, a.jsx)(y, { item: e, 'data-test-id': n.Kq.vibeSettings.VIBE_SETTINGS_CONTEXT_BUTTON }, e.seed),
                                    ),
                                }),
                            e.diversity &&
                                (0, a.jsx)(l.m, {
                                    title: e.diversity.title,
                                    restrictionsClassName: S().diversity,
                                    'data-test-id': n.Kq.vibeSettings.VIBE_SETTINGS_DIVERSITY_BLOCK,
                                    children: e.diversity.values.map((t) => {
                                        var i;
                                        return (0, a.jsx)(C, { type: null == (i = e.diversity) ? void 0 : i.type, restrictionValue: t }, t.value);
                                    }),
                                }),
                            e.moodEnergy &&
                                (0, a.jsx)(l.m, {
                                    title: e.moodEnergy.title,
                                    restrictionsClassName: S().moodEnergy,
                                    'data-test-id': n.Kq.vibeSettings.VIBE_SETTINGS_MOOD_ENERGY_BLOCK,
                                    children: e.moodEnergy.values.map((t) => {
                                        var i;
                                        return (0, a.jsx)(C, { type: null == (i = e.moodEnergy) ? void 0 : i.type, restrictionValue: t }, t.value);
                                    }),
                                }),
                            e.language &&
                                (0, a.jsx)(l.m, {
                                    title: e.language.title,
                                    restrictionsClassName: S().contextItems,
                                    'data-test-id': n.Kq.vibeSettings.VIBE_SETTINGS_LANGUAGE_BLOCK,
                                    children: e.language.values.map((t) => {
                                        var i;
                                        return (0, a.jsx)(C, { type: null == (i = e.language) ? void 0 : i.type, restrictionValue: t }, t.value);
                                    }),
                                }),
                        ],
                    })
                );
            });
        },
        16473: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { e: () => a }),
                (function (e) {
                    ((e.HIGH_QUALITY = 'high_quality'), (e.BALANCED = 'balanced'), (e.EFFICIENT = 'efficient'), (e.PREVIEW = 'preview'));
                })(a || (a = {})));
        },
        17071: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => a });
            var a = (function (e) {
                return (
                    (e.MAIN = 'MAIN'),
                    (e.TRAILER = 'TRAILER'),
                    (e.VIDEO_PLAYER = 'VIDEO_PLAYER'),
                    (e.IMAGE_SLIDER = 'IMAGE_SLIDER'),
                    (e.PROMO_LANDING = 'PROMO_LANDING'),
                    e
                );
            })({});
        },
        18052: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => n, i: () => r });
            var a = i(53548),
                s = i(39499);
            let r = (0, a.createContext)(null),
                n = () => {
                    let e = (0, a.useContext)(r);
                    if (!e) throw new s.t('Equalizer cannot be null, please add a context provider', { code: 'E_CONTEXT_EQUALIZER_NULL' });
                    return e;
                };
        },
        19376: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => o });
            var a = i(53548),
                s = i(27277),
                r = i(37173),
                n = i(9630),
                l = i(72288);
            let o = () => {
                let { freePlayerAccess: e } = (0, l.g)(),
                    t = (0, n.e)();
                (0, a.useEffect)(() => {
                    let i =
                        null == t
                            ? void 0
                            : t.state.playerState.event.onChange((t) => {
                                  t === s.Iu.PLAYING && e.showRestrictionModal(r.W.Playing);
                              });
                    return () => {
                        null == i || i();
                    };
                }, [t, e]);
            };
        },
        22383: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => P });
            var a = i(88800),
                s = i(84256),
                r = i(65724),
                n = i(84961),
                l = i(53548),
                o = i(74648);
            i(30282);
            var u = i(33580),
                d = i(17392),
                c = i(4182),
                _ = i(18755),
                p = i(11668),
                m = i(24767),
                E = i(4086),
                h = i(41928),
                x = i(51611),
                g = i(4370),
                b = i(78940),
                v = i(72288),
                y = i(92537),
                N = i(66470),
                C = i(61435),
                A = i(69704),
                S = i(97956),
                T = i(93887),
                f = i(15253),
                O = i(91292),
                I = (function (e) {
                    return (
                        (e.SETTINGS = 'settings'),
                        (e.REPORT_BUG = 'music-report-bug'),
                        (e.LOGOUT = 'logout'),
                        (e.LOGOUT_MASTER = 'logout-master'),
                        (e.ACCOUNT_ACTION = 'account-action'),
                        (e.USER_ITEM = 'user-item'),
                        e
                    );
                })({}),
                R = i(19696),
                z = i(42551),
                L = i(47436),
                q = i(95062),
                j = i.n(q);
            let M = (0, n.PA)(() => {
                let { user: e } = (0, v.g)(),
                    t = (0, b.Z)(g.Z.settings.href);
                return (0, a.jsx)(z.W1, {
                    placement: 'top',
                    offsetOptions: 10,
                    variant: 'text',
                    withRipple: !1,
                    className: j().button,
                    label: (0, a.jsx)(L.n, { className: j().button, hasPlus: e.hasPlus }),
                    children: (0, a.jsx)(z.Dr, {
                        icon: (0, a.jsx)(R.t, { variant: 'settings', size: 'xxs' }),
                        onClick: t,
                        children: (0, a.jsx)(o.A, { id: 'page.settings' }),
                    }),
                });
            });
            var k = i(33738),
                U = i.n(k);
            let B = (e) => (window.addEventListener('butterfly/mount', e), () => window.removeEventListener('butterfly/mount', e)),
                P = (0, n.PA)((e) => {
                    let { className: t, variant: i = 'desktop', withMeta: n, metaClassName: R, usernameClassName: z, userIdClassName: L } = e,
                        { user: q, location: j, settings: k, slam: P, forcedLogin: w, experiments: D } = (0, v.g)(),
                        G =
                            (0, l.useSyncExternalStore)(
                                B,
                                () => {
                                    var e;
                                    return !!(null == (e = window.Ya) ? void 0 : e.Bug);
                                },
                                () => !1,
                            ) && D.checkExperiment(S.z.WebNextShowReportBug, 'on'),
                        { theme: V, setTheme: Q } = (0, A.W)(),
                        F = (0, h.N)(),
                        K = F.get(E.oo),
                        H = F.get(E.U2),
                        Y = F.get(E.QG),
                        { getThemeFromStorage: W, setThemeToStorage: $ } = (0, C.Q)(K),
                        [Z, X] = (0, l.useState)(() => {
                            var e;
                            return null != (e = W()) ? e : y.W;
                        }),
                        J = Y.passportOrigin,
                        ee = (0, l.useRef)(null),
                        [et, ei] = (0, l.useState)(0),
                        ea = (0, b.Z)(g.Z.settings.href),
                        { language: es, setLanguage: er, availableLanguages: en } = (0, x.h)(),
                        el = (0, u.Gr)({ entrypoint: 'web_desktop' }),
                        eo = (0, l.useMemo)(() => {
                            switch (k.platform) {
                                case T.O.WINDOWS:
                                    return 'windows_music';
                                case T.O.MACOS:
                                    return 'mac_music';
                                case T.O.LINUX:
                                    return 'linux_music';
                                default:
                                    return '';
                            }
                        }, [k.platform]),
                        eu = (0, _.c)((e) => {
                            (X(e), e === y.W ? Q((0, N.V)()) : Q(e), $(e));
                        }),
                        ed = (0, l.useCallback)(
                            (e) => {
                                er(e);
                            },
                            [er],
                        ),
                        ec = (0, l.useCallback)(
                            (e, t, i) => {
                                if ((e === I.SETTINGS && (null == i || i.onClose(), ea()), G && e === I.REPORT_BUG)) {
                                    var a, s;
                                    (null == i || i.onClose(), null == (s = window.Ya) || null == (a = s.Bug) || a.open('forms'));
                                }
                                (e === I.LOGOUT_MASTER && w.suppress(),
                                    (e === I.LOGOUT || e === I.ACCOUNT_ACTION || e === I.USER_ITEM || e === I.LOGOUT_MASTER) &&
                                        (K.remove(f.c.YmUid), H.remove(f.c.ServiceWorkerCacheEnabled)));
                            },
                            [w, H, ea, G, K],
                        ),
                        e_ = (0, l.useCallback)(() => {
                            var e;
                            ei(document.documentElement.clientHeight - ((null == (e = ee.current) ? void 0 : e.getBoundingClientRect().top) || 0));
                        }, [ei]),
                        ep = (0, l.useMemo)(() => ({ '--user-top-distance': ''.concat(et, 'px') }), [et]),
                        em = (0, l.useMemo)(() => {
                            if (P.networkStatus.isOffline || P.isOfflineModeEnabled) return (0, a.jsx)(M, {});
                            let e = void 0 !== q.puid ? String(q.puid) : '';
                            return (0, a.jsx)(s.User, {
                                className: (0, r.$)(U().userId, L),
                                platform: 'desktop' === i ? 'desktop' : 'touch',
                                userData: { plus: q.hasPlus, avatarId: q.account.data.avatarId },
                                onLocaleChange: ed,
                                project: 'music',
                                queryParams: {
                                    uid: e,
                                    'music.locales': en.join(),
                                    l10n: es,
                                    'music.showBugReport': G ? '1' : '0',
                                    'music.showSettings': q.isAuthorized ? '1' : '0',
                                    'music.chatContext': el,
                                    'music.chatUtmSource': eo,
                                    target: '_blank',
                                    origin: J,
                                },
                                env: 'prod',
                                avatarSize: 'desktop' === i ? 34 : 26,
                                dialogClassName: (0, r.$)(U().dialog, U()['dialog_'.concat(i)]),
                                retpath: j.href,
                                onMenuItemClick: ec,
                                ...((e) => (e === c.r.KG ? { host: 'music.yandex.kg' } : { tld: e }))(j.tld),
                                preload: !0,
                                onOpen: e_,
                                theme: Z,
                                colorScheme: null != V ? V : void 0,
                                onThemeChange: eu,
                            });
                        }, [
                            en,
                            el,
                            eo,
                            e_,
                            ed,
                            eu,
                            es,
                            j.href,
                            j.tld,
                            ec,
                            G,
                            P.isOfflineModeEnabled,
                            P.networkStatus.isOffline,
                            V,
                            q.account.data.avatarId,
                            q.hasPlus,
                            q.isAuthorized,
                            q.puid,
                            L,
                            J,
                            i,
                            Z,
                        ]);
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(U().root, t),
                        ref: ee,
                        style: ep,
                        'data-test-id': d.OA.user.USER_PROFILE,
                        children: [
                            (0, a.jsx)('div', { className: U().avatarContainer, 'data-test-id': d.OA.user.USER_PROFILE_AVATAR_CONTAINER, children: em }),
                            n &&
                                (0, a.jsxs)('div', {
                                    className: (0, r.$)(U().meta, R),
                                    'data-test-id': d.OA.user.USER_PROFILE_META,
                                    children: [
                                        (0, a.jsx)(m.t, {
                                            variant: 'div',
                                            type: 'controls',
                                            size: 'm',
                                            weight: 'medium',
                                            className: (0, r.$)(U().userName, z),
                                            lineClamp: 1,
                                            'data-test-id': d.OA.user.USER_PROFILE_USERNAME,
                                            children: q.account.data.publicName || q.account.data.login,
                                        }),
                                        q.hasPlus &&
                                            (0, a.jsx)(O.N, {
                                                href: 'https://plus.yandex.'.concat(j.tld, '/'),
                                                target: '_blank',
                                                className: U().plusLink,
                                                'data-test-id': d.OA.user.USER_PROFILE_PLUS_LINK,
                                                children: (0, a.jsx)(p.y, {
                                                    'data-test-id': d.OA.user.USER_PROFILE_PLUS_BADGE,
                                                    children: (0, a.jsx)(o.A, { id: 'sidebar.plus-badge' }),
                                                }),
                                            }),
                                    ],
                                }),
                        ],
                    });
                });
        },
        23985: (e, t, i) => {
            'use strict';
            i.d(t, { $l: () => r, AQ: () => s, Dc: () => a });
            let a = 'player-region',
                s = 'https://avatars.mds.yandex.net/get-music-misc/29541/img.698c9ec84f02b819695579e7/orig',
                r = {
                    minFontSize: 14,
                    maxFontSize: 20,
                    lineHeight: 1,
                    maxLines: 3,
                    styleVariants: [
                        { fontSize: 20, lineHeight: 1 },
                        { fontSize: 16, lineHeight: 1 },
                        { fontSize: 15, lineHeight: 16 / 15 },
                        { fontSize: 14, lineHeight: 16 / 14 },
                    ],
                };
        },
        24437: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => B });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(74648),
                u = i(80822),
                d = i(59773),
                c = i(17392),
                _ = i(16473),
                p = i(18755),
                m = i(31006),
                E = i(19696),
                h = i(85873),
                x = i(12737),
                g = i(97674),
                b = i(18052),
                v = i(31051),
                y = i(4086),
                N = i(41928),
                C = i(44230),
                A = i(90109),
                S = i(98154),
                T = i(29595),
                f = i(74965),
                O = i(7748),
                I = i(72288),
                R = i(15253),
                z = i(52726),
                L = i(58084),
                q = i(58292),
                j = i(8812),
                M = i.n(j),
                k = i(26713),
                // for PulseSync: BEGIN import the native label and toggle for quick audio settings
                U = i.n(k),
                PulseSyncText = i(24767),
                PulseSyncToggle = i(3583);
            // for PulseSync: END import the native label and toggle for quick audio settings
            let B = (0, r.PA)(() => {
                let {
                        settings: { isMobile: e },
                        sonataState: t,
                        user: i,
                        quality: r,
                    } = (0, I.g)(),
                    j = (0, b.S)(),
                    { contentRootRef: k } = (0, C.g)(),
                    { formatMessage: B } = (0, l.A)(),
                    P = (0, N.N)(),
                    { notify: w } = (0, f.l)(),
                    D = (0, n.useId)(),
                    G = (0, O.g)(),
                    V = (0, S.U)(A.Y),
                    Q = P.get(y.oo),
                    F = (0, d.W)(),
                    K = (0, n.useCallback)(
                        (e) => {
                            (F({ propertyKey: u.AppSettingsProperty.SoundQuality, propertyValueNew: e, propertyValueOld: t.quality }),
                                t.setQuality(e),
                                null == G || G.setQuality(e),
                                Q.set(R.c.YmPlayerQuality, e, { expires: 365 }));
                        },
                        [G, t, Q, F],
                    ),
                    H = (0, n.useCallback)(
                        (e) => {
                            let t = B({ id: e }).toLowerCase();
                            return {
                                message: (0, a.jsx)(o.A, { id: 'notifications-info.quality-changed', values: { quality: t } }),
                                ariaLabel: B({ id: 'notifications-info.quality-changed' }, { quality: t }),
                            };
                        },
                        [B],
                    ),
                    Y = (0, n.useCallback)(
                        (e, i) => () => {
                            if (t.quality === e) return;
                            (r.modal.close(), K(e));
                            let { message: s, ariaLabel: n } = H(i);
                            w((0, a.jsx)(L.J, { onOpenQualitySettingsMenu: r.modal.open, message: s, ariaLabel: n }), { containerId: T.u.INFO });
                        },
                        [H, w, t.quality, K, r.modal],
                    ),
                    W = (0, p.c)((e) => {
                        switch (e) {
                            case _.e.HIGH_QUALITY:
                                return c.e8.player.QUALITY_SETTINGS_CONTEXT_MENU_ITEM_HIGH_QUALITY;
                            case _.e.BALANCED:
                                return c.e8.player.QUALITY_SETTINGS_CONTEXT_MENU_ITEM_BALANCED;
                            default:
                                return c.e8.player.QUALITY_SETTINGS_CONTEXT_MENU_ITEM_EFFICIENT;
                        }
                    }),
                    $ = (0, n.useCallback)(
                        (e) => {
                            let { selectedItemIcon: i, type: r, qualityMessageId: n, text: l } = e;
                            return (e) => {
                                let { isPopoverEnabled: o, popoverText: u } = e;
                                return (0, a.jsx)(
                                    m.t,
                                    {
                                        isBlock: !0,
                                        className: (0, s.$)(M().item, U().button, M().expandedItem),
                                        iconPosition: 'right',
                                        icon: i,
                                        onClick: o ? void 0 : Y(r, n),
                                        'aria-pressed': r === t.quality,
                                        variant: 'text',
                                        'data-test-id': W(r),
                                        children: (0, a.jsxs)('span', {
                                            className: M().itemWrapper,
                                            children: [
                                                (0, a.jsxs)('span', { className: M().item_option, children: [l, ' ', (0, a.jsx)(x.t, { children: u })] }),
                                                (0, a.jsx)('span', { className: (0, s.$)(M().item_option, M().itemSubTitle), children: q.f8[r] }),
                                            ],
                                        }),
                                    },
                                    r,
                                );
                            };
                        },
                        [Y, W, t.quality],
                    );
                (0, n.useEffect)(
                    () => () => {
                        r.modal.close();
                    },
                    [r.modal],
                );
                // for PulseSync: BEGIN quick audio settings state, actions and native controls
                const [pulseSyncR128Enabled, setPulseSyncR128Enabled] = (0, n.useState)(() => window.nativeSettings?.get?.('modSettings.r128Normalization') ?? true);
                const [pulseSyncWasapiEnabled, setPulseSyncWasapiEnabled] = (0, n.useState)(() =>
                    Boolean(window.nativeSettings?.get?.('modSettings.nativeAudioOutput.enableWasapiExclusiveOutput')),
                );
                const [pulseSyncYaspTapEnabled, setPulseSyncYaspTapEnabled] = (0, n.useState)(false);
                const [pulseSyncWasapiSupported, setPulseSyncWasapiSupported] = (0, n.useState)(false);
                const [pulseSyncAudioPending, setPulseSyncAudioPending] = (0, n.useState)(false);
                const pulseSyncIsWindows = window.musicDesktop?.runtime?.platform === 'win32';
                (0, n.useLayoutEffect)(() => {
                    if (!r.modal.isOpened) return;
                    const saved = Q.get(R.c.CrossFadeMode);
                    if (typeof saved === 'boolean' && saved !== t.isCrossFadeEnabled) t.setCrossFadeMode(saved);
                }, [r.modal.isOpened, Q, t]);
                (0, n.useEffect)(() => {
                    if (!r.modal.isOpened) return;
                    const unsubscribe = window.musicDesktop?.pulsesync?.settings?.onChange?.((key, value) => {
                        if (key === 'modSettings.r128Normalization') setPulseSyncR128Enabled(value !== false);
                        if (key === 'modSettings.nativeAudioOutput.enableWasapiExclusiveOutput') setPulseSyncWasapiEnabled(Boolean(value));
                        if (key === 'modSettings.nativeAudioOutput.enableYaspChunkTap') setPulseSyncYaspTapEnabled(Boolean(value));
                    });
                    return () => unsubscribe?.();
                }, [r.modal.isOpened]);
                (0, n.useEffect)(() => {
                    if (!r.modal.isOpened) return;
                    setPulseSyncR128Enabled(window.nativeSettings?.get?.('modSettings.r128Normalization') ?? true);
                    if (!pulseSyncIsWindows) return;
                    setPulseSyncWasapiEnabled(Boolean(window.nativeSettings?.get?.('modSettings.nativeAudioOutput.enableWasapiExclusiveOutput')));
                    setPulseSyncYaspTapEnabled(Boolean(window.nativeSettings?.get?.('modSettings.nativeAudioOutput.enableYaspChunkTap')));
                    let cancelled = false;
                    Promise.resolve(window.nativeAudioOutput?.getWasapiExclusiveStatus?.())
                        .then((status) => {
                            if (cancelled) return;
                            setPulseSyncWasapiSupported(Boolean(status?.available && status?.supported));
                            setPulseSyncWasapiEnabled(Boolean(status?.outputEnabled));
                            setPulseSyncYaspTapEnabled(Boolean(status?.yaspTapEnabled));
                        })
                        .catch(() => {
                            if (!cancelled) setPulseSyncWasapiSupported(false);
                        });
                    return () => {
                        cancelled = true;
                    };
                }, [r.modal.isOpened, pulseSyncIsWindows]);
                const onPulseSyncR128Toggle = async (enabled) => {
                    const previous = pulseSyncR128Enabled;
                    setPulseSyncR128Enabled(enabled);
                    setPulseSyncAudioPending(true);
                    try {
                        await window.nativeSettings.set('modSettings.r128Normalization', enabled);
                        window.__PULSESYNC_APPLY_R128_NORMALIZATION__?.(enabled);
                        setPulseSyncR128Enabled(enabled);
                    } catch (error) {
                        setPulseSyncR128Enabled(previous);
                        console.error('PulseSync normalization setting failed', error);
                    } finally {
                        setPulseSyncAudioPending(false);
                    }
                };
                const onPulseSyncWasapiToggle = async (enabled) => {
                    const previous = pulseSyncWasapiEnabled;
                    setPulseSyncWasapiEnabled(enabled);
                    setPulseSyncAudioPending(true);
                    try {
                        await window.nativeAudioOutput.setWasapiExclusiveOutputEnabled(enabled);
                        setPulseSyncWasapiEnabled(enabled);
                    } catch (error) {
                        setPulseSyncWasapiEnabled(previous);
                        console.error('PulseSync WASAPI setting failed', error);
                    } finally {
                        setPulseSyncAudioPending(false);
                    }
                };
                const onPulseSyncCrossfadeToggle = (enabled) => {
                    if (pulseSyncWasapiEnabled || pulseSyncAudioPending) return;
                    t.setCrossFadeMode(enabled);
                    if (G) G.isCrossfadeEnabled.value = enabled;
                };
                const pulseSyncAudioToggle = (label, checked, onChange, disabled = false, title) =>
                    (0, a.jsxs)('div', {
                        className: M().equalizer,
                        title,
                        style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', opacity: disabled ? 0.45 : 1 },
                        children: [
                            (0, a.jsx)(PulseSyncText.t, {
                                className: M().item_option,
                                style: { width: 'unset' },
                                variant: 'span',
                                size: 'l',
                                weight: 'medium',
                                children: label,
                            }),
                            (0, a.jsx)(PulseSyncToggle.l, { isChecked: checked, onChange, 'aria-label': label, disabled: disabled || pulseSyncAudioPending }),
                        ],
                    });
                // for PulseSync: END quick audio settings state, actions and native controls
                let Z = !i.hasPlus,
                    X = (0, n.useMemo)(
                        () =>
                            q.GQ.map((i) => {
                                let { type: s, text: r, qualityMessageId: n } = i,
                                    l = s === t.quality ? (0, a.jsx)(E.t, { variant: 'check', size: 'xxs' }) : null;
                                return (0, a.jsx)(
                                    z.S,
                                    {
                                        isNested: !V,
                                        popoverContentClassName: U().subscriptionPopover,
                                        isEnabled: Z && !e,
                                        placement: V ? 'top' : 'left',
                                        transform: !1,
                                        offsetOptions: { mainAxis: 9 },
                                        textVariant: 'highQuality',
                                        renderChildren: $({ selectedItemIcon: l, type: s, qualityMessageId: n, text: r }),
                                    },
                                    s,
                                );
                            }),
                        [t.quality, Z, e, $, V],
                    ),
                    J = (0, n.useMemo)(() => {
                        if (j.isAvailable && !e)
                            return (0, a.jsx)(
                                v.r,
                                {
                                    isExpanded: j.isEnabled,
                                    isDisabled: !1,
                                    className: (0, s.$)(M().equalizer, M().equalizer_withNewQuality),
                                    title: B({ id: 'equalizer.title' }),
                                },
                                D,
                            );
                    }, [D, B, e, j.isEnabled, j.isAvailable]);
                return (0, a.jsxs)(h.a, {
                    size: 'fitContent',
                    placement: e ? 'default' : 'right',
                    open: r.modal.isOpened,
                    onOpenChange: r.modal.onOpenChange,
                    onClose: r.modal.close,
                    className: U().root,
                    contentClassName: U().modalContent,
                    portalNode: e ? null : k,
                    showHeader: !1,
                    overlayClassName: U().overlay,
                    'data-test-id': c.e8.player.QUALITY_SETTINGS_CONTEXT_MENU,
                    children: [
                        !e &&
                            (0, a.jsxs)('div', {
                                className: M().headerWithCloseButton,
                                children: [
                                    (0, a.jsx)(g.t, { variant: 'h4', size: 'xs', weight: 'bold', children: (0, a.jsx)(o.A, { id: 'player-actions.audio-quality' }) }),
                                    (0, a.jsx)(m.t, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, a.jsx)(E.t, { variant: 'close', size: 'xxs' }),
                                        onClick: r.modal.close,
                                        'aria-label': B({ id: 'interface-actions.close-quality-settings' }),
                                    }),
                                ],
                            }),
                        X,
                        // for PulseSync: BEGIN render quick audio settings toggles
                        !e && j.isAvailable && pulseSyncAudioToggle('Нормализация громкости', pulseSyncR128Enabled, onPulseSyncR128Toggle),
                        !e &&
                            pulseSyncAudioToggle(
                                'Плавные переходы',
                                t.isCrossFadeEnabled,
                                onPulseSyncCrossfadeToggle,
                                pulseSyncWasapiEnabled,
                                pulseSyncWasapiEnabled ? 'Недоступно при включённом WASAPI Exclusive' : undefined,
                            ),
                        !e &&
                            pulseSyncIsWindows &&
                            pulseSyncAudioToggle(
                                'WASAPI Exclusive',
                                pulseSyncWasapiEnabled,
                                onPulseSyncWasapiToggle,
                                !pulseSyncWasapiSupported || !pulseSyncYaspTapEnabled,
                                !pulseSyncWasapiSupported
                                    ? 'WASAPI Exclusive недоступен'
                                    : pulseSyncYaspTapEnabled
                                      ? undefined
                                      : 'Сначала включите YASP Tap в настройках аудио',
                            ),
                        // for PulseSync: END render quick audio settings toggles
                        J,
                    ],
                });
            });
        },
        24926: () => {},
        26713: (e) => {
            e.exports = {
                root: 'QualitySettingsModal_root__f3gE2',
                modalContent: 'QualitySettingsModal_modalContent__R_JNT',
                overlay: 'QualitySettingsModal_overlay__8pjOO',
                subscriptionPopover: 'QualitySettingsModal_subscriptionPopover__rzHbz',
                button: 'QualitySettingsModal_button__BCHBi',
            };
        },
        27397: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => v });
            var a = i(88800),
                s = i(28692),
                r = i(18755),
                n = i(29595),
                l = i(74965),
                o = i(9630),
                u = i(72288),
                d = i(65724),
                c = i(50987),
                _ = i(19696),
                p = i(12737),
                m = i(24767),
                E = i(59304),
                h = i(98291),
                x = i.n(h);
            let g = (e) => {
                let t,
                    { repeatMode: i, iconVariant: r, closeToast: n } = e,
                    { formatMessage: l } = (0, c.A)();
                switch (i) {
                    case s.pM.CONTEXT:
                        t = l({ id: 'notifications-info.change-repeat-context' });
                        break;
                    case s.pM.ONE:
                        t = l({ id: 'notifications-info.change-repeat-track' });
                        break;
                    case s.pM.NONE:
                    default:
                        t = l({ id: 'notifications-info.change-repeat-none' });
                }
                return (0, a.jsx)(E.$, {
                    cover: (0, a.jsx)(_.t, { className: (0, d.$)(x().icon, { [x().icon_unset]: i === s.pM.NONE }), size: 'xs', variant: r }),
                    message: (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(p.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': t }) }),
                            (0, a.jsx)(m.t, { className: x().message, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: t }),
                        ],
                    }),
                    closeToast: n,
                    coverRadius: 's',
                });
            };
            var b = i(66346);
            let v = () => {
                let { notify: e } = (0, l.l)(),
                    { fullscreenPlayer: t } = (0, u.g)(),
                    i = (0, o.e)();
                return (0, r.c)((r, l) => {
                    var o;
                    // for PulseSync: BEGIN suppress repeat feedback while listener controls are locked
                    if ((void 0 === l || l === 'MAIN') && performance.now() < window.__pulseSyncListeningLockUntil) return;
                    // for PulseSync: END suppress repeat feedback while listener controls are locked
                    if (null === r.entityMeta || !r.canChangeRepeatMode) return;
                    let u = ((e, t) => (t ? (e === s.pM.NONE ? s.pM.ONE : s.pM.NONE) : e === s.pM.NONE ? s.pM.CONTEXT : e === s.pM.CONTEXT ? s.pM.ONE : s.pM.NONE))(
                        r.repeatMode,
                        r.isVibeContext,
                    );
                    null == i || i.setRepeatMode(u, l);
                    let d = null != (o = null == i ? void 0 : i.getState(l).queueState.repeat.value) ? o : u;
                    e((0, a.jsx)(g, { repeatMode: d, iconVariant: (0, b.y)(r, d) }), { containerId: t.isOpened ? n.u.FULLSCREEN_INFO : n.u.INFO });
                });
            };
        },
        27723: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => _ });
            var a = i(88800),
                s = i(65724),
                r = i(17392),
                n = i(24767),
                l = i(54965),
                o = i(97361),
                u = i(761),
                d = i(79128),
                c = i.n(d);
            let _ = (e) => {
                let { progress: t, position: i, duration: d, className: _, progressElementWidth: p, offset: m = 0, 'data-test-id': E } = e,
                    h = (0, o.P)(i),
                    x = (0, o.P)(d),
                    {
                        timecodeRef: g,
                        timecodeWidth: b,
                        timecodePosition: v,
                    } = ((e) => {
                        let { progress: t, progressElementWidth: i } = e,
                            { ref: a, width: s } = (0, u.i)(),
                            r = Math.min(Math.max(Math.round((t / 100) * i) - s / 2, 0), Math.max(i - s, 0));
                        return { timecodeRef: a, timecodeWidth: s, timecodePosition: r };
                    })({ progress: t, progressElementWidth: p }),
                    y = (0, l.E)(Math.round(i), Math.round(d)),
                    N = (0, l.E)(Math.round(d), Math.round(d));
                return (0, a.jsx)(n.t, {
                    role: 'text',
                    'aria-label': ''.concat(h, ' / ').concat(x),
                    style: { '--timecode-offset': ''.concat(m, 'px'), '--timecode-position': ''.concat(v, 'px') },
                    ref: g,
                    variant: 'span',
                    size: 's',
                    type: 'entity',
                    weight: 'medium',
                    className: (0, s.$)(c().timecode, _, { [c().timecode_measured]: b > 0 }),
                    tabIndex: 0,
                    'data-test-id': E,
                    children: (0, a.jsxs)('span', {
                        'aria-hidden': !0,
                        children: [
                            (0, a.jsx)('span', { 'data-test-id': r.Kq.changeTimecode.TIMECODE_TIME_START, children: y }),
                            ' / ',
                            (0, a.jsx)('span', { 'data-test-id': r.Kq.changeTimecode.TIMECODE_TIME_END, children: N }),
                        ],
                    }),
                });
            };
        },
        31051: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => I });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(16967),
                u = i(17392),
                d = i(3583),
                c = i(24767),
                _ = i(18052),
                p = i(60143),
                m = i.n(p),
                E = i(74648),
                h = i(51814),
                x = i(31006),
                g = i(36070),
                b = i(19696),
                v = i(61432),
                y = i.n(v);
            let N = {
                    [h.f.DEFAULT]: (0, a.jsx)(E.A, { id: 'equalizer.default-preset' }),
                    [h.f.CUSTOM]: (0, a.jsx)(E.A, { id: 'equalizer.custom-preset' }),
                    [h.f.CLASSICAL]: (0, a.jsx)(E.A, { id: 'equalizer.classical-preset' }),
                    [h.f.CLUB]: (0, a.jsx)(E.A, { id: 'equalizer.club-preset' }),
                    [h.f.DANCE]: (0, a.jsx)(E.A, { id: 'equalizer.dance-preset' }),
                    [h.f.BASS_BOOST]: (0, a.jsx)(E.A, { id: 'equalizer.bass-boost-preset' }),
                    [h.f.BASS_AND_TREBLE_BOOST]: (0, a.jsx)(E.A, { id: 'equalizer.bass-and-treble-boost-preset' }),
                    [h.f.TREBLE_BOOST]: (0, a.jsx)(E.A, { id: 'equalizer.treble-boost-preset' }),
                    [h.f.SPEAKERS]: (0, a.jsx)(E.A, { id: 'equalizer.speakers-preset' }),
                    [h.f.LARGE_HALL]: (0, a.jsx)(E.A, { id: 'equalizer.large-hall-preset' }),
                    [h.f.CONCERT]: (0, a.jsx)(E.A, { id: 'equalizer.concert-preset' }),
                    [h.f.PARTY]: (0, a.jsx)(E.A, { id: 'equalizer.party-preset' }),
                    [h.f.POP]: (0, a.jsx)(E.A, { id: 'equalizer.pop-preset' }),
                    [h.f.REGGAE]: (0, a.jsx)(E.A, { id: 'equalizer.reggae-preset' }),
                    [h.f.ROCK]: (0, a.jsx)(E.A, { id: 'equalizer.rock-preset' }),
                    [h.f.SKA]: (0, a.jsx)(E.A, { id: 'equalizer.ska-preset' }),
                    [h.f.SOFT]: (0, a.jsx)(E.A, { id: 'equalizer.soft-preset' }),
                    [h.f.SOFT_ROCK]: (0, a.jsx)(E.A, { id: 'equalizer.soft-rock-preset' }),
                    [h.f.TECHNO]: (0, a.jsx)(E.A, { id: 'equalizer.techno-preset' }),
                },
                C = (0, r.PA)((e) => {
                    let { isDisabled: t } = e,
                        i = (0, _.S)(),
                        r = (0, n.useCallback)(
                            (e) => {
                                i.changeCurrentPreset(e.id);
                            },
                            [i],
                        );
                    return (0, a.jsx)(g.m, {
                        isDisabled: t,
                        className: y().root,
                        onSelect: r,
                        reference: (0, a.jsxs)(x.t, {
                            radius: 'xxxl',
                            className: (0, s.$)(y().button, { [y().button_disabled]: t }),
                            'data-test-id': u.Kq.equalizer.EQUALIZER_PRESETS_BUTTON,
                            children: [
                                (0, a.jsx)(c.t, { className: y().buttonText, variant: 'span', size: 's', weight: 'medium', children: N[i.currentPreset.id] }),
                                (0, a.jsx)(b.t, { className: y().buttonIcon, size: 'xxs', variant: 'arrowDown' }),
                            ],
                        }),
                        placement: 'top',
                        offsetOptions: -40,
                        defaultValue: i.currentPreset.id,
                        containerClassName: y().container,
                        'data-test-id': u.Kq.equalizer.EQUALIZER_PRESETS_DROPDOWN,
                        children: Object.values(h.f).map((e) => (0, a.jsx)(g.c, { id: e, label: N[e] }, e)),
                    });
                });
            // for PulseSync: BEGIN import the tooltip for equalizer band values
            var Tooltip = i(94398),
                A = i(41994),
                // for PulseSync: END import the tooltip for equalizer band values
                S = i(88610),
                T = i.n(S);
            let f = (e) => {
                    let { minValue: t, maxValue: i, className: r, label: n, isDisabled: l, onChange: o, value: d, ..._ } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, s.$)(T().root, r),
                        'data-test-id': u.Kq.equalizer.EQUALIZER_SLIDER_CONTAINER,
                        children: [
                            (0, a.jsxs)('div', {
                                className: T().container,
                                children: [
                                    (0, a.jsx)('div', { className: T().serif }),
                                    (0, a.jsx)(A.A, {
                                        disabled: l,
                                        className: (0, s.$)(T().slider, T().important),
                                        thumbSize: 'm',
                                        trackSize: 'xxs',
                                        onChange: o,
                                        value: d,
                                        showThumbVariant: 'always',
                                        step: 0.1,
                                        min: t,
                                        max: i,
                                        ..._,
                                    }),
                                ],
                            }),
                            (0, a.jsx)(c.t, {
                                'aria-hidden': !0,
                                className: (0, s.$)(T().label, { [T().label_disabled]: l }),
                                variant: 'div',
                                weight: 'normal',
                                size: 'xs',
                                children: n,
                            }),
                        ],
                    });
                },
                O = { enter: m().equalizer_enter, enterActive: m().equalizer_enter_active, exit: m().equalizer_exit, exitActive: m().equalizer_exit_active },
                I = (0, r.PA)((e) => {
                    let { title: t, className: i, isExpanded: r, isDisabled: p } = e,
                        E = (0, n.useRef)(null),
                        { formatMessage: h } = (0, l.A)(),
                        x = (0, _.S)(),
                        g = x.isEnabled ? h({ id: 'equalizer.disable-equalizer' }) : h({ id: 'equalizer.enable-equalizer' }),
                        b = (0, n.useCallback)(
                            (e) => {
                                x.setEnabled(e);
                            },
                            [x],
                        ),
                        v = (0, n.useCallback)(
                            (e) => (t) => {
                                x.changeAmp(e, t);
                            },
                            [x],
                        ),
                        y = (0, n.useCallback)(
                            (e) => {
                                x.changePreamp(e);
                            },
                            [x],
                        );
                    return (0, a.jsxs)('div', {
                        className: (0, s.$)(m().root, i),
                        'data-test-id': u.Kq.equalizer.EQUALIZER_CONTAINER,
                        children: [
                            (0, a.jsxs)('div', {
                                className: m().header,
                                children: [
                                    (0, a.jsx)(c.t, {
                                        className: m().title,
                                        variant: 'span',
                                        size: 'l',
                                        weight: 'medium',
                                        'data-test-id': u.Kq.equalizer.EQUALIZER_TITLE,
                                        children: t,
                                    }),
                                    (0, a.jsx)(d.l, { 'aria-label': g, isChecked: x.isEnabled, onChange: b, 'data-test-id': u.Kq.equalizer.EQUALIZER_TOGGLE }),
                                ],
                            }),
                            (0, a.jsx)(o.A, {
                                in: r,
                                nodeRef: E,
                                timeout: 200,
                                unmountOnExit: !0,
                                classNames: O,
                                children: (0, a.jsxs)('div', {
                                    ref: E,
                                    className: (0, s.$)(m().equalizer, { [m().equalizer_disabled]: p }),
                                    'data-test-id': u.Kq.equalizer.EQUALIZER_FREQUENCIES_CONTAINER,
                                    children: [
                                        (0, a.jsxs)('div', {
                                            className: m().container,
                                            children: [
                                                (0, a.jsxs)('div', {
                                                    className: m().preamp,
                                                    children: [
                                                        (0, a.jsx)(f, {
                                                            isDisabled: p,
                                                            minValue: 0.5,
                                                            maxValue: 1.5,
                                                            value: x.currentPreset.preamp,
                                                            onChange: y,
                                                            label: h({ id: 'equalizer.preamp-level' }),
                                                            'aria-label': h({ id: 'equalizer.slider-preamp-label' }),
                                                            'data-test-id': u.Kq.equalizer.EQUALIZER_PREAMP_SLIDER,
                                                        }),
                                                        (0, a.jsxs)('div', {
                                                            className: m().labels,
                                                            'aria-hidden': !0,
                                                            children: [
                                                                (0, a.jsx)(c.t, {
                                                                    className: m().label,
                                                                    variant: 'div',
                                                                    weight: 'normal',
                                                                    size: 'xs',
                                                                    children: h({ id: 'equalizer.amp-label' }, { value: 12 }),
                                                                }),
                                                                (0, a.jsx)(c.t, {
                                                                    className: m().label,
                                                                    variant: 'div',
                                                                    weight: 'normal',
                                                                    size: 'xs',
                                                                    children: h({ id: 'equalizer.amp-label' }, { value: 0 }),
                                                                }),
                                                                (0, a.jsx)(c.t, {
                                                                    className: m().label,
                                                                    variant: 'div',
                                                                    weight: 'normal',
                                                                    size: 'xs',
                                                                    children: h({ id: 'equalizer.amp-label' }, { value: -12 }),
                                                                }),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, a.jsx)('div', {
                                                    className: m().frequencies,
                                                    children: x.currentPreset.frequencies.map((e) => {
                                                        let t = ((e, t) =>
                                                                e < 1e3 ? e.toString() : t({ id: 'equalizer.frequency-label' }, { value: (e / 1e3).toFixed(0) }))(
                                                                e.key,
                                                                h,
                                                            ),
                                                            i = Math.round(10 * e.value) / 10;
                                                        // for PulseSync: BEGIN equalizer band value tooltip and mouse-wheel adjustment
                                                        return (0, a.jsx)(
                                                            Tooltip.k,
                                                            {
                                                                title: (i ?? 0).toFixed(1) + ' dB',
                                                                children: (0, a.jsx)('div', {
                                                                    onWheel: (evt) => {
                                                                        if (p || !Number.isFinite(i) || !Number.isFinite(evt.deltaY)) return;
                                                                        const value = Number((i - evt.deltaY / 1000).toFixed(1));
                                                                        v(e.key)(Math.min(Math.max(value, -12), 12));
                                                                    },
                                                                    children: (0, a.jsx)(
                                                                        f,
                                                                        {
                                                                            isDisabled: p,
                                                                            minValue: -12,
                                                                            maxValue: 12,
                                                                            value: e.value,
                                                                            label: t,
                                                                            onChange: v(e.key),
                                                                            'aria-label': h({ id: 'equalizer.slider-frequency-label' }, { label: t, value: i }),
                                                                            'data-test-id': u.Kq.equalizer.EQUALIZER_FREQUENCY_SLIDER,
                                                                        },
                                                                        t,
                                                                    ),
                                                                }),
                                                            },
                                                            e.key,
                                                        );
                                                        // for PulseSync: END equalizer band value tooltip and mouse-wheel adjustment
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, a.jsx)(C, { isDisabled: p }),
                                    ],
                                }),
                            }),
                        ],
                    });
                });
        },
        33738: (e) => {
            e.exports = {
                root: 'UserProfile_root__vFuOj',
                avatarContainer: 'UserProfile_avatarContainer__8vTWF',
                userId: 'UserProfile_userId__Jb6Ix',
                dialog: 'UserProfile_dialog__kQ8sz',
                dialog_desktop: 'UserProfile_dialog_desktop__0p006',
                meta: 'UserProfile_meta___okny',
                plusLink: 'UserProfile_plusLink__NhVsU',
                userName: 'UserProfile_userName__PTRuJ',
            };
        },
        35073: (e) => {
            e.exports = {
                root: 'VibeRestrictions_root__efJez',
                diversity: 'VibeRestrictions_diversity__qfOls',
                moodEnergy: 'VibeRestrictions_moodEnergy__Le0Cy',
                contextItems: 'VibeRestrictions_contextItems__JrF7D',
            };
        },
        35262: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => h });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(80822),
                u = i(46640),
                d = i(17392),
                c = i(31006),
                _ = i(19696),
                p = i(72288),
                m = i(24926),
                E = i.n(m);
            let h = (0, r.PA)((e) => {
                let { className: t, variant: i = 'text', isDisliked: r = !1, onClick: m, iconClassName: h, iconSize: x, size: g = 's', disabled: b = !1 } = e,
                    { user: v } = (0, p.g)(),
                    { formatMessage: y } = (0, l.A)(),
                    N = (0, u.D)(),
                    C = (0, n.useCallback)(
                        (e) => {
                            (null == m || m(e), e.stopPropagation(), N({ actionType: o.ActionType.Dislike, userInteractionType: o.UserInteractionType.Tap }));
                        },
                        [m, N],
                    );
                return (0, a.jsx)(c.t, {
                    className: (0, s.$)(E().root, t),
                    withRipple: !1,
                    variant: i,
                    size: g,
                    radius: 'round',
                    disabled: !v.isAuthorized || b,
                    'aria-label': y({ id: 'interface-actions.do-not-like' }),
                    'aria-pressed': r,
                    onClick: C,
                    icon: (0, a.jsx)(_.t, { size: x, className: h, variant: r ? 'disliked' : 'dislike' }),
                    'data-test-id': d.S7.DISLIKE_BUTTON,
                });
            });
        },
        36361: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => b });
            var a = i(88800),
                s = i(18755),
                r = i(29595),
                n = i(74965),
                l = i(9630),
                o = i(72288),
                u = i(65724),
                d = i(53548),
                c = i(50987),
                _ = i(19696),
                p = i(12737),
                m = i(24767),
                E = i(59304),
                h = i(56597),
                x = i.n(h);
            let g = (e) => {
                    let { shuffle: t, closeToast: i } = e,
                        { formatMessage: s } = (0, c.A)(),
                        r = (0, d.useMemo)(() => (t ? s({ id: 'notifications-info.shuffle-enabled' }) : s({ id: 'notifications-info.shuffle-disabled' })), [s, t]),
                        n = (0, d.useMemo)(
                            () =>
                                (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(p.t, { children: (0, a.jsx)('p', { role: 'alert', children: r }) }),
                                        (0, a.jsx)(m.t, { className: x().message, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: r }),
                                    ],
                                }),
                            [r],
                        );
                    return (0, a.jsx)(E.$, {
                        cover: (0, a.jsx)(_.t, { className: (0, u.$)(x().icon, { [x().icon_unset]: !t }), size: 'xs', variant: 'shuffle' }),
                        message: n,
                        closeToast: i,
                        coverRadius: 's',
                    });
                },
                b = () => {
                    let { notify: e } = (0, n.l)(),
                        { fullscreenPlayer: t } = (0, o.g)(),
                        i = (0, l.e)();
                    return (0, s.c)((s, n) => {
                        // for PulseSync: BEGIN suppress shuffle feedback while listener controls are locked
                        if ((void 0 === n || n === 'MAIN') && performance.now() < window.__pulseSyncListeningLockUntil) return;
                        // for PulseSync: END suppress shuffle feedback while listener controls are locked
                        null !== s.entityMeta &&
                            s.canShuffle &&
                            (null == i || i.toggleShuffle(n),
                            e((0, a.jsx)(g, { shuffle: !!(null == i ? void 0 : i.getState(n).queueState.shuffle.value) }), {
                                containerId: t.isOpened ? r.u.FULLSCREEN_INFO : r.u.INFO,
                            }));
                    });
                };
        },
        37173: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => a });
            let a = { Playing: 'playing', Interrupted: 'interrupted' };
        },
        39185: (e, t, i) => {
            'use strict';
            i.d(t, { CU: () => l, f_: () => n, pp: () => a });
            let a = [1, 1.25, 1.5, 1.75, 2],
                s = ['speed_1x', 'speed_1_25x', 'speed_1_5x', 'speed_1_75x', 'speed_2x'],
                r = ['speed_1x_centered', 'speed_1_25x_centered', 'speed_1_5x_centered', 'speed_1_75x_centered', 'speed_2x_centered'],
                n = { 1: 0, 1.25: 1, 1.5: 2, 1.75: 3, 2: 4 },
                l = (e, t) => {
                    var i, a, l;
                    let o = null != (i = n[e]) ? i : 0,
                        u = null != (a = s[o]) ? a : 'speed_1x';
                    return t ? (null != (l = r[o]) ? l : 'speed_1x_centered') : u;
                };
        },
        41160: (e) => {
            e.exports = {
                button: 'ChangeVolume_button__4HLEr',
                icon: 'ChangeVolume_icon__5Zv2a',
                sliderContainer: 'ChangeVolume_sliderContainer__pvOZa',
                sliderContainer_focusVisible: 'ChangeVolume_sliderContainer_focusVisible__1JxI9',
                wrapperSlider: 'ChangeVolume_wrapperSlider__9S1Vi',
                root: 'ChangeVolume_root__HDxtA',
                slider: 'ChangeVolume_slider__fCKGZ',
                important: 'ChangeVolume_important__ZIYpu',
            };
        },
        45732: (e) => {
            e.exports = {
                message: 'NotificationChangeQuality_message__coCvn',
                changeButton: 'NotificationChangeQuality_changeButton__Hzc3y',
                icon: 'NotificationChangeQuality_icon__bOfQO',
            };
        },
        47436: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => u });
            var a = i(88800),
                s = i(65724),
                r = i(74402);
            let n = { src: '/_next/static/media/avatar.e9a40453.png' };
            var l = i(91276),
                o = i.n(l);
            let u = (e) => {
                let { className: t, hasPlus: i, avatarSrc: l = n.src, ...u } = e;
                return (0, a.jsx)('div', {
                    className: (0, s.$)(o().root, { [o().root_withPlus]: i }, t),
                    ...u,
                    children: (0, a.jsx)(r._, { src: l, fit: 'cover', className: o().avatar }),
                });
            };
        },
        51318: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => a });
            var a = (function (e) {
                return (
                    (e.TOGGLE_PLAY = 'TOGGLE_PLAY'),
                    (e.TOGGLE_MUTE = 'TOGGLE_MUTE'),
                    (e.INCREASE_VOLUME = 'INCREASE_VOLUME'),
                    (e.DECREASE_VOLUME = 'DECREASE_VOLUME'),
                    (e.LIKE = 'LIKE'),
                    (e.DISLIKE = 'DISLIKE'),
                    (e.MOVE_FORWARD = 'MOVE_FORWARD'),
                    (e.MOVE_BACKWARD = 'MOVE_BACKWARD'),
                    (e.SLIDE_FORWARD = 'SLIDE_FORWARD'),
                    (e.SLIDE_BACKWARD = 'SLIDE_BACKWARD'),
                    (e.TOGGLE_REPEAT = 'TOGGLE_REPEAT'),
                    (e.TOGGLE_SHUFFLE = 'TOGGLE_SHUFFLE'),
                    (e.TOGGLE_FULLSCREEN_PLAYER = 'TOGGLE_FULLSCREEN_PLAYER'),
                    (e.CLOSE = 'CLOSE'),
                    e
                );
            })({});
        },
        51814: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { f: () => a }),
                (function (e) {
                    ((e.CUSTOM = 'CUSTOM'),
                        (e.DEFAULT = 'DEFAULT'),
                        (e.CLASSICAL = 'CLASSICAL'),
                        (e.CLUB = 'CLUB'),
                        (e.DANCE = 'DANCE'),
                        (e.BASS_BOOST = 'BASS_BOOST'),
                        (e.BASS_AND_TREBLE_BOOST = 'BASS_AND_TREBLE_BOOST'),
                        (e.TREBLE_BOOST = 'TREBLE_BOOST'),
                        (e.SPEAKERS = 'SPEAKERS'),
                        (e.LARGE_HALL = 'LARGE_HALL'),
                        (e.CONCERT = 'CONCERT'),
                        (e.PARTY = 'PARTY'),
                        (e.POP = 'POP'),
                        (e.REGGAE = 'REGGAE'),
                        (e.ROCK = 'ROCK'),
                        (e.SKA = 'SKA'),
                        (e.SOFT = 'SOFT'),
                        (e.SOFT_ROCK = 'SOFT_ROCK'),
                        (e.TECHNO = 'TECHNO'));
                })(a || (a = {})));
        },
        53533: (e) => {
            e.exports = { root: 'RestrictionBlock_root__qzBtp', restrictions: 'RestrictionBlock_restrictions__6V1zc' };
        },
        56597: (e) => {
            e.exports = { icon: 'NotificationShuffle_icon__U_ape', message: 'NotificationShuffle_message__BNxJm', icon_unset: 'NotificationShuffle_icon_unset__y1jg_' };
        },
        58084: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => E });
            var a = i(88800),
                s = i(53548),
                r = i(50987),
                n = i(74648),
                l = i(17392),
                o = i(31006),
                u = i(19696),
                d = i(12737),
                c = i(24767),
                _ = i(59304),
                p = i(45732),
                m = i.n(p);
            let E = (e) => {
                let { closeToast: t, onOpenQualitySettingsMenu: i, message: p, ariaLabel: E, isMobile: h } = e,
                    { formatMessage: x } = (0, r.A)(),
                    g = (0, s.useCallback)(() => {
                        (i(), null == t || t());
                    }, [t, i]),
                    b = (0, s.useMemo)(
                        () =>
                            (0, a.jsxs)('div', {
                                className: m().message,
                                children: [
                                    (0, a.jsx)(d.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': E }) }),
                                    (0, a.jsx)(c.t, {
                                        variant: 'div',
                                        size: 'm',
                                        'aria-hidden': !0,
                                        'data-test-id': l.e8.player.NOTIFICATION_CHANGE_QUALITY_TEXT,
                                        children: p,
                                    }),
                                    !h &&
                                        (0, a.jsx)(o.t, {
                                            className: m().changeButton,
                                            onClick: g,
                                            variant: 'text',
                                            withRipple: !1,
                                            'aria-label': x({ id: 'interface-actions.change' }),
                                            children: (0, a.jsx)(c.t, { variant: 'div', size: 'm', children: (0, a.jsx)(n.A, { id: 'interface-actions.change' }) }),
                                        }),
                                ],
                            }),
                        [E, x, g, p, h],
                    );
                return (0, a.jsx)(_.$, { closeToast: t, cover: (0, a.jsx)(u.t, { className: m().icon, size: 'xs', variant: 'settings' }), message: b, coverRadius: 's' });
            };
        },
        58292: (e, t, i) => {
            'use strict';
            i.d(t, { GQ: () => q, f8: () => j, p$: () => M });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(74648),
                o = i(50987),
                u = i(80822),
                d = i(59773),
                c = i(17392),
                _ = i(16473),
                p = i(25005),
                m = i(31006),
                E = i(19696),
                h = i(42551),
                x = i(12737),
                g = i(18052),
                b = i(31051),
                v = i(4086),
                y = i(41928),
                N = i(29595),
                C = i(74965),
                A = i(95210),
                S = i(7748),
                T = i(72288),
                f = i(15253),
                O = i(52726),
                I = i(63955),
                R = i(58084),
                z = i(8812),
                L = i.n(z);
            let q = [
                    {
                        type: _.e.HIGH_QUALITY,
                        text: (0, a.jsx)(l.A, { id: 'player-actions.audio-quality-maximum' }),
                        qualityMessageId: 'player-actions.audio-quality-maximum',
                    },
                    {
                        type: _.e.BALANCED,
                        text: (0, a.jsx)(l.A, { id: 'player-actions.audio-quality-optimal' }),
                        qualityMessageId: 'player-actions.audio-quality-optimal',
                    },
                    {
                        type: _.e.EFFICIENT,
                        text: (0, a.jsx)(l.A, { id: 'player-actions.audio-quality-economical' }),
                        qualityMessageId: 'player-actions.audio-quality-economical',
                    },
                ],
                j = {
                    [_.e.HIGH_QUALITY]: (0, a.jsx)(l.A, { id: 'player-actions.audio-quality-maximum-description' }),
                    [_.e.BALANCED]: (0, a.jsx)(l.A, { id: 'player-actions.audio-quality-optimal-description' }),
                    [_.e.EFFICIENT]: (0, a.jsx)(l.A, { id: 'player-actions.audio-quality-economical-description' }),
                },
                M = (0, r.PA)((e) => {
                    let { onOpenChange: t, open: i, placement: r, size: _, referenceClassName: z, icon: M, referenceLabel: k, disabled: U } = e;
                    (0, A.N)(i);
                    let B = (0, n.useId)(),
                        { formatMessage: P } = (0, o.A)(),
                        { notify: w } = (0, C.l)(),
                        D = (0, y.N)().get(v.oo),
                        {
                            sonataState: G,
                            user: V,
                            settings: { isMobile: Q },
                            quality: F,
                        } = (0, T.g)(),
                        K = (0, g.S)(),
                        H = (0, S.g)(),
                        Y = (0, d.W)(),
                        { state: W, setState: $ } = (0, p.e)(!1),
                        Z = (0, n.useCallback)(() => {
                            null == t || t(!0);
                        }, [t]),
                        X = (0, n.useCallback)(
                            (e) => {
                                (Y({ propertyKey: u.AppSettingsProperty.SoundQuality, propertyValueNew: e, propertyValueOld: G.quality }),
                                    G.setQuality(e),
                                    null == H || H.setQuality(e),
                                    D.set(f.c.YmPlayerQuality, e, { expires: 365 }));
                            },
                            [H, G, D, Y],
                        ),
                        J = (0, n.useCallback)(
                            (e) => {
                                let t = P({ id: e }).toLowerCase();
                                return {
                                    message: (0, a.jsx)(l.A, { id: 'notifications-info.quality-changed', values: { quality: t } }),
                                    ariaLabel: P({ id: 'notifications-info.quality-changed' }, { quality: t }),
                                };
                            },
                            [P],
                        ),
                        ee = (0, n.useCallback)(
                            (e, t) => () => {
                                if (G.quality === e) return;
                                X(e);
                                let { message: i, ariaLabel: s } = J(t);
                                w((0, a.jsx)(R.J, { onOpenQualitySettingsMenu: Z, message: i, ariaLabel: s, isMobile: Q }), { containerId: N.u.INFO });
                            },
                            [J, Z, w, G.quality, X, Q],
                        ),
                        et = (0, n.useCallback)(
                            (e) => {
                                let { selectedItemIcon: t, type: i, qualityMessageId: r, text: n } = e;
                                return (e) => {
                                    let { isPopoverEnabled: l, popoverText: o } = e;
                                    return (0, a.jsx)(h.Dr, {
                                        isBlock: !0,
                                        disabled: l,
                                        className: (0, s.$)(L().item, L().expandedItem),
                                        iconPosition: 'right',
                                        icon: t,
                                        onClick: ee(i, r),
                                        role: 'option',
                                        'aria-selected': i === G.quality,
                                        children: (0, a.jsxs)('span', {
                                            className: L().itemWrapper,
                                            children: [
                                                (0, a.jsxs)('span', { className: L().item_option, children: [n, ' ', (0, a.jsx)(x.t, { children: o })] }),
                                                (0, a.jsx)('span', { className: (0, s.$)(L().item_option, L().itemSubTitle), children: j[i] }),
                                            ],
                                        }),
                                    });
                                };
                            },
                            [ee, G.quality],
                        ),
                        ei = !V.hasPlus,
                        ea = !V.isAuthorized && Q,
                        es = (0, n.useMemo)(
                            () =>
                                q.map((e) => {
                                    let { type: t, text: i, qualityMessageId: s } = e,
                                        r = t === G.quality ? (0, a.jsx)(E.t, { variant: 'check', size: 'xxs' }) : null;
                                    return (0, a.jsx)(
                                        O.S,
                                        {
                                            isNested: !0,
                                            isEnabled: ei && !Q,
                                            placement: 'left',
                                            textVariant: 'highQuality',
                                            renderChildren: et({ selectedItemIcon: r, type: t, qualityMessageId: s, text: i }),
                                        },
                                        t,
                                    );
                                }),
                            [G.quality, ei, Q, et],
                        ),
                        er = (0, n.useMemo)(
                            () => ({
                                listClassName: (0, s.$)(L().root, L().root_withNewQuality, { [L().root_withEqualizer]: K.isAvailable }),
                                menuClassName: (0, s.$)({ [L().menuContent]: !Q }),
                            }),
                            [K.isAvailable, Q],
                        ),
                        en = (0, n.useMemo)(() => {
                            if (K.isAvailable && !Q)
                                return (0, a.jsx)(b.r, { isExpanded: K.isEnabled, isDisabled: !1, className: L().equalizer, title: P({ id: 'equalizer.title' }) }, B);
                        }, [K.isEnabled, B, P, K.isAvailable, Q]),
                        el = (0, n.useCallback)(
                            (e) => {
                                let { isPopoverEnabled: n } = e;
                                if (!Q)
                                    return (0, a.jsx)(m.t, {
                                        className: (0, s.$)(z, { [L().button_active]: F.modal.isOpened }),
                                        radius: 'round',
                                        color: 'secondary',
                                        size: _,
                                        icon: M,
                                        variant: 'text',
                                        onClick: F.modal.open,
                                        'aria-label': P({ id: 'player-actions.audio-quality' }),
                                        withRipple: !1,
                                        'data-test-id': c.e8.player.SOUND_QUALITY_BUTTON,
                                    });
                                let l = n ? $ : t;
                                return (0, a.jsx)(h.W1, {
                                    wrapperClassName: z,
                                    size: _,
                                    icon: M,
                                    placement: r,
                                    open: i,
                                    onOpenChange: l,
                                    ariaLabel: P({ id: 'player-actions.audio-quality' }),
                                    footer: en,
                                    label: k,
                                    variant: 'text',
                                    ...er,
                                    containerDataTestId: c.e8.player.QUALITY_SETTINGS_CONTEXT_MENU,
                                    isMobile: Q,
                                    lockScroll: !Q,
                                    disabled: U,
                                    'data-test-id': c.e8.player.SOUND_QUALITY_BUTTON,
                                    children: es,
                                });
                            },
                            [Q, $, t, z, _, M, r, i, P, en, k, er, es, F.modal.open, F.modal.isOpened, U],
                        );
                    return (0, a.jsx)(I.Z, { isEnabled: ea, isOpened: W, onOpenChange: $, placement: 'top', textVariant: 'changeQuality', renderChildren: el });
                });
        },
        59717: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => a });
            var a = (function (e) {
                return ((e.VERTICAL = 'vertical'), (e.HORIZONTAL = 'horizontal'), e);
            })({});
        },
        60143: (e) => {
            e.exports = {
                header: 'Equalizer_header__oL2Ii',
                modal: 'Equalizer_modal__yW0lz',
                modalHeader: 'Equalizer_modalHeader__BaeWi',
                modalContent: 'Equalizer_modalContent__xbClm',
                title: 'Equalizer_title__oP3e2',
                frequencies: 'Equalizer_frequencies__M9bt3',
                label: 'Equalizer_label__cAYfh',
                equalizer: 'Equalizer_equalizer__M9Utp',
                equalizer_disabled: 'Equalizer_equalizer_disabled__NciRX',
                equalizer_enter: 'Equalizer_equalizer_enter___0_xp',
                equalizer_enter_active: 'Equalizer_equalizer_enter_active__hRAgb',
                'enter-collapse': 'Equalizer_enter-collapse__Ypuhz',
                equalizer_exit: 'Equalizer_equalizer_exit__wroQI',
                equalizer_exit_active: 'Equalizer_equalizer_exit_active__68Faq',
                'exit-collapse': 'Equalizer_exit-collapse____a2I',
                preamp: 'Equalizer_preamp__hfuqj',
                container: 'Equalizer_container__wK7dV',
                labels: 'Equalizer_labels__rE8Hc',
            };
        },
        61432: (e) => {
            e.exports = {
                root: 'EqualizerPresets_root__b2gp7',
                buttonIcon: 'EqualizerPresets_buttonIcon__DgPG8',
                buttonText: 'EqualizerPresets_buttonText__cy2_S',
                button: 'EqualizerPresets_button__D8s_l',
                button_disabled: 'EqualizerPresets_button_disabled__BcN1s',
                container: 'EqualizerPresets_container__ABVY8',
            };
        },
        61435: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => n });
            var a = i(18755),
                s = i(15253),
                r = i(8655);
            let n = (e) => {
                let t = (0, a.c)((t) => {
                    e.set(s.c.Theme, t, { expires: 180 });
                });
                return {
                    getThemeFromStorage: (0, a.c)(() => {
                        let i = e.get(s.c.Theme);
                        return i && Object.values(r.S).includes(i) ? (t(i), i) : null;
                    }),
                    setThemeToStorage: t,
                };
            };
        },
        63955: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => c });
            var a = i(88800),
                s = i(53548),
                r = i(50987),
                n = i(17392),
                l = i(24767),
                o = i(32721),
                u = i(12876),
                d = i(7628);
            let c = (e) => {
                let { textVariant: t, vibeTextVariant: i, ...c } = e,
                    _ = (0, s.useId)(),
                    { formatMessage: p } = (0, r.A)(),
                    m = (0, s.useMemo)(() => {
                        switch (i) {
                            case o.I.ALBUM:
                                return p({ id: 'onboarding.authorize-to-listen-vibe-by-album' }, { br: '\n', nbsp: ' ' });
                            case o.I.ARTIST:
                                return p({ id: 'onboarding.authorize-to-listen-vibe-by-artist' }, { br: '\n', nbsp: ' ' });
                            case o.I.PLAYLIST:
                                return p({ id: 'onboarding.authorize-to-listen-vibe-by-playlist' }, { br: '\n', nbsp: ' ' });
                            case o.I.TRACK:
                                return p({ id: 'onboarding.authorize-to-listen-vibe-by-track' }, { br: '\n', nbsp: ' ' });
                            case o.I.GENRE:
                            case o.I.MICRO_GENRE:
                                return p({ id: 'onboarding.authorize-to-listen-vibe-by-genre' }, { br: '\n', nbsp: ' ' });
                            case o.I.MOOD:
                                return p({ id: 'onboarding.authorize-to-listen-vibe-by-mood' }, { br: '\n', nbsp: ' ' });
                            case o.I.ACTIVITY:
                                return p({ id: 'onboarding.authorize-to-listen-vibe-by-activity' }, { br: '\n', nbsp: ' ' });
                            default:
                                return p({ id: 'onboarding.authorize-to-listen-vibe' }, { br: '\n', nbsp: ' ' });
                        }
                    }, [i, p]),
                    E = (0, s.useMemo)(() => {
                        switch (t) {
                            case 'fullTracks':
                                return p({ id: 'onboarding.authorize-to-listen-full' }, { br: '\n', nbsp: ' ' });
                            case 'changeQuality':
                                return p({ id: 'onboarding.authorize-to-change-quality' }, { br: '\n', nbsp: ' ' });
                            case 'addToCollection':
                                return p({ id: 'onboarding.authorize-to-add-to-collection' }, { br: '\n', nbsp: ' ' });
                            case 'openQueue':
                                return p({ id: 'onboarding.authorize-to-open-queue' }, { br: '\n', nbsp: ' ' });
                            case 'addToQueue':
                                return p({ id: 'onboarding.authorize-to-add-track-to-queue' }, { br: '\n', nbsp: ' ' });
                            case 'like':
                                return p({ id: 'onboarding.authorize-to-like' }, { br: '\n', nbsp: ' ' });
                            case 'dislike':
                                return p({ id: 'onboarding.authorize-to-dislike' }, { br: '\n', nbsp: ' ' });
                            case 'pin':
                                return p({ id: 'onboarding.authorize-to-pin' }, { br: '\n', nbsp: ' ' });
                            case 'sync-lyrics':
                                return p({ id: 'onboarding.authorize-to-view-sync-lyrics' }, { br: '\n', nbsp: ' ' });
                            case 'vibe':
                                return m;
                            default:
                                return '';
                        }
                    }, [p, t, m]);
                return (0, a.jsx)(u.z, {
                    contentElement: (0, a.jsx)(l.t, { variant: 'div', size: 'l', weight: 'bold', children: E }),
                    buttons: [(0, a.jsx)(d.H, { size: 'xxs' }, _)],
                    renderChildrenText: E,
                    contentDataTestId: n.S7.LOGIN_POPOVER,
                    ...c,
                });
            };
        },
        66346: (e, t, i) => {
            'use strict';
            i.d(t, { y: () => s });
            var a = i(28692);
            let s = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e.repeatMode,
                    i = arguments.length > 2 ? arguments[2] : void 0;
                return e.isSoundscapeAlbumContext && t !== a.pM.NONE
                    ? t === a.pM.ONE
                        ? 'repeat_infinity_one'
                        : 'repeat_infinity'
                    : i || t !== a.pM.ONE
                      ? 'repeat'
                      : 'repeat_one';
            };
        },
        66470: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => s, V: () => r });
            var a = i(8655);
            let s = () => window.matchMedia('(prefers-color-scheme: light)'),
                r = () => {
                    let e = s();
                    return (null == e ? void 0 : e.matches) ? a.S.Light : a.S.Dark;
                };
        },
        79128: (e) => {
            e.exports = { timecode: 'TimecodeTooltip_timecode__8PzjZ', timecode_measured: 'TimecodeTooltip_timecode_measured__Cb75_' };
        },
        80693: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => a });
            var a = (function (e) {
                return ((e.DIVERSITY = 'diversity'), (e.MOOD_ENERGY = 'moodEnergy'), (e.LANGUAGE = 'language'), e);
            })({});
        },
        86200: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => b });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(17392),
                u = i(18755),
                d = i(65840),
                c = i(25005),
                _ = i(31006),
                p = i(19696),
                m = i(41994),
                E = i(9630),
                h = i(59717),
                x = i(41160),
                g = i.n(x);
            let b = (0, r.PA)((e) => {
                let {
                        className: t,
                        horizontalSliderClassName: i,
                        verticalSliderClassName: r,
                        variant: x = h.q.HORIZONTAL,
                        playbackId: b,
                        onVolumeClick: v,
                        onVolumeSet: y,
                        sonataVolume: N,
                        buttonClassName: C,
                    } = e,
                    A = (0, n.useRef)(null),
                    [S, T] = (0, n.useState)(void 0),
                    { formatMessage: f } = (0, l.A)(),
                    O = (0, E.e)(),
                    { state: I, toggleTrue: R, toggleFalse: z } = (0, c.e)(!1);
                (0, n.useEffect)(() => {
                    'number' == typeof N && T(N);
                }, [N]);
                let L = Math.round((null != S ? S : 1) * 100) / 100,
                    q = (0, u.c)((e) => {
                        null == O || O.setExponentVolume(e, b);
                    });
                (0, n.useEffect)(() => {
                    let e = () => {
                            var e;
                            z();
                            let t = document.activeElement;
                            t instanceof HTMLElement && (null == (e = A.current) ? void 0 : e.contains(t)) && t.blur();
                        },
                        t = () => {
                            document.hidden && e();
                        };
                    return (
                        document.addEventListener('visibilitychange', t),
                        window.addEventListener('blur', e),
                        () => {
                            (document.removeEventListener('visibilitychange', t), window.removeEventListener('blur', e));
                        }
                    );
                }, [z]);
                let j = (0, u.c)((e) => {
                        (T(e), q(e), null == y || y(e));
                    }),
                    M = (0, u.c)(async (e) => {
                        await v(L, e);
                    }),
                    k = 0 === L ? 'volumeOff' : 'volume',
                    U = 0 === L ? f({ id: 'player-actions.volume-on' }) : f({ id: 'player-actions.volume-off' }),
                    B = (0, u.c)((e) => {
                        j(Math.max(0, Math.min(1, Math.round(100 * (L + (e.deltaY > 0 ? -1 : 1) * 0.01)) / 100)));
                    }),
                    P = (0, d.L)(() => {
                        if (x === h.q.HORIZONTAL)
                            return (0, a.jsx)(m.A, {
                                onWheel: B,
                                className: i,
                                thumbSize: 's',
                                trackSize: 's',
                                value: L,
                                maxValue: 1,
                                step: 0.01,
                                onChange: j,
                                'aria-label': f({ id: 'player-actions.volume-control' }),
                                'data-test-id': o.Kq.changeVolume.CHANGE_VOLUME_SLIDER,
                            });
                    }),
                    w = (0, d.L)(() => {
                        if (x === h.q.VERTICAL)
                            // for PulseSync: BEGIN render the volume control with a percentage label
                            return (0, a.jsxs)('div', {
                                onWheel: B,
                                className: (0, s.$)(g().sliderContainer, { [g().sliderContainer_focusVisible]: I }),
                                // for PulseSync: BEGIN show the volume percentage with a persistent black outline
                                children: [
                                    (0, a.jsx)('span', {
                                        children: ''.concat(Math.round(L.toFixed(2) * 100), '%'),
                                        style: {
                                            position: 'absolute',
                                            left: 0,
                                            right: 0,
                                            marginInline: 'auto',
                                            width: 'fit-content',
                                            top: '0.7rem',
                                            textShadow:
                                                '-1px -1px 0 #000,\n1px -1px 0 #000,\n-1px 1px 0 #000,\n1px 1px 0 #000,\n-1px 0px 0 #000,\n0px 0px 0 #000,\n0px -1px 0 #000,\n0px 1px 0 #000',
                                        },
                                    }),
                                    (0, a.jsx)('div', {
                                        className: (0, s.$)(g().wrapperSlider, r),
                                        children: (0, a.jsx)(m.A, {
                                            onMouseLeave: z,
                                            className: (0, s.$)(g().slider, g().important),
                                            thumbSize: 's',
                                            onFocus: R,
                                            onBlur: z,
                                            trackSize: 's',
                                            value: L,
                                            maxValue: 1,
                                            step: 0.01,
                                            onChange: j,
                                            'aria-label': f({ id: 'player-actions.volume-control' }),
                                            'data-test-id': o.Kq.changeVolume.CHANGE_VOLUME_SLIDER,
                                        }),
                                    }),
                                ],
                                // for PulseSync: END show the volume percentage with a persistent black outline
                            });
                        // for PulseSync: END render the volume control with a percentage label
                    });
                return (0, a.jsxs)('div', {
                    ref: A,
                    className: (0, s.$)(g().root, t),
                    children: [
                        w,
                        (0, a.jsx)(_.t, {
                            onWheel: B,
                            radius: 'round',
                            size: 'xxxs',
                            variant: 'text',
                            withRipple: !1,
                            onClick: M,
                            'aria-label': U,
                            icon: (0, a.jsx)(p.t, { size: 'xs', className: g().icon, variant: k }),
                            className: (0, s.$)(g().button, C),
                            'data-test-id': o.Kq.changeVolume.CHANGE_VOLUME_BUTTON,
                        }),
                        P,
                    ],
                });
            });
        },
        88610: (e) => {
            e.exports = {
                root: 'EqualizerSlider_root__oyr_3',
                container: 'EqualizerSlider_container__J9Te7',
                slider: 'EqualizerSlider_slider__YC0_X',
                important: 'EqualizerSlider_important____ilL',
                serif: 'EqualizerSlider_serif__CJgYC',
                label: 'EqualizerSlider_label__4wtBj',
                label_disabled: 'EqualizerSlider_label_disabled___26v5',
            };
        },
        91276: (e) => {
            e.exports = { root: 'UserIcon_root__X0jg9', root_withPlus: 'UserIcon_root_withPlus__pRhgW', avatar: 'UserIcon_avatar__6_6av' };
        },
        91467: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => s, r: () => r });
            var a = i(53548);
            let s = (0, a.createContext)(null);
            function r() {
                return (0, a.useContext)(s);
            }
        },
        92537: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => a });
            let a = 'system';
        },
        93887: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => a });
            var a = (function (e) {
                return ((e.MACOS = 'darwin'), (e.WINDOWS = 'win32'), (e.LINUX = 'linux'), e);
            })({});
        },
        95049: (e) => {
            e.exports = {
                button: 'RestrictionButton_button__eLMkU',
                button_selected: 'RestrictionButton_button_selected__LHD20',
                button_applying: 'RestrictionButton_button_applying___ik5f',
                'applying-setting': 'RestrictionButton_applying-setting__utqyc',
                diversityButton: 'RestrictionButton_diversityButton__uclSi',
                diversityButtonImage: 'RestrictionButton_diversityButtonImage__21oME',
                moodEnergy: 'RestrictionButton_moodEnergy__q_I4y',
                moodEnergyButton: 'RestrictionButton_moodEnergyButton__yKkaS',
                moodEnergyButtonImage: 'RestrictionButton_moodEnergyButtonImage__zxT2C',
                textButton: 'RestrictionButton_textButton__HC_AE',
                title: 'RestrictionButton_title__UZn0O',
                specialButton: 'RestrictionButton_specialButton__Di6B9',
                specialImage: 'RestrictionButton_specialImage__0E3x2',
                rippleContainer: 'RestrictionButton_rippleContainer__xPANO',
                ripple: 'RestrictionButton_ripple__Rsu8b',
            };
        },
        95062: (e) => {
            e.exports = { button: 'OfflineUserProfile_button__OJntz' };
        },
        98291: (e) => {
            e.exports = { icon: 'NotificationRepeat_icon__WCf4_', message: 'NotificationRepeat_message__jCngy', icon_unset: 'NotificationRepeat_icon_unset__z2fmU' };
        },
    },
]);
